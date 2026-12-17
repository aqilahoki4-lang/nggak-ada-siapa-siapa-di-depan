# Storyboard — Anak Bu Rina

9:16 · 1080×1920 · 30 fps · master audio: `Audio Final.wav` (165.49 s, voice + music)

**Audio:** `Audio Final.wav` is used exactly as it is. No sound-effect
layer (`kejadian.js`/`suara.py` are not run); the silences in the master
are not filled.

## How the times were set

The scene boundaries come from `Transkrip.json` (faster-whisper,
per-word timestamps from `Audio Final.wav`). Each boundary sits in the
middle of the pause before the scene's first word, never in the middle
of a word.

Important differences from the script's timestamps (the script is 2:56,
the audio is 2:45):
- The "3 s silence" before *Nggak ada siapa-siapa* is only **1.26 s** in
  the audio (82.68–83.94). Visually I hold it completely still, with nothing added.
- *Sampai suatu malam* (the only hard cut) is at **73.54**, 0.3 s before
  the word (73.84), not 01:22.
- The figure starts dissolving at **83.84** and is fully gone at **89.81**,
  before the psychology section starts. That's earlier than "≈100 s",
  because *Nggak pernah ada* is spoken at 86.10.
- The *usahanya* card: the line ends at 72.28 and the card stays up
  through the pause until 73.54, which is more than the extra 0.5 s.
- Scene 20 has no pause before it (*Nama-nama itu* starts at 131.18,
  right as the previous line ends); the dissolve overlaps slightly.
- The last word ends at **165.40**; the audio ends at 165.49. There's no
  room for the 2 s hold after the text clears (still open).

## Fixed rules (apply to every scene)

- **The figure ahead:** taller by about 8% of the character's current height
  and brighter. Always seen from behind, faceless, never turns around.
  **The distance between their centres is a single constant `JARAK`**,
  in pixels on screen. When the character grows, the figure grows with it.
  When both run, the camera follows them so `JARAK` stays the same.
- **The dark object:** number 1 in scene 04, then one more in each of
  05, 06, 07, 10 and 11, **6 in total**. Motion: up to the throat, held
  0.3 s, swallowed, down, settles in the stomach. The stomach glow gets
  darker with each one. Every swallow has the same pattern and timing.
- **Other people (CLAUDE.md):** drawn in full as in the reference repo:
  real bodies, coloured clothes, hair, hijab, hats, umbrellas, and faces
  with expressions. **Nobody is cruel:** expressions are ordinary, tired,
  distracted or kind, never angry, mocking or cold. The comparison lines
  are said in passing (head half turned, busy hands), not as an attack.
  (The figure ahead is the exception: always faceless, always from behind.)
- **Busy animation (CLAUDE.md):** each scene has at least 3 layers of
  motion (living background, particles, camera/parallax) plus a special
  effect on its key line. Scene 14 included: its motion stays slow and
  soft, but it isn't still.
- **Transitions (CLAUDE.md):** a big book page turns, then the chapter
  title appears, at the start of each chapter: **03** *Kalimat itu duluan*,
  **09** *Yang nggak kelihatan*, **13** *Berhenti lari*, **15** *Yang akhirnya
  dengar* (headings from the visual brief). Everything else dissolves.
  The page turn at 13 replaces the brief's single hard cut. There are no
  pauses between chapters in the audio, so the title appears over the
  first words of the chapter.
- **Palette:** blue-purple night throughout. The first warmth comes in 15 (a single warm lamp).
  Dawn starts in 20. Nothing swells. The ending gets quieter, not bigger.
- **Text:** narration cards in Indonesian, exactly as in the script, inside
  the safe zone (see the end of this file).

## Scenes

