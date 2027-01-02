import {T, raya} from '../comun';
import {Ojo} from '../Escena2';

type Boca = 'normal' | 'hic' | 'aguanta' | 'susto' | 'bebe';

/** La persona con hipo, de medio cuerpo. La cabeza está en (0,0). */
export const Persona = ({boca = 'normal', piel = '#f2b48a', mira = 0, brinco = 0}: {readonly boca?: Boca; readonly piel?: string; readonly mira?: number; readonly brinco?: number}) => (
  <g transform={`translate(0 ${-brinco * 70}) scale(${1 - brinco * 0.04} ${1 + brinco * 0.07})`}>
    <path d="M-300 900 Q-300 250 0 230 Q300 250 300 900 Z" fill="#7cc95a" {...raya} strokeWidth={12} />
    <circle r={250} fill={piel} {...raya} strokeWidth={12} />
    <path d="M-250 -20 C-285 -290 20 -345 175 -215 C265 -165 250 -65 240 -45 C150 -160 60 -80 -35 -175 C-85 -85 -170 -100 -250 -20 Z" fill="#5a3825" {...raya} />
    {boca === 'aguanta' ? (
      <>
        <path d="M-130 10 Q-90 -25 -50 10 M50 10 Q90 -25 130 10" fill="none" {...raya} strokeWidth={13} />
        <circle cx={-150} cy={95} r={72} fill={piel} {...raya} />
        <circle cx={150} cy={95} r={72} fill={piel} {...raya} />
        <path d="M-35 120 H35" {...raya} strokeWidth={14} />
      </>
    ) : (
      <>
        <Ojo x={-85} y={0} r={boca === 'susto' || boca === 'hic' ? 56 : 44} dx={mira} />
        <Ojo x={85} y={0} r={boca === 'susto' || boca === 'hic' ? 56 : 44} dx={mira} />
        {boca === 'normal' ? <path d="M-60 120 Q0 155 60 120" fill="none" {...raya} /> : null}
        {boca === 'hic' || boca === 'susto' ? <ellipse cy={135} rx={boca === 'susto' ? 65 : 45} ry={boca === 'susto' ? 80 : 52} fill="#7a2c3a" {...raya} /> : null}
        {boca === 'bebe' ? <circle cy={125} r={22} fill="#7a2c3a" {...raya} /> : null}
      </>
    )}
    <path d={`M-22 45 Q0 62 22 45`} fill="none" stroke={T} strokeWidth={7} strokeLinecap="round" />
  </g>
);
