/**
 * LibreOffice WASM Converter Wrapper
 *
 * Uses @matbee/libreoffice-converter package for document conversion.
 * Handles progress tracking and provides simpler API.
 */

import type { WorkerBrowserConverter } from '@matbee/libreoffice-converter/browser';
import { downloadEngineAsset, validateManifest, pruneEngineCaches } from './office-engine-download.mjs';
import type { InputFormat } from '@matbee/libreoffice-converter/browser';

import { trText } from '../i18n/i18n.js';

const LIBREOFFICE_LOCAL_PATH = import.meta.env.BASE_URL + 'libreoffice-wasm/';

export interface LoadProgress {
  phase: 'loading' | 'initializing' | 'converting' | 'complete' | 'ready';
  percent: number;
  message: string;
}

export type ProgressCallback = (progress: LoadProgress) => void;

// Singleton for converter instance
let converterInstance: LibreOfficeConverter | null = null;

const GZIP_MAGIC_FIRST = 0x1f;
const GZIP_MAGIC_SECOND = 0x8b;

const ENGINE_VERSION=import.meta.env.VITE_SW_OFFICE_VERSION || 'office-v3';
const ENGINE_TOTAL=Number(import.meta.env.VITE_SW_OFFICE_BYTES)||77368011;
async function fetchAsDecompressedUrl(url:string,mimeType:string,onBytes:(n:number)=>void,onRetry:(n:number)=>void):Promise<string>{
  let blob:Blob;
  const absolute=new URL(url,location.href);
  if(import.meta.env.VITE_SW_SPLIT_OFFICE==='true'){
    const filename=absolute.pathname.split('/').pop()!;
    // Small manifests use the same bounded download path.
    const manifestBlob=await downloadEngineAsset(url+'.parts.json',{version:ENGINE_VERSION});
    const manifest=validateManifest(JSON.parse(await manifestBlob.text()),filename);
    const chunks:Blob[]=[];let completed=0;
    // One chunk at a time, avoiding five simultaneous large downloads.
    for(const part of manifest.parts){
      const chunk=await downloadEngineAsset(new URL(part.name,absolute),{expected:part.size,version:ENGINE_VERSION,onBytes:n=>onBytes(completed+n),onRetry});
      chunks.push(chunk);completed+=chunk.size;
    }
    blob=new Blob(chunks);
    if(blob.size!==manifest.size)throw Error('Conversion engine size mismatch');
  }else{
    blob=await downloadEngineAsset(absolute,{version:ENGINE_VERSION,onBytes,onRetry});
  }
  const head=new Uint8Array(await blob.slice(0,2).arrayBuffer());
  if(head[0]===GZIP_MAGIC_FIRST&&head[1]===GZIP_MAGIC_SECOND){
    blob=await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
  }
  return URL.createObjectURL(new Blob([blob],{type:mimeType}));
}

export class LibreOfficeConverter {
  private converter: WorkerBrowserConverter | null = null;
  private initialized = false;
  private initialization: Promise<void> | null = null;
  private listeners = new Set<ProgressCallback>();
  private lastProgress: LoadProgress | null = null;
  private engineUrls: string[] = [];
  private basePath: string;

  constructor(basePath?: string) {
    this.basePath = basePath || LIBREOFFICE_LOCAL_PATH;
  }

  async initialize(onProgress?:ProgressCallback):Promise<void>{
    if(this.initialized)return;
    if(onProgress){this.listeners.add(onProgress);if(this.lastProgress)onProgress(this.lastProgress);}
    if(!this.initialization){
      this.initialization=this.load().finally(()=>{this.initialization=null;this.lastProgress=null;});
    }
    try{await this.initialization;}finally{if(onProgress)this.listeners.delete(onProgress);}
  }

  private report(progress:LoadProgress){
    this.lastProgress=progress;
    for(const listener of this.listeners){try{listener(progress);}catch(e){console.warn('[LibreOffice] Progress callback failed',e);}}
  }

