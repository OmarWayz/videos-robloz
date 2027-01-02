import {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {T, raya} from './comun';
import {Ojo} from './Escena2';

const Linea = ({y, talla, texto, fondo, color, giro}: {readonly y: number; readonly talla: number; readonly texto: string; readonly fondo: string; readonly color: string; readonly giro: number}) => (
  <div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{fontFamily: 'Anton', fontSize: talla, lineHeight: 1.25, padding: '0 34px', borderRadius: 30, background: fondo, color, border: `12px solid ${T}`, boxShadow: `14px 16px 0 ${T}`, transform: `rotate(${giro}deg)`, whiteSpace: 'nowrap'}}>{texto}</div>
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
    <AbsoluteFill style={{backgroundColor: '#e5484d'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform="translate(540 1180)">
          {Array.from({length: 18}, (_, i) => <path key={i} d="M0 0 L-150 -1900 L150 -1900 Z" transform={`rotate(${i * 20})`} fill="#ff7a45" />)}
          <circle r={520} fill="#ffd23f" opacity={0.45} />
        </g>
        {/* despertador gritando */}
        <g transform="translate(660 1275) rotate(9) scale(0.9)">
          <path d="M-210 300 L-270 400 M210 300 L270 400" {...raya} strokeWidth={42} />
          {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 265} -320) rotate(${l * 35})`}><path d="M-160 45 A160 150 0 0 1 160 45 Z" fill="#ffd23f" {...raya} strokeWidth={16} /></g>)}
          <circle r={385} fill="#3a7bf0" {...raya} strokeWidth={20} />
          <circle r={308} fill="#fff" {...raya} strokeWidth={16} />
          <Ojo x={-105} y={-140} r={72} dx={-20} />
          <Ojo x={105} y={-140} r={72} dx={-20} />
          <rect x={-232} y={-12} width={464} height={170} rx={34} fill={T} />
          <text y={130} textAnchor="middle" fontFamily="Anton" fontSize={165} fill="#7dffa8">6:58</text>
          <ellipse cy={225} rx={52} ry={55} fill="#7a2c3a" {...raya} strokeWidth={12} />
        </g>
        {[-1, 1].map((l) => <path key={l} d={`M${660 + l * 400} 1050 q${l * 55} 90 ${l * 10} 200`} fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" />)}
        {/* la persona, con los ojos como platos */}
        <g transform="translate(245 1465) rotate(-8) scale(0.94)">
          <circle r={230} fill="#f2b48a" {...raya} strokeWidth={16} />
          <path d="M-230 -15 C-265 -265 15 -330 170 -200 C262 -138 230 -60 222 -38 C138 -146 61 -61 -31 -153 C-77 -77 -153 -92 -230 -15 Z" fill="#5a3825" {...raya} strokeWidth={14} />
          <Ojo x={-80} y={0} r={66} dx={18} />
          <Ojo x={80} y={0} r={66} dx={18} />
          <ellipse cy={135} rx={50} ry={62} fill="#7a2c3a" {...raya} strokeWidth={12} />
        </g>
        <path d="M-40 1700 Q260 1620 520 1700 T1120 1680 V1940 H-40 Z" fill="#6c7bea" {...raya} strokeWidth={16} />
      </svg>
      <Linea y={270} talla={140} texto="¿TE DESPIERTAS" fondo="#fff" color={T} giro={-3} />
      <Linea y={465} talla={140} texto="ANTES DE LA" fondo="#fff" color={T} giro={2} />
      <Linea y={660} talla={185} texto="ALARMA?" fondo="#ffd23f" color={T} giro={-2} />
    </AbsoluteFill>
  );
};
