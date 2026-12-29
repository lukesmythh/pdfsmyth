import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {splitOfficeAssets,validatePagesAssets} from './cloudflare-assets.mjs';
test('split gzip files preserve every byte and decompress identically',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'office-parts-'));
 try{
  const dir=path.join(root,'libreoffice-wasm');fs.mkdirSync(dir);
  const source=Buffer.from('office fixture data repeated here '.repeat(100));
  const gz=gzipSync(source);
  for(const n of ['soffice.wasm.gz','soffice.data.gz'])fs.writeFileSync(path.join(dir,n),gz);
  splitOfficeAssets(root,13);
  for(const n of ['soffice.wasm.gz','soffice.data.gz']){
   const manifest=JSON.parse(fs.readFileSync(path.join(dir,n+'.parts.json'),'utf8'));
   assert.equal(manifest.size,gz.length);assert.ok(manifest.parts.length>1);
   const result=Buffer.concat(manifest.parts.map(p=>{const chunk=fs.readFileSync(path.join(dir,p.name));assert.equal(chunk.length,p.size);assert.ok(chunk.length<=13);return chunk;}));
   assert.deepEqual(result,gz);assert.deepEqual(gunzipSync(result),source);assert.ok(!fs.existsSync(path.join(dir,n)));
  }
  validatePagesAssets(root);
  const bad=path.join(root,'oversized.bin');fs.closeSync(fs.openSync(bad,'w'));fs.truncateSync(bad,25*1024*1024+1);
  assert.throws(()=>validatePagesAssets(root),/oversized.bin/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
