# Video de la guía (Remotion)

Convierte `../GUIA.md` en un video explicativo con **narración en español**.

## Resultado

- `out/guia-db-musical.mp4` — 1920×1080, 30 fps, ~2 min 54 s, H.264 + AAC.
- La duración de cada escena se calcula automáticamente a partir del audio, así que voz y animación quedan sincronizadas.

## Audio

- Guion: `narracion/guion.md` (escrito como charla, con pausas `[[slnc 300]]`).
- Voz: **Paulina** (español, macOS `say`), ritmo 168 ppm.
- Procesado con ffmpeg: highpass/lowpass, compresor suave, reflexión mínima y normalización a -17 LUFS.
- Un mp3 por escena en `public/audio/`.

### Regenerar solo la voz

```bash
./scripts/generar-audio.sh
```

Ese script también reescribe `src/audio-durations.ts`, que es lo que usa Remotion para ajustar la duración de cada escena.

### Cambiar la voz o el ritmo

Editá `VOICE` y `RATE` en `scripts/generar-audio.sh`. Para ver las voces disponibles:

```bash
say -v '?' | grep -i español
```

## Código

- `src/Scenes.tsx` — las 10 escenas.
- `src/components.tsx` — tarjetas, bloques de código, reveals, colores.
- `src/Video.tsx` — secuencias, `<Audio>` por escena, transiciones y barra de progreso.
- `src/Root.tsx` — composición `GuiaDB`.

## Comandos

```bash
npm install

npm start          # Remotion Studio para editar en vivo
npm run render     # regenerar el MP4 con audio
```

Si querés versión vertical (9:16), cambiá `width`/`height` en `Root.tsx` a `1080×1920` y ajustá los `width` de los bloques en `Scenes.tsx`.
