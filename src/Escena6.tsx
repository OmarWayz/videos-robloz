import {AbsoluteFill, Audio, Easing, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  frase(1360, 2.2, [['En', 0.2], ['marzo', 0.45], ['de', 0.84], ['2023,', 0.92]]),
  frase(1360, 4.05, [['con', 2.28], ['apenas', 2.44]], [['19', 2.84], ['años,', 3.72]]),
  frase(1360, 7.2, [['fue', 4.12], ['detenido', 4.36]], [['y', 4.84], ['enviado', 5.0], ['a', 5.4]], [['prisión', 5.48], ['provisional.', 5.96]]),
  frase(1360, 9.4, [['Pero', 7.3], ['Alcasec', 7.5], ['no', 7.88], ['era', 7.96]], [['de', 8.2], ['los', 8.36], ['que', 8.44], ['se', 8.6], ['esconden:', 8.76]]),
  frase(1360, 11.85, [['presumía', 9.45], ['de', 9.96], ['sus', 10.12], ['hazañas', 10.28]], [['en', 10.76], ['las', 10.84], ['redes', 11.0], ['sociales,', 11.4]]),
  frase(1360, 14.1, [['y', 11.88], ['en', 12.12], ['una', 12.2], ['entrevista', 12.36]], [['llegó', 12.92], ['a', 13.4]]),
  frase(1360, 16.9, [['afirmar', 14.12], ['que', 14.68], ['tenía', 14.92]], [['información', 15.24], ['del', 15.8], ['90 %', 15.88]]),
  frase(1360, 18.65, [['de', 16.92], ['los', 17.0], ['ciudadanos', 17.08]], [['españoles.', 17.8]]),
  frase(1450, 21.1, [['Los', 18.7], ['investigadores', 18.9]], [['calculaban', 19.48], ['que', 20.12], ['habría', 20.2], ['obtenido', 20.6]]),
  frase(1450, 23.3, [['más', 21.14], ['de', 21.24], ['1,8', 21.4], ['millones', 22.2]], [['de', 22.76], ['euros', 22.86]]),
  frase(1450, 26.3, [['mediante', 23.34], ['la', 23.88]], [['comercialización', 23.96]], [['de', 24.92], ['información.', 25.08]]),
  frase(1360, 27.75, [['El', 26.42], ['adolescente', 26.52]], [['de', 26.92], ['la', 27.04], ['habitación', 27.12]]),
  frase(1360, 30, [['ya', 27.8], ['no', 28.04], ['era', 28.12]], [['un', 28.44], ['juego.', 28.52]]),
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

const Detencion = () => {
  const f = useCurrentFrame();
  const golpe = 131; // "detenido"
  const tiembla = f >= golpe && f < golpe + 9 ? golpe + 9 - f : 0;
  const sirena = Math.floor(f / 6) % 2 ? '#ff1e1e' : '#1e52ff';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${(random(`a${f}`) - 0.5) * tiembla * 5}px, ${(random(`b${f}`) - 0.5) * tiembla * 5}px)`}}>
        <Camara src="detencion" desde={[0.5, 0.45, 1.04]} hasta={[0.34, 0.58, 1.65]}>
          <Luz x={0.07} y={0.49} r={entre(f, 0, 30, 60, 190)} color="#ffffff" fuerza={0.5 + 0.3 * Math.sin(f / 3)} />
        </Camara>
      </AbsoluteFill>
      <AbsoluteFill style={{background: sirena, mixBlendMode: 'screen', opacity: 0.16}} />
      <Motas color="#ffd9a0" n={25} />
      <Rotulo texto="MARZO 2023" x={W / 2} y={260} desde={27} color="#ffffff" giro={0} />
      <Rotulo texto="19 AÑOS" x={W / 2} y={420} desde={85} color="#ffbe46" />
      <Rotulo texto="DETENIDO" x={W / 2} y={1120} desde={golpe} color="#ff4b3e" giro={-10} talla={140} />
      <Degradado />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 0, 7, 1, 0)}} />
    </AbsoluteFill>
  );
};

const Celda = () => {
  const f = useCurrentFrame(); // empieza en el segundo 5,3
  const cierra = entre(f, 0, 20, 0, 1, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'brightness(1.6)'}}>
        <Camara src="celda" desde={[0.45, 0.48, 1.08]} hasta={[0.33, 0.52, 1.55]} />
      </AbsoluteFill>
      {new Array(7).fill(0).map((_, i) => (
        <div key={i} style={{position: 'absolute', top: 0, height: H, width: 34, left: i * 180 - 10 + (1 - cierra) * 1200, background: 'linear-gradient(90deg, #07090c, #3a414b 45%, #07090c)', boxShadow: '12px 0 24px rgba(0,0,0,.6)', opacity: 0.85}} />
      ))}
      <Motas color="#a8c8ff" n={20} />
      <Rotulo texto="PRISIÓN PROVISIONAL" x={W / 2} y={380} desde={22} color="#ff4b3e" giro={-4} talla={68} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Corazon = ({x, y, t, talla}: {readonly x: number; readonly y: number; readonly t: number; readonly talla: number}) => (
  <svg width={talla} height={talla} viewBox="0 0 32 30" style={{position: 'absolute', left: x, top: y, opacity: Math.sin(t * Math.PI), filter: 'drop-shadow(0 0 12px #ff3366)'}}>
    <path d="M16 29C-8 14 3-5 16 6C29-5 40 14 16 29Z" fill="#ff3366" />
  </svg>
);

const Redes = () => {
  const f = useCurrentFrame(); // empieza en el segundo 7,2
  return (
    <AbsoluteFill>
      <Camara src="podcast" desde={[0.5, 0.5, 1.02]} hasta={[0.5, 0.52, 1.5]}>
        <Luz x={0.66} y={0.32} r={320} color="#ff5a2a" fuerza={0.25 + 0.15 * Math.sin(f / 4)} />
      </Camara>
      {new Array(30).fill(0).map((_, i) => {
        const t = (f - 75 - i * 4) / 45;
        if (t < 0 || t > 1) return null;
        return <Corazon key={i} x={820 + random(`cx${i}`) * 180 + Math.sin(t * 7 + i) * 30} y={1200 - t * 800} t={t} talla={46 + random(`cs${i}`) * 40} />;
      })}
      <Rotulo texto="EN LAS REDES" x={W / 2} y={330} desde={112} color="#57d8ff" />
      <Degradado />
    </AbsoluteFill>
  );
};

const Noventa = () => {
  const f = useCurrentFrame(); // empieza en el segundo 14,05
  const p = entre(f, 52, 84, 0, 90, Easing.out(Easing.quad));
  return (
    <AbsoluteFill>
      <Camara src="podcast" desde={[0.5, 0.52, 1.7]} hasta={[0.5, 0.52, 2.1]} />
      <AbsoluteFill style={{background: '#06040c', opacity: entre(f, 44, 56, 0, 0.6)}} />
      {f >= 50 ? (
        <>
          <div style={{position: 'absolute', left: W / 2 - 320, top: 420, width: 640, height: 640, borderRadius: '50%', background: `conic-gradient(#ff4b3e ${p * 3.6}deg, rgba(255,255,255,.18) 0)`, boxShadow: '0 0 60px rgba(255,75,62,.6)', WebkitMaskImage: 'radial-gradient(circle, transparent 58%, #000 59%)', maskImage: 'radial-gradient(circle, transparent 58%, #000 59%)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 630, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, fontSize: 170, color: '#fff', textShadow: '0 4px 20px #000'}}>{Math.round(p)} %</div>
        </>
      ) : null}
      <Rotulo texto="SEGÚN ÉL MISMO" x={W / 2} y={280} desde={10} color="#ffbe46" giro={-3} talla={66} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Dinero = () => {
  const f = useCurrentFrame(); // empieza en el segundo 18,6
  const n = Math.round(entre(f, 84, 130, 0, 18, Easing.out(Easing.quad))) * 100000;
  return (
    <AbsoluteFill>
      <Camara src="pixel" desde={[0.5, 0.48, 1.03]} hasta={[0.66, 0.45, 1.55]}>
        <Luz x={0.77} y={0.38} r={280} color="#b060ff" fuerza={0.25 + 0.15 * Math.sin(f / 3)} />
      </Camara>
      <Rotulo texto="SEGÚN LOS INVESTIGADORES" x={W / 2} y={250} desde={28} color="#57d8ff" giro={0} talla={54} />
      {f >= 82 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 360, textAlign: 'center', padding: '16px 0 24px', borderRadius: 28, background: 'rgba(8,14,10,.9)', border: '6px solid #5dff9c', boxShadow: '0 0 50px rgba(61,255,138,.6)', fontFamily: 'Cabin', fontWeight: 700, color: '#5dff9c'}}>
          <div style={{fontSize: 44, color: '#fff'}}>MÁS DE</div>
          <div style={{fontSize: 150, transform: `scale(${f >= 130 ? entre(f, 130, 138, 1.12, 1) : 1})`}}>{n.toLocaleString('de-DE')} €</div>
        </div>
      ) : null}
      {f >= 110 && new Array(22).fill(0).map((_, i) => {
        const t = ((f - 110 + i * 9) % 55) / 55;
        return <div key={i} style={{position: 'absolute', left: random(`e${i}`) * W, top: 650 + t * 900, fontSize: 60, fontWeight: 700, color: '#7dffae', opacity: Math.sin(t * Math.PI) * entre(f, 110, 125), transform: `rotate(${t * 220}deg)`}}>€</div>;
      })}
      <Degradado />
    </AbsoluteFill>
  );
};

const Juego = () => {
  const f = useCurrentFrame(); // empieza en el segundo 26,3
  return (
    <AbsoluteFill>
      <Camara src="chico" desde={[0.45, 0.5, 1.2]} hasta={[0.38, 0.4, 2.1]} />
      <AbsoluteFill style={{background: '#c4100c', mixBlendMode: 'multiply', opacity: entre(f, 40, 70, 0, 0.85)}} />
      <Motas color="#ff9a80" n={30} />
      <Rotulo texto="YA NO ERA UN JUEGO" x={W / 2} y={420} desde={67} color="#ff4b3e" giro={-4} talla={76} />
      <Degradado />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 96, 110)}} />
    </AbsoluteFill>
  );
};

const PLANOS = [[Detencion, 0], [Celda, 160], [Redes, 216], [Noventa, 422], [Dinero, 558], [Juego, 789], [null, 900]] as const;

export const Escena6 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    {PLANOS.map(([Plano, desde], i) => (Plano ? <Sequence key={desde} name={Plano.name} from={desde} durationInFrames={PLANOS[i + 1][1] - desde}><Plano /></Sequence> : null))}
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena6.wav')} />
  </AbsoluteFill>
);
