const fs=require('fs');let h=fs.readFileSync('app.tpl.html','utf8');
const inc=f=>fs.readFileSync(f,'utf8');
h=h.replace('/*I18N*/',()=>inc('i18n.js')).replace('/*ADM*/',()=>inc('admin.js'));
fs.writeFileSync('index.html',h);fs.writeFileSync('page.js','module.exports='+JSON.stringify(h)+';\n');
