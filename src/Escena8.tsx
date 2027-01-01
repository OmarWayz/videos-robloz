import {AbsoluteFill, Audio, Img, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Dedos} from './Dedos';
import {MANOS_PANTALLA} from './Escena1';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  frase(260, 3.6, [['Kevin', 0.2], ['Mitnick,', 0.6]], [['el', 1.56], ['hacker', 1.64], ['más', 2.12], ['famoso', 2.2]], [['de', 2.6], ['Estados', 2.76], ['Unidos,', 3.08]]),
  frase(260, 6.25, [['necesitaba', 3.78], ['que', 4.2], ['alguien', 4.36]], [['contestara', 4.84], ['el', 5.32], ['teléfono.', 5.48]]),
  frase(1420, 10.25, [['Alcasec', 6.43], ['solo', 6.92], ['necesitaba', 7.16]], [['una', 7.72], ['pantalla', 7.88], ['encendida', 8.36]], [['en', 8.84], ['la', 9.0], ['madrugada.', 9.08]]),
  frase(1360, 12.85, [['Empezó', 10.38], ['cambiándose', 10.68]], [['una', 11.4], ['nota', 11.56], ['en', 11.88], ['el', 11.96], ['instituto…', 12.04]]),
  frase(1420, 15.35, [['y', 13.0], ['terminó', 13.05], ['acusado', 13.56]], [['de', 14.04], ['robar', 14.2], ['los', 14.68], ['datos', 14.76]]),
  frase(1420, 17.9, [['de', 15.24], ['más', 15.4], ['de', 15.64], ['medio', 15.8]], [['millón', 16.2], ['de', 16.68], ['personas.', 16.84]]),
  frase(260, 20.3, [['La', 18.1], ['pregunta', 18.16], ['es:', 18.6]], [['¿era', 19.4], ['un', 19.5], ['genio,', 19.64]]),
  frase(260, 25.3, [['o', 20.35], ['España', 20.44], ['tenía', 20.84]], [['las', 21.32], ['puertas', 21.4], ['abiertas?', 21.96]]),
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

// Momentos en que suena el teléfono (fotogramas).
const TIMBRES = [4, 98, 165];

const Telefono = () => {
  const f = useCurrentFrame();
  const suena = TIMBRES.some((t) => f >= t && f < t + 24);
  const dx = suena ? Math.sin(f * 2.6) * 7 : 0;
  const mascara = 'radial-gradient(ellipse 360px 300px at 460px 1290px, #000 68%, transparent 100%)';
  return (
    <AbsoluteFill>
      <Camara src="telefono" desde={[0.46, 0.62, 1.35]} hasta={[0.46, 0.58, 1.08]}>
        <Img src={staticFile('imagenes/telefono.jpg')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, WebkitMaskImage: mascara, maskImage: mascara, transform: `translate(${dx}px, ${-Math.abs(dx) * 0.6}px) rotate(${dx * 0.08}deg)`}} />
        {TIMBRES.map((t) =>
          [0, 7, 14].map((d) => {
            const u = (f - t - d) / 30;
            if (u < 0 || u > 1) return null;
            const r = 140 + u * 380;
            return <div key={`${t}-${d}`} style={{position: 'absolute', left: 470 - r, top: 1080 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '6px solid transparent', borderTopColor: '#6dff9e', filter: 'drop-shadow(0 0 12px #3dff8a)', opacity: 1 - u}} />;
          }),
        )}
        <Luz x={0.07} y={0.29} r={260} color="#ffb040" fuerza={0.3 + 0.06 * Math.sin(f / 5)} />
        <Luz x={0.46} y={0.67} r={260} color="#3dff8a" fuerza={suena ? 0.5 : 0.18} />
      </Camara>
      <Motas color="#ffd9a0" n={30} />
      <Rotulo texto="EE. UU." x={W / 2} y={650} desde={80} color="#57d8ff" giro={-4} talla={72} />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 0, 7, 1, 0)}} />
    </AbsoluteFill>
  );
};

