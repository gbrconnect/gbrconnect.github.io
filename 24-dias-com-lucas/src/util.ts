import {Bloco, Palavra} from './tipos';

// Usa o texto do roteiro (com pontuação) quando bate palavra por palavra com os tempos.
export const palavrasExibicao = (bloco: Bloco): Palavra[] => {
  const tokens = bloco.texto.split(/\s+/).filter(Boolean);
  if (tokens.length === bloco.palavras.length) {
    return bloco.palavras.map((p, i) => ({...p, texto: tokens[i]}));
  }
  // A voz às vezes junta tokens ("24 dias"): junta os tokens do roteiro na mesma medida.
  const saida: Palavra[] = [];
  let j = 0;
  for (const p of bloco.palavras) {
    if (j >= tokens.length) return bloco.palavras;
    let acc = tokens[j];
    while (norm(acc).length < norm(p.texto).length && j + 1 < tokens.length) acc += ' ' + tokens[++j];
    if (norm(acc) !== norm(p.texto)) return bloco.palavras;
    saida.push({...p, texto: acc});
    j++;
  }
  return j === tokens.length ? saida : bloco.palavras;
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]/g, '');

// Índice da palavra que está sendo falada no instante t (-1 antes da primeira).
export const indiceFalado = (palavras: Palavra[], t: number) => {
  let idx = -1;
  for (let i = 0; i < palavras.length; i++) {
    if (t >= palavras[i].inicio - 0.03) idx = i;
    else break;
  }
  return idx;
};

export const limpar = (s: string) => s.replace(/[.,;:]+$/g, '').replace(/^[“"«]|[”"»]$/g, '');

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const suave = (t: number, ini: number, dur: number) => {
  const x = clamp((t - ini) / dur);
  return x * x * (3 - 2 * x);
};
