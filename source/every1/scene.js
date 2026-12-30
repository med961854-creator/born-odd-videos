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
const SC=[
[0,()=>{const u=TT;if(u<2.0){home();R(130,F-300,820,640,50,'#8a5a3a');R(200,F-190,680,300,60,'#fff');man(540,F+330,900,{top:'#8fa8e8',l:2.5,r:2.5,closed:u<.5,smile:u>=.5});R(90,F+40,900,500,50,'#5b7fc8');at(540,170,pop(u/.2),()=>shout('1 JANUARY 2027',540,200,130,'#ffd66e'))}else{wall('#ffe0b8','#fff1d8','#c99a6b');crowd({});you(540,480,{scare:1},F+190);at(540,250,pop((u-2)/.22),()=>shout('THEY REMEMBER',540,250,122,'#ffd66e'));if(u>3.9)at(540,410,pop((u-3.9)/.22),()=>shout("YOU DON'T",540,420,170,'#ff4d5e'))}}],
[1,()=>{home();const s=Math.sin(TT*2)*8;you(610+s,800,{look:-1},F+110);man(440+s,F+120,800,{...MUM,closed:1,look:1});line([[520+s,F-390],[700+s,F-340]],58,'#ff8fb0');E(715+s,F-336,34,34,'#f3c9a5')}],
[2,()=>{const u=L(2);home();you(790,780,{look:-1},F+110);man(330,F+120,800,{...MUM,look:1,smile:u>1});tear(355,F-520,8);say(u<.9?"What's wrong?":'Nothing. Let me|look at you.',540,80,860,u<.9?780:340,100)}],
[3,()=>{const u=L(3);town();you(810,640,{look:-1},F+70);const x=lerp(-100,340,ez(u/1.1));man(x,F+80,680,{...STR,look:1,walk:u<1.1?TT*10:0,r:u>1.1?1.5:.3});if(u>1.1&&u<2.7)at(590,F-330,pop((u-1.1)/.25),()=>{spin(590,F-330,-.1,()=>{R(480,F-390,230,116,10,'#7fc48a');txt('$50',595,F-303,84,'#1f5a33')})});if(u>2.55)say('I owe you this.|From AUGUST.',480,190,820,350,112)}],
[4,()=>{const u=L(4);town();you(810,640,{look:-1,scare:1},F+70);man(340,F+80,680,{...STR,look:1});if(u<1.3)say("It's JANUARY.",620,260,780,800,112);else{man(340,F+80,680,{...STR,look:1,closed:1});tear(362,F-455,7);tear(362,F-470,7);dim(.25)}}],
[5,()=>{wall('#cfe3f0','#eef6fb','#8a96a8');for(let i=0;i<3;i++)R(80+i*330,350,270,280,8,'#a9c4d6');R(560,F-300,480,60,12,'#7a4b30');man(300,F+90,780,{...BOSS,look:1});R(560,F-300,480,60,12,'#7a4b30');R(600,F-240,30,300,6,'#5a3521');R(970,F-240,30,300,6,'#5a3521');you(800,700,{look:-1},F+230);say('Sorry about|JUNE.',360,90,640,310,105)}],
[6,()=>{const u=L(6);town();cloud(150,300);man(330,F+80,700,{...PAL,back:1});you(780,700,{look:-1,r:.12,l:1.4},F+90);if(u>.9)at(330,430,pop((u-.9)/.2),()=>say('...',330,390,260,330,130))}],
[7,()=>{const u=L(7);wall('#2b2350','#5a3f7a','#241c40');crowd({look:0});at(540,300,pop(u/.2),()=>shout('EVERYONE',540,300,180,'#ffd66e'));if(u>.5)at(540,460,pop((u-.5)/.2),()=>shout('KNOWS',540,470,180,'#ffd66e'))}],
[8,()=>{const u=L(8);wall('#1b1a3a','#33295a','#171430');crowd({closed:u>1.7,look:0});if(u>.7)at(540,330,pop((u-.7)/.22),()=>cal('OCT',540,330));if(u>2)dim(.35*cl((u-2)/.5))}],
[9,()=>{const u=L(9);X.fillStyle='#eef1f6';X.fillRect(0,0,W,H);R(90,620,900,170,85,'#fff');X.strokeStyle='#5b8dff';X.lineWidth=8;X.beginPath();X.roundRect(90,620,900,170,85);X.stroke();E(190,695,34,34,'#5b8dff');E(190,695,20,20,'#fff');line([[214,720],[238,745]],14,'#5b8dff');const s='my own name'.slice(0,Math.floor(cl(u/1.0)*11));txt(s+(Math.sin(TT*12)>0?'|':''),290,732,104,'#17132b','B','left')}],
[10,()=>{const u=L(10);page(1,540,800,0)}],
[11,()=>{const u=L(11);page(1+ez(u/.8)*.2,540,lerp(800,900,ez(u/.8)),0)}],
[12,()=>{const u=L(12);page(1.2+ez(u/1.2)*.12,540,lerp(900,980,ez(u)),u-.25)}],
[13,()=>{const u=L(13);X.fillStyle=grad('#1b1a3a','#33295a');X.fillRect(0,0,W,H);lamp(540,1100,800);man(540,2150,1500,{top:YT,scare:1});at(540,250,1,()=>shout('14 OCTOBER',540,260,175,'#ff4d5e'));if(u>.1)at(540,410,pop((u-.1)/.25),()=>shout('Part 2 tomorrow',540,420,110,'#fff'))}]];
function draw(t){show(SC,t)}
