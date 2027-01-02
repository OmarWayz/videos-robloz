import {useEffect, useState} from 'react';
import {Easing, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';

export const T = '#1b1a3a'; // color del contorno
export const raya = {stroke: T, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

export const tramo = (f: number, a: number, b: number, de = 0, hasta = 1, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [de, hasta], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const rebote = (f: number, desde: number, dur = 14) => tramo(f, desde, desde + dur, 0, 1, Easing.out(Easing.back(2)));

// palabra y segundo en que se oye
export type Bloque = readonly (readonly [string, number])[];

/** Palabras grandes arriba; la que se está diciendo va sobre amarillo. */
export const Rotulos = ({bloques, talla = 118}: {readonly bloques: readonly Bloque[]; readonly talla?: number}) => {
  const f = useCurrentFrame();
  const [espera] = useState(() => delayRender('fuente'));
  useEffect(() => {
    new FontFace('Anton', `url(${staticFile('fuentes/Anton.woff2')})`).load().then((fuente) => {
      document.fonts.add(fuente);
      continueRender(espera);
    });
  }, [espera]);
  const en = (s: number) => Math.round(s * 30);
  const indice = bloques.filter((b) => f >= en(b[0][1])).length - 1;
  if (indice < 0) return null;
  const palabras = bloques[indice];
  return (
    <div style={{position: 'absolute', top: 170, left: 50, right: 50, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 24px', fontFamily: 'Anton', fontSize: talla, textTransform: 'uppercase'}}>
      {palabras.map(([texto, s], i) => {
        const actual = f >= en(s) && (i === palabras.length - 1 || f < en(palabras[i + 1][1]));
        return (
          <div key={`${indice}-${i}`} style={{visibility: f >= en(s) ? 'visible' : 'hidden', transform: `scale(${rebote(f, en(s), 7)}) rotate(${actual ? -2 : 0}deg)`, padding: '0 20px', borderRadius: 18, lineHeight: 1.35, background: actual ? '#ffd23f' : 'transparent', color: actual ? T : '#fff', WebkitTextStroke: actual ? '0' : `14px ${T}`, paintOrder: 'stroke fill'}}>
            {texto}
          </div>
        );
      })}
    </div>
  );
};
