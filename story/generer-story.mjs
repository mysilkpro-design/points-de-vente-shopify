import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire(import.meta.url)('playwright');
process.chdir(import.meta.dirname);
const o=JSON.parse(fs.readFileSync('../carte/carte.json','utf8'));
const L=[o.metro,o.reu];
const dir='file://'+process.cwd()+'/';
const css=`@font-face{font-family:PF;src:url(${dir}polices/pf4.woff2)}@font-face{font-family:MO;font-weight:400;src:url(${dir}polices/mn4.woff2)}@font-face{font-family:MO;font-weight:700;src:url(${dir}polices/mn7.woff2)}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:MO;color:#2B1E16;background:#EDEBE7}
h1{font:400 104px/1.1 PF;text-wrap:balance}p{font-size:44px;line-height:1.45;text-wrap:balance}.a{position:absolute}.c{left:80px;right:80px;text-align:center}`;
const pin=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="21" fill="#F1D08D" stroke="#2B1E16" stroke-width="1.6"/><text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="22" font-weight="700">${l}</text>`;
const city=(l,t)=>`<div style="display:flex;align-items:center;gap:24px;font-size:44px;font-weight:700"><span style="width:72px;height:72px;border-radius:50%;background:#F1D08D;border:2px solid #2B1E16;display:grid;place-items:center;font-size:34px">${l}</span>${t}</div>`;
const P=[
`<img class="a" src="${dir}images/coussins.jpg" style="height:1920px;left:-150px;top:0">
<div class="a" style="inset:0 0 auto;height:1050px;background:linear-gradient(#2B1E16f2 0,#2B1E16d9 52%,#2B1E1600)"></div>
<img class="a" src="${dir}images/logo-blanc.png" style="width:270px;left:405px;top:230px">
<h1 class="a c" style="top:400px;color:#fff">Envie de toucher la soie avant de choisir ?</h1>`,
`<h1 class="a c" style="top:250px">Où trouver Mysilk ?</h1>
<svg class="a" style="left:115px;top:400px;width:850px" viewBox="0 20 600 655" font-family="MO" fill="#2B1E16">
<g fill="#fff" stroke="#2B1E16" stroke-width="1.6" stroke-linejoin="round"><path d="${L[0]}"/><path d="${L[1]}"/></g><rect x="10" y="535" width="150" height="132" rx="12" fill="none" stroke="#2B1E16"/>
<text x="85" y="656" text-anchor="middle" font-size="18">La Réunion</text>${pin(388,331,'A')}${pin(390,380,'B')}${pin(413,471,'C')}${pin(52,582,'D')}</svg>
<div class="a" style="left:140px;right:100px;top:1370px;display:grid;grid-template-columns:1fr 1fr;gap:32px 40px">${city('A','Lyon')}${city('C','Marseille')}${city('B','Valence')}${city('D','La Réunion')}</div>`,
`<body style="background:#2B1E16"><img class="a" src="${dir}images/bonnet.jpg" style="width:1080px;height:960px;left:0;top:0;object-fit:cover;object-position:50% 18%">
<div class="a c" style="top:1030px;color:#fff"><h1 style="font-size:92px">Venez toucher la soie en boutique</h1><p style="margin-top:36px">Toutes les adresses sont sur <b style="color:#F1D08D">mysilk.fr</b></p></div>`];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(let i=0;i<3;i++){fs.writeFileSync('t.html',`<meta charset=utf8><style>${css}</style>`+P[i]);await p.goto(dir+'t.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`story-${i+1}.png`})}
await b.close();fs.unlinkSync('t.html');
