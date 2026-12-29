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
const KN=()=>TM[2][1]+1.35; // first knock
const knock=()=>{const u=TT-KN();return [0,.38,.76].reduce((a,d)=>a+(u>d&&u<d+.2?Math.sin((u-d)*90)*(1-(u-d)/.2):0),0)};
const dark=(a='#171a38',b='#2a2c58')=>{X.fillStyle=grad(a,b,0,F);X.fillRect(0,0,W,H);fl(F,'#191b38')};
function phone(ms,b=0,o={}){X.fillStyle='#0d0e1f';X.fillRect(0,0,W,H);const g=X.createRadialGradient(540,800,200,540,800,950);g.addColorStop(0,'rgba(110,130,230,.55)');g.addColorStop(1,'rgba(110,130,230,0)');X.fillStyle=g;X.fillRect(0,0,W,H);
 X.save();X.translate(b*14,0);R(110,250,860,1270,90,'#05060f');R(135,275,810,1220,70,'#1b1e3d');
 txt('3:07',250,365,64,'#fff');R(810,325,80,38,10,'#ff4d5e');
 E(540,440,62,62,'#6f8f5a');X.save();X.beginPath();X.arc(540,440,62,0,7);X.clip();man(540,680,300,{top:YT});X.restore();txt('Me',540,565,64,'#fff');
 let y=640;ms.forEach(([s,t0,big])=>{const u=TT-t0;if(u<0)return;at(540,y+90,pop(u/.22),()=>{const z=big||84,q=s.split('|');X.font=z+'px B';const w=Math.max(...q.map(k=>X.measureText(k).width))+90;R(175,y,w,q.length*z*1.18+58,44,'#3b6df0');q.forEach((k,i)=>txt(k,220,y+z+14+i*z*1.18,z,'#fff','B','left'))});y+=s.split('|').length*(big||84)*1.18+92});
 if(o.sent&&TT>o.sent){at(540,y+40,pop((TT-o.sent)/.25),()=>{txt('Sent: TOMORROW, 3:07 AM',540,y+50,56,'#ffd66e')})}
 if(o.dots)for(let i=0;i<3;i++)E(230+i*52,y+40,17,17+Math.sin(TT*9-i)*6,'#8f97c9');
 X.restore()}
function bed(o={}){dark();R(80,410,300,290,14,'#5a5f94');R(100,430,260,250,6,'#10132e');E(280,520,52,52,'#f6efc9');lamp(640,900,560);R(130,F-620,820,640,50,'#5a3a26');R(200,F-470,680,300,60,'#dfe6f5');man(480,F+190,880,{top:'#8fa8e8',r:1.7,look:1,...o});const px=480+306,py=F+190-590;R(px-10,py-70,78,146,16,'#05060f');R(px-3,py-60,64,124,8,'#cfe0ff');R(90,F-150,900,640,50,'#46619e');R(90,F-150,900,80,40,'#7d93cf')}
function hall(o={},k=0){dark('#14162f','#262850');X.save();X.translate(knock()*10,0);door(640,F-900,330,900,0);X.restore();E(805,F-640,17,17,'#17132b');E(805,F-640,9,9,'#ffe9a8');R(626,F-6,358,14,4,'#ffe9a8');
 if(k)shadow(k);you(300,680,{top:'#8fa8e8',look:1,...o},F+60)}
function shadow(k){X.save();X.globalAlpha=cl(k);X.fillStyle='#04040c';X.beginPath();const h=1050*k;X.moveTo(-60,F+60);for(let i=0;i<=10;i++)X.lineTo(-60+i*46,F+60-h*Math.sin(PI*(.12+i*.076))-Math.sin(TT*3+i*2)*22);X.lineTo(420,F+60);X.fill();const b=Math.sin(TT*2.3)>.97?.1:1;[[95,30],[235,40]].forEach(([x,r])=>{E(x,F+60-h*.78,r,r*1.2*b,'#f6f3da');E(x+9,F+60-h*.78,9,20*b,'#04040c')});X.restore()}
const bz=(n,d)=>{const u=L(n)-d;return u>0&&u<.5?Math.sin(u*110):0};
const m0=['Hey. It\'s you.',.0],m1=["DON'T OPEN|THE DOOR.",0,104];

