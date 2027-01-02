import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Cara, Pluma} from '../hipo/Escena5';

// Segundos sacados del audio, a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Todo', 0.2], ['comienza', 0.68], ['en', 1.16], ['la', 1.24], ['piel.', 1.32]],
  [['Cuando', 1.8], ['alguien', 2.28], ['te', 2.68], ['toca', 2.84]],
  [['en', 3.16], ['determinadas', 3.32], ['zonas,', 3.96]],
  [['como', 4.52], ['las', 4.68], ['axilas,', 4.84]],
  [['los', 5.88], ['pies', 6.04], ['o', 6.6], ['las', 6.76], ['costillas,', 6.92]],
  [['unos', 7.88], ['receptores', 8.36], ['nerviosos', 9.08]],
  [['detectan', 9.96], ['ese', 10.6], ['contacto', 10.84]],
  [['y', 11.48], ['envían', 11.72], ['señales', 12.28]],
  [['directamente', 12.92], ['al', 13.64], ['cerebro.', 13.8]],
  [['Pero', 14.52], ['aquí', 15.0], ['viene', 15.4]],
  [['lo', 15.8], ['más', 15.88], ['curioso…', 16.04]],
  [['Tu', 16.6], ['cerebro', 16.92], ['interpreta', 17.4]],
  [['esos', 18.12], ['pequeños', 18.36], ['roces', 18.84]],
  [['como', 19.32], ['estímulos', 19.48], ['inesperados', 20.2]],
  [['y', 21.16], ['puede', 21.32], ['provocar', 21.64]],
  [['una', 22.2], ['reacción', 22.36], ['de', 22.84], ['risa,', 23.0]],
  [['movimientos', 23.72], ['involuntarios', 24.52]],
  [['e', 25.56], ['incluso', 25.88]],
  [['ganas', 26.6], ['de', 27.24], ['escapar.', 27.4]],
];

const PIEL = '#f2b48a';

const Letrero = ({texto, y = 1700, desde, color = '#ffd23f', ancho = 760}: {readonly texto: string; readonly y?: number; readonly desde: number; readonly color?: string; readonly ancho?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <g transform={`translate(540 ${y}) rotate(-3) scale(${rebote(f, desde, 10)})`}>
      <rect x={-ancho / 2} y={-90} width={ancho} height={180} rx={45} fill={color} {...raya} strokeWidth={14} />
      <text y={45} textAnchor="middle" fontFamily="Anton" fontSize={115} fill={T}>{texto}</text>
    </g>
  );
};

