# Nggak Ada Siapa-Siapa di Depan — Peluk Pelan

Animasi self-healing vertikal (9:16, 2 menit 45 detik) untuk **@pelukpelan** (TikTok, Instagram, YouTube Shorts).

Seorang anak tumbuh dengan "lawan lari" yang selalu ada di depannya: anak tetangga, sepupu, teman sekelas. Bertahun-tahun dia berlari mengejar sosok itu. Sampai suatu malam dia berhenti, menengok ke depan, dan sadar: **nggak ada siapa-siapa. Nggak pernah ada.** Yang dari tadi lari cuma dia sendiri.

Video ini tentang harga diri bersyarat. Penutupnya bukan kemenangan, tapi pelukan: orang dewasa itu berlutut dan memeluk anak kecil yang dulu pulang membawa kertas nilai.

> Peluk dirimu pelan-pelan, ya.

## Isi repo

| Folder / file | Isi |
|---|---|
| `01 Naskah/` | Naskah per bab |
| `02 Audio/` | Narasi, musik, dan mix akhir (`mix-musik-80.wav`) |
| `animasi/source/` | Kode animasi: satu `sceneN.js` per adegan (12 adegan), suara suasana `ambN.py`, skrip render, serta perakitan `final.js` / `final_audio.py` / `finish.sh` |
| `animasi/source/bahan/` | Sampel efek suara (hujan, langkah, kertas, angin, jangkrik, dll.) |
| `04 Export/` | Video final 1080x1920, pratinjau 720p, master PCM, dan lembar kontak `final.png` |
| `Storyboard.md` | Storyboard 12 adegan beserta waktu dan keputusan arah |
| `Transkrip.json`, `Teks Naskah.srt` | Transkrip per kata dan subtitle |

File audio dan video besar disimpan dengan **Git LFS**. Setelah clone, jalankan:

```
git lfs install
git lfs pull
```

## Cara render ulang

Butuh Node.js, Python 3 (+ numpy), dan FFmpeg. Font teks: Quicksand Bold.

```
cd animasi/source
npm install
bash finish.sh        # render 12 adegan, mix audio, teks + watermark, ekspor ke 04 Export
```

Satu adegan saja: `bash render7.sh "kerja/Scene 07.mp4"`. Gambar diam untuk dicek: `node scene7.js still 3,10 cek_`.

## Spesifikasi

- 1080x1920, 30 fps, H.264 (crf 16), audio AAC 320 kbps 48 kHz
- Durasi 165,49 detik, mengikuti audio master
- Loudness −17,6 LUFS, true peak −1,5 dBTP (mix tidak diproses ulang)
- Teks dan watermark berada di zona aman TikTok (di atas y=1400, bebas 180 px kanan)

## Referensi

Mesin animasi dikembangkan dari repo publik:
- [cuma-kamu-yang-membaca-semuanya](https://github.com/fazri-hub728236/cuma-kamu-yang-membaca-semuanya) (vertikal)
- [cuma-kamu-yang-membaca-semuanya-versi-lengkap](https://github.com/fazri-hub728236/cuma-kamu-yang-membaca-semuanya-versi-lengkap) (horizontal 16:9)

## Kredit

- Narasi menggunakan suara AI (Google AI Studio, voice Sulafat).
- Animasi, efek suara, dan perakitan dibuat dengan kode di repo ini.

## Kalau kamu sedang tidak baik-baik saja

Kamu nggak harus menanggungnya sendirian. Hubungi layanan **Healing119** di **119 ext 8** (Indonesia), atau orang yang kamu percaya.
