#!/usr/bin/env node
// Gera o vídeo de um dia:  npm run render -- --dia 1
// Opções:  --so-preparar  (gera narração/tempos sem renderizar)
//          --refazer-voz  (ignora o cache e gera a narração de novo)
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const VINHETA = 1.0; // s
const PAUSA_ENTRE_BLOCOS = 0.35; // s
const VERSICULO_MIN = 5.0; // s
const TELA_FINAL = 3.0; // s
const PYTHON = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

// ---------- argumentos ----------
const args = process.argv.slice(2);
const pegar = (nome) => {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
};
const dia = parseInt(pegar('--dia') ?? args.find((a) => /^\d+$/.test(a)) ?? '', 10);
if (!dia || dia < 1 || dia > 24) {
  console.error('Uso: npm run render -- --dia <1-24>');
  process.exit(1);
}
const soPreparar = args.includes('--so-preparar');
const refazerVoz = args.includes('--refazer-voz');
const dd = String(dia).padStart(2, '0');

// ---------- roteiro ----------
const arqRoteiro = path.join(RAIZ, 'roteiros', `dia-${dd}.json`);
const roteiro = JSON.parse(fs.readFileSync(arqRoteiro, 'utf8'));
const blocos = roteiro.blocos;
const pastaGerado = path.join(RAIZ, 'public', 'gerado', `dia-${dd}`);
fs.mkdirSync(pastaGerado, {recursive: true});
const rel = (arq) => path.posix.join('gerado', `dia-${dd}`, arq);

const duracaoAudio = (arq) =>
  parseFloat(
    execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arq])
      .toString()
      .trim(),
  );

const normalizar = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

let audios = [];
let blocosTempo = [];

if (roteiro.audio) {
  // ---------- modo áudio gravado + Whisper ----------
  const origem = path.resolve(RAIZ, roteiro.audio);
  if (!fs.existsSync(origem)) throw new Error(`Áudio não encontrado: ${origem}`);
  const destino = path.join(pastaGerado, 'narracao' + path.extname(origem));
  fs.copyFileSync(origem, destino);
  const cache = path.join(pastaGerado, 'whisper.json');
  const assinatura = `${fs.statSync(origem).size}-${fs.statSync(origem).mtimeMs}`;
  const assinaturaArq = cache + '.assinatura';
  if (refazerVoz || !fs.existsSync(cache) || fs.readFileSync(assinaturaArq, 'utf8') !== assinatura) {
    console.log('Transcrevendo o áudio com Whisper...');
    execFileSync(PYTHON, [path.join(RAIZ, 'scripts', 'transcrever.py'), origem, cache, roteiro.modelo_whisper ?? 'small'], {
      stdio: 'inherit',
    });
    fs.writeFileSync(assinaturaArq, assinatura);
  }
  const palavras = JSON.parse(fs.readFileSync(cache, 'utf8')).map((p) => ({
    ...p,
    inicio: p.inicio + VINHETA,
    fim: p.fim + VINHETA,
  }));
  audios = [{src: rel(path.basename(destino)), inicio: VINHETA}];

  // Divide as palavras transcritas entre os blocos do roteiro:
  // procura, perto da posição esperada, o ponto onde começam as primeiras palavras de cada bloco.
  const tokensBloco = blocos.map((b) => b.texto.split(/\s+/).map(normalizar).filter(Boolean));
  const totalRoteiro = tokensBloco.reduce((s, t) => s + t.length, 0);
  const norm = palavras.map((p) => normalizar(p.texto));
  const cortes = [0];
  let acumulado = 0;
  for (let b = 1; b < blocos.length; b++) {
    acumulado += tokensBloco[b - 1].length;
    const esperado = Math.round((acumulado / totalRoteiro) * palavras.length);
    const inicioBloco = tokensBloco[b].slice(0, 4);
    let melhor = esperado;
    let melhorNota = -1;
    for (let i = Math.max(cortes[b - 1] + 1, esperado - 20); i <= Math.min(palavras.length - 1, esperado + 20); i++) {
      let nota = 0;
      inicioBloco.forEach((t, k) => {
        if (norm[i + k] === t) nota += 1;
      });
      nota -= Math.abs(i - esperado) * 0.01;
      if (nota > melhorNota) {
        melhorNota = nota;
        melhor = i;
      }
    }
    cortes.push(Math.min(Math.max(melhor, cortes[b - 1] + 1), palavras.length - 1));
  }
  cortes.push(palavras.length);
  blocosTempo = blocos.map((b, i) => {
    const ps = palavras.slice(cortes[i], cortes[i + 1]);
    return {inicio: ps[0]?.inicio ?? VINHETA, fim: ps.at(-1)?.fim ?? VINHETA, palavras: ps};
  });
  const fimAudio = VINHETA + duracaoAudio(destino);
  blocosTempo.at(-1).fim = Math.max(blocosTempo.at(-1).fim, fimAudio - 0.2);
} else {
  // ---------- modo voz sintética (edge-tts) ----------
  const voz = roteiro.voz ?? 'pt-BR-AntonioNeural';
  const velocidade = roteiro.velocidade ?? '+0%';
  const textos = blocos.map((b) => b.texto);
  const assinatura = JSON.stringify({voz, velocidade, textos});
  const cache = path.join(pastaGerado, 'tts.json');
  const assinaturaArq = cache + '.assinatura';
  const valido = fs.existsSync(cache) && fs.existsSync(assinaturaArq) && fs.readFileSync(assinaturaArq, 'utf8') === assinatura;
  if (refazerVoz || !valido) {
    console.log(`Gerando narração (${voz}, ${velocidade})...`);
    const entrada = path.join(pastaGerado, 'tts-entrada.json');
    fs.writeFileSync(entrada, JSON.stringify({voz, velocidade, textos}));
    execFileSync(PYTHON, [path.join(RAIZ, 'scripts', 'tts.py'), entrada, pastaGerado], {stdio: 'inherit'});
    fs.writeFileSync(assinaturaArq, assinatura);
  } else {
    console.log('Narração já gerada (cache). Use --refazer-voz para gerar de novo.');
  }
  const tts = JSON.parse(fs.readFileSync(cache, 'utf8'));
  let cursor = VINHETA - 0.1;
  blocosTempo = tts.map((t, i) => {
    const dur = duracaoAudio(path.join(pastaGerado, t.arquivo));
    const inicio = cursor;
    audios.push({src: rel(t.arquivo), inicio});
    const palavras = t.palavras.map((p) => ({texto: p.texto, inicio: p.inicio + inicio, fim: p.fim + inicio}));
    let fim = inicio + dur;
    // o versículo fica pelo menos VERSICULO_MIN segundos na tela
    if (blocos[i].tipo === 'versiculo') fim = Math.max(fim + 0.6, inicio + VERSICULO_MIN);
    cursor = fim + PAUSA_ENTRE_BLOCOS;
    return {inicio, fim, palavras};
  });
}

