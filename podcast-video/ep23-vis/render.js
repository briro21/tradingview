// node render.js stills t1,t2 | video  (frame-exact canvas render, split over 4 browsers pages)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const D=__dirname,O=process.argv[4]||D+'/frames',DUR=29.9,FPS=30;
(async()=>{fs.mkdirSync(O,{recursive:true});const b=await chromium.launch({args:['--allow-file-access-from-files']});
const ts=process.argv[2]=='stills'?process.argv[3].split(',').map(Number):[...Array(Math.round(DUR*FPS))].map((_,i)=>i/FPS);
await Promise.all([0,1,2,3].map(async w=>{const p=await b.newPage();p.on('pageerror',e=>console.log(String(e)));await p.goto('file://'+D+'/index.html');await p.evaluate(()=>window.ready);
for(let i=w;i<ts.length;i+=4){const d=await p.evaluate(t=>draw(t),ts[i]);fs.writeFileSync(`${O}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d,'base64'))}}));await b.close()})();
