const fs=require('fs');let h=fs.readFileSync('app.tpl.html','utf8');
h=h.replace('/*I18N*/',()=>fs.readFileSync('i18n.js','utf8')).replace('/*ELS*/',()=>fs.readFileSync('elements.js','utf8'));
fs.writeFileSync('index.html',h);fs.writeFileSync('page.js','module.exports='+JSON.stringify(h)+';\n');
