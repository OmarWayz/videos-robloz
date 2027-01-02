import {AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from './comun';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['No', 0.2], ['es', 0.52], ['magia.', 0.68]],
  [['Tu', 1.16], ['cuerpo', 1.4], ['tiene', 1.72]],
  [['un', 2.12], ['reloj', 2.28], ['interno.', 2.68]],
  [['Si', 3.32], ['te', 3.56], ['acuestas', 3.72]],
  [['y', 4.28], ['te', 4.36], ['levantas', 4.52]],
  [['casi', 5.0], ['siempre', 5.24]],
  [['a', 5.56], ['la', 5.72], ['misma', 5.8], ['hora,', 6.12]],
  [['aprende', 6.52], ['tu', 7.08], ['horario.', 7.32]],
];

export const Fondo = ({color, rayo}: {readonly color: string; readonly rayo: string}) => {
  const f = useCurrentFrame();
  return (
    <>
      <rect width={1080} height={1920} fill={color} />
      <g transform={`translate(540 1100) rotate(${f * 0.35})`}>
        {Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-220 -1700 L220 -1700 Z" transform={`rotate(${i * 30})`} fill={rayo} />)}
      </g>
    </>
  );
};

export const Ojo = ({x, y, dx = 0, r = 34}: {readonly x: number; readonly y: number; readonly dx?: number; readonly r?: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={r} ry={r * 1.15} fill="#fff" stroke={T} strokeWidth={7} />
    <circle cx={dx} cy={4} r={r * 0.42} fill={T} />
  </g>
);

const Magia = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 1180) scale(${rebote(f, 0, 9)}) rotate(${Math.sin(f / 5) * 4})`}>
        <path d="M-190 -250 L-165 170 Q0 225 165 170 L190 -250 Z" fill="#2c2a4e" {...raya} strokeWidth={12} />
        <path d="M-175 40 Q0 95 175 40 L170 110 Q0 165 -170 110 Z" fill="#e5484d" {...raya} />
        <ellipse cy={-250} rx={290} ry={75} fill="#3a3766" {...raya} strokeWidth={12} />
        <ellipse cy={-255} rx={180} ry={42} fill={T} />
        <g transform="translate(260 -360) rotate(35)">
          <rect x={-18} y={-180} width={36} height={340} rx={16} fill={T} />
          <rect x={-18} y={-180} width={36} height={80} rx={16} fill="#fff" {...raya} />
        </g>
        {Array.from({length: 7}, (_, i) => <text key={i} x={-260 + i * 85} y={-380 - ((f * 6 + i * 47) % 140)} fontSize={50 + (i % 3) * 22} fill="#ffd23f">✦</text>)}
      </g>
      {f >= 16 ? (
        <g transform={`translate(540 1150) scale(${tramo(f, 16, 23, 2.4, 1)})`} opacity={tramo(f, 16, 19)}>
          <path d="M-330 -330 L330 330 M330 -330 L-330 330" stroke={T} strokeWidth={130} strokeLinecap="round" />
          <path d="M-330 -330 L330 330 M330 -330 L-330 330" stroke="#ff4d57" strokeWidth={95} strokeLinecap="round" />
        </g>
      ) : null}
    </>
  );
};

const Reloj = ({r, vel}: {readonly r: number; readonly vel: number}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <circle r={r} fill="#fff" {...raya} strokeWidth={12} />
      {Array.from({length: 12}, (_, i) => <line key={i} y1={-r * 0.86} y2={-r * 0.72} stroke={T} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <line y2={-r * 0.48} stroke={T} strokeWidth={18} strokeLinecap="round" transform={`rotate(${f * vel})`} />
      <line y2={-r * 0.7} stroke="#e5484d" strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * vel * 12})`} />
      <circle r={14} fill={T} />
    </g>
  );
};

