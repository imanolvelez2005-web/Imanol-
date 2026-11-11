const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 for (const [src,out,w,h,bg] of JSON.parse(process.argv[2])) {
  const svg=fs.readFileSync(src,'utf8'); await p.setViewportSize({width:w,height:h});
  await p.setContent(`<html><body style="margin:0;background:${bg||'transparent'}">${svg.replace(/width="\d+" height="\d+"/,`width="${w}" height="${h}"`)}</body></html>`);
  await p.screenshot({path:out, omitBackground:!bg, clip:{x:0,y:0,width:w,height:h}}); }
 await b.close(); })();
