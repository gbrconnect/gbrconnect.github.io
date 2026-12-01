import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {CartaoVersiculo} from './componentes/CartaoVersiculo';
import {Fundo} from './componentes/Fundo';
import {Gancho} from './componentes/Gancho';
import {Legenda} from './componentes/Legenda';
import {Pergunta} from './componentes/Pergunta';
import {Selo} from './componentes/Selo';
import {TelaFinal} from './componentes/TelaFinal';
import {Vinheta} from './componentes/Vinheta';
import {CORES} from './tema';
import {PropsVideo} from './tipos';

const VOLUME_TRILHA = 0.1; // -20 dB

export const Video: React.FC<PropsVideo> = (p) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.roxoMaisEscuro, overflow: 'hidden'}}>
      <Fundo t={t} blocos={p.blocos} telaFinalInicio={p.telaFinalInicio} />

      {p.audios.map((a) => (
        <Sequence key={a.src} from={Math.round(a.inicio * fps)} layout="none">
          <Audio src={staticFile(a.src)} />
        </Sequence>
      ))}
      {p.trilha ? (
        <Audio
          src={staticFile(p.trilha)}
          loop
          volume={(f) =>
            VOLUME_TRILHA *
            interpolate(f, [0, fps, durationInFrames - 1.5 * fps, durationInFrames], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      ) : null}

      {p.blocos.map((b, i) => {
        const fimJanela = i < p.blocos.length - 1 ? p.blocos[i + 1].inicio : p.telaFinalInicio;
        if (t < b.inicio - 0.3 || t > fimJanela + 0.1) return null;
        if (b.tipo === 'gancho') return <Gancho key={i} bloco={b} t={t} fimJanela={fimJanela} />;
        if (b.tipo === 'versiculo') return <CartaoVersiculo key={i} bloco={b} t={t} fimJanela={fimJanela} />;
        return (
          <React.Fragment key={i}>
            {b.tipo === 'fechamento' && b.pergunta_tela ? (
              <Pergunta texto={b.pergunta_tela} t={t} inicio={b.inicio} fim={fimJanela} />
            ) : null}
            <Legenda bloco={b} t={t} fimJanela={fimJanela} />
          </React.Fragment>
        );
      })}

      <Selo dia={p.dia} capitulo={p.capitulo} titulo={p.titulo} t={t} inicio={p.vinheta} />

      {t >= p.telaFinalInicio - 0.1 ? (
        <TelaFinal t={t} inicio={p.telaFinalInicio} amanha={p.blocos.at(-1)?.amanha ?? `Lucas ${p.dia + 1}`} dia={p.dia} />
      ) : null}

      {t < p.vinheta + 0.4 ? <Vinheta t={t} duracao={p.vinheta} /> : null}
    </AbsoluteFill>
  );
};
