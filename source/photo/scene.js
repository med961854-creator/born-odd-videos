const F=1350,YT='#6f8f5a';
let TT=0;const L=n=>TT-TM[n][0],on=(n,d=0)=>TT>TM[n][0]+d-.05;
const wall=(a,b,fl2,sk='rgba(255,255,255,.5)')=>{X.fillStyle=grad(a,b,0,F);X.fillRect(0,0,W,H);fl(F,fl2);R(0,F-16,W,18,0,sk)};
const you=(x,h,o={},y=F+40)=>man(x,y,h,{top:YT,...o});
function sitm(x,fy,h,o={}){const s=h/100;X.save();X.beginPath();X.rect(-200,-200,W+400,fy-23*s+200);X.clip();man(x,fy+14*s,h,{top:YT,...o});X.restore();[-1,1].forEach(k=>{line([[x+k*5.5*s,fy-26*s],[x+k*6.5*s,fy-s]],9*s,o.leg||'#2f3b5c');line([[x+k*6.5*s,fy],[x+k*9*s,fy]],5*s,'#222')})}
function sky(a,b,g){X.fillStyle=grad(a,b,0,F);X.fillRect(0,0,W,H);fl(F,g)}
function cloud(x,y,s=1){[[0,0,70,30],[50,-20,48,32],[95,2,55,26]].forEach(([a,b,c,d])=>E(x+a*s,y+b*s,c*s,d*s,'rgba(255,255,255,.75)'))}
function door(x,y,w,h,k,inside){R(x-14,y-14,w+28,h+14,8,'#7a4b30');X.save();X.beginPath();X.rect(x,y,w,h);X.clip();X.fillStyle='#ffe9a8';X.fillRect(x,y,w,h);if(inside)inside();X.restore();const q=1-k*.85;X.fillStyle='#c58a5e';X.beginPath();X.moveTo(x,y);X.lineTo(x+w*q,y+k*22);X.lineTo(x+w*q,y+h+k*22);X.lineTo(x,y+h);X.fill();E(x+w*q-22*q,y+h*.52,9*q,9,'#ffd66e')}
function mirror(x,y,w,h,f){R(x-18,y-18,w+36,h+36,26,'#c9a45c');X.save();X.beginPath();X.roundRect(x,y,w,h,14);X.clip();X.fillStyle=grad('#d9f1f5','#b7dbe6',y,y+h);X.fillRect(x,y,w,h);if(f)f();X.globalAlpha=.35;line([[x+w*.08,y+h*.35],[x+w*.35,y+h*.03]],16,'#fff');X.globalAlpha=1;X.restore()}
function tag(s,x,y,z,f='#ff4d5e'){X.font=`${z}px B`;const w=X.measureText(s).width+z*.8;R(x-w/2,y-z*.72,w,z*1.3,z*.3,'#17132b');txt(s,x,y+z*.27,z,f)}
function tub(x,y){R(x-46,y-70,92,70,14,'#fff');line([[x+46,y-54],[x+68,y-40],[x+46,y-20]],10,'#fff');for(let i=0;i<2;i++){X.strokeStyle='rgba(255,255,255,.55)';X.lineWidth=6;X.beginPath();for(let k=0;k<12;k++)X.lineTo(x-14+i*28+Math.sin(k*.7+TT*4+i)*7,y-84-k*6);X.stroke()}}
const lamp=(x,y,r=520)=>{const g=X.createRadialGradient(x,y,20,x,y,r);g.addColorStop(0,'rgba(255,214,140,.5)');g.addColorStop(1,'rgba(255,214,140,0)');X.fillStyle=g;X.fillRect(0,0,W,H)};
function show(SC,t){TT=t;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;let k=0;while(k<SC.length-1&&t>=TM[SC[k+1][0]][0]+(SC[k+1][2]||0)-.15)k++;X.save();SC[k][1]();X.restore();cap(t)}
const dim=(a,f='10,10,28')=>{X.fillStyle=`rgba(${f},${a})`;X.fillRect(0,0,W,H)};
const night=()=>{X.fillStyle=grad('#141a3a','#2b2f63',0,F);X.fillRect(0,0,W,H);dots(0,40,(i,p,q)=>E(p*W,q*1000,2+p*3,2+p*3,'rgba(255,255,255,.6)'))};
const town=(n)=>{sky(n?'#1b2147':'#9be0ff',n?'#4a4a8a':'#e5f8ff',n?'#2a2d4a':'#9aa0ad');[[0,520,'#f2a65a'],[250,380,'#7bc47f'],[500,560,'#c58af0'],[750,430,'#f7a8c4'],[960,300,'#8fb4ff']].forEach(([x,y,f],i)=>{R(x,y+200,270,F-y-200,10,n?['#2a2f5c','#333a6b'][i%2]:f);for(let a=0;a<2;a++)for(let b=0;b<3;b++)R(x+45+a*110,y+260+b*150,66,90,8,n?((i+a+b)%3?'#1b2147':'#ffe48a'):'#dff5ff')});R(0,F-8,W,46,0,n?'#3a3f66':'#c9cdd6')};
const PINK=[];
function him(x,y,h,o={}){const s=h/100;man(x,y,h,{top:'#6b7080',leg:'#4a4f5e',back:1,...o});R(x-17*s,y-70*s,34*s,56*s,8*s,'#6b7080');R(x-1*s,y-60*s,2*s,44*s,0,'#565b6a');E(x,y-84*s,13.5*s,14.5*s,o.hat||'#2b2d38');E(x,y-93*s,21*s,4.5*s,'#1f2029');R(x-12*s,y-108*s,24*s,15*s,4*s,'#1f2029')}
// a photo: f draws a 1080 wide, 1150 high picture
function pol(f,label,a=0,tint){spin(540,840,a,()=>{R(70,190,940,1230,14,'#fffdf5');X.save();X.beginPath();X.rect(115,235,850,1000);X.clip();X.translate(115,235);X.scale(850/1080,850/1080);f();if(tint){X.globalCompositeOperation='color';X.fillStyle=tint;X.fillRect(0,0,1080,1300);X.globalCompositeOperation='source-over'}X.restore();txt(label,540,1350,90,'#4a4458','P')})}
const desk=()=>{X.fillStyle=grad('#4a3a34','#241a1c');X.fillRect(0,0,W,H);for(let i=0;i<9;i++)R(0,i*220,W,5,0,'rgba(0,0,0,.25)')};
const pic=(a,b,g,y=1000)=>{X.fillStyle=grad(a,b,0,y);X.fillRect(0,0,1080,1300);X.fillStyle=g;X.fillRect(0,y,1080,400)};
const ring=(x,y,r,k)=>{X.strokeStyle='#e8243c';X.lineWidth=16;X.beginPath();X.arc(x,y,r,-1,-1+2*PI*cl(k));X.stroke()};
const bday=()=>{pic('#9be0ff','#e5f8ff','#8fce7a');him(840,900,330);for(let i=0;i<11;i++){R(i*104,780,76,270,[30,30,0,0],'#fff');}R(0,850,1080,30,0,'#eee');baby(430,1210,3.1);R(640,1090,220,130,16,'#ffb3c8');R(640,1080,220,40,16,'#fff');R(742,1000,16,80,4,'#5b8dff');E(750,985,13,20,'#ffc93c')};
const school=()=>{pic('#bfe3f5','#fff3d6','#b8bcc8');R(120,330,700,680,0,'#d98a6a');txt('SCHOOL',470,450,110,'#fff');for(let i=0;i<3;i++)R(190+i*200,520,130,170,8,'#dff5ff');for(let i=0;i<4;i++)R(850+i*70,640,18,380,6,'#4a4f5e');him(930,1040,520);man(400,1230,560,{top:'#e8413c',smile:1});R(480,840,60,170,20,'#1f7ae0')};
const pals=(h,x,bg)=>{pic(...bg);him(x,1080+h*.12,h);man(400,1290,820,{top:['#1f7ae0','#e8873c','#8a3fd1'][h>1000?2:h>800?1:0],smile:1,r:2.4})};
const mumP=()=>{pic('#f7d9b0','#fff0d6','#b8a070');him(740,1170,980);man(400,1240,600,{top:'#ff9ac0',hair:'#8a4a2a',long:1,smile:1})};
const gran=()=>{pic('#d8d8d8','#f0f0f0','#a0a0a0');him(740,1170,980);man(400,1240,590,{top:'#d0d0d0',hair:'#555',long:1,smile:1})};
const selfie=(m)=>{X.fillStyle='#0b0d1c';X.fillRect(0,0,1080,1300);const g=X.createRadialGradient(420,700,60,420,700,760);g.addColorStop(0,'rgba(120,120,170,.75)');g.addColorStop(1,'rgba(10,12,28,0)');X.fillStyle=g;X.fillRect(0,0,1080,1300);if(m>0){const b=m<.12?0:(Math.sin(m*9)>.96?.1:1);[[760,250],[940,270]].forEach(([x,y])=>{X.globalAlpha=cl(m/.4);E(x,y,46,58*b,'#f6f3da');E(x-10,y+6,13,26*b,'#0b0d1c');X.globalAlpha=1})}man(400,1720,1300,{top:YT,smile:1})};
const thing=(k)=>{X.fillStyle='#05060f';X.beginPath();X.moveTo(1080,60);for(let i=0;i<=16;i++)X.lineTo(1080-k*(330+Math.sin(i*1.9+TT*2)*70),60+i*88);X.lineTo(1080,1480);X.fill();[[-190,420,40],[-90,400,48],[-230,640,26],[-110,690,34],[-170,880,28]].forEach(([x,y,r],i)=>{E(1080+x*k,y,r,r*1.15,'#f6f3da');E(1080+x*k-8,y+4,r*.3,r*.55,'#05060f')})};
const SC=[
[0,()=>{desk();pol(()=>{pic('#ffd9a8','#fff0d6','#a8c98a');him(820,1010,560);man(380,1260,760,{top:'#1f7ae0',smile:1,r:2.5})},'me :)',-.03);const u=TT;ring(775,560,150,(u-.45)/.4);if(u>1)at(540,170,pop((u-1)/.25),()=>shout('WHO IS THAT?',540,170,120,'#ffd66e'))}],
[1,()=>{desk();pol(bday,'1st birthday',.03);ring(776,765,120,(L(1)-1)/.4)}],
[2,()=>{desk();pol(school,'1st day of school',-.03);ring(847,765,170,(L(2)-1)/.4)}],
[3,()=>{const u=L(3),k=u<.9?0:u<1.8?1:2;desk();pol(()=>pals([700,900,1120][k],[850,840,800][k],[['#9be0ff','#e5f8ff','#8fce7a'],['#ffb37a','#ffe0b0','#c98f62'],['#c5b5f0','#eee6ff','#8a7ab0']][k]),['age 12','age 17','age 21'][k],[.03,-.02,.02][k])}],
[4,()=>{town(1);him(790,F+130,1000);you(290,520,{look:-1,scare:L(4)>1.1,walk:L(4)<1.1?TT*8:0});tag('NEW CITY',540,230,100,'#ffd66e')}],
[5,()=>{desk();pol(mumP,'Mum, 1974',.02);ring(697,560,180,(L(5)-2.2)/.4)}],
[6,()=>{desk();pol(gran,'Grandma, 1948',-.03);ring(697,560,180,(L(6)-.2)/.4)}],
[7,()=>{const z=1+ez(L(7)/1.3)*2.4;X.translate(540,800);X.scale(z,z);X.translate(-lerp(540,697,cl(z-1)),-lerp(800,560,cl(z-1)));desk();pol(gran,'Grandma, 1948',-.03)}],
[8,()=>{const u=L(8);X.fillStyle=grad('#c8c8c8','#8f8f8f');X.fillRect(0,0,W,H);him(540,2650,2150,{hat:'#5a4636'});[[-120,0],[-60,40],[0,55],[60,40],[120,0]].forEach(([x,y])=>line([[540+x,980+y],[540+x*1.05,1100+y*.7]],16,'#443427'));E(262,850,34,60,'#e3b48c');E(818,850,34,60,'#e3b48c');if(u>2.9)at(540,330,pop((u-2.9)/.25),()=>{shout('BACK OF',540,250,150,'#ffd66e');shout('HIS HEAD',540,400,150,'#ffd66e')})}],
[9,()=>{night();fl(F,'#1b1e3d');lamp(300,1100,500);sleep();him(700,F+60,820)}],
[10,()=>{const u=L(10);night();fl(F,'#1b1e3d');lamp(300,1100,500);sleep();thing(ez((u-.2)/.7)-(u>1.7?.35*ez((u-1.7)/.6):0)+Math.sin(TT*7)*.02);him(620,F+60,820,{r:u>1.5?1.7:.2,l:u>1.5?1.7:.2})}],
[11,()=>{const u=L(11);X.fillStyle=grad('#1b2147','#3a3a6a',0,F);X.fillRect(0,0,W,H);fl(F,'#22254a');lamp(420,900,700);you(420,820,{look:1,smile:1,r:1.7},F+120);R(705,770,74,140,16,'#17132b');R(712,780,60,120,8,'#cfe6ff');if(u>1.4)at(520,420,pop((u-1.4)/.25),()=>say('Thank you.',480,330,560,440,96));const f=u-2.85;if(f>0)dim(cl(1-f/.35),'255,255,255')}],
[12,()=>{X.fillStyle='#17132b';X.fillRect(0,0,W,H);R(60,150,960,1330,70,'#2b2d38');X.save();X.beginPath();X.roundRect(95,195,890,1240,40);X.clip();const z=on(13)?1+ez(L(13)/2.6)*.55:1;X.translate(540,700);X.scale(z*.99,z*.99);X.translate(-lerp(540,790,cl((z-1)*1.6)),-lerp(700,420,cl((z-1)*1.6)));X.translate(0,130);selfie(on(13)?L(13):0);X.restore();}]];
function sleep(){R(40,F-170,430,190,30,'#dfe6f5');X.save();X.translate(150,F-190);X.rotate(-PI/2);man(0,340,420,{top:'#8fa8e8',closed:1});X.restore();R(200,F-215,430,250,40,'#5b7fc8')}
function draw(t){show(SC,t)}
