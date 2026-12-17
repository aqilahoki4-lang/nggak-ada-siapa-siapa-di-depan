# render5.sh <output.mp4> : 358 frames in 6 parallel parts
python build5.py; python amb5.py; rm -f l5.txt
for i in 0 1 2 3 4 5; do a=$((i*60)); b=$((a+60)); [ $b -gt 358 ] && b=358; echo "file s5_$i.mkv" >> l5.txt; node scene5.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast s5_$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l5.txt -i amb5.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 11.91 -movflags +faststart "$1"
rm -f s5_*.mkv
