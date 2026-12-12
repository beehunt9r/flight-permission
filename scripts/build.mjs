import { cp, rm, writeFile } from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await cp('src','dist',{recursive:true});
await writeFile('dist/.nojekyll','');
console.log('Built dist/');
