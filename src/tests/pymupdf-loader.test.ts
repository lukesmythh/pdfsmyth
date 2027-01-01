// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';

const provider = vi.hoisted(() => ({
  isConfigured: vi.fn(),
  getUrl: vi.fn(),
}));

vi.mock('../js/utils/wasm-provider.js', () => ({ WasmProvider: provider }));
vi.mock('../js/i18n/i18n.js', () => ({
  trText: (text: string, args?: { msg: string }) =>
    args ? text.replace('{{msg}}', args.msg) : text,
}));

afterEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});

describe('PyMuPDF initialization', () => {
  it('shares the load and retries a failed initialization', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('Interrupted download'))
      .mockResolvedValueOnce(undefined);
    vi.stubGlobal('loadPyMuPDFFixture', load);
    provider.isConfigured.mockReturnValue(true);
    provider.getUrl.mockReturnValue(
      'data:text/javascript,' +
        encodeURIComponent(
          'export class PyMuPDF { load() { return globalThis.loadPyMuPDFFixture(); } }\n//'
        )
    );

    const { loadPyMuPDF } = await import('../js/utils/pymupdf-loader.js');
    const failures = await Promise.allSettled([loadPyMuPDF(), loadPyMuPDF()]);
    expect(failures.map(({ status }) => status)).toEqual([
      'rejected',
      'rejected',
    ]);
    expect(load).toHaveBeenCalledOnce();

    const engine = await loadPyMuPDF();
    expect(load).toHaveBeenCalledTimes(2);
    expect(await loadPyMuPDF()).toBe(engine);
  });

  it('allows a retry after missing configuration is corrected', async () => {
    provider.isConfigured.mockReturnValue(false);
    const { loadPyMuPDF } = await import('../js/utils/pymupdf-loader.js');
    await expect(loadPyMuPDF()).rejects.toThrow('PyMuPDF is not configured');

    provider.isConfigured.mockReturnValueOnce(true).mockReturnValueOnce(false);
    await expect(loadPyMuPDF()).rejects.toThrow(
      'Ghostscript is not configured'
    );
  });
});