| # | Time | Title | Narration |
|---|---|---|---|
| 01 | 0.00–5.92 | Lari yang tak pernah sampai | Pernah ngerasa nggak… / kamu udah lari sekencang itu, tapi nggak pernah sampai? |
| 02 | 5.92–11.66 | Lawan tanpa wajah | Dari kecil, kamu dikasih lawan lari / yang nggak pernah kamu lihat wajahnya. |
| 03 | 11.66–15.90 | Umur sembilan | Umur sembilan, kamu bawa pulang nilai yang kamu kira bagus, |
| 04 | 15.90–19.05 | Nama anak tetangga | tapi yang kedengeran malah nama anak tetangga. |
| 05 | 19.05–26.28 | Umur tiga belas | Umur tiga belas, kamu berhenti cerita di meja makan, / karena yang ditanya duluan selalu kabar sepupumu. |
| 06 | 26.28–33.40 | Umur tujuh belas | Umur tujuh belas, kamu daftar tiga kali, / tapi yang diceritain ke tamu tetap anaknya teman ayahmu. |
| 07 | 33.40–42.14 | Dan sekarang | Dan sekarang, waktu kamu lagi ngebangun sesuatu pelan-pelan, / yang disebut tetap teman seangkatanmu yang udah "jadi". |
| 08 | 42.14–49.88 | Namanya ganti-ganti | Namanya ganti-ganti terus. / Tapi orangnya sama: selalu yang lebih. / Dan selalu di depan kamu. |
| 09 | 49.88–55.84 | Jalan pulang | Nggak ada yang lihat kamu baca nilaimu sendiri dulu di jalan pulang, / nebak-nebak itu udah cukup apa belum. |
| 10 | 55.84–61.79 | Kalimat di kepala | Nggak ada yang lihat kamu nyusun kalimat di kepala, / biar kabarmu kedengeran lebih bagus dari aslinya. |
| 11 | 61.79–69.06 | Lega, bukan senang | Nggak ada yang tahu, waktu akhirnya kamu berhasil, / yang kamu rasain bukan seneng — cuma lega karena nggak kalah lagi. |
| 12 | 69.06–73.54 | Cuma usahanya ★ | Yang nggak pernah kelihatan, cuma usahanya. |
| 13 | 73.54–83.84 | Sampai suatu malam | Sampai suatu malam, kamu capek banget, dan kamu berhenti sebentar. / Kamu nengok ke depan, nyari orang yang dari tadi kamu kejar. |
| 14 | 83.84–89.81 | Nggak pernah ada ★ | Nggak ada siapa-siapa. / Nggak pernah ada. / Yang dari tadi lari, cuma kamu sendiri. |
| 15 | 89.81–99.94 | Harga diri bersyarat | Dalam psikologi, ada yang namanya harga diri bersyarat: / waktu rasa cukupmu digantung sama syarat — / harus lebih dulu, baru boleh ngerasa berharga. |
| 16 | 99.94–106.55 | Titipan ★ | Dan syarat-syarat itu bukan kamu yang bikin. / Itu titipan. Dari tiap nama yang disebut di depanmu. |
| 17 | 106.55–114.30 | Daftar yang nggak habis | Kamu nggak pernah ngasih syarat sebanyak itu ke sahabatmu. / Jadi kenapa buat dirimu sendiri, daftarnya nggak pernah habis? |
| 18 | 114.30–122.51 | Anak yang pulang | Malam ini, coba satu hal kecil. / Tutup matamu, dan bayangin anak kecil yang pulang bawa kertas nilai itu. |
| 19 | 122.51–131.18 | Satu kalimat | Dia masih berdiri di situ, nungguin ada yang bilang satu kalimat. / Bilang ke dia: "Buat aku, kamu nggak perlu jadi siapa-siapa." |
| 20 | 131.18–147.38 | Jalan yang kosong | Nama-nama itu mungkin bakal terus disebut. / Tapi kamu… kamu nggak lagi lari ngejar bayangan. / Dan jalan di depanmu masih panjang — / cuma sekarang kosong. Nggak ada yang harus kamu susul. |
| 21 | 147.38–153.55 | Versi kamu | Versi kamu yang nggak lagi ngukur diri pakai penggaris orang lain / nungguin di situ. |
| 22 | 153.55–165.49 | Peluk pelan | Jadi pelan-pelan aja. Nggak usah buru-buru nyusul siapa-siapa. / Dan mulai malam ini, cukupin dirimu sendiri dulu. / Peluk dirimu pelan-pelan, ya. |

★ = key card (+0.5 s on screen)

## Visuals per scene

**01 — Lari yang tak pernah sampai.** A near-black frame. The line appears
at 0.0, before any image. A long night road fades in slowly. A white
figure runs from behind, small. The pink heart glows faintly.

**02 — Lawan tanpa wajah.** The same road, the camera low. Far ahead there's
only a smudge of light, not yet a figure. The character runs, and the
distance doesn't shrink.

**03 — Umur sembilan.** Page turn, title *Kalimat itu duluan*, then the
living room at night, a warm but dim lamp. The age-9 kid holds out a sheet
with both hands, shoulders raised. Mother (Bu Rina) sits on the sofa,
drawn in full: hijab, house clothes, a tired but gentle face.

**04 — Nama anak tetangga.** Mother looks at the sheet *briefly*, then her
head turns slightly toward the window: she's talking, with an ordinary,
offhand expression, a little distracted, not unkind. The kid's smile
doesn't fade, it just *stops moving*. **Dark object #1** rises and is
swallowed. In the background wall, which was empty, **the figure appears**
for the first time, from behind, at `JARAK`.

