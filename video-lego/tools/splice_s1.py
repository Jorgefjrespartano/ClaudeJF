"""Gera a abertura em dois trechos (o primeiro, curto, é regerado até 'Pais' sair certo) e emenda."""
import base64, json, os, subprocess, urllib.request
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
V = ROOT / "public" / "voice"
KEY = os.environ["ELEVENLABS_API_KEY"]
TMP = Path(os.environ["TMPDIR_REROLL"])
VOICE = json.loads((ROOT / "script.json").read_text())["voice_id"]
MODEL = "/opt/tools/src/whisper.cpp/models/ggml-small.bin"

def tts(text):
    body = {"text": text, "model_id": "eleven_multilingual_v2", "language_code": "pt",
            "voice_settings": {"stability": 0.55, "similarity_boost": 0.8, "style": 0.2, "use_speaker_boost": True}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
                                 method="POST", data=json.dumps(body).encode(), headers={"xi-api-key": KEY, "Content-Type": "application/json"})
    return json.loads(urllib.request.urlopen(req, timeout=120).read())

def heard(mp3):
    w = TMP / "h.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ar", "16000", "-ac", "1", str(w)], check=True)
    return subprocess.run(["whisper-cli", "-m", MODEL, "-l", "pt", "-f", str(w), "-nt", "-t", "4"], capture_output=True, text=True).stdout.strip()

for k in range(6):
    a = tts("Pàis de adolescentes.")
    pa = TMP / "s1a.mp3"; pa.write_bytes(base64.b64decode(a["audio_base64"]))
    h = heard(pa); print("trecho 1:", h)
    if h.lower().startswith("pais"):
        break
else:
    raise SystemExit("não conferiu")
b = tts("O Instagram tem um alerta que pode avisar quando seu filho precisa de ajuda. Mas ele só funciona se você ativar.")
pb = TMP / "s1b.mp3"; pb.write_bytes(base64.b64decode(b["audio_base64"]))
print("trecho 2:", heard(pb))
# emenda: trecho 1 (até o fim da fala) + 0,25 s + trecho 2
al_a, al_b = a["alignment"], b["alignment"]
end_a = al_a["character_end_times_seconds"][-1] + 0.05
gap = 0.25
off = end_a + gap
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pa), "-i", str(pb), "-filter_complex",
                f"[0]atrim=0:{end_a:.3f},afade=t=out:st={end_a - 0.04:.3f}:d=0.04,apad=pad_dur={gap}[x];[x][1]concat=n=2:v=0:a=1[o]",
                "-map", "[o]", "-c:a", "libmp3lame", "-b:a", "128k", str(V / "s1.mp3")], check=True)
# o texto exibido usa "Pais"; troca o caractere com crase na contagem do alinhamento
chars = [("a" if c == "à" else c) for c in al_a["characters"]][:]
chars = chars[:len(al_a["character_end_times_seconds"])]
# termina o trecho 1 com ":" como no texto original
merged = {
    "characters": chars[:-1] + [":"] + [" "] + al_b["characters"],
    "character_start_times_seconds": al_a["character_start_times_seconds"] + [end_a] + [s + off for s in al_b["character_start_times_seconds"]],
    "character_end_times_seconds": al_a["character_end_times_seconds"] + [off] + [e + off for e in al_b["character_end_times_seconds"]],
}
(V / "s1.json").write_text(json.dumps(merged))
print("s1 emendado")
