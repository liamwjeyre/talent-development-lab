const fs=require('node:fs');
const path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
fs.writeFileSync(path.join(__dirname,'index.html'),read('template.html').replace('/* ENGINE */',()=>read('engine.js')).replace('/* APP */',()=>read('app.js')));
console.log('Built standalone index.html');
