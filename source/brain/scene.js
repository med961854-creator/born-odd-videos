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
const PINK=[1,3,5,7,9,11,12,14];
function brn(x,y,s,o={}){const b=1+Math.sin(TT*4)*.015;X.save();X.translate(x,y);X.scale(s*b,s/b);const f='#ff9ab5',d='#e8708f';if(!o.nolimb){line([[-60,70],[-66,130]],16,d);line([[60,70],[66,130]],16,d);const a=o.wave?Math.sin(TT*10)*30:0;line([[-130,10],[-180,o.up?-70-a:60]],16,d);line([[130,10],[180,o.up?-70+a:60]],16,d)}[[-80,-20,75],[80,-20,75],[-45,-75,70],[45,-75,70],[-55,35,65],[55,35,65],[0,-20,100]].forEach(([a,c,r])=>E(a,c,r,r*.9,f));X.strokeStyle=d;X.lineWidth=9;X.lineCap='round';[[-90,-70,36,.3,2.6],[90,-70,36,.6,2.9],[0,-120,34,.4,2.7],[-118,5,30,-1,1.4],[118,5,30,1.7,4.1]].forEach(([a,c,r,p,q])=>{X.beginPath();X.arc(a,c,r,p,q);X.stroke()});
 if(o.shut){[-42,42].forEach(a=>{X.strokeStyle='#5a2438';X.lineWidth=9;X.beginPath();X.arc(a,-14,20,.2,PI-.2);X.stroke()});E(0,40,12,16,'#8f2f4c')}else{[-42,42].forEach(a=>{E(a,-18,30,34,'#fff');E(a+(o.look||0)*9,-16+(o.down?8:0),13,16,'#2b1424')});X.strokeStyle='#5a2438';X.lineWidth=9;if(o.talk&&Math.sin(TT*16)>-.2)E(0,42,24,18,'#8f2f4c');else{X.beginPath();X.arc(0,30,26,.25,PI-.25);X.stroke()}}
 if(o.tie){X.fillStyle='#1f7ae0';X.beginPath();X.moveTo(-14,82);X.lineTo(14,82);X.lineTo(20,150);X.lineTo(0,172);X.lineTo(-20,150);X.fill()}X.restore()}
function clock3(s,x=800,y=300){R(x-190,y-85,380,170,30,'#17132b');txt(s,x,y+42,120,'#ff4d5e')}
function room(o={}){X.fillStyle=grad('#1b2147','#3a3a75',0,F);X.fillRect(0,0,W,H);R(80,170,360,460,14,'#5b5f9a');R(105,195,310,410,6,'#0f1433');E(300,320,60,60,'#f6f0cf');clock3(o.t||'3:00');fl(F,'#22254a');lamp(540,800,800);
 R(130,F-560,820,640,40,'#7a4b30');R(210,F-430,660,330,60,'#eef1fa');man(540,F+430,900,{top:'#8fa8e8',closed:o.shut,scare:o.scare,look:o.look||0});R(100,F-120,880,600,50,'#5b7fc8');R(100,F-120,880,80,40,'#8fa8e8')}
