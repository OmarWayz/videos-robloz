import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo} from '../Escena2';
import {Brazo, Cara, Pluma} from '../hipo/Escena5';

// Segundos sacados del audio, a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Y', 0.2], ['todavía', 0.6], ['hay', 1.08], ['algo', 1.4]],
  [['más', 1.72], ['interesante…', 2.04]],
  [['Existen', 3.0], ['dos', 3.64], ['tipos', 3.88], ['principales', 4.28]],
  [['de', 5.0], ['cosquillas:', 5.08]],
  [['unas,', 6.04]],
  [['con', 6.68], ['un', 6.92], ['roce', 7.08], ['muy', 7.56], ['ligero,', 7.8]],
  [['producen', 8.44], ['picor', 9.0]],
  [['y', 9.48], ['ganas', 9.56], ['de', 10.04], ['rascarse;', 10.2]],
  [['otras,', 11.16], ['con', 11.88], ['más', 12.04], ['presión', 12.2]],
  [['en', 12.68], ['zonas', 12.76], ['como', 13.32], ['las', 13.48], ['costillas', 13.56]],
  [['o', 14.2], ['las', 14.36], ['axilas,', 14.44]],
  [['provocan', 15.24], ['carcajadas.', 15.8]],
  [['Los', 17.0], ['científicos', 17.24], ['creen', 18.04], ['que', 18.44]],
  [['las', 18.6], ['cosquillas', 18.68], ['también', 19.32], ['podrían', 19.88]],
  [['tener', 20.36], ['una', 20.68], ['función', 20.84], ['relacionada', 21.24]],
  [['con', 21.88], ['la', 22.04], ['defensa', 22.2], ['del', 22.68], ['cuerpo', 22.76]],
  [['y', 23.32], ['las', 23.4], ['relaciones', 23.56], ['sociales.', 24.12]],
];

const PIEL = '#f2b48a';

const Letrero = ({texto, x = 540, y, desde, color = '#ffd23f', ancho = 620, talla = 112}: {readonly texto: string; readonly x?: number; readonly y: number; readonly desde: number; readonly color?: string; readonly ancho?: number; readonly talla?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(-3) scale(${rebote(f, desde, 10)})`}>
      <rect x={-ancho / 2} y={-90} width={ancho} height={180} rx={45} fill={color} {...raya} strokeWidth={14} />
      <text y={talla * 0.4} textAnchor="middle" fontFamily="Anton" fontSize={talla} fill={T}>{texto}</text>
    </g>
  );
};

const Algo = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 1200) scale(${rebote(f, 0, 12) * (1 + tramo(f, 10, 90, 0, 0.15))})`}>
        <Cara risa={false} />
      </g>
      {[[190, 900, 12], [890, 840, 30], [900, 1500, 55]].map(([x, y, d]) => (
        <text key={d} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={230 * rebote(f, d, 10)} fill="#ffd23f" stroke={T} strokeWidth={24} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 5) * 12} ${x} ${y - 80})`}>!</text>
      ))}
    </>
  );
};

const Dos = () => {
  const f = useCurrentFrame(); // empieza en 3,0 s
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 960) scale(${rebote(f, 14, 12)}) rotate(${Math.sin(f / 7) * 5})`}>
        <text y={190} textAnchor="middle" fontFamily="Anton" fontSize={560} fill="#ffd23f" stroke={T} strokeWidth={46} strokeLinejoin="round" paintOrder="stroke">2</text>
      </g>
      <Letrero texto="LIGERAS" x={300} y={1520} desde={40} ancho={440} color="#fff" talla={105} />
      <Letrero texto="FUERTES" x={780} y={1600} desde={55} ancho={440} color="#ff7a2f" talla={105} />
    </>
  );
};

