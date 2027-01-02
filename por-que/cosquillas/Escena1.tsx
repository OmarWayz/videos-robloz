import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Brazo, Cara, Pluma} from '../hipo/Escena5';

// Segundos sacados del audio, a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['¿Alguna', 0.2], ['vez', 0.68], ['te', 0.84], ['has', 0.92], ['preguntado', 1.16]],
  [['por', 1.56], ['qué', 1.8], ['no', 2.1], ['puedes', 2.2], ['evitar', 2.52], ['reírte', 2.92]],
  [['cuando', 3.4], ['alguien', 3.64], ['te', 4.12], ['hace', 4.2], ['cosquillas?', 4.44]],
  [['¿Y', 5.24], ['por', 5.48], ['qué,', 5.64], ['sin', 6.12], ['embargo,', 6.36]],
  [['no', 7.0], ['puedes', 7.16], ['hacerte', 7.56], ['cosquillas', 7.96], ['a', 8.68], ['ti', 8.76], ['mismo?', 9.08]],
  [['La', 9.88], ['respuesta', 10.2], ['está', 10.84], ['en', 11.08], ['tu', 11.24], ['cerebro.', 11.48]],
];

const Grande = ({x, y, talla, texto, desde, color = '#ffd23f'}: {readonly x: number; readonly y: number; readonly talla: number; readonly texto: string; readonly desde: number; readonly color?: string}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={talla * rebote(f, desde, 10)} fill={color} stroke={T} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke" transform={`rotate(${Math.sin((f + desde) / 5) * 10} ${x} ${y - talla / 3})`}>{texto}</text>
  );
};

const Duda = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(540 ${1150 + Math.sin(f / 8) * 10}) scale(${rebote(f, 0, 10) * 0.3 + 0.7 + tramo(f, 0, 80, 0, 0.08)})`}>
        <Cara risa={false} />
      </g>
      <g transform={`translate(${tramo(f, 40, 80, 1350, 880)} 1560)`}>
        <Pluma />
      </g>
      <Grande x={190} y={900} talla={220} texto="?" desde={12} />
      <Grande x={890} y={830} talla={260} texto="?" desde={34} />
    </>
  );
};

const Risa = () => {
  const f = useCurrentFrame(); // empieza en 2,7 s
  const ya = f >= 8; // «reírte»
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * 0.2 + 0.88})`}>
        <Cara risa={ya} />
      </g>
      <g transform={`translate(${tramo(f, 0, 10, 900, 720) + (ya ? Math.sin(f * 1.2) * 45 : 0)} ${1500 + (ya ? Math.cos(f * 1.2) * 25 : 0)})`}>
        <Brazo d="M560 380 Q300 300 -40 50" manga="#e5484d" mano={[-40, 45]} />
        <Pluma />
      </g>
      <Grande x={200} y={860} talla={150} texto="¡JA!" desde={10} />
      <Grande x={880} y={900} talla={170} texto="¡JA!" desde={22} />
      <Grande x={170} y={1400} talla={190} texto="¡JA!" desde={36} />
      <Grande x={900} y={1250} talla={150} texto="¡JA!" desde={52} />
    </>
  );
};

const Solo = () => {
  const f = useCurrentFrame(); // empieza en 5,2 s
  const x = -175 + Math.sin(f * 0.8) * 40;
  const y = 640 + Math.cos(f * 0.8) * 18;
  return (
    <>
      <Fondo color="#4a5a75" rayo="#556685" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * 0.2 + 0.8 + tramo(f, 0, 139, 0, 0.1)})`}>
        <Cara risa={false} />
        <Brazo d={`M-215 390 Q-470 720 ${x} ${y}`} manga="#7cc95a" mano={[x, y]} />
        <g transform={`translate(${x + 35} ${y - 30})`}>
          <Pluma />
        </g>
      </g>
      <g transform={`translate(540 800) rotate(-3) scale(${rebote(f, 50, 10) * 0.85})`}>
        <rect x={-330} y={-95} width={660} height={190} rx={45} fill="#ffd23f" {...raya} strokeWidth={14} />
        <text y={45} textAnchor="middle" fontFamily="Anton" fontSize={120} fill={T}>TÚ MISMO</text>
      </g>
      <Grande x={890} y={960} talla={190} texto="…" desde={80} color="#fff" />
      <Grande x={540} y={1840} talla={200} texto="¡NADA!" desde={115} color="#fff" />
    </>
  );
};

const Cerebro = () => {
  const f = useCurrentFrame(); // empieza en 9,9 s
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 ${1300 + Math.sin(f / 7) * 16}) scale(${rebote(f, 0, 12) * (0.95 + tramo(f, 40, 55, 0, 0.18))})`}>
        <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
        <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
        <Ojo x={-85} y={0} r={52} dx={0} />
        <Ojo x={85} y={0} r={52} dx={0} />
        <path d="M-70 110 Q0 180 70 110" fill="none" {...raya} strokeWidth={14} />
      </g>
      <g transform={`translate(540 770) scale(${rebote(f, 36, 10) * 1.15})`}>
        {Array.from({length: 8}, (_, i) => <path key={i} d="M0 -150 V-205" transform={`rotate(${i * 45 + 22})`} stroke="#fff" strokeWidth={22} strokeLinecap="round" />)}
        <path d="M-50 70 C-50 30 -105 5 -105 -45 C-105 -105 -58 -130 0 -130 C58 -130 105 -105 105 -45 C105 5 50 30 50 70 Z" fill="#ffd23f" {...raya} strokeWidth={14} />
        <rect x={-52} y={70} width={104} height={62} rx={16} fill="#c9c9d6" {...raya} strokeWidth={14} />
      </g>
    </>
  );
};

const PLANOS = [[Duda, 0, 80], [Risa, 80, 157], [Solo, 157, 296], [Cerebro, 296, 363]] as const;

export const Escena1 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/cosq1.wav')} />
  </AbsoluteFill>
);
