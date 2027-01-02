import {raya, T} from '../comun';
import {Ojo} from '../Escena2';

/** El diafragma: cúpula de músculo con cara. (0,0) es su centro. */
export const Diafragma = ({cara = 'normal', sombra = false}: {readonly cara?: 'normal' | 'susto'; readonly sombra?: boolean}) => (
  <g>
    <path d="M-390 110 C-330 -130 -150 -150 0 -150 C150 -150 330 -130 390 110 C260 20 130 10 0 30 C-130 10 -260 20 -390 110 Z" fill={sombra ? T : '#e5484d'} {...raya} strokeWidth={14} />
    {sombra ? null : (
      <>
        <path d="M-280 -30 C-230 -5 -215 10 -210 35 M280 -30 C230 -5 215 10 210 35" fill="none" stroke="#b7313a" strokeWidth={14} strokeLinecap="round" />
        <Ojo x={-75} y={-65} r={cara === 'susto' ? 50 : 40} />
        <Ojo x={75} y={-65} r={cara === 'susto' ? 50 : 40} />
        {cara === 'susto' ? <ellipse cy={-5} rx={24} ry={26} fill="#7a2c3a" {...raya} /> : <path d="M-35 -10 Q0 18 35 -10" fill="none" {...raya} />}
      </>
    )}
  </g>
);

/** Pulmones y tráquea; aire va de 0 (vacíos) a 1 (llenos). (0,0) es su centro. */
export const Pulmones = ({aire}: {readonly aire: number}) => (
  <g>
    <path d="M0 -330 V-130 L-80 -60 M0 -130 L80 -60" fill="none" {...raya} strokeWidth={46} />
    <path d="M0 -330 V-130 L-80 -60 M0 -130 L80 -60" fill="none" stroke="#ffd9c9" strokeWidth={28} strokeLinecap="round" />
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l * (0.9 + aire * 0.12)} ${0.92 + aire * 0.12})`}>
        <path d="M45 -130 C120 -240 300 -90 310 90 C320 220 270 250 190 220 C120 200 60 220 45 190 C30 120 30 -40 45 -130 Z" fill="#ff9fb8" {...raya} strokeWidth={12} />
        <path d="M90 -30 C160 -40 170 40 250 50 M100 60 C150 70 160 120 210 140" fill="none" stroke="#d9678a" strokeWidth={13} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
