import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Dedos} from './Dedos';
import {MANOS_PANTALLA} from './Escena1';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  frase(1420, 2.2, [['Alcasec', 0.25], ['necesitaba', 0.92]], [['una', 1.4], ['pantalla.', 1.56]]),
  frase(260, 5.45, [['Kevin', 2.28], ['Mitnick,', 2.52]], [['muchas', 3.32], ['veces,', 3.56], ['solo', 3.88]], [['necesitaba', 4.12], ['un', 4.68], ['teléfono.', 4.76]]),
  frase(1440, 7.1, [['Con', 5.55], ['doce', 5.64], ['años,', 5.96]], [['en', 6.28], ['Los', 6.36], ['Ángeles,', 6.6]]),
  frase(1440, 9.55, [['ya', 7.16], ['sabía', 7.32], ['cómo', 7.64]], [['viajar', 7.96], ['gratis', 8.28], ['en', 8.76], ['autobús.', 8.84]]),
  frase(1440, 10.9, [['No', 9.68], ['rompía', 9.8], ['máquinas:', 10.28]]),
  frase(1440, 14.7, [['preguntaba,', 11.0]], [['escuchaba', 11.88]], [['y', 12.68], ['convencía.', 12.84]]),
];

const Degradado = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 64%, rgba(4,6,14,.85) 75%, rgba(4,6,14,.6))'}} />;

