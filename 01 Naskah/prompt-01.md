# First prompt — Claude Code
Project: "Anak Bu Rina" video for @pelukpelan

Open Claude Code in a NEW empty folder (not inside the existing project
folder), then paste everything below as the first message.

---

I'm making a 9:16 animated video for the TikTok account @pelukpelan.
Title: "Anak Bu Rina" — about a kid who was constantly compared to
other children growing up. Runtime: 2 minutes 45 seconds.

## Do not build this from scratch

My previous video already has its own animation pipeline (Node.js +
@napi-rs/canvas, rendered with FFmpeg). Reuse that engine.

First, run this:

    git clone https://github.com/fazri-hub728236/cuma-kamu-yang-membaca-semuanya ref-9x16
    git clone https://github.com/fazri-hub728236/cuma-kamu-yang-membaca-semuanya-versi-lengkap ref-16x9
    cp -r ref-9x16/animasi ./animasi
    cd animasi && npm install && cd ..
    node -e "require('@napi-rs/canvas');console.log('canvas ok')" && ffmpeg -version | head -1

ref-9x16 is the base for this project because it is already 9:16.
ref-16x9 is reference only, in case parts of the library are more
developed there.

Reuse as-is: lib.js, characters.js, alat.js, kejadian.js, suara.py,
transkrip.py, render.sh.
Write new only: adegan.json, Storyboard.md, and adegan/NN.js.

Before writing anything, read lib.js and one example scene at
ref-16x9/animasi/adegan/01.js so you know what the library already
provides (characters, glowing heart, rain, particles, page transitions,
camera helpers, and so on). Do not reimplement what already exists.

## Source material

Everything is in Documents/Peluk Pelan - Anak Bu Rina

- 02 Audio/mix-musik-pelan.wav
  Copy it to the project root as "Audio Final.wav".
  It is 165.49 seconds long. This file is the timing master. Do not
  trim it, do not re-normalise it, do not change it in any way. The
  animation follows the audio, never the other way around.
- 01 Naskah/naskah-final.md     the full script
- 03 Visual/brief-adegan.md     visual rules and a brief per section

Both files are in Indonesian. Keep all on-screen text in Indonesian
exactly as written in the script — do not translate it.

## Style continuity

Character, palette and lighting are identical to the previous video:
simple white figure, glowing pink heart in the chest, blue-purple
night, soft light, growing warmer toward the end.

Two new objects carry this film:

- THE FIGURE AHEAD — the person the character is being compared to.
  A glowing figure, slightly taller and slightly brighter, ALWAYS SEEN
  FROM BEHIND, and NEVER HAS A FACE. It appears in every comparison
  scene and never turns around.
- THE DARK OBJECT — the things left unsaid. Each time a line is
  swallowed, a small dark object rises to the character's throat, is
  swallowed back down, and settles in the stomach. It accumulates
  across the film until the stomach glows dark.

## Three rules that must not be broken

1. The distance between the character and the figure ahead NEVER
   CHANGES for the entire film, even as the character grows taller and
   keeps running. Around the 100-second mark the figure DISSOLVES
   slowly — as if it was never solid — rather than disappearing or
   walking away.
2. Nobody is ever portrayed as cruel. The comparison lines are said in
   an ordinary, almost offhand tone. The moment this film blames the
   parents, it fails.
3. No climax. The film moves from full to empty and then settles
   quietly. Nothing swells at the end.

## What to do right now, and only this

Write Storyboard.md and adegan.json:

- scene breakdown with start and end times derived from
  "Audio Final.wav"
- a title for each scene
- the slice of narration that falls in each scene
- aim for roughly 18-22 scenes across 2:45

Before you start, ask me anything that is unclear — especially the
caption-safe zone for 9:16, since it sits differently than in the
previous 16:9 video.

DO NOT write a single adegan/NN.js file until I have approved the
storyboard.
