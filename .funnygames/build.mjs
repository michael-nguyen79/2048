import { copyFile, mkdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
const files=JSON.parse(await readFile(new URL('assets.json',import.meta.url),'utf8'));
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const name of files){await mkdir(path.dirname(`dist/${name}`),{recursive:true});await copyFile(name,`dist/${name}`);}
