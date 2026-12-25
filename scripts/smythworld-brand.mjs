import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const BRAND='PDF SMYTHWORLD';
export const COMPANY='SmythWorld IT Solutions';
export const WEBSITE='https://smythworld.netlify.app';
export const ORIGIN='https://pdfsmythworld.netlify.app';
export const SOURCE='https://github.com/lukesmythh/pdfsmyth';
const LOGO='/images/smythworld-logo.webp';
const SOCIAL='/images/smythworld-logo.png';
const oldSite=/(?:https?:)?\/\/(?:www\.)?bentopdf\.com(?=\/|[?#"'\s]|$)/gi;
const oldSocial=/(?:https?:)?\/\/(?:www\.)?(?:discord\.gg\/Bgq3Ay3f2w|instagram\.com\/thebentopdf\/?|linkedin\.com\/company\/bentopdf\/?|linkedin\.com\/in\/abdullah-alam01\/?|(?:x|twitter)\.com\/(?:BentoPDF|alamdraws)\/?|(?:buymeacoffee\.com|ko-fi\.com)\/(?:bentopdf|alam00000)\/?)/gi;
const oldRepo=/(?:https?:)?\/\/(?:www\.)?github\.com\/alam00000\/bentopdf(?=\/|[?#"'\s]|$)/gi;
const legacyPages=new Set(['about','contact','faq','privacy','terms','licensing','kura','hyper-compress','advertise','help']);
const ignoredDirs=new Set(['assets','pdfjs-annotation-viewer','libreoffice-wasm','images','locales','fonts','vendor','wasm','ocr-fonts']);
const encode=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function brandText(s) {
  return s
    .replace(/\bcontact@bentopdf\.com\b/gi,WEBSITE+'/contact.html')
    .replace(oldSite,ORIGIN)
    .replace(oldRepo,SOURCE)
    .replace(oldSocial,WEBSITE)
    .replace(/\bwww\.bentopdf\.com\b/gi,'pdfsmythworld.netlify.app')
    .replace(/\bbentopdf\.com\b/gi,'pdfsmythworld.netlify.app')
    .replace(/\bBento\s?PDF\b/g, BRAND);
}
export function localHref(raw) {
  const value=raw.trim();
  if (/^mailto:[^@]+@bentopdf\.com/i.test(value)) return WEBSITE+'/contact.html';
  if (/^https?:\/\/(?:www\.)?github\.com\/alam00000\/bentopdf(?:[/?#]|$)/i.test(value)) return SOURCE;
  if (/^https?:\/\/(?:www\.)?github\.com\/alam00000\b/i.test(value)) return SOURCE;
  if (/^https?:\/\/(?:www\.)?(?:discord\.gg|discord\.com\/invite|buymeacoffee\.com|ko-fi\.com|paypal\.me|patreon\.com|github\.com\/sponsors|opencollective\.com|instagram\.com\/thebentopdf|linkedin\.com\/(?:company\/bentopdf|in\/abdullah-alam01)|(?:x|twitter)\.com\/(?:BentoPDF|alamdraws)|reddit\.com\/r\/[^/]+\/comments\/.*bentopdf)/i.test(value)) return null;
  const candidate=value.replace(oldSite,ORIGIN);
  const relative=candidate.startsWith(ORIGIN)?candidate.slice(ORIGIN.length)||'/':candidate;
  if (/^(?:\.\/|\/)?docs(?:\/|$|[?#])/i.test(relative)) return '/help';
  if (/^(?:\.\/|\/)?blog(?:\/|$|[?#])/i.test(relative)) return '/about';
  if (/^\/?(?:kura|hyper-compress|advertise)(?:\.html)?(?:\/|$|[?#])/i.test(relative)) return '/';
  return candidate;
}

const credit='<a data-smythworld-credit="true" href="'+WEBSITE+'" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">Made by SmythWorld IT Solutions</a>';
const sourceLink='<a href="'+SOURCE+'" style="color:inherit;text-decoration:underline">Source code</a>';
const legalLinks='<a href="/licensing" style="color:inherit;text-decoration:underline">Open-source licences</a> · <a href="/privacy" style="color:inherit;text-decoration:underline">Privacy</a> · <a href="/help" style="color:inherit;text-decoration:underline">Help</a> · '+sourceLink;
const tinyFooter='<div data-smythworld-footer="true" style="padding:8px 12px;text-align:center;font-size:12px;color:#aeb7c5;background:#1f2937;flex:none">'+credit+' · '+legalLinks+'</div>';

export function brandHtml(input,route) {
  let s=input;
  // Remove links to upstream fundraising, social accounts, promotional posts etc.
  s=s.replace(/<a\b([^>]*?\bhref\s*=\s*)(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi, (all,pre,q,href,post,body)=>{
    const link=localHref(href);
    if(link===null) return '';
    return '<a'+pre+q+link+q+post+'>'+body+'</a>';
  });
  // Replace all upstream name text and official-domain references, not package names.
  s=brandText(s);
  // Old promotional and identity metadata must not be attributed to the fork.
  s=s.replace(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,'');
  s=s.replace(/<meta\b[^>]*(?:name|property)=["'](?:twitter:site|twitter:creator|og:site_name|author|apple-mobile-web-app-title|og:image|twitter:image)["'][^>]*>/gi,'');
  s=s.replace(/<link\b[^>]*\brel=["'](?:apple-touch-icon|icon|shortcut icon)["'][^>]*>/gi,'');
  s=s.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi,'');
  // Avoid inheriting the upstream title on a page without one.
  const title=s.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText=title?title[1].trim():'PDF tools';
  const brandedTitle=titleText.includes(BRAND)?titleText:(titleText+' | '+BRAND);
  s=title?s.replace(title[0],'<title>'+brandedTitle+'</title>'):s.replace('</head>','<title>'+brandedTitle+'</title></head>');
  const canonical=ORIGIN+route;
  s=s.replace(/<meta\b([^>]*?(?:name|property)=["'](?:og:url|twitter:url)["'][^>]*?)>/gi,(m,attrs)=>'<meta '+attrs.replace(/content\s*=\s*(["'])[^"']*\1/i,'content="'+canonical+'"')+'>');
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:BRAND,url:ORIGIN+'/',publisher:{'@type':'Organization',name:COMPANY,url:WEBSITE,logo:ORIGIN+SOCIAL}}).replaceAll('<','\\u003c');
  s=s.replace(/<\/head>/i,'<meta name="author" content="'+COMPANY+'"><meta name="apple-mobile-web-app-title" content="'+BRAND+'"><meta property="og:site_name" content="'+BRAND+'"><meta property="og:image" content="'+ORIGIN+SOCIAL+'"><meta name="twitter:image" content="'+ORIGIN+SOCIAL+'"><link rel="canonical" href="'+canonical+'"><link rel="icon" type="image/png" href="'+SOCIAL+'"><link rel="apple-touch-icon" href="/images/apple-touch-icon.png"><script type="application/ld+json">'+schema+'</script></head>');
  // Footer templates already include credit, but editor pages with compact/no footer
  // also need a small visible credit without changing any editor controls.
  if(!s.includes('data-smythworld-credit')) {
    if(/<\/footer>/i.test(s)) s=s.replace(/<\/footer>/i,tinyFooter+'</footer>');
    else s=s.replace(/<\/body>/i,tinyFooter+'</body>');
  }
  // Rewrite social-image references to an asset controlled by this fork.
  s=s.replace(/(?:https?:\/\/pdfsmythworld\.netlify\.app)?\/images\/(?:og-|twitter-)[a-z0-9_-]+\.(?:png|jpe?g|webp)/gi,ORIGIN+SOCIAL);
  return s;
}

const pages={
  about:['About','<p>PDF SMYTHWORLD is a browser-based PDF toolkit operated by SmythWorld IT Solutions. It is adapted from the open-source BentoPDF project and retains its underlying PDF processing engines.</p><p>Use the tools to edit, merge, split, convert and organise PDFs. Original font availability can limit some text edits.</p>'],
  contact:['Contact','<p>For support or feedback, contact SmythWorld IT Solutions through our official website.</p><p><a class="button" href="'+WEBSITE+'/contact.html">Contact SmythWorld IT Solutions</a></p><p>For software issues, <a href="'+SOURCE+'/issues">open an issue in our repository</a>. Avoid including confidential PDFs or personal information in public issues.</p>'],
  faq:['Frequently asked questions','<h2>How do I edit existing text?</h2><p>Choose Edit PDF Text, open a PDF and select an editable paragraph. Review the font and layout, then export the file.</p><h2>Can a scanned PDF be edited directly?</h2><p>A scanned page is an image. OCR can identify its text, but direct text replacement is not guaranteed.</p><h2>Do Bengali fonts work?</h2><p>Support depends on the PDF, its embedded glyphs and your available system fonts. Always examine the downloaded output.</p>'],
  help:['Help','<h2>Getting started</h2><ol><li>Return to the tools page and select a tool.</li><li>Open a PDF or other supported file.</li><li>Make changes, preview where available, and download the result.</li></ol><p>For direct English or Bengali text editing, use <a href="/edit-pdf-text">Edit PDF Text</a>. Choose a system font if supported by your browser. Check the exported file before replacing the original.</p><p>Some advanced tools load PDF engines, fonts or language resources from package CDNs. Internet access may be necessary.</p>'],
  privacy:['Privacy and document handling','<p>Most PDF tools process documents locally in your browser. Some tools load external software libraries, fonts, language data or other resources. Network-dependent tools, such as signature validation or timestamping, may contact services necessary for those operations.</p><p>Use care with confidential files and review browser permissions. The portal is hosted on Netlify. Contact SmythWorld IT Solutions for questions about this deployment.</p><p>This page describes the application workflow; it does not claim a security audit or regulatory certification.</p>'],
  terms:['Usage information','<p>Check all edited and converted documents before use. Keep a backup of the original. Editing a digitally signed document may affect signature validation.</p><p>The software is distributed under its applicable open-source licences. See <a href="/licensing">Open-source licences</a> for details. No commercial service or warranty is offered by this page.</p>'],
  licensing:['Open-source licences','<p>PDF SMYTHWORLD is an independently branded adaptation of the BentoPDF open-source project. Original authors and contributors retain their copyrights. The application includes third-party software with its own applicable licences.</p><p>The main application is licensed under GNU Affero General Public License v3.0. The corresponding source for this deployment is available in <a href="'+SOURCE+'">the public fork</a>.</p><p><a href="/LICENSE.txt">Read the AGPL-3.0 licence</a> · <a href="'+SOURCE+'/blob/main/LICENSE">Licence in source repository</a></p><p>Third-party engine names and attribution are retained where needed. SmythWorld IT Solutions operates and customises this deployment.</p>'],
  kura:['PDF tools','<p>This portal focuses on PDF tools. <a href="/">Browse the available tools.</a></p>'],
  'hyper-compress':['PDF tools','<p>Use the <a href="/compress-pdf">Compress PDF</a> tool to reduce file size.</p>'],
  advertise:['PDF tools','<p><a href="/">Browse PDF SMYTHWORLD tools.</a></p>']
};
function infoPage(slug) {
  const [title,copy]=pages[slug];
  const meta=slug==='licensing'?'Open-source licence and corresponding source information for PDF SMYTHWORLD.':title+' — PDF SMYTHWORLD';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+encode(meta)+'"><title>'+title+' | '+BRAND+'</title><link rel="canonical" href="'+ORIGIN+'/'+slug+'"><link rel="icon" href="'+SOCIAL+'"><style>body{margin:0;background:#111827;color:#e5e7eb;font:16px/1.7 system-ui,sans-serif}header,footer{padding:18px 24px;background:#1f2937}header a{display:flex;align-items:center;gap:12px;color:white;text-decoration:none;font-weight:700;font-size:20px}header img{width:42px;height:42px;object-fit:contain}main{max-width:800px;margin:50px auto;padding:0 24px}h1{font-size:2.3rem;line-height:1.2;color:white}h2{font-size:1.3rem;color:white}a{color:#a5b4fc}footer{font-size:13px;text-align:center}footer a{margin:0 4px}.button{display:inline-block;padding:9px 16px;border:1px solid #6373b7;border-radius:8px;text-decoration:none}</style></head><body><header><a href="/"><img src="'+LOGO+'" alt="">'+BRAND+'</a></header><main><p><a href="/">All PDF tools</a></p><h1>'+title+'</h1>'+copy+'</main><footer>'+credit+' · '+legalLinks+'</footer></body></html>';
}
function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(ignoredDirs.has(e.name)?[]:walk(path.join(dir,e.name))):[path.join(dir,e.name)]);
}
function rewriteJsonValues(value) {
  if(typeof value==='string') return brandText(value);
  if(Array.isArray(value)) return value.map(rewriteJsonValues);
  if(value&&typeof value==='object') return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,rewriteJsonValues(v)]));
  return value;
}
export function updateDist(dist) {
  if(!fs.existsSync(path.join(dist,'index.html')))throw new Error('Production build missing index.html');
  if(!fs.existsSync(path.join(dist,LOGO)))throw new Error('Brand logo missing');
  // The fork is a PDF toolkit, not a republished copy of the original blog,
  // ads, testimonials, commercial products, funding or author profiles.
  for(const name of ['blog','docs','funding.json','.well-known/funding-manifest-urls','images/author-alam.jpg','images/badge.svg','images/nvidia-inception.svg','images/vultr-logo-dark.svg','images/vultr-logo-light.svg','images/gdpr.svg','images/ccpa.svg','images/hipaa.svg'])fs.rmSync(path.join(dist,name),{recursive:true,force:true});
  for(const file of walk(dist).filter(f=>f.endsWith('.html'))) {
    const rel=path.relative(dist,file).split(path.sep).join('/');
    if(rel.includes('/blog/')||rel.includes('/docs/')) {fs.rmSync(file,{force:true});continue;}
    const slug=path.basename(file,'.html');
    if(legacyPages.has(slug)){fs.writeFileSync(file,infoPage(slug));continue;}
    const route='/'+rel.replace(/(?:^|\/)index\.html$/,m=>m.startsWith('/')?'/':'').replace(/\.html$/,'');
    fs.writeFileSync(file,brandHtml(fs.readFileSync(file,'utf8'),route));
  }
  for(const slug of Object.keys(pages)) fs.writeFileSync(path.join(dist,slug+'.html'),infoPage(slug));
  const locales=path.join(dist,'locales');
  if(fs.existsSync(locales))for(const lang of fs.readdirSync(locales,{withFileTypes:true}))if(lang.isDirectory())for(const name of fs.readdirSync(path.join(locales,lang.name)))if(name.endsWith('.json')){
    const file=path.join(locales,lang.name,name),data=rewriteJsonValues(JSON.parse(fs.readFileSync(file,'utf8')));
    if(name==='common.json'&&data.footer) data.footer.copyright='Made by SmythWorld IT Solutions';
    fs.writeFileSync(file,JSON.stringify(data));
  }
  const mf=path.join(dist,'site.webmanifest');if(fs.existsSync(mf)){const m=JSON.parse(fs.readFileSync(mf,'utf8'));m.name=BRAND;m.short_name='PDF SMYTHWORLD';m.description='Browser-based PDF tools by SmythWorld IT Solutions';fs.writeFileSync(mf,JSON.stringify(m,null,2));}
  fs.copyFileSync(new URL('../LICENSE',import.meta.url),path.join(dist,'LICENSE.txt'));
  const sitemap=walk(dist).filter(f=>f.endsWith('.html')&&!['404','kura','hyper-compress','advertise','wasm-settings'].includes(path.basename(f,'.html'))).map(f=>ORIGIN+'/'+path.relative(dist,f).split(path.sep).join('/').replace(/(?:^|\/)index\.html$/,m=>m.startsWith('/')?'/':'').replace(/\.html$/,''));
  fs.writeFileSync(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...new Set(sitemap)].map(url=>'<url><loc>'+encode(url)+'</loc></url>').join('')+'</urlset>\n');
  const robot=path.join(dist,'robots.txt');if(fs.existsSync(robot))fs.writeFileSync(robot,brandText(fs.readFileSync(robot,'utf8')));
  console.log('[SmythWorld] Branded public site and '+sitemap.length+' local pages; preserved PDF engines and licensing.');
}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) updateDist(path.resolve(process.argv[2]||'dist'));
