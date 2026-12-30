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

const RAY={top:'#9a4f4a',hair:'#e9e6ee',leg:'#5b5468'};
const hat=(x,y,h,s)=>{const k=h/100;X.fillStyle='#ffc93c';X.beginPath();X.moveTo(x-10*k,y-96*k);X.lineTo(x,y-120*k);X.lineTo(x+10*k,y-96*k);X.fill();E(x,y-120*k,3*k,3*k,'#ff4d5e');if(s)txt(s,x,y-98*k,6.4*k,'#17132b')};
const ray=(x,y,h,o={})=>{man(x,y,h,{...RAY,...o});hat(x+(o.look||0)*3*h/100,y,h,'1999')};
const COL=['#e8413c','#1f7ae0','#f2a65a','#8a3fd1','#2fa36b','#ff7fb0'],HA=['#3a2a22','#8a4a2a','#d9a441','#222'];
const conf=(v=1)=>dots(0,46,(i,p,q)=>{const y=(q*1500+TT*150*v+i*31)%1400;spin(p*W,y,TT*2*v+i,()=>R(p*W-9,y-5,18,10,2,COL[i%6]))});
const party=(on=1)=>{wall(on?'#5a2f8a':'#241c40',on?'#a4508b':'#3a2f58',on?'#6b3f5e':'#2a2140');for(let i=0;i<9;i++){const x=i*135;line([[x,110],[x+67,170],[x+135,110]],6,'#ffe9a8');E(x+67,185,22,26,on?COL[(i+Math.floor(TT*4))%6]:'#4b4466')}};
const clock=(x,y,r,m,h)=>{E(x,y,r+16,r+16,'#17132b');E(x,y,r,r,'#fff8e6');for(let i=0;i<12;i++){const a=i*PI/6;line([[x+Math.sin(a)*r*.82,y-Math.cos(a)*r*.82],[x+Math.sin(a)*r*.92,y-Math.cos(a)*r*.92]],8,'#17132b')}line([[x,y],[x+Math.sin(h)*r*.5,y-Math.cos(h)*r*.5]],16,'#17132b');line([[x,y],[x+Math.sin(m)*r*.76,y-Math.cos(m)*r*.76]],10,'#ff4d5e')};
const gate=(x,y,w,h,s='2027')=>{const g=X.createRadialGradient(x+w/2,y+h/2,40,x+w/2,y+h/2,h*.9);g.addColorStop(0,'rgba(255,240,170,.85)');g.addColorStop(1,'rgba(255,240,170,0)');X.fillStyle=g;X.fillRect(0,0,W,H);R(x-20,y-20,w+40,h+20,[w/2,w/2,0,0],'#c98a2b');R(x,y,w,h,[w/2,w/2,0,0],'#fff6cf');txt(s,x+w/2,y+h*.3,w*.34,'#c98a2b')};
const dcity=(lit)=>{town(1);R(0,650,W,F-660,0,'rgba(12,14,36,.95)');if(lit>0){X.globalAlpha=cl(lit);lamp(640,920,360);R(585,850,110,140,8,'#ffe48a');X.globalAlpha=1}};
const winR=(f)=>{X.fillStyle='#14162f';X.fillRect(0,0,W,H);for(let j=0;j<12;j++)for(let i=0;i<6;i++)R(i*200-(j%2)*100,j*165,190,155,8,'#1d2042');R(90,240,900,1130,20,'#d9c9a0');X.save();X.beginPath();X.rect(125,275,830,1060);X.clip();X.fillStyle=grad('#ffe9a8','#ffc56b',275,1335);X.fillRect(0,0,W,H);f();X.restore();R(60,1350,960,50,10,'#c0ae82')};
const sign=(ls,k=1,y=900)=>at(540,y,1,()=>{X.save();X.translate(540,y);X.scale(Math.max(.03,Math.abs(k)),1);X.translate(-540,-y);R(180,y-190,720,400,22,'#fffdf5');R(180,y-190,720,400,22,'rgba(0,0,0,.03)');ls.forEach((l,i)=>txt(l[0],540,y+l[2],l[1],l[3]||'#17132b','P'));X.restore();[170,910].forEach(x=>E(x+(x<540?12:-12),y+90,42,50,'#f3c9a5'))});
const NM=['Ana 2000','Tom','Lucy','Omar','Beth','Jin','Carl','Mia','Leo','Ruth','Sam','Ivy','Paul','Nora','Dev','Kate','Finn','Rosa','Max','Joy','Hugo','Elle','Ben','Zoe','Art','Lily','Noah 2026'].map(s=>s.split(' ')[0]);

