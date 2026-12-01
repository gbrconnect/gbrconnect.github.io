import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES, LEGENDA, SEGURO, TERCO_MEDIO} from '../tema';
import {Bloco, Palavra} from '../tipos';
import {clamp, indiceFalado, limpar, palavrasExibicao} from '../util';

type Grupo = {palavras: Palavra[]; inicio: number; fim: number};

const agrupar = (palavras: Palavra[], fimBloco: number): Grupo[] => {
  const grupos: Palavra[][] = [];
  let atual: Palavra[] = [];
  palavras.forEach((p, i) => {
    atual.push(p);
    const prox = palavras[i + 1];
    const pausa = prox ? prox.inicio - p.fim > 0.2 : true;
    const pontuacao = /[.,;:!?]$/.test(p.texto);
    if (atual.length >= LEGENDA.maxPalavras || (atual.length >= LEGENDA.minPalavras && (pausa || pontuacao)) || !prox) {
      grupos.push(atual);
      atual = [];
    }
  });
  // evita uma palavra sozinha no fim de uma frase
  for (let i = grupos.length - 1; i > 0; i--) {
    if (grupos[i].length === 1 && grupos[i - 1].length < LEGENDA.maxPalavras + 1) {
      grupos[i - 1] = [...grupos[i - 1], ...grupos[i]];
      grupos.splice(i, 1);
    }
  }
  return grupos.map((g, i) => ({
    palavras: g,
    inicio: g[0].inicio - 0.06,
    fim: grupos[i + 1] ? grupos[i + 1][0].inicio - 0.06 : Math.min(g.at(-1)!.fim + 0.5, fimBloco),
  }));
};

export const Legenda: React.FC<{bloco: Bloco; t: number; fimJanela: number}> = ({bloco, t, fimJanela}) => {
  const palavras = useMemo(() => palavrasExibicao(bloco), [bloco]);
  const grupos = useMemo(() => agrupar(palavras, fimJanela - 0.05), [palavras, fimJanela]);
  const g = grupos.find((x) => t >= x.inicio && t < x.fim);
  if (!g) return null;
  const falado = indiceFalado(g.palavras, t);
  const entrada = clamp((t - g.inicio) / 0.16);
  const escala = 0.86 + 0.14 * (1 - Math.pow(1 - entrada, 3));

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: TERCO_MEDIO.topo,
          height: TERCO_MEDIO.altura,
          left: SEGURO.esquerda - 30,
          right: SEGURO.direita - 30,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            columnGap: 0,
            rowGap: 6,
            opacity: entrada,
            transform: `scale(${escala})`,
            fontFamily: FONTES.legenda,
            fontWeight: 800,
            fontSize: LEGENDA.tamanho,
            lineHeight: 1.12,
            textAlign: 'center',
          }}
        >
          {g.palavras.map((p, i) => {
            const ativa = i === falado;
            return (
              <span
                key={i}
                style={{
                  color: ativa ? CORES.douradoClaro : CORES.texto,
                  padding: '0 13px',
                  transform: `translateY(${ativa ? -4 : 0}px)`,
                  display: 'inline-block',
                  textShadow: ativa
                    ? '0 6px 0 rgba(18,8,31,0.55), 0 0 28px rgba(232,201,90,0.55)'
                    : '0 6px 0 rgba(18,8,31,0.55), 0 0 24px rgba(0,0,0,0.45)',
                }}
              >
                {limpar(p.texto)}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
