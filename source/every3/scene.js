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
const dcity=(lit)=>{town(1);R(0,650,W,F-660,0,'rgba(12,14,36,.72)');if(lit>0){X.globalAlpha=cl(lit);lamp(640,920,360);R(585,850,110,140,8,'#ffe48a');X.globalAlpha=1}};
const winR=(f)=>{X.fillStyle='#14162f';X.fillRect(0,0,W,H);for(let j=0;j<12;j++)for(let i=0;i<6;i++)R(i*200-(j%2)*100,j*165,190,155,8,'#1d2042');R(90,240,900,1130,20,'#d9c9a0');X.save();X.beginPath();X.rect(125,275,830,1060);X.clip();X.fillStyle=grad('#ffe9a8','#ffc56b',275,1335);X.fillRect(0,0,W,H);f();X.restore();R(60,1350,960,50,10,'#c0ae82')};
const sign=(ls,k=1,y=900)=>at(540,y,1,()=>{X.save();X.translate(540,y);X.scale(Math.max(.03,Math.abs(k)),1);X.translate(-540,-y);R(180,y-190,720,400,22,'#fffdf5');R(180,y-190,720,400,22,'rgba(0,0,0,.03)');ls.forEach((l,i)=>txt(l[0],540,y+l[2],l[1],l[3]||'#17132b','P'));X.restore();[170,910].forEach(x=>E(x+(x<540?12:-12),y+90,42,50,'#f3c9a5'))});
const NM=['Ana 2000','Tom','Lucy','Omar','Beth','Jin','Carl','Mia','Leo','Ruth','Sam','Ivy','Paul','Nora','Dev','Kate','Finn','Rosa','Max','Joy','Hugo','Elle','Ben','Zoe','Art','Lily','Noah 2026'].map(s=>s.split(' ')[0]);

