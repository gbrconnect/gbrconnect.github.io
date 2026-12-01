import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES} from '../tema';
import {suave} from '../util';

// Vinheta de abertura (~1 s): título da série com um brilho passando.
export const Vinheta: React.FC<{t: number; duracao: number}> = ({t, duracao}) => {
  const entra = suave(t, 0, 0.25);
  const sai = suave(t, duracao - 0.2, 0.4);
  const op = Math.min(entra, 1 - sai);
  const brilho = -0.4 + (t / duracao) * 1.8;
  const estrela = suave(t, 0.25, 0.3) * (1 - suave(t, 0.7, 0.3));

  const textoBrilho = (cor: string): React.CSSProperties => ({
    backgroundImage: `linear-gradient(115deg, ${cor} ${(brilho - 0.18) * 100}%, #FFFFFF ${brilho * 100}%, ${cor} ${(brilho + 0.18) * 100}%)`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  });

  return (
    <AbsoluteFill style={{opacity: op, justifyContent: 'center', alignItems: 'center'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, rgba(59,31,92,0.4), rgba(18,8,31,0.85) 70%)`}} />
      <div style={{textAlign: 'center', transform: `scale(${0.94 + 0.08 * suave(t, 0, duracao + 0.4)}) translateY(-80px)`, position: 'relative'}}>
        <div
          style={{
            fontFamily: FONTES.legenda,
            fontWeight: 600,
            fontSize: 30,
            letterSpacing: 12,
            color: CORES.dourado,
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          Advento · Evangelho
        </div>
        <div style={{fontFamily: FONTES.serifada, fontWeight: 700, fontSize: 190, lineHeight: 1, ...textoBrilho(CORES.creme)}}>
          24 dias
        </div>
        <div
          style={{
            fontFamily: FONTES.serifada,
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: 120,
            lineHeight: 1.1,
            ...textoBrilho(CORES.dourado),
          }}
        >
          com Lucas
        </div>
        <div
          style={{
            position: 'absolute',
            right: -30,
            top: 40,
            width: 90,
            height: 90,
            opacity: estrela,
            transform: `scale(${0.4 + estrela * 0.8}) rotate(${t * 90}deg)`,
            background:
              'radial-gradient(circle, #FFFFFF 0%, rgba(255,246,214,0.9) 12%, rgba(232,201,90,0) 45%), linear-gradient(0deg, transparent 47%, #FFF6D6 50%, transparent 53%), linear-gradient(90deg, transparent 47%, #FFF6D6 50%, transparent 53%)',
            borderRadius: '50%',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
