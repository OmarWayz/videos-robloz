import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Brazo, Cara, Pluma} from '../hipo/Escena5';

// Segundos sacados del audio, a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['¿Pero', 0.2], ['por', 0.44], ['qué', 0.84], ['no', 1.16], ['puedes', 1.24]],
  [['hacerte', 1.56], ['cosquillas', 1.96], ['tú', 2.52], ['mismo?', 2.84]],
  [['Porque', 3.24], ['tu', 3.72], ['cerebro', 3.88], ['es', 4.44], ['capaz', 4.6]],
  [['de', 4.92], ['anticipar', 5.0], ['tus', 5.72], ['propios', 5.96], ['movimientos.', 6.44]],
  [['Sabe', 7.32], ['dónde', 7.88], ['y', 8.36], ['cuándo', 8.44]],
  [['vas', 8.92], ['a', 9.16], ['tocarte,', 9.32]],
  [['así', 9.96], ['que', 10.36], ['reduce', 10.6], ['la', 11.08], ['sorpresa', 11.24]],
  [['y,', 11.88], ['con', 12.04], ['ella,', 12.2]],
  [['la', 12.6], ['sensación', 12.76], ['de', 13.32], ['cosquillas.', 13.4]],
];

const Letrero = ({texto, x = 540, y, desde, color = '#ffd23f', ancho = 620}: {readonly texto: string; readonly x?: number; readonly y: number; readonly desde: number; readonly color?: string; readonly ancho?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(-3) scale(${rebote(f, desde, 10)})`}>
      <rect x={-ancho / 2} y={-90} width={ancho} height={180} rx={45} fill={color} {...raya} strokeWidth={14} />
      <text y={45} textAnchor="middle" fontFamily="Anton" fontSize={112} fill={T}>{texto}</text>
    </g>
  );
};

/** Su propio brazo con la pluma, moviéndose. */
const Propio = ({x, y}: {readonly x: number; readonly y: number}) => (
  <>
    <Brazo d={`M-215 390 Q-470 720 ${x} ${y}`} manga="#7cc95a" mano={[x, y]} />
    <g transform={`translate(${x + 35} ${y - 30})`}>
      <Pluma />
    </g>
  </>
);

const Pregunta = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#4a5a75" rayo="#556685" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * 0.2 + 0.8 + tramo(f, 0, 93, 0, 0.08)})`}>
        <Cara risa={false} />
        <Propio x={-175 + Math.sin(f * 0.8) * 40} y={640 + Math.cos(f * 0.8) * 18} />
      </g>
      <Letrero texto="¿TÚ MISMO?" y={800} desde={70} />
    </>
  );
};

const Cerebro = ({children}: {readonly children?: React.ReactNode}) => (
  <g>
    <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
    <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
    {children}
  </g>
);

/** El cerebro ve por adelantado por dónde va a pasar la pluma. */
const Anticipa = () => {
  const f = useCurrentFrame(); // empieza en 3,1 s
  const ve = f >= 57; // «anticipar»
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 ${950 + Math.sin(f / 8) * 14}) scale(${rebote(f, 0, 12) * 0.85})`}>
        <Cerebro>
          <Ojo x={-85} y={0} r={54} dx={ve ? Math.sin(f / 5) * 20 : 0} />
          <Ojo x={85} y={0} r={54} dx={ve ? Math.sin(f / 5) * 20 : 0} />
          <path d="M-70 120 Q0 170 70 120" fill="none" {...raya} strokeWidth={14} />
        </Cerebro>
      </g>
      {ve ? (
        <>
          <path d="M180 1620 Q430 1380 560 1560 T920 1480" fill="none" stroke="#fff" strokeWidth={18} strokeDasharray="36 34" strokeDashoffset={-f * 5} strokeLinecap="round" />
          {[0.35, 0.18, 0].map((antes, i) => {
            const u = Math.max(0, ((f - 57) / 70) - antes + 0.35) % 1;
            return (
              <g key={i} transform={`translate(${180 + u * 700} ${1600 - Math.sin(u * Math.PI * 2) * 130}) scale(0.8)`} opacity={1 - antes * 2}>
                <Pluma />
              </g>
            );
          })}
        </>
      ) : null}
      <Letrero texto="LO ANTICIPA" y={1830} desde={60} ancho={680} />
    </>
  );
};

const Reloj = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <circle r={130} fill="#fff" {...raya} strokeWidth={14} />
      <path d="M0 0 V-85" stroke={T} strokeWidth={18} strokeLinecap="round" transform={`rotate(${f * 9})`} />
      <path d="M0 0 V-55" stroke="#e5484d" strokeWidth={22} strokeLinecap="round" transform={`rotate(${f * 1.5})`} />
      <circle r={16} fill={T} />
    </g>
  );
};

const DondeCuando = () => {
  const f = useCurrentFrame(); // empieza en 7,2 s
  const toca = f >= 64; // «tocarte»
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1250) scale(${rebote(f, 0, 10) * 0.2 + 0.72})`}>
        <Cara risa={false} />
        <g transform={`translate(-120 520) scale(${rebote(f, 20, 10)})`}>
          {[110, 65, 22].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#fff' : '#e5484d'} {...raya} strokeWidth={10} />)}
        </g>
        <Propio x={toca ? tramo(f, 64, 74, -420, -150) + Math.sin(f) * 20 : -420} y={toca ? 540 : 620} />
      </g>
      {f >= 20 ? (
        <g transform={`translate(930 1030) scale(${rebote(f, 34, 10)})`}>
          <Reloj />
        </g>
      ) : null}
      <Letrero texto="DÓNDE" x={300} y={760} desde={20} ancho={420} />
      <Letrero texto="CUÁNDO" x={780} y={760} desde={38} ancho={440} color="#fff" />
    </>
  );
};

const Medidor = ({y, texto, nivel, color}: {readonly y: number; readonly texto: string; readonly nivel: number; readonly color: string}) => (
  <g transform={`translate(110 ${y})`}>
    <text y={-30} fontFamily="Anton" fontSize={92} fill="#fff" stroke={T} strokeWidth={18} paintOrder="stroke">{texto}</text>
    <rect width={860} height={110} rx={55} fill="#fff" {...raya} strokeWidth={14} />
    <rect x={10} y={10} width={Math.max(90, 840 * nivel)} height={90} rx={45} fill={color} />
  </g>
);

const Baja = () => {
  const f = useCurrentFrame(); // empieza en 10,0 s
  const sorpresa = tramo(f, 18, 50, 0.95, 0.12); // «reduce la sorpresa»
  const cosquillas = tramo(f, 82, 112, 0.95, 0.12); // «sensación»
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 1000) scale(${rebote(f, 0, 10) * 0.62})`}>
        <Cara risa={false} cuerpo={false} />
      </g>
      <g transform={`translate(0 ${tramo(f, 0, 12, 900, 0)})`}>
        <Medidor y={1360} texto="SORPRESA" nivel={sorpresa} color="#ffd23f" />
        <Medidor y={1660} texto="COSQUILLAS" nivel={cosquillas} color="#ff7a2f" />
      </g>
    </>
  );
};

const PLANOS = [[Pregunta, 0, 93], [Anticipa, 93, 216], [DondeCuando, 216, 300], [Baja, 300, 426]] as const;

export const Escena3 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/cosq3.wav')} />
  </AbsoluteFill>
);
