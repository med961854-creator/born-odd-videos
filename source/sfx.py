# sfx.py <folder>: adds knocks and phone buzzes (sfx.json: {"knock":[t],"buzz":[t]}) to mix.wav
import sys,json,numpy as np,soundfile as sf
D=f'/home/user/{sys.argv[1]}/';m,sr=sf.read(D+'mix.wav');c=json.load(open(D+'sfx.json'));m=m.reshape(len(m),-1)
def add(t,a):
    i=int(t*sr);a=a[:max(0,len(m)-i)];m[i:i+len(a)]+=a[:,None]
r=np.random.default_rng(1);t=np.arange(int(.25*sr))/sr
kn=(np.sin(2*np.pi*(95*t+30*(1-np.exp(-t*40))/40))*np.exp(-t*22)*.75+np.convolve(r.standard_normal(len(t)),np.ones(12)/12,'same')*np.exp(-t*90)*.6)
t=np.arange(int(.5*sr))/sr;bz=np.tanh(3*np.sin(2*np.pi*165*t))*(((t<.2)|(t>.28))&(t<.48))*.11
for x in c['knock']:add(x,kn)
for x in c['buzz']:add(x,bz)
p=np.abs(m).max();m*=min(1,.94/p);sf.write(D+'mix.wav',m,sr);print('peak',p)