const Rotulo = ({texto, x, y, desde, color, giro = -6, talla = 80}: {readonly texto: string; readonly x: number; readonly y: number; readonly desde: number; readonly color: string; readonly giro?: number; readonly talla?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${entre(f, desde, desde + 7, 2.2, 1)})`, opacity: entre(f, desde, desde + 4), fontFamily: 'Cabin', fontWeight: 700, fontSize: talla, whiteSpace: 'nowrap', color, border: `8px solid ${color}`, borderRadius: 18, padding: '4px 30px', background: 'rgba(8,10,18,.9)', boxShadow: `0 0 40px ${color}`}}>
      {texto}
    </div>
  );
};

const Pantalla = () => (
  <AbsoluteFill>
    <Camara src="pantalla" desde={[0.5, 0.5, 1.05]} hasta={[0.62, 0.45, 1.35]}>
      <Dedos src="pantalla" manos={MANOS_PANTALLA} desfase={0} />
    </Camara>
    <Motas color="#b8ffd0" n={25} />
    <Degradado />
    <AbsoluteFill style={{background: '#000', opacity: entre(useCurrentFrame(), 0, 6, 1, 0)}} />
  </AbsoluteFill>
);

const Telefono = () => {
  const f = useCurrentFrame(); // empieza en el segundo 2,2
  const suena = f < 30 || (f >= 66 && f < 96);
  const dx = suena ? Math.sin(f * 2.6) * 7 : 0;
  const mascara = 'radial-gradient(ellipse 360px 300px at 460px 1290px, #000 68%, transparent 100%)';
  return (
    <AbsoluteFill>
      <Camara src="telefono" desde={[0.46, 0.62, 1.35]} hasta={[0.46, 0.58, 1.1]}>
        <Img src={staticFile('imagenes/telefono.jpg')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: mascara, maskImage: mascara, transform: `translate(${dx}px, ${-Math.abs(dx) * 0.6}px) rotate(${dx * 0.08}deg)`}} />
        {[0, 7, 14, 66, 73, 80].map((t) => {
          const u = (f - t) / 30;
          if (u < 0 || u > 1) return null;
          const r = 140 + u * 380;
          return <div key={t} style={{position: 'absolute', left: 470 - r, top: 1080 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '6px solid transparent', borderTopColor: '#6dff9e', filter: 'drop-shadow(0 0 12px #3dff8a)', opacity: 1 - u}} />;
        })}
        <Luz x={0.46} y={0.67} r={260} color="#3dff8a" fuerza={suena ? 0.5 : 0.18} />
      </Camara>
      <Motas color="#ffd9a0" n={25} />
    </AbsoluteFill>
  );
};

// Bocadillo de lo que hacía: [texto, x, y, fotograma]
const BOCADILLOS: readonly (readonly [string, number, number, number])[] = [['❓', 190, 470, 167], ['👂', 870, 400, 193], ['🤝', 850, 720, 222]];

// El niño llega por la acera (dos saltitos) y de un impulso sube al escalón.
const LLEGA = 34;
const SUBE = 56;
const Nino = () => {
  const f = useCurrentFrame();
  const andando = f < LLEGA;
  const x = andando ? entre(f, 0, LLEGA, -520, -210) : entre(f, LLEGA, SUBE, -210, 0);
  const paso = andando ? Math.abs(Math.sin((f / LLEGA) * Math.PI * 3)) : 0;
  const salto = f >= LLEGA && f < SUBE ? Math.sin(((f - LLEGA) / (SUBE - LLEGA)) * Math.PI) : 0;
  const suelo = andando ? 75 : entre(f, LLEGA, SUBE, 75, 0);
  const y = suelo - paso * 38 - salto * 130;
  const giro = andando ? Math.sin((f / LLEGA) * Math.PI * 6) * 2.2 : salto * 5;
  const golpe = f >= SUBE && f < SUBE + 10 ? Math.sin(((f - SUBE) / 10) * Math.PI) : 0; // aterrizaje
  const respira = f > SUBE + 10 ? Math.sin((f - SUBE) / 9) * 0.006 : 0;
  return (
    <>
      <div style={{position: 'absolute', left: 560 + x - 150, top: 1775 + suelo - 30, width: 300, height: 60, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,.55), transparent)', opacity: entre(f, LLEGA, SUBE, 1, 0)}} />
      <Img src={staticFile('imagenes/autobus_nino.png')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, objectFit: 'cover', transformOrigin: '560px 1770px', transform: `translate(${x}px, ${y}px) rotate(${giro}deg) scale(${1 + golpe * 0.025}, ${1 - golpe * 0.04 + respira})`}} />
    </>
  );
};

const Autobus = () => {
  const f = useCurrentFrame(); // empieza en el segundo 5,45
  return (
    <AbsoluteFill>
      <Camara src="autobus_fondo" desde={[0.52, 0.42, 1.04]} hasta={[0.56, 0.4, 1.4]}>
        <Nino />
        <Luz x={0.68} y={0.41} r={entre(f, 70, 90, 60, 170)} color="#fff2b0" fuerza={entre(f, 70, 85) * (0.55 + 0.3 * Math.sin(f / 4))} />
        <Luz x={0.18} y={0.42} r={230} color="#ffb040" fuerza={0.35 + 0.1 * Math.sin(f / 7)} />
        {f >= 75 ? [0, 1, 2, 3, 4].map((i) => {
          const u = ((f - 75 + i * 8) % 36) / 36;
          const a = (i / 5) * Math.PI * 2;
          return <div key={i} style={{position: 'absolute', left: 734 + Math.cos(a) * u * 130, top: 792 + Math.sin(a) * u * 110, fontSize: 36, color: '#fff7c2', opacity: Math.sin(u * Math.PI), textShadow: '0 0 14px #ffd050'}}>✦</div>;
        }) : null}
      </Camara>
      <Motas color="#ffdc9a" n={35} />
      <Rotulo texto="12 AÑOS" x={W / 2} y={230} desde={5} color="#ffbe46" talla={96} />
      <Rotulo texto="LOS ÁNGELES" x={W / 2} y={390} desde={28} color="#ffffff" giro={0} talla={66} />
      {BOCADILLOS.map(([icono, x, y, desde], i) => {
        if (f < desde) return null;
        const s = entre(f, desde, desde + 9, 0.2, 1);
        return (
          <div key={icono} style={{position: 'absolute', left: x - 85, top: y - 85 + Math.sin(f / 9 + i) * 10, width: 170, height: 170, borderRadius: '50%', background: '#fffaf0', border: '8px solid #ffbe46', boxShadow: '0 10px 30px rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90, transform: `scale(${s})`}}>{icono}</div>
        );
      })}
      <Degradado />
    </AbsoluteFill>
  );
};

export const Mitnick1 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    <Sequence name="Pantalla" durationInFrames={66}><Pantalla /></Sequence>
    <Sequence name="Telefono" from={66} durationInFrames={97}><Telefono /></Sequence>
    <Sequence name="Autobus" from={163} durationInFrames={278}><Autobus /></Sequence>
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/mitnick1.wav')} />
  </AbsoluteFill>
);
