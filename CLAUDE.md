# Peluk Pelan — Panduan Proyek Video Self-Healing

Dokumen ini adalah konteks untuk Claude/Claude Code. Baca ini sebelum mengerjakan proyek video Peluk Pelan apa pun.

## Tentang channel
- Nama: **Peluk Pelan** (TikTok, Instagram, YouTube: @pelukpelan).
- Konten: animasi self-healing, patah hati, kesehatan mental. Narasi reflektif berbahasa Indonesia, bukan dialog atau percakapan.
- Nada: sedih, hangat, seperti kakak yang menasihati penonton jam dua pagi. Menyentuh, tapi selalu berakhir dengan harapan dan ajakan bertahan.
- Naskah harus universal (cocok untuk semua orang yang sedang sedih), tidak terikat satu cerita pribadi.
- Penutup khas: "Peluk dirimu pelan-pelan, ya."

## Referensi (repo GitHub publik)
- https://github.com/fazri-hub728236/cuma-kamu-yang-membaca-semuanya — versi vertikal (TikTok/Shorts), video kedua yang viral (474 ribu+ penonton).
- https://github.com/fazri-hub728236/cuma-kamu-yang-membaca-semuanya-versi-lengkap — versi horizontal 16:9 untuk YouTube (8:13).
Pakai ulang kode gambar tokoh, efek, lapisan efek suara, skrip teks, dan skrip render dari repo ini. Jangan pakai ulang narasi, audio, atau video lamanya.

## Alur kerja
1. Naskah: dibagi per bab (pembuka, beberapa bab, penutup). Video panjang ±1.000 kata ≈ 8–9 menit.
2. Suara: Google AI Studio, voice **Sulafat**, dibuat per bab (bukan sekaligus). Tag jeda: `<short pause>`, `<long pause>`. Jangan pakai `<sigh>` (membuat suara terdengar menangis).
3. Backsound: harus orisinal/bebas hak cipta (buatan sendiri atau YouTube Audio Library). Jangan pakai lagu berhak cipta (contoh: "Kekal" Nadin Amizah) di file video, karena kena klaim YouTube.
4. Mixing → "Audio Final.wav": backsound ±80% dari level narasi, EQ musik dipotong -4 dB di 2,5 kHz, jeda 3 detik antar-bab, total -14 LUFS, true peak di bawah -1 dBTP.
5. Transkripsi: faster-whisper (bahasa Indonesia) dengan timestamp per kata → Transkrip.json.
6. Storyboard: adegan berganti tiap 12–18 detik mengikuti isi kalimat.
7. Animasi → contoh Adegan 1–3 dulu, lalu per bab, lalu gabung semua.
8. Final: teks naskah + watermark + render, lalu unggah.

## Instruksi gaya suara (Google AI Studio)
```
AUDIO PROFILE:
A young Indonesian woman with a soft, warm, mature voice. She speaks slowly and directly to the listener, like a wise older sister giving heartfelt advice late at night.

THE SCENE:
2 AM, a quiet dim room. She is talking to one person who has been hurting alone for a long time. She has lived through the same pain, so her words carry understanding and gentle wisdom. Soft sad piano plays in the background.

DIRECTOR'S NOTES:
Advising and reassuring, with a sad, tender undertone. Speak as if looking the listener in the eye: sincere, calm, and caring. Do NOT cry, sob, tremble, or crack the voice. The sadness comes from empathy and slowness, not tears. Use natural pauses to let important lines sink in. Slightly firmer and clearer on key advice, then soften again. Never preachy, dramatic, or theatrical. On hopeful lines, sound warm and encouraging, like a gentle smile through sadness. Natural, casual Indonesian pronunciation.
```

## Aturan animasi
- Tokoh utama: putih sederhana, kepala bulat, mata terpejam/sendu, hati pink menyala di dada.
- NPC/orang lain: digambar PENUH seperti di repo referensi (badan berisi, baju berwarna, rambut, hijab, topi, payung, wajah dengan ekspresi). BUKAN stickman/garis saja.
- Palet: malam biru-ungu, hujan, halaman kertas beterbangan, cahaya lembut; makin hangat (pink/fajar) di bagian harapan.
- Animasi harus RAMAI: tiap adegan minimal 3 lapis gerak (latar hidup, partikel, gerak kamera/parallax) + efek khusus di kalimat kunci.
- Transisi antar-bab: halaman buku besar dibalik, lalu judul bab muncul.
- Efek suara: SETIAP adegan punya suara suasana sendiri (hujan, kertas, angin, kota, jam, detak jantung, whoosh, chime), sinkron dengan gambar, pelan di bawah narasi (±-30 sampai -32 LUFS).
- Ketajaman: gambar langsung di resolusi penuh (jangan render kecil lalu diperbesar), blur hanya di latar jauh, glow tipis.

## Teks & watermark
- Teks naskah: font Quicksand tebal, besar (±64–72 px di 1920x1080), putih dengan bayangan lembut, potongan pendek ±42–45 karakter, 1–2 kata kunci disorot pink, fade halus, tidak menutupi wajah tokoh.
- Watermark: "@pelukpelan" dengan hati pink kecil, semi-transparan, pojok kanan bawah.

## Format & render
- Vertikal (TikTok/Shorts/Reels): 1080x1920. Horizontal (YouTube panjang): 1920x1080. 30 fps.
- Encode: libx264 -preset slow -crf 16, yuv420p, AAC 320 kbps, -movflags +faststart. Buat juga pratinjau 720p untuk HP.
- Ekspor juga Teks Naskah.srt dan daftar waktu bab untuk deskripsi YouTube.

## Unggah
- YouTube: unggah lewat laptop (YouTube Studio di browser), bukan aplikasi HP (editor Shorts di HP menurunkan kualitas suara). Set Pribadi dulu, tunggu Pemeriksaan hak cipta, baru Publik.
- Shorts lebih dari 1 menit yang kena klaim hak cipta bisa diblokir, jadi backsound harus orisinal.
- Instagram: lagu dari library Instagram maksimal 90 detik per Reel.
- Deskripsi: sertakan daftar bab, ajakan berbagi, kredit "Narasi menggunakan suara AI", dan layanan bantuan Healing119 (119 ext 8).

## Repo
Setiap proyek baru dimasukkan ke repo GitHub PUBLIK di akun pemilik proyek, memakai Git LFS untuk *.wav dan *.mp4.
