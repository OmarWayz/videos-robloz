import {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {T} from '../comun';
import {Diafragma} from './Cuerpo';
import {Persona} from './Persona';

const Linea = ({y, talla, texto, fondo, giro}: {readonly y: number; readonly talla: number; readonly texto: string; readonly fondo: string; readonly giro: number}) => (
  <div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{fontFamily: 'Anton', fontSize: talla, lineHeight: 1.25, padding: '0 34px', borderRadius: 30, background: fondo, color: T, border: `12px solid ${T}`, boxShadow: `14px 16px 0 ${T}`, transform: `rotate(${giro}deg)`, whiteSpace: 'nowrap'}}>{texto}</div>
  </div>
);

// Lo importante queda entre y=240 y y=1680: es lo que se ve en la cuadrícula del perfil.
// `encoger` junta todo hacia el centro: Facebook recorta la portada por arriba y por abajo.
export const Miniatura = ({encoger = 1}: {readonly encoger?: number}) => {
  const [espera] = useState(() => delayRender('fuente'));
  useEffect(() => {
    new FontFace('Anton', `url(${staticFile('fuentes/Anton.woff2')})`).load().then((fuente) => {
      document.fonts.add(fuente);
      continueRender(espera);
    });
  }, [espera]);
  return (
    <AbsoluteFill style={{backgroundColor: '#ff3d57'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform="translate(540 1080)">
          {Array.from({length: 24}, (_, i) => <path key={i} d="M0 0 L-180 -2100 L180 -2100 Z" transform={`rotate(${i * 15})`} fill={i % 2 ? '#ff7a2f' : '#ff3d57'} />)}
          <circle r={640} fill="#ffd23f" opacity={0.45} />
          <circle r={440} fill="#ffd23f" opacity={0.65} />
        </g>
      </svg>
      <AbsoluteFill style={{transform: `scale(${encoger})`}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{overflow: 'visible'}}>
        {/* cara muy grande, que se lea en pequeño */}
        <g transform="translate(540 1160) rotate(-6) scale(1.38)">
          <Persona boca="hic" />
        </g>
        <g transform="translate(820 1700) rotate(-12) scale(0.6)">
          <Diafragma cara="susto" />
        </g>
        <g transform="translate(300 1730) rotate(-12)">
          <text textAnchor="middle" fontFamily="Anton" fontSize={270} fill="#fff" stroke={T} strokeWidth={42} strokeLinejoin="round" paintOrder="stroke">¡HIC!</text>
        </g>
        {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 430} 960 q${l * 60} 110 ${l * 5} 240 M${540 + l * 495} 910 q${l * 80} 160 ${l * 5} 330`} fill="none" stroke="#fff" strokeWidth={28} strokeLinecap="round" />)}
      </svg>
      <Linea y={260} talla={175} texto="¿POR QUÉ" fondo="#fff" giro={-4} />
      <Linea y={500} talla={200} texto="TE DA HIPO?" fondo="#ffd23f" giro={2} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PortadaFacebook = () => <Miniatura encoger={0.8} />;