const Miembro = ({d, color, grueso = 90}: {readonly d: string; readonly color: string; readonly grueso?: number}) => (
  <>
    <path d={d} fill="none" stroke={T} strokeWidth={grueso + 24} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={grueso} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

/** Cuerpo entero con los brazos en alto, para señalar las zonas. */
const Entero = () => (
  <g>
    <Miembro d="M-150 -120 L-330 -250 L-360 -420" color={PIEL} />
    <Miembro d="M150 -120 L330 -250 L360 -420" color={PIEL} />
    <Miembro d="M-100 300 L-140 620" color="#4a5a75" grueso={120} />
    <Miembro d="M100 300 L140 620" color="#4a5a75" grueso={120} />
    <ellipse cx={-165} cy={660} rx={110} ry={55} fill={PIEL} {...raya} strokeWidth={12} />
    <ellipse cx={165} cy={660} rx={110} ry={55} fill={PIEL} {...raya} strokeWidth={12} />
    <path d="M-190 -170 Q0 -240 190 -170 L160 330 Q0 370 -160 330 Z" fill="#7cc95a" {...raya} strokeWidth={14} />
    <g transform="translate(0 -370) scale(0.68)"><Cara risa={false} cuerpo={false} /></g>
  </g>
);

const Zona = ({x, y, desde}: {readonly x: number; readonly y: number; readonly desde: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  const s = rebote(f, desde, 10) * (1 + Math.sin(f / 3) * 0.1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={75} fill="#ffd23f" opacity={0.65} />
      <circle r={105} fill="none" stroke="#fff" strokeWidth={14} strokeDasharray="40 30" transform={`rotate(${f * 4})`} />
    </g>
  );
};

// Mano que señala: la punta del índice está en (0, 0) y el brazo sale hacia arriba a la derecha.
// `giro` dobla el índice desde su base: con él se hacen las cosquillas.
const Dedo = ({giro = 0}: {readonly giro?: number}) => (
  <g transform="rotate(35)">
    {/* brazo y manga */}
    <rect x={-40} y={-640} width={190} height={240} rx={60} fill={PIEL} {...raya} strokeWidth={14} />
    <rect x={-62} y={-780} width={234} height={200} rx={40} fill="#e5484d" {...raya} strokeWidth={14} />
    {/* palma */}
    <path d="M-55 -300 C-70 -400 -30 -470 60 -470 C160 -470 215 -420 205 -320 L190 -250 H-50 Z" fill={PIEL} {...raya} strokeWidth={14} />
    {/* tres dedos doblados */}
    <rect x={42} y={-300} width={62} height={125} rx={31} fill={PIEL} {...raya} strokeWidth={14} />
    <rect x={102} y={-305} width={60} height={112} rx={30} fill={PIEL} {...raya} strokeWidth={14} />
    <rect x={158} y={-312} width={54} height={96} rx={27} fill={PIEL} {...raya} strokeWidth={14} />
    {/* índice estirado */}
    <g transform={`rotate(${giro} 0 -300)`}>
    <rect x={-45} y={-340} width={90} height={340} rx={45} fill={PIEL} {...raya} strokeWidth={14} />
    <path d="M-20 -32 Q0 -52 20 -32 M-26 -150 H26" fill="none" {...raya} strokeWidth={7} />
    </g>
    {/* pulgar */}
    <path d="M-45 -400 C-110 -370 -135 -300 -105 -255 C-85 -230 -55 -245 -50 -275 C-45 -310 -20 -330 30 -335" fill={PIEL} {...raya} strokeWidth={14} />
  </g>
);

const Comienza = () => {
  const f = useCurrentFrame();
  const toca = f >= 78; // «te toca»
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform={`translate(540 ${1180 + (toca ? Math.sin(f * 1.4) * 8 : 0)}) scale(${rebote(f, 0, 10) * 0.3 + 0.7})`}>
        <Cara risa={toca} />
      </g>
      <g transform={`translate(${tramo(f, 40, 78, 1250, 720) + (toca ? Math.sin(f * 1.3) * 30 : 0)} ${tramo(f, 40, 78, 1900, 1560)})`}>
        <Dedo giro={toca ? Math.sin(f * 1.3) * 22 : 0} />
      </g>
      <Letrero texto="LA PIEL" y={1830} desde={30} ancho={520} />
    </>
  );
};

const Zonas = () => {
  const f = useCurrentFrame(); // empieza en 4,4 s
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * 0.2 + 0.65})`}>
        <Entero />
        <Zona x={-170} y={-120} desde={13} />
        <Zona x={170} y={-120} desde={18} />
        <Zona x={-165} y={655} desde={45} />
        <Zona x={165} y={655} desde={50} />
        <Zona x={-110} y={90} desde={76} />
        <Zona x={110} y={90} desde={81} />
      </g>
      {f >= 13 && f < 45 ? <Letrero texto="AXILAS" desde={13} y={1860} ancho={520} /> : null}
      {f >= 45 && f < 76 ? <Letrero texto="PIES" desde={45} y={1860} ancho={420} /> : null}
      <Letrero texto="COSTILLAS" desde={76} y={1860} ancho={620} />
    </>
  );
};

const Cerebrito = ({boca, r = 1}: {readonly boca: 'feliz' | 'sorpresa'; readonly r?: number}) => (
  <g transform={`scale(${r})`}>
    <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
    <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
    <Ojo x={-85} y={0} r={boca === 'sorpresa' ? 66 : 52} dx={0} />
    <Ojo x={85} y={0} r={boca === 'sorpresa' ? 66 : 52} dx={0} />
    {boca === 'sorpresa' ? <ellipse cy={150} rx={50} ry={62} fill="#7a2c3a" {...raya} /> : <path d="M-70 110 Q0 180 70 110" fill="none" {...raya} strokeWidth={14} />}
  </g>
);

const RUTA = [[540, 1480], [390, 1330], [640, 1160], [470, 1020], [540, 900]] as const;
const punto = (u: number) => {
  const i = Math.min(3, Math.floor(u * 4));
  const t = u * 4 - i;
  const [a, b] = [RUTA[i], RUTA[i + 1]];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
};

const Receptores = () => {
  const f = useCurrentFrame(); // empieza en 7,8 s
  const envia = f >= 117; // «envían»
  const llega = f >= 178; // «cerebro»
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(0 ${tramo(f, 0, 12, 900, 0)})`}>
        <path d="M-20 1540 Q270 1500 540 1540 T1100 1530 V1960 H-20 Z" fill={PIEL} {...raya} strokeWidth={14} />
        <path d="M-20 1700 Q270 1660 540 1700 T1100 1690 V1960 H-20 Z" fill="#e79c74" />
        {[200, 540, 880].map((x, i) => (
          <g key={x} transform={`translate(${x} 1640) scale(${rebote(f, 14 + i * 8, 10) * (f >= 66 && i === 1 ? 1.35 + Math.sin(f / 2) * 0.08 : 1)})`}>
            <path d="M0 120 V20 M0 30 L-60 -40 M0 30 L60 -40 M0 60 L-75 35 M0 60 L75 35" fill="none" stroke="#6a3fc0" strokeWidth={18} strokeLinecap="round" />
            <circle r={36} cy={10} fill="#ffd23f" {...raya} />
          </g>
        ))}
        <g transform={`translate(${tramo(f, 40, 66, 900, 560)} ${tramo(f, 40, 66, 1000, 1550) + (f >= 66 && f < 117 ? Math.abs(Math.sin(f / 4)) * -40 : 0) - tramo(f, 108, 120, 0, 1900)})`}>
          <Dedo giro={f >= 66 ? Math.sin(f * 1.3) * 18 : 0} />
        </g>
      </g>
      {envia ? (
        <>
          <polyline points={RUTA.map((p) => p.join(',')).join(' ')} fill="none" stroke="#fff" strokeWidth={16} strokeDasharray="30 30" strokeDashoffset={f * 6} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => {
            const u = ((f - 117) / 34 + i / 3) % 1;
            const [x, y] = punto(u);
            return <circle key={i} cx={x} cy={y} r={38} fill="#ffd23f" {...raya} />;
          })}
          <g transform={`translate(540 ${820}) scale(${rebote(f, 117, 12) * (llega ? 1.15 + Math.sin(f / 2) * 0.04 : 1)})`}>
            <Cerebrito boca={llega ? 'sorpresa' : 'feliz'} r={0.55} />
          </g>
        </>
      ) : null}
      {f < 117 ? <Letrero texto="RECEPTORES" desde={24} y={850} ancho={720} color="#fff" /> : null}
    </>
  );
};

