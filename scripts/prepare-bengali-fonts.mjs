// Download pinned, redistributable static Noto TTFs at build time, then serve locally.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const revision = 'ffebf8c1ee449e544955a7e813c54f9b73848eac';
const fonts = [
  ['NotoSansBengali','Regular','3e66c1a9ea885b999ce9736aa3b509cc51935fff'],
  ['NotoSansBengali','Bold','267c839f225d5c0e7c3f13f612427486ee3b2413'],
  ['NotoSerifBengali','Regular','2fcf8a591dc447200880d606da8ad1b4b5edbdef'],
  ['NotoSerifBengali','Bold','d0f075b5951d4bf992923a329133d2b560cc06d2'],
];
const dir=path.resolve('public/fonts/bengali');
await mkdir(dir,{recursive:true});
const hash=b=>createHash('sha1').update('blob '+b.length+'\x00').update(b).digest('hex');
await Promise.all(fonts.map(async ([family,style,sha])=>{
  const file=family+'-'+style+'.ttf';
  const dest=path.join(dir,file);
  const old=await readFile(dest).catch(()=>null);
  if(old && hash(old)===sha)return;
  const url='https://raw.githubusercontent.com/notofonts/noto-fonts/'+revision+'/hinted/ttf/'+family+'/'+file;
  const res=await fetch(url,{signal:AbortSignal.timeout(30000)});
  if(!res.ok)throw Error('Bengali font download failed: '+file+' '+res.status);
  const bytes=Buffer.from(await res.arrayBuffer());
  if(hash(bytes)!==sha)throw Error('Bengali font checksum mismatch: '+file);
  await writeFile(dest,bytes);
  console.log('[Bengali fonts] verified '+file);
}));
