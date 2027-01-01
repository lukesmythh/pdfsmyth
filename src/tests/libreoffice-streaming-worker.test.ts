// @vitest-environment node
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { gzipSync } from 'node:zlib';
import { expect, it, vi } from 'vitest';

const source = readFileSync(
  new URL('../../public/libreoffice-wasm/streaming.worker.js', import.meta.url),
  'utf8'
);

function startWorker(bytes: Uint8Array<ArrayBuffer>) {
  const postMessage = vi.fn();
  const self = {
    location: new URL(
      'https://example.test/libreoffice-wasm/streaming.worker.js?v=1'
    ),
    fetch: vi.fn(async (_input: string) => new Response(bytes)),
    addEventListener: vi.fn(),
    postMessage,
  };
  const importScripts = vi.fn();
  runInNewContext(source, {
    self,
    importScripts,
    URL,
    Request,
    Response,
    TransformStream,
    ReadableStream,
    DecompressionStream,
  });
  self.addEventListener.mock.calls[0][1]({ data: { type: 'init', id: 0 } });
  return { self, postMessage, importScripts };
}

it('streams decoded WASM with the MIME type required for streaming compilation', async () => {
  const wasm = Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0]);
  const { self, importScripts } = startWorker(Uint8Array.from(gzipSync(wasm)));
  const response = await self.fetch(
    'https://example.test/libreoffice-wasm/soffice.wasm.gz?v=1'
  );
  expect(response.headers.get('Content-Type')).toBe('application/wasm');
  expect(new Uint8Array(await response.arrayBuffer())).toEqual(wasm);
  expect(importScripts).toHaveBeenCalledWith(
    'https://example.test/libreoffice-wasm/browser.worker.global.js?v=1'
  );
});

it('reports corrupt downloads to the initialization request', async () => {
  const { self, postMessage } = startWorker(Uint8Array.from([1, 2, 3]));
  const response = await self.fetch(
    'https://example.test/libreoffice-wasm/soffice.data.gz?v=1'
  );
  await expect(response.arrayBuffer()).rejects.toBeDefined();
  expect(postMessage).toHaveBeenCalledWith({
    type: 'error',
    id: 0,
    error: expect.any(String),
  });
});