  private async load(){
    let wasmBytes=0,dataBytes=0;
    const mb=(n:number)=>(n/1048576).toFixed(1);
    const progress=(retry=0)=>{
      const done=Math.min(ENGINE_TOTAL,wasmBytes+dataBytes);
      this.report({phase:'loading',percent:Math.min(85,Math.floor(done/ENGINE_TOTAL*85)),message:(retry?'Retrying download ('+retry+'/2): ':'Downloading conversion engine: ')+mb(done)+' / '+mb(ENGINE_TOTAL)+' MiB'});
    };
    try{
      progress();
      await pruneEngineCaches(ENGINE_VERSION);
      const wasm=await fetchAsDecompressedUrl(this.basePath+'soffice.wasm.gz','application/wasm',n=>{wasmBytes=n;progress();},progress);
      this.engineUrls.push(wasm);
      const data=await fetchAsDecompressedUrl(this.basePath+'soffice.data.gz','application/octet-stream',n=>{dataBytes=n;progress();},progress);
      this.engineUrls.push(data);
      this.report({phase:'initializing',percent:86,message:trText('Initializing conversion engine...')});
      const {WorkerBrowserConverter}=await import('@matbee/libreoffice-converter/browser');
      const converter=new WorkerBrowserConverter({
        sofficeJs:this.basePath+'soffice.js',sofficeWasm:wasm,sofficeData:data,
        sofficeWorkerJs:this.basePath+'soffice.worker.js',browserWorkerJs:this.basePath+'browser.worker.global.js',
        verbose:false,
        onProgress:(info:{phase:string;percent:number;message:string})=>{
          if(!this.initialized&&this.converter===converter)this.report({phase:'initializing',percent:86+Math.floor(Math.max(0,Math.min(100,info.percent||0))*13/100),message:trText('Initializing conversion engine...')});
        },
        onError:(error:Error)=>console.error('[LibreOffice] Error:',error),
      });
      this.converter=converter;
      let timer:ReturnType<typeof setTimeout>|undefined;
      try{
        await Promise.race([converter.initialize(),new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(Error('Conversion engine initialization timed out. Click Convert again to retry.')),180000);})]);
      }finally{clearTimeout(timer);}
      this.initialized=true;
      this.report({phase:'ready',percent:100,message:trText('Conversion engine ready!')});
    }catch(e){
      const failed=this.converter;this.converter=null;this.initialized=false;
      if(failed){let timer:ReturnType<typeof setTimeout>|undefined;try{await Promise.race([failed.destroy(),new Promise<void>(resolve=>{timer=setTimeout(resolve,5000);})]);}catch{}finally{clearTimeout(timer);}}
      this.releaseUrls();
      throw e;
    }
  }

  private releaseUrls(){
    for(const url of this.engineUrls)URL.revokeObjectURL(url);
    this.engineUrls=[];
  }

  isReady(): boolean {
    return this.initialized && this.converter !== null;
  }

  async convertToPdf(file: File): Promise<Blob> {
    await this.initialize();
    if (!this.converter) throw new Error(trText('Converter not initialized'));

    console.log(`[LibreOffice] Converting ${file.name} to PDF...`);
    console.log(
      `[LibreOffice] File type: ${file.type}, Size: ${file.size} bytes`
    );

    try {
      console.log(`[LibreOffice] Reading file as ArrayBuffer...`);
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      console.log(`[LibreOffice] File loaded, ${uint8Array.length} bytes`);

      console.log(`[LibreOffice] Calling converter.convert() with buffer...`);
      const startTime = Date.now();

      // Detect input format - critical for CSV to apply import filters
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      console.log(`[LibreOffice] Detected format from extension: ${ext}`);

      const result = await this.converter.convert(
        uint8Array,
        {
          outputFormat: 'pdf',
          inputFormat: ext as InputFormat,
        },
        file.name
      );

      const duration = Date.now() - startTime;
      console.log(
        `[LibreOffice] Conversion complete! Duration: ${duration}ms, Size: ${result.data.length} bytes`
      );

      // Create a copy to avoid SharedArrayBuffer type issues
      const data = new Uint8Array(result.data);
      return new Blob([data], { type: result.mimeType });
    } catch (error) {
      console.error(`[LibreOffice] Conversion FAILED for ${file.name}:`, error);
      console.error(`[LibreOffice] Error details:`, {
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw error;
    }
  }

  async wordToPdf(file: File): Promise<Blob> {
    return this.convertToPdf(file);
  }

  async pptToPdf(file: File): Promise<Blob> {
    return this.convertToPdf(file);
  }

  async excelToPdf(file: File): Promise<Blob> {
    return this.convertToPdf(file);
  }

  async destroy(): Promise<void> {
    if(this.initialization){try{await this.initialization;}catch{}}
    try{if(this.converter)await this.converter.destroy();}finally{this.converter=null;this.initialized=false;this.releaseUrls();}
  }
}

export function getLibreOfficeConverter(
  basePath?: string
): LibreOfficeConverter {
  if (!converterInstance) {
    converterInstance = new LibreOfficeConverter(basePath);
  }
  return converterInstance;
}
