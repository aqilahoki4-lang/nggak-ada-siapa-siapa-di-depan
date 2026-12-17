set -e
# bash finish.sh [N]  : renders scenes 1..N into kerja/, mixes the audio, burns captions + watermark, exports to 04 Export,
# checks frames, loudness and peak, makes the 720p preview and the contact sheet final.png (12 frames, one per scene)
N=${1:-12}; export SAMPAI=$N
PD="/c/Users/user/Documents/Peluk Pelan - Anak Bu Rina/animasi/source/kerja"; FD="/c/Users/user/Documents/Peluk Pelan - Anak Bu Rina/04 Export"
if [ "$N" = 12 ]; then OUT="$FD/Nggak Ada Siapa-Siapa di Depan - Upload.mp4"; else OUT="$FD/Sampel Adegan 1-$N.mp4"; fi
mkdir -p "$PD"; python buat_prompt.py
for i in $(seq 1 $N); do bash render$i.sh "$PD/Scene $(printf %02d $i).mp4"; echo "scene $i done"; done
python final_audio.py; node final.js render "$OUT"
ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_frames,duration -of compact "$OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffmpeg -v error -y -i "$OUT" -vf "scale=720:1280:flags=lanczos" -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a copy -movflags +faststart "${OUT%.mp4} (pratinjau 720p).mp4"
# contact sheet: one frame from the middle of each scene, 6 x 2
n=0; rm -f fz_*.png; for t in 7 15.4 26.2 45 56 67.6 86 95 107.1 122.7 139.3 163.5; do ffmpeg -v error -y -ss $t -i "$OUT" -frames:v 1 -vf scale=400:-1 fz_$(printf %02d $n).png; n=$((n+1)); done
ffmpeg -v error -y -i fz_%02d.png -vf tile=6x2 -frames:v 1 final.png; cp final.png "$FD/final.png"; echo ALLDONE