const Picor = () => {
  const f = useCurrentFrame(); // empieza en 5,9 s
  const roza = f >= 30; // «roce»
  const rasca = f >= 114; // «rascarse»
  const y = 560 + Math.sin(f * 1.1) * 70;
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(${540 + (rasca ? Math.sin(f * 2.2) * 8 : 0)} 1150) scale(${rebote(f, 0, 10) * 0.2 + 0.8})`}>
        <Cara risa={false} />
        {rasca ? <Brazo d={`M215 390 Q470 700 ${70 + Math.sin(f * 1.1) * 25} ${y}`} manga="#7cc95a" mano={[70 + Math.sin(f * 1.1) * 25, y]} /> : null}
        {roza && !rasca ? (
          <g transform={`translate(${-80 + Math.sin(f / 3) * 90} 560) scale(-1 1)`}>
            <Pluma />
          </g>
        ) : null}
        {f >= 78 ? [[-180, 460], [170, 520], [-90, 700], [150, 330]].map(([x, py], i) => (
          <path key={i} d="M-30 -30 L-8 -6 M30 -30 L8 -6 M0 20 V52" transform={`translate(${x} ${py}) scale(${rebote(f, 78 + i * 5, 8) * (1 + Math.sin(f + i) * 0.2)})`} stroke="#ffd23f" strokeWidth={18} strokeLinecap="round" />
        )) : null}
      </g>
      <Letrero texto="1 · PICOR" y={780} desde={8} ancho={640} />
    </>
  );
};

const Presion = ({x, y, desde}: {readonly x: number; readonly y: number; readonly desde: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  const pulso = 1 + Math.abs(Math.sin(f / 3)) * 0.3;
  return (
    <g transform={`translate(${x} ${y}) scale(${rebote(f, desde, 10)})`}>
      <circle r={70 * pulso} fill="#ffd23f" opacity={0.75} />
      <circle r={115 * pulso} fill="none" stroke="#fff" strokeWidth={14} />
      <path d={`M${x < 0 ? -260 : 260} 0 H${x < 0 ? -150 : 150} M${x < 0 ? -195 : 195} -40 L${x < 0 ? -140 : 140} 0 L${x < 0 ? -195 : 195} 40`} fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const Carcajadas = () => {
  const f = useCurrentFrame(); // empieza en 10,9 s
  const ya = f >= 123; // «provocan»
  return (
    <>
      <Fondo color={ya ? '#e5684d' : '#f4895f'} rayo={ya ? '#ee7a5c' : '#f89d75'} />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * 0.2 + 0.76})`}>
        <Cara risa={ya} />
        <g transform={ya ? `translate(${Math.sin(f * 1.6) * 16} 0)` : ''}>
          <Presion x={-170} y={600} desde={48} />
          <Presion x={170} y={600} desde={53} />
          <Presion x={-190} y={370} desde={102} />
          <Presion x={190} y={370} desde={107} />
        </g>
      </g>
      {ya ? [[170, 1060, 123], [910, 1080, 133], [140, 1390, 145], [940, 1370, 157]].map(([x, y, d]) => (
        <text key={d} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={170 * rebote(f, d, 9)} fill="#ffd23f" stroke={T} strokeWidth={22} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 4) * 14} ${x} ${y - 60})`}>¡JA!</text>
      )) : null}
      <Letrero texto="2 · CARCAJADAS" y={700} desde={8} ancho={900} color="#fff" />
    </>
  );
};

const Cientificos = () => {
  const f = useCurrentFrame(); // empieza en 16,8 s
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(540 ${1180 + Math.sin(f / 9) * 8}) scale(${rebote(f, 0, 10) * 0.2 + 0.8})`}>
        <Cara risa={false} />
        <path d="M-300 900 Q-300 300 -90 250 L0 420 L90 250 Q300 300 300 900 Z" fill="#fff" {...raya} strokeWidth={14} />
        <path d="M0 420 V900" {...raya} />
        {[-85, 85].map((x) => <circle key={x} cx={x} cy={0} r={72} fill="none" stroke={T} strokeWidth={18} />)}
        <path d="M-13 -5 H13" stroke={T} strokeWidth={18} />
        <g transform={`translate(${250 + Math.sin(f / 10) * 70} ${430 + Math.cos(f / 10) * 50})`}>
          <path d="M60 60 L190 190" stroke={T} strokeWidth={60} strokeLinecap="round" />
          <circle r={110} fill="#bfe6ff" fillOpacity={0.7} {...raya} strokeWidth={26} />
        </g>
      </g>
      <Letrero texto="LA CIENCIA" y={1840} desde={14} ancho={660} />
    </>
  );
};

const Defensa = () => {
  const f = useCurrentFrame(); // empieza en 22,0 s
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 1150) scale(${rebote(f, 4, 10) * (1 + Math.sin(f / 4) * 0.04)})`}>
        <path d="M0 -400 L340 -270 Q330 220 0 420 Q-330 220 -340 -270 Z" fill="#7cc95a" {...raya} strokeWidth={22} />
        <path d="M-150 0 L-40 120 L170 -130" fill="none" stroke="#fff" strokeWidth={70} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Letrero texto="DEFENSA" y={1760} desde={8} ancho={580} />
    </>
  );
};

const Social = () => {
  const f = useCurrentFrame(); // empieza en 23,3 s
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${540 + l * 255} 1180) rotate(${l * -6}) scale(${rebote(f, l < 0 ? 0 : 4, 10) * 0.62})`}>
          <Cara risa />
        </g>
      ))}
      <text x={540} y={800} textAnchor="middle" fontSize={220 * rebote(f, 8, 10) * (1 + Math.sin(f / 3) * 0.08)} fontFamily="Noto Color Emoji">❤️</text>
      <Letrero texto="AMISTAD" y={1760} desde={10} ancho={560} color="#fff" />
    </>
  );
};

const PLANOS = [[Algo, 0, 90], [Dos, 90, 177], [Picor, 177, 327], [Carcajadas, 327, 504], [Cientificos, 504, 658], [Defensa, 658, 699], [Social, 699, 749]] as const;

export const Escena4 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/cosq4.wav')} />
  </AbsoluteFill>
);
