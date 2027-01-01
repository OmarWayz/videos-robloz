import {AbsoluteFill, Audio, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Pulgar} from './Pulgar';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  frase(1360, 2.85, [['Pero', 0.2], ['su', 0.44], ['historia', 0.6]], [['no', 1.0], ['terminó', 1.08], ['con', 1.56]], [['aquella', 1.72], ['detención.', 2.12]]),
  frase(1360, 4.6, [['En', 2.9], ['mayo', 2.96]], [['de', 3.16], ['2025', 3.3]]),
  frase(1360, 7.35, [['volvió', 4.68], ['a', 5.0], ['ser', 5.08], ['detenido', 5.24]], [['en', 5.64], ['la', 5.72], ['operación', 5.88], ['Borraska.', 6.28]]),
  frase(1420, 10.25, [['Y', 7.4], ['en', 7.46], ['diciembre', 7.52]], [['de', 7.88], ['2026', 7.96]], [['se', 9.08], ['informó', 9.24], ['de', 9.64], ['una', 9.72], ['nueva', 9.8]]),
  frase(1420, 12.4, [['detención', 10.28], ['dentro', 10.68]], [['de', 10.92], ['la', 11.0], ['prisión', 11.08]], [['de', 11.56], ['Estremera,', 11.64]]),
  frase(1420, 14.05, [['en', 12.46], ['una', 12.52], ['investigación', 12.6]], [['que', 13.24], ['le', 13.32], ['atribuye', 13.4]]),
  frase(1420, 16.75, [['presuntos', 14.12], ['delitos', 14.6]], [['relacionados', 15.0], ['con', 15.56]], [['el', 15.64], ['narcotráfico', 15.72]]),
  frase(1360, 18.55, [['y', 16.84], ['un', 16.9], ['presunto', 17.0]], [['acceso', 17.48], ['a', 17.88], ['los', 18.04], ['sistemas', 18.12]]),
  frase(1360, 20.3, [['del', 18.6], ['puerto', 18.68]], [['de', 19.08], ['Barcelona.', 19.16]]),
  frase(1420, 21.85, [['Ni', 20.38], ['siquiera', 20.46]], [['entre', 20.84], ['rejas,', 21.16]]),
  frase(1420, 25.6, [['según', 21.9], ['los', 22.12], ['investigadores,', 22.2]], [['había', 23.08], ['dejado', 23.4]], [['de', 23.64], ['teclear.', 23.8]]),
];

const Degradado = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 62%, rgba(4,6,14,.88) 74%, rgba(4,6,14,.6))'}} />;

