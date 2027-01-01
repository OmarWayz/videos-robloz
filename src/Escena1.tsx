import {AbsoluteFill, Audio, Easing, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Dedos, type Mano} from './Dedos';
import {Subtitulos, type Frase} from './Subtitulos';

const MADRID = [0.46, 0.483] as const;
const CIUDADES = [[0.77, 0.42], [0.67, 0.5], [0.64, 0.54], [0.31, 0.59], [0.27, 0.56], [0.2, 0.39], [0.22, 0.35], [0.45, 0.35], [0.63, 0.41], [0.34, 0.585], [0.6, 0.57], [0.29, 0.53]] as const;

const MANOS_CHICO: readonly Mano[] = [
  {centro: [682, 965], radio: 55, dedos: [[664, 979], [698, 988], [716, 982]]},
  {centro: [580, 1065], radio: 55, dedos: [[611, 1050], [606, 1069], [591, 1090], [571, 1099]]},
];
export const MANOS_PANTALLA: readonly Mano[] = [
  {centro: [430, 1190], radio: 100, dedos: [[493, 1183], [502, 1203], [475, 1234]]},
  {centro: [640, 1340], radio: 100, dedos: [[580, 1311], [643, 1288], [676, 1298], [704, 1322], [712, 1350]]},
];

// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  {y: 1280, hasta: 2.4, lineas: [[['¿Sabías', 0.2], ['que', 0.55], ['el', 0.65], ['hacker', 0.8]], [['más', 1.28], ['famoso', 1.45], ['de', 1.82], ['España', 1.95]]]},
  {y: 1280, hasta: 3.9, lineas: [[['empezó', 2.4], ['su', 2.85], ['carrera', 2.98]], [['delictiva', 3.38]]]},
  {y: 1280, hasta: 5.8, lineas: [[['cuando', 3.92], ['solo', 4.24], ['era', 4.62]], [['un', 4.73], ['adolescente?', 4.88]]]},
  {y: 170, hasta: 8.5, lineas: [[['Se', 5.88], ['hacía', 6.05], ['llamar...', 6.34]]]},
];

const Red = () => {
  const f = useCurrentFrame();
  return (
    <svg width={W} height={H} style={{position: 'absolute', filter: 'drop-shadow(0 0 7px #ff9a2a)'}}>
      {CIUDADES.map(([x, y], i) => {
        const t = entre(f, 6 + i * 2.6, 22 + i * 2.6);
        const [ax, ay, bx, by] = [MADRID[0] * W, MADRID[1] * H, x * W, y * H];
        const d = `M${ax} ${ay} Q${(ax + bx) / 2} ${(ay + by) / 2 - 70} ${bx} ${by}`;
        const p = (f / 22 + random(`p${i}`)) % 1;
        const cx = (1 - p) ** 2 * ax + 2 * (1 - p) * p * ((ax + bx) / 2) + p ** 2 * bx;
        const cy = (1 - p) ** 2 * ay + 2 * (1 - p) * p * ((ay + by) / 2 - 70) + p ** 2 * by;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="#ffb347" strokeWidth={1.6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} opacity={0.8} />
            {t >= 1 ? <circle cx={cx} cy={cy} r={4} fill="#fff3d0" /> : null}
            {t >= 1 ? <circle cx={bx} cy={by} r={8 + 16 * ((f / 18 + i * 0.3) % 1)} fill="none" stroke="#ffd27a" strokeWidth={2} opacity={1 - ((f / 18 + i * 0.3) % 1)} /> : null}
          </g>
        );
      })}
    </svg>
  );
};

const Mapa = () => {
  const f = useCurrentFrame();
  const radio = entre(f, 0, 34, 420, 1500, Easing.in(Easing.ease));
  const funde = entre(f, 38, 52);
  return (
    <AbsoluteFill>
      <Camara src="mapa1" desde={[0.5, 0.5, 1.05]} hasta={[0.46, 0.47, 2.1]} easing={Easing.in(Easing.ease)}>
        <AbsoluteFill style={{background: `radial-gradient(circle ${radio}px at ${MADRID[0] * 100}% ${MADRID[1] * 100}%, transparent 55%, rgba(1,3,12,.72) 100%)`}} />
        <Red />
        <Luz x={MADRID[0]} y={MADRID[1]} r={150} color="#ffb04a" fuerza={0.45 + 0.25 * Math.sin(f / 4)} />
      </Camara>
      <AbsoluteFill style={{opacity: funde}}>
        <Camara src="mapa2" desde={[0.46, 0.46, 1]} hasta={[0.42, 0.45, 3.2]} easing={Easing.bezier(0.6, 0, 0.9, 0.6)}>
          <Luz x={0.42} y={0.45} r={200} color="#ffb04a" fuerza={entre(f, 45, 75, 0.2, 0.9)} />
        </Camara>
      </AbsoluteFill>
      <Motas color="#cfe0ff" />
    </AbsoluteFill>
  );
};

