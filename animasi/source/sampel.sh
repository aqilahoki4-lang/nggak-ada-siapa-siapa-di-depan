set -e
# bash sampel.sh A B : renders scenes 1..B (later scenes are built on earlier ones), assembles 1..B, then cuts out scenes A..B as the sample
A=$1;B=$2;export SAMPAI=$B
PD="/c/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/kerja";FD="/c/Users/user/Documents/Peluk Pelan - Anak Bu Rina/04 Export"
mkdir -p "$PD";python buat_prompt.py
for i in $(seq 1 $B); do bash render$i.sh "$PD/Scene $(printf %02d $i).mp4"; echo "scene $i done"; done
python final_audio.py | tail -3;node final.js render "$PD/_sampai_$B.mp4" | tail -1
S=$(python -c "S=[0,11.66,19.05,33.40,49.88,61.79,73.54,89.81,99.94,114.30,131.18,147.38,165.49];print(S[$A-1],S[$B]-S[$A-1])")
set -- $S
OUT="$FD/Sampel Adegan $A-$B.mp4"
ffmpeg -v error -y -ss $1 -i "$PD/_sampai_$B.mp4" -t $2 -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 320k -movflags +faststart "$OUT"
ffmpeg -v error -y -i "$OUT" -vf "scale=720:1280:flags=lanczos" -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a copy -movflags +faststart "${OUT%.mp4} (pratinjau 720p).mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
ffmpeg -hide_banner -i "$PD/_sampai_$B.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
echo ALLDONE
