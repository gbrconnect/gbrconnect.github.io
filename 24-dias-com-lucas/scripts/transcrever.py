"""Transcreve um áudio gravado com Whisper (faster-whisper) e devolve o tempo de cada palavra.

Uso (chamado pelo render.mjs):
    python3 scripts/transcrever.py audios/dia-01.m4a saida.json [modelo]

Modelo padrão: "small" (bom equilíbrio para português). Pode usar "medium" para mais precisão.
Instalação: pip install faster-whisper
"""
import json
import sys

from faster_whisper import WhisperModel


def main():
    audio, saida = sys.argv[1], sys.argv[2]
    modelo = sys.argv[3] if len(sys.argv) > 3 else "small"
    model = WhisperModel(modelo, device="auto", compute_type="int8")
    segmentos, _ = model.transcribe(audio, language="pt", word_timestamps=True, vad_filter=True)
    palavras = []
    for seg in segmentos:
        for p in seg.words or []:
            texto = p.word.strip()
            if texto:
                palavras.append({"texto": texto, "inicio": p.start, "fim": p.end})
    with open(saida, "w", encoding="utf-8") as f:
        json.dump(palavras, f, ensure_ascii=False, indent=1)
    print(f"  {len(palavras)} palavras transcritas")


if __name__ == "__main__":
    main()
