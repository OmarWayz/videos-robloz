import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from '../comun';
import {Fondo, Ojo} from '../Escena2';
import {Hic, brinco} from './Hip';
import {Persona} from './Persona';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Comer', 0.2], ['demasiado', 0.68], ['rápido,', 1.08]],
  [['beber', 1.56], ['bebidas', 1.96], ['con', 2.44], ['gas,', 2.52]],
  [['tragar', 2.84], ['aire', 3.24]],
  [['o', 3.56], ['pasar', 3.72], ['de', 3.96]],
  [['una', 4.12], ['emoción', 4.28], ['a', 4.68], ['otra', 4.84]],
  [['pueden', 5.08], ['desencadenar', 5.48]],
  [['el', 6.2], ['hipo.', 6.36]],
  [['Y', 7.15], ['aunque', 7.2], ['normalmente', 7.48]],
  [['desaparece', 8.04], ['solo,', 8.68]],
  [['los', 9.3], ['científicos', 9.35]],
  [['todavía', 10.04], ['no', 10.52], ['conocen', 10.68]],
  [['completamente', 11.16]],
  [['su', 11.72], ['función', 11.88], ['biológica.', 12.28]],
];

const Etiqueta = ({texto, color = '#ffd23f'}: {readonly texto: string; readonly color?: string}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(540 1690) rotate(-3) scale(${rebote(f, 4, 11)})`}>
      <rect x={-420} y={-100} width={840} height={200} rx={45} fill={color} {...raya} strokeWidth={14} />
      <text y={48} textAnchor="middle" fontFamily="Anton" fontSize={125} fill={T}>{texto}</text>
    </g>
  );
};

const Comida = () => {
  const f = useCurrentFrame();
  const mordisco = Math.floor(tramo(f, 8, 44, 0, 4));
  return (
    <>
      <Fondo color="#f4895f" rayo="#f89d75" />
      <g transform={`translate(540 ${1070 + Math.sin(f * 1.4) * 12}) scale(${rebote(f, 0, 10) * 1.25})`}>
        <mask id="mordida">
          <rect x={-500} y={-500} width={1000} height={1000} fill="#fff" />
          {[[290, -90], [250, 60], [190, -190], [180, 140]].slice(0, mordisco).map(([x, y]) => <circle key={x} cx={x} cy={y} r={115} fill="#000" />)}
        </mask>
        <g mask="url(#mordida)">
          <path d="M-290 -40 C-280 -330 280 -330 290 -40 Z" fill="#e8a24c" {...raya} />
          <path d="M-310 -40 Q-240 30 -160 -20 Q-80 40 0 -20 Q80 40 160 -20 Q240 30 310 -40 Z" fill="#7cc95a" {...raya} />
          <rect x={-290} y={0} width={580} height={85} rx={40} fill="#8a4a2b" {...raya} />
          <path d="M-280 5 H280 L200 65 L150 10 Z" fill="#ffd23f" {...raya} />
          <path d="M-290 95 H290 C280 200 -280 200 -290 95 Z" fill="#e8a24c" {...raya} />
          {[[-170, -170], [-60, -220], [50, -160], [150, -200], [-100, -110]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={18} ry={10} fill="#fff3cf" />)}
        </g>
      </g>
      <Etiqueta texto="COMER RÁPIDO" />
    </>
  );
};

const Refresco = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform={`translate(540 1100) rotate(${Math.sin(f / 5) * 5}) scale(${rebote(f, 0, 10)})`}>
        <path d="M60 -300 L130 -520 H220" fill="none" {...raya} strokeWidth={46} />
        <path d="M60 -300 L130 -520 H220" fill="none" stroke="#fff" strokeWidth={28} strokeLinecap="round" />
        <path d="M-260 -300 H260 L200 380 H-200 Z" fill="#e5484d" {...raya} strokeWidth={16} />
        <rect x={-290} y={-360} width={580} height={80} rx={30} fill="#fff" {...raya} strokeWidth={14} />
        <Ojo x={-80} y={-20} r={48} />
        <Ojo x={80} y={-20} r={48} />
        <path d="M-70 90 Q0 170 70 90 Z" fill="#7a2c3a" {...raya} />
      </g>
      {Array.from({length: 14}, (_, i) => {
        const u = ((f + i * 7) % 30) / 30;
        return <circle key={i} cx={130 + ((i * 197) % 830)} cy={1500 - u * 800} r={18 + (i % 4) * 9} fill="#ffffff66" stroke="#fff" strokeWidth={7} opacity={Math.sin(u * Math.PI)} />;
      })}
      <Etiqueta texto="GAS" />
    </>
  );
};

const TragaAire = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Fondo color="#3f8fe8" rayo="#529ef0" />
      <g transform="translate(400 1150)">
        <Persona boca="hic" mira={14} />
      </g>
      {[0, 1, 2, 3].map((i) => {
        const u = ((f + i * 5) % 20) / 20;
        return <path key={i} d="M0 0 q-40 -30 -80 0 t-80 0" transform={`translate(${1150 - u * 620} ${1285 + (i - 1.5) * 90 * (1 - u)})`} fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />;
      })}
      <Etiqueta texto="TRAGAR AIRE" />
    </>
  );
};

const Emociones = () => {
  const f = useCurrentFrame(); // empieza en 3,5 s
  const cambia = f >= 30; // "a otra"
  const giro = tramo(f, 26, 34, 0, 1);
  return (
    <>
      <Fondo color={cambia ? '#3b3f8f' : '#7a4fc9'} rayo={cambia ? '#474ca3' : '#8d63da'} />
      <g transform={`translate(540 1150) scale(${rebote(f, 0, 10) * Math.abs(Math.cos(giro * Math.PI))} ${rebote(f, 0, 10)}) rotate(${Math.sin(f / 4) * 5})`}>
        <circle r={370} fill={cambia ? '#6fd0d8' : '#ffd23f'} {...raya} strokeWidth={18} />
        <Ojo x={-125} y={-90} r={62} />
        <Ojo x={125} y={-90} r={62} />
        {cambia ? (
          <>
            <path d="M-150 200 Q0 40 150 200" fill="none" {...raya} strokeWidth={30} />
            <path d={`M-140 ${10 + ((f * 9) % 90)} q-35 60 0 75 q35 -15 0 -75 Z`} fill="#3f8fe8" {...raya} />
          </>
        ) : (
          <path d="M-170 70 Q0 300 170 70 Z" fill="#7a2c3a" {...raya} strokeWidth={16} />
        )}
      </g>
      <Etiqueta texto="EMOCIONES" />
    </>
  );
};

const Desencadena = () => {
  const f = useCurrentFrame(); // empieza en 5,0 s
  const golpes = [16, 38];
  const b = brinco(f, golpes);
  return (
    <>
      <Fondo color="#e5684d" rayo="#ee7a5c" />
      <g transform="translate(540 1200)">
        <Persona boca={b > 0 ? 'hic' : 'normal'} brinco={b} />
      </g>
      <Hic en={16} x={260} y={820} talla={180} />
      <Hic en={38} x={830} y={860} giro={12} talla={200} />
    </>
  );
};

const Solo = () => {
  const f = useCurrentFrame(); // empieza en 7,0 s
  const calma = tramo(f, 30, 50);
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <g transform="translate(540 1200)">
        <Persona boca="normal" mira={Math.sin(f / 7) * 8} />
      </g>
      <g transform={`translate(800 ${830 - calma * 260}) scale(${1 - calma})`} opacity={1 - calma}>
        <text textAnchor="middle" fontFamily="Anton" fontSize={170} fill="#ffd23f" stroke={T} strokeWidth={22} paintOrder="stroke">¡hic!</text>
      </g>
      {f >= 48 ? (
        <g transform={`translate(830 820) scale(${rebote(f, 48, 10)})`}>
          <circle r={115} fill="#7cc95a" {...raya} strokeWidth={14} />
          <path d="M-55 0 L-15 42 L60 -40" fill="none" stroke="#fff" strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </>
  );
};

const Ciencia = () => {
  const f = useCurrentFrame(); // empieza en 9,2 s
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      <g transform={`translate(540 ${900 + Math.sin(f / 8) * 18}) scale(${rebote(f, 22, 12)}) rotate(${Math.sin(f / 11) * 4})`}>
        <text textAnchor="middle" fontFamily="Anton" fontSize={260} fill="#ffd23f" stroke={T} strokeWidth={30} paintOrder="stroke">¿HIC?</text>
      </g>
      <g transform={`translate(540 ${1330 + Math.sin(f / 9) * 8}) scale(${rebote(f, 0, 11)})`}>
        <path d="M-240 600 Q-240 140 0 125 Q240 140 240 600 Z" fill="#fff" {...raya} strokeWidth={12} />
        <path d="M-80 140 L0 260 L80 140" fill="#2aa6a1" {...raya} />
        <circle r={170} fill="#f2b48a" {...raya} strokeWidth={12} />
        <path d="M-170 -15 C-195 -220 195 -220 170 -15 C90 -110 -90 -110 -170 -15 Z" fill="#c8503c" {...raya} />
        {[-65, 65].map((o) => (
          <g key={o}>
            <Ojo x={o} y={5} r={32} dx={Math.sin(f / 10) * 8} />
            <circle cx={o} cy={9} r={58} fill="none" stroke={T} strokeWidth={10} />
          </g>
        ))}
        <path d="M-40 105 Q0 85 40 105" fill="none" {...raya} />
      </g>
      {f >= 54 ? [[180, 1150, 54], [900, 1200, 66], [200, 1620, 78], [880, 1650, 90]].map(([x, y, d]) => (
        <text key={x} x={x} y={y} textAnchor="middle" fontFamily="Anton" fontSize={170 * rebote(f, d, 10)} fill="#fff" stroke={T} strokeWidth={18} paintOrder="stroke" transform={`rotate(${Math.sin((f + d) / 6) * 10} ${x} ${y - 60})`}>?</text>
      )) : null}
    </>
  );
};

const PLANOS = [[Comida, 0, 46], [Refresco, 46, 84], [TragaAire, 84, 106], [Emociones, 106, 152], [Desencadena, 152, 213], [Solo, 213, 279], [Ciencia, 279, 394]] as const;

export const Escena4 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/hipo4.wav')} />
  </AbsoluteFill>
);