const MUM={top:'#ff8fb0',hair:'#8a4a2a',long:1},BOSS={top:'#3a4a7a',hair:'#777'},PAL={top:'#e8873c',hair:'#d9a441'},STR={top:'#2fa36b',hair:'#222'};
const home=()=>{wall('#ffe0b8','#fff1d8','#c99a6b');R(660,330,300,330,14,'#fff');R(680,350,260,290,6,'#9be0ff');cloud(740,500,.8);R(120,380,230,270,10,'#fffdf5');R(120,380,230,72,[10,10,0,0],'#e8413c');txt('JAN',235,434,56,'#fff');txt('1',235,610,170,'#17132b')};
const cal=(s,x,y)=>{R(x-150,y-150,300,300,24,'#fffdf5');R(x-150,y-150,300,90,[24,24,0,0],'#e8413c');txt(s,x,y+70,110,'#17132b')};
const tear=(x,y,k)=>[0,1].forEach(i=>{const q=(TT*.9+i*.5)%1;E(x+(i?1:-1)*k*5,y+q*k*22,k*1.5,k*2.2,'#5bb8ff')});
const crowd=(o)=>{[[150,720],[390,790],[660,790],[930,720]].forEach(([x,h],i)=>man(x,F+90,h,{...[MUM,BOSS,PAL,STR][i],...o}))};
const page=(z,cx,cy,d2)=>{X.save();X.translate(540,800);X.scale(z,z);X.translate(-cx,-cy);X.fillStyle='#eef1f6';X.fillRect(-900,-900,3000,3600);R(90,190,900,1190,40,'#fff');R(330,260,420,470,24,'#bfe3f5');X.save();X.beginPath();X.roundRect(330,260,420,470,24);X.clip();man(540,1080,780,{top:YT,smile:1});X.restore();txt('YOU',540,870,150,'#17132b');txt('9 March 1999',540,1040,96,'#555b70');if(d2>0){X.globalAlpha=cl(d2*3);txt('14 October 2027',540,1200,104,'#d8323f');X.globalAlpha=1}else R(250,1130,580,90,20,'#17132b');X.restore()};
const bridge=(d=0)=>{X.fillStyle=grad(d?'#1f2550':'#f7b58a',d?'#5a5a94':'#ffe3b8',0,1000);X.fillRect(0,0,W,H);E(820,330,80,80,d?'#f6efc9':'#fff2c0');X.fillStyle=grad(d?'#1a2a5c':'#3f86b5',d?'#101a3c':'#1f4f7c',1030,H);X.fillRect(0,1030,W,H);for(let i=0;i<12;i++){const y=1080+i*55,x=(i*197+TT*40)%1200-80;line([[x,y],[x+120,y]],7,'rgba(255,255,255,.28)')}R(0,740,W,60,0,'#7a5a4a');[60,420,780].forEach(x=>{R(x,800,70,330,0,'#6a4c3e');X.strokeStyle='#6a4c3e';X.lineWidth=36;X.beginPath();X.arc(x+215,960,150,PI,2*PI);X.stroke()});for(let i=0;i<10;i++)R(20+i*118,640,14,104,3,'#5a4034');R(0,630,W,18,0,'#5a4034')};
const splash=(x,y,q)=>{if(q>0&&q<1)for(let i=0;i<9;i++){const a=-PI*(i+1)/10;E(x+Math.cos(a)*170*q,y+Math.sin(a)*230*q+190*q*q,15*(1-q)+4,20*(1-q)+4,'#cfeaff')}};
const phoneB=(x,y,s,f)=>{X.save();X.translate(x,y);X.scale(s,s);R(-230,-420,460,840,56,'#17132b');R(-205,-385,410,770,34,'#2b3570');f();X.restore()};
const DAD={top:'#34486e',hair:'#9a97a5',leg:'#23283d'};
const dad=(x,y,h,o={})=>man(x,y,h,{...DAD,...o});
const minus=(x,y,u)=>{if(u>0&&u<1.2){X.globalAlpha=1-cl(u-.5);txt('-1 inch',x,y-u*90,92,'#ff4d5e');X.globalAlpha=1}};
const teapot=(x,y,s)=>{line([[x+95*s,y-120*s],[x+190*s,y-190*s]],34*s,'#5b8dff');X.strokeStyle='#5b8dff';X.lineWidth=26*s;X.beginPath();X.arc(x-115*s,y-115*s,62*s,0,2*PI);X.stroke();E(x,y-105*s,130*s,105*s,'#5b8dff');R(x-75*s,y-14*s,150*s,14*s,4,'#3f68c8');E(x,y-198*s,62*s,16*s,'#3f68c8');E(x,y-222*s,18*s,18*s,'#ffd66e');[-60,0,60].forEach(a=>E(x+a*s,y-100*s,15*s,15*s,'#fff'))};
const kn=(u)=>Math.floor(u);

const rope=(a,c=18)=>{line(a,c,'#d9b47a');line(a,c*.35,'#b58a4e')};
const pull=(x,y,h,o)=>man(x,y,h,{l:1.2,r:1.2,...o});

