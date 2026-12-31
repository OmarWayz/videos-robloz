import {AbsoluteFill, Audio, Easing, Img, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Subtitulos, type Frase} from './Subtitulos';

// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  {y: 1360, hasta: 1.42, lineas: [[['Encerrado', 0.2], ['en', 0.72], ['su', 0.8]], [['habitación,', 0.9]]]},
  {y: 1360, hasta: 3.25, lineas: [[['aprendió', 1.45], ['de', 2.0], ['forma', 2.12]], [['autodidacta,', 2.4]]]},
  {y: 1360, hasta: 5.4, lineas: [[['viendo', 3.3], ['tutoriales', 3.68]], [['en', 4.32], ['internet.', 4.45]]]},
  {y: 330, hasta: 6.95, lineas: [[['Uno', 5.43], ['de', 5.65], ['sus', 5.83]], [['primeros', 6.07], ['golpes', 6.55]]]},
  {y: 330, hasta: 8.05, lineas: [[['fue', 6.95], ['cambiarse', 7.28]]]},
  {y: 1360, hasta: 9.85, lineas: [[['las', 8.07], ['notas', 8.18]], [['del', 8.55], ['instituto,', 8.8]]]},
  {y: 1360, hasta: 13.2, lineas: [[['y', 9.9], ['las', 10.02], ['de', 10.16]], [['varios', 10.26], ['compañeros.', 10.65]]]},
];

// [fotograma en que se abre, x, y, ancho, giro, título]
const VENTANAS: readonly (readonly [number, number, number, number, number, string])[] = [
  [44, 90, 760, 520, -4, 'TUTORIAL 01'],
  [66, 470, 900, 540, 3, 'TUTORIAL 07'],
  [99, 60, 980, 500, 2, 'TUTORIAL 14'],
  [110, 500, 700, 480, -3, 'TUTORIAL 23'],
  [121, 260, 860, 600, 0, 'TUTORIAL 87'],
];

const Ventana = ({v, i}: {readonly v: (typeof VENTANAS)[number]; readonly i: number}) => {
  const f = useCurrentFrame();
  const [abre, x, y, ancho, giro, titulo] = v;
  if (f < abre) return null;
  const s = entre(f, abre, abre + 8, 0.3, 1, Easing.out(Easing.back(1.8)));
  const t = f - abre;
  return (
    <div style={{position: 'absolute', left: x, top: y + Math.sin(f / 20 + i) * 8, width: ancho, height: ancho * 0.68, transform: `rotate(${giro}deg) scale(${s})`, background: '#07140f', border: '3px solid #3dff8a', borderRadius: 16, boxShadow: '0 0 40px rgba(61,255,138,.45), 0 20px 50px rgba(0,0,0,.6)', overflow: 'hidden', fontFamily: 'Cabin, monospace', color: '#e9fff2'}}>
      <div style={{height: 46, background: '#0f3a26', display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 26, fontWeight: 700}}>
        {titulo}
        <span style={{marginLeft: 'auto', color: '#ffbe46'}}>● ● ●</span>
      </div>
      <div style={{padding: '14px 22px'}}>
        {new Array(7).fill(0).map((_, k) => (
          <div key={k} style={{height: 9, marginBottom: 13, marginLeft: (k % 3) * 26, width: entre(t, 4 + k * 4, 12 + k * 4) * (90 + random(`l${i}-${k}`) * ancho * 0.6), background: k % 4 === 1 ? '#ffbe46' : '#4dff9a', borderRadius: 4}} />
        ))}
      </div>
      <div style={{position: 'absolute', left: 22, right: 22, bottom: 20, height: 8, background: '#1f5a3c', borderRadius: 4}}>
        <div style={{width: `${entre(t, 0, 70, 0, 100, Easing.linear)}%`, height: 8, background: '#ff5a3c', borderRadius: 4}} />
      </div>
      <div style={{position: 'absolute', left: '50%', top: '52%', width: 0, height: 0, borderTop: '34px solid transparent', borderBottom: '34px solid transparent', borderLeft: '56px solid rgba(255,255,255,.92)', transform: 'translate(-40%,-50%)', opacity: entre(t, 8, 18, 1, 0)}} />
    </div>
  );
};

