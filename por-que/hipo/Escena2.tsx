import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo} from '../Escena2';
import {Diafragma, Pulmones} from './Cuerpo';
import {Persona} from './Persona';
import {useTexto} from './idioma';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Todo', 0.2], ['comienza', 0.6]],
  [['con', 1.08], ['un', 1.24], ['músculo', 1.32]],
  [['que', 1.96], ['probablemente', 2.12]],
  [['nunca', 2.68], ['has', 3.08], ['visto,', 3.32]],
  [['pero', 3.9], ['que', 3.96], ['utilizas', 4.12]],
  [['constantemente', 4.84]],
  [['para', 5.56], ['respirar:', 5.8]],
  [['el', 6.9], ['diafragma.', 7.0]],
  [['Este', 8.2], ['músculo', 8.4]],
  [['está', 8.76], ['situado', 8.92]],
  [['debajo', 9.32], ['de', 9.72], ['los', 9.8], ['pulmones', 9.88]],
  [['y', 10.52], ['se', 10.6], ['encarga', 10.76]],
  [['de', 11.16], ['ayudarnos', 11.24]],
  [['a', 11.88], ['respirar.', 11.96]],
];

const Misterio = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 ${1150 + Math.sin(f / 7) * 18}) scale(${rebote(f, 4, 14) * (1 + tramo(f, 30, 117, 0, 0.12))})`}>
        <circle r={430} fill="#ffd23f" opacity={0.18 + 0.1 * Math.sin(f / 5)} />
        <Diafragma sombra />
      </g>
      {[[260, 760, 0, 200], [830, 850, 16, 160], [780, 1520, 32, 190], [280, 1560, 48, 140]].map(([x, y, d, t]) => (
        <text key={x} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={t * rebote(f, d, 10)} fill="#ffd23f" stroke={T} strokeWidth={18} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 6) * 10} ${x} ${y - 60})`}>?</text>
      ))}
    </>
  );
};

const Respira = () => {
  const f = useCurrentFrame(); // empieza en 3,9 s
  const ciclo = Math.sin(f / 7);
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1100) scale(${rebote(f, 0, 10) * 0.3 + 0.7 + ciclo * 0.025})`}>
        <Persona boca={ciclo > 0 ? 'bebe' : 'normal'} />
      </g>
      {[-1, 1].map((l) => [0, 1, 2].map((i) => {
        const u = ((f + i * 12) % 36) / 36;
        const dentro = ciclo > 0;
        const p = dentro ? 1 - u : u;
        return <path key={`${l}${i}`} d="M0 0 q40 -30 80 0 t80 0" transform={`translate(${540 + l * (100 + p * 340)} ${1225 + (i - 1) * 60 * p}) scale(${l} 1)`} fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />;
      }))}
    </>
  );
};

const Presenta = () => {
  const t = useTexto();
  const f = useCurrentFrame(); // empieza en 6,8 s
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      <g transform={`translate(540 1150) scale(${rebote(f, 3, 12) * 1.15}) rotate(${Math.sin(f / 5) * 3})`}>
        <Diafragma />
      </g>
      <g transform={`translate(540 1530) rotate(-3) scale(${rebote(f, 7, 12)})`}>
        <rect x={-380} y={-105} width={760} height={210} rx={45} fill="#ffd23f" {...raya} strokeWidth={14} />
        <text y={55} textAnchor="middle" fontFamily="Anton" fontSize={150} fill={T}>{t('DIAFRAGMA', 'DIAPHRAGM')}</text>
      </g>
      {Array.from({length: 8}, (_, i) => <text key={i} x={540 + Math.cos(i * 0.8) * 440} y={1150 + Math.sin(i * 0.8) * 340} textAnchor="middle" fontSize={rebote(f, 8 + i, 10) * (60 + (i % 3) * 20)} fill="#fff">✦</text>)}
    </>
  );
};

const Anatomia = () => {
  const f = useCurrentFrame(); // empieza en 8,1 s
  const respirando = tramo(f, 70, 80);
  const aire = 0.5 + 0.5 * Math.sin(f / 8) * (0.3 + respirando * 0.7);
  const senala = f >= 34; // "debajo"
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(0 0) scale(1)`}>
        <path d="M110 1960 Q90 900 360 800 Q440 760 440 620 H640 Q640 760 720 800 Q990 900 970 1960 Z" fill="#ffd9c9" {...raya} strokeWidth={14} transform={`translate(0 ${tramo(f, 0, 10, 900, 0)})`} />
        <g transform={`translate(540 ${1060 + tramo(f, 0, 10, 900, 0)})`}>
          <Pulmones aire={aire} />
        </g>
        <g transform={`translate(540 ${1440 + aire * 55 + tramo(f, 0, 10, 900, 0)}) scale(${1 + (senala && f < 52 ? Math.sin(((f - 34) / 18) * Math.PI) * 0.08 : 0)} ${1 - aire * 0.16})`}>
          <Diafragma />
        </g>
      </g>
      {senala ? (
        <g transform={`translate(${880 + Math.sin(f / 4) * 14} 1700) rotate(-35) scale(${rebote(f, 34, 10)})`}>
          <path d="M0 -150 L100 0 H45 V130 H-45 V0 H-100 Z" fill="#ffd23f" {...raya} strokeWidth={14} />
        </g>
      ) : null}
      {f >= 82 ? [-1, 1].map((l) => (
        <g key={l} transform={`translate(${540 + l * 410} ${1060 - Math.sin(f / 8) * 50}) scale(${rebote(f, 82, 10)} ${Math.cos(f / 8) > 0 ? 1 : -1})`}>
          <path d="M0 110 L75 0 H30 V-110 H-30 V0 H-75 Z" fill="#fff" {...raya} strokeWidth={10} />
        </g>
      )) : null}
    </>
  );
};

export const PLANOS = [[Misterio, 0, 117], [Respira, 117, 204], [Presenta, 204, 243], [Anatomia, 243, 381]] as const;

export const Escena2 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/hipo2.wav')} />
  </AbsoluteFill>
);