const Curioso = () => {
  const f = useCurrentFrame(); // empieza en 14,4 s
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 1200) scale(${rebote(f, 0, 12) * (1 + tramo(f, 10, 63, 0, 0.18))})`}>
        <Ojo x={-190} y={0} r={150} dx={Math.sin(f / 5) * 40} />
        <Ojo x={190} y={0} r={150} dx={Math.sin(f / 5) * 40} />
        <path d={`M-330 -230 Q-190 ${-300 - tramo(f, 12, 30, 0, 50)} -70 -230 M70 -230 Q190 ${-300 - tramo(f, 12, 30, 0, 50)} 330 -230`} fill="none" stroke="#fff" strokeWidth={36} strokeLinecap="round" />
      </g>
      <Letrero texto="OJO…" desde={40} y={1650} ancho={460} />
    </>
  );
};

const Inesperado = () => {
  const f = useCurrentFrame(); // empieza en 16,5 s
  const roce = f >= 54; // «roces»
  const susto = f >= 111; // «inesperados»
  return (
    <>
      <Fondo color={susto ? '#e5684d' : '#7a4fc9'} rayo={susto ? '#ee7a5c' : '#8d63da'} />
      <g transform={`translate(${540 + (susto && f < 135 ? Math.sin(f * 2.4) * 22 : 0)} 1250) scale(${rebote(f, 0, 12)})`}>
        <Cerebrito boca={susto ? 'sorpresa' : 'feliz'} r={1.05} />
      </g>
      {roce ? (
        <g transform={`translate(${tramo(f, 54, 70, 1300, 780) + Math.sin(f / 3) * 50} ${1650 + Math.cos(f / 3) * 30})`}>
          <Pluma />
        </g>
      ) : null}
      {susto ? [[200, 850, '!'], [880, 820, '?'], [170, 1700, '?'], [930, 1250, '!']].map(([x, y, s], i) => (
        <text key={i} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={230 * rebote(f, 111 + i * 7, 9)} fill="#ffd23f" stroke={T} strokeWidth={24} paintOrder="stroke" transform={`rotate(${Math.sin((f + i * 9) / 4) * 12} ${x} ${Number(y) - 80})`}>{s}</text>
      )) : null}
      <Letrero texto="¡NO LO ESPERABA!" desde={120} y={1800} ancho={900} color="#fff" />
    </>
  );
};

const Jas = () => {
  const f = useCurrentFrame();
  return (
    <>
      {[[190, 880, 0], [890, 900, 8], [160, 1500, 16], [920, 1400, 24]].map(([x, y, d]) => (
        <text key={d} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={160 * rebote(f, d, 9)} fill="#ffd23f" stroke={T} strokeWidth={20} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 4) * 14} ${x} ${y - 60})`}>¡JA!</text>
      ))}
    </>
  );
};

