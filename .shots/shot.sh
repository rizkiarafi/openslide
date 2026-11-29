#!/bin/sh
# usage: shot.sh <name> <query>
E="/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
"$E" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --virtual-time-budget=10000 \
  --screenshot="F:\\Dokumenku\\College\\Tool Tests\\openslide-test\\.shots\\$1.png" \
  "http://localhost:3000/s/risc-vs-cisc/preview?$2" >/dev/null 2>&1
