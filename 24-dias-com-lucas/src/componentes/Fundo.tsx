import React, {useMemo} from 'react';
import {AbsoluteFill, random} from 'remotion';
import {CORES, FONTES, VIDEO} from '../tema';
import {Bloco} from '../tipos';
import {suave} from '../util';

const N_PARTICULAS = 46;
const N_BOKEH = 7;

export const Fundo: React.FC<{t: number; blocos: Bloco[]; telaFinalInicio: number}> = ({t, blocos, telaFinalInicio}) => {
  const particulas = useMemo(
    () =>
      new Array(N_PARTICULAS).fill(0).map((_, i) => ({
        x: random(`x${i}`) * VIDEO.largura,
        y: random(`y${i}`) * VIDEO.altura,
        r: 1.5 + random(`r${i}`) * 4,
        v: 8 + random(`v${i}`) * 22, // px/s, sobe devagar
        deriva: 10 + random(`d${i}`) * 25,
        fase: random(`f${i}`) * Math.PI * 2,
        brilho: 0.25 + random(`b${i}`) * 0.55,
      })),
    [],
  );
  const bokeh = useMemo(
    () =>
      new Array(N_BOKEH).fill(0).map((_, i) => ({
        x: random(`bx${i}`) * VIDEO.largura,
        y: random(`by${i}`) * VIDEO.altura,
        r: 70 + random(`br${i}`) * 140,
        v: 3 + random(`bv${i}`) * 6,
        fase: random(`bf${i}`) * Math.PI * 2,
      })),
    [],
  );

  // palavra-tema do bloco atual (discreta, ao fundo)
  const idx = blocos.findIndex((b, i) => t >= b.inicio - 0.2 && t < (blocos[i + 1]?.inicio ?? telaFinalInicio) - 0.2);
  const bloco = idx >= 0 ? blocos[idx] : null;
  const fimTema = idx >= 0 ? (blocos[idx + 1]?.inicio ?? telaFinalInicio) - 0.2 : 0;
  const opTema = bloco?.tema ? Math.min(suave(t, bloco.inicio - 0.2, 0.6), 1 - suave(t, fimTema - 0.5, 0.5)) : 0;
  const tamTema = bloco?.tema ? Math.min(230, 1500 / Math.max(bloco.tema.length, 1)) : 0;

  const respira = 0.5 + 0.5 * Math.sin(t * 0.6);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${CORES.roxoMaisEscuro} 0%, #2A1545 38%, ${CORES.roxo} 68%, ${CORES.roxoEscuro} 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 40% at 50% 8%, rgba(201,162,39,${0.1 + 0.06 * respira}) 0%, rgba(201,162,39,0) 70%)`,
        }}
      />
      {bokeh.map((b, i) => {
        const y = ((b.y - t * b.v) % (VIDEO.altura + 400) + VIDEO.altura + 400) % (VIDEO.altura + 400) - 200;
        return (
          <div
            key={`b${i}`}
            style={{
              position: 'absolute',
              left: b.x - b.r,
              top: y - b.r,
              width: b.r * 2,
              height: b.r * 2,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(232,201,90,${0.07 + 0.03 * Math.sin(t * 0.8 + b.fase)}) 0%, rgba(232,201,90,0) 70%)`,
            }}
          />
        );
      })}
      {bloco?.tema ? (
        <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 330}}>
          <div
            style={{
              fontFamily: FONTES.serifada,
              fontWeight: 700,
              fontSize: tamTema,
              letterSpacing: tamTema * 0.06,
              color: CORES.dourado,
              opacity: 0.085 * opTema,
              whiteSpace: 'nowrap',
              transform: `translateY(${-(t - bloco.inicio) * 4}px)`,
            }}
          >
            {bloco.tema}
          </div>
        </AbsoluteFill>
      ) : null}
      {particulas.map((p, i) => {
        const y = ((p.y - t * p.v) % (VIDEO.altura + 40) + VIDEO.altura + 40) % (VIDEO.altura + 40) - 20;
        const x = p.x + Math.sin(t * 0.4 + p.fase) * p.deriva;
        const op = p.brilho * (0.55 + 0.45 * Math.sin(t * 1.6 + p.fase * 3));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.r * 2,
              height: p.r * 2,
              borderRadius: '50%',
              backgroundColor: CORES.douradoClaro,
              opacity: op,
              boxShadow: `0 0 ${p.r * 4}px ${p.r}px rgba(232,201,90,0.45)`,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{background: 'radial-gradient(ellipse 85% 75% at 50% 48%, rgba(0,0,0,0) 55%, rgba(8,3,15,0.55) 100%)'}}
      />
    </AbsoluteFill>
  );
};
