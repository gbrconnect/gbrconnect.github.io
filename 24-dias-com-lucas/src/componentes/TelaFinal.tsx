import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES, SEGURO} from '../tema';
import {suave} from '../util';

export const TelaFinal: React.FC<{t: number; inicio: number; amanha: string; dia: number}> = ({t, inicio, amanha, dia}) => {
  const op = suave(t, inicio - 0.1, 0.45);
  const a = suave(t, inicio + 0.1, 0.6);
  const b = suave(t, inicio + 0.5, 0.6);
  const ehCapitulo = /^lucas/i.test(amanha) && dia < 24;
  const brilho = ((t - inicio) * 0.6) % 1.6;

  return (
    <AbsoluteFill style={{opacity: op}}>
      <AbsoluteFill style={{background: 'rgba(18,8,31,0.55)'}} />
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: SEGURO.esquerda,
          right: SEGURO.direita,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {ehCapitulo ? (
          <div
            style={{
              fontFamily: FONTES.legenda,
              fontWeight: 800,
              fontSize: 40,
              letterSpacing: 10,
              color: CORES.dourado,
              textTransform: 'uppercase',
              opacity: a,
            }}
          >
            Amanhã
          </div>
        ) : null}
        <div
          style={{
            fontFamily: FONTES.serifada,
            fontWeight: 700,
            fontSize: ehCapitulo ? 150 : 110,
            lineHeight: 1.1,
            marginTop: 10,
            opacity: a,
            transform: `scale(${0.92 + 0.08 * a})`,
            backgroundImage: `linear-gradient(110deg, ${CORES.creme} ${(brilho - 0.3) * 100}%, #FFFFFF ${brilho * 100}%, ${CORES.creme} ${(brilho + 0.3) * 100}%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            filter: 'drop-shadow(0 6px 24px rgba(0,0,0,0.45))',
          }}
        >
          {amanha}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, margin: '44px 0 40px', opacity: a}}>
          <div style={{width: 110, height: 2, background: CORES.dourado}} />
          <div style={{color: CORES.dourado, fontSize: 30}}>✦</div>
          <div style={{width: 110, height: 2, background: CORES.dourado}} />
        </div>
        <div
          style={{
            fontFamily: FONTES.legenda,
            fontWeight: 800,
            fontSize: 58,
            lineHeight: 1.2,
            color: CORES.texto,
            opacity: b,
            transform: `translateY(${(1 - b) * 24}px)`,
            textShadow: '0 5px 0 rgba(18,8,31,0.5)',
          }}
        >
          Comente sua resposta
          <div style={{fontSize: 84, marginTop: 18, transform: `translateY(${Math.sin((t - inicio) * 6) * 10}px)`}}>👇</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