const Madrugada = () => {
  const f = useCurrentFrame(); // empieza en el segundo 6,25
  return (
    <AbsoluteFill>
      <Camara src="pantalla" desde={[0.5, 0.5, 1.05]} hasta={[0.66, 0.42, 1.6]}>
        <Dedos src="pantalla" manos={MANOS_PANTALLA} desfase={0} />
        <Luz x={0.75} y={0.45} r={420} color="#3dff8a" fuerza={0.22 + 0.1 * random(`m${Math.floor(f / 3)}`)} />
      </Camara>
      <Motas color="#b8ffd0" n={30} />
      <Rotulo texto="DE MADRUGADA" x={W / 2} y={330} desde={80} color="#5dff9c" giro={0} talla={84} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Nota = () => (
  <AbsoluteFill>
    <Camara src="diez" desde={[0.55, 0.48, 1.2]} hasta={[0.63, 0.46, 2.0]}>
      <Luz x={0.63} y={0.47} r={260} color="#6dff9e" fuerza={0.5} />
    </Camara>
    <Rotulo texto="UNA NOTA" x={W / 2} y={340} desde={32} color="#5dff9c" talla={100} />
    <Degradado />
  </AbsoluteFill>
);

const Acusado = () => {
  const f = useCurrentFrame(); // empieza en el segundo 12,85
  const n = Math.round(entre(f, 80, 118, 0, 500)) * 1000;
  return (
    <AbsoluteFill>
      <Camara src="datos" desde={[0.5, 0.45, 1.05]} hasta={[0.66, 0.26, 1.5]} />
      <Rotulo texto="ACUSADO" x={W / 2} y={330} desde={21} color="#ff5a4a" talla={120} />
      {f >= 78 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, color: '#fff', textShadow: '0 0 40px #ff7a1e, 0 4px 14px #000', opacity: entre(f, 78, 86)}}>
          <div style={{fontSize: 210}}>+{n.toLocaleString('de-DE')}</div>
          <div style={{fontSize: 84, color: '#ffbe46'}}>PERSONAS</div>
        </div>
      ) : null}
      <Degradado />
    </AbsoluteFill>
  );
};

const Final = () => {
  const f = useCurrentFrame(); // empieza en el segundo 17,9
  return (
    <AbsoluteFill>
      <Camara src="candados" desde={[0.38, 0.68, 1.75]} hasta={[0.55, 0.62, 1.2]}>
        <Luz x={0.61} y={0.67} r={entre(f, 60, 130, 300, 560)} color="#ffc66b" fuerza={0.45 + entre(f, 90, 130, 0, 0.35)} />
      </Camara>
      <Motas color="#ffd9a0" n={35} />
      <Rotulo texto="¿GENIO?" x={340} y={640} desde={52} color="#5dff9c" talla={100} />
      <Rotulo texto="¿PUERTAS ABIERTAS?" x={W / 2} y={830} desde={122} color="#ffbe46" giro={4} talla={72} />
      <Rotulo texto="💬 COMENTA TU OPINIÓN" x={W / 2} y={1290} desde={165} color="#57d8ff" giro={-3} talla={66} />
      <Rotulo texto="↗ COMPARTE EL VIDEO" x={W / 2} y={1470} desde={190} color="#ffbe46" giro={3} talla={70} />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 274, 288)}} />
    </AbsoluteFill>
  );
};

const PLANOS = [[Telefono, 0], [Madrugada, 188], [Nota, 308], [Acusado, 386], [Final, 537], [null, 825]] as const;

export const Escena8 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    {PLANOS.map(([Plano, desde], i) => (Plano ? <Sequence key={desde} name={Plano.name} from={desde} durationInFrames={PLANOS[i + 1][1] - desde}><Plano /></Sequence> : null))}
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena8.wav')} />
  </AbsoluteFill>
);
