import { trText } from '../i18n/i18n.js';

const ENGINE_PATH = import.meta.env.BASE_URL + 'libreoffice-wasm/';
const WORKER_TIMEOUT_MS = 120_000;

export interface LoadProgress {
  phase: 'loading' | 'initializing' | 'converting' | 'complete' | 'ready';
  /** A negative value represents a stage whose completion cannot be measured. */
  percent: number;
  message: string;
}

export type ProgressCallback = (progress: LoadProgress) => void;

interface WorkerReply {
  id?: number;
  type: 'loaded' | 'ready' | 'progress' | 'result' | 'error';
  data?: Uint8Array<ArrayBuffer>;
  error?: string;
  progress?: { percent: number; message?: string; file?: string };
}

let converterInstance: LibreOfficeConverter | null = null;

export class LibreOfficeConverter {
  private worker: Worker | null = null;
  private initialization: Promise<void> | null = null;
  private abort = new AbortController();
  private ready = false;
  private queue = Promise.resolve();

  constructor(private readonly basePath = ENGINE_PATH) {}

  private asset(name: string): string {
    return new URL(
      this.basePath + name + '?v=' + __LIBREOFFICE_VERSION__,
      location.href
    ).href;
  }

  private exchange(
    worker: Worker,
    request: Record<string, unknown> | null,
    expected: WorkerReply['type'],
    phase: LoadProgress['phase'],
    onProgress?: ProgressCallback,
    transfer: Transferable[] = []
  ): Promise<WorkerReply> {
    const signal = this.abort.signal;
    return new Promise((resolve, reject) => {
      let timer: ReturnType<typeof setTimeout>;
      const cleanup = () => {
        clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
        worker.removeEventListener('messageerror', onError);
        signal.removeEventListener('abort', onAbort);
      };
      const fail = (error: unknown) => {
        cleanup();
        reject(error);
      };
      const resetTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(
          () =>
            fail(
              new Error(
                trText('The conversion engine stopped responding. Try again.')
              )
            ),
          WORKER_TIMEOUT_MS
        );
      };
      const onAbort = () => fail(signal.reason);
      const onError = () =>
        fail(
          new Error(
            trText('The conversion engine stopped unexpectedly. Try again.')
          )
        );
      const onMessage = ({ data }: MessageEvent<WorkerReply>) => {
        if (request && data.id !== request.id) return;
        if (data.type === 'progress' && data.progress) {
          resetTimer();
          const { file, percent, message } = data.progress;
          onProgress?.(
            file
              ? {
                  phase: 'loading',
                  percent,
                  message: trText('Downloading conversion engine ({{file}})…', {
                    file,
                  }),
                }
              : {
                  phase,
                  percent: -1,
                  message: trText(message || 'Processing...'),
                }
          );
        } else if (data.type === 'error') {
          fail(new Error(data.error || trText('Conversion failed.')));
        } else if (data.type === expected) {
          cleanup();
          resolve(data);
        }
      };

      if (signal.aborted) {
        onAbort();
        return;
      }
      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);
      worker.addEventListener('messageerror', onError);
      signal.addEventListener('abort', onAbort, { once: true });
      resetTimer();
      try {
        if (request) worker.postMessage(request, transfer);
      } catch (error) {
        fail(error);
      }
    });
  }

  initialize(onProgress?: ProgressCallback): Promise<void> {
    if (this.ready) return Promise.resolve();
    if (!this.initialization) {
      const controller = this.abort;
      this.initialization = this.start(controller.signal, onProgress)
        .catch((error) => {
          if (this.abort === controller) this.destroy();
          throw error;
        })
        .finally(() => {
          if (this.abort === controller) this.initialization = null;
        });
    }
    return this.initialization;
  }

  private async start(
    signal: AbortSignal,
    onProgress?: ProgressCallback
  ): Promise<void> {
    if (!crossOriginIsolated || typeof SharedArrayBuffer === 'undefined') {
      throw new Error(
        trText(
          'This browser cannot start the threaded conversion engine. Open the tool directly in a supported browser.'
        )
      );
    }

    signal.throwIfAborted();
    onProgress?.({
      phase: 'initializing',
      percent: -1,
      message: trText('Starting conversion engine…'),
    });
    const worker = new Worker(this.asset('streaming.worker.js'));
    this.worker = worker;
    await this.exchange(worker, null, 'loaded', 'initializing');
    await this.exchange(
      worker,
      {
        type: 'init',
        id: 0,
        sofficeJs: this.asset('soffice.js'),
        sofficeWorkerJs: this.asset('soffice.worker.js'),
        sofficeWasm: this.asset('soffice.wasm.gz'),
        sofficeData: this.asset('soffice.data.gz'),
      },
      'ready',
      'initializing',
      onProgress
    );
    this.ready = true;
    onProgress?.({
      phase: 'ready',
      percent: 100,
      message: trText('Conversion engine ready!'),
    });
  }

  isReady(): boolean {
    return this.ready;
  }

  convertToPdf(file: File, onProgress?: ProgressCallback): Promise<Blob> {
    // The bundled worker reuses the same temporary filenames for each request.
    const result = this.queue.then(async () => {
      const inputData = new Uint8Array(await file.arrayBuffer());
      if (!inputData.length) throw new Error(trText('Empty document'));
      await this.initialize();
      const worker = this.worker!;
      try {
        const { data } = await this.exchange(
          worker,
          {
            type: 'convert',
            id: 1,
            inputData,
            inputExt: file.name.split('.').pop()?.toLowerCase() || 'docx',
            outputFormat: 'pdf',
          },
          'result',
          'converting',
          onProgress,
          [inputData.buffer]
        );
        if (
          !data ||
          data.length < 5 ||
          new TextDecoder().decode(data.subarray(0, 5)) !== '%PDF-'
        ) {
          throw new Error(
            trText('The converter did not return a valid PDF. Try again.')
          );
        }
        return new Blob([data], { type: 'application/pdf' });
      } catch (error) {
        if (this.worker === worker) this.destroy();
        throw error;
      }
    });
    this.queue = result.then(
      () => {},
      () => {}
    );
    return result;
  }

  wordToPdf(file: File): Promise<Blob> {
    return this.convertToPdf(file);
  }

  pptToPdf(file: File): Promise<Blob> {
    return this.convertToPdf(file);
  }

  excelToPdf(file: File): Promise<Blob> {
    return this.convertToPdf(file);
  }

  destroy(): void {
    this.abort.abort();
    this.abort = new AbortController();
    this.worker?.terminate();
    this.worker = null;
    this.initialization = null;
    this.ready = false;
  }
}

export function getLibreOfficeConverter(
  basePath?: string
): LibreOfficeConverter {
  return (converterInstance ??= new LibreOfficeConverter(basePath));
}