const lock=(b=0)=>{X.fillStyle='#0d0e1f';X.fillRect(0,0,W,H);lamp(540,800,900);X.save();X.translate(b,0);R(150,250,780,1230,90,'#05060f');R(175,275,730,1180,70,grad('#2b2f63','#6a3f7a',275,1455));txt('00:01',540,560,190,'#fff')};
const SC=[
[0,()=>{party();if(TT<2.6)clock(240,440,150,ez(TT/1.2)*.105-.105,-.02+.02*ez(TT));gate(560,480,430,F-480);for(let i=0;i<5;i++){const p=(TT*.33+i*.22)%1.1,x=lerp(420,775,p),h=lerp(600,330,p);X.globalAlpha=cl((1.02-p)*6);man(x,F+40-p*30,h,{top:COL[i],hair:HA[i%4],back:1,walk:TT*9+i,long:i%2});X.globalAlpha=1}you(230,760,{look:1,scare:TT>2.8},F+80);if(TT>2.7)at(540,300,pop((TT-2.7)/.22),()=>{shout('EXCEPT YOU',540,330,165,'#ffd66e')})}],
[1,()=>{const u=L(1);party();[[130,560],[330,600],[760,600],[960,560]].forEach(([x,h],i)=>man(x,F+30-Math.abs(Math.sin(TT*7+i))*30,h,{top:COL[i],hair:HA[i],long:i%2,smile:1,l:2.6,r:2.6}));you(545,700,{smile:1,r:2.5},F+70);const n=u<.42?'3':u<.8?'2':'1';shout(n,540,560,420,'#ffd66e')}],
[2,()=>{party(0);const u=L(2);X.save();X.globalAlpha=.8;conf(.5);X.restore();you(540,700,{scare:u>.5,look:Math.sin(u*4)>0?1:-1},F+70);clock(540,330,130,0,0)}],
[3,()=>{party(0);const u=L(3);R(80,880,920,50,14,'#7a4b30');R(130,930,50,470,8,'#5a3521');R(900,930,50,470,8,'#5a3521');[190,390,690,890].forEach((x,i)=>{line([[x,880],[x,790]],10,'#cfe0ff');E(x,874,40,10,'#cfe0ff');R(x-32,650,64,150,[6,6,32,32],'rgba(207,224,255,.4)');R(x-28,690,56,106,[2,2,28,28],'#ffd66e');dots(0,3,(k)=>E(x-14+k*14,780-((TT*60+k*30+i*9)%80),4,4,'#fff'))});R(505,680,70,200,8,'#f6efe0');lamp(540,640,420);E(540,640,18,34+Math.sin(TT*13)*4,'#ffb03a');E(540,650,9,18,'#fff3b0');if(u>1.6)[250,540,830].forEach((x,i)=>{R(x-80,1010,160,24,8,'#4a3a66');R(x-80,1030,16,340,4,'#3a2d52');R(x+64,1030,16,340,4,'#3a2d52');R(x-75,1040-250+120,0,0,0,'#000');hat(x,1010+336,350)});if(u>3)at(540,360,pop((u-3)/.25),()=>shout('GONE.',540,400,230,'#fff'))}],
[4,()=>{const u=L(4);dcity(0);you(lerp(140,540,ez(u/1.3)),480,{walk:u<1.3?TT*13:0,look:u<1.3?1:Math.sin(u*5)>0?1:-1,scare:1},F+60);if(u>1.5)at(540,330,pop((u-1.5)/.25),()=>shout('HELLO?',540,330,170,'#fff'))}],
[5,()=>{const u=L(5);dcity(0);X.fillStyle='rgba(10,10,28,.4)';X.fillRect(0,0,W,H);lamp(640,840,520);you(480,1000,{look:1,r:1.5},F+330);R(705,850,110,200,20,'#05060f');R(715,862,90,176,12,'#cfe0ff')}],
[6,()=>{const u=L(6);lock(u<.3?Math.sin(u*110)*10:0);txt('Friday',540,760,90,'#ffd66e');at(540,960,pop((u-.1)/.25),()=>{txt('December',540,920,130,'#fff');shout('32',540,1260,360,'#ffd66e')});X.restore()}],
[7,()=>{const u=L(7),z=1+u*.08;X.translate(540,800);X.scale(z,z);X.translate(-540,-800);X.fillStyle=grad('#2b2f63','#141a3a');X.fillRect(0,0,W,H);lamp(540,1300,800);man(540,2250,1750,{top:YT,scare:1,look:Math.sin(u*3)>.6?1:0});at(540,330,1,()=>shout('DEC 32 ?!',540,330,190,'#ffd66e'))}],
[8,()=>{const u=L(8),z=1+ez((u-1.4)/1.2)*.8;X.translate(640,920);X.scale(z,z);X.translate(-640,-920);dcity((u-1.3)/.1)}],
[9,()=>{const u=L(9);winR(()=>{ray(540,1950,1330,{look:0,r:.5,l:.5});});const k=ez((u-1.5)/.5);if(k>0){X.save();X.translate(0,(1-k)*900);sign([['?',330,110,'#c98a2b']],1,1130);X.restore()}}],
[10,()=>{const u=L(10);winR(()=>ray(540,1950,1330));sign([["I've been here",116,-60],['since 1999',150,110,'#d8323f']],1,1130)}],
[11,()=>{const u=L(11),k=Math.cos(ez(u/1.1)*PI);winR(()=>ray(540,1950,1330,{look:-.4}));sign(k>0?[["I've been here",116,-60],['since 1999',150,110,'#d8323f']]:[['ONLY ONE OF US',100,-50],['CAN LEAVE',135,100,'#d8323f']],k,1130)}],
[12,()=>{const u=L(12),z=1+u*.05;X.save();X.translate(540,1000);X.scale(z,z);X.translate(-540,-1000);winR(()=>ray(540,1950,1330,{look:0}));sign([['ONLY ONE OF US',100,-50],['CAN LEAVE',135,100,'#d8323f']],1,1130);X.restore();if(u>1.6)at(540,190,pop((u-1.6)/.25),()=>shout('PART 2 TONIGHT',540,210,125,'#ffd66e'))}]];
function draw(t){show(SC,t)}
