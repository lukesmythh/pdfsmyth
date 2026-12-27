// Original editorial guidance, separate from PDF processing interfaces.
export const guides = {
  "edit-pdf-text": [
    "Edit PDF text in English and Bengali",
    "Correct editable text in a PDF using English or Bengali fonts and phonetic input.",
    "Correct a spelling error in a school notice without rebuilding the entire document.",
    "Select editable text; choose Noto Sans Bengali or Noto Serif Bengali for Bangla; enable phonetic input and type amar nam followed by a space; export and reopen the PDF.",
    "Scanned pages need OCR first. Original fonts may be unavailable, and changed text may reflow.",
    "ocr-pdf,edit-pdf"
  ],
  "merge-pdf": [
    "Combine PDF files in order",
    "Merge complete PDF files or selected pages into one document.",
    "Combine an application, supporting certificates and attachments in submission order.",
    "Select PDFs; arrange files or individual pages; specify ranges if needed; merge and inspect section boundaries.",
    "Check bookmarks, forms and signatures after merging; password protection may need to be reapplied.",
    "split-pdf,organize-pdf"
  ],
  "split-pdf": [
    "Separate PDF pages",
    "Split a PDF into smaller documents or selected page ranges.",
    "Separate chapters of a long handbook for distribution.",
    "Open the PDF; choose the available split mode or ranges; run the tool; inspect the resulting page counts.",
    "Printed page labels can differ from PDF page positions.",
    "extract-pages,merge-pdf"
  ],
  "compress-pdf": [
    "Reduce PDF file size",
    "Compress a PDF for sharing while checking document readability.",
    "Prepare a scanned application for an upload limit.",
    "Open the PDF; choose available compression settings; process the file; compare size and legibility.",
    "A specific size is not guaranteed; fine print and images can lose quality.",
    "compress-pdf-for-email,ocr-pdf"
  ],
  "ocr-pdf": [
    "Make scanned PDF text searchable",
    "Recognize text in scanned PDF pages with OCR.",
    "Make a scanned notice searchable for names or dates.",
    "Open the scanned PDF; select the appropriate recognition language if available; run OCR; search for a known word in the output.",
    "Recognition errors are common with blurred scans and complex layouts; verify names and numbers.",
    "deskew-pdf,pdf-to-text"
  ],
  "pdf-to-word": [
    "Convert PDF to Word",
    "Convert PDF content to a Word document for further editing.",
    "Reuse text from a document when the original Word file is unavailable.",
    "Select the PDF; run conversion; open the result in a word processor; compare tables and paragraphs.",
    "Complex layouts and scanned text may not convert accurately.",
    "ocr-pdf,word-to-pdf"
  ],
  "jpg-to-pdf": [
    "Convert JPG images to PDF",
    "Combine JPG images into a PDF document.",
    "Package photographed receipts into one attachment.",
    "Select JPG images; arrange them and choose available page settings; convert; inspect orientation and margins.",
    "Image resolution limits readability; conversion does not recognize text.",
    "image-to-pdf,ocr-pdf"
  ],
  "protect-pdf": [
    "Password protect a PDF",
    "Add password protection to a PDF before sharing.",
    "Protect a confidential attachment and communicate the password separately.",
    "Select the PDF; choose available protection settings; enter a strong password; export and test opening the result.",
    "Keep the password safely; encryption does not prevent an authorized recipient from copying information.",
    "unlock-pdf,change-permissions"
  ],
  "unlock-pdf": [
    "Unlock an authorized PDF",
    "Remove password protection from a PDF you are authorized to modify.",
    "Prepare your own protected document for a workflow that requires an unencrypted file.",
    "Select the PDF; provide the password when required; process and verify the output.",
    "This is not a password recovery tool. Only modify files you are authorized to access.",
    "protect-pdf,merge-pdf"
  ],
  "organize-pdf": [
    "Organize PDF pages",
    "Reorder and organize pages in a PDF.",
    "Put scanned application pages back into their intended sequence.",
    "Open the PDF; inspect thumbnails; arrange pages using available controls; export and check the sequence.",
    "Check page references and signatures after rearranging.",
    "rotate-pdf,delete-pages"
  ],
  "pdf-to-jpg": [
    "Convert PDF pages to JPG",
    "Render PDF pages as JPG images.",
    "Create image previews of a brochure for sharing.",
    "Open the PDF; choose available page and quality settings; convert; inspect the images.",
    "JPG is lossy and does not preserve selectable PDF text.",
    "jpg-to-pdf,pdf-to-png"
  ],
  "word-to-pdf": [
    "Convert Word documents to PDF",
    "Create a PDF from a Word document.",
    "Share a finalized letter with a consistent page layout.",
    "Select the Word file; convert; open the PDF and compare page breaks and fonts.",
    "Missing fonts and complex Word features can change layout.",
    "pdf-to-word,merge-pdf"
  ]
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function addToolGuide(html,slug,origin){
 const g=guides[slug];if(!g)return html;
 const [title,desc,use,steps,limit,related]=g;
 const full=title+' | PDF SMYTHWORLD';
 html=html.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(full)+'</title>');
 html=html.replace(/<meta\b[^>]*(?:name|property)=["'](?:description|title|og:title|og:description|twitter:title|twitter:description)["'][^>]*>/gi,'');
 const meta=[['name','description',desc],['property','og:title',full],['property','og:description',desc],['name','twitter:title',full],['name','twitter:description',desc]].map(([k,n,v])=>'<meta '+k+'="'+n+'" content="'+esc(v)+'">').join('');
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:title,url:origin+'/'+slug,description:desc,applicationCategory:'UtilitiesApplication',operatingSystem:'Web browser'}).replaceAll('<','\\u003c');
 html=html.replace('</head>',meta+'<script type="application/ld+json">'+schema+'</script></head>');
 const links=related.split(',').map(x=>'<a href="/'+x+'">'+esc(x.replaceAll('-',' '))+'</a>').join(' · ');
 const guide='<section data-sw-tool-guide aria-label="Practical tool guide" style="box-sizing:border-box;max-width:880px;margin:24px auto;padding:24px;background:#fff;color:#243247;border:1px solid #dbe2ea;border-radius:14px;line-height:1.65;flex:none"><h2 style="font-size:1.4rem;font-weight:700">'+esc(title)+': practical guide</h2><p>'+esc(desc)+'</p><h3 style="font-weight:700;margin-top:16px">When to use this tool</h3><p>'+esc(use)+'</p><h3 style="font-weight:700;margin-top:16px">How to use it</h3><ol style="list-style:decimal;padding-left:24px">'+steps.split('; ').map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><h3 style="font-weight:700;margin-top:16px">What should I check before sharing?</h3><p>'+esc(limit)+'</p><p style="margin-top:16px;color:#164c9c">Related tools: '+links+' · <a href="/help">Help</a></p></section>';
 // The direct text editor uses a fixed workspace: place its guide on the help page instead.
 if(slug==='edit-pdf-text')return html;
 return /<footer\b/i.test(html)?html.replace(/<footer\b/i,guide+'<footer'):html.replace('</body>',guide+'</body>');
}
