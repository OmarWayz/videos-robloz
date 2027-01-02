import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';

// Segundos sacados del audio, más el segundo del cartel inicial.
const INTRO = 30;
const decir = (b: Bloque): Bloque => b.map(([t, s]) => [t, s + 1] as const);
const BLOQUES: readonly Bloque[] = [
  [['Pero', 0.2], ['espera…', 0.68]],
  [['si', 1.27], ['otra', 1.32], ['persona', 1.56]],
  [['te', 1.96], ['hace', 2.12], ['cosquillas,', 2.44]],
  [['no', 3.16], ['puedes', 3.32], ['parar', 3.72]],
  [['de', 4.04], ['reír.', 4.2]],
  [['Si', 4.91], ['lo', 4.92], ['intentas', 5.08], ['tú,', 5.64]],
  [['casi', 6.2], ['no', 6.44], ['pasa', 6.6], ['nada.', 6.92]],
  // la pregunta se queda entera en pantalla
  [['¿Por', 8.07], ['qué', 8.15], ['no', 8.3], ['podemos', 8.4], ['hacernos', 8.68], ['cosquillas', 9.08], ['a', 9.72], ['nosotros', 9.8], ['mismos?', 10.2]],
  [['Te', 10.88], ['lo', 10.92], ['cuento', 11.0], ['en', 11.32]],
  [['el', 11.4], ['próximo', 11.48], ['episodio.', 12.12]],
].map((b) => decir(b as unknown as Bloque));

const Cartel = ({texto, color}: {readonly texto: string; readonly color: string}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(540 680) rotate(-3) scale(${rebote(f, 2, 10)})`}>
      <rect x={-380} y={-100} width={760} height={200} rx={45} fill={color} {...raya} strokeWidth={14} />
      <text y={48} textAnchor="middle" fontFamily="Anton" fontSize={125} fill={T}>{texto}</text>
    </g>
  );
};

/** Brazo con su mano: primero el contorno, luego la manga. */
export const Brazo = ({d, manga, mano}: {readonly d: string; readonly manga: string; readonly mano: readonly [number, number]}) => (
  <>
    <path d={d} fill="none" stroke={T} strokeWidth={124} strokeLinecap="round" />
    <path d={d} fill="none" stroke={manga} strokeWidth={100} strokeLinecap="round" />
    <circle cx={mano[0]} cy={mano[1]} r={66} fill="#f2b48a" {...raya} strokeWidth={12} />
  </>
);

const OtraPregunta = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 960) rotate(-4) scale(${rebote(f, 0, 12)})`}>
        <rect x={-440} y={-300} width={880} height={600} rx={60} fill="#ffd23f" {...raya} strokeWidth={18} />
        <text y={-50} textAnchor="middle" fontFamily="Anton" fontSize={190} fill={T}>Y OTRA</text>
        <text y={200} textAnchor="middle" fontFamily="Anton" fontSize={170} fill={T}>PREGUNTA…</text>
      </g>
    </>
  );
};

/** Persona de medio cuerpo que se ríe o se queda seria. */
export const Cara = ({risa, cuerpo = true}: {readonly risa: boolean; readonly cuerpo?: boolean}) => {
  const f = useCurrentFrame();
  return (
    <g transform={risa ? `translate(${Math.sin(f * 1.6) * 16} ${Math.abs(Math.sin(f * 0.9)) * -28}) rotate(${Math.sin(f / 3) * 7})` : ''}>
      {cuerpo ? <path d="M-300 900 Q-300 250 0 230 Q300 250 300 900 Z" fill="#7cc95a" {...raya} strokeWidth={12} /> : null}
      <circle r={250} fill="#f2b48a" {...raya} strokeWidth={12} />
      <path d="M-250 -20 C-285 -290 20 -345 175 -215 C265 -165 250 -65 240 -45 C150 -160 60 -80 -35 -175 C-85 -85 -170 -100 -250 -20 Z" fill="#5a3825" {...raya} />
      {risa ? (
        <>
          <path d="M-135 20 Q-90 -35 -45 20 M45 20 Q90 -35 135 20" fill="none" {...raya} strokeWidth={16} />
          <path d="M-120 85 Q0 270 120 85 Z" fill="#7a2c3a" {...raya} />
        </>
      ) : (
        <>
          <Ojo x={-85} y={0} r={44} dx={0} />
          <Ojo x={85} y={0} r={44} dx={0} />
          <path d="M-130 -75 H-45 M45 -75 H130 M-60 130 H60" fill="none" {...raya} strokeWidth={14} />
        </>
      )}
    </g>
  );
};

export const Pluma = () => (
  <g>
    <path d="M0 0 C60 -150 220 -260 330 -280 C320 -170 210 -40 0 0 Z" fill="#fff" {...raya} />
    <path d="M-60 40 C60 -40 180 -150 310 -260" fill="none" {...raya} />
    <path d="M90 -75 L150 -70 M140 -130 L210 -128 M190 -180 L250 -185" fill="none" {...raya} strokeWidth={6} />
  </g>
);

