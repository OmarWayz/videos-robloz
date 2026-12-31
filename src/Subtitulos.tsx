import {useEffect, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

/** [palabra, segundo en que el narrador la dice] */
export type Palabra = readonly [string, number];
export type Frase = {readonly lineas: readonly (readonly Palabra[])[]; readonly hasta: number; readonly y: number};

/** Subtítulos que aparecen palabra a palabra, al ritmo de la voz. */
export const Subtitulos = ({frases}: {readonly frases: readonly Frase[]}) => {
  const f = useCurrentFrame();
  const [espera] = useState(() => delayRender('Fuente Cabin'));
  useEffect(() => {
    new FontFace('Cabin', `url(${staticFile('fuentes/Cabin_700Bold.ttf')})`, {weight: '700'}).load().then((fuente) => {
      document.fonts.add(fuente);
      continueRender(espera);
    }).catch(cancelRender);
  }, [espera]);
  const t = f / 30;
  const frase = frases.find((x) => t >= x.lineas[0][0][1] && t < x.hasta);
  if (!frase) return null;
  const actual = [...frase.lineas.flat()].reverse().find((p) => t >= p[1]);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: frase.y, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, fontSize: 88, lineHeight: 1.18, textShadow: '0 0 4px #080810, 0 3px 10px rgba(0,0,0,.9), 0 0 34px rgba(0,0,0,.8)'}}>
        {frase.lineas.map((linea) => (
          <div key={linea[0][1]}>
            {linea.map((p, i) => {
              const salto = interpolate(t * 30, [p[1] * 30, p[1] * 30 + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2.2))});
              return (
                <span key={p[1]}>
                  {i > 0 ? ' ' : ''}
                  <span style={{display: 'inline-block', opacity: t >= p[1] ? 1 : 0, transform: `translateY(${(1 - salto) * 30}px) scale(${0.7 + 0.3 * salto})`, color: p === actual ? '#ffbe46' : '#fff'}}>{p[0]}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
