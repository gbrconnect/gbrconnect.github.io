# 24 dias com Lucas

Gerador dos vídeos verticais (1080x1920, 30 fps, MP4) da série de Advento: um capítulo do Evangelho de Lucas por dia.

## Instalação (uma vez)

```bash
npm install
pip install edge-tts            # voz sintética
pip install faster-whisper      # só se for usar seu áudio gravado
```

Precisa também de **Node 18+**, **Python 3** e **ffmpeg/ffprobe** no PATH.

## Renderizar um dia

1. Edite `roteiros/dia-XX.json`.
2. Rode:

```bash
npm run render -- --dia 1
```

Sai `saida/dia-01.mp4` e `saida/dia-01-post.txt` (legenda + hashtags prontas para colar).

- O comando mostra a duração. Se passar de 90 s, encurte o texto ou aumente `"velocidade"` no roteiro (ex.: `"+12%"`).
- A narração fica em cache. Para gerar de novo sem mudar o texto: `npm run render -- --dia 1 --refazer-voz`.
- Pré-visualizar e ajustar ao vivo: `npm run preparar -- --dia 1` e depois `npx remotion studio src/index.ts --props=public/gerado/dia-01/props.json`.

## Usar o seu áudio gravado

1. Grave o roteiro no celular, lendo os blocos na ordem, e salve em `audios/dia-01.m4a`.
2. No roteiro troque:

```json
"tts": false,
"audio": "audios/dia-01.m4a",
```

3. Rode `npm run render -- --dia 1`. O Whisper (português) transcreve o áudio, marca o tempo de cada palavra e divide as palavras entre os blocos, comparando com o texto do roteiro. Por isso, leia o roteiro como está escrito. Opcional: `"modelo_whisper": "medium"` para mais precisão (mais lento).

## Trilha

Coloque uma música instrumental em `assets/trilha.mp3`. Ela entra em loop, a -20 dB sob a voz, com fade no início e no fim. Sem o arquivo, o vídeo sai só com a narração.

## Onde ajustar o visual

| O quê | Onde |
|---|---|
| Cores, fontes, área segura, tamanho da legenda | `src/tema.ts` |
| Pesos das fontes carregadas | `src/fontes.ts` (pacotes `@fontsource/*`) |
| Volume da trilha | `VOLUME_TRILHA` em `src/Video.tsx` |
| Duração da vinheta, pausa entre blocos, tempo mínimo do versículo, tela final | constantes no topo de `scripts/render.mjs` |
| Fundo e partículas, selo e barra, legenda, cartão do versículo, telas | `src/componentes/` |

## Campos do roteiro

- `tema` (opcional, em cada bloco): palavra-tema que aparece bem discreta ao fundo.
- `voz` / `velocidade`: voz do edge-tts (padrão `pt-BR-AntonioNeural`) e ritmo (`"+8%"`, `"-5%"`...).
- `versiculo`: `referencia` e `traducao` aparecem no cartão. Mantenha uma frase curta, citação literal.
- `fechamento`: `pergunta_tela` aparece no alto da tela; `amanha` vai para a tela final. No dia 24, use algo como `"amanha": "Feliz Natal!"` (aí o rótulo "Amanhã" some).
