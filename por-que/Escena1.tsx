import {AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from './comun';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['¿Alguna', 0.2], ['vez', 0.68]],
  [['te', 0.84], ['has', 1.0], ['despertado,', 1.16]],
  [['has', 1.72], ['mirado', 1.96], ['el', 2.28], ['reloj', 2.36]],
  [['y', 2.76], ['faltaban', 2.92]],
  [['exactamente', 3.48]],
  [['dos', 3.96], ['minutos', 4.12]],
  [['para', 4.68], ['que', 4.76], ['sonara', 4.92]],
  [['la', 5.4], ['alarma?', 5.56]],
];

const DESPIERTA = 34; // "despertado"
const MIRA = 58; // "mirado"

const Despertador = () => {
  const f = useCurrentFrame();
  const tiembla = f >= 148 ? Math.sin(f * 2.4) * 7 : 0;
  const susto = f >= 148;
  return (
    <g transform={`translate(${800 + tiembla} 1230) rotate(${tiembla * 0.6}) scale(${1 + rebote(f, 104, 12) * 0.08})`}>
      <path d="M-95 150 L-125 195 M95 150 L125 195" {...raya} strokeWidth={22} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 120} -150) rotate(${l * 35})`}>
          <path d="M-75 20 A75 70 0 0 1 75 20 Z" fill="#ffd23f" {...raya} />
        </g>
      ))}
      <path d="M0 -175 V-215" {...raya} strokeWidth={14} />
      <circle cx={0} cy={-225} r={18} fill={T} />
      <circle r={180} fill="#e5484d" {...raya} strokeWidth={12} />
      <circle r={142} fill="#fff" {...raya} />
      {/* ojos */}
      {[-48, 48].map((x) => (
        <g key={x} transform={`translate(${x} -62)`}>
          <ellipse rx={28} ry={susto ? 38 : 32} fill="#fff" stroke={T} strokeWidth={6} />
          <circle cx={f >= MIRA ? -12 : 0} cy={susto ? 0 : 4} r={susto ? 9 : 13} fill={T} />
        </g>
      ))}
      <rect x={-108} y={4} width={216} height={82} rx={14} fill={T} />
      <text x={0} y={70} textAnchor="middle" fontFamily="Anton" fontSize={72} fill="#7dffa8">6:58</text>
      {susto ? <ellipse cx={0} cy={110} rx={16} ry={18} fill={T} /> : <path d="M-22 108 Q0 122 22 108" fill="none" {...raya} />}
    </g>
  );
};

const Dormilon = () => {
  const f = useCurrentFrame();
  const abre = tramo(f, DESPIERTA, DESPIERTA + 5);
  const mira = tramo(f, MIRA, MIRA + 8);
  const respira = f < DESPIERTA ? Math.sin(f / 7) * 10 : 0;
  const salto = f >= DESPIERTA && f < DESPIERTA + 12 ? Math.sin(((f - DESPIERTA) / 12) * Math.PI) * 28 : 0;
  const parpadeo = f > 80 && f % 46 < 4 ? 0.1 : 1;
  return (
    <>
      <g transform={`translate(330 ${1275 - salto + respira * 0.4}) rotate(${-14 + mira * 12})`}>
        <circle r={150} fill="#f2b48a" {...raya} />
        <path d="M-150 -10 C-175 -170 10 -215 110 -130 C170 -90 150 -40 145 -25 C90 -95 40 -40 -20 -100 C-50 -50 -100 -60 -150 -10 Z" fill="#5a3825" {...raya} />
        {[-52, 52].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            {abre > 0.5 ? (
              <g transform={`scale(1 ${parpadeo})`}>
                <ellipse rx={32} ry={f > 104 ? 40 : 32} fill="#fff" stroke={T} strokeWidth={6} />
                <circle cx={mira * 13} cy={mira * 3} r={13} fill={T} />
              </g>
            ) : (
              <path d="M-26 0 Q0 22 26 0" fill="none" {...raya} />
            )}
          </g>
        ))}
        {f > 104 ? <ellipse cx={8} cy={75} rx={24} ry={28} fill="#7a2c3a" {...raya} /> : <path d="M-24 70 Q0 88 24 70" fill="none" {...raya} />}
      </g>
      {/* manta */}
      <path d={`M-20 ${1420 + respira} Q180 ${1350 + respira} 360 ${1420 + respira} T660 ${1440} L690 1700 H-20 Z`} fill="#6c7bea" {...raya} />
      <path d={`M-20 ${1420 + respira} Q180 ${1350 + respira} 360 ${1420 + respira} T660 1440`} fill="none" stroke="#fff" strokeWidth={34} opacity={0.85} />
      {[[90, 1540], [260, 1610], [430, 1530], [560, 1620]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={30} fill="#8f9cf5" />)}
    </>
  );
};

export const Escena1 = () => {
  const f = useCurrentFrame();
  // la cámara se acerca al reloj al mirarlo
  const z = tramo(f, MIRA, MIRA + 26, 1, 1.16, Easing.inOut(Easing.quad)) + tramo(f, 84, 186, 0, 0.08);
  const cx = tramo(f, MIRA, MIRA + 26, 540, 600, Easing.inOut(Easing.quad));
  const amanece = tramo(f, 0, 186);
  return (
    <AbsoluteFill style={{backgroundColor: '#3b3f8f'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 1200) scale(${z}) translate(${-cx} -1200)`}>
          <rect x={-200} y={0} width={1500} height={1500} fill="#4a4fa8" />
          {Array.from({length: 11}, (_, i) => <rect key={i} x={-180 + i * 140} y={0} width={60} height={1500} fill="#5258b5" />)}
          {/* ventana */}
          <rect x={110} y={600} width={420} height={440} rx={20} fill="#23285f" {...raya} strokeWidth={14} />
          <rect x={110} y={600} width={420} height={440} rx={20} fill="#ff9e6b" opacity={amanece * 0.55} />
          <path d="M400 690 a62 62 0 1 0 62 88 a50 50 0 1 1 -62 -88 Z" fill="#ffe08a" {...raya} />
          {[[180, 680], [250, 800], [170, 930], [470, 940], [330, 650]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={7 + Math.sin(f / 6 + i) * 2.5} fill="#fff" />)}
          <path d="M320 600 V1040 M110 820 H530" {...raya} strokeWidth={14} />
          {/* cabecero, almohada y mesilla */}
          <rect x={-60} y={1080} width={640} height={420} rx={60} fill="#b5704a" {...raya} />
          <rect x={80} y={1230} width={500} height={220} rx={100} fill="#fff" {...raya} />
          <rect x={650} y={1428} width={340} height={280} fill="#c98a58" {...raya} />
          <rect x={630} y={1420} width={380} height={40} rx={10} fill="#e2a46c" {...raya} />
          <rect x={700} y={1510} width={240} height={90} rx={12} fill="#b5704a" {...raya} />
          <circle cx={820} cy={1555} r={14} fill="#ffd23f" {...raya} strokeWidth={5} />
          <Dormilon />
          <Despertador />
          {f < DESPIERTA ? [0, 1, 2].map((i) => {
            const u = ((f + i * 13) % 39) / 39;
            return <text key={i} x={470 + u * 130} y={1130 - u * 230} fontFamily="Anton" fontSize={50 + u * 60} fill="#fff" stroke={T} strokeWidth={10} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>Z</text>;
          }) : null}
          {f >= DESPIERTA && f < DESPIERTA + 24 ? <text x={470} y={1080} fontFamily="Anton" fontSize={200} fill="#ffd23f" stroke={T} strokeWidth={18} paintOrder="stroke" transform={`rotate(8 500 1050)`}>!</text> : null}
          {f >= 148 ? [-1, 1].map((l) => (
            <path key={l} d={`M${800 + l * 225} 1060 q${l * 50} 55 ${l * 25} 130 M${800 + l * 280} 1030 q${l * 70} 85 ${l * 35} 200`} fill="none" stroke="#ffd23f" strokeWidth={16} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f)} />
          )) : null}
        </g>
        {f >= 118 ? (
          <g transform={`translate(540 640) rotate(-6) scale(${rebote(f, 118, 12)})`}>
            <rect x={-250} y={-95} width={500} height={190} rx={40} fill="#e5484d" {...raya} strokeWidth={14} />
            <text x={0} y={52} textAnchor="middle" fontFamily="Anton" fontSize={140} fill="#fff">¡2 MIN!</text>
          </g>
        ) : null}
      </svg>
      <Rotulos bloques={BLOQUES} />
      <Audio src={staticFile('clips/porque1.wav')} />
    </AbsoluteFill>
  );
};