const Tutoriales = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#05070f'}}>
      <Camara src="reflejo" desde={[0.66, 0.28, 1.75]} hasta={[0.55, 0.42, 1.12]}>
        <Luz x={0.5} y={0.52} r={430} color="#9fd8ff" fuerza={0.18 + 0.12 * random(`m${Math.floor(f / 3)}`)} />
        <Luz x={0.93} y={0.14} r={230} color="#ff9a3c" fuerza={0.35 + 0.1 * Math.sin(f / 5)} />
      </Camara>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 56%, rgba(3,8,16,.96) 74%)'}} />
      <Motas color="#a8d8ff" n={35} />
      <AbsoluteFill style={{background: '#030a12', opacity: entre(f, 40, 130, 0, 0.35)}} />
      {VENTANAS.map((v, i) => <Ventana key={v[5]} v={v} i={i} />)}
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 0, 6, 1, 0)}} />
    </AbsoluteFill>
  );
};

/** Suspenso: cae el sello y después la nota sube de 1,9 a 10. */
const Suspenso = () => {
  const f = useCurrentFrame(); // empieza en el segundo 5,4
  const golpe = 35; // "golpes"
  const cae = entre(f, golpe - 6, golpe, 3, 1, Easing.in(Easing.cubic));
  const tiembla = f >= golpe && f < golpe + 9 ? (golpe + 9 - f) * 3 : 0;
  const cuenta = entre(f, 55, 80, 1.9, 10, Easing.in(Easing.quad));
  const diez = cuenta >= 10;
  return (
    <AbsoluteFill style={{transform: `translate(${(random(`x${f}`) - 0.5) * tiembla * 2}px, ${(random(`y${f}`) - 0.5) * tiembla * 2}px)`}}>
      <Camara src="reflejo" desde={[0.66, 0.55, 1.5]} hasta={[0.68, 0.59, 1.75]}>
        {f >= golpe - 6 ? (
          <div style={{position: 'absolute', left: 0.7 * W - 230, top: 0.615 * H - 62, width: 460, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, fontSize: 78, lineHeight: '110px', color: diez ? '#1fae55' : '#d8261c', border: `10px solid ${diez ? '#1fae55' : '#d8261c'}`, borderRadius: 18, background: 'rgba(255,246,240,.96)', transform: `rotate(-9deg) scale(${cae})`, opacity: entre(f, golpe - 6, golpe - 3)}}>
            {diez ? 'APROBADO' : 'SUSPENSO'}
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0.6 * W, top: 0.648 * H, width: 230, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, fontSize: diez ? 112 : 88, lineHeight: '120px', color: diez ? '#0f9d47' : '#d8261c', background: '#fbf4f0', borderRadius: 14, boxShadow: diez ? '0 0 60px #3dff8a' : 'none', opacity: entre(f, 46, 54)}}>
          {diez ? '10' : cuenta.toFixed(1).replace('.', ',')}
        </div>
      </Camara>
      <AbsoluteFill style={{background: '#ff2a1a', opacity: f >= golpe && f < golpe + 8 ? (golpe + 8 - f) / 24 : 0}} />
      <AbsoluteFill style={{background: '#4dff9a', mixBlendMode: 'screen', opacity: f >= 80 ? Math.max(0, 0.55 - (f - 80) / 14) : 0}} />
      <Motas color="#ffd2c0" n={25} />
    </AbsoluteFill>
  );
};

const Diez = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camara src="diez" desde={[0.5, 0.48, 1.08]} hasta={[0.63, 0.46, 2.15]}>
        <Luz x={0.63} y={0.47} r={260} color="#6dff9e" fuerza={0.45 + 0.2 * Math.sin(f / 3)} />
        <Luz x={0.93} y={0.29} r={170} color="#ffb050" fuerza={0.4} />
        {new Array(16).fill(0).map((_, i) => {
          const t = entre(f, i % 5, 26 + (i % 5), 0, 1, Easing.out(Easing.cubic));
          const a = (i / 16) * Math.PI * 2;
          return <div key={i} style={{position: 'absolute', left: 0.63 * W + Math.cos(a) * t * 300, top: 0.46 * H + Math.sin(a) * t * 220, fontSize: 34, fontWeight: 700, color: i % 3 ? '#7dffa8' : '#ffd166', opacity: 1 - t}}>{i % 3 ? '✓' : '★'}</div>;
        })}
      </Camara>
      <Motas color="#c8ffd8" n={30} />
    </AbsoluteFill>
  );
};

