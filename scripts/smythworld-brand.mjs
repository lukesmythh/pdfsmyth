import fs from 'node:fs';
import { addToolGuide } from './smythworld-tool-seo.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const BRAND='All PDF Tools';
export const COMPANY='SmythWorld IT Solutions';
export const WEBSITE='https://smythworld.netlify.app';
export const ORIGIN='https://allpdftools.online';
export const SUPPORT='support@allpdftools.online';
export const SOURCE='https://github.com/lukesmythh/pdfsmyth';
const LOGO='/images/allpdftools-icon.webp';
const SOCIAL='/images/allpdftools-header.webp';
const oldSite=/(?:https?:)?\/\/(?:www\.)?bentopdf\.com(?=\/|[?#"'\s]|$)/gi;
const oldSocial=/(?:https?:)?\/\/(?:www\.)?(?:discord\.gg\/Bgq3Ay3f2w|instagram\.com\/thebentopdf\/?|linkedin\.com\/company\/bentopdf\/?|linkedin\.com\/in\/abdullah-alam01\/?|(?:x|twitter)\.com\/(?:BentoPDF|alamdraws)\/?|(?:buymeacoffee\.com|ko-fi\.com)\/(?:bentopdf|alam00000)\/?)/gi;
const oldRepo=/(?:https?:)?\/\/(?:www\.)?github\.com\/alam00000\/bentopdf(?=\/|[?#"'\s]|$)/gi;
const legacyPages=new Set(['bengali-pdf-editor','bangla-pdf-editor','404','about','contact','faq','privacy','terms','licensing','kura','hyper-compress','advertise','help']);
const ignoredDirs=new Set(['assets','pdfjs-annotation-viewer','libreoffice-wasm','images','locales','fonts','vendor','wasm','ocr-fonts']);
const encode=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function brandText(s) {
  return s
    .replace(/\bcontact@bentopdf\.com\b/gi,SUPPORT)
    .replace(oldSite,ORIGIN)
    .replace(/PDF SMYTHWORLD/gi,BRAND)
    .replace(/pdfsmythworld\.netlify\.app/gi,'allpdftools.online')
    .replace(oldRepo,SOURCE)
    .replace(oldSocial,WEBSITE)
    .replace(/\bwww\.bentopdf\.com\b/gi,'allpdftools.online')
    .replace(/\bbentopdf\.com\b/gi,'allpdftools.online')
    .replace(/\bBento\s?PDF\b/g, BRAND);
}
export function localHref(raw) {
  const value=raw.trim();
  if (value===SOURCE || value.startsWith(SOURCE+'/')) return '/licensing';
  if (/^mailto:[^@]+@bentopdf\.com/i.test(value)) return 'mailto:'+SUPPORT;
  if (/^https?:\/\/(?:www\.)?github\.com\/alam00000\/bentopdf(?:[/?#]|$)/i.test(value)) return '/licensing';
  if (/^https?:\/\/(?:www\.)?github\.com\/alam00000\b/i.test(value)) return SOURCE;
  if (/^https?:\/\/(?:www\.)?(?:discord\.gg|discord\.com\/invite|buymeacoffee\.com|ko-fi\.com|paypal\.me|patreon\.com|github\.com\/sponsors|opencollective\.com|instagram\.com\/thebentopdf|linkedin\.com\/(?:company\/bentopdf|in\/abdullah-alam01)|(?:x|twitter)\.com\/(?:BentoPDF|alamdraws)|reddit\.com\/r\/[^/]+\/comments\/.*bentopdf)/i.test(value)) return null;
  const candidate=value.replace(oldSite,ORIGIN);
  const relative=candidate.startsWith(ORIGIN)?candidate.slice(ORIGIN.length)||'/':candidate;
  if (/^(?:\.\/|\/)?docs(?:\/|$|[?#])/i.test(relative)) return '/help';
  if (/^(?:\.\/|\/)?blog(?:\/|$|[?#])/i.test(relative)) return '/about';
  if (/^\/?(?:kura|hyper-compress|advertise)(?:\.html)?(?:\/|$|[?#])/i.test(relative)) return '/';
  return candidate;
}

const credit='<a data-smythworld-credit="true" href="'+WEBSITE+'" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">Powered by SmythWorld IT Solutions</a>';
const legalLinks='<a href="/licensing" style="color:inherit;text-decoration:underline">Licences &amp; source</a> · <a href="/privacy" style="color:inherit;text-decoration:underline">Privacy</a> · <a href="/terms" style="color:inherit">Terms</a> · <a href="/about" style="color:inherit">About</a> · <a href="/contact" style="color:inherit">Contact</a> · <a href="/help" style="color:inherit;text-decoration:underline">Help</a>';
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
  const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:BRAND,url:ORIGIN+'/',publisher:{'@type':'Organization',name:COMPANY,url:WEBSITE,logo:ORIGIN+LOGO}}).replaceAll('<','\\u003c');
  s=s.replace(/<\/head>/i,'<meta name="author" content="'+COMPANY+'"><meta name="apple-mobile-web-app-title" content="'+BRAND+'"><meta property="og:site_name" content="'+BRAND+'"><meta property="og:image" content="'+ORIGIN+SOCIAL+'"><meta name="twitter:image" content="'+ORIGIN+SOCIAL+'"><link rel="canonical" href="'+canonical+'"><link rel="icon" type="image/webp" href="'+LOGO+'"><link rel="apple-touch-icon" href="/images/allpdftools-icon.webp"><script type="application/ld+json">'+schema+'</script></head>');
  // Footer templates already include credit, but editor pages with compact/no footer
  // also need a small visible credit without changing any editor controls.
  if(!s.includes('data-smythworld-credit')) {
    if(/<\/footer>/i.test(s)) s=s.replace(/<\/footer>/i,tinyFooter+'</footer>');
    else s=s.replace(/<\/body>/i,tinyFooter+'</body>');
  }
  // Rewrite social-image references to an asset controlled by this fork.
  s=s.replace(/(?:https?:\/\/(?:pdfsmythworld\.netlify\.app|allpdftools\.online))?\/images\/(?:og-|twitter-)[a-z0-9_-]+\.(?:png|jpe?g|webp)/gi,ORIGIN+SOCIAL);
  return s;
}

const pages={
  'bengali-pdf-editor':["Free Bengali PDF text editor","<p class=\"support-eyebrow\">ENGLISH &amp; বাংলা PDF EDITING</p><p>Edit existing text in supported PDFs and type Bengali with an English keyboard using the built-in phonetic input. No account is required.</p><p><a class=\"button support-primary\" href=\"/edit-pdf-text\">Open Bengali PDF text editor</a> · <a href=\"#bangla-guide\" lang=\"bn\">বাংলায় নির্দেশিকা</a></p><h2>How to edit Bengali text in a PDF</h2><ol><li>Open the PDF text editor and choose your file.</li><li>Select an editable text paragraph.</li><li>Choose a suitable Bengali font, such as Noto Sans Bengali or Noto Serif Bengali, if needed.</li><li>Enable Bengali phonetic input, type a word in English letters and press Space to convert it.</li><li>Export the PDF and inspect Bengali characters, line spacing and layout.</li></ol><h2>Phonetic typing examples</h2><ul><li>ami → আমি</li><li>bangla → বাংলা</li><li>amar nam → আমার নাম</li><li>shikkha → শিক্ষা</li></ul><h2>Can I edit a scanned Bengali PDF?</h2><p>A scanned page is an image rather than editable text. OCR may help identify text, but accuracy, font matching and layout preservation depend on the document. Keep the original file.</p><h2>Does the original font remain unchanged?</h2><p>The editor attempts to work with existing PDF text and fonts where supported. A compatible Bengali font may be needed when the original font lacks Bengali glyphs. Always verify the exported file.</p><section lang=\"bn\" id=\"bangla-guide\"><h2>বাংলা PDF-এর লেখা সম্পাদনা করুন</h2><p>PDF Text Editor খুলে ফাইল নির্বাচন করুন। সম্পাদনাযোগ্য লেখা বেছে নিয়ে প্রয়োজন হলে বাংলা ফন্ট নির্বাচন করুন। Phonetic অপশন চালু করে ইংরেজি অক্ষরে বাংলা লিখুন এবং প্রতিটি শব্দের পরে স্পেস চাপুন। যেমন ami লিখলে আমি হবে। ডাউনলোডের পরে বানান, ফন্ট ও পৃষ্ঠার বিন্যাস পরীক্ষা করুন। স্ক্যান করা PDF-এর ক্ষেত্রে OCR প্রয়োজন হতে পারে।</p><p><a href=\"/edit-pdf-text\">বাংলা PDF সম্পাদনা শুরু করুন</a></p></section><h2>Related PDF tools</h2><p><a href=\"/merge-pdf\">Merge PDF</a> · <a href=\"/split-pdf\">Split PDF</a> · <a href=\"/compress-pdf\">Compress PDF</a> · <a href=\"/help\">PDF help centre</a> · <a href=\"/contact\">Contact support</a></p>"],
  'bangla-pdf-editor':["বাংলা PDF এডিটর","<p>ইংরেজি অক্ষর ব্যবহার করে বাংলা লিখুন এবং সম্পাদনাযোগ্য PDF-এর লেখা পরিবর্তন করুন।</p><p><a class=\"button support-primary\" href=\"/edit-pdf-text\">PDF সম্পাদনা শুরু করুন</a> · <a href=\"/bengali-pdf-editor\" lang=\"en\">English guide</a></p><h2>কীভাবে বাংলা PDF সম্পাদনা করবেন?</h2><ol><li>PDF Text Editor-এ ফাইল খুলুন।</li><li>সম্পাদনাযোগ্য লেখা নির্বাচন করুন।</li><li>প্রয়োজন হলে Noto Sans Bengali বা Noto Serif Bengali ফন্ট নির্বাচন করুন।</li><li>Phonetic অপশন চালু করুন এবং ইংরেজি অক্ষরে বাংলা লিখে স্পেস চাপুন।</li><li>PDF ডাউনলোড করে লেখা ও পৃষ্ঠার বিন্যাস পরীক্ষা করুন।</li></ol><h2>বাংলা টাইপিংয়ের উদাহরণ</h2><ul><li>ami → আমি</li><li>bangla → বাংলা</li><li>amar nam → আমার নাম</li><li>shikkha → শিক্ষা</li></ul><h2>স্ক্যান করা PDF কি সম্পাদনা করা যাবে?</h2><p>স্ক্যান করা পৃষ্ঠা মূলত একটি ছবি। লেখা শনাক্ত করতে OCR প্রয়োজন হতে পারে। মূল ফন্ট ও বিন্যাস সব ক্ষেত্রে বজায় রাখা সম্ভব নয়। মূল ফাইল সংরক্ষণ করুন।</p><h2>আরও সহায়তা</h2><p><a href=\"/help#bengali\">বাংলা সহায়িকা</a> · <a href=\"/contact\">সাপোর্ট</a> · <a href=\"/merge-pdf\">PDF একত্র করুন</a> · <a href=\"/compress-pdf\">PDF ছোট করুন</a></p>"],
  '404':['Page not found','<p class="support-eyebrow">ERROR 404</p><p>The page you requested may have moved or the address may be incorrect.</p><p><a class="button support-primary" href="/">Browse all PDF tools</a></p><div class="support-grid"><section><h2>Popular tools</h2><p><a href="/edit-pdf-text">Edit PDF Text</a> · <a href="/merge-pdf">Merge PDF</a> · <a href="/compress-pdf">Compress PDF</a></p></section><section><h2>Need help?</h2><p><a href="/help">PDF guides</a> · <a href="/contact">Contact support</a></p></section></div>'],
  about:["About All PDF Tools","<p>All PDF Tools is a browser-based document toolkit operated by SmythWorld IT Solutions, adapted from the open-source BentoPDF project. Our focus is practical document workflows, including English and Bengali text editing.</p><h2>Who it is for</h2><p>Students, school administrators, small businesses and individuals can combine pages, prepare smaller attachments and correct editable documents without installing a desktop editor.</p><h2>How we develop the toolkit</h2><p>We maintain and improve the toolkit with a focus on usability and reliability. We aim to preserve existing PDF features and test changes before release. PDF formats vary; always verify output against the original.</p><p><a href=\"/licensing\">Licences and source</a> · <a href=\"/contact\">Contact the operator</a></p>"],
  contact:['Contact & support','<div class="support-intro"><span class="support-eyebrow">ALL PDF TOOLS SUPPORT</span><p>Need help with a PDF tool, found a problem or have a suggestion? Contact our team directly by email.</p></div><section class="support-card"><h2>Email our support team</h2><p><a class="support-address" href="mailto:'+SUPPORT+'">'+SUPPORT+'</a></p><a class="button support-primary" href="mailto:'+SUPPORT+'?subject=All%20PDF%20Tools%20Support">Send an email</a><p class="support-note">Opens your email application. You can also copy the address into your preferred email service.</p></section><div class="support-grid"><section><h2>Report a bug</h2><p>Include the tool name, browser, device, steps and error message.</p><a href="mailto:'+SUPPORT+'?subject=Bug%20report%20-%20All%20PDF%20Tools&amp;body=Tool%3A%0ABrowser%20and%20device%3A%0ASteps%3A%0AExpected%20result%3A%0AActual%20result%3A">Report a bug by email</a></section><section><h2>Request a feature</h2><p>Share your idea and how it would help your work.</p><a href="mailto:'+SUPPORT+'?subject=Feature%20request%20-%20All%20PDF%20Tools&amp;body=Feature%3A%0AUse%20case%3A%0ASuggestion%3A">Request a feature by email</a></section></div><h2>Before contacting us</h2><p>Explore our <a href="/help">PDF guides</a> and <a href="/faq">frequently asked questions</a> for common solutions. For your privacy, do not send passwords, personal records or confidential PDFs. Use a non-sensitive sample if necessary.</p>'],
  faq:['Frequently asked questions',"<p>Find answers to common questions about PDF editing and conversion.</p><details class=\"faq-item\"><summary>Editing existing PDF text</summary><p>Open Edit PDF Text and select an editable paragraph. Scanned pages may need OCR first.</p></details><details class=\"faq-item\"><summary>Typing Bengali</summary><p>Select a Bengali font, enable phonetic input, type amar nam and press Space. Verify the exported text.</p></details><details class=\"faq-item\"><summary>Merging files</summary><p>Select multiple PDFs, arrange them in order, merge and check page boundaries.</p></details><details class=\"faq-item\"><summary>Splitting files</summary><p>Choose the page range or extraction options and check output page numbers.</p></details><details class=\"faq-item\"><summary>Compressing files</summary><p>Choose the available compression settings and compare size and readability.</p></details><details class=\"faq-item\"><summary>Converting documents</summary><p>Choose the correct source format and inspect fonts and layout after conversion.</p></details><details class=\"faq-item\"><summary>Password-protected PDFs</summary><p>Use the correct password and only process files you are authorized to access.</p></details><details class=\"faq-item\"><summary>File privacy</summary><p>Most tools run in your browser; some features need network resources. See our privacy policy.</p></details><p>Still need help? <a href=\"/contact\">Contact support</a>.</p>"],
  help:["PDF guides and help","<p><a href=\"#bengali\">বাংলা সহায়িকা ↓</a></p><p>Choose a workflow below. Keep the original document and check the exported copy before sharing.</p><h2>Editing English and Bengali text</h2><p>Open <a href=\"/edit-pdf-text\">Edit PDF Text</a>, select editable text and choose a suitable font. For Bengali, select Noto Sans Bengali or Noto Serif Bengali, enable phonetic input and type amar nam followed by a space. Review আমার নাম and check the exported PDF. Scanned pages may not contain editable text; OCR is a separate step.</p><h2>বাংলা PDF সম্পাদনা</h2><p>PDF খুলে সম্পাদনাযোগ্য লেখা নির্বাচন করুন। বাংলা ফন্ট বেছে নিয়ে phonetic অপশন চালু করুন। ইংরেজি অক্ষরে বাংলা লিখে স্পেস চাপুন। ডাউনলোড করার পরে লেখা ও অবস্থান যাচাই করুন।</p><h2>Combining documents</h2><p>Use <a href=\"/merge-pdf\">Merge PDF</a> to combine related files. Arrange them in the desired order, merge and inspect the first and last pages of each section.</p><h2>Extracting pages</h2><p>Use <a href=\"/split-pdf\">Split PDF</a> to separate selected pages. Check page numbering against the actual PDF rather than printed page labels.</p><h2>Smaller attachments</h2><p>Use <a href=\"/compress-pdf\">Compress PDF</a> and compare file size and readability. Image-heavy files may compress more than text-only files. Avoid excessive compression of fine print.</p><h2>Troubleshooting</h2><p>Try a smaller non-confidential sample if a tool fails. Some advanced features require internet access for engines or fonts. Report issues through <a href=\"/contact\">support</a>.</p><section lang=\"bn\" id=\"bengali\"><h2>বাংলা সহায়িকা</h2><p>মূল ফাইলটি সংরক্ষণ করুন এবং কাজ শেষে নতুন PDF পরীক্ষা করুন।</p><h3>PDF-এর লেখা সম্পাদনা</h3><ol><li><a href=\"/edit-pdf-text\">Edit PDF Text</a> খুলে PDF নির্বাচন করুন।</li><li>সম্পাদনাযোগ্য লেখা নির্বাচন করে বাংলা ফন্ট বেছে নিন।</li><li>Phonetic অপশন চালু করে ইংরেজি অক্ষরে amar nam লিখে স্পেস চাপুন।</li><li>আমার নাম ঠিকভাবে এসেছে কিনা দেখে PDF ডাউনলোড করুন।</li></ol><h3>PDF একত্র করা</h3><p><a href=\"/merge-pdf\">Merge PDF</a> খুলে ফাইল যোগ করুন, সঠিক ক্রমে সাজিয়ে একত্র করুন।</p><h3>PDF ভাগ করা</h3><p><a href=\"/split-pdf\">Split PDF</a> খুলে প্রয়োজনীয় পৃষ্ঠা নির্বাচন করুন।</p><h3>PDF ছোট করা</h3><p><a href=\"/compress-pdf\">Compress PDF</a> দিয়ে ফাইলের আকার কমিয়ে লেখা স্পষ্ট আছে কিনা দেখুন।</p><h3>ফাইল রূপান্তর</h3><p>হোমপেজ থেকে প্রয়োজনীয় conversion tool বেছে নিন। রূপান্তরের পরে ফন্ট ও পৃষ্ঠার বিন্যাস পরীক্ষা করুন।</p><h3>সমস্যা হলে</h3><p>গোপনীয় নথি পাঠাবেন না। টুলের নাম, ব্রাউজার ও সমস্যার বিবরণ <a href=\"mailto:support@allpdftools.online\">support@allpdftools.online</a>-এ পাঠান।</p></section>"],
  privacy:["Privacy policy","<p>All PDF Tools is operated by SmythWorld IT Solutions. This policy describes the website and its document tools.</p><h2>Documents and browser storage</h2><p>Most tools process files in your browser. Some features require external engines, fonts, language resources or network services, including signature validation. Browser storage may retain preferences or cached application resources. Clear site data to remove local preferences and caches. Do not submit confidential documents to external support channels.</p><h2>Hosting and support</h2><p>Netlify hosts the website; hosting and resource providers may receive IP addresses, request information and browser details when resources are requested. If you contact us, your chosen contact channel receives the information you provide. Support messages are received by our support email provider and used to respond to your enquiry. Please avoid sending sensitive documents.</p><h2>Advertising and analytics</h2><p>Advertising is not enabled in this release. Optional Google Analytics 4 runs on the homepage only after you allow analytics. It measures homepage visits and tool-link clicks using the tool route, not your PDF file, filename, search text or edits. Google may receive device and browser details, approximate location, referral information and analytics identifiers. You can reject analytics or withdraw permission using Privacy choices on the homepage. Withdrawal stops future tracking after reload and removes accessible first-party Google Analytics cookies; it does not erase previously collected data. Preferences are stored locally in your browser. If Google advertising is enabled in a future release, Google and its partners may use cookies, web beacons, IP addresses and other identifiers for advertising, measurement and fraud prevention. Applicable consent choices will be provided before activation. Learn <a href=\"https://policies.google.com/technologies/partner-sites\">how Google uses data on partner sites</a> and manage preferences at <a href=\"https://myadcenter.google.com/\">My Ad Center</a>.</p><h2>Questions</h2><p>Use our <a href=\"/contact\">contact page</a> for privacy questions. This policy will be reviewed when data practices change.</p>"],
  terms:["Terms of use","<p>Use All PDF Tools only for documents you own or are authorized to process. Do not use the tools to infringe rights, distribute malware or misrepresent official records.</p><h2>Document accuracy</h2><p>Keep original files. Verify page order, fonts, text, signatures and output quality before relying on an edited document. Editing may invalidate digital signatures. Scanned files may require OCR, which can introduce errors.</p><h2>Availability and licensing</h2><p>Tools are provided as available, subject to applicable law and the open-source licences. No guarantee of compatibility with every PDF is made. See <a href=\"/licensing\">licensing</a> for source and licence details.</p><h2>Support</h2><p>Report reproducible problems through <a href=\"/contact\">support</a>, using a non-confidential sample.</p>"],
  licensing:['Open-source licences','<p>All PDF Tools is an independently branded adaptation of the BentoPDF open-source project. Original authors and contributors retain their copyrights. The application includes third-party software with its own applicable licences.</p><p>The main application is licensed under GNU Affero General Public License v3.0. The corresponding source for this deployment is available in <a href="'+SOURCE+'">the public fork</a>.</p><p><a href="/LICENSE.txt">Read the AGPL-3.0 licence</a> · <a href="'+SOURCE+'/blob/main/LICENSE">Licence in source repository</a></p><p>Third-party engine names and attribution are retained where needed. SmythWorld IT Solutions operates and customises this deployment.</p>'],
  kura:['PDF tools','<p>This portal focuses on PDF tools. <a href="/">Browse the available tools.</a></p>'],
  'hyper-compress':['PDF tools','<p>Use the <a href="/compress-pdf">Compress PDF</a> tool to reduce file size.</p>'],
  advertise:['PDF tools','<p><a href="/">Browse All PDF Tools tools.</a></p>']
};
function infoPage(slug) {
  const [title,copy]=pages[slug];
  const isBangla=slug==='bangla-pdf-editor';
  const isBengali=isBangla||slug==='bengali-pdf-editor';
  const meta=isBangla?'ইংরেজি কিবোর্ড দিয়ে বাংলা লিখে PDF-এর লেখা সম্পাদনা করুন। বাংলা PDF এডিটরের ধাপে ধাপে নির্দেশিকা।':isBengali?'Edit Bengali PDF text online with English-to-Bengali phonetic typing. Learn how to select Bengali fonts, edit existing text and export your PDF.':slug==='licensing'?'Open-source licence and corresponding source information for All PDF Tools.':title+' — All PDF Tools';
  return '<!doctype html><html lang="'+(isBangla?'bn':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+encode(meta)+'"><title>'+title+' | '+BRAND+'</title>'+ (isBengali?'<link rel="alternate" hreflang="en" href="'+ORIGIN+'/bengali-pdf-editor"><link rel="alternate" hreflang="bn" href="'+ORIGIN+'/bangla-pdf-editor"><link rel="alternate" hreflang="x-default" href="'+ORIGIN+'/bengali-pdf-editor">':'')+'<meta property="og:title" content="'+encode(title+' | '+BRAND)+'"><meta property="og:description" content="'+encode(meta)+'"><meta property="og:url" content="'+ORIGIN+'/'+slug+'"><meta property="og:image" content="'+ORIGIN+SOCIAL+'"><meta property="og:type" content="website"><meta name="twitter:card" content="summary"><link rel="canonical" href="'+ORIGIN+'/'+slug+'">'+(slug==='404'?'<meta name="robots" content="noindex, follow">':'')+'<link rel="icon" href="'+LOGO+'"><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:#f8fafc;color:#243247;font:16px/1.7 system-ui,sans-serif}header,footer{padding:18px 24px;background:#fff;border-bottom:1px solid #dbe2ea}header a{display:flex;align-items:center;gap:12px;color:#172033;text-decoration:none;font-weight:700;font-size:20px}header img{width:clamp(160px,30vw,260px);height:auto;object-fit:contain}main{width:min(900px,calc(100% - 32px));flex:1;max-width:900px;margin:32px auto;padding:24px;background:white;border:1px solid #dbe2ea;border-radius:16px;box-sizing:border-box}h1{font-size:2.3rem;line-height:1.2;color:#172033}h2{font-size:1.3rem;color:#172033}a{color:#164c9c}footer{font-size:13px;text-align:center;margin-top:auto;line-height:2}a:focus-visible{outline:3px solid #2563eb;outline-offset:3px}@media(max-width:860px){main{margin:20px 12px;padding:20px}}footer a{margin:0 4px}.button{display:inline-block;padding:9px 16px;border:1px solid #6373b7;border-radius:8px;text-decoration:none}.support-eyebrow{font-size:12px;letter-spacing:.12em;font-weight:800;color:#b91c25}.support-card{border:1px solid #e2e8f0;background:#f8fafc;border-radius:12px;padding:24px;margin:24px 0}.support-card h2,.support-grid h2{margin-top:0}.support-address{font-weight:700;font-size:clamp(16px,3vw,21px);overflow-wrap:anywhere}.support-primary{background:#b91c25;color:#fff;border-color:#b91c25;font-weight:700;min-height:44px;box-sizing:border-box}.support-primary:hover{background:#991b1b}.support-note{font-size:13px;color:#475569}.support-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:16px;margin:24px 0}.support-grid section{border:1px solid #e2e8f0;border-radius:12px;padding:18px}.support-grid p{margin-bottom:0}.info-nav{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.info-nav a{font-size:14px;font-weight:600}.info-header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.faq-item{border:1px solid #dbe2ea;border-radius:10px;padding:12px 16px;margin:10px 0}.faq-item summary{cursor:pointer;font-weight:650;color:#172033}.faq-item p{margin:12px 0 4px}main section[lang=bn]{border-top:1px solid #dbe2ea;margin-top:32px;padding-top:20px}main h2{margin-top:28px}main a{overflow-wrap:anywhere}@media(max-width:600px){header,footer{padding:14px 16px}main{margin:16px auto}.support-card{padding:16px}}</style></head><body><header class="info-header"><a href="/"><img src="'+SOCIAL+'" alt="AllPdfTools.Online"></a><nav class="info-nav" aria-label="Support navigation"><a href="/">All tools</a><a href="/help">Guides</a><a href="/faq">FAQ</a><a href="/contact">Support</a></nav></header><main><p><a href="/">All PDF tools</a></p><h1>'+title+'</h1>'+copy+'</main><footer>'+credit+' · '+legalLinks+'</footer></body></html>';
}
export function prepareSeoPages(dist) {
  for (const slug of ['bengali-pdf-editor','bangla-pdf-editor']) {
    fs.writeFileSync(path.join(dist,slug+'.html'),infoPage(slug));
  }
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
    fs.writeFileSync(file,addToolGuide(brandHtml(fs.readFileSync(file,'utf8'),route),slug,ORIGIN));
  }
  for(const slug of Object.keys(pages)) fs.writeFileSync(path.join(dist,slug+'.html'),infoPage(slug));
  const locales=path.join(dist,'locales');
  if(fs.existsSync(locales))for(const lang of fs.readdirSync(locales,{withFileTypes:true}))if(lang.isDirectory())for(const name of fs.readdirSync(path.join(locales,lang.name)))if(name.endsWith('.json')){
    const file=path.join(locales,lang.name,name),data=rewriteJsonValues(JSON.parse(fs.readFileSync(file,'utf8')));
    if(name==='common.json'&&data.footer) data.footer.copyright='Powered by SmythWorld IT Solutions';
    fs.writeFileSync(file,JSON.stringify(data));
  }
  const mf=path.join(dist,'site.webmanifest');if(fs.existsSync(mf)){const m=JSON.parse(fs.readFileSync(mf,'utf8'));m.name=BRAND;m.short_name='PDF Tools';m.description='Browser-based PDF tools by SmythWorld IT Solutions';fs.writeFileSync(mf,JSON.stringify(m,null,2));}
  fs.copyFileSync(new URL('../LICENSE',import.meta.url),path.join(dist,'LICENSE.txt'));
  // Ownership verification only: no ad script or advertising requests.
  const adsenseMeta='<meta name="google-adsense-account" content="ca-pub-4332081985732145">';
  for(const file of walk(dist).filter(f=>f.endsWith('.html'))) {
    const html=fs.readFileSync(file,'utf8');
    if(!/<\/head>/i.test(html))continue;
    const next=html.replace(/<meta\b[^>]*\bname=["']google-adsense-account["'][^>]*>/gi,'').replace(/<\/head>/i,adsenseMeta+'</head>');
    fs.writeFileSync(file,next);
  }
  // Google-authorized seller record for this publisher.
  fs.writeFileSync(path.join(dist,'ads.txt'),'google.com, pub-4332081985732145, DIRECT, f08c47fec0942fa0\n');
  const sitemap=walk(dist).filter(f=>f.endsWith('.html')&&!['404','kura','hyper-compress','advertise','wasm-settings'].includes(path.basename(f,'.html'))&&!/<meta\b[^>]*name=["\']robots["\'][^>]*content=["\'][^"\']*noindex/i.test(fs.readFileSync(f,'utf8'))).map(f=>ORIGIN+'/'+path.relative(dist,f).split(path.sep).join('/').replace(/(?:^|\/)index\.html$/,m=>m.startsWith('/')?'/':'').replace(/\.html$/,''));
  fs.writeFileSync(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...new Set(sitemap)].map(url=>'<url><loc>'+encode(url)+'</loc></url>').join('')+'</urlset>\n');
  const robot=path.join(dist,'robots.txt');if(fs.existsSync(robot))fs.writeFileSync(robot,brandText(fs.readFileSync(robot,'utf8')));
  console.log('[SmythWorld] Branded public site and '+sitemap.length+' local pages; preserved PDF engines and licensing.');
}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) updateDist(path.resolve(process.argv[2]||'dist'));
