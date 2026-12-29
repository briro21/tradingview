#!/bin/bash
# renders A,B,C and shrinks them to 1280x720
cd "$(dirname "$0")" && node thumbs.js && cd ../thumbnails/ep26 && for n in A B C; do ffmpeg -v error -y -i ${n}_big.png -vf scale=1280:720:flags=lanczos $n.png && rm ${n}_big.png; done
