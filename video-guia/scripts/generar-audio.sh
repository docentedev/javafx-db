#!/usr/bin/env bash
# Genera la narración mp3 por escena y un archivo TS con las duraciones.
# Requiere: say (macOS) + ffmpeg
set -euo pipefail

cd "$(dirname "$0")/.."

VOICE="Paulina"      # voz española del macOS
RATE=168             # ppm: más lento que el default suena más humano

mkdir -p public/audio narracion

# Separar el guion por escenas
python3 - <<'PY'
import re, pathlib
texto = pathlib.Path('narracion/guion.md').read_text(encoding='utf-8')
partes = re.split(r'^##\s+\d+\s+[^\n]*\n', texto, flags=re.M)[1:]
for i, parte in enumerate(partes, 1):
    pathlib.Path(f'narracion/{i:02d}.txt').write_text(parte.strip() + '\n', encoding='utf-8')
print(f'{len(partes)} escenas encontradas')
PY

DURATIONS=()

for f in narracion/[0-9][0-9].txt; do
  n="$(basename "$f" .txt)"

  echo "→ $n"

  say -v "$VOICE" -r "$RATE" -f "$f" -o "narracion/$n.aiff"

  # Procesamiento suave: quita grave/off, comprime, añade una reflexión mínima
  # y normaliza para que no haya que subir el volumen en el reproductor.
  ffmpeg -y -v error -i "narracion/$n.aiff" \
    -af "highpass=f=90,lowpass=f=9000,acompressor=threshold=-20dB:ratio=3:attack=20:release=160,aecho=0.89:0.06:35:0.08,loudnorm=I=-17:TP=-1.5:LRA=11" \
    -c:a libmp3lame -q:a 2 "public/audio/$n.mp3"

  d="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "public/audio/$n.mp3")"
  DURATIONS+=("$d")
  echo "   $d s"
done

{
  echo '// Generado por scripts/generar-audio.sh — no editar a mano'
  echo 'export const AUDIO_DURATIONS: number[] = ['
  for d in "${DURATIONS[@]}"; do echo "  $d,"; done
  echo '];'
} > src/audio-durations.ts

echo "Listo. Duraciones en src/audio-durations.ts"
