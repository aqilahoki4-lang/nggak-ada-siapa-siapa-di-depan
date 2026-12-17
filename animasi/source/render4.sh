# render4.sh <output.mp4> : 494 frames in 6 parallel parts
python build4.py; python amb4.py; rm -f l4.txt
for i in 0 1 2 3 4 5; do a=$((i*83)); b=$((a+83)); [ $b -gt 494 ] && b=494; echo "file s4_$i.mkv" >> l4.txt; node scene4.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast s4_$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l4.txt -i amb4.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 16.48 -movflags +faststart "$1"
rm -f s4_*.mkv
