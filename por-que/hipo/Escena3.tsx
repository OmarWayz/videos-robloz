import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Diafragma, Pulmones} from './Cuerpo';
import {brinco} from './Hip';
import {Persona} from './Persona';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['A', 0.2], ['veces,', 0.6]],
  [['el', 1.0], ['diafragma', 1.08]],
  [['sufre', 1.8], ['una', 2.2], ['contracción', 2.28]],
  [['involuntaria', 2.84]],
  [['y', 3.56], ['repentina.', 3.72]],
  [['Entonces,', 4.8]],
  [['entra', 5.7], ['aire', 5.88], ['rápidamente', 6.28]],
  [['en', 6.92], ['los', 7.0], ['pulmones,', 7.08]],
  [['pero', 8.1], ['casi', 8.14], ['inmediatamente', 8.36]],
  [['la', 9.08], ['glotis', 9.24]],
  [['se', 9.88], ['cierra.', 10.04]],
  [['¡Y', 11.1], ['ahí', 11.2], ['aparece', 11.3]],
  [['ese', 11.72], ['sonido', 11.96]],
  [['tan', 12.36], ['característico!', 12.52]],
];

const Torso = ({aire, tiron, susto}: {readonly aire: number; readonly tiron: number; readonly susto: boolean}) => (
  <>
    <path d="M110 1960 Q90 900 360 800 Q440 760 440 620 H640 Q640 760 720 800 Q990 900 970 1960 Z" fill="#ffd9c9" {...raya} strokeWidth={14} />
    <g transform="translate(540 1060)"><Pulmones aire={aire} /></g>
    <g transform={`translate(540 ${1440 + aire * 50 + tiron * 120}) scale(${1 + tiron * 0.05} ${1 - aire * 0.15 - tiron * 0.4})`}>
      <Diafragma cara={susto ? 'susto' : 'normal'} />
    </g>
  </>
);

const Tiron = () => {
  const f = useCurrentFrame();
  const golpes = [68, 106]; // "contracción", "repentina"
  const b = brinco(f, golpes);
  const susto = golpes.some((g) => f >= g && f < g + 22);
  return (
    <>
      <Fondo color={susto ? '#e5684d' : '#3f8fe8'} rayo={susto ? '#ee7a5c' : '#529ef0'} />
      <g transform={`translate(${susto ? Math.sin(f * 2.5) * 10 : 0} 0)`}>
        <Torso aire={0.35 + Math.sin(f / 9) * 0.25} tiron={b} susto={susto} />
      </g>
      {susto ? [-1, 1].map((l) => (
        <path key={l} d="M0 -100 L50 -30 H10 L40 90 L-50 -20 H-5 Z" transform={`translate(${540 + l * 420} 1400) scale(${l * 1.4} 1.4)`} fill="#ffd23f" {...raya} />
      )) : null}
      {f >= 85 ? <text x={540} y={1800} textAnchor="middle" fontFamily="Anton" fontSize={110 * rebote(f, 85, 10)} fill="#fff" stroke={T} strokeWidth={18} paintOrder="stroke">¡SIN AVISAR!</text> : null}
    </>
  );
};

const Aire = () => {
  const f = useCurrentFrame(); // empieza en 4,6 s
  const entra = tramo(f, 33, 52); // "entra aire"
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <Torso aire={entra} tiron={0} susto={entra > 0.5} />
      {f >= 30 ? Array.from({length: 8}, (_, i) => {
        const u = ((f - 30 + i * 3) % 24) / 24;
        const x = 540 + Math.sin(i * 2.4) * 70 * (1 - u) + (i % 2 ? 1 : -1) * Math.max(0, u - 0.6) * 380;
        return <path key={i} d="M0 -45 L35 5 H14 V45 H-14 V5 H-35 Z" transform={`translate(${x} ${380 + u * 720}) rotate(180)`} fill="#fff" {...raya} strokeWidth={7} opacity={Math.sin(u * Math.PI)} />;
      }) : null}
      {f >= 30 ? <text x={850} y={640} textAnchor="middle" fontFamily="Anton" fontSize={120 * rebote(f, 30, 10)} fill="#fff" stroke={T} strokeWidth={18} paintOrder="stroke" transform="rotate(10 850 600)">¡FFFH!</text> : null}
    </>
  );
};

