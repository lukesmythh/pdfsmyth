import './prepare-bengali-fonts.mjs';
import { spawnSync } from 'node:child_process';
import { updateDist, BRAND, ORIGIN } from './smythworld-brand.mjs';
import path from 'node:path';
const env={...process.env,SIMPLE_MODE:'true',DISABLE_GITHUB_STARS:'true',VITE_BRAND_NAME:BRAND,VITE_BRAND_LOGO:'images/allpdftools-icon.webp',VITE_FOOTER_TEXT:'Powered by SmythWorld IT Solutions',SITE_URL:ORIGIN,ALLOW_INDEXING:'true',COMPRESSION_MODE:'o'};
const build=spawnSync('npm',['run','build:upstream'],{stdio:'inherit',env,shell:process.platform==='win32'});
if(build.error)throw build.error;
if(build.status!==0)process.exit(build.status||1);
updateDist(path.resolve('dist'));