const Cuerpo = () => {
  const f = useCurrentFrame(); // empieza en 1,05 s
  const dentro = rebote(f, 34, 14);
  const latido = 1 + Math.max(0, Math.sin(f / 4)) * 0.04;
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 0) scale(${rebote(f, 0, 10) * 0.3 + 0.7} 1)`}>
        <path d="M-330 1960 Q-330 1130 0 1110 Q330 1130 330 1960 Z" fill="#6c7bea" {...raya} strokeWidth={12} />
        <circle cy={880} r={245} fill="#f2b48a" {...raya} strokeWidth={12} />
        <path d="M-245 860 C-280 590 20 540 170 670 C260 720 245 820 235 850 C150 730 60 800 -30 700 C-80 790 -170 760 -245 860 Z" fill="#5a3825" {...raya} />
        <Ojo x={-85} y={890} dx={f > 30 ? 0 : 10} />
        <Ojo x={85} y={890} dx={f > 30 ? 0 : 10} />
        <path d="M-60 995 Q0 1045 60 995" fill="none" {...raya} />
      </g>
      <g transform={`translate(540 1420) scale(${dentro * latido})`}>
        <circle r={285} fill="#ffd23f" opacity={0.45 + 0.25 * Math.sin(f / 4)} />
        <Reloj r={225} vel={4} />
      </g>
      {f >= 48 ? [0, 1, 2].map((i) => {
        const u = ((f - 48 + i * 10) % 30) / 30;
        return <circle key={i} cx={540} cy={1420} r={240 + u * 240} fill="none" stroke="#fff" strokeWidth={10} opacity={1 - u} />;
      }) : null}
    </>
  );
};

const DIAS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];

const Horario = () => {
  const f = useCurrentFrame(); // empieza en 3,23 s
  const deDia = tramo(f, 34, 48); // "y te levantas"
  return (
    <>
      <Fondo color={deDia > 0.5 ? '#4aa8ee' : '#2d3275'} rayo={deDia > 0.5 ? '#63b8f5' : '#383e88'} />
      <g transform={`translate(540 680) rotate(${tramo(f, 34, 50, 0, 180)})`}>
        <g transform={`translate(0 0) rotate(${-tramo(f, 34, 50, 0, 180)})`}>
          {deDia < 0.5 ? (
            <path d="M-20 -140 a140 140 0 1 0 140 200 a112 112 0 1 1 -140 -200 Z" fill="#ffe08a" {...raya} strokeWidth={12} />
          ) : (
            <g>
              {Array.from({length: 10}, (_, i) => <line key={i} y1={-165} y2={-215} stroke="#ffd23f" strokeWidth={24} strokeLinecap="round" transform={`rotate(${i * 36 + f})`} />)}
              <circle r={135} fill="#ffd23f" {...raya} strokeWidth={12} />
              <Ojo x={-45} y={-15} r={24} />
              <Ojo x={45} y={-15} r={24} />
              <path d="M-45 50 Q0 95 45 50" fill="none" {...raya} />
            </g>
          )}
        </g>
      </g>
      <g transform={`translate(540 1300) scale(${rebote(f, 0, 12)})`}>
        <rect x={-470} y={-350} width={940} height={700} rx={40} fill="#fff" {...raya} strokeWidth={12} />
        <path d="M-470 -310 q0 -40 40 -40 H430 q40 0 40 40 V-215 H-470 Z" fill="#e5484d" {...raya} />
        <text y={-250} textAnchor="middle" fontFamily="Anton" fontSize={70} fill="#fff">MI SEMANA</text>
        {DIAS.map((d, i) => {
          const x = -390 + (i % 4) * 228 + (i > 3 ? 114 : 0);
          const y = i > 3 ? 140 : -110;
          const s = rebote(f, 14 + i * 9, 9);
          return (
            <g key={d} transform={`translate(${x + 48} ${y})`}>
              <rect x={-100} y={-75} width={200} height={215} rx={22} fill="#eef0ff" {...raya} strokeWidth={6} />
              <text y={-10} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={T}>{d}</text>
              <g transform={`translate(0 70) scale(${s})`}>
                <rect x={-85} y={-42} width={170} height={84} rx={18} fill={deDia > 0.5 ? '#ffd23f' : '#6c7bea'} {...raya} strokeWidth={6} />
                <text y={24} textAnchor="middle" fontFamily="Anton" fontSize={62} fill={T}>{deDia > 0.5 ? '7:00' : '23:00'}</text>
              </g>
            </g>
          );
        })}
      </g>
    </>
  );
};

const Aprende = () => {
  const f = useCurrentFrame(); // empieza en 6,45 s
  const salto = Math.abs(Math.sin(f / 7)) * 30;
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      <g transform={`translate(540 ${1180 - salto}) scale(${rebote(f, 0, 12)})`}>
        <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
        <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0 M-250 150 C-180 100 -130 150 -150 200 M260 140 C190 100 140 150 160 210" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
        <Ojo x={-80} y={10} r={42} />
        <Ojo x={80} y={10} r={42} />
        <path d="M-70 110 Q0 180 70 110 Z" fill="#7a2c3a" {...raya} />
        {/* birrete */}
        <g transform="translate(0 -320) rotate(-6)">
          <path d="M-130 20 V90 Q0 140 130 90 V20 Z" fill="#2c2a4e" {...raya} />
          <path d="M0 -80 L270 10 L0 100 L-270 10 Z" fill="#3a3766" {...raya} />
          <path d={`M0 10 L200 30 V${130 + Math.sin(f / 4) * 14}`} fill="none" stroke="#ffd23f" strokeWidth={14} strokeLinecap="round" />
        </g>
        {/* libreta con el horario */}
        <g transform="translate(0 370) rotate(4)">
          <rect x={-220} y={-90} width={440} height={190} rx={24} fill="#fff" {...raya} />
          <text y={30} textAnchor="middle" fontFamily="Anton" fontSize={86} fill={T}>⏰ 7:00 ✔</text>
        </g>
      </g>
      {Array.from({length: 22}, (_, i) => (
        <rect key={i} x={random(`cx${i}`) * 1060} y={((random(`cy${i}`) * 1900 + f * (9 + (i % 5) * 2)) % 1950) - 30} width={22} height={34} rx={5} transform={undefined} fill={['#ffd23f', '#6c7bea', '#7dffa8', '#fff'][i % 4]} stroke={T} strokeWidth={4} />
      ))}
    </>
  );
};

const PLANOS = [[Magia, 0, 32], [Cuerpo, 32, 97], [Horario, 97, 193], [Aprende, 193, 249]] as const;

export const Escena2 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/porque2.wav')} />
  </AbsoluteFill>
);
