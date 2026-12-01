import React from 'react';
import {Composition} from 'remotion';
import './fontes';
import {VIDEO} from './tema';
import {PropsVideo} from './tipos';
import {Video} from './Video';

const exemplo: PropsVideo = {
  dia: 1,
  capitulo: 'Lucas 1',
  titulo: 'Rode "npm run preparar -- --dia 1" e abra o Studio com --props',
  vinheta: 1,
  telaFinalInicio: 4,
  totalFrames: 210,
  audios: [],
  trilha: null,
  blocos: [],
};

export const Root: React.FC = () => (
  <Composition
    id="DiaLucas"
    component={Video}
    width={VIDEO.largura}
    height={VIDEO.altura}
    fps={VIDEO.fps}
    durationInFrames={exemplo.totalFrames}
    defaultProps={exemplo}
    calculateMetadata={({props}) => ({durationInFrames: props.totalFrames})}
  />
);
