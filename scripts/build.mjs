import {readFile,mkdir,writeFile,rm} from 'node:fs/promises';
const files=JSON.parse(await readFile('scripts/app-assets.json','utf8'));
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webmanifest:'application/manifest+json',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',apk:'application/vnd.android.package-archive'};
const assets={};
for(const version of ['0.6.0'])try {await readFile('downloads/Pocket-Aces-'+version+'.apk');files.push('downloads/Pocket-Aces-'+version+'.apk');}catch{}
for(const file of files){const data=await readFile(file);assets['/'+file]={data:data.toString('base64'),type:types[file.split('.').at(-1)]||'application/octet-stream'};}
await rm('dist',{recursive:true,force:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
const server=await readFile('worker/index.js','utf8');
await writeFile('dist/server/index.js',server+'\nconst ASSETS='+JSON.stringify(assets)+';\n');
await writeFile('dist/.openai/hosting.json',await readFile('.openai/hosting.json'));
console.log('Built Pocket Aces with '+files.length+' assets and offline teaching pages.');
