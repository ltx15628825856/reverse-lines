import{readdirSync,readFileSync,writeFileSync}from'node:fs';
const f=readdirSync('/input')[0];
const t=readFileSync('/input/'+f,'utf8');
let o='';
if(t){const l=t.split('\n');if(t.endsWith('\n'))l.pop();o=l.map(s=>[...s].reverse().join('')).join('\n')+'\n';}
writeFileSync('/output/'+f.replace(/\.in$/,'.out'),o);
