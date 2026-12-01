import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES, SEGURO, TERCO_MEDIO} from '../tema';
import {Bloco} from '../tipos';
import {clamp, indiceFalado, palavrasExibicao, suave} from '../util';

// Gancho: frase inteira em letras grandes, cada palavra acende quando é falada.
export const Gancho: React.FC<{bloco: Bloco; t: number; fimJanela: number}> = ({bloco, t, fimJanela}) => {
  const palavras = useMemo(() => palavrasExibicao(bloco), [bloco]);
  const falado = indiceFalado(palavras, t);
  const op = Math.min(suave(t, bloco.inicio - 0.25, 0.35), 1 - suave(t, fimJanela - 0.3, 0.3));
  const tamanho = palavras.length > 18 ? 74 : 84;

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
      <div
        style={{
          position: 'absolute',
          top: TERCO_MEDIO.topo - 140,
          height: TERCO_MEDIO.altura + 280,
          left: SEGURO.esquerda - 20,
          right: SEGURO.direita - 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONTES.serifada,
            fontWeight: 700,
            fontSize: tamanho,
            lineHeight: 1.22,
            textAlign: 'center',
            textShadow: '0 4px 24px rgba(0,0,0,0.5)',
          }}
        >
          {palavras.map((p, i) => {
            const aparece = clamp((t - p.inicio + 0.12) / 0.18);
            const ativa = i === falado;
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  marginRight: '0.26em',
                  color: ativa ? CORES.douradoClaro : CORES.creme,
                  opacity: 0.18 + 0.82 * aparece,
                  transform: `translateY(${(1 - aparece) * 10}px)`,
                }}
              >
                {p.texto}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
