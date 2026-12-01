import {cp,mkdir,rm}from'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const name of ['index.html','js','style','meta','favicon.ico','LICENSE.txt'])await cp(name,`dist/${name}`,{recursive:true});
