import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const W = 1080;
export const H = 1920;
export type Punto = readonly [number, number, number]; // x, y (0 a 1) y zoom

export const entre = (f: number, a: number, b: number, de = 0, hasta = 1, easing = Easing.inOut(Easing.ease)) =>
  interpolate(f, [a, b], [de, hasta], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** Imagen con movimiento de cámara. Los hijos van pegados a la imagen (mismas coordenadas). */
export const Camara = ({src, desde, hasta, easing = Easing.inOut(Easing.ease), children}: {
  readonly src: string; readonly desde: Punto; readonly hasta: Punto; readonly easing?: (t: number) => number; readonly children?: React.ReactNode;
}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = entre(f, 0, durationInFrames, 0, 1, easing);
  const [x, y, z] = [0, 1, 2].map((i) => desde[i] + (hasta[i] - desde[i]) * t);
  const tx = Math.min(0, Math.max(W - W * z, W / 2 - x * W * z));
  const ty = Math.min(0, Math.max(H - H * z, H / 2 - y * H * z));
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
      <Img src={staticFile(`imagenes/${src}.jpg`)} style={{width: W, height: H, objectFit: 'cover'}} />
      {children}
    </AbsoluteFill>
  );
};

/** Luz suave que se suma a la imagen. */
export const Luz = ({x, y, r, color, fuerza}: {readonly x: number; readonly y: number; readonly r: number; readonly color: string; readonly fuerza: number}) => (
  <div style={{position: 'absolute', left: x * W - r, top: y * H - r, width: r * 2, height: r * 2, borderRadius: '50%', opacity: fuerza, mixBlendMode: 'screen', background: `radial-gradient(circle, ${color} 0%, transparent 68%)`}} />
);

/** Motas que flotan por delante, para dar profundidad. */
export const Motas = ({color = '#9fe8ff', n = 45}: {readonly color?: string; readonly n?: number}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {new Array(n).fill(0).map((_, i) => {
        const r = 2 + random(`r${i}`) * 7;
        const x = (random(`x${i}`) * W + Math.sin(f / 30 + i) * 30) % W;
        const y = (((random(`y${i}`) * H - f * (0.8 + random(`v${i}`) * 3)) % H) + H) % H;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: r, background: color, opacity: 0.12 + random(`o${i}`) * 0.3, filter: `blur(${r / 4}px)`}} />;
      })}
    </AbsoluteFill>
  );
};
