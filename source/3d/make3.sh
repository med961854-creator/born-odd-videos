#!/bin/bash
# make3.sh: film3.js = film2.js with the shots of Part 3
cd "$(dirname "$0")"; python3 -I - <<'P'
s=open('film2.js').read();a=s.index('const Q=[');b=s.index('function rock0');s=s[:a]+open('shots3.js').read()+s[b:]
def r(x,y):
    global s;assert x in s,x;s=s.replace(x,y)
r('const END=54.68','const END=41.4');r('PART 3 TOMORROW','THE END');r("const glowW=[];","const glowW=[],goldJ=[];");r("j=mkJar(1.3);L.add","j=mkJar(1.3);goldJ.push(j);L.add")
r('glow.intensity=0;','glow.intensity=0;king.scale.setScalar(1.28);hj.rotation.set(0,0,0);goldOn(1);')
open('film3.js','w').write(s)
P
