import {AbsoluteFill, Audio, Easing, random, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, Luz, Motas} from './Camara';
import {Subtitulos, type Frase} from './Subtitulos';

// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  {y: 1360, hasta: 1.42, lineas: [[['Encerrado', 0.2], ['en', 0.72], ['su', 0.8]], [['habitación,', 0.9]]]},
  {y: 1360, hasta: 3.25, lineas: [[['aprendió', 1.45], ['de', 2.0], ['forma', 2.12]], [['autodidacta,', 2.4]]]},
  {y: 1360, hasta: 5.4, lineas: [[['viendo', 3.3], ['tutoriales', 3.68]], [['en', 4.32], ['internet.', 4.45]]]},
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

export const Escena2 = () => {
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
      <Subtitulos frases={FRASES} />
      <Audio src={staticFile('clips/escena2a.wav')} />
    </AbsoluteFill>
  );
};
