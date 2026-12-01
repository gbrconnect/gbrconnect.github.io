import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES, SEGURO} from '../tema';
import {suave} from '../util';

export const Pergunta: React.FC<{texto: string; t: number; inicio: number; fim: number}> = ({texto, t, inicio, fim}) => {
  const op = Math.min(suave(t, inicio - 0.1, 0.5), 1 - suave(t, fim - 0.3, 0.3));
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: SEGURO.esquerda,
          right: SEGURO.direita,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${(1 - op) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTES.legenda,
            fontWeight: 800,
            fontSize: 26,
            letterSpacing: 6,
            color: CORES.dourado,
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          Para refletir
        </div>
        <div
          style={{
            fontFamily: FONTES.serifada,
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: 60,
            lineHeight: 1.2,
            color: CORES.creme,
            textAlign: 'center',
            padding: '22px 34px',
            borderTop: `2px solid rgba(201,162,39,0.7)`,
            borderBottom: `2px solid rgba(201,162,39,0.7)`,
            textShadow: '0 3px 16px rgba(0,0,0,0.5)',
          }}
        >
          {texto}
        </div>
      </div>
    </AbsoluteFill>
  );
};
