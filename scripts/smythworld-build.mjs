import './prepare-bengali-fonts.mjs';
import { spawnSync } from 'node:child_process';
import { updateDist, BRAND, ORIGIN } from './smythworld-brand.mjs';
import path from 'node:path';
import { splitOfficeAssets, validatePagesAssets } from './cloudflare-assets.mjs';
const regression=spawnSync(process.execPath,['--test','scripts/smythworld-brand.test.mjs','scripts/bengali-phonetic.test.mjs','scripts/cloudflare-assets.test.mjs'],{stdio:'inherit'});
if(regression.error)throw regression.error;
if(regression.status!==0)process.exit(regression.status||1);
const env={...process.env,SIMPLE_MODE:'true',DISABLE_GITHUB_STARS:'true',VITE_BRAND_NAME:BRAND,VITE_BRAND_LOGO:'images/allpdftools-icon.webp',VITE_FOOTER_TEXT:'Powered by SmythWorld IT Solutions',SITE_URL:ORIGIN,ALLOW_INDEXING:'true',COMPRESSION_MODE:'o',VITE_SW_SPLIT_OFFICE:process.env.CF_PAGES==='1'?'true':'false'};
const build=spawnSync('npm',['run','build:upstream'],{stdio:'inherit',env,shell:process.platform==='win32'});
if(build.error)throw build.error;
if(build.status!==0)process.exit(build.status||1);
updateDist(path.resolve('dist'));

if(process.env.CF_PAGES==='1'){splitOfficeAssets(path.resolve('dist'));validatePagesAssets(path.resolve('dist'));}
