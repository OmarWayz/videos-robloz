import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {readonly lineas: readonly string[]; readonly destacada?: number; readonly y: number};

/** Texto en pantalla. Colócalo dentro de un <Sequence> para darle tiempo. */
export const Rotulo = ({lineas, destacada, y}: Props) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const [espera] = useState(() => delayRender('Fuente Cabin'));
  useEffect(() => {
    const fuente = new FontFace('Cabin', `url(${staticFile('fuentes/Cabin_700Bold.ttf')})`, {weight: '700'});
    fuente.load().then((f) => {
      document.fonts.add(f);
      continueRender(espera);
    }).catch(cancelRender);
  }, [espera]);
  const opacity = interpolate(frame, [0, 5, durationInFrames - 4, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sube = interpolate(frame, [0, 8], [22, 0], {extrapolateRight: 'clamp', easing: (x) => 1 - (1 - x) ** 3});
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity, transform: `translateY(${sube}px)`, fontFamily: 'Cabin', fontWeight: 700, fontSize: 84, lineHeight: 1.15, textShadow: '0 0 4px #080810, 0 3px 10px rgba(0,0,0,.9), 0 0 34px rgba(0,0,0,.8)'}}>
      {lineas.map((l, i) => (
        <div key={l} style={{color: i === destacada ? '#ffbe46' : '#fff'}}>{l}</div>
      ))}
    </div>
  );
};
