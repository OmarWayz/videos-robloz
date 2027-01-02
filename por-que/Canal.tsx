import {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {T, raya} from './comun';
import {Diafragma} from './hipo/Cuerpo';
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

const Despertador = () => (
  <g>
    <path d="M-150 -150 Q-215 -215 -110 -225 Q-60 -215 -80 -175 Z M150 -150 Q215 -215 110 -225 Q60 -215 80 -175 Z" fill="#e5484d" {...raya} strokeWidth={14} />
    <path d="M-110 130 L-160 200 M110 130 L160 200" stroke={T} strokeWidth={34} strokeLinecap="round" />
    <circle r={185} fill="#e5484d" {...raya} strokeWidth={16} />
    <circle r={140} fill="#fff" {...raya} />
    <path d="M0 0 V-100 M0 0 L70 35" fill="none" stroke={T} strokeWidth={22} strokeLinecap="round" />
    <circle r={18} fill={T} />
  </g>
);

const Pluma = () => (
  <g>
    <path d="M0 0 C40 -130 150 -190 250 -190 C240 -90 160 0 20 10 Z" fill="#fff" {...raya} strokeWidth={14} />
    <path d="M-50 40 L200 -160 M60 -45 L140 -55 M100 -80 L175 -90 M30 -20 L100 -25" fill="none" {...raya} strokeWidth={10} />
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
        <g transform="translate(330 420) rotate(-16) scale(1.15)"><Despertador /></g>
        <g transform="translate(2240 360) rotate(10) scale(0.95)"><Diafragma cara="susto" /></g>
        <g transform="translate(140 1180) rotate(-10) scale(1.3)"><Pluma /></g>
        <g transform="translate(2330 1080) rotate(12) scale(1.25)"><Foco /></g>
        {[[760, 270, 240, -14], [1820, 280, 210, 14], [1050, 1220, 210, 12], [1500, 1240, 250, -12]].map(([x, y, t, g]) => <Texto key={x} x={x} y={y} talla={t} texto="?" color="#fff" giro={g} />)}
        {/* los dos personajes asoman a los lados del nombre */}
        <g transform="translate(635 745) rotate(-8) scale(0.5)"><Persona boca="hic" /></g>
        <g transform="translate(1925 745) rotate(8) scale(0.5)"><Persona boca="susto" mira={-10} /></g>
        <g transform="translate(1930 565) scale(0.3)"><Foco /></g>
        <Texto x={630} y={600} talla={90} texto="¡HIC!" color="#ffd23f" giro={-14} />
        <Texto x={1280} y={730} talla={205} texto="¡AH, POR ESO!" color="#fff" giro={-4} />
        <g transform="translate(1280 850) rotate(-3) scale(0.9)">
          <rect x={-470} y={-70} width={940} height={140} rx={40} fill={T} />
          <text y={30} textAnchor="middle" fontFamily="Anton" fontSize={82} fill="#ffd23f">¿POR QUÉ NOS PASA ESO?</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
