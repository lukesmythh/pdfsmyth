import { transliterateBengali } from './avro-phonetic.js';
// Curated spelling alternatives; no remote dictionary or document data leaves the browser.
const alternatives=Object.freeze({
  shob:['সব','শব'],sob:['সব','শব'],shathe:['সাথে','সঙ্গে'],sathe:['সাথে','সঙ্গে'],
  valo:['ভালো','ভাল'],bhalo:['ভালো','ভাল'],bhalobasha:['ভালোবাসা','ভালবাসা'],
  bangla:['বাংলা'],bangladesh:['বাংলাদেশ'],kolkata:['কলকাতা'],shikkha:['শিক্ষা'],
  nam:['নাম'],naam:['নাম'],amar:['আমার'],ami:['আমি'],apni:['আপনি'],tumi:['তুমি'],
  school:['স্কুল'],skul:['স্কুল'],porikkha:['পরীক্ষা'],poriksha:['পরীক্ষা'],
  proshno:['প্রশ্ন'],prashna:['প্রশ্ন'],uttor:['উত্তর'],shomoy:['সময়','সময়'],
  somoy:['সময়','সময়'],shundor:['সুন্দর'],sundor:['সুন্দর'],
  dhonnobad:['ধন্যবাদ'],dhanyabad:['ধন্যবাদ'],shubho:['শুভ'],subho:['শুভ'],
  kotha:['কথা','কোথা'],kothay:['কোথায়','কোথায়'],karon:['কারণ'],
  boi:['বই'],bari:['বাড়ি','বাড়ি'],shohor:['শহর'],gram:['গ্রাম'],
  kaj:['কাজ'],kaje:['কাজে'],notun:['নতুন'],purono:['পুরোনো','পুরনো'],
  ekti:['একটি'],ekta:['একটা'],sokal:['সকাল'],rat:['রাত'],din:['দিন']
});
export function bengaliCandidates(raw){
 if(typeof raw!=='string'||! /^[a-zA-Z0-9]{1,80}$/.test(raw))return [];
 const primary=transliterateBengali(raw);
 const list=[primary,...(Object.hasOwn(alternatives,raw.toLowerCase())?alternatives[raw.toLowerCase()]:[])];
 return [...new Set(list.filter(x=>typeof x==='string'&&x!==raw))].slice(0,5);
}