const eyes=(x,y,k,r=34)=>{const b=Math.sin(TT*2.3)>.97?.1:1;X.save();X.globalAlpha=cl(k);[0,1].forEach(i=>{E(x+i*r*3.2,y,r,r*1.2*b,'#f6f3da');E(x+i*r*3.2+r*.3,y,r*.28,r*.6*b,'#04040c')});X.restore()};
function room(o={},k=0){dark('#14162f','#262850');R(80,330,330,1040,14,'#2c2144');R(100,350,140,1000,8,'#3a2c58');R(250,350,140,1000,8,k>0?'#05050d':'#3a2c58');E(225,860,10,10,'#ffd66e');R(470,560,250,250,12,'#5a5f94');R(488,578,214,214,6,'#10132e');E(640,650,36,36,'#f6efc9');if(k>0)eyes(284,560,k,20);you(840,680,{top:'#8fa8e8',look:-1,scare:1,...o},F+60)}
const mouth=(s,z=88,y=270)=>say(s,650,y,680,800,z);
const quiet=(k)=>{const z=1+k*.35;X.translate(805,1000);X.scale(z,z);X.translate(-805,-1000);hall({scare:1});[[720,0],[860,1]].forEach(([x])=>R(x,F-8,46,18,6,'#0a0a16'))};
const SC=[
[0,()=>{phone([["IT'S NOT|OUTSIDE|ANYMORE.",-1,112]],TT<.5?Math.sin(TT*110):0);tag('PART 2',540,190,84,'#ffd66e')}],
[1,()=>{const k=ez(L(1)/1.4);X.save();if(k<.4)hall({look:1,scare:1});else room({look:-1});X.restore()}],
[2,()=>{const u=L(2);room({scare:0,look:-1},cl((u-.75)/.5));if(u<.75)shout('NOTHING.',540,250,150,'#fff')},-.05],
[3,()=>{hall({scare:1})},-1.25],
[4,()=>{const u=L(4);X.translate(Math.sin(TT*60)*5,0);hall({scare:1});mouth(u<1.2?'PLEASE!|LET ME IN!':"IT'S IN THERE|WITH YOU!",96)}],
[5,()=>{const u=L(5);hall({scare:u>1.2,look:1});if(u>1.2)at(540,300,pop((u-1.2)/.25),()=>{shout('YOUR',540,250,150,'#ffd66e');shout('OWN VOICE',540,400,150,'#ffd66e')})}],
[6,()=>phone([["...",-1,84],["THAT'S|NOT ME.",TM[6][0]+1.0,130]],bz(6,.1),L(6)<1?{dots:1}:{})],
[7,()=>quiet(ez(L(7)/2.2))],
[8,()=>{quiet(1);X.setTransform(1,0,0,1,0,0);mouth('Wait...|Who is|texting you?',100,220)}],
[9,()=>{X.fillStyle='#17132b';X.fillRect(0,0,W,H);X.save();X.beginPath();X.rect(0,0,532,H);X.clip();X.translate(20,330);X.scale(.46,.6);X.scale(1,.77);phone([["THAT'S|NOT ME.",-1,130]]);X.restore();X.save();X.beginPath();X.rect(548,0,532,H);X.clip();X.fillStyle=grad('#14162f','#262850',0,F);X.fillRect(548,0,532,H);R(548,F,532,600,0,'#191b38');X.translate(10,0);door(640,F-900,330,900,0);E(805,F-640,17,17,'#17132b');E(805,F-640,9,9,'#ffe9a8');R(626,F-6,358,14,4,'#ffe9a8');X.restore();X.fillStyle='#ffd66e';X.fillRect(532,0,16,H);shout('YOU?',266,290,140,'#fff');shout('YOU?',814,290,140,'#fff')}],
[10,()=>{const u=L(10),z=1+u*.04;X.translate(540,800);X.scale(z,z);X.translate(-540,-800);X.fillStyle='#c58a5e';X.fillRect(-100,-100,W+200,H+200);[90,560].forEach(x=>{R(x,120,420,560,16,'#b3794d');R(x,1100,420,760,16,'#b3794d')});R(420,760,250,300,40,'#8d99a8');E(545,860,74,74,'#c9d2dc');const k=ez((u-.5)/.8);spin(545,860,k*.5,()=>R(527,800,36,120,12,'#5b6673'));const hx=lerp(1300,650,ez(u/.8));line([[1250,1300],[hx+90,960]],150,'#8fa8e8');E(hx+40,905,92,80,'#f3c9a5');[0,1,2].forEach(i=>line([[hx+20,870+i*38],[hx-66,850+i*34]],36,'#f3c9a5'))}],
[11,()=>{const u=L(11),z=1+u*.06;X.save();X.translate(200,700);X.scale(z,z);X.translate(-200,-700);hall({look:1,scare:1},1);X.restore();at(540,230,pop(u/.25),()=>shout('OPEN IT?',540,250,170,'#ffd66e'));if(u>.7)at(540,390,pop((u-.7)/.25),()=>shout('Part 3 tomorrow',540,390,100,'#fff'))}]];
function draw(t){show(SC,t)}
