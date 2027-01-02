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

// Banner de YouTube: en el móvil solo se ve el centro (1546 × 423).
export const Banner = () => {
  useAnton();
  return (
    <AbsoluteFill style={{backgroundColor: '#6a3fc0'}}>
      <svg width={2560} height={1440} viewBox="0 0 2560 1440">
        <Rayos x={1280} y={720} />
        <g transform="translate(665 700) scale(0.46)">
          <Persona boca="susto" mira={8} />
        </g>
        <g transform="translate(1915 720) rotate(10) scale(0.66)">
          <Foco />
        </g>
        <Texto x={1320} y={750} talla={180} texto="¡AH, POR ESO!" color="#ffd23f" giro={-2} />
        <Texto x={1320} y={875} talla={60} texto="Curiosidades animadas que sí se entienden" color="#fff" />
        {[[250, 330, 150], [2300, 330, 190], [330, 1160, 200], [2230, 1120, 160], [1280, 250, 120], [1500, 1220, 130]].map(([x, y, t]) => <Texto key={x} x={x} y={y} talla={t} texto="?" color="#fff" giro={x % 2 ? 12 : -12} />)}
      </svg>
    </AbsoluteFill>
  );
};
