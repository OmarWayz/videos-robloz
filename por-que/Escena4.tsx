import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from './comun';
import {Fondo, Ojo} from './Escena2';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['En', 0.2], ['un', 0.52], ['experimento,', 0.68]],
  [['cuando', 1.4], ['las', 1.72], ['personas', 1.8]],
  [['esperaban', 2.36], ['despertar', 2.92]],
  [['a', 3.48], ['una', 3.64], ['hora', 3.8], ['concreta,', 4.12]],
  [['una', 4.76], ['hormona', 4.92]],
  [['del', 5.48], ['estrés', 5.8]],
  [['les', 6.12], ['empezó', 6.36], ['a', 6.76], ['subir', 6.92]],
  [['una', 7.32], ['hora', 7.48], ['antes.', 7.8]],
];

/** Persona dormida, con la cabeza en (0,0). */
const Dormido = ({sensores}: {readonly sensores?: boolean}) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 8) * 8;
  return (
    <g>
      <rect x={-200} y={20} width={330} height={170} rx={80} fill="#fff" {...raya} />
      <circle r={125} fill="#f2b48a" {...raya} />
      <path d="M-125 -8 C-148 -143 8 -180 92 -108 C142 -75 125 -33 121 -21 C75 -79 33 -33 -17 -83 C-42 -42 -83 -50 -125 -8 Z" fill="#5a3825" {...raya} />
      <path d="M-65 5 Q-43 28 -21 5 M21 5 Q43 28 65 5 M-18 66 Q0 76 18 66" fill="none" {...raya} />
      {sensores ? [[-70, -95], [0, -118], [72, -90]].map(([x, y], i) => (
        <g key={x}>
          <path d={`M${x} ${y} Q${x + 190} ${y - 130 - i * 30} 330 -40`} fill="none" stroke={T} strokeWidth={7} />
          <circle cx={x} cy={y} r={17} fill={['#ffd23f', '#7dffa8', '#6c7bea'][i]} {...raya} strokeWidth={6} />
        </g>
      )) : null}
      <path d={`M-380 ${130 + r} Q-150 ${60 + r} 60 ${130 + r} T470 150 V390 H-380 Z`} fill="#6c7bea" {...raya} />
    </g>
  );
};

const Cientifico = ({x, pelo, fase}: {readonly x: number; readonly pelo: string; readonly fase: number}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${880 + Math.sin(f / 9 + fase) * 10}) scale(${rebote(f, 4 + fase * 3, 11)})`}>
      <path d="M-165 390 Q-165 100 0 90 Q165 100 165 390 Z" fill="#fff" {...raya} />
      <path d="M-55 100 L0 185 L55 100" fill="#2aa6a1" {...raya} />
      <circle r={115} fill="#f2b48a" {...raya} />
      <path d="M-115 -10 C-130 -150 130 -150 115 -10 C60 -75 -60 -75 -115 -10 Z" fill={pelo} {...raya} />
      {[-45, 45].map((o) => (
        <g key={o}>
          <Ojo x={o} y={5} r={22} dx={x < 540 ? 6 : -6} />
          <circle cx={o} cy={7} r={40} fill="none" stroke={T} strokeWidth={8} />
        </g>
      ))}
      <path d="M-25 70 Q0 88 25 70" fill="none" {...raya} />
      <g transform="translate(0 270) rotate(-6)">
        <rect x={-70} y={-85} width={140} height={175} rx={12} fill="#ffd23f" {...raya} />
        <path d="M-42 -40 H42 M-42 0 H42 M-42 40 H12" fill="none" {...raya} strokeWidth={7} />
      </g>
    </g>
  );
};

const Laboratorio = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <Cientifico x={240} pelo="#2c2a4e" fase={0} />
      <Cientifico x={840} pelo="#c8503c" fase={2} />
      <g transform={`translate(520 1480) scale(${rebote(f, 0, 10)})`}>
        <Dormido sensores />
        <g transform="translate(350 -50)">
          <rect x={-110} y={-100} width={230} height={170} rx={20} fill={T} />
          <path d={Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'}${-95 + i * 5} ${-15 + Math.sin((i + f) / 2) * 20 * (i % 7 === 0 ? 2 : 1)}`).join(' ')} fill="none" stroke="#7dffa8" strokeWidth={7} />
        </g>
      </g>
    </>
  );
};