/** La glotis vista desde arriba: dos pliegues que se cierran. */
const Glotis = () => {
  const f = useCurrentFrame(); // empieza en 8,0 s
  const cierra = tramo(f, 57, 66); // "se cierra"
  const abre = 150 * (1 - cierra) + Math.sin(f / 4) * 8 * (1 - cierra);
  const golpe = f >= 66 && f < 76 ? Math.sin(((f - 66) / 10) * Math.PI) : 0;
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 12) * (1 + golpe * 0.06)})`}>
        <circle r={420} fill="#ff9fb8" {...raya} strokeWidth={16} />
        <circle r={320} fill="#4a1d2e" {...raya} />
        <clipPath id="tubo"><circle r={316} /></clipPath>
        <g clipPath="url(#tubo)">
          {[-1, 1].map((l) => (
            <g key={l} transform={`scale(${l} 1)`}>
              <path d={`M340 -340 L${abre * 0.2} -340 Q${abre + 60} 0 ${abre * 1.25} 340 L340 340 Z`} fill="#e5687e" {...raya} strokeWidth={14} />
              <Ojo x={230} y={-70} r={42} dx={-14} />
            </g>
          ))}
        </g>
      </g>
      <g transform={`translate(540 1700) rotate(-3) scale(${rebote(f, 37, 12)})`}>
        <rect x={-270} y={-100} width={540} height={200} rx={45} fill="#ffd23f" {...raya} strokeWidth={14} />
        <text y={52} textAnchor="middle" fontFamily="Anton" fontSize={145} fill={T}>GLOTIS</text>
      </g>
      {f >= 66 ? <text x={860} y={700} textAnchor="middle" fontFamily="Anton" fontSize={150 * rebote(f, 66, 8)} fill="#fff" stroke={T} strokeWidth={20} paintOrder="stroke" transform="rotate(10 860 660)">¡PLAF!</text> : null}
    </>
  );
};

const Sonido = () => {
  const f = useCurrentFrame(); // empieza en 10,9 s
  const hic = 85; // 13,72 s
  const b = brinco(f, [hic]);
  const ya = f >= hic;
  return (
    <>
      <Fondo color={ya ? '#e5684d' : '#3f8fe8'} rayo={ya ? '#ee7a5c' : '#529ef0'} />
      <g transform={`translate(540 ${1360}) scale(${rebote(f, 0, 10) * 0.3 + 0.7 + tramo(f, 20, 84, 0, 0.1)})`}>
        <Persona boca={ya ? 'hic' : f > 40 ? 'aguanta' : 'normal'} brinco={b} />
      </g>
      {ya ? (
        <g transform={`translate(540 880) rotate(-8) scale(${rebote(f, hic, 9) * (1 + Math.sin(f / 2) * 0.03)})`}>
          <text textAnchor="middle" fontFamily="Anton" fontSize={360} fill="#ffd23f" stroke={T} strokeWidth={38} strokeLinejoin="round" paintOrder="stroke">¡HIC!</text>
        </g>
      ) : [0, 1, 2].map((i) => <circle key={i} cx={780 + i * 75} cy={900 - i * 60} r={(18 + i * 9) * rebote(f, 30 + i * 12, 10)} fill="#fff" {...raya} />)}
    </>
  );
};

const PLANOS = [[Tiron, 0, 138], [Aire, 138, 240], [Glotis, 240, 327], [Sonido, 327, 450]] as const;

export const Escena3 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/hipo3.wav')} />
  </AbsoluteFill>
);
