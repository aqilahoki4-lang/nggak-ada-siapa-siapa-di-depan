# render12.sh <output.mp4> : 544 frames in 6 parallel parts
python build12.py; python amb12.py; rm -f l12.txt
for i in 0 1 2 3 4 5; do a=$((i*91)); b=$((a+91)); [ $b -gt 544 ] && b=544; echo "file s12_$i.mkv" >> l12.txt; node scene12.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast s12_$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l12.txt -i amb12.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 18.11 -movflags +faststart "$1"
rm -f s12_*.mkv