const Espera = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#e5684d" rayo="#ee7a5c" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * (1 + Math.sin(f / 4) * 0.03)})`}>
        <path d="M-160 330 C-230 220 -340 80 -280 30 C-230 -5 -190 60 -150 100 V-250 C-150 -320 -60 -320 -60 -250 V-40 V-330 C-60 -400 30 -400 30 -330 V-40 V-300 C30 -370 120 -370 120 -300 V-20 V-200 C120 -265 205 -265 205 -200 V130 C205 260 120 330 110 400 H-110 Z" fill="#f2b48a" {...raya} strokeWidth={16} />
      </g>
    </>
  );
};

const Otro = () => {
  const f = useCurrentFrame(); // empieza en 1,0 s
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      <g transform="translate(540 1150)">
        <Cara risa={f >= 38} />
      </g>
      <g transform={`translate(${tramo(f, 14, 38, 1300, 720) + (f >= 38 ? Math.sin(f * 1.2) * 45 : 0)} ${1500 + (f >= 38 ? Math.cos(f * 1.2) * 25 : 0)})`}>
        <Brazo d="M560 380 Q300 300 -40 50" manga="#e5484d" mano={[-40, 45]} />
        <Pluma />
      </g>
      <Cartel texto="OTRA PERSONA" color="#fff" />
      {f >= 60 ? [[170, 900, 60], [900, 930, 70], [160, 1420, 84], [930, 1300, 96]].map(([x, y, d]) => (
        <text key={d} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={130 * rebote(f, d, 9)} fill="#ffd23f" stroke={T} strokeWidth={18} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 4) * 14} ${x} ${y - 50})`}>¡JA!</text>
      )) : null}
    </>
  );
};

const Solo = () => {
  const f = useCurrentFrame(); // empieza en 4,8 s
  return (
    <>
      <Fondo color="#4a5a75" rayo="#556685" />
      <g transform="translate(540 1150)">
        <Cara risa={false} />
        <Brazo d={`M-215 390 Q-470 720 ${-175 + Math.sin(f * 0.8) * 40} ${640 + Math.cos(f * 0.8) * 18}`} manga="#7cc95a" mano={[-175 + Math.sin(f * 0.8) * 40, 640 + Math.cos(f * 0.8) * 18]} />
        <g transform={`translate(${-140 + Math.sin(f * 0.8) * 40} ${610 + Math.cos(f * 0.8) * 18})`}>
          <Pluma />
        </g>
      </g>
      <Cartel texto="TÚ MISMO" color="#ffd23f" />
      {f >= 43 ? <text x={890} y={950} textAnchor="middle" fontFamily="Anton" fontSize={190 * rebote(f, 43, 10)} fill="#fff" stroke={T} strokeWidth={20} paintOrder="stroke">…</text> : null}
    </>
  );
};

const Pregunta = () => {
  const f = useCurrentFrame(); // empieza en 7,9 s
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 ${1450 + Math.sin(f / 7) * 18}) scale(${rebote(f, 0, 12) * 0.75})`}>
        <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
        <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
        <Ojo x={-85} y={0} r={48} dx={Math.sin(f / 9) * 12} />
        <Ojo x={85} y={0} r={48} dx={Math.sin(f / 9) * 12} />
        <path d="M-55 125 Q0 100 55 125" fill="none" {...raya} />
        <g transform={`translate(330 ${300 + Math.sin(f / 4) * 30}) rotate(${Math.sin(f / 5) * 12}) scale(0.9)`}><Pluma /></g>
      </g>
      {[[140, 1250, 10], [940, 1230, 22], [140, 1780, 34]].map(([x, y, d]) => (
        <text key={d} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={210 * rebote(f, d, 10)} fill="#ffd23f" stroke={T} strokeWidth={22} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 6) * 12} ${x} ${y - 70})`}>?</text>
      ))}
    </>
  );
};

const Proximo = () => {
  const f = useCurrentFrame(); // empieza en 10,75 s
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1180) rotate(-3) scale(${rebote(f, 0, 12)})`}>
        <rect x={-440} y={-360} width={880} height={720} rx={60} fill="#fff" {...raya} strokeWidth={16} />
        <rect x={-440} y={-360} width={880} height={190} rx={60} fill="#ffd23f" {...raya} strokeWidth={16} />
        <text y={-225} textAnchor="middle" fontFamily="Anton" fontSize={92} fill={T}>PRÓXIMO EPISODIO</text>
        <g transform={`translate(-150 ${160 + Math.sin(f / 4) * 20}) rotate(${Math.sin(f / 5) * 10})`}><Pluma /></g>
        <text y={300} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#e5484d">LAS COSQUILLAS</text>
      </g>
      <g transform={`translate(540 ${1710 + Math.abs(Math.sin(f / 5)) * -24}) scale(${rebote(f, 24, 12)})`}>
        <rect x={-270} y={-85} width={540} height={170} rx={85} fill="#e5484d" {...raya} strokeWidth={14} />
        <text y={40} textAnchor="middle" fontFamily="Anton" fontSize={115} fill="#fff">¡SÍGUEME!</text>
      </g>
    </>
  );
};

const PLANOS = [[OtraPregunta, 0, INTRO], [Espera, INTRO, 61], [Otro, 61, 174], [Solo, 174, 268], [Pregunta, 268, 353], [Proximo, 353, 418]] as const;

export const Escena5 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/hipo5.wav')} />
  </AbsoluteFill>
);
