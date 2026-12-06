const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:528},deviceScaleFactor:2});
await p.goto('file://'+require("path").resolve(__dirname,"demo.html")+'');await p.waitForTimeout(300);
const fps=30, T=+process.argv[2]||10, only=process.argv[3];
if(only){for(const t of only.split(',')){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`out/check_${t}.png`});}}
else{require('fs').mkdirSync('out/frames',{recursive:true});
for(let f=0;f<T*fps;f++){await p.evaluate(t=>render(t),f/fps);await p.screenshot({path:`out/frames/${String(f).padStart(4,'0')}.png`});}}
await b.close()})();