const chat=(n,s,x=540,z=88)=>say(s,x,185,Math.min(980,130+Math.max(...s.split('|').map(q=>{X.font=z+'px B';return X.measureText(q).width}))),540,z);
const SC=[
[0,()=>{room({shut:1});at(540,650,1,()=>brn(540,720+Math.max(0,1-TT/.4)*300,1.15,{look:Math.sin(TT*3),up:TT>.6,wave:1}))}],
[1,()=>{room({shut:1});brn(540,690,1.25,{talk:1,down:1,wave:1,up:1})}],
[2,()=>{room({shut:1});brn(540,690,1.25,{down:1});if(L(2)>0)shout('YES.',540,480,170,'#fff')}],
[3,()=>{room({shut:L(3)<1});brn(540,690,1.25,{talk:1,up:L(3)>.6});at(230,870,pop((L(3)-.9)/.25),()=>peng(200,1090,1.1,0))}],
[4,()=>{room({scare:1});brn(540,690,1.25,{});peng(200,1090,1.1,0);shout('WHAT?',540,480,190,'#ffd66e')}],
[5,()=>{X.fillStyle='#9be0ff';X.fillRect(0,0,W,H);fl(1200,'#fff');peng(470,1330,3,ez((L(5)-.2)/.4));brn(890,560,.75,{talk:1,up:1,look:-1});if(L(5)>.5){line([[850,1130],[600,1150]],16,'#e8413c');line([[640,1115],[600,1150],[642,1180]],16,'#e8413c');txt('KNEES',870,1100,80,'#e8413c')}}],
[6,()=>{room({t:'3:41'});brn(540,690,1.25,{look:Math.sin(TT*2)});shout('Please.',540,480,150,'#fff')}],
[7,()=>{const u=L(7);X.fillStyle=grad('#ffe0b8','#f5b98a',0,F);X.fillRect(0,0,W,H);fl(F,'#9a5a4a');man(300,F+60,760,{top:'#fff',leg:'#17132b',look:1,smile:u<2.5,scare:u>2.5});R(262,F-470,76,30,8,'#17132b');R(430,F-370,190,16,8,'#cfd8dc');E(525,F-385,70,40,'#e8873c');you(830,650,{look:-1,smile:u<2.5,scare:u>2.7},F+60);R(560,F-170,520,40,16,'#7a4b30');R(790,F-140,50,260,6,'#5a3520');if(u>1.1&&u<2.3)say('Enjoy your meal!',380,330,740,310,84);if(u>2.3)say('YOU TOO!',760,380,500,830,100);brn(540,190,.5,{nolimb:1,talk:1})}],
[8,()=>{room({t:'3:58',scare:1});brn(540,690,1.25,{});shout('9 YEARS AGO!',540,480,130,'#ffd66e')}],
[9,()=>{X.fillStyle='#14102a';X.fillRect(0,0,W,H);lamp(540,800,700);man(540,F+500,1250,{top:'#fff',hair:'#777',look:0});R(470,985,140,54,14,'#17132b')}],
[10,()=>{room({t:'4:26',shut:L(10)>1});brn(540,690,1.25,{})}],
[11,()=>{room({t:'4:26',shut:1});const k=ez((L(11)-.9)/.8);brn(540,690+k*340,1.25*(1-k*.3),{talk:1,wave:1,up:1})}],
[12,()=>{const u=L(12);room({t:'4:27',scare:1});brn(540,690,1.5,{talk:u<1.1,down:1});for(let i=0;i<10;i++){const a=i*PI/5;line([[540+Math.cos(a)*330,690+Math.sin(a)*300],[540+Math.cos(a)*400,690+Math.sin(a)*370]],14,'#ffd66e')}},-.05],
[13,()=>meet()],[14,()=>meet(1)]];
function meet(k){X.fillStyle=grad('#dfe9f5','#b9cbe2',0,F);X.fillRect(0,0,W,H);fl(F,'#8796ad');R(90,240,520,360,16,'#fff');line([[140,540],[260,460],[370,490],[540,310]],16,'#3f9d4d');man(880,F-40,560,{top:'#17132b',hair:'#777',look:-1});man(400,F+260,1000,{top:'#2b3f7a',scare:1});R(368,F-440,64,30,8,'#e8413c');R(0,F-60,W,700,0,'#7a4b30');R(0,F-60,W,40,0,'#a86b45');brn(400,500,.95,{shut:!k,talk:k&&L(14)<1.4,nolimb:0});if(!k)[0,1,2].forEach(i=>txt('z',560+i*60,430-i*70-Math.sin(TT*3)*10,80+i*34,'#5b6b9a'));if(!k&&L(13)>.8)tag('9:00 AM',820,700,80,'#ff4d5e')}
function peng(x,y,s,k){X.save();X.translate(x,y);X.scale(s,s);E(-26,0,26,10,'#e8873c');E(26,0,26,10,'#e8873c');E(0,-90,72,92,'#22283f');E(0,-80,50,74,'#fff');E(0,-180,48,46,'#22283f');E(-17,-178,20,24,'#fff');E(17,-178,20,24,'#fff');E(-14,-180,5,7,'#111');E(14,-180,5,7,'#111');X.fillStyle='#e8873c';X.beginPath();X.moveTo(-12,-166);X.lineTo(12,-166);X.lineTo(0,-148);X.fill();if(k){X.globalAlpha=k;[-1,1].forEach(d=>{line([[d*16,-78],[d*34,-52],[d*20,-26],[d*26,-4]],9,'#5b8dff');E(d*34,-52,10,10,'#e8413c')});X.globalAlpha=1}X.restore()}
function draw(t){show(SC,t)}
