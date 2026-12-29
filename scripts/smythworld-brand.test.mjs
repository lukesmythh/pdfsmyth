import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { BRAND, WEBSITE, SOURCE, ORIGIN, brandText, brandHtml, localHref, updateDist, prepareSeoPages } from './smythworld-brand.mjs';

test('brand and local resources are rewritten without changing engine packages', () => {
  assert.equal(brandText('BentoPDF at https://www.bentopdf.com/edit-pdf-text'), BRAND+' at '+ORIGIN+'/edit-pdf-text');
  assert.equal(localHref('https://www.bentopdf.com/docs/tools/edit-pdf'),'/help');
  assert.equal(localHref('https://github.com/alam00000/bentopdf/'),'/licensing');
  assert.equal(localHref('https://discord.gg/Bgq3Ay3f2w'),null);
  const engine='https://cdn.jsdelivr.net/npm/@bentopdf/pymupdf-wasm@0.11.16/';
  assert.equal(localHref(engine),engine);
  assert.equal(brandText(engine),engine);
});
test('editor controls and license/source links remain available', () => {
  const input='<html><head><title>Edit PDF - BentoPDF</title><meta property="og:image" content="https://www.bentopdf.com/images/og-edit.png"><link rel="canonical" href="https://www.bentopdf.com/edit-pdf"></head><body><a href="https://discord.gg/Bgq3Ay3f2w">Discord</a><a href="https://www.bentopdf.com/docs">Docs</a><button id="export">Export</button><footer></footer></body></html>';
  const result=brandHtml(input,'/edit-pdf');
  assert.ok(result.includes(BRAND));
  assert.ok(result.includes(WEBSITE));
  assert.ok(!result.includes(SOURCE));
  assert.ok(result.includes('href="/licensing"'));
  assert.ok(result.includes('href="/help"'));
  assert.ok(result.includes('id="export"'));
  assert.ok(result.includes(ORIGIN+'/edit-pdf'));
  assert.doesNotMatch(result,/bentopdf\.com|Discord|discord\.gg/);
});
test('production output branding removes promotional blog and creates accessible local support pages',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'smythworld-brand-'));
  try{
    fs.mkdirSync(path.join(dir,'images'),{recursive:true});fs.writeFileSync(path.join(dir,'images/allpdftools-icon.webp'),'fixture');
    fs.mkdirSync(path.join(dir,'blog'));fs.writeFileSync(path.join(dir,'blog/index.html'),'upstream blog');
    fs.writeFileSync(path.join(dir,'index.html'),'<html><head><title>PDF Tools</title></head><body><footer></footer></body></html>');
    fs.writeFileSync(path.join(dir,'edit-pdf-text.html'),'<html><head><title>Edit PDF Text | BentoPDF</title></head><body><button id="export">Export</button></body></html>');
    updateDist(dir);
    assert.ok(!fs.existsSync(path.join(dir,'blog')));
    assert.ok(fs.readFileSync(path.join(dir,'licensing.html'),'utf8').includes(SOURCE));
    const contact=fs.readFileSync(path.join(dir,'contact.html'),'utf8');
    assert.ok(contact.includes('mailto:support@allpdftools.online'));
    assert.ok(!contact.includes(SOURCE));
    assert.ok(contact.includes('Report a bug by email'));
    assert.ok(contact.includes('Request a feature by email'));
    assert.ok(fs.readFileSync(path.join(dir,'help.html'),'utf8').includes('lang="bn"'));
    assert.ok(fs.readFileSync(path.join(dir,'404.html'),'utf8').includes('noindex, follow'));
    const sitemap=fs.readFileSync(path.join(dir,'sitemap.xml'),'utf8');
    assert.ok(sitemap.includes(ORIGIN+'/edit-pdf-text'));
    assert.ok(!sitemap.includes(ORIGIN+'/404'));
    assert.ok(sitemap.includes(ORIGIN+'/bengali-pdf-editor'));
    assert.ok(sitemap.includes(ORIGIN+'/bangla-pdf-editor'));
    assert.ok(!sitemap.includes('bentopdf.com'));
    assert.ok(fs.readFileSync(path.join(dir,'edit-pdf-text.html'),'utf8').includes('id="export"'));
    assert.ok(fs.existsSync(path.join(dir,'LICENSE.txt')));
    for(const name of ['index.html','edit-pdf-text.html','privacy.html','bangla-pdf-editor.html']){
      const html=fs.readFileSync(path.join(dir,name),'utf8');
      assert.equal((html.match(/name="google-adsense-account"/g)||[]).length,1);
      assert.ok(html.includes('<meta name="google-adsense-account" content="ca-pub-4332081985732145"></head>'));
      assert.doesNotMatch(html,/pagead2\.googlesyndication\.com/);
    }
    assert.equal(fs.readFileSync(path.join(dir,'ads.txt'),'utf8'),'google.com, pub-4332081985732145, DIRECT, f08c47fec0942fa0\n');
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
});

test('Bengali SEO landing pages exist before upstream audit',()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'allpdf-seo-'));
  try {
    prepareSeoPages(dir);
    for (const [slug,lang] of [['bengali-pdf-editor','en'],['bangla-pdf-editor','bn']]) {
      const html=fs.readFileSync(path.join(dir,slug+'.html'),'utf8');
      assert.ok(html.includes('<html lang="'+lang+'">'));
      assert.ok(html.includes('rel="canonical" href="'+ORIGIN+'/'+slug+'"'));
      assert.ok(html.includes('hreflang="en" href="'+ORIGIN+'/bengali-pdf-editor"'));
      assert.ok(html.includes('hreflang="bn" href="'+ORIGIN+'/bangla-pdf-editor"'));
      assert.ok(html.includes('href="/edit-pdf-text"'));
      assert.doesNotMatch(html,/[—–]/);
    }
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
