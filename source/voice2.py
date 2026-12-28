import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K=sys.argv[1];k=Kokoro(K+'/model.onnx',K+'/voices.bin')
C={'octopus':dict(gap=[.3,.35,.35,.3,.4,.4,.35,.45,.35,.4,.3,.45,.4,1.0],fem=[],slow=[]),'countdown':dict(gap=[.3,.45,.45,.35,.45,.35,.5,.4,.55,.55,.55,.9,.6,.45,.45,.6,.8,.5,1.6],fem=[16],slow=[8,9,10,11,12,13,14,15,16,17,18])}
for n,c in C.items():
    D=f'/home/user/{n}/';L=json.load(open(D+'lines.json'));out=[np.zeros(2900,'f4')];pos=2900;T=[]
    for i,l in enumerate(L):
        a,sr=k.create(l,voice='af_heart' if i in c['fem'] else 'am_michael',speed=.95 if i in c['slow'] else 1.1,lang='en-us');e=np.where(np.abs(a)>.01)[0];a=a[max(0,e[0]-300):e[-1]+1500].astype('f4');a*=.8/np.abs(a).max()
        T.append([round(pos/sr,3),round((pos+len(a))/sr,3)]);g=np.zeros(int(c['gap'][i]*sr),'f4');out+=[a,g];pos+=len(a)+len(g)
    v=np.concatenate(out);sf.write(D+'voice.wav',v,sr);json.dump(T,open(D+'times.json','w'));print(n,len(v)/sr)
    for t,l in zip(T,L):print(t,l)
