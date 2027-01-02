import {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, random, staticFile, useCurrentFrame} from 'remotion';

const T = '#1b1a3a'; // color del contorno
const raya = {stroke: T, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const tramo = (f: number, a: number, b: number, de = 0, hasta = 1, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [de, hasta], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const rebote = (f: number, desde: number, dur = 14) => tramo(f, desde, desde + dur, 0, 1, Easing.out(Easing.back(2)));

/** Crece desde su base. */
const Brota = ({x, y, desde, children}: {readonly x: number; readonly y: number; readonly desde: number; readonly children: React.ReactNode}) => {
  const s = rebote(useCurrentFrame(), desde);
  return <g transform={`translate(${x} ${y}) scale(${s === 0 ? 0 : 0.7 + s * 0.3} ${s})`}>{children}</g>;
};

const Ventanas = ({ancho, alto, col, fil, color = '#5b8fd9'}: {readonly ancho: number; readonly alto: number; readonly col: number; readonly fil: number; readonly color?: string}) => (
  <>
    {Array.from({length: col * fil}, (_, i) => {
      const w = ancho / col;
      const h = alto / fil;
      return <rect key={i} x={-ancho / 2 + (i % col) * w + w * 0.2} y={-alto + Math.floor(i / col) * h + h * 0.2} width={w * 0.6} height={h * 0.6} rx={w * 0.25} fill={color} stroke={T} strokeWidth={5} />;
    })}
  </>
);

const Casa = ({x, ancho, alto, color, desde}: {readonly x: number; readonly ancho: number; readonly alto: number; readonly color: string; readonly desde: number}) => (
  <Brota x={x} y={1290} desde={desde}>
    <rect x={-ancho / 2} y={-alto} width={ancho} height={alto} fill={color} {...raya} />
    <rect x={-ancho / 2 - 8} y={-alto - 24} width={ancho + 16} height={28} fill="#c8503c" {...raya} />
    <g transform="translate(0 -80)"><Ventanas ancho={ancho - 16} alto={alto - 100} col={3} fil={Math.round(alto / 90)} color="#ffe08a" /></g>
    {Array.from({length: 5}, (_, i) => <rect key={i} x={-ancho / 2 + (i * ancho) / 5} y={-62} width={ancho / 5} height={28} fill={i % 2 ? '#fff' : '#e5484d'} stroke={T} strokeWidth={5} />)}
  </Brota>
);

const Torre = ({x, alto, color, pico, desde}: {readonly x: number; readonly alto: number; readonly color: string; readonly pico: number; readonly desde: number}) => (
  <Brota x={x} y={1290} desde={desde}>
    <path d={`M-70 0 V${-alto} L0 ${-alto - pico} L70 ${-alto} V0 Z`} fill={color} {...raya} />
    {Array.from({length: Math.floor(alto / 60)}, (_, i) => <line key={i} x1={-70} x2={70} y1={-alto + 30 + i * 60} y2={-alto + 30 + i * 60} stroke="#ffffff80" strokeWidth={10} />)}
  </Brota>
);

const Cupula = () => (
  <g transform="translate(640 1290) scale(0.74) translate(-640 -1290)">
  <Brota x={640} y={1290} desde={24}>
    <rect x={-190} y={-430} width={380} height={430} fill="#f6e3b0" {...raya} />
    <g transform="translate(0 -30)"><Ventanas ancho={340} alto={380} col={4} fil={3} /></g>
    <rect x={-215} y={-455} width={430} height={34} fill="#fff3cf" {...raya} />
    <rect x={-150} y={-590} width={300} height={136} fill="#f6e3b0" {...raya} />
    <g transform="translate(0 -515)"><Ventanas ancho={280} alto={70} col={4} fil={1} /></g>
    <rect x={-125} y={-505} width={250} height={56} rx={8} fill={T} />
    <text x={0} y={-465} textAnchor="middle" fontFamily="Anton" fontSize={38} fill="#ffd23f">METRÓPOLIS</text>
    <rect x={-168} y={-615} width={336} height={28} fill="#fff3cf" {...raya} />
    <path d="M-145 -615 C-150 -780 -80 -850 0 -860 C80 -850 150 -780 145 -615 Z" fill="#2c3566" {...raya} />
    {[-100, -50, 0, 50, 100].map((p) => <path key={p} d={`M${p} -616 Q${p * 1.05} -780 ${p * 0.2} -856`} fill="none" stroke="#ffd23f" strokeWidth={9} />)}
    {[-75, 0, 75].map((p) => <ellipse key={p} cx={p} cy={-670} rx={17} ry={24} fill="#ffe08a" stroke={T} strokeWidth={6} />)}
    <rect x={-34} y={-900} width={68} height={45} fill="#ffd23f" {...raya} />
    <path d="M-8 -900 L-14 -985 L-130 -1030 Q-70 -1050 -12 -1012 Q-20 -1050 0 -1050 Q20 -1050 12 -1012 Q70 -1050 130 -1030 L14 -985 L8 -900 Z" fill="#3a3052" {...raya} />
  </Brota>
  </g>
);

const Ojos = ({x, y, sep, mira, desde}: {readonly x: number; readonly y: number; readonly sep: number; readonly mira: readonly [number, number]; readonly desde: number}) => {
  const f = useCurrentFrame();
  const parpadeo = (f + Math.floor(random(`o${sep}-${y}`) * 40)) % 52 < 4 ? 0.12 : 1;
  const llega = tramo(f, desde + 18, desde + 30);
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-sep, sep].map((dx) => (
        <g key={dx} transform={`translate(${dx} 0) scale(1 ${parpadeo})`}>
          <ellipse rx={23} ry={27} fill="#fff" stroke={T} strokeWidth={6} />
          <circle cx={mira[0] * llega} cy={mira[1] * llega} r={10} fill={T} />
        </g>
      ))}
      <path d="M-20 58 Q0 40 20 58" fill="none" stroke={T} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

const Monumento = ({x, y, desde, fase, children}: {readonly x: number; readonly y: number; readonly desde: number; readonly fase: number; readonly children: React.ReactNode}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 7 + fase) * 7})`}>
      <g transform={`scale(${rebote(f, desde)}) rotate(${Math.sin(f / 11 + fase) * 2.5})`}>{children}</g>
    </g>
  );
};

const Cana = () => {
  const f = useCurrentFrame();
  const cae = tramo(f, 52, 70, -2200, 0, Easing.in(Easing.quad));
  const golpe = f >= 70 && f < 84 ? Math.sin(((f - 70) / 14) * Math.PI) : 0;
  const nivel = tramo(f, 74, 108, 0, 1, Easing.inOut(Easing.quad));
  const brinda = f >= 150 ? Math.sin((f - 150) / 5) * 6 * tramo(f, 150, 185, 1, 0.25) : 0;
  const latido = f > 110 ? 1 + Math.sin((f - 110) / 6) * 0.025 : 1;
  const alto = 400 * nivel;
  return (
    <g transform={`translate(540 ${1540 + cae}) rotate(${brinda}) scale(${(1 + golpe * 0.14) * latido} ${(1 - golpe * 0.12) * latido})`}>
      <clipPath id="vaso"><path d="M-150 -440 H150 L112 0 H-112 Z" /></clipPath>
      <path d="M-150 -440 H150 L112 0 H-112 Z" fill="#dff3ffcc" />
      <g clipPath="url(#vaso)">
        <rect x={-160} y={-alto} width={320} height={alto} fill="#ffb627" />
        <rect x={-96} y={-alto} width={34} height={alto} fill="#ffe08a" />
        {nivel > 0.1 ? Array.from({length: 14}, (_, i) => {
          const u = ((f * (1.4 + random(`v${i}`)) + i * 37) % 100) / 100;
          return <circle key={i} cx={-90 + random(`b${i}`) * 180} cy={-u * alto} r={5 + random(`r${i}`) * 7} fill="#fff6c9" opacity={0.85} />;
        }) : null}
      </g>
      <path d="M-150 -440 H150 L112 0 H-112 Z" fill="none" stroke={T} strokeWidth={16} strokeLinejoin="round" />
      {f >= 98 ? (
        <g transform={`translate(0 -425) scale(${rebote(f, 98, 12)})`}>
          <path d="M-175 10 C-230 -40 -175 -125 -110 -95 C-105 -185 40 -200 55 -115 C120 -160 215 -95 170 -20 C215 40 120 75 85 40 C60 85 -40 85 -60 45 C-100 85 -185 65 -175 10 Z" fill="#fff" {...raya} strokeWidth={14} />
        </g>
      ) : null}
      {f >= 104 ? <path d="M95 -395 q6 50 -2 78 q-14 22 -24 0 q-2 -30 4 -74 Z" transform={`translate(0 ${tramo(f, 104, 160, 0, 60)})`} fill="#fff" stroke={T} strokeWidth={6} /> : null}
    </g>
  );
};

// [palabras, fotograma en que aparecen, altura]
const PALABRAS: readonly (readonly [readonly [string, number][], number])[] = [
  [[['¿POR', 8], ['QUÉ', 18]], 45],
  [[['EN', 36], ['MADRID', 45]], 45],
  [[['SE', 72], ['PIDE', 84]], 45],
  [[['UNA', 112], ['CAÑA?', 124]], 210],
];

const Rotulos = () => {
  const f = useCurrentFrame();
  const indice = PALABRAS.filter(([p]) => f >= p[0][1]).length - 1;
  if (indice < 0) return null;
  const [palabras] = PALABRAS[indice];
  return (
    <div style={{position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26, fontFamily: 'Anton', fontSize: indice === 3 ? 180 : 150}}>
      {palabras.map(([texto, desde], i) => {
        if (f < desde) return null;
        const actual = i === palabras.length - 1 || f < palabras[i + 1][1];
        return (
          <div key={texto} style={{transform: `scale(${rebote(f, desde, 8)}) rotate(${actual ? -2 : 0}deg)`, padding: '0 22px', borderRadius: 18, lineHeight: 1.35, background: actual ? '#ffd23f' : 'transparent', color: actual ? T : '#fff', WebkitTextStroke: actual ? '0' : `16px ${T}`, paintOrder: 'stroke fill'}}>
            {texto}
          </div>
        );
      })}
    </div>
  );
};

export const Muestra = () => {
  const f = useCurrentFrame();
  const [espera] = useState(() => delayRender('fuente'));
  useEffect(() => {
    new FontFace('Anton', `url(${staticFile('fuentes/Anton.woff2')})`).load().then((fuente) => {
      document.fonts.add(fuente);
      continueRender(espera);
    });
  }, [espera]);
  const zoom = tramo(f, 0, 210, 1, 1.08);
  return (
    <AbsoluteFill style={{backgroundColor: '#3f8fe8'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(540 700) rotate(${f * 0.25})`}>
          {Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-200 -1600 L200 -1600 Z" transform={`rotate(${i * 30})`} fill="#5fb0f5" opacity={0.6} />)}
        </g>
        <g transform={`translate(540 1200) scale(${zoom}) translate(-540 -1200)`}>
          {[[-60, 560, 1], [830, 480, 0.8], [330, 720, 0.6]].map(([x, y, s], i) => (
            <path key={i} transform={`translate(${((x + f * (1 + i * 0.4)) % 1300)} ${y}) scale(${s})`} d="M0 60 C-10 10 60 -10 90 20 C100 -50 200 -50 215 15 C260 0 300 40 270 70 Z" fill="#fff" {...raya} />
          ))}
          <Torre x={80} alto={560} color="#4f9be0" pico={50} desde={4} />
          <Torre x={230} alto={660} color="#6fd0d8" pico={70} desde={8} />
          <Torre x={370} alto={700} color="#3f73c4" pico={30} desde={12} />
          <Torre x={950} alto={600} color="#4a5f9e" pico={20} desde={14} />
          <Casa x={90} ancho={180} alto={330} color="#e8705f" desde={16} />
          <Casa x={285} ancho={190} alto={420} color="#f4a259" desde={20} />
          <Casa x={915} ancho={180} alto={390} color="#9fd8cb" desde={28} />
          <Casa x={1080} ancho={170} alto={300} color="#f7c95c" desde={32} />
          <Cupula />
          {/* suelo: un mundo visto desde arriba */}
          <ellipse cx={540} cy={1900} rx={900} ry={625} fill="#4fb3ea" {...raya} />
          <path d="M-100 1480 Q120 1270 420 1285 Q300 1360 80 1420 Z M700 1288 Q960 1300 1180 1470 L960 1420 Q900 1340 700 1288 Z M180 1920 Q330 1700 560 1780 Q800 1840 900 1920 Z" fill="#7cc95a" {...raya} />
          {Array.from({length: 9}, (_, i) => <path key={i} d="M0 0 q20 -14 40 0 t40 0" transform={`translate(${60 + ((i * 263) % 960) + Math.sin(f / 10 + i) * 12} ${1390 + ((i * 131) % 420)})`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}
        </g>
        <Monumento x={170} y={1650} desde={112} fase={0}>
          <path d="M-125 130 L-48 -40 L-20 -250 H20 L48 -40 L125 130 H55 Q0 40 -55 130 Z" fill="#b5773c" {...raya} />
          <path d="M-60 -38 H60 M-30 -160 H30 M0 -250 V-300" fill="none" {...raya} />
          <Ojos x={0} y={-90} sep={24} mira={[10, -9]} desde={112} />
        </Monumento>
        <Monumento x={420} y={1780} desde={124} fase={2}>
          <path d="M-175 90 L0 -190 L175 90 Z" fill="#f2c45a" {...raya} />
          <path d="M-125 10 H125 M-75 -70 H75" stroke="#b98a2e" strokeWidth={7} />
          <Ojos x={0} y={-30} sep={30} mira={[5, -12]} desde={124} />
        </Monumento>
        <Monumento x={725} y={1720} desde={136} fase={4}>
          <rect x={-70} y={-170} width={140} height={310} fill="#e8b85c" {...raya} />
          <path d="M-85 -170 L0 -300 L85 -170 Z" fill="#33406e" {...raya} />
          <circle cx={0} cy={-105} r={46} fill="#fff" {...raya} />
          <path d="M0 -135 V-105 H24" fill="none" {...raya} />
          <Ojos x={0} y={0} sep={28} mira={[-7, -12]} desde={136} />
        </Monumento>
        <Monumento x={945} y={1650} desde={148} fase={1}>
          <path d="M-70 110 L-45 -130 H45 L70 110 Z M40 -110 L75 -250 L105 -245 L70 -95" fill="#79cdb8" {...raya} />
          <path d="M72 -250 h36 l-6 -30 h-24 Z M90 -282 q-28 -30 0 -60 q28 30 0 60 Z" fill="#ffd23f" {...raya} />
          <circle cx={0} cy={-180} r={68} fill="#79cdb8" {...raya} />
          <path d="M-62 -215 L-100 -250 M-30 -244 L-48 -295 M10 -248 V-305 M48 -232 L80 -280" fill="none" {...raya} />
          <rect x={-85} y={105} width={170} height={80} fill="#e7d3a1" {...raya} />
          <Ojos x={0} y={-195} sep={26} mira={[-12, -7]} desde={148} />
        </Monumento>
        <Cana />
        {f >= 170 ? <g transform={`translate(900 690) rotate(${Math.sin(f / 5) * 8}) scale(${rebote(f, 170, 12)})`}><text textAnchor="middle" fontFamily="Anton" fontSize={300} fill="#ffd23f" stroke={T} strokeWidth={22} paintOrder="stroke">?</text></g> : null}
      </svg>
      <Rotulos />
      <Audio src={staticFile('clips/porque_muestra.wav')} />
    </AbsoluteFill>
  );
};
