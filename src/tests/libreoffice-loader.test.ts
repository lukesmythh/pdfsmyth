// @vitest-environment node
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LibreOfficeConverter } from '../js/utils/libreoffice-loader';

vi.mock('../js/i18n/i18n.js', () => ({ trText: (message: string) => message }));

class TestWorker extends EventTarget {
  static instances: TestWorker[] = [];
  static hang = false;
  terminate = vi.fn();
  private emit(type: string, fields = {}) {
    this.dispatchEvent(
      new MessageEvent('message', { data: { type, ...fields } })
    );
  }
  constructor() {
    super();
    TestWorker.instances.push(this);
    queueMicrotask(() => this.emit('loaded'));
  }
  postMessage({ type, id }: { type: string; id: number }) {
    if (type === 'init') this.emit('ready', { id });
    if (type === 'convert' && !TestWorker.hang) {
      this.emit('progress', {
        id,
        progress: { message: 'Saving...', percent: 85 },
      });
      this.emit('result', { id, data: new TextEncoder().encode('%PDF-1.7') });
    }
  }
}

beforeEach(() => {
  TestWorker.instances = [];
  TestWorker.hang = false;
  vi.stubGlobal('Worker', TestWorker);
  vi.stubGlobal('crossOriginIsolated', true);
  vi.stubGlobal('__LIBREOFFICE_VERSION__', 'test');
  vi.stubGlobal('location', new URL('https://example.test/'));
  const bytes = Uint8Array.from(gzipSync('test engine'));
  vi.stubGlobal(
    'fetch',
    vi.fn(
      async () =>
        new Response(bytes, {
          headers: { 'Content-Length': String(bytes.length) },
        })
    )
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Office worker lifecycle', () => {
  const doc = new File(['test'], 'sample.docx');

  it('shares initialization and reports worker milestones on warm conversion', async () => {
    const converter = new LibreOfficeConverter();
    await Promise.all([converter.initialize(), converter.initialize()]);
    const report = vi.fn();
    const [first, second] = await Promise.all([
      converter.convertToPdf(doc, report),
      converter.convertToPdf(doc, report),
    ]);
    expect(await first.text()).toBe('%PDF-1.7');
    expect(second.type).toBe('application/pdf');
    expect(TestWorker.instances).toHaveLength(1);
    expect(report).toHaveBeenCalledTimes(2);
    expect(report).toHaveBeenCalledWith({
      phase: 'converting',
      percent: -1,
      message: 'Saving...',
    });
    converter.destroy();
  });

  it('terminates a stalled worker and retries with a fresh worker', async () => {
    const converter = new LibreOfficeConverter();
    await converter.initialize();
    vi.useFakeTimers();
    TestWorker.hang = true;

    const stalled = expect(converter.convertToPdf(doc)).rejects.toThrow(
      'stopped responding'
    );
    await vi.advanceTimersByTimeAsync(121_000);
    await stalled;
    expect(TestWorker.instances[0].terminate).toHaveBeenCalledOnce();
    expect(converter.isReady()).toBe(false);

    vi.useRealTimers();
    TestWorker.hang = false;
    expect((await converter.convertToPdf(doc)).type).toBe('application/pdf');
    expect(TestWorker.instances).toHaveLength(2);
    converter.destroy();
  });
});
