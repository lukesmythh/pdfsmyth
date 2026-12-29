import JSZip from 'jszip';
import {PDFDocument, StandardFonts} from 'pdf-lib';
import {wrapPlainText} from './quick-word-wrap.mjs';

const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const unsupported='Quick PDF supports basic English DOCX text only. Select Full document conversion for this file.';
export async function quickWordPdf(file:File):Promise<Blob>{
  if(!/\.docx$/i.test(file.name)||file.size>5*1024*1024)throw Error(unsupported);
  const zip=await JSZip.loadAsync(await file.arrayBuffer());
  // Refuse richer structures rather than silently dropping document content.
  if(Object.keys(zip.files).some(n=>/^word\/(media\/|header\d*\.xml|footer\d*\.xml|footnotes\.xml|endnotes\.xml|embeddings\/|charts\/|comments\d*\.xml)/i.test(n)))throw Error(unsupported);
  const entry=zip.file('word/document.xml');
  if(!entry)throw Error('Invalid DOCX document.');
  const xml=await entry.async('string');
  if(xml.length>2_000_000||/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error(unsupported);
  const doc=new DOMParser().parseFromString(xml,'application/xml');
  if(doc.getElementsByTagName('parsererror').length)throw Error('Invalid DOCX document.');
  const body=doc.getElementsByTagNameNS(W,'body')[0];
  if(!body)throw Error(unsupported);
  const complex=['tbl','drawing','pict','object','altChunk','sdt','ins','del','fldSimple','fldChar','instrText','numPr','sym','footnoteReference','endnoteReference','txbxContent','oMath','hyperlink'];
  if(complex.some(n=>body.getElementsByTagNameNS(W,n).length)||body.getElementsByTagNameNS('*','oMath').length)throw Error(unsupported);
  const paragraphs=Array.from(body.getElementsByTagNameNS(W,'p')).map(p=>{
    let text='';
    for(const el of Array.from(p.getElementsByTagNameNS(W,'*'))){
      if(el.localName==='t')text+=el.textContent||'';
      else if(el.localName==='tab')text+='    ';
      else if(el.localName==='br'||el.localName==='cr')text+='\n';
    }
    return text;
  });
  if(!paragraphs.some(p=>p.trim()))throw Error('No supported text found. Select Full document conversion.');
  if(paragraphs.some(p=>/[^\x20-\x7e\n]/.test(p)))throw Error(unsupported);
  const pdf=await PDFDocument.create();
  const font=await pdf.embedFont(StandardFonts.Helvetica);
  const width=595.28,height=841.89,margin=48,size=11,lineHeight=16;
  let page=pdf.addPage([width,height]),y=height-margin;
  for(const paragraph of paragraphs){
    for(const line of wrapPlainText(paragraph,width-2*margin,t=>font.widthOfTextAtSize(t,size))){
      if(y<margin){page=pdf.addPage([width,height]);y=height-margin;}
      if(line)page.drawText(line,{x:margin,y,size,font});
      y-=lineHeight;
    }
    y-=5;
  }
  const bytes=await pdf.save();
  return new Blob([new Uint8Array(bytes)],{type:'application/pdf'});
}
