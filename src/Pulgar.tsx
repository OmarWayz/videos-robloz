import {Img, random, staticFile, useCurrentFrame} from 'remotion';
import {H, W} from './Camara';

type Props = {
  readonly src: string;
  /** punta del pulgar, en píxeles del lienzo */
  readonly en: readonly [number, number];
  readonly radio: number;
  /** cuánto se desplaza al tocar */
  readonly alcance: readonly [number, number];
  /** punto de la pantalla donde aparece el toque */
  readonly pantalla: readonly [number, number];
};

/** El pulgar que toca y desliza sobre el móvil. Va dentro de <Camara>. */
export const Pulgar = ({src, en, radio, alcance, pantalla}: Props) => {
  const f = useCurrentFrame();
  const ciclo = Math.floor(f / 11);
  const t = (f % 11) / 11;
  const empuje = Math.sin(Math.PI * Math.min(1, t / 0.7));
  const desliza = random(`tipo${ciclo}`) > 0.6 ? (t - 0.4) * 1.6 : 0; // a veces desliza en vez de pulsar
  const lado = random(`lado${ciclo}`) - 0.5;
  const dx = alcance[0] * empuje + lado * radio * 0.18 * empuje;
  const dy = alcance[1] * empuje - desliza * radio * 0.4 * empuje;
  const [x, y] = en;
  const mascara = `radial-gradient(ellipse ${radio}px ${radio}px at ${x}px ${y}px, #000 55%, transparent 100%)`;
  const onda = Math.max(0, t - 0.35) / 0.65;
  const r = radio * (0.15 + onda * 0.7);
  return (
    <>
      <Img src={staticFile(`imagenes/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover', WebkitMaskImage: mascara, maskImage: mascara, transform: `translate(${dx}px, ${dy}px)`}} />
      {onda > 0 ? <div style={{position: 'absolute', left: pantalla[0] + lado * radio * 0.4 - r, top: pantalla[1] - desliza * radio * 0.4 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${Math.max(2, radio * 0.07)}px solid #fff`, opacity: (1 - onda) * 0.85, mixBlendMode: 'screen'}} /> : null}
    </>
  );
};