const Fachada = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camara src="edificio" desde={[0.55, 0.3, 1.3]} hasta={[0.415, 0.61, 3.5]} easing={Easing.bezier(0.45, 0, 0.35, 1)}>
        <Luz x={0.415} y={0.61} r={230} color="#ff9a30" fuerza={0.35 + 0.15 * Math.sin(f / 3)} />
        <Luz x={0.45} y={0.59} r={70} color="#3dff8a" fuerza={0.55 + 0.45 * random(`v${Math.floor(f / 3)}`)} />
        <Luz x={0.07} y={0.73} r={190} color="#ffb050" fuerza={f % 37 < 30 ? 0.35 : 0.05} />
        <Luz x={0.87} y={0.39} r={120} color="#ffb050" fuerza={f > 26 && f < 34 ? 0 : 0.35} />
      </Camara>
      <Motas color="#ffd2a0" n={35} />
    </AbsoluteFill>
  );
};

const Chispas = ({x, y}: {readonly x: number; readonly y: number}) => {
  const f = useCurrentFrame();
  return (
    <>
      {new Array(22).fill(0).map((_, i) => {
        const vida = (f / 24 + random(`c${i}`)) % 1;
        return (
          <div key={i} style={{position: 'absolute', left: x * W + (random(`cx${i}`) - 0.5) * 240 + Math.sin(f / 7 + i) * 14, top: y * H - vida * 420, fontFamily: 'monospace', fontWeight: 700, fontSize: 18 + random(`s${i}`) * 16, color: '#7dffb0', textShadow: '0 0 10px #2dff80', opacity: (1 - vida) * 0.85}}>
            {random(`g${i}`) > 0.5 ? '1' : '0'}
          </div>
        );
      })}
    </>
  );
};

const Chico = () => {
  const f = useCurrentFrame();
  const verde = entre(f, 6, 30);
  const tecla = random(`t${Math.floor(f / 3)}`);
  return (
    <AbsoluteFill>
      <Camara src="chico" desde={[0.5, 0.47, 1.02]} hasta={[0.55, 0.42, 1.45]}>
        <Dedos src="chico" manos={MANOS_CHICO} desfase={0} />
        <AbsoluteFill style={{background: '#ff7a1a', mixBlendMode: 'color', opacity: (1 - verde) * 0.75}} />
        <Luz x={0.65} y={0.555} r={230} color="#b8ffd6" fuerza={0.15 + 0.4 * tecla} />
        <Luz x={0.82} y={0.36} r={420} color="#2dff7a" fuerza={verde * (0.3 + 0.08 * Math.sin(f / 2))} />
        <Chispas x={0.65} y={0.54} />
      </Camara>
      <Motas color="#a8ffcb" n={30} />
    </AbsoluteFill>
  );
};

const Codigo = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: 'polygon(49.5% 24.5%, 99% 30.5%, 99% 57%, 49.5% 46.5%)', mixBlendMode: 'screen'}}>
      {new Array(46).fill(0).map((_, i) => {
        const y = 0.24 * H + ((((i * 17 - f * 4) % 700) + 700) % 700);
        return <div key={i} style={{position: 'absolute', left: 0.52 * W + (i % 3) * 26, top: y + 50, width: 60 + random(`w${i}`) * 420, height: 5, background: '#5dff9a', opacity: 0.55, transform: 'rotate(8deg)', transformOrigin: '0 0'}} />;
      })}
    </div>
  );
};

const Pantalla = () => {
  const f = useCurrentFrame();
  const n = f < 29 ? 0 : ([1, 0.15, 0.9, 0.2, 0.7, 1][f - 29] ?? 1);
  const golpe = entre(f, 29, 41, 1.18, 1, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill>
      <Camara src="pantalla" desde={[0.52, 0.5, 1.02]} hasta={[0.68, 0.45, 1.38]}>
        <Dedos src="pantalla" manos={MANOS_PANTALLA} desfase={45} />
        <Codigo />
        <Luz x={0.73} y={0.42} r={520} color="#2dff7a" fuerza={0.28 + 0.1 * random(`p${Math.floor(f / 2)}`)} />
        <Luz x={0.71} y={0.66} r={220} color="#c8ffe0" fuerza={0.15 + 0.35 * random(`k${Math.floor(f / 3)}`)} />
        <Chispas x={0.7} y={0.65} />
      </Camara>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,8,4,.75) 0%, transparent 30%)', opacity: n}} />
      <div style={{position: 'absolute', top: 290, width: W, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, fontSize: 170, letterSpacing: 6, color: '#fff3df', opacity: n, transform: `scale(${golpe})`, textShadow: '0 0 12px #ff8a1a, 0 0 34px #ff7a00, 0 0 90px #ff5a00'}}>ALCASEC</div>
      <Motas color="#a8ffcb" n={25} />
    </AbsoluteFill>
  );
};

/** Destello corto en cada corte. */
const Destello = ({en}: {readonly en: readonly number[]}) => {
  const f = useCurrentFrame();
  const o = Math.max(0, ...en.map((c) => (f < c ? entre(f, c - 3, c, 0, 0.75) : entre(f, c, c + 6, 0.75, 0))));
  return <AbsoluteFill style={{background: '#fff1dc', opacity: o, mixBlendMode: 'screen'}} />;
};

export const Escena1 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    <Sequence name="Mapa" durationInFrames={75}><Mapa /></Sequence>
    <Sequence name="Fachada" from={75} durationInFrames={60}><Fachada /></Sequence>
    <Sequence name="Chico" from={135} durationInFrames={45}><Chico /></Sequence>
    <Sequence name="Pantalla" from={180} durationInFrames={75}><Pantalla /></Sequence>
    <Destello en={[75, 135, 180]} />
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena1.wav')} />
  </AbsoluteFill>
);
