import './bundle-editorial.mjs';
import { mkdir, cp, rm, copyFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
for(const dir of ['src','assets'])await cp(dir,'dist/'+dir,{recursive:true});await copyFile('index.html','dist/index.html');
console.log('REALUX redesign candidate: modular static build ready in dist/');
