<div align="center">

<img width="160" src="src/renderer/src/sgss-icon.png" alt="SGSS Video Editor" />

# SGSS Video Editor

### Fast, lossless video and audio editing powered by FFmpeg.

<a href="https://github.com/Walusimbi-Leon/SGSS-Video-Editor/releases/latest">
  <img alt="Latest Release" src="https://img.shields.io/github/v/release/Walusimbi-Leon/SGSS-Video-Editor?label=Release&color=brightgreen&style=for-the-badge">
</a>
<a href="LICENSE">
  <img alt="License: GPL v2" src="https://img.shields.io/badge/License-GPLv2-blue.svg?style=for-the-badge">
</a>
<a href="https://discord.gg/sRdgEJmDwp">
  <img alt="Discord" src="https://img.shields.io/badge/Discord-Join%20Community-5865F2?logo=discord&logoColor=white&style=for-the-badge">
</a>

</div>

## Features

- **Lossless Cutting & Trimming:** Cut and trim almost all common video and audio formats with zero re-encoding quality loss
- **Lossless Merging / Concatenation:** Join multiple clips with matching codecs quickly
- **Stream & Track Editing:** Add, remove, or reorder video, audio, subtitle, and attachment streams
- **Smart Export & Templates:** Batch export segments, custom filename templates, and chapter/EDL import & export
- **Snapshots & Frame Extraction:** Capture high-resolution JPEG/PNG frames directly from video playback
- **Built-in FFmpeg & FFprobe:** Bundled directly in the Windows installer

## Building & Releases

Releases are built automatically for Windows x64 via GitHub Actions:

**Actions → Build SGSS Video Editor EXE and Publish Release → Run workflow**

The workflow downloads FFmpeg/FFprobe, generates the multi-size `.ico` icon set from `src/renderer/src/sgss-icon.png`, compiles the Electron application, packages the NSIS `.exe` installer with a unique app/installer ID (`org.sgss.videoeditor`), and publishes it to [GitHub Releases](https://github.com/Walusimbi-Leon/SGSS-Video-Editor/releases).

## Support & Connect

- **Donate to SGSS:** https://donate-to-sgss.pages.dev/
- **Amazon Author Page:** https://www.amazon.com/author/walusimbileon
- **GitHub:** https://www.github.com/Walusimbi-Leon
- **LinkedIn:** https://www.linkedin.com/in/walusimbileon
- **SGSS on LinkedIn:** https://www.linkedin.com/company/sgss-org
- **Join the community on Discord:** https://discord.gg/sRdgEJmDwp
- **Email:** walusimbileon2@gmail.com

## License

SGSS Video Editor is licensed under the [GNU General Public License v2.0 (GPL-2.0)](LICENSE).
