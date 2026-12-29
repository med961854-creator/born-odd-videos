# muffle.py <folder> <line> ...: makes those lines of voice.wav sound as if spoken behind a door
import sys,json,numpy as np,soundfile as sf
D=f'/home/user/{sys.argv[1]}/';v,sr=sf.read(D+'voice.wav');T=json.load(open(D+'times.json'))
for i in map(int,sys.argv[2:]):
    a,b=int((T[i][0]-.05)*sr),int((T[i][1]+.15)*sr);x=v[a:b];f=np.fft.rfft(x);h=np.fft.rfftfreq(len(x),1/sr);y=np.fft.irfft(f/(1+(h/1500)**4)**.5,len(x));y=y+.35*np.roll(y,int(.045*sr))*(np.arange(len(y))>.045*sr);v[a:b]=y*np.abs(x).max()*1.0/np.abs(y).max()
sf.write(D+'voice.wav',v,sr)
