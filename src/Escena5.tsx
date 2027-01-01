import {AbsoluteFill, Audio, Easing, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
// Resumen de la parte 1. Tiempos sacados del audio.
const FRASES: readonly Frase[] = [
  frase(1360, 1.75, [['Alcasec,', 0.25], ['que', 0.92], ['empezó', 1.0]], [['siendo', 1.48]]),
  frase(1360, 3.6, [['un', 1.76], ['adolescente', 1.84]], [['encerrado', 2.36], ['en', 2.84], ['su', 3.0], ['habitación.', 3.08]]),
  frase(1360, 5.4, [['Cambió', 3.65], ['las', 4.2], ['notas', 4.28]], [['del', 4.6], ['instituto,', 4.76]]),
  frase(1360, 6.95, [['burló', 5.48], ['a', 6.04]], [['grandes', 6.12], ['empresas', 6.52]]),
  frase(1360, 9.15, [['y', 7.0], ['acabó', 7.16], ['acusado', 7.64]], [['de', 8.04], ['robar', 8.2], ['los', 8.6], ['datos', 8.68]]),
  frase(1360, 11.0, [['de', 9.18], ['más', 9.24], ['de', 9.4], ['medio', 9.56]], [['millón', 9.88], ['de', 10.36], ['personas.', 10.44]]),
  frase(1360, 14.0, [['Y', 11.08], ['entonces', 11.24]], [['llegaron', 11.96], ['a', 12.52], ['por', 12.6], ['él.', 12.76]]),
];

const Degradado = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 62%, rgba(4,6,14,.88) 74%, rgba(4,6,14,.6))'}} />;

const Rotulo = ({texto, x, y, desde, color, giro = -6, talla = 80}: {readonly texto: string; readonly x: number; readonly y: number; readonly desde: number; readonly color: string; readonly giro?: number; readonly talla?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${entre(f, desde, desde + 7, 2.2, 1, Easing.in(Easing.cubic))})`, opacity: entre(f, desde, desde + 4), fontFamily: 'Cabin', fontWeight: 700, fontSize: talla, whiteSpace: 'nowrap', color, border: `8px solid ${color}`, borderRadius: 18, padding: '4px 30px', background: 'rgba(8,10,18,.9)', boxShadow: `0 0 40px ${color}`}}>
      {texto}
    </div>
  );
};

const Habitacion = () => (
  <AbsoluteFill>
    <Camara src="chico" desde={[0.5, 0.45, 1.05]} hasta={[0.45, 0.52, 1.5]} />
    <Motas color="#b8ffd0" n={30} />
    <Rotulo texto="PARTE 2" x={W / 2} y={260} desde={2} color="#ffbe46" giro={0} talla={130} />
    <Rotulo texto="ANTERIORMENTE…" x={W / 2} y={440} desde={14} color="#ffffff" giro={0} talla={62} />
    <Degradado />
  </AbsoluteFill>
);

const Notas = () => (
  <AbsoluteFill>
    <Camara src="diez" desde={[0.6, 0.47, 1.4]} hasta={[0.63, 0.46, 2.0]}>
      <Luz x={0.63} y={0.47} r={260} color="#6dff9e" fuerza={0.5} />
    </Camara>
    <Rotulo texto="APROBADO" x={W / 2} y={380} desde={20} color="#5dff9c" talla={110} />
    <Degradado />
  </AbsoluteFill>
);

const Empresas = () => {
  const f = useCurrentFrame();
  const candados: readonly (readonly [number, number])[] = [[0.414, 0.375], [0.59, 0.5], [0.257, 0.387], [0.59, 0.23], [0.79, 0.35], [0.417, 0.25], [0.79, 0.49], [0.257, 0.51]];
  return (
    <AbsoluteFill>
      <Camara src="candados" desde={[0.5, 0.4, 1.5]} hasta={[0.52, 0.4, 1.1]}>
        {candados.map(([x, y], i) => (f >= 4 + i * 4 ? <Luz key={i} x={x} y={y} r={150} color="#48ff8e" fuerza={entre(f, 4 + i * 4, 14 + i * 4, 1, 0.6)} /> : null))}
      </Camara>
      <Rotulo texto="ACCESO" x={W / 2} y={360} desde={20} color="#5dff9c" talla={100} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Acusado = () => (
  <AbsoluteFill>
    <Camara src="archivos" desde={[0.46, 0.4, 1.35]} hasta={[0.5, 0.47, 1.05]} />
    <Motas color="#9fffe0" n={35} />
    <Rotulo texto="ACUSADO" x={W / 2} y={330} desde={13} color="#ff5a4a" talla={120} />
    <Degradado />
  </AbsoluteFill>
);

const Contador = () => {
  const f = useCurrentFrame();
  const n = Math.round(entre(f, 2, 28, 0, 500, Easing.out(Easing.quad))) * 1000;
  return (
    <AbsoluteFill>
      <Camara src="datos" desde={[0.6, 0.3, 1.2]} hasta={[0.68, 0.24, 1.55]} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, color: '#fff', textShadow: '0 0 40px #ff7a1e, 0 4px 14px #000'}}>
        <div style={{fontSize: 210}}>+{n.toLocaleString('de-DE')}</div>
        <div style={{fontSize: 84, color: '#ffbe46'}}>PERSONAS</div>
      </div>
      <Degradado />
    </AbsoluteFill>
  );
};

const Sirenas = () => {
  const f = useCurrentFrame(); // empieza en el segundo 10,95
  const rojo = Math.floor(f / 5) % 2 === 0;
  const tiembla = f >= 32 && f < 44 ? 44 - f : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${(random(`a${f}`) - 0.5) * tiembla * 3}px, ${(random(`b${f}`) - 0.5) * tiembla * 3}px)`}}>
        <Camara src="policia" desde={[0.55, 0.5, 1.25]} hasta={[0.56, 0.51, 2.1]} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: rojo ? '#ff1e1e' : '#1e52ff', mixBlendMode: 'screen', opacity: 0.3}} />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 60, 72)}} />
      <div style={{position: 'absolute', left: rojo ? -350 : W - 350, top: 0.4 * H, width: 700, height: 700, borderRadius: '50%', background: `radial-gradient(${rojo ? '#ff1e1e' : '#1e52ff'}, transparent 70%)`, mixBlendMode: 'screen', opacity: entre(f, 60, 72, 0, 0.9) * entre(f, 92, 102, 1, 0)}} />
    </AbsoluteFill>
  );
};

const PLANOS = [[Habitacion, 0], [Notas, 108], [Empresas, 162], [Acusado, 210], [Contador, 275], [Sirenas, 329], [null, 432]] as const;

export const Escena5 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    {PLANOS.map(([Plano, desde], i) => (Plano ? <Sequence key={desde} name={Plano.name} from={desde} durationInFrames={PLANOS[i + 1][1] - desde}><Plano /></Sequence> : null))}
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena5.wav')} />
  </AbsoluteFill>
);
