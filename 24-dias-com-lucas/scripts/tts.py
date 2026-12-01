"""Gera a narração com edge-tts, um MP3 por bloco, com o tempo de cada palavra.

Uso (chamado pelo render.mjs):
    python3 scripts/tts.py entrada.json pasta_saida

entrada.json: {"voz": "pt-BR-AntonioNeural", "velocidade": "+0%", "textos": ["...", "..."]}
Saída: pasta_saida/bloco-N.mp3 e pasta_saida/tts.json com as palavras (segundos).
"""
import asyncio
import json
import os
import ssl
import sys

import aiohttp
import edge_tts


def conector():
    # Usa o certificado configurado no ambiente (proxy corporativo, etc.), se houver.
    cafile = os.environ.get("SSL_CERT_FILE") or os.environ.get("REQUESTS_CA_BUNDLE")
    if cafile and os.path.exists(cafile):
        return aiohttp.TCPConnector(ssl=ssl.create_default_context(cafile=cafile))
    return None


async def sintetizar(texto, voz, velocidade, destino):
    kwargs = {"rate": velocidade, "boundary": "WordBoundary"}
    con = conector()
    if con is not None:
        kwargs["connector"] = con
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    if proxy:
        kwargs["proxy"] = proxy
    com = edge_tts.Communicate(texto, voz, **kwargs)
    palavras = []
    with open(destino, "wb") as f:
        async for parte in com.stream():
            if parte["type"] == "audio":
                f.write(parte["data"])
            elif parte["type"] == "WordBoundary":
                ini = parte["offset"] / 1e7
                palavras.append(
                    {"texto": parte["text"], "inicio": ini, "fim": ini + parte["duration"] / 1e7}
                )
    return palavras


async def main():
    entrada, saida = sys.argv[1], sys.argv[2]
    with open(entrada, encoding="utf-8") as f:
        cfg = json.load(f)
    os.makedirs(saida, exist_ok=True)
    resultado = []
    for i, texto in enumerate(cfg["textos"]):
        arq = os.path.join(saida, f"bloco-{i}.mp3")
        palavras = await sintetizar(texto, cfg["voz"], cfg["velocidade"], arq)
        resultado.append({"arquivo": f"bloco-{i}.mp3", "palavras": palavras})
        print(f"  bloco {i + 1}/{len(cfg['textos'])}: {len(palavras)} palavras", flush=True)
    with open(os.path.join(saida, "tts.json"), "w", encoding="utf-8") as f:
        json.dump(resultado, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    asyncio.run(main())
