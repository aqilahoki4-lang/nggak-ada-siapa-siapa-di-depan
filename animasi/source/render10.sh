# render10.sh <output.mp4> : 506 frames in 6 parallel parts
python build10.py; python amb10.py; rm -f l10.txt
for i in 0 1 2 3 4 5; do a=$((i*85)); b=$((a+85)); [ $b -gt 506 ] && b=506; echo "file s10_$i.mkv" >> l10.txt; node scene10.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast s10_$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l10.txt -i amb10.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 16.88 -movflags +faststart "$1"
rm -f s10_*.mkv
