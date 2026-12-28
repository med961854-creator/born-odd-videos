s=open('/home/user/shadow/page.html',encoding='utf-8').read()
lib=s[:s.index("function street(")]
# long hair option, happy mouth
lib=lib.replace("arm(-1,o.l||.12);","if(o.long){X.fillStyle=hr;X.beginPath();X.roundRect(-15,-92,30,40,12);X.fill()}arm(-1,o.l||.12);")
lib=lib.replace("else st([[hx-3,-76],[hx+3,-76]],1.2,'#9a5a4a')}","else if(o.smile){X.strokeStyle='#9a5a4a';X.lineWidth=1.5;X.beginPath();X.arc(hx,-79,4,.35,PI-.35);X.stroke()}else st([[hx-3,-76],[hx+3,-76]],1.2,'#9a5a4a')}")
new=r'''
// the lie: a glowing coin above a head. on 1..0
function orb(x,y,on,r=46){if(on>0){const g=X.createRadialGradient(x,y,4,x,y,r*2.6);g.addColorStop(0,`rgba(255,226,120,${.9*on})`);g.addColorStop(1,'rgba(255,226,120,0)');X.fillStyle=g;X.fillRect(x-r*3,y-r*3,r*6,r*6)}
 E(x,y,r,r,on>.5?'#ffc93c':'#8c8a99');E(x,y,r*.8,r*.8,on>.5?'#ffe48a':'#a9a7b5');txt(on>.5?'1':'0',x,y+r*.42,r*1.25,on>.5?'#8a5a00':'#5d5b6b')}
function say(s,x,y,w,tx,z=70){const L=s.split('|');R(x-w/2,y,w,40+L.length*z*1.12,40,'#fff');X.fillStyle='#fff';X.beginPath();const b=y+38+L.length*z*1.12;X.moveTo(tx-26,b);X.lineTo(tx+26,b);X.lineTo(tx,b+48);X.fill();L.forEach((l,i)=>txt(l,x,y+z*1.05+i*z*1.12,z,'#2b2350'))}
const pop=x=>{x=cl(x);return x<=0?0:x>=1?1:1+3.2*Math.pow(x-1,3)+2.2*Math.pow(x-1,2)};
const at=(x,y,k,f)=>{if(k<=0)return;X.save();X.translate(x,y);X.scale(k,k);X.translate(-x,-y);f();X.restore()};
const G='#6f8f5a';
function cake(x,y){R(x-150,y-20,300,24,12,'#fff');R(x-110,y-150,150,130,14,'#f7a8c4');R(x-110,y-100,150,18,0,'#fff3dc');R(x-110,y-168,150,40,18,'#fff');E(x-60,y-180,17,17,'#e8413c');E(x+70,y-28,18,9,'#f7a8c4');E(x+105,y-26,10,7,'#fff3dc')}
function draw(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.save();const S=i=>TM[i][0],U=i=>t-TM[i][0];
 if(t<S(1)-.12){X.fillStyle=grad('#ffe6b8','#ffcf9a');X.fillRect(0,0,W,H);fl(1290,'#d79a6b');R(0,1275,W,24,0,'#fff3dc');R(700,360,260,300,22,'#fff');R(718,378,224,264,12,'#9fdcf5');const n=[[190,1330,640,{top:'#e8413c',hair:'#6b4a35'}],[890,1330,600,{top:'#8a3fd1',hair:'#c9772b',long:1}]];n.forEach(q=>man(...q));baby(540,1330,2.5);
  orb(540,850+Math.sin(t*4)*10,1,74);[[190,630],[890,670]].forEach(([x,y],i)=>at(x,y,pop((U(0)-1.4-i*.15)/.3),()=>orb(x,y+Math.sin(t*4+i)*8,1)))
 }else if(t<S(2)-.12){const u=U(1);X.fillStyle=grad('#2b2350','#4a3a7a');X.fillRect(0,0,W,H);const on=u<.95;if(u>.95){for(let i=0;i<14;i++){const a=i*PI/7,d=(u-.95)*620;E(540+Math.cos(a)*d,860+Math.sin(a)*d,14*cl(1.6-u),14*cl(1.6-u),'#ffc93c')}}orb(540,860+Math.sin(t*4)*8,on?1:0,210)
 }else if(t<S(4)-.15){const u=U(2),c=U(3);X.fillStyle=grad('#cfe9ff','#b5d8f5');X.fillRect(0,0,W,H);for(let i=0;i<8;i++)for(let j=0;j<9;j++)E(70+i*140,120+j*140,8,8,'rgba(255,255,255,.7)');fl(1300,'#e2b98c');X.save();if(c>0){const z=1+ez(c/.35)*.45;X.translate(400,1050);X.scale(z,z);X.translate(-400,-1050)}
  man(400,1370,560,{top:'#1f7ae0',hair:'#b5532d',r:u>1.9?.9:.12,l:u>1.9?.9:.12,look:u>1.9?-1:1});
  [[372,925,30,19],[438,938,24,17],[402,958,34,15],[352,1050,30,24],[450,1090,36,20],[398,1130,24,18],[330,870,16,12]].forEach(([x,y,a,b],i)=>{E(x,y,a,b,i%2?'#f7a8c4':'#fff3f8')});E(378,900,5,8,'#222');E(425,900,5,8,'#222');
  X.restore();if(c<=0){R(640,1130,340,24,10,'#a86b45');R(670,1150,24,220,0,'#a86b45');R(930,1150,24,220,0,'#a86b45');cake(810,1132);
  orb(400,700,u<2.9?1:0,54);txt('AGE 4',850,330,100,'#2b2350');if(u>2.1)at(400,560,pop((u-2.1)/.25),()=>say("I didn't eat|the cake.",400,370,560,400,78))}
 }else if(t<S(5)-.12){const u=U(4);X.fillStyle=grad('#8fd9ff','#dff5ff',0,1200);X.fillRect(0,0,W,H);fl(1290,'#9aa0ad');R(0,1270,W,40,0,'#c9cdd6');const d=u*18;[[40,320,'#f2a65a','OKAY','PIZZA'],[385,250,'#7bc47f','SHOES.','TOO PRICEY'],[730,340,'#c58af0','WE ARE','BORED']].forEach(([x,y,f,a,b],i)=>{R(x,y,310,1000,10,f);R(x+20,y+300,270,190,18,'#2b2350');txt(a,x+155,y+385,66,'#ffd66e');X.font='50px B';txt(b,x+155,y+455,b.length>8?44:62,'#fff');for(let k=0;k<2;k++)R(x+40+k*130,y+70,100,150,12,'#dff5ff');R(x+95,y+640,120,340,10,'rgba(43,35,80,.55)')});
  man(230+d,1420,430,{top:'#e8413c',hair:'#777',walk:t*8});orb(230+d,930,1,34);man(820-d,1430,460,{top:'#1f7ae0',hair:'#c9772b',long:1,walk:t*8+1});orb(820-d,905,1,34)
 }else if(t<S(6)-.15){const u=U(5),k=ez((u-.9)/.4);X.fillStyle='#ffd66e';X.fillRect(0,0,W,H);for(let i=0;i<26;i++){const x=(i*173)%1080,y=(i*271+t*160)%1920;X.save();X.translate(x,y);X.rotate(t*2+i);R(-14,-7,28,14,3,['#e8413c','#1f7ae0','#8a3fd1','#3f9d4d'][i%4]);X.restore()}
  R(190,560,700,800,30,'#fff');X.strokeStyle='#e8413c';X.lineWidth=10;X.strokeRect(225,595,630,730);if(k<.5){txt('HAPPY',540,900,150,'#e8413c');txt('BIRTHDAY',540,1040,112,'#1f7ae0')}else{txt('YOU ARE',540,900,130,'#2b2350','P');txt('OLDER.',540,1060,170,'#2b2350','P')}
 }else if(t<S(7)-.2){const u=U(6),h=u>1.75;X.fillStyle=grad('#d5f3ef','#b5e3dd');X.fillRect(0,0,W,H);fl(1300,'#dfe6ea');R(520,0,14,510,0,'#78909c');R(420,500,220,60,30,'#5c7480');const j=h?Math.sin(t*70)*9:0;R(560,1010,420,90,44,'#4aa3b8');R(860,760,90,330,44,'#4aa3b8');R(720,1100,60,210,8,'#5c7480');man(770+j,1370,560,{scare:1,l:h?2.6:.2,r:h?2.6:.2});man(250,1400,680,{top:'#fff',leg:'#6fa3b8',hair:'#777',r:1.3,look:1,smile:1});R(440,1005,150,12,6,'#90a4ae');E(595,1010,14,14,'#cfd8dc');
  if(!h)at(330,620,pop((u-.8)/.25),()=>say('This will hurt.',360,440,640,260,84));else txt('AAAH!',700,700+j,170,'#e8413c')
 }else if(t<S(8)-.25){const u=U(7),k=Math.max(0,Math.min(2,Math.floor(u/.66))),A=[8,12,17][k],h=[440,580,720][k];X.fillStyle=['#b6f09c','#ffb9d2','#8fb4ff'][k];X.fillRect(0,0,W,H);fl(1330,'rgba(43,35,80,.2)');txt('AGE '+A,540,330,130,'#2b2350');man(350,1400,h,{top:['#e8413c','#1f7ae0',G][k]});man(800,1400,620,{top:'#e8873c',hair:'#4a3426',long:1,look:-1});orb(350,1400-h-90,1,48);say(['Like your gift?','Is my soup good?','Nice haircut?'][k],755,470,560,800,62);at(230,760,1,()=>txt('No.',150,900,110,'#2b2350'))
 }else{room(t,S,U)}
 X.restore();cap(t)}
function room(t,S,U){const close=t>=S(9)-.2;X.fillStyle=grad('#22284d','#39406e');X.fillRect(-200,-200,W+400,H+400);const z=1+cl((t-S(8))/22)*.12;X.translate(560,1000);X.scale(z,z);X.translate(-560,-1000);
 R(90,330,330,420,20,'#4a5288');R(108,348,294,384,10,'#141a3a');E(320,450,42,42,'#f6f0cf');E(302,440,38,38,'#141a3a');for(let i=0;i<16;i++){const x=115+(i*59)%280,y=350+((i*97+t*420)%360);X.strokeStyle='rgba(160,190,255,.5)';X.lineWidth=3;X.beginPath();X.moveTo(x,y);X.lineTo(x-5,y+22);X.stroke()}
 X.fillStyle='#2a3059';X.fillRect(-200,1330,W+400,900);R(760,420,230,170,18,'#11162f');X.strokeStyle='#6df0a0';X.lineWidth=6;X.beginPath();for(let x=0;x<=190;x+=4){const p=((x/190*2+t*.9)%1),y=p>.45&&p<.5?-48:p>=.5&&p<.55?32:0;x?X.lineTo(780+x,505+y):X.moveTo(780+x,505+y)}X.stroke();R(868,590,14,300,0,'#11162f');
 const g=X.createRadialGradient(620,900,40,620,900,620);g.addColorStop(0,'rgba(255,214,140,.38)');g.addColorStop(1,'rgba(255,214,140,0)');X.fillStyle=g;X.fillRect(-200,-200,W+400,H+400);
 // bed
 R(960,860,36,520,14,'#c8d0ea');R(420,1130,570,70,20,'#dfe5f7');R(440,1190,26,170,0,'#9aa5cc');R(940,1190,26,170,0,'#9aa5cc');R(790,890,170,250,50,'#f4f6ff');
 const smile2=t>S(16)-.1,sq=t>S(15)?Math.sin(cl((t-S(15))/1.2)*PI*2)*4:0;
 X.save();X.beginPath();X.rect(300,300,700,770);X.clip();man(790,1370,600,{top:'#ffd9e6',hair:'#6b3f2a',long:1,look:t<S(8)+1?0:-1,smile:smile2,l:close?1.0:.2});X.restore();
 R(560,1050,420,120,46,'#8fa8e8');R(560,1050,420,30,15,'#b5c6f5');
 const by=lerp(1700,1470,1),bx=lerp(120,380,ez((t-S(8)+.2)/1));man(bx,by,760,{look:1,smile:t>S(12)&&t<S(17),r:close?1.25:.12,scare:t>S(17)+.2});
 if(close){E(572+sq,1030,36,30,'#f3c9a5');E(596-sq,1022,28,24,'#f8d6b8');X.strokeStyle='#ffd9e6';X.lineWidth=40;X.lineCap='round';X.beginPath();X.moveTo(620,1024);X.lineTo(715,1005);X.stroke()}
 const you=t<S(13)+.15?1:0,rev=t-S(17);const oy=620+Math.sin(t*3)*8;orb(bx,oy,you,56);if(!you&&t<S(13)+1){const q=t-S(13)-.15;for(let i=0;i<12;i++){const a=i*PI/6;E(bx+Math.cos(a)*q*260,oy+Math.sin(a)*q*260,10*cl(1-q),10*cl(1-q),'#ffc93c')}}
 if(rev>0)at(790,700,pop(rev/.35),()=>orb(790,700+Math.sin(t*3+1)*6,0,56));
 if(t>S(12)-.5&&t<S(13))X.globalAlpha=1;
 if(t>S(18)+2.2){X.setTransform(1,0,0,1,0,0);X.fillStyle=`rgba(10,10,28,${.85*cl((t-S(18)-2.2)/.5)})`;X.fillRect(0,0,W,H);X.globalAlpha=cl((t-S(18)-2.4)/.4);txt('Who gets yours?',540,960,120,'#ffd66e');X.globalAlpha=1}}
function cap(t){const i=TM.findIndex((q,k)=>t>=q[0]-.05&&t<(TM[k+1]?Math.min(q[1]+.3,TM[k+1][0]-.05):q[1]+.4));if(i<0)return;const ws=LN[i].split(' '),n=Math.ceil(ws.length/4),sz=Math.ceil(ws.length/n),[p,q]=TM[i];let acc=0,cur='';for(let k=0;k<n;k++){const g=ws.slice(k*sz,k*sz+sz).join(' ');if(!g)break;if(t>=p-.05+(q-p)*acc/LN[i].length)cur=g;acc+=g.length+1}
 X.font='92px B';X.textAlign='center';X.lineJoin='round';const mw=X.measureText(cur).width;if(mw>930)X.font=`${Math.floor(92*930/mw)}px B`;X.lineWidth=22;X.strokeStyle='#14102a';X.strokeText(cur,540,1640);X.fillStyle=[10,16,17,18].includes(i)?'#ffc2d6':'#fff';X.fillText(cur,540,1640)}
</script>
'''
open('/home/user/lie/page.html','w',encoding='utf-8').write(lib+new)
