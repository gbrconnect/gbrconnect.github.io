import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {CORES, FONTES, SEGURO, TERCO_MEDIO, VIDEO} from '../tema';
import {Bloco} from '../tipos';
import {clamp, palavrasExibicao, suave} from '../util';

export const CartaoVersiculo: React.FC<{bloco: Bloco; t: number; fimJanela: number}> = ({bloco, t, fimJanela}) => {
  const palavras = useMemo(() => palavrasExibicao(bloco), [bloco]);
  const entra = suave(t, bloco.inicio - 0.3, 0.7);
  const sai = suave(t, fimJanela - 0.35, 0.35);
  const op = Math.min(entra, 1 - sai);
  const escala = 0.9 + 0.1 * entra + 0.015 * clamp((t - bloco.inicio) / 6) - 0.04 * sai;
  const largura = VIDEO.largura - SEGURO.esquerda - SEGURO.direita + 20;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: TERCO_MEDIO.topo - 120,
          height: TERCO_MEDIO.altura + 240,
          left: SEGURO.esquerda - 10,
          width: largura,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: op,
          transform: `scale(${escala})`,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            background: `linear-gradient(170deg, #FBF7EC 0%, ${CORES.creme} 60%, #EEE4CC 100%)`,
            border: `5px solid ${CORES.dourado}`,
            borderRadius: 30,
            padding: '78px 62px 56px',
            boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 ${40 + 20 * Math.sin(t * 2)}px rgba(201,162,39,0.35)`,
            textAlign: 'center',
          }}
        >
          <div
            style={{position: 'absolute', inset: 14, border: `1.5px solid ${CORES.dourado}`, borderRadius: 20, opacity: 0.7}}
          />
          <div
            style={{
              position: 'absolute',
              top: -46,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 92,
              height: 92,
              borderRadius: '50%',
              background: `linear-gradient(180deg, ${CORES.douradoClaro}, ${CORES.dourado})`,
              color: CORES.roxoEscuro,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTES.serifada,
              fontSize: 96,
              lineHeight: 1,
              paddingTop: 34,
              boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            }}
          >
            “
          </div>
          <div
            style={{
              fontFamily: FONTES.serifada,
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: 62,
              lineHeight: 1.3,
              color: CORES.textoCartao,
            }}
          >
            {palavras.map((p, i) => (
              <span
                key={i}
                style={{marginRight: '0.24em', display: 'inline-block', opacity: t >= p.inicio - 0.05 ? 1 : 0.42}}
              >
                {p.texto}
              </span>
            ))}
          </div>
          <div style={{width: 120, height: 3, background: CORES.dourado, margin: '38px auto 22px'}} />
          <div
            style={{
              fontFamily: FONTES.legenda,
              fontWeight: 600,
              fontSize: 30,
              letterSpacing: 2,
              color: '#7A5A12',
            }}
          >
            {bloco.referencia}
            {bloco.traducao ? ` · ${bloco.traducao}` : ''}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
