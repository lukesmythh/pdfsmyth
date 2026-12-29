// Only public engine assets are cached; never user documents.
const CACHE_PREFIX='allpdf-office-engine-';
export async function downloadEngineAsset(url,{expected=0,version,onBytes=()=>{},onRetry=()=>{},fetcher=fetch,cacheStorage=globalThis.caches,idleMs=45000,totalMs=600000,attempts=3}={}){
  const address=new URL(url,globalThis.location?.href);
  address.searchParams.set('office_asset',version||'v1');
  const key=address.href;
  let cache;
  try{
    if(cacheStorage){
      cache=await cacheStorage.open(CACHE_PREFIX+(version||'v1'));
      const hit=await cache.match(key);
      if(hit){
        const blob=await hit.blob();
        if(blob.size>0&&(!expected||blob.size===expected)){onBytes(blob.size);return blob;}
        await cache.delete(key);
      }
    }
  }catch{cache=undefined;}
  let error;
  for(let attempt=0;attempt<attempts;attempt++){
    const controller=new AbortController();
    let idle,total,reader;
    const arm=()=>{clearTimeout(idle);idle=setTimeout(()=>controller.abort(),idleMs);};
    try{
      onBytes(0);if(attempt)onRetry(attempt);
      arm();total=setTimeout(()=>controller.abort(),totalMs);
      const response=await fetcher(key,{signal:controller.signal,cache:attempt?'reload':'default'});
      if(!response.ok||response.status!==200)throw Error('Engine download HTTP '+response.status);
      if(/text\/html/i.test(response.headers.get('content-type')||''))throw Error('Engine download returned HTML instead of an asset');
      const chunks=[];let received=0;
      if(response.body){
        reader=response.body.getReader();
        while(true){
          const {done,value}=await reader.read();if(done)break;
          arm();received+=value.byteLength;
          if(received>512*1024*1024||(expected&&received>expected))throw Error('Engine asset exceeds expected size');
          chunks.push(value);onBytes(received);
        }
      }else{
        const value=await response.arrayBuffer();received=value.byteLength;chunks.push(value);onBytes(received);
      }
      if(!received||(expected&&received!==expected))throw Error('Engine asset size mismatch');
      const blob=new Blob(chunks);
      // Cache only complete validated bytes; no duplicate network-response buffering.
      if(cache){try{await cache.put(key,new Response(blob,{headers:{'Content-Type':'application/octet-stream'}}));}catch{/* quota or private mode: conversion still works */}}
      return blob;
    }catch(e){
      error=controller.signal.aborted?Error('Engine download timed out'):e;
      controller.abort();
      if(reader)try{await reader.cancel();}catch{}
    }finally{clearTimeout(idle);clearTimeout(total);}
  }
  throw Error((error?.message||'Engine download failed')+'. Check your connection and click Convert again to retry.');
}
export function validateManifest(manifest,filename){
  if(!Number.isSafeInteger(manifest?.size)||manifest.size<=0||manifest.size>100*1024*1024||!Array.isArray(manifest.parts)||manifest.parts.length<1||manifest.parts.length>10)throw Error('Invalid conversion engine manifest');
  let sum=0;
  for(const [i,p] of manifest.parts.entries()){
    if(p.name!==filename+'.part'+i+'.bin'||!Number.isSafeInteger(p.size)||p.size<=0||p.size>16*1024*1024)throw Error('Invalid conversion engine chunk');
    sum+=p.size;
  }
  if(sum!==manifest.size)throw Error('Invalid conversion engine manifest size');
  return manifest;
}
export async function pruneEngineCaches(version,storage=globalThis.caches){
  try{if(storage)for(const name of await storage.keys())if(name.startsWith(CACHE_PREFIX)&&name!==CACHE_PREFIX+version)await storage.delete(name);}catch{}
}
