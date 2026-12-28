s=open('/home/user/lie/page.html',encoding='utf-8').read()
lib=s[:s.index("const G=")]
lib=lib.replace("OF.width=1080;OF.height=1920","OF.width=2560;OF.height=1440").replace("OX.clearRect(0,0,W,H)","OX.clearRect(0,0,2560,1440)")
new=r'''
function base(w,h){c.width=w;c.height=h;X=c.getContext('2d')}
function glow(x,y,r,a){const g=X.createRadialGradient(x,y,r*.05,x,y,r);g.addColorStop(0,`rgba(255,214,110,${a})`);g.addColorStop(.6,`rgba(255,190,90,${a*.35})`);g.addColorStop(1,'rgba(255,190,90,0)');X.fillStyle=g;X.fillRect(0,0,c.width,c.height)}
function avatar(){base(800,800);X.fillStyle='#2a2255';X.fillRect(0,0,800,800);X.save();X.beginPath();X.arc(400,400,400,0,7);X.fillStyle='#ffc93c';X.fill();X.restore();E(400,400,372,372,'#ffd66e');
 X.save();X.beginPath();X.arc(400,400,372,0,7);X.clip();man(505,1130,960,{sil:'rgba(24,18,52,1)',eyes:1,look:-.5});man(300,1090,740,{look:.9});X.restore()}
function banner(){base(2560,1440);X.fillStyle='#1d1a3f';X.fillRect(0,0,2560,1440);for(let r=0;r<20;r++)for(let q=-1;q<17;q++)R(q*165+(r%2)*82,r*74,155,65,8,(r*7+q*3)%5?'#262150':'#2d275c');glow(1280,720,1100,.55);
 // safe area 507..2053 x 508..931
 X.save();X.beginPath();X.rect(0,0,2560,931);X.clip();man(1900,960,430,{sil:'rgba(12,9,30,.95)',r:2.6,eyes:1,look:-.6});man(1715,965,350,{look:.7});X.restore();
 txt('BORN ODD',560,745,205,'#fff','B','left');txt('One strange rule. New story every day.',566,850,58,'#ffd66e','B','left')}
</script>'''
open('page.html','w',encoding='utf-8').write(lib+new)
