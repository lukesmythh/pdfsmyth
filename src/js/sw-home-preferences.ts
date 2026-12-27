// Homepage-only preferences. No documents or personal identifiers are stored.
const themeKey='allpdf.home.theme';
const languageKey='allpdf.home.language';
const historyKey='allpdf.home.recent';
const read=(key:string):string|null=>{try{return localStorage.getItem(key)}catch{return null}};
const write=(key:string,value:string):void=>{try{localStorage.setItem(key,value)}catch{/* private browsing */}};
type Recent={path:string,label:string};
const validPath=(path:string)=>/^\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path);
function loadRecent():Recent[]{
  try{
    const data:unknown=JSON.parse(read(historyKey)||'[]');
    return Array.isArray(data)?data.filter((x):x is Recent=>!!x&&typeof x.path==='string'&&validPath(x.path)&&typeof x.label==='string').slice(0,8):[];
  }catch{return []}
}
const theme=document.querySelector<HTMLSelectElement>('#sw-theme');
const language=document.querySelector<HTMLSelectElement>('#sw-language');
const recent=document.querySelector<HTMLElement>('#sw-recent');
const list=document.querySelector<HTMLElement>('#sw-recent-list');
const clear=document.querySelector<HTMLButtonElement>('#sw-clear-recent');
const media=window.matchMedia('(prefers-color-scheme: dark)');
let activeLanguage=read(languageKey)==='bn'?'bn':'en';
const storedTheme=read(themeKey);
let activeTheme=storedTheme==='dark'||storedTheme==='system'?storedTheme:'light';
function applyTheme(){document.body.dataset.swTheme=activeTheme==='system'?(media.matches?'dark':'light'):activeTheme;}
if(theme){theme.value=activeTheme;theme.addEventListener('change',()=>{activeTheme=theme.value as typeof activeTheme;write(themeKey,activeTheme);applyTheme()});}
media.addEventListener('change',applyTheme);
applyTheme();
const copy:Record<string,[string,string]>={
 '#tools-header h1 span':['Free online PDF tools for every document','সব ধরনের নথির জন্য বিনামূল্যে অনলাইন PDF টুল'],
 '.sw-feature strong':['Edit PDFs in বাংলা & English','বাংলা ও ইংরেজিতে PDF সম্পাদনা করুন'],
 '#sw-recent-title':['Recently used tools','সম্প্রতি ব্যবহৃত টুল'],
 '#sw-clear-recent span':['Clear history','ইতিহাস মুছুন'],
 'label[for=sw-theme]':['Appearance','থিম']
};
function applyLanguage(){
  document.body.dataset.swLanguage=activeLanguage;
  // Translate selected homepage chrome only; do not change the global editor locale.
  for(const [selector,values] of Object.entries(copy)){
    const el=document.querySelector(selector);if(el)el.textContent=values[activeLanguage==='bn'?1:0];
  }
  const intro=document.querySelector('.sw-intro');
  if(intro)intro.textContent=activeLanguage==='bn'?'ব্রাউজারেই PDF সম্পাদনা, রূপান্তর, সংকোচন ও সাজানোর টুল ব্যবহার করুন।':'Edit, convert, compress and organize your documents with free browser-based tools.';
}
if(language){language.value=activeLanguage;language.addEventListener('change',()=>{activeLanguage=language.value==='bn'?'bn':'en';write(languageKey,activeLanguage);applyLanguage()});}
applyLanguage();
function renderRecent(){
  if(!recent||!list)return;
  const items=loadRecent();list.replaceChildren();recent.hidden=items.length===0;
  for(const item of items){
    const a=document.createElement('a');a.href=item.path;a.className='sw-recent-card';
    const icon=document.createElement('span');icon.className='sw-recent-icon';icon.setAttribute('aria-hidden','true');
    const source=Array.from(document.querySelectorAll<HTMLAnchorElement>('a.tool-card')).find(x=>x.pathname===item.path);
    const original=source?.querySelector('svg,i');
    if(original)icon.append(original.cloneNode(true));else icon.textContent='PDF';
    const label=document.createElement('span');label.className='sw-recent-label';label.textContent=item.label;
    const arrow=document.createElement('span');arrow.className='sw-recent-arrow';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
    a.append(icon,label,arrow);list.append(a);
  }
}
clear?.addEventListener('click',()=>{write(historyKey,'[]');renderRecent();document.querySelector<HTMLInputElement>('#search-bar')?.focus()});
document.addEventListener('click',event=>{
  if(!(event.target instanceof Element))return;
  const a=event.target.closest<HTMLAnchorElement>('a.tool-card,.sw-quick a,.sw-recent-list a,.sw-tools-panel a,.sw-desktop-link,.sw-feature > a');
  if(!a)return;
  const url=new URL(a.href,location.href);
  if(url.origin!==location.origin||!validPath(url.pathname))return;
  const label=(a.querySelector('h3,.sw-recent-label')?.textContent||a.textContent||url.pathname.slice(1)).trim().slice(0,100);
  write(historyKey,JSON.stringify([{path:url.pathname,label},...loadRecent().filter(x=>x.path!==url.pathname)].slice(0,8)));
});
window.addEventListener('pageshow',renderRecent);
renderRecent();
