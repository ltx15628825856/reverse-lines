import{readdirSync as ls,readFileSync as rd,writeFileSync as wr}from'node:fs';
const name=ls('/input')[0];
const body=rd('/input/'+name,'utf8');
const rows=body?body.replace(/\n$/,'').split('\n'):[];
const flipped=rows.map(row=>Array.from(row).reverse().join(''));
wr('/output/'+name.replace(/\.in$/,'.out'),flipped.length?flipped.join('\n')+'\n':'');