const SC=[
[0,()=>{const u=TT;bridge(1);if(u<2){man(820,745,430,{...STR,look:-1});shout('TONIGHT',540,140,130,'#fff');shout('HE FALLS',540,285,150,'#ff4d5e')}else{man(860,745,430,{...STR,look:-1});you(190,430,{look:1,scare:1},745);shout('SAVE HIM',540,190,160,'#ffd66e');if(u>3)shout('YOU DIE',540,1230,210,'#ff4d5e')}}],
[1,()=>{const u=L(1);wall('#1b1a3a','#33295a','#171430');crowd({scare:u>1.6,l:u>1.6?.9:.1,r:u>1.6?.9:.1});you(540,480,{},F+190);tag('PART 3',200,90,76,'#ffd66e');if(u>1.6)at(540,300,pop((u-1.6)/.2),()=>shout("DON'T GO",540,360,210,'#ff4d5e'))}],
[2,()=>{const u=L(2);X.fillStyle=grad('#141a3a','#3a3f73',0,F);X.fillRect(0,0,W,H);night();E(820,260,80,80,'#f6efc9');fl(F,'#22284a');line([[540,F],[540,H]],30,'#4a5080');you(lerp(260,620,cl(u/1.6)),800,{walk:1,look:1,l:.5*Math.sin(TT*8),r:.5*Math.sin(TT*8+3)},F+100)}],
[3,()=>{const u=L(3);X.save();X.translate(0,0);bridge(1);for(let i=0;i<14;i++)man(45+i*76,745-(i%2)*14,330+(i%3)*30,{top:COL[i%6],hair:HA[i%4]});X.restore();lamp(540,500,700);shout("THEY'RE ALL",540,150,125,'#fff');shout('HERE',540,305,160,'#ffd66e')}],
[4,()=>{const u=L(4);wall('#1f2550','#5a5a94','#4a3a3a');lamp(540,800,800);rope([[-20,960],[W+20,960]],30);pull(170,F+90,760,{...MUM,look:1});pull(420,F+110,800,{...BOSS,look:1});pull(680,F+110,800,{...PAL,look:1});pull(920,F+90,760,{top:'#8a3fd1',hair:'#222',look:1});rope([[-20,1000],[W+20,1000]],26);shout('ONE ROPE',540,300,200,'#ffd66e')}],
[5,()=>{const u=L(5),f=cl((u-1)/.8);bridge(1);if(f<=0)man(560,745,430,{...STR});else{spin(560+f*70,560+f*f*560,f*2.4,()=>man(560+f*70,745+f*f*560,430,{...STR,scare:1,l:2.4,r:2.4}));splash(640,1180,(u-1.7)/.5)}shout('9:14 PM',540,230,190,'#ff4d5e')}],
[6,()=>{const u=L(6),f=cl((u-.1)/1.1);bridge(1);const x=lerp(180,560,f),y=745+f*f*420-Math.sin(f*PI)*170;spin(x,y-200,f*1.9,()=>you(x,430,{l:2.7,r:2.7},y));splash(560,1180,(u-1)/.5)}],
[7,()=>{const u=L(7);bridge(1);rope([[540,640],[540,1210]],20);X.save();X.beginPath();X.rect(0,0,W,1340);X.clip();you(540,620,{look:1,l:.5,r:.5},1660);man(790,1560,430,{...STR,scare:1,l:2.3,r:2.3});X.restore();R(470,1290,140,34,12,'#d9b47a');E(540,1345,190,24,'rgba(255,255,255,.4)');E(790,1345,120,20,'rgba(255,255,255,.4)');for(let i=0;i<8;i++)man(90+i*130,745,330,{top:COL[i%6],hair:HA[i%4]});shout('THE ROPE',540,210,180,'#ffd66e')}],
[8,()=>{const u=L(8),s=Math.sin(TT*7)*16;wall('#1f2550','#5a5a94','#4a3a3a');rope([[-20,960],[W+20,960]],30);[[150,760,MUM],[400,800,BOSS],[670,800,PAL],[920,760,{top:'#8a3fd1',hair:'#222'}]].forEach(([x,h,o])=>spin(x,F,-.09,()=>pull(x-s,F+100,h,{...o,look:-1,scare:1})));rope([[-20,1000],[W+20,1000]],26);shout('PULL!',540+s,340,290,'#ffd66e')}],
[9,()=>{const u=L(9);home();R(110,370,250,290,10,'#ffe0b8');you(540,820,{smile:1,l:u>2.2?2.5:.1,r:u>2.2?2.5:.1},F+110);at(240,470,pop(u/.25),()=>{R(80,290,320,360,26,'#fffdf5');R(80,290,320,100,[26,26,0,0],'#e8413c');txt('OCT',240,365,76,'#fff');txt('15',240,580,190,'#17132b')})}],
[10,()=>{const u=L(10);home();R(120,380,230,72,[10,10,0,0],'#e8413c');R(120,452,230,198,[0,0,10,10],'#fffdf5');txt('OCT',235,434,56,'#fff');txt('15',235,610,140,'#17132b');you(790,780,{look:-1,smile:u>2},F+110);man(320,F+120,800,{...MUM,look:1,smile:u>1.8});if(u<1.6)say('What happens now?',580,90,960,800,96);else say('Nobody knows.',420,90,760,330,98)}],
[11,()=>{const u=L(11);X.fillStyle=grad('#ffb36b','#ffe3b8',0,F);X.fillRect(0,0,W,H);conf();fl(F,'#c98a5a');crowd({smile:1,l:2.5,r:2.5});you(540,480,{smile:1,l:2.5,r:2.5},F+190);shout("THAT'S THE",540,210,150,'#fff');shout('BEST PART',540,390,190,'#e8413c')}]];
function draw(t){show(SC,t)}