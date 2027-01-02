import {T} from '../comun';
import {rebote} from '../comun';
import {useCurrentFrame} from 'remotion';
import {useTexto} from './idioma';

/** Globo "¡HIC!" que aparece en el fotograma dado. */
export const Hic = ({en, x, y, giro = -10, talla = 150}: {readonly en: number; readonly x: number; readonly y: number; readonly giro?: number; readonly talla?: number}) => {
  const f = useCurrentFrame();
  const t = useTexto();
  if (f < en || f > en + 24) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${rebote(f, en, 8)})`}>
      <text textAnchor="middle" fontFamily="Anton" fontSize={talla} fill="#ffd23f" stroke={T} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">{t('¡HIC!', 'HIC!')}</text>
    </g>
  );
};

/** Cuánto salta el cuerpo con cada hipo (0 a 1). */
export const brinco = (f: number, golpes: readonly number[]) => golpes.reduce((v, g) => (f >= g && f < g + 9 ? Math.sin(((f - g) / 9) * Math.PI) : v), 0);
