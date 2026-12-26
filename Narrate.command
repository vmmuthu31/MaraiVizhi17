#!/bin/bash
# Produce a narrated copy next to the supplied silent video, using installed voices.
set -euo pipefail
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null || { echo "FFmpeg and ffprobe are required."; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
i=0
while IFS= read -r words || [[ -n "$words" ]]; do
  test -n "$words" || continue
  duration=0
  for voice in Rishi Samantha Daniel; do
    if /usr/bin/say -v "$voice" -r 158 -o "$tmp/$i-$voice.aiff" "$words"; then
      duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$tmp/$i-$voice.aiff" || echo 0)
      if awk -v d="$duration" 'BEGIN {exit !(d>1)}'; then break; fi
    fi
  done
  awk -v d="$duration" 'BEGIN {exit !(d>1)}' || { echo 'No audio from an installed Mac voice.'; exit 1; }
  tempo=$(awk -v d="$duration" 'BEGIN {print (d>6.50?d/6.50:1)}')
  ffmpeg -nostdin -loglevel error -i "$tmp/$i-$voice.aiff" -af "atempo=$tempo,adelay=160:all=1,apad,atrim=duration=7" -ar 48000 -ac 1 "$tmp/$i.wav"
  echo "file '$i.wav'" >> "$tmp/files.txt"
  i=$((i+1))
  echo "Prepared sentence $i of 13"
done < narration.txt
test "$i" -eq 13
ffmpeg -nostdin -loglevel error -i media/GryphinAI-Demo.mp4 -f concat -safe 0 -i "$tmp/files.txt" -map 0:v -map 1:a -filter:a loudnorm=I=-16:TP=-1.5:LRA=7,aresample=48000,asetpts=N/SR/TB,apad=whole_dur=91 -ar 48000 -c:a aac -b:a 160k -c:v copy -movflags +faststart -t 91 "$tmp/voiced.mp4"
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,duration "$tmp/voiced.mp4"
if test -e media/GryphinAI-Voiced.mp4; then echo "Output already exists. Move it before repeating."; exit 1; fi
mv "$tmp/voiced.mp4" media/GryphinAI-Voiced.mp4
echo "Saved $PWD/media/GryphinAI-Voiced.mp4"
