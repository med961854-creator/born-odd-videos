# renderall.sh <folder> <name>: long video in 4 parts at once, joined with mix.wav
cd /home/user; rm -f $1/part*.mp4; for i in 0 1 2 3; do node renderlong.js $1 part $i 4 & done; wait
for i in 0 1 2 3; do echo "file 'part$i.mp4'"; done > $1/parts.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $1/parts.txt -i $1/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart $1/$2.mp4 && ls -l $1/$2.mp4