const Rotulo = ({texto, x, y, desde, color, giro = -6, talla = 80}: {readonly texto: string; readonly x: number; readonly y: number; readonly desde: number; readonly color: string; readonly giro?: number; readonly talla?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${entre(f, desde, desde + 7, 2.2, 1)})`, opacity: entre(f, desde, desde + 4), fontFamily: 'Cabin', fontWeight: 700, fontSize: talla, whiteSpace: 'nowrap', color, border: `8px solid ${color}`, borderRadius: 18, padding: '4px 30px', background: 'rgba(8,10,18,.9)', boxShadow: `0 0 40px ${color}`}}>
      {texto}
    </div>
  );
};

const NoTermino = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camara src="policia" desde={[0.5, 0.42, 1.05]} hasta={[0.46, 0.3, 1.8]} />
      <AbsoluteFill style={{background: Math.floor(f / 7) % 2 ? '#ff1e1e' : '#1e52ff', mixBlendMode: 'screen', opacity: 0.14}} />
      <Motas color="#ffd9a0" n={25} />
      <Rotulo texto="NO TERMINÓ AHÍ" x={W / 2} y={330} desde={30} color="#ff4b3e" giro={-4} />
      <Degradado />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 0, 7, 1, 0)}} />
    </AbsoluteFill>
  );
};

const Borraska = () => {
  const f = useCurrentFrame(); // empieza en el segundo 2,8
  const golpe = 104; // "Borraska"
  const tiembla = f >= golpe && f < golpe + 9 ? golpe + 9 - f : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${(random(`a${f}`) - 0.5) * tiembla * 5}px, ${(random(`b${f}`) - 0.5) * tiembla * 5}px)`}}>
        <Camara src="detencion" desde={[0.25, 0.62, 1.9]} hasta={[0.45, 0.5, 1.12]}>
          <Luz x={0.07} y={0.49} r={190} color="#ffffff" fuerza={0.5 + 0.3 * Math.sin(f / 3)} />
        </Camara>
      </AbsoluteFill>
      <AbsoluteFill style={{background: Math.floor(f / 6) % 2 ? '#ff1e1e' : '#1e52ff', mixBlendMode: 'screen', opacity: 0.18}} />
      <Rotulo texto="MAYO 2025" x={W / 2} y={280} desde={6} color="#ffffff" giro={0} />
      <Rotulo texto="OPERACIÓN BORRASKA" x={W / 2} y={460} desde={golpe} color="#ff4b3e" giro={-5} talla={68} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Estremera = () => {
  const f = useCurrentFrame(); // empieza en el segundo 7,3
  return (
    <AbsoluteFill>
      <Camara src="celda_movil" desde={[0.5, 0.4, 1.04]} hasta={[0.38, 0.54, 1.5]}>
        <Pulgar src="celda_movil" en={[479, 1147]} radio={30} alcance={[9, 5]} pantalla={[499, 1151]} />
        <Luz x={0.45} y={0.592} r={190} color="#5dffb0" fuerza={0.45 + 0.25 * random(`m${Math.floor(f / 4)}`)} />
      </Camara>
      <Motas color="#a8e8ff" n={20} />
      <Rotulo texto="DICIEMBRE 2026" x={W / 2} y={260} desde={8} color="#ffffff" giro={0} />
      <Rotulo texto="PRISIÓN DE ESTREMERA" x={W / 2} y={440} desde={131} color="#ffbe46" giro={-3} talla={62} />
      <Rotulo texto="PRESUNTO NARCOTRÁFICO" x={W / 2} y={610} desde={253} color="#ff4b3e" giro={4} talla={60} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Puerto = () => {
  const f = useCurrentFrame(); // empieza en el segundo 16,75
  return (
    <AbsoluteFill>
      <Camara src="puerto" desde={[0.5, 0.65, 1.5]} hasta={[0.42, 0.42, 1.12]}>
        <Luz x={0.363} y={0.335} r={entre(f, 0, 60, 110, 260)} color="#48ff8e" fuerza={0.5 + 0.35 * Math.sin(f / 4)} />
        {[0, 1, 2].map((i) => {
          const u = ((f + i * 20) % 60) / 60;
          const r = 60 + u * 420;
          return <div key={i} style={{position: 'absolute', left: 0.363 * W - r, top: 0.335 * H - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '5px solid #5dff9c', opacity: (1 - u) * 0.7}} />;
        })}
        {new Array(36).fill(0).map((_, i) => {
          const u = ((f * (1 + random(`v${i}`)) + i * 17) % 80) / 80;
          const x = 0.05 + random(`px${i}`) * 0.7;
          return <div key={i} style={{position: 'absolute', left: (x + (0.363 - x) * u) * W, top: ((0.65 + random(`py${i}`) * 0.3) * (1 - u) + 0.34 * u) * H, width: 12, height: 12, borderRadius: 6, background: '#c9ffe0', boxShadow: '0 0 16px #3dff8a', opacity: Math.sin(u * Math.PI)}} />;
        })}
      </Camara>
      <Rotulo texto="PUERTO DE BARCELONA" x={W / 2} y={270} desde={58} color="#57d8ff" giro={0} talla={68} />
      <Rotulo texto="PRESUNTO ACCESO" x={W / 2} y={440} desde={22} color="#5dff9c" giro={-4} talla={62} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Teclea = () => {
  const f = useCurrentFrame(); // empieza en el segundo 20,3
  return (
    <AbsoluteFill>
      <Camara src="celda_movil" desde={[0.42, 0.55, 1.7]} hasta={[0.45, 0.58, 2.7]}>
        <Pulgar src="celda_movil" en={[479, 1147]} radio={30} alcance={[9, 5]} pantalla={[499, 1151]} />
        <Luz x={0.45} y={0.592} r={entre(f, 0, 120, 150, 290)} color="#5dffb0" fuerza={0.5 + 0.3 * random(`n${Math.floor(f / 3)}`)} />
        {new Array(24).fill(0).map((_, i) => {
          const u = ((f + i * 7) % 48) / 48;
          return <div key={i} style={{position: 'absolute', left: 0.45 * W + (random(`r${i}`) - 0.4) * 300 * u, top: 0.59 * H - u * 300, fontFamily: 'monospace', fontSize: 22, fontWeight: 700, color: '#8dffc0', opacity: entre(f, 40, 60) * (1 - u)}}>{['0', '1', '>', '_'][i % 4]}</div>;
        })}
      </Camara>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, transparent 35%, rgba(0,0,0,.75))'}} />
      <Degradado />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 140, 158)}} />
    </AbsoluteFill>
  );
};

const PLANOS = [[NoTermino, 0], [Borraska, 84], [Estremera, 219], [Puerto, 502], [Teclea, 609], [null, 768]] as const;

export const Escena7 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    {PLANOS.map(([Plano, desde], i) => (Plano ? <Sequence key={desde} name={Plano.name} from={desde} durationInFrames={PLANOS[i + 1][1] - desde}><Plano /></Sequence> : null))}
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena7.wav')} />
  </AbsoluteFill>
);