**05 — Umur tiga belas.** Dinner table, the family drawn in full, chatting
warmly about the cousin (one holds up a phone with a photo). The kid
(taller) puts down their spoon and stops talking. Same pattern as 04:
still → object #2 → the figure takes one step, distance unchanged.

**06 — Umur tujuh belas.** Three envelopes / three tries on the table.
Guests in the living room (full figures, batik, a hat), laughing politely
with the father as he tells his friend's child's story. The same pattern exactly. Object #3.

**07 — Dan sekarang.** An adult in a small room at night, building
something slowly (a laptop / small drawings). The same pattern. Object #4.
Footsteps start at the end of this scene (per the audio).

**08 — Namanya ganti-ganti.** The road. The character runs, the figure is
ahead. A quick montage of the four ages running in the same frame,
all at the same `JARAK`. The camera follows; the distance doesn't move.

**09 — Jalan pulang.** Page turn, title *Yang nggak kelihatan*. Age 9
walking home alone, reading the sheet under a street lamp. Passers-by
(full figures, umbrellas, light rain) walk past without noticing.

**10 — Kalimat di kepala.** In front of a mirror, lips moving silently, the
sentence being rearranged (blurred text fragments that never form a
readable sentence). The sentence isn't said, it's swallowed: **object #5**.

**11 — Lega, bukan senang.** The moment of success (a sheet / message
received). The face doesn't smile, the shoulders just drop. **Object #6**.
The stomach is now clearly glowing dark.

**12 — Cuma usahanya ★.** Text card over a still frame of the character
from behind, the stomach glowing dark. Slow camera push, drifting
dust and a soft pulse in the dark glow; the character stays still.

**13 — Sampai suatu malam.** Page turn, title *Berhenti lari* (replaces
the brief's hard cut). The road, late at night. The character stops, breathing heavily (shoulders rising and
falling). At "nengok ke depan" the head lifts. Footsteps stop.
82.68–83.84: **silence, the frame completely still.** The figure is still there.

**14 — Nggak pernah ada ★.** The figure **dissolves**: the outline goes
soft, the particles lose density, like mist that was never solid. Not a
fade-out, not walking away. It's gone by ~89.8. The road ahead is empty as
far as the eye can see. Still at least 3 layers of slow motion (drifting
mist, the figure's particles scattering upward, a slow camera push), but
the softest motion in the film.

**15 — Harga diri bersyarat.** Page turn, title *Yang akhirnya dengar*.
The character sits down on the road. The
**first warm tone** appears: one faint warm point of light on the horizon.

**16 — Titipan ★.** The dark objects in the stomach seen up close: each one
carries a faint, unreadable shape. They're things *carried for* someone
else, not made by the character.

**17 — Daftar yang nggak habis.** A long list of the character's
conditions unrolls, but softly, without dramatising it. It stops when the
question ends.

**18 — Anak yang pulang.** The character closes their eyes. The age-9 kid
appears **sitting BESIDE** them, not in front, still holding the same sheet.

**19 — Satu kalimat.** The adult turns, takes the sheet, holds it with
both hands like something precious (the reverse of "looked at briefly"
in 04). The sentence appears as the card *"Buat aku, kamu nggak perlu
jadi siapa-siapa."*

**20 — Jalan yang kosong.** The dark objects rise one by one, open up and
glow softly and warmly (6 in sequence, at an even pace). Dawn starts to
come in at the edge of the road.

**21 — Versi kamu.** A wide shot of the empty road, dawn a little further
along. Nobody is at the end of the road; "the version of you" is only
light on the road, not a figure.

**22 — Peluk pelan.** The character hugs themselves (arms crossed over the
heart). The heart glows warm. A slow brush wipe to white starts under
the last line, so it finishes as the last word ends (165.40). The video
ends with the audio at 165.49; there's no hold after it. No music swell
(the audio is unchanged).

## Caption-safe zone (assumed — awaiting confirmation)

| Zone | px |
|---|---|
| Top (TikTok tabs) | 0–130 |
| Bottom (username, caption, music) | 1500–1920 |
| Right (buttons) | 940–1080 |
| Narration text | x 90–940, y 1150–1450 |
| The character's heart & stomach | stay in y 600–1100 |
| Watermark (bottom right of the zone, CLAUDE.md) | x 714–926, y 1450–1490 |

## Open (taken as defaults)

- The narration is **burned in** as text cards.
- No film title on screen; only the four chapter titles in the page turns.
- The mother has no on-screen dialogue; everything is narration.
- `adegan.json` lives in `animasi/adegan.json` in the engine's format
  (an array of `{no, mulai, selesai, bab, judul, narasi}` plus extra
  fields for this film).
