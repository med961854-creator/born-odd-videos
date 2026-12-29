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
const KN=()=>TM[4][1]+.35; // first knock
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
const SC=[
[0,()=>{phone([["Hey. It's me.|I mean, you.",-1]],TT<.5?Math.sin(TT*110):0,{});tag('PART 1',540,190,84,'#ffd66e')}],
[1,()=>{phone([["Hey. It's me.|I mean, you.",-1]],0,{sent:TM[1][0]+.2});tag('PART 1',540,190,84,'#ffd66e')}],
[2,()=>{const u=L(2);bed({smile:u<1.5,scare:u>1.9});if(u<1.4)say('Haha. Who is this?',560,250,820,480,88);if(u>1.7&&Math.sin(TT*30)>-.4)[-1,1].forEach(d=>[0,1].forEach(i=>line([[827+d*(70+i*36),650-i*20],[827+d*(82+i*40),700],[827+d*(70+i*36),750+i*20]],10,'#ffd66e')))}],
[3,()=>phone([["DON'T OPEN|THE DOOR.",TM[3][0],108]],bz(3,-.1))],
[4,()=>{bed({scare:L(4)>1.1,look:L(4)>1?1:0});const u=TT-KN();[0,.38,.76].forEach((d,i)=>{if(u>d)at(300+i*240,300+i%2*90,pop((u-d)/.14),()=>shout('KNOCK',300+i*240,320+i%2*110,120,'#ff4d5e'))})}],
[5,()=>{const u=L(5),z=1+ez(u/1.6)*.5;X.translate(805,800);X.scale(z,z);X.translate(-805,-800);hall({scare:1})}],
[6,()=>phone([["DON'T OPEN|THE DOOR.",-1,84],["WHATEVER|HAPPENS,|STAY QUIET.",TM[6][0]+.3,84]],bz(6,.2))],
[7,()=>{const u=L(7);if(u<1.4){hall({scare:1});if(u<1.2)shout('...',805,330,150,'#fff')}else{const k=ez((u-1.4)/.9);dark('#14162f','#262850');door(640,F-900,330,900,0);E(805,F-640,17,17,'#ffe9a8');you(300+k*210,680,{top:'#8fa8e8',look:1,scare:1,walk:k<1?TT*9:0},F+60)}}],
[8,()=>{X.fillStyle='#05060f';X.fillRect(0,0,W,H);X.save();X.beginPath();X.arc(540,800,450,0,7);X.clip();X.fillStyle=grad('#8b7f5e','#c9b98a',350,1250);X.fillRect(0,300,W,1000);X.fillStyle='#6d5a44';X.beginPath();X.moveTo(60,1300);X.lineTo(400,880);X.lineTo(680,880);X.lineTo(1020,1300);X.fill();R(400,560,280,320,0,'#a89a70');[[180,470,130,560],[770,470,130,560]].forEach(([x,y,w,h])=>R(x,y,w,h,8,'#5a4030'));E(540,470,46,18,'#fff6d0');const g=X.createRadialGradient(540,800,200,540,800,450);g.addColorStop(0,'rgba(5,6,15,0)');g.addColorStop(1,'rgba(5,6,15,.85)');X.fillStyle=g;X.fillRect(0,0,W,H);X.restore();X.strokeStyle='#c9a45c';X.lineWidth=26;X.beginPath();X.arc(540,800,462,0,7);X.stroke()},-.05],
[9,()=>phone([["STAY QUIET.",-1,84]],bz(9,.1),{dots:1})],
[10,()=>{const u=L(10);if(u<1.75)phone([["STAY QUIET.",-1,84],["IT'S NOT|OUTSIDE|ANYMORE.",TM[10][0],112]],bz(10,0));else hall({look:0,scare:1},ez((u-1.75)/1.3))}],
[11,()=>{const u=L(11),z=1+u*.06;X.save();X.translate(200,700);X.scale(z,z);X.translate(-200,-700);hall({look:-1,scare:1},1);X.restore();at(540,230,pop(u/.25),()=>shout('PART 2',540,260,190,'#ffd66e'));if(u>.7)at(540,400,pop((u-.7)/.25),()=>shout('TOMORROW',540,400,120,'#fff'))}]];
function draw(t){show(SC,t)}
