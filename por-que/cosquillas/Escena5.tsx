import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Brazo, Cara, Pluma} from '../hipo/Escena5';

// Segundos sacados del audio, a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Así', 0.2], ['que', 0.76], ['la', 1.0], ['próxima', 1.08], ['vez', 1.64]],
  [['que', 1.88], ['alguien', 1.96], ['te', 2.36], ['haga', 2.52], ['cosquillas,', 2.76]],
  [['recuerda:', 3.56]],
  [['¡no', 4.44], ['es', 4.76], ['solamente', 4.92], ['tu', 5.32], ['piel', 5.56]],
  [['la', 5.96], ['que', 6.12], ['reacciona,', 6.2]],
  [['es', 7.0], ['tu', 7.24], ['cerebro', 7.48], ['interpretando', 8.04]],
  [['cada', 8.92], ['pequeño', 9.24], ['contacto!', 9.8]],
  [['Y', 10.52], ['ahora', 10.84], ['dime…', 11.24]],
  [['¿cuál', 11.64], ['es', 12.12], ['la', 12.28], ['parte', 12.36]],
  [['de', 12.68], ['tu', 12.76], ['cuerpo', 13.0]],
  [['donde', 13.4], ['tienes', 13.72], ['más', 14.2], ['cosquillas?', 14.44]],
];

const Letrero = ({texto, x = 540, y, desde, color = '#ffd23f', ancho = 620}: {readonly texto: string; readonly x?: number; readonly y: number; readonly desde: number; readonly color?: string; readonly ancho?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(-3) scale(${rebote(f, desde, 10)})`}>
      <rect x={-ancho / 2} y={-90} width={ancho} height={180} rx={45} fill={color} {...raya} strokeWidth={14} />
      <text y={42} textAnchor="middle" fontFamily="Anton" fontSize={ancho < 400 ? 84 : 105} fill={T}>{texto}</text>
    </g>
  );
};

/** Alguien le hace cosquillas con la pluma y él se ríe. */
const ProximaVez = () => {
  const f = useCurrentFrame();
  const rie = f >= 60; // «cosquillas»
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(${540 + (rie ? Math.sin(f * 1.5) * 14 : 0)} 1150) rotate(${rie ? Math.sin(f / 4) * 6 : 0}) scale(${rebote(f, 0, 12) * 0.82})`}>
        <Cara risa={rie} />
      </g>
      <g transform={`translate(${tramo(f, 20, 58, 1200, 660)} 1540)`}>
        <g transform={`translate(396 -336) rotate(${Math.sin(f * 1.3) * (rie ? 11 : 4)}) rotate(180) scale(1.2)`}>
          <Pluma />
        </g>
      </g>
      <Letrero texto="RECUERDA" y={760} desde={101} color="#fff" />
    </>
  );
};

const Tachado = () => {
  const f = useCurrentFrame(); // empieza en 4,3 s
  const no = tramo(f, 8, 18, 0, 1);
  return (
    <>
      <Fondo color="#e5684d" rayo="#ee7a5c" />
      <g transform={`translate(0 ${tramo(f, 0, 12, 700, 0)})`}>
        <path d="M-40 1260 Q270 1160 540 1230 T1120 1200 V1960 H-40 Z" fill="#f2b48a" {...raya} strokeWidth={16} />
        {[190, 540, 890].map((x, i) => (
          <g key={x} transform={`translate(${x} 1440) scale(${1 + (f >= 40 ? Math.abs(Math.sin(f / 4 + i)) * 0.25 : 0)})`}>
            <path d="M0 30 V130 M0 60 L-60 10 M0 60 L60 10" stroke="#7a4fc9" strokeWidth={24} strokeLinecap="round" fill="none" />
            <circle r={45} fill="#ffd23f" {...raya} strokeWidth={12} />
          </g>
        ))}
      </g>
      {no > 0 ? <path d={`M200 760 L${200 + 680 * no} ${760 + 400 * no} M880 760 L${880 - 680 * no} ${760 + 400 * no}`} stroke="#fff" strokeWidth={90} strokeLinecap="round" /> : null}
      <Letrero texto="NO SOLO LA PIEL" y={1780} desde={22} ancho={860} />
    </>
  );
};

const Interpreta = () => {
  const f = useCurrentFrame(); // empieza en 6,9 s
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 ${1000 + Math.sin(f / 7) * 16}) scale(${rebote(f, 0, 12) * 0.9})`}>
        <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
        <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
        <Ojo x={-85} y={0} r={54} dx={Math.sin(f / 6) * 20} />
        <Ojo x={85} y={0} r={54} dx={Math.sin(f / 6) * 20} />
        <path d="M-70 120 Q0 180 70 120" fill="none" {...raya} strokeWidth={14} />
      </g>
      {[150, 400, 680, 930].map((x, i) => {
        const u = ((f + i * 13) % 45) / 45; // señales que suben al cerebro
        return <circle key={x} cx={x + (540 - x) * u} cy={1900 - u * 640} r={34} fill="#ffd23f" {...raya} strokeWidth={10} />;
      })}
      <Letrero texto="CADA CONTACTO" y={1750} desde={60} ancho={820} />
    </>
  );
};

/** Pregunta final: señala las zonas del cuerpo. */
const Dime = () => {
  const f = useCurrentFrame(); // empieza en 10,4 s
  const zonas = [
    {x: -340, y: 330, dx: -160, dy: 400, texto: 'AXILAS', desde: 42},
    {x: 340, y: 520, dx: 150, dy: 560, texto: 'COSTILLAS', desde: 58},
    {x: -340, y: 880, dx: -60, dy: 720, texto: 'BARRIGA', desde: 74},
    {x: 340, y: 1000, dx: 120, dy: 870, texto: 'PIES', desde: 90},
  ];
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 ${930 + Math.sin(f / 8) * 8}) scale(${rebote(f, 0, 10) * 0.74})`}>
        <path d="M-150 880 L-185 1130 M150 880 L185 1130" stroke={T} strokeWidth={130} strokeLinecap="round" />
        <path d="M-150 880 L-185 1130 M150 880 L185 1130" stroke="#4a5a75" strokeWidth={100} strokeLinecap="round" />
        <Cara risa={f >= 130} />
        <Brazo d="M-215 390 Q-400 560 -330 760" manga="#7cc95a" mano={[-330, 760]} />
        <Brazo d="M215 390 Q400 560 330 760" manga="#7cc95a" mano={[330, 760]} />
        {zonas.map((z) => f >= z.desde ? (
          <circle key={z.texto} cx={z.dx} cy={z.dy} r={55 * (1 + Math.abs(Math.sin(f / 4)) * 0.35)} fill="#ffd23f" opacity={0.85} stroke="#fff" strokeWidth={12} />
        ) : null)}
      </g>
      {zonas.map((z) => (
        <Letrero key={z.texto} texto={z.texto} x={540 + z.x} y={930 + z.y * 0.74} desde={z.desde} ancho={370} color="#fff" />
      ))}
      <Letrero texto="¡COMENTA!" y={650} desde={105} ancho={600} />
    </>
  );
};

const PLANOS = [[ProximaVez, 0, 130], [Tachado, 130, 207], [Interpreta, 207, 312], [Dime, 312, 459]] as const;

export const Escena5 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/cosq5.wav')} />
  </AbsoluteFill>
);
