import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES, SEGURO, VIDEO} from '../tema';
import {suave} from '../util';

const LARGURA_BARRA = VIDEO.largura - SEGURO.esquerda - SEGURO.direita;

export const Selo: React.FC<{dia: number; capitulo: string; titulo: string; t: number; inicio: number}> = ({
  dia,
  capitulo,
  titulo,
  t,
  inicio,
}) => {
  const op = suave(t, inicio - 0.15, 0.4);
  const enche = suave(t, inicio + 0.2, 1.2);
  const progresso = (dia - 1 + enche) / 24;
  const brilho = 0.6 + 0.4 * Math.sin(t * 3);

  return (
    <AbsoluteFill style={{opacity: op, pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: SEGURO.topo,
          left: SEGURO.esquerda,
          width: LARGURA_BARRA,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${(1 - op) * -20}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <span
            style={{
              fontFamily: FONTES.serifada,
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: 44,
              color: CORES.creme,
              textShadow: '0 2px 10px rgba(0,0,0,0.4)',
            }}
          >
            <span style={{color: CORES.dourado, fontStyle: 'normal'}}>✦ </span>24 dias com Lucas
          </span>
          <span
            style={{
              fontFamily: FONTES.legenda,
              fontWeight: 800,
              fontSize: 28,
              letterSpacing: 1,
              color: CORES.roxoEscuro,
              background: `linear-gradient(180deg, ${CORES.douradoClaro}, ${CORES.dourado})`,
              padding: '8px 18px',
              borderRadius: 40,
              boxShadow: '0 4px 16px rgba(201,162,39,0.35)',
            }}
          >
            Dia {dia}/24
          </span>
        </div>

        {/* barra de progresso até o Natal */}
        <div style={{position: 'relative', width: LARGURA_BARRA, height: 8, marginTop: 26}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: 'rgba(245,239,224,0.16)'}} />
          {new Array(23).fill(0).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: ((i + 1) / 24) * LARGURA_BARRA - 1,
                top: 1,
                width: 2,
                height: 6,
                background: 'rgba(18,8,31,0.45)',
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: 8,
              width: progresso * LARGURA_BARRA,
              borderRadius: 8,
              background: `linear-gradient(90deg, ${CORES.dourado}, ${CORES.douradoClaro})`,
              boxShadow: `0 0 ${10 + 8 * brilho}px rgba(232,201,90,0.7)`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: progresso * LARGURA_BARRA - 9,
              top: -5,
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: '#FFF6D6',
              boxShadow: `0 0 ${14 + 10 * brilho}px 4px rgba(232,201,90,0.85)`,
            }}
          />
        </div>
        <div
          style={{
            width: LARGURA_BARRA,
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 10,
            fontFamily: FONTES.legenda,
            fontWeight: 600,
            fontSize: 20,
            letterSpacing: 3,
            color: 'rgba(245,239,224,0.55)',
            textTransform: 'uppercase',
          }}
        >
          <span>1º dez</span>
          <span>Natal</span>
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: FONTES.serifada,
            fontStyle: 'italic',
            fontSize: 34,
            color: 'rgba(245,239,224,0.88)',
            textAlign: 'center',
            textShadow: '0 2px 10px rgba(0,0,0,0.4)',
          }}
        >
          <span style={{color: CORES.dourado, fontStyle: 'normal', fontWeight: 600}}>{capitulo}</span> · {titulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};
