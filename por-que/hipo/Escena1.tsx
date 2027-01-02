import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Hic, brinco} from './Hip';
import {useTexto} from './idioma';
import {Persona} from './Persona';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['¿Alguna', 0.2], ['vez', 0.68]],
  [['has', 0.92], ['tenido', 1.08], ['hipo', 1.4]],
  [['y', 1.88], ['has', 1.96], ['intentado', 2.2], ['detenerlo', 2.68]],
  [['aguantando', 3.32], ['la', 3.96], ['respiración,', 4.12]],
  [['bebiendo', 5.28], ['agua', 5.72]],
  [['o', 6.57], ['incluso', 6.7], ['asustándote?', 7.08]],
  [['Pero', 8.39], ['¿sabes', 8.58], ['qué', 8.76]],
  [['está', 9.16], ['pasando', 9.32], ['realmente', 9.72]],
  [['dentro', 10.2], ['de', 10.52], ['tu', 10.6], ['cuerpo?', 10.84]],
];

const Empieza = () => {
  const f = useCurrentFrame();
  const golpes = [12, 42, 72];
  const b = brinco(f, golpes);
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * 0.3 + 0.7})`}>
        <Persona boca={b > 0 ? 'hic' : 'normal'} brinco={b} mira={Math.sin(f / 9) * 10} />
      </g>
      {golpes.map((g, i) => <Hic key={g} en={g} x={i % 2 ? 260 : 830} y={800 + i * 40} giro={i % 2 ? -14 : 12} talla={170} />)}
    </>
  );
};

const Aguanta = () => {
  const f = useCurrentFrame(); // empieza en 3,2 s
  const rojo = tramo(f, 6, 50);
  const golpe = [50];
  const b = brinco(f, golpe);
  const piel = `rgb(${242 - rojo * 40}, ${180 - rojo * 100}, ${138 + rojo * 40})`;
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(${540 + Math.sin(f * 1.7) * rojo * 7} 1150)`}>
        <Persona boca={b > 0 ? 'hic' : 'aguanta'} piel={piel} brinco={b} />
      </g>
      {/* cronómetro */}
      <g transform={`translate(860 720) scale(${rebote(f, 8, 10)})`}>
        <rect x={-20} y={-150} width={40} height={40} fill="#e5484d" {...raya} />
        <circle r={115} fill="#fff" {...raya} strokeWidth={12} />
        <line y2={-80} stroke="#e5484d" strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 7})`} />
        <circle r={14} fill={T} />
      </g>
      <Hic en={50} x={240} y={800} talla={180} />
    </>
  );
};

const Bebe = () => {
  const t = useTexto();
  const f = useCurrentFrame(); // empieza en 5,08 s
  const nivel = tramo(f, 5, 38, 1, 0.1);
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform="translate(540 1150)">
        <Persona boca="bebe" mira={0} />
        <g transform={`translate(${tramo(f, 0, 9, 500, 40)} 210) rotate(${tramo(f, 4, 16, 0, -38)}) scale(${1})`}>
          <clipPath id="vasoHipo"><path d="M-95 -130 H95 L70 130 H-70 Z" /></clipPath>
          <path d="M-95 -130 H95 L70 130 H-70 Z" fill="#e8f7ff" />
          <rect x={-110} y={130 - 250 * nivel} width={220} height={260} fill="#4fb3ea" clipPath="url(#vasoHipo)" />
          <path d="M-95 -130 H95 L70 130 H-70 Z" fill="none" {...raya} strokeWidth={14} />
        </g>
      </g>
      {[0, 1, 2].map((i) => {
        const u = ((f + i * 8) % 24) / 24;
        return <text key={i} x={800 + i * 55} y={1150 - u * 300} fontFamily="Anton" fontSize={70} fill="#fff" stroke={T} strokeWidth={10} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>{t('GLU', 'GULP')}</text>;
      })}
    </>
  );
};

const Susto = () => {
  const t = useTexto();
  const f = useCurrentFrame(); // empieza en 6,45 s
  const sale = rebote(f, 19, 10); // "asustándote"
  const golpe = f >= 24;
  const b = brinco(f, [24, 42]);
  return (
    <>
      <Fondo color={golpe ? '#e5684d' : '#3b3f8f'} rayo={golpe ? '#ee7a5c' : '#474ca3'} />
      <g transform={`translate(${tramo(f, 19, 26, 540, 390)} 1180)`}>
        <Persona boca={golpe ? 'susto' : 'normal'} mira={golpe ? 14 : -8} brinco={b} />
      </g>
      {/* fantasma que asusta */}
      <g transform={`translate(${1250 - sale * 400} ${900 + Math.sin(f / 4) * 20}) rotate(-8)`}>
        <path d="M-170 230 V-40 C-170 -260 170 -260 170 -40 V230 L113 180 L56 230 L0 180 L-56 230 L-113 180 Z" fill="#fff" {...raya} strokeWidth={14} />
        <Ojo x={-60} y={-60} r={40} dx={-12} />
        <Ojo x={60} y={-60} r={40} dx={-12} />
        <ellipse cy={55} rx={52} ry={66} fill={T} />
      </g>
      {f >= 21 ? <text x={800} y={690} textAnchor="middle" fontFamily="Anton" fontSize={210} fill="#fff" stroke={T} strokeWidth={24} paintOrder="stroke" transform={`rotate(${8} 800 690)`}>{t('¡BU!', 'BOO!')}</text> : null}
    </>
  );
};

const Dentro = () => {
  const f = useCurrentFrame(); // empieza en 8,3 s
  const lupa = tramo(f, 22, 48);
  const dentro = tramo(f, 30, 44); // "pasando"
  const zoom = tramo(f, 55, 100, 1, 1.25); // "dentro de tu cuerpo"
  const respira = Math.sin(f / 8);
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(540 1300) scale(${zoom}) translate(-540 -1300)`}>
        <g transform="translate(540 1000)">
          <Persona boca="normal" mira={lupa < 1 ? 12 : 0} />
        </g>
        {/* lo que hay dentro */}
        <g opacity={dentro} transform="translate(540 1500)">
          <rect x={-230} y={-210} width={460} height={440} rx={200} fill="#ffd9c9" {...raya} />
          {[-1, 1].map((l) => <ellipse key={l} cx={l * 100} cy={-40} rx={78 + respira * 6} ry={125 + respira * 10} fill="#ff9fb8" {...raya} />)}
          <path d="M0 -215 V-90 L-60 -45 M0 -90 L60 -45" fill="none" {...raya} strokeWidth={22} />
          <path d={`M-190 ${150 + respira * 12} Q0 ${40 + respira * 25} 190 ${150 + respira * 12}`} fill="none" stroke="#e5484d" strokeWidth={34} strokeLinecap="round" />
        </g>
        <g transform={`translate(${tramo(f, 10, 34, 1150, 700)} ${tramo(f, 10, 34, 900, 1380)}) scale(${1 - tramo(f, 60, 75) * 0.15})`}>
          <path d="M95 95 L250 250" stroke={T} strokeWidth={70} strokeLinecap="round" />
          <circle r={140} fill="#ffffff33" stroke={T} strokeWidth={30} />
          <circle r={140} fill="none" stroke="#ffd23f" strokeWidth={12} />
        </g>
      </g>
      {f >= 48 ? <text x={880} y={800} textAnchor="middle" fontFamily="Anton" fontSize={260} fill="#ffd23f" stroke={T} strokeWidth={22} paintOrder="stroke" transform={`rotate(${Math.sin(f / 5) * 8} 880 760) `} opacity={rebote(f, 48, 10) > 0 ? 1 : 0}>?</text> : null}
    </>
  );
};

export const PLANOS = [[Empieza, 0, 96], [Aguanta, 96, 152], [Bebe, 152, 194], [Susto, 194, 249], [Dentro, 249, 345]] as const;

export const Escena1 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/hipo1.wav')} />
  </AbsoluteFill>
);