const telaFinalInicio = blocosTempo.at(-1).fim + 0.4;
const duracao = telaFinalInicio + TELA_FINAL;
const totalFrames = Math.ceil(duracao * FPS);

// ---------- trilha opcional ----------
let trilha = null;
const arqTrilha = path.join(RAIZ, 'assets', 'trilha.mp3');
if (fs.existsSync(arqTrilha)) {
  fs.copyFileSync(arqTrilha, path.join(RAIZ, 'public', 'gerado', 'trilha.mp3'));
  trilha = 'gerado/trilha.mp3';
} else {
  console.log('Sem assets/trilha.mp3: o vídeo sai só com a narração.');
}

const props = {
  dia,
  capitulo: roteiro.capitulo,
  titulo: roteiro.titulo,
  vinheta: VINHETA,
  telaFinalInicio,
  totalFrames,
  audios,
  trilha,
  blocos: blocos.map((b, i) => ({...b, ...blocosTempo[i]})),
};
fs.writeFileSync(path.join(pastaGerado, 'props.json'), JSON.stringify(props, null, 1));

console.log(`Duração: ${duracao.toFixed(1)} s (${totalFrames} frames)`);
if (duracao < 60 || duracao > 90) {
  console.warn(`⚠️  A duração ficou fora de 60–90 s. Ajuste o texto ou a "velocidade" no roteiro (ex.: "+12%").`);
}

// ---------- texto do post ----------
fs.mkdirSync(path.join(RAIZ, 'saida'), {recursive: true});
if (roteiro.post) {
  fs.writeFileSync(
    path.join(RAIZ, 'saida', `dia-${dd}-post.txt`),
    `${roteiro.post.legenda}\n\n${(roteiro.post.hashtags ?? []).join(' ')}\n`,
  );
}

if (soPreparar) {
  console.log(`Pronto. Props em ${path.relative(RAIZ, pastaGerado)}/props.json (abra com: npm run studio)`);
  process.exit(0);
}

// ---------- render ----------
const {bundle} = await import('@remotion/bundler');
const {renderMedia, selectComposition} = await import('@remotion/renderer');

const navegador =
  process.env.REMOTION_BROWSER ||
  ['/opt/pw-browsers/chromium_headless_shell'].find((p) => fs.existsSync(p)) ||
  undefined;

console.log('Empacotando...');
const serveUrl = await bundle({entryPoint: path.join(RAIZ, 'src', 'index.ts'), publicDir: path.join(RAIZ, 'public')});
const composition = await selectComposition({
  serveUrl,
  id: 'DiaLucas',
  inputProps: props,
  browserExecutable: navegador,
});
const saida = path.join(RAIZ, 'saida', `dia-${dd}.mp4`);
let ultimo = -1;
await renderMedia({
  composition,
  serveUrl,
  codec: 'h264',
  audioCodec: 'aac',
  crf: 18,
  pixelFormat: 'yuv420p',
  outputLocation: saida,
  inputProps: props,
  browserExecutable: navegador,
  onProgress: ({progress}) => {
    const p = Math.floor(progress * 20);
    if (p !== ultimo) {
      ultimo = p;
      process.stdout.write(`\rRenderizando ${Math.round(progress * 100)}%   `);
    }
  },
});
console.log(`\n✅ ${path.relative(RAIZ, saida)}`);
