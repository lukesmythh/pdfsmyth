import './prepare-bengali-fonts.mjs';
import { spawnSync } from 'node:child_process';
import { updateDist, BRAND, ORIGIN } from './smythworld-brand.mjs';
import path from 'node:path';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import { splitOfficeAssets, validatePagesAssets } from './cloudflare-assets.mjs';
const regression=spawnSync(process.execPath,['--test','scripts/smythworld-brand.test.mjs','scripts/bengali-phonetic.test.mjs','scripts/cloudflare-assets.test.mjs','scripts/office-engine-download.test.mjs','scripts/quick-word-wrap.test.mjs'],{stdio:'inherit'});
if(regression.error)throw regression.error;
if(regression.status!==0)process.exit(regression.status||1);
const officeFiles=['soffice.wasm.gz','soffice.data.gz'].map(n=>path.join('public','libreoffice-wasm',n));
const officeHash=createHash('sha256');let officeBytes=0;
for(const file of officeFiles){const bytes=fs.readFileSync(file);officeHash.update(bytes);officeBytes+=bytes.length;}
const officeVersion='v3-'+officeHash.digest('hex').slice(0,20)+(process.env.CF_PAGES==='1'?'-split':'-whole');
const env={VITE_SW_OFFICE_VERSION:officeVersion,VITE_SW_OFFICE_BYTES:String(officeBytes),...process.env,SIMPLE_MODE:'true',DISABLE_GITHUB_STARS:'true',VITE_BRAND_NAME:BRAND,VITE_BRAND_LOGO:'images/allpdftools-icon.webp',VITE_FOOTER_TEXT:'Powered by SmythWorld IT Solutions',SITE_URL:ORIGIN,ALLOW_INDEXING:'true',COMPRESSION_MODE:'o',VITE_SW_SPLIT_OFFICE:process.env.CF_PAGES==='1'?'true':'false'};
const build=spawnSync('npm',['run','build:upstream'],{stdio:'inherit',env,shell:process.platform==='win32'});
if(build.error)throw build.error;
if(build.status!==0)process.exit(build.status||1);
updateDist(path.resolve('dist'));

if(process.env.CF_PAGES==='1'){splitOfficeAssets(path.resolve('dist'));validatePagesAssets(path.resolve('dist'));}
