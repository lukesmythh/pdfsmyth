// Analytics is limited to the homepage; no Google tag in PDF workspaces.
const measurementId='G-PT0MLJWFX0';
const preferenceKey='allpdf.analytics.v1';
const production=location.hostname==='allpdftools.online';
const banner=document.querySelector<HTMLElement>('#sw-analytics-consent');
const accept=document.querySelector<HTMLButtonElement>('#sw-analytics-accept');
const reject=document.querySelector<HTMLButtonElement>('#sw-analytics-reject');
const settings=document.querySelector<HTMLButtonElement>('#sw-analytics-settings');
type Choice='allow'|'reject';
type GAWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;[key:string]:unknown};
const ga=window as unknown as GAWindow;
const disableKey='ga-disable-'+measurementId;
let running=false;
let choice:Choice|null=null;
try{const saved=localStorage.getItem(preferenceKey);if(saved==='allow'||saved==='reject')choice=saved;}catch{/* storage unavailable */}
ga[disableKey]=true;
function command(...args:unknown[]){ga.gtag?.(...args);}
function cleanCookies(){
  for(const cookie of document.cookie.split(';')){
    const name=cookie.split('=')[0].trim();
    if(name==='_ga'||name.startsWith('_ga_')){
      document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax; Secure';
      document.cookie=name+'=; Max-Age=0; path=/; domain=allpdftools.online; SameSite=Lax; Secure';
    }
  }
}
function start(){
  if(!production||running||choice!=='allow'||!banner)return;
  running=true;ga[disableKey]=false;
  ga.dataLayer=ga.dataLayer||[];
  ga.gtag=function(){ga.dataLayer?.push(arguments);};
  command('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  command('set',{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:'https://allpdftools.online/',page_title:'All PDF Tools',page_referrer:''});
  command('js',new Date());
  command('config',measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:'https://allpdftools.online/',page_title:'All PDF Tools',page_referrer:''});
  command('event','page_view',{page_location:'https://allpdftools.online/',page_title:'All PDF Tools',page_referrer:''});
  const script=document.createElement('script');script.async=true;script.referrerPolicy='no-referrer';script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;document.head.append(script);
}
function save(next:Choice){
  choice=next;try{localStorage.setItem(preferenceKey,next)}catch{/* session only */}
  if(banner)banner.hidden=true;
  if(next==='allow'){start();return;}
  ga[disableKey]=true;
  if(running){command('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});cleanCookies();location.reload();}
  else cleanCookies();
}
accept?.addEventListener('click',()=>save('allow'));
reject?.addEventListener('click',()=>save('reject'));
settings?.addEventListener('click',()=>{if(banner){banner.hidden=false;reject?.focus();}});
if(banner)banner.hidden=choice!==null;
if(choice==='allow')start();
window.addEventListener('storage',e=>{if(e.key===preferenceKey&&e.newValue!=='allow'&&running){ga[disableKey]=true;cleanCookies();location.reload();}});
document.addEventListener('click',e=>{
  if(!running||choice!=='allow'||!(e.target instanceof Element))return;
  const link=e.target.closest<HTMLAnchorElement>('a.tool-card,.sw-quick a,.sw-recent-list a,.sw-tools-panel a,.sw-desktop-link,.sw-feature > a');
  if(!link)return;
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin||!/^\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url.pathname))return;
  command('event','tool_open',{tool_slug:url.pathname.slice(1),page_location:'https://allpdftools.online/',page_title:'All PDF Tools',page_referrer:''});
});
export {};
