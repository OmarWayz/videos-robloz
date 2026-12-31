import {Img, random, staticFile, useCurrentFrame} from 'remotion';
import {H, W} from './Camara';

// Fotograma de cada pulsación del audio del teclado, contado desde que empieza a sonar.
const PULSOS = [1, 3, 6, 8, 11, 15, 17, 22, 26, 29, 34, 36, 40, 43, 45, 47, 51, 55, 58, 62, 65, 70, 73, 75, 79, 87, 91, 95, 98, 100, 104];
const CURVA = [1, 0.75, 0.3];

export type Mano = {readonly centro: readonly [number, number]; readonly radio: number; readonly dedos: readonly (readonly [number, number])[]};

/** Recorta un óvalo suave de la propia imagen y lo desplaza, para que la mano se mueva. */
const Trozo = ({src, x, y, r, dy}: {readonly src: string; readonly x: number; readonly y: number; readonly r: number; readonly dy: number}) => {
  const mascara = `radial-gradient(ellipse ${r}px ${r}px at ${x}px ${y}px, #000 55%, transparent 100%)`;
  return (
    <Img src={staticFile(`imagenes/${src}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover', WebkitMaskImage: mascara, maskImage: mascara, transform: `translateY(${dy}px)`}} />
  );
};

/** `desfase`: fotogramas que llevaba sonando el teclado cuando empieza esta toma. */
export const Dedos = ({src, manos, desfase}: {readonly src: string; readonly manos: readonly Mano[]; readonly desfase: number}) => {
  const f = useCurrentFrame() + desfase;
  // cada pulsación la da un dedo distinto, alternando las dos manos
  const golpes = PULSOS.map((p, i) => ({m: i % manos.length, d: Math.floor(random(`dedo${i}`) * manos[i % manos.length].dedos.length), fuerza: CURVA[f - p] ?? 0})).filter((g) => g.fuerza > 0);
  return (
    <>
      {manos.map((mano, m) => {
        const empuje = Math.max(0, ...golpes.filter((g) => g.m === m).map((g) => g.fuerza));
        const baile = Math.sin(f / 2.3 + m * 3) * 1.5;
        return <Trozo key={m} src={src} x={mano.centro[0]} y={mano.centro[1]} r={mano.radio} dy={empuje * 4 + baile} />;
      })}
      {golpes.map((g, i) => {
        const [x, y] = manos[g.m].dedos[g.d];
        return <Trozo key={`d${i}`} src={src} x={x} y={y} r={25} dy={g.fuerza * 11} />;
      })}
    </>
  );
};
