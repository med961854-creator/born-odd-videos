const {chromium}=require('playwright'),fs=require('fs'),{execFileSync}=require('child_process');const D=__dirname,fps=30,N=Math.floor(35.367*fps),W=4,still=process.argv[2];
(async()=>{const b=await chromium.launch(),dir=fs.mkdtempSync('/tmp/sh-'),L=JSON.parse(fs.readFileSync(D+'/lines.json')),T=JSON.parse(fs.readFileSync(D+'/times.json'));
const idx=still?still.split(',').map(s=>Math.round(s*fps)):[...Array(N).keys()];
await Promise.all([...Array(W)].map(async(_,w)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+D+'/page.html');await p.evaluate(async([l,t])=>{LN=l;TM=t;await document.fonts.load('80px B');await document.fonts.load('80px P')},[L,T]);
for(let i=w;i<idx.length;i+=W){const u=await p.evaluate(t=>{draw(t);return c.toDataURL('image/jpeg',.93)},idx[i]/fps);fs.writeFileSync(`${dir}/${String(i).padStart(5,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'))}}));await b.close();
if(still)execFileSync('ffmpeg',['-y','-loglevel','error','-i',dir+'/%05d.jpg','-vf','scale=300:-1,tile=6x3','-frames:v','1',process.argv[3]]);
else execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',''+fps,'-i',dir+'/%05d.jpg','-i',D+'/mix.wav','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',D+'/why-an-octopus-has-3-hearts.mp4']);fs.rmSync(dir,{recursive:true})})()
