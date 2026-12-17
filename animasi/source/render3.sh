# render3.sh <output.mp4> : 430 frames in 6 parallel parts
python build3.py; python amb3.py; rm -f l3.txt
for i in 0 1 2 3 4 5; do a=$((i*72)); b=$((a+72)); [ $b -gt 430 ] && b=430; echo "file s3_$i.mkv" >> l3.txt; node scene3.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast s3_$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l3.txt -i amb3.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 14.35 -movflags +faststart "$1"
rm -f s3_*.mkv
