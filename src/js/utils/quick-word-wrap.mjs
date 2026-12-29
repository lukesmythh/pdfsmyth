export function wrapPlainText(text,maxWidth,measure){
 const lines=[];
 for(const logical of text.split('\n')){
  if(!logical){lines.push('');continue;}
  let line='';
  for(const c of logical){
   if(line&&measure(line+c)>maxWidth){
    const space=line.lastIndexOf(' ');
    if(c===' '){lines.push(line);line='';continue;}
    if(space>0){lines.push(line.slice(0,space));line=line.slice(space+1);}
    else{lines.push(line);line='';}
   }
   if(!line&&c===' '&&lines.length)continue;
   line+=c;
  }
  lines.push(line);
 }
 return lines;
}
