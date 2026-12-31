# prep.sh <folder> <mp4 name> <scene count>: music, page and a preview of each scene
P="/tmp/claude-0/s/767904879680/scratchpad/venv/bin/python -I"; cd /home/user
[ -f $1/mix.wav ] || $P musiclong.py $1; python3 -I mk3.py $1 $2
T=$(python3 -I -c "
import json;t=json.load(open('/home/user/$1/times.json'));r=[]
for a,b in t:r+=[a+.35*(b-a)]
r+=[t[0][1]-.1]+[b-.05 for a,b in t if b-a>2.4][:17-len(t)]
print(','.join('%.2f'%x for x in sorted(r)[:18]))")
node $1/render.js $T /tmp/claude-0/s/767904879680/scratchpad/$1.png