const Espera = () => {
  const f = useCurrentFrame(); // empieza en 2,3 s
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      {[[250, 1300, 26], [330, 1200, 40]].map(([x, y, r], i) => <circle key={y} cx={x} cy={y} r={r * rebote(f, i * 4, 8)} fill="#fff" {...raya} />)}
      <g transform={`translate(590 870) scale(${rebote(f, 8, 14)}) rotate(${Math.sin(f / 9) * 3})`}>
        <path d="M-330 100 C-470 40 -430 -200 -270 -190 C-260 -340 -20 -380 60 -270 C180 -360 380 -270 340 -140 C480 -110 470 110 330 140 C330 270 120 300 40 220 C-60 320 -280 270 -250 160 C-280 170 -320 150 -330 100 Z" fill="#fff" {...raya} strokeWidth={12} />
        <circle cx={-175} cy={-30} r={90} fill="#e5484d" {...raya} />
        <circle cx={-175} cy={-30} r={65} fill="#fff" {...raya} />
        <path d="M-175 -80 V-30 L-145 -5" fill="none" {...raya} strokeWidth={12} />
        <text x={110} y={25} textAnchor="middle" fontFamily="Anton" fontSize={165} fill={T}>6:00</text>
        {f >= 54 ? <ellipse cx={110} cy={-35} rx={170} ry={115} fill="none" stroke="#e5484d" strokeWidth={18} strokeDasharray={940} strokeDashoffset={940 * (1 - tramo(f, 54, 66))} /> : null}
      </g>
      <g transform="translate(450 1500)"><Dormido /></g>
    </>
  );
};

const X0 = 130;
const ANTES = 560; // una hora antes de despertar
const FIN = 930;
const curva = `M${X0} 1420 C300 1430 420 1420 ${ANTES} 1400 C700 1370 820 1180 ${FIN} 860`;

const Grafica = () => {
  const f = useCurrentFrame(); // empieza en 4,6 s
  const dibuja = tramo(f, 8, 105);
  const marca = 60; // "empezó"
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10)}) translate(-540 -1150)`}>
        <rect x={60} y={680} width={960} height={920} rx={45} fill="#fff" {...raya} strokeWidth={12} />
        <text x={540} y={790} textAnchor="middle" fontFamily="Anton" fontSize={72} fill={T}>HORMONA DEL ESTRÉS</text>
        <path d={`M${X0} 840 V1470 H980`} fill="none" {...raya} strokeWidth={10} />
        <path d={curva} fill="none" stroke="#e5484d" strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dibuja} />
        {f >= marca ? (
          <g opacity={tramo(f, marca, marca + 8)}>
            <line x1={ANTES} x2={ANTES} y1={880} y2={1470} stroke="#6c7bea" strokeWidth={10} strokeDasharray="22 18" />
            <circle cx={ANTES} cy={1400} r={26 + Math.sin(f / 3) * 6} fill="#ffd23f" {...raya} />
          </g>
        ) : null}
        <text x={FIN - 90} y={1550} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={T}>DESPERTAR ⏰</text>
        {f >= marca ? <text x={ANTES - 50} y={1550} textAnchor="middle" fontFamily="Anton" fontSize={52} fill="#6c7bea">1 HORA ANTES</text> : null}
        <g transform={`translate(${ANTES + 20} 1000)`}>
          {f >= 82 ? (
            <g transform={`scale(${rebote(f, 82, 12)})`}>
              <circle r={75} fill="#ffd23f" {...raya} />
              <Ojo x={-27} y={-14} r={20} />
              <Ojo x={27} y={-14} r={20} />
              <ellipse cy={34} rx={20} ry={24} fill="#7a2c3a" {...raya} strokeWidth={6} />
            </g>
          ) : null}
        </g>
      </g>
    </>
  );
};

const PLANOS = [[Laboratorio, 0, 69], [Espera, 69, 138], [Grafica, 138, 252]] as const;

export const Escena4 = () => {
  return (
    <AbsoluteFill style={{backgroundColor: T}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {PLANOS.map(([Plano, a, b]) => (
          <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
        ))}
      </svg>
      <Rotulos bloques={BLOQUES} />
      <Audio src={staticFile('clips/porque4.wav')} />
    </AbsoluteFill>
  );
};
