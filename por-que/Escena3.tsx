import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from './comun';
import {Fondo, Ojo} from './Escena2';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Antes', 0.2], ['de', 0.6], ['despertar,', 0.76]],
  [['empieza', 1.32], ['a', 1.88], ['prepararse:', 1.96]],
  [['sube', 2.68], ['la', 3.0], ['temperatura', 3.16]],
  [['y', 3.72], ['libera', 3.8], ['hormonas', 4.28]],
  [['como', 4.84], ['el', 5.0], ['cortisol.', 5.08]],
];

const Engranaje = ({x, y, r, color, giro}: {readonly x: number; readonly y: number; readonly r: number; readonly color: string; readonly giro: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-r * 0.2} y={-r * 1.28} width={r * 0.4} height={r * 0.5} rx={8} fill={color} {...raya} transform={`rotate(${i * 45})`} />)}
    <circle r={r} fill={color} {...raya} />
    <circle r={r * 0.35} fill="#fff" {...raya} />
  </g>
);

const Prepara = () => {
  const f = useCurrentFrame();
  const marcha = Math.max(0, f - 36); // "empieza"
  const despierto = f >= 40;
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(0 0) scale(${1})`}>
        <Engranaje x={230} y={760} r={110} color="#ffd23f" giro={marcha * 4} />
        <Engranaje x={860} y={830} r={85} color="#7dffa8" giro={-marcha * 5} />
        <Engranaje x={820} y={1580} r={125} color="#ff8a5b" giro={marcha * 3.5} />
        <g transform={`translate(520 ${1200 + Math.sin(f / 7) * 14}) scale(${rebote(f, 0, 12)})`}>
          <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
          <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0 M-250 150 C-180 100 -130 150 -150 200" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
          {despierto ? (
            <>
              <Ojo x={-85} y={10} r={44} />
              <Ojo x={85} y={10} r={44} />
              <path d="M-60 115 Q0 160 60 115" fill="none" {...raya} />
            </>
          ) : (
            <path d="M-125 10 Q-85 50 -45 10 M45 10 Q85 50 125 10 M-25 125 h50" fill="none" {...raya} strokeWidth={10} />
          )}
          {/* gorro de dormir que salta al despertar */}
          <g transform={`translate(${tramo(f, 40, 60, 0, 420)} ${-300 - tramo(f, 40, 60, 0, 360)}) rotate(${tramo(f, 40, 60, -8, 140)})`}>
            <path d="M-190 40 Q-70 -230 170 -120 Q250 -80 260 20 Q200 -60 130 -40 L190 40 Z" fill="#6c7bea" {...raya} />
            <rect x={-205} y={25} width={410} height={55} rx={27} fill="#fff" {...raya} />
            <circle cx={260} cy={35} r={42} fill="#fff" {...raya} />
          </g>
        </g>
      </g>
    </>
  );
};

const Temperatura = () => {
  const f = useCurrentFrame(); // empieza en 2,6 s
  const sube = tramo(f, 4, 30);
  const alto = 110 + sube * 560;
  return (
    <>
      <Fondo color="#e5684d" rayo="#ee7a5c" />
      <g transform={`translate(540 1500) scale(${rebote(f, 0, 9)})`}>
        <rect x={-95} y={-820} width={190} height={840} rx={95} fill="#fff" {...raya} strokeWidth={14} />
        <circle cy={40} r={190} fill="#fff" {...raya} strokeWidth={14} />
        <circle cy={40} r={140} fill="#ff4d57" />
        <rect x={-45} y={-alto} width={90} height={alto + 20} rx={45} fill="#ff4d57" />
        {Array.from({length: 7}, (_, i) => <line key={i} x1={110} x2={170} y1={-160 - i * 90} y2={-160 - i * 90} stroke={T} strokeWidth={12} strokeLinecap="round" />)}
        <Ojo x={-55} y={10} r={36} />
        <Ojo x={55} y={10} r={36} />
        <path d="M-50 90 Q0 135 50 90" fill="none" {...raya} />
        <g transform={`translate(-280 ${-300 - sube * 260})`}>
          <path d="M0 -130 L100 20 H45 V150 H-45 V20 H-100 Z" fill="#ffd23f" {...raya} strokeWidth={12} />
        </g>
      </g>
      {[0, 1, 2, 3].map((i) => {
        const u = ((f + i * 9) % 34) / 34;
        return <path key={i} d="M0 0 q30 -35 0 -70 t0 -70" transform={`translate(${[170, 850, 260, 930][i]} ${1500 - u * 420})`} fill="none" stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />;
      })}
    </>
  );
};

/** Mensajero de cortisol que sale de la glándula. */
const Mensajero = ({i}: {readonly i: number}) => {
  const f = useCurrentFrame() - 18 - i * 8;
  if (f < 0) return null;
  const u = tramo(f, 0, 30);
  const lado = i % 2 === 0 ? -1 : 1;
  const x = 540 + lado * (220 + ((i * 97) % 210) * u - u * 60);
  const y = 1150 - u * (180 + ((i * 131) % 260)) + Math.sin((f + i * 5) / 5) * 20;
  return (
    <g transform={`translate(${x} ${y}) scale(${rebote(f, 0, 9)}) rotate(${Math.sin(f / 4) * 8})`}>
      <path d="M-30 45 L-50 90 M30 45 L50 90 M-55 0 L-95 -35 M55 0 L95 -35" {...raya} strokeWidth={14} />
      <circle r={62} fill="#ffd23f" {...raya} />
      <Ojo x={-21} y={-10} r={16} />
      <Ojo x={21} y={-10} r={16} />
      <path d="M-22 24 Q0 46 22 24" fill="none" {...raya} strokeWidth={6} />
    </g>
  );
};

const Rinon = ({lado}: {readonly lado: number}) => (
  <g transform={`translate(${540 + lado * 230} 1430) scale(${lado} 1)`}>
    <path d="M-30 -190 C130 -220 190 -40 130 90 C80 210 -80 220 -100 100 C-110 50 -40 40 -40 -10 C-40 -60 -130 -80 -110 -130 C-95 -170 -70 -185 -30 -190 Z" fill="#c65b57" {...raya} strokeWidth={12} />
    {/* glándula suprarrenal, encima del riñón */}
    <path d="M-95 -180 Q-40 -310 80 -250 Q120 -215 90 -190 Q0 -215 -95 -180 Z" fill="#ff9d3d" {...raya} strokeWidth={10} />
  </g>
);

const Hormonas = () => {
  const f = useCurrentFrame(); // empieza en 3,65 s
  const pulso = 1 + Math.max(0, Math.sin(f / 4)) * 0.03;
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1400) scale(${rebote(f, 0, 10) * pulso}) translate(-540 -1400)`}>
        <Rinon lado={-1} />
        <Rinon lado={1} />
      </g>
      {Array.from({length: 9}, (_, i) => <Mensajero key={i} i={i} />)}
      {f >= 42 ? (
        <g transform={`translate(540 1690) rotate(-4) scale(${rebote(f, 42, 12)})`}>
          <rect x={-290} y={-95} width={580} height={190} rx={40} fill="#ffd23f" {...raya} strokeWidth={14} />
          <text y={50} textAnchor="middle" fontFamily="Anton" fontSize={140} fill={T}>CORTISOL</text>
        </g>
      ) : null}
    </>
  );
};

const PLANOS = [[Prepara, 0, 78], [Temperatura, 78, 110], [Hormonas, 110, 186]] as const;

export const Escena3 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/porque3.wav')} />
  </AbsoluteFill>
);
