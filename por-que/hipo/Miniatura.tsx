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
export const Miniatura = () => {
  const [espera] = useState(() => delayRender('fuente'));
  useEffect(() => {
    new FontFace('Anton', `url(${staticFile('fuentes/Anton.woff2')})`).load().then((fuente) => {
      document.fonts.add(fuente);
      continueRender(espera);
    });
  }, [espera]);
  return (
    <AbsoluteFill style={{backgroundColor: '#6a3fc0'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform="translate(540 1180)">
          {Array.from({length: 18}, (_, i) => <path key={i} d="M0 0 L-150 -1900 L150 -1900 Z" transform={`rotate(${i * 20})`} fill="#8d63da" />)}
          <circle r={500} fill="#ffd23f" opacity={0.35} />
        </g>
        <g transform="translate(540 1180) scale(1.15)">
          <Persona boca="hic" />
        </g>
        <g transform="translate(790 1585) rotate(-10) scale(0.6)">
          <Diafragma cara="susto" />
        </g>
        <g transform="translate(265 1610) rotate(-14)">
          <text textAnchor="middle" fontFamily="Anton" fontSize={230} fill="#ffd23f" stroke={T} strokeWidth={32} strokeLinejoin="round" paintOrder="stroke">¡HIC!</text>
        </g>
        {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 360} 1080 q${l * 60} 100 ${l * 10} 220 M${540 + l * 430} 1040 q${l * 80} 140 ${l * 10} 300`} fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" />)}
      </svg>
      <Linea y={280} talla={165} texto="¿POR QUÉ" fondo="#fff" giro={-3} />
      <Linea y={510} talla={175} texto="NOS DA HIPO?" fondo="#ffd23f" giro={2} />
    </AbsoluteFill>
  );
};
