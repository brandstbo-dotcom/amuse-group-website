# Amuse Group Intro Reel — CapCut Editing Guide

This folder contains everything needed to further edit Amuse Group's ~45-second homepage intro video in **CapCut Desktop** (without touching or altering your existing drafts).

## Contents

| Path | Description |
| --- | --- |
| `media/clip_01.mp4` … `clip_06.mp4` | Individual 16:9 cinematic video clips generated via Google Flow |
| `media/voiceover-kore.*` | English Indian-commercial-style voiceover generated in Google AI Studio (Gemini 2.5 Pro TTS, voice `Kore`) |
| `media/ambient-luxury-bed.mp3` | 100% royalty-free custom ambient luxury pad & soft felt-piano underscore (separate track — mute or replace anytime) |
| `media/amuse-endcard-overlay.png` | Transparent 1920×1080 closing brand logo + tagline overlay |
| `amuse-intro.srt` | Editable subtitle file synchronized to the script (import via **Text → Auto captions / Local captions → Import SRT** in CapCut) |
| `amuse-intro.fcpxml` | Universal timeline interchange file (import via **File → Import** in CapCut Desktop, DaVinci Resolve, or Premiere Pro) |
| `capcut-project/Amuse_Group_Intro_Reel/` | Portable CapCut Desktop draft backup |
| `script-and-shotlist.md` | Full voiceover script, style instructions, timecodes, and Google Flow prompts |
| `../public/video/amuse-intro.mp4` | Final web-compressed, `+faststart` H.264 MP4 embedded at the top of the homepage |

## Opening in CapCut Desktop

1. **Direct Project List (Recommended):** The draft `Amuse_Group_Intro_Reel` is automatically installed in `%LOCALAPPDATA%\CapCut\User Data\Projects\com.lveditor.draft\Amuse_Group_Intro_Reel` (a backup of your prior `root_meta_info.json` was saved as `root_meta_info.json.bak_before_amuse`). Open CapCut Desktop and click **Amuse_Group_Intro_Reel** at the top of your projects list.
2. **Track Layout Inside the Project:**
   - **Track V1:** Sequential Google Flow video clips (source audio muted at `0%` so the voiceover shines)
   - **Track V2 (Overlay):** Transparent `amuse-endcard-overlay.png` logo & tagline placed on the closing 4.5 seconds
   - **Track A1:** `voiceover-kore` narration at `100%`
   - **Track A2:** `ambient-luxury-bed.mp3` underscore ducked to `28%`
3. **Add Editable Captions:** Go to **Text → Local captions → Import** and select `video-production/amuse-intro.srt`.
4. **Add Cross-Dissolves:** Drop CapCut's **Mix / Dissolve** transition (`0.6s`) between each clip on V1 if desired (the compiled homepage MP4 already includes smooth `0.65s` cross-dissolves!).
5. **Re-Exporting for the Website:** Keep the homepage ultra-fast by exporting at **720p, 30fps, Recommended/Lower bitrate (~1.0–1.2 Mbps)** — or re-compress with:
   ```powershell
   ffmpeg -i your-export.mp4 -c:v libx264 -preset slow -crf 27 -maxrate 1150k -bufsize 2300k -movflags +faststart -c:a aac -b:a 112k "public\video\amuse-intro.mp4"
   ```
