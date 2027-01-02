import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, raya, rebote, tramo, type Bloque} from './comun';
import {Fondo, Ojo} from './Escena2';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Así', 0.2], ['que', 0.6], ['tu', 0.68], ['cerebro', 0.92]],
  [['no', 1.32], ['adivina:', 1.48]],
  [['lleva', 1.96], ['la', 2.52], ['cuenta', 2.6]],
  [['mientras', 2.92], ['duermes.', 3.32]],
  [['¿Te', 4.3], ['ha', 4.44], ['pasado?', 4.6]],
  [['Cuéntalo', 5.52], ['en', 5.88], ['los', 5.96], ['comentarios', 6.12]],
  [['y', 6.68], ['comparte', 6.84], ['el', 7.32], ['video.', 7.48]],
];

const Cuenta = () => {
  const f = useCurrentFrame();
  const hora = Math.min(7, Math.floor(tramo(f, 40, 104, 0, 7)));
  return (
    <>
      <Fondo color="#3b3f8f" rayo="#474ca3" />
      {[[140, 640], [940, 700], [200, 1700], [880, 1640], [560, 600]].map(([x, y], i) => <text key={x} x={x} y={y} textAnchor="middle" fontSize={60 + Math.sin(f / 6 + i) * 18} fill="#ffe08a">✦</text>)}
      <g transform={`translate(540 ${1020 + Math.sin(f / 8) * 16}) scale(${rebote(f, 0, 12) * 0.92})`}>
        <path d="M-40 250 C-200 300 -380 220 -350 80 C-470 0 -420 -200 -280 -200 C-270 -340 -60 -380 10 -280 C100 -380 320 -330 310 -190 C450 -170 470 30 350 90 C390 240 180 320 60 250 Z" fill="#ff9fb8" {...raya} strokeWidth={14} />
        <path d="M0 -270 C-40 -200 40 -160 0 -90 M-300 -80 C-230 -130 -180 -60 -220 -10 M300 -70 C220 -120 180 -50 230 0 M-250 150 C-180 100 -130 150 -150 200" fill="none" stroke="#d9678a" strokeWidth={14} strokeLinecap="round" />
        <Ojo x={-85} y={0} r={44} dx={f > 36 ? 8 : 0} />
        <Ojo x={85} y={0} r={44} dx={f > 36 ? 8 : 0} />
        <path d="M-55 105 Q0 150 55 105" fill="none" {...raya} />
      </g>
      {/* marcador: las horas que lleva contadas */}
      <g transform={`translate(540 1500) scale(${rebote(f, 30, 12)})`}>
        <rect x={-440} y={-150} width={880} height={300} rx={45} fill="#fff" {...raya} strokeWidth={12} />
        <text y={-60} textAnchor="middle" fontFamily="Anton" fontSize={68} fill={T}>HORAS DORMIDO</text>
        {Array.from({length: 7}, (_, i) => (
          <g key={i} transform={`translate(${-330 + i * 110} 45) scale(${i < hora ? 1.08 : 1})`}>
            <circle r={48} fill={i < hora ? '#ffd23f' : '#dfe2fa'} {...raya} strokeWidth={7} />
            <text y={22} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={T} opacity={i < hora ? 1 : 0.3}>{i + 1}</text>
          </g>
        ))}
      </g>
    </>
  );
};

const Pasado = () => {
  const f = useCurrentFrame(); // empieza en 4,1 s
  return (
    <>
      <Fondo color="#7a4fc9" rayo="#8d63da" />
      <g transform={`translate(540 1180) scale(${rebote(f, 0, 10)}) rotate(${Math.sin(f / 3) * 3})`}>
        <path d="M-180 250 L-230 330 M180 250 L230 330" {...raya} strokeWidth={34} />
        {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 230} -280) rotate(${l * 35})`}><path d="M-140 40 A140 130 0 0 1 140 40 Z" fill="#ffd23f" {...raya} strokeWidth={12} /></g>)}
        <circle r={330} fill="#e5484d" {...raya} strokeWidth={16} />
        <circle r={262} fill="#fff" {...raya} strokeWidth={12} />
        <Ojo x={-85} y={-110} r={52} />
        <Ojo x={85} y={-110} r={52} />
        <rect x={-190} y={0} width={380} height={140} rx={26} fill={T} />
        <text y={115} textAnchor="middle" fontFamily="Anton" fontSize={130} fill="#7dffa8">6:58</text>
        <path d="M-40 195 Q0 225 40 195" fill="none" {...raya} />
      </g>
    </>
  );
};

const Boton = ({y, texto, color, desde, icono}: {readonly y: number; readonly texto: string; readonly color: string; readonly desde: number; readonly icono: 'burbuja' | 'flecha'}) => {
  const f = useCurrentFrame();
  const late = f > desde + 16 ? 1 + Math.sin((f - desde) / 4) * 0.035 : 1;
  return (
    <g transform={`translate(540 ${y}) scale(${rebote(f, desde, 12) * late}) rotate(-2)`}>
      <rect x={-430} y={-120} width={860} height={240} rx={120} fill={color} {...raya} strokeWidth={14} />
      <circle cx={-305} r={82} fill="#fff" {...raya} />
      {icono === 'burbuja' ? (
        <path d="M-350 -30 Q-350 -50 -330 -50 H-280 Q-260 -50 -260 -30 V10 Q-260 30 -280 30 H-305 L-340 55 L-332 30 Q-350 28 -350 10 Z" fill="#6c7bea" {...raya} strokeWidth={6} />
      ) : (
        <path d="M-300 -50 L-250 -5 L-300 40 V16 Q-335 12 -355 45 Q-355 -22 -300 -26 Z" fill="#7cc95a" {...raya} strokeWidth={6} />
      )}
      <text x={80} y={48} textAnchor="middle" fontFamily="Anton" fontSize={132} fill={T}>{texto}</text>
    </g>
  );
};

const Final = () => {
  const f = useCurrentFrame(); // empieza en 5,4 s
  return (
    <>
      <Fondo color="#2aa6a1" rayo="#3ab8b3" />
      <Boton y={900} texto="COMENTA" color="#ffd23f" desde={3} icono="burbuja" />
      <Boton y={1230} texto="COMPARTE" color="#fff" desde={42} icono="flecha" />
      {Array.from({length: 8}, (_, i) => {
        const u = ((f + i * 13) % 55) / 55;
        return <text key={i} x={90 + ((i * 149) % 900)} y={1900 - u * 520} textAnchor="middle" fontSize={50 + (i % 3) * 22} opacity={Math.sin(u * Math.PI)}>{['❤️', '💬', '⏰', '👍'][i % 4]}</text>;
      })}
    </>
  );
};

const PLANOS = [[Cuenta, 0, 123], [Pasado, 123, 163], [Final, 163, 270]] as const;

export const Escena5 = () => (
  <AbsoluteFill style={{backgroundColor: T}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {PLANOS.map(([Plano, a, b]) => (
        <Sequence key={a} from={a} durationInFrames={b - a} layout="none"><Plano /></Sequence>
      ))}
    </svg>
    <Rotulos bloques={BLOQUES} />
    <Audio src={staticFile('clips/porque5.wav')} />
  </AbsoluteFill>
);
