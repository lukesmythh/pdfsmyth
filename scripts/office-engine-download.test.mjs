import {test} from 'node:test';
import assert from 'node:assert/strict';
import {downloadEngineAsset,validateManifest,pruneEngineCaches} from '../src/js/utils/office-engine-download.mjs';
const url='https://example.test/libreoffice-wasm/asset.bin';
function memoryStorage(){
 const stores=new Map();
 return {async open(n){if(!stores.has(n))stores.set(n,new Map());const m=stores.get(n);return {async match(k){return m.get(k)?.clone();},async put(k,r){m.set(k,r.clone());},async delete(k){return m.delete(k);}};},async keys(){return [...stores.keys()];},async delete(n){return stores.delete(n);}};
}
test('stream reports incremental bytes and caches complete asset',async()=>{
 const cacheStorage=memoryStorage(),progress=[];let calls=0;
 const fetcher=async()=>{calls++;return new Response(new ReadableStream({start(c){c.enqueue(Uint8Array.of(1,2));c.enqueue(Uint8Array.of(3,4));c.close();}}));};
 const options={expected:4,version:'test',cacheStorage,fetcher,onBytes:n=>progress.push(n)};
 const blob=await downloadEngineAsset(url,options);
 assert.deepEqual([...new Uint8Array(await blob.arrayBuffer())],[1,2,3,4]);assert.deepEqual(progress,[0,2,4]);
 assert.equal((await downloadEngineAsset(url,options)).size,4);assert.equal(calls,1);
 await pruneEngineCaches('new',cacheStorage);assert.deepEqual(await cacheStorage.keys(),[]);
});
test('partial response retries without caching invalid bytes',async()=>{
 let calls=0;const retries=[];
 const blob=await downloadEngineAsset(url,{expected:3,cacheStorage:memoryStorage(),fetcher:async()=>new Response(Uint8Array.from(++calls===1?[1]:[1,2,3])),onRetry:n=>retries.push(n)});
 assert.equal(blob.size,3);assert.equal(calls,2);assert.deepEqual(retries,[1]);
});
test('timeout aborts request and produces retry instruction',async()=>{
 const fetcher=async(_,opts)=>new Promise((_,reject)=>opts.signal.addEventListener('abort',()=>reject(Error('aborted')),{once:true}));
 await assert.rejects(downloadEngineAsset(url,{fetcher,idleMs:10,totalMs:30,attempts:1}),/timed out.*click Convert/i);
});
test('HTML fallback rejected, invalid manifest rejected',async()=>{
 await assert.rejects(downloadEngineAsset(url,{attempts:1,fetcher:async()=>new Response('<html>oops</html>',{headers:{'content-type':'text/html'}})}),/returned HTML/);
 assert.throws(()=>validateManifest({size:3,parts:[{name:'../bad',size:3}]},'a'),/Invalid/);
 assert.throws(()=>validateManifest({size:4,parts:[{name:'a.part0.bin',size:3}]},'a'),/size/);
 assert.equal(validateManifest({size:3,parts:[{name:'a.part0.bin',size:3}]},'a').size,3);
});
