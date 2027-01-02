import {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {T, raya} from './comun';
import {Persona} from './hipo/Persona';

// Logo y banner del canal «¡Ah, Por Eso!».
const useAnton = () => {
  const [espera] = useState(() => delayRender('fuente'));
  useEffect(() => {
    new FontFace('Anton', `url(${staticFile('fuentes/Anton.woff2')})`).load().then((fuente) => {
      document.fonts.add(fuente);
      continueRender(espera);
    });
  }, [espera]);
};

const Rayos = ({x, y}: {readonly x: number; readonly y: number}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: 18}, (_, i) => <path key={i} d="M0 0 L-260 -2600 L260 -2600 Z" transform={`rotate(${i * 20})`} fill="#8d63da" />)}
  </g>
);

/** El foco que se enciende: el momento del «¡ah!». */
const Foco = () => (
  <g>
    {Array.from({length: 8}, (_, i) => <path key={i} d="M0 -150 V-200" transform={`rotate(${i * 45 + 22})`} stroke="#fff" strokeWidth={22} strokeLinecap="round" />)}
    <path d="M-50 70 C-50 30 -105 5 -105 -45 C-105 -105 -58 -130 0 -130 C58 -130 105 -105 105 -45 C105 5 50 30 50 70 Z" fill="#ffd23f" {...raya} strokeWidth={14} />
    <rect x={-52} y={70} width={104} height={62} rx={16} fill="#c9c9d6" {...raya} strokeWidth={14} />
    <path d="M-52 100 H52 M-25 60 L-35 -30 L0 5 L35 -30 L25 60" fill="none" {...raya} />
  </g>
);

const Texto = ({x, y, talla, texto, color, giro = 0}: {readonly x: number; readonly y: number; readonly talla: number; readonly texto: string; readonly color: string; readonly giro?: number}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={talla} fill={color} stroke={T} strokeWidth={talla * 0.16} strokeLinejoin="round" paintOrder="stroke" transform={`rotate(${giro} ${x} ${y})`}>{texto}</text>
);

// YouTube y TikTok recortan el logo en círculo: todo queda dentro.
export const Logo = () => {
  useAnton();
  return (
    <AbsoluteFill style={{backgroundColor: '#6a3fc0'}}>
      <svg width={800} height={800} viewBox="0 0 800 800">
        <Rayos x={400} y={400} />
        <g transform="translate(400 330) scale(0.58)">
          <Persona boca="susto" mira={6} />
        </g>
        <g transform="translate(400 108) scale(0.48)">
          <Foco />
        </g>
        <Texto x={400} y={610} talla={130} texto="¡AH," color="#fff" giro={-3} />
        <Texto x={400} y={730} talla={112} texto="POR ESO!" color="#ffd23f" giro={-3} />
      </svg>
    </AbsoluteFill>
  );
};

// Un tema del canal: dibujo y nombre corto.
const TEMAS = [
  ['⏰', 'LA ALARMA'], ['😮', 'EL HIPO'], ['🐔', 'PIEL DE GALLINA'], ['🛌', 'SOÑAR QUE CAES'], ['🚪', '¿A QUÉ VENÍA?'],
  ['🧠', 'FALSOS RECUERDOS'], ['👀', '¿ME MIRAN?'], ['🪶', 'COSQUILLAS'], ['🥱', 'BOSTEZOS'], ['⏳', 'EL TIEMPO VUELA'],
] as const;

const Tema = ({x, y, icono, texto, giro}: {readonly x: number; readonly y: number; readonly icono: string; readonly texto: string; readonly giro: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect x={-146} y={-56} width={292} height={112} rx={28} fill="#fff" {...raya} strokeWidth={10} />
    <text y={0} textAnchor="middle" fontSize={52} fontFamily="Noto Color Emoji">{icono}</text>
    <text y={43} textAnchor="middle" fontSize={35} fontFamily="Anton" fill={T}>{texto}</text>
  </g>
);

// Banner de YouTube: en el móvil solo se ve el centro (1546 × 423, entre x 507–2053 e y 509–931).
export const Banner = () => {
  useAnton();
  return (
    <AbsoluteFill style={{backgroundColor: '#ff3d57'}}>
      <svg width={2560} height={1440} viewBox="0 0 2560 1440">
        <g transform="translate(1280 720)">
          {Array.from({length: 24}, (_, i) => <path key={i} d="M0 0 L-200 -2600 L200 -2600 Z" transform={`rotate(${i * 15})`} fill={i % 2 ? '#ff7a2f' : '#ff3d57'} />)}
          <circle r={820} fill="#ffd23f" opacity={0.45} />
          <circle r={560} fill="#ffd23f" opacity={0.6} />
        </g>
        {/* fuera del centro: solo se ve en la tele y el ordenador */}
        {[[200, 280, 220, -14], [2360, 290, 200, 14], [640, 1210, 190, 12], [1280, 260, 170, -8], [1920, 1220, 230, -12], [1280, 1260, 180, 10]].map(([x, y, t, g]) => <Texto key={`${x}-${y}`} x={x} y={y} talla={t} texto="?" color="#fff" giro={g} />)}
        <g transform="translate(275 760) rotate(-8) scale(0.72)"><Persona boca="hic" /></g>
        <g transform="translate(2285 760) rotate(8) scale(0.72)"><Persona boca="susto" mira={-10} /></g>
        <g transform="translate(2300 480) scale(0.45)"><Foco /></g>
        <Texto x={270} y={545} talla={130} texto="¡HIC!" color="#ffd23f" giro={-14} />
        {/* centro: lo que se ve en el móvil */}
        <Texto x={1280} y={778} talla={150} texto="¡AH, POR ESO!" color="#fff" giro={-2} />
        {TEMAS.map(([icono, texto], i) => <Tema key={texto} icono={icono} texto={texto} x={680 + (i % 5) * 300} y={i < 5 ? 572 : 870} giro={i % 2 ? 2 : -2} />)}
      </svg>
    </AbsoluteFill>
  );
};