const Reaccion = () => {
  const f = useCurrentFrame(); // empieza en 22,0 s
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      <g transform={`translate(540 1180) scale(${rebote(f, 0, 10) * 0.3 + 0.75 + tramo(f, 20, 40, 0, 0.1)})`}>
        <Cara risa />
      </g>
      <Jas />
    </>
  );
};

const Movimientos = () => {
  const f = useCurrentFrame(); // empieza en 23,7 s
  const a = Math.sin(f * 1.1) * 130;
  const b = Math.cos(f * 1.4) * 130;
  return (
    <>
      <Fondo color="#e5684d" rayo="#ee7a5c" />
      <g transform={`translate(${540 + Math.sin(f * 2.1) * 25} 1200) rotate(${Math.sin(f * 0.9) * 9})`}>
        <Miembro d={`M-150 260 L-330 ${120 + a} L-400 ${-120 - a}`} color={PIEL} />
        <Miembro d={`M150 260 L330 ${120 + b} L400 ${-120 - b}`} color={PIEL} />
        <Cara risa />
      </g>
      <Jas />
    </>
  );
};

const Escapar = () => {
  const f = useCurrentFrame(); // empieza en 25,6 s
  const huye = tramo(f, 26, 72, 0, 1); // «ganas de escapar»
  const paso = Math.sin(f * 0.9) * 150;
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <rect x={-20} y={1680} width={1120} height={260} fill="#1f8580" {...raya} />
      <g transform={`translate(${430 + huye * 520} ${1030 + Math.abs(Math.sin(f * 0.9)) * -50}) rotate(${8 + huye * 10}) scale(0.82)`}>
        <Miembro d={`M-60 360 L${-60 + paso} 560 L${-140 + paso} 760`} color="#4a5a75" grueso={120} />
        <Miembro d={`M60 360 L${60 - paso} 560 L${-20 - paso} 760`} color="#4a5a75" grueso={120} />
        <path d="M-180 220 Q0 160 180 220 L150 420 Q0 460 -150 420 Z" fill="#7cc95a" {...raya} strokeWidth={14} />
        <Miembro d={`M-130 270 L-330 ${300 - paso * 0.6}`} color={PIEL} />
        <Miembro d={`M130 270 L330 ${300 + paso * 0.6}`} color={PIEL} />
        <g transform="scale(0.85)"><Cara risa cuerpo={false} /></g>
      </g>
      <g transform={`translate(${tramo(f, 10, 72, -250, 520) + Math.sin(f) * 20} 1480)`}>
        <Pluma />
      </g>
      {[0, 1, 2].map((i) => <path key={i} d={`M${60 + huye * 300} ${1000 + i * 190} h${180}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={huye > 0 ? 0.8 : 0} />)}
    </>
  );
};

const PLANOS = [[Comienza, 0, 132], [Zonas, 132, 236], [Receptores, 236, 432], [Curioso, 432, 495], [Inesperado, 495, 660], [Reaccion, 660, 711], [Movimientos, 711, 767], [Escapar, 767, 846]] as const;

export const Escena2 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/cosq2.wav')} />
  </AbsoluteFill>
);