// Posición de cada 10 en la imagen de la clase (0 a 1) y momento en que salta.
const DIECES: readonly (readonly [number, number, number])[] = [[0.65, 0.625, 4], [0.35, 0.52, 11], [0.88, 0.474, 17], [0.355, 0.392, 23], [0.5, 0.397, 28], [0.055, 0.395, 33]];

// Desde este fotograma toda la clase se ríe. [x, y, radio x, radio y] de cada cabeza.
const RISA = 24;
const CABEZAS: readonly (readonly [number, number, number, number])[] = [[240, 715, 105, 120], [500, 645, 90, 105], [810, 885, 115, 125], [185, 1020, 125, 140], [515, 1250, 140, 165]];

const Clase = () => {
  const f = useCurrentFrame();
  const rien = f >= RISA;
  return (
    <AbsoluteFill>
      <Camara src={rien ? 'clase_risa' : 'clase'} desde={[0.62, 0.6, 1.9]} hasta={[0.5, 0.5, 1.0]} easing={Easing.out(Easing.quad)}>
        {/* cabezas que se sacuden con la risa */}
        {rien && CABEZAS.map(([x, y, rx, ry], i) => {
          const fase = Math.abs(Math.sin((f - RISA) * 0.55 + i * 1.3));
          const mascara = `radial-gradient(ellipse ${rx}px ${ry}px at ${x}px ${y}px, #000 65%, transparent 100%)`;
          return <Img key={x} src={staticFile('imagenes/clase_risa.jpg')} style={{position: 'absolute', width: W, height: H, transformOrigin: `${x}px ${y + ry}px`, transform: `translateY(${-fase * 11}px) rotate(${Math.sin((f - RISA) * 0.3 + i) * 1.6}deg)`, WebkitMaskImage: mascara, maskImage: mascara}} />;
        })}
        {DIECES.map(([x, y, cuando], i) => {
          if (f < cuando) return null;
          const s = entre(f, cuando, cuando + 10, 1.55, 1.08, Easing.out(Easing.back(3)));
          const mascara = `radial-gradient(ellipse 80px 95px at ${x * W}px ${y * H}px, #000 62%, transparent 100%)`;
          return (
            <AbsoluteFill key={i}>
              <Img src={staticFile(rien ? 'imagenes/clase_risa.jpg' : 'imagenes/clase.jpg')} style={{position: 'absolute', width: W, height: H, transformOrigin: `${x * W}px ${y * H}px`, transform: `scale(${s})`, WebkitMaskImage: mascara, maskImage: mascara}} />
              <Luz x={x} y={y} r={150} color="#7dff9a" fuerza={entre(f, cuando, cuando + 14, 0.95, 0.2)} />
            </AbsoluteFill>
          );
        })}
        {CABEZAS.map(([x, y, rx, ry], i) => {
          const t = (f - RISA - i * 3) % 24;
          if (f < RISA + i * 3) return null;
          return (
            <div key={y} style={{position: 'absolute', left: x - 70, top: y - ry - 30 - t * 2.5, width: 140, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, fontSize: 46, color: '#fff', WebkitTextStroke: '8px #241006', paintOrder: 'stroke', opacity: entre(t, 0, 4) * entre(t, 16, 23, 1, 0), transform: `rotate(${i % 2 ? 10 : -10}deg) scale(${entre(t, 0, 6, 0.5, 1)})`}}>
              ¡JA JA!
            </div>
          );
        })}
      </Camara>
      <Motas color="#ffe6b0" n={35} />
    </AbsoluteFill>
  );
};

export const Escena2 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    <Sequence name="Tutoriales" durationInFrames={162}><Tutoriales /></Sequence>
    <Sequence name="Suspenso" from={162} durationInFrames={81}><Suspenso /></Sequence>
    <Sequence name="Diez" from={243} durationInFrames={53}><Diez /></Sequence>
    <Sequence name="Clase" from={296} durationInFrames={100}><Clase /></Sequence>
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena2.wav')} />
  </AbsoluteFill>
);
