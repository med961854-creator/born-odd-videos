import json,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K=sys.argv[1]; k=Kokoro(K+'/model.onnx',K+'/voices.bin'); L=json.load(open('/home/user/shadow/lines.json'))
gap={0:.35,1:.35,2:.3,3:.35,4:.4,5:.45,6:.35,7:.45,8:.45,9:.35,10:.6,11:.4,12:.35,13:.5,14:.5,15:.7,16:.6,17:.9,18:1.0}
out=[np.zeros(int(.12*24000),'f4')]; pos=len(out[0]); T=[]
for i,l in enumerate(L):
    a,sr=k.create(l,voice='am_michael',speed=.92 if i>=16 else 1.08,lang='en-us')
    e=np.where(np.abs(a)>.01)[0]; a=a[max(0,e[0]-300):e[-1]+1500].astype('f4')
    T.append([round(pos/sr,3),round((pos+len(a))/sr,3)]); g=np.zeros(int(gap[i]*sr),'f4'); out+=[a,g]; pos+=len(a)+len(g)
v=np.concatenate(out); sf.write('/home/user/shadow/voice.wav',v/np.abs(v).max()*.9,sr)
json.dump(T,open('/home/user/shadow/times.json','w')); print(len(v)/sr); [print(t,l) for t,l in zip(T,L)]
