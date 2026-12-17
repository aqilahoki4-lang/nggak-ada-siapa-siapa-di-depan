# render2.sh <output.mp4> : 222 frames in 6 parallel parts
python build2.py; python amb2.py; rm -f l2.txt
for i in 0 1 2 3 4 5; do a=$((i*37)); b=$((a+37)); [ $b -gt 222 ] && b=222; echo "file s2_$i.mkv" >> l2.txt; node scene2.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast s2_$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l2.txt -i amb2.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 7.39 -movflags +faststart "$1"
rm -f s2_*.mkv
