# mix3d.py <folder>: mix.wav for a 3D film: voice, score and effects, all synthesised here. cues.json: {"mood":[[t,name]..],"fx":[[t,name,vol]..]}
import sys,json,numpy as np,soundfile as sf
D=f'/home/user/{sys.argv[1]}/';q=json.load(open(D+'cues.json'));sr=44100;v,vs=sf.read(D+'voice.wav');Ln=len(v)/vs;n=int(sr*Ln);m=np.zeros(n+8*sr);e=np.zeros(n+8*sr);R=np.random.default_rng(4);M=lambda k:440*2**((k-69)/12)
def put(b,t,x,a):
    i=max(0,int(t*sr));b[i:i+len(x)]+=a*x[:len(b)-i]
ax=lambda d:np.arange(int(sr*d))/sr
def lp(x,f):
    F=np.fft.rfft(x);w=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(F/(1+(w/f)**4),len(x))
def hp(x,f):return x-lp(x,f)
def string(k,d):
    x=ax(d);s=sum(np.sin(2*np.pi*M(k)*h*(1+dt)*x+h)/h**1.5 for h in range(1,7) for dt in(-.003,.002));return s*np.minimum(1,x/.25)*np.minimum(1,(d-x)/.35)/3
def pluck(k,d=.5,dec=8):x=ax(d);return sum(np.sin(2*np.pi*M(k)*h*x)*np.exp(-dec*h**.6*x)/h**1.4 for h in range(1,6))*np.minimum(1,(d-x)/.03)
def drum(f=52,d=.5):x=ax(d);return np.sin(2*np.pi*(f*x+3.2*(1-np.exp(-28*x))))*np.exp(-8*x)+.25*lp(R.normal(size=len(x)),1800)*np.exp(-45*x)
# score: minor key, one chord every 2.4 s
CH={'hero':[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]],'warm':[[48,55,60,64],[43,55,59,62],[45,57,60,64],[41,57,60,65]],'dark':[[45,57,60,64],[44,56,59,64],[41,53,57,60],[40,52,56,59]],'sad':[[45,57,60,64],[41,57,60,65],[43,55,59,62],[40,55,59,64]]}
mo=q['mood']
for j,(a,name) in enumerate(mo):
    b=mo[j+1][0] if j+1<len(mo) else Ln;bar=2.4 if name!='hero' else 1.92;t=a;i=0
    while t<b-.1 and name!='none':
        c=CH[name][i%4];d=min(bar+.3,b-t+.25)
        for k in c[1:]:put(m,t,string(k,d),.045 if name!='hero' else .06)
        put(m,t,string(c[0]-12,d),.10)
        st=bar/8
        for s in range(8):
            u=t+s*st
            if u>=b:break
            if name=='hero':put(m,u,pluck(c[1+s%3]+12,.3,12),.07);(s%2==0 or s==7) and put(m,u,drum(),.26 if s%4==0 else .15)
            elif name=='warm':put(m,u,pluck(c[1+(s*2)%3]+(12 if s%2 else 24),.9,5),.065)
            elif name=='dark':s%4==0 and put(m,u,drum(44,.7),.26);put(m,u,pluck(c[1],.2,16),.05)
            elif s%2==0:put(m,u,pluck(c[1+s//2%3]+12,1.4,3),.07)
        t+=bar;i+=1
def thunder(d=2.2):
    x=ax(d);c=hp(R.normal(size=len(x)),900)*np.exp(-26*x)*1.1;r=lp(R.normal(size=len(x)),140)*9*np.exp(-2*x)*(1+.5*np.sin(2*np.pi*5*x+1));return c*.6+r*.5
def whoosh(d=.35):x=ax(d);return hp(lp(R.normal(size=len(x)),2600),350)*np.sin(np.pi*x/d)**2
def zzz(d=.7):x=ax(d);g=(lp(R.normal(size=len(x)),30)*25);return hp(R.normal(size=len(x)),2500)*np.clip(g,0,1)*np.exp(-2*x)*.5+.25*np.sign(np.sin(2*np.pi*100*x))*np.exp(-5*x)*np.clip(g,0,1)
def ping(d=1):return pluck(84,d,4)+.5*pluck(91,d,5)
def down(d=.55):x=ax(d);return np.sin(2*np.pi*(420*x-340*x*x))*np.exp(-5*x)
def boom(d=2.6):x=ax(d);return np.sin(2*np.pi*(34*x+5*(1-np.exp(-9*x))))*np.exp(-2*x)+.3*thunder(d)
def rise(d=1.7):x=ax(d);return (hp(lp(R.normal(size=len(x)),5000),500)*.6+.3*np.sin(2*np.pi*(150*x+170*x**2)))*(x/d)**2.5
def heart(d=.6):x=ax(d);a=drum(48,.3);o=np.zeros(len(x));o[:len(a)]+=a;i=int(.22*sr);o[i:i+len(a)]+=.7*a;return o
def clank(d=.5):x=ax(d);return sum(np.sin(2*np.pi*f*x)*np.exp(-9*x) for f in(611,987,1530,2210))*.4
def rain(d):x=ax(d);return hp(lp(R.normal(size=len(x)),6000),1200)*np.minimum(1,x/.1)*np.minimum(1,(d-x)/.1)
F=dict(thunder=thunder,whoosh=whoosh,zzz=zzz,ping=ping,down=down,boom=boom,rise=rise,heart=heart,clank=clank)
for c in q['fx']:put(e,c[0],rain(c[3]) if c[1]=='rain' else F[c[1]](),c[2])
m=m[:n];e=e[:n];vv=np.interp(np.arange(n)/sr,np.arange(len(v))/vs,v,right=0);w=sr//10;s=np.cumsum(np.abs(vv));s=np.clip((np.concatenate([s[w:],np.full(w,s[-1])])-s)/w*8,0,1);y=vv+m*.95*(1-.5*s)+e*.6*(1-.35*s)
y=np.tanh(y*1.15);f=int(.5*sr);y[-f:]*=np.linspace(1,0,f);sf.write(D+'mix.wav',y/np.abs(y).max()*.94,sr);rms=lambda z:20*np.log10(np.sqrt(np.mean(z*z))+1e-9);print('voice',rms(vv),'music',rms(m*.95*(1-.5*s)),'fx',rms(e*.6))
