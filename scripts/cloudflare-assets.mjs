import fs from 'node:fs';
import path from 'node:path';
export const CHUNK_SIZE=16*1024*1024;
export function splitOfficeAssets(dist,chunkSize=CHUNK_SIZE){
  const dir=path.join(dist,'libreoffice-wasm');
  for(const name of ['soffice.wasm.gz','soffice.data.gz']){
    const file=path.join(dir,name),bytes=fs.readFileSync(file);
    const parts=[];
    for(let offset=0;offset<bytes.length;offset+=chunkSize){
      const part=name+'.part'+parts.length+'.bin';
      const chunk=bytes.subarray(offset,offset+chunkSize);
      fs.writeFileSync(path.join(dir,part),chunk);
      parts.push({name:part,size:chunk.length});
    }
    fs.writeFileSync(file+'.parts.json',JSON.stringify({size:bytes.length,parts}));
    fs.unlinkSync(file);
    console.log('[Cloudflare] '+name+' split into '+parts.length+' chunks');
  }
}
export function validatePagesAssets(dist){
  let count=0;const oversized=[];
  function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory())walk(file);
    else if(entry.isFile()){count++;const size=fs.statSync(file).size;if(size>25*1024*1024)oversized.push(path.relative(dist,file)+' ('+size+' bytes)');}
  }}
  walk(dist);
  if(oversized.length||count>20000)throw Error('Cloudflare asset limits: '+count+' files; oversized: '+oversized.join(', '));
  console.log('[Cloudflare] '+count+' files within Pages asset limits');
}
