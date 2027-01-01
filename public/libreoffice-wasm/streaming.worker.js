/* global importScripts */
'use strict';

// Keep the original LibreOffice worker and binaries. Supply decoded streams
// directly to Emscripten, which can compile WASM as bytes arrive.
const assetDirectory = new URL('.', self.location.href);
const nativeFetch = self.fetch.bind(self);
let initializationId;

self.addEventListener('message', ({ data }) => {
  if (data?.type === 'init') initializationId = data.id;
});

self.fetch = async (input, options) => {
  const url = new URL(
    input instanceof Request ? input.url : input,
    assetDirectory
  );
  const file = url.pathname.slice(assetDirectory.pathname.length);
  const isEngineAsset =
    url.origin === assetDirectory.origin &&
    url.pathname.startsWith(assetDirectory.pathname) &&
    (file === 'soffice.wasm.gz' || file === 'soffice.data.gz');
  if (!isEngineAsset) return nativeFetch(input, options);

  const id = initializationId;
  const reportError = (error) =>
    self.postMessage({ type: 'error', id, error: String(error) });
  try {
    const response = await nativeFetch(input, options);
    if (!response.ok || !response.body) {
      throw new Error(`Failed to fetch ${file}: HTTP ${response.status}`);
    }

    const total = response.headers.has('Content-Encoding')
      ? 0
      : Number(response.headers.get('Content-Length'));
    let received = 0;
    let lastPercent;
    const report = (percent) => {
      if (percent === lastPercent) return;
      lastPercent = percent;
      self.postMessage({
        type: 'progress',
        id,
        progress: { file, percent },
      });
    };

    report(total ? 0 : -1);
    const decoded = response.body
      .pipeThrough(
        new TransformStream({
          transform(chunk, controller) {
            received += chunk.byteLength;
            report(
              total ? Math.min(100, Math.floor((received / total) * 100)) : -1
            );
            controller.enqueue(chunk);
          },
        })
      )
      .pipeThrough(new DecompressionStream('gzip'));
    const reader = decoded.getReader();
    const body = new ReadableStream({
      async pull(controller) {
        try {
          const { done, value } = await reader.read();
          if (done) controller.close();
          else controller.enqueue(value);
        } catch (error) {
          reportError(error);
          controller.error(error);
        }
      },
      cancel(reason) {
        return reader.cancel(reason);
      },
    });
    return new Response(body, {
      headers: {
        'Content-Type':
          file === 'soffice.wasm.gz'
            ? 'application/wasm'
            : 'application/octet-stream',
      },
    });
  } catch (error) {
    reportError(error);
    throw error;
  }
};

const workerScript = new URL('browser.worker.global.js', assetDirectory);
workerScript.search = self.location.search;
importScripts(workerScript.href);
