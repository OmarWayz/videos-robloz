import {AbsoluteFill, Audio, Easing, Img, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Pulgar} from './Pulgar';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

// Cada frase: [altura, [líneas de [palabra, segundo]]]. Tiempos sacados del audio.
const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
const FRASES: readonly Frase[] = [
  frase(1360, 1.85, [['Y', 0.2], ['pronto,', 0.6]], [['sus', 0.92], ['incursiones', 1.15]]),
  frase(1360, 3.85, [['dejaron', 1.9], ['de', 2.28], ['ser', 2.45]], [['simples', 2.7], ['travesuras.', 3.12]]),
  frase(1360, 5.75, [['Con', 3.9], ['apenas', 4.2]], [['16', 4.6], ['años,', 5.45]]),
  frase(1360, 7.75, [['ya', 5.8], ['estaba', 6.0], ['en', 6.28]], [['el', 6.44], ['radar', 6.55], ['policial.', 7.05]]),
  frase(1360, 9.5, [['Su', 7.8], ['nombre', 8.05], ['empezó', 8.35]], [['a', 8.85], ['relacionarse', 8.80]]),
  frase(1360, 10.95, [['con', 9.54], ['ataques', 9.71]], [['informáticos', 10.15]]),
  frase(1360, 13.9, [['contra', 10.98], ['grandes', 11.21], ['empresas', 11.62]], [['y', 12.09], ['organismos', 12.17], ['públicos.', 12.89]]),
  frase(260, 15.0, [['Cuentas', 13.96], ['gratis,', 14.44]]),
  frase(260, 17.0, [['hamburguesas', 15.0], ['que', 15.8]], [['salían', 15.96], ['sin', 16.36], ['pagar,', 16.52]]),
  frase(1360, 19.75, [['bicicletas', 17.06], ['públicas', 17.7]], [['que', 18.28], ['se', 18.36], ['desbloqueaban', 18.52], ['solas.', 19.3]]),
  frase(1360, 20.9, [['Para', 19.76], ['muchos', 19.96], ['jóvenes', 20.35]]),
  frase(1360, 23.3, [['era', 20.92], ['una', 21.0], ['especie', 21.1]], [['de', 21.48], ['Robin', 21.64], ['Hood', 22.2], ['digital.', 22.68]]),
  frase(1360, 25.2, [['Para', 23.32], ['la', 23.64], ['Policía,', 23.72]], [['era', 24.5], ['otra', 24.68], ['cosa:', 24.92]]),
  frase(260, 27.85, [['un', 25.24], ['chico', 25.55], ['capaz', 25.96], ['de', 26.28]], [['entrar', 26.36], ['donde', 26.84], ['no', 27.16], ['debía,', 27.32]]),
  frase(260, 29.9, [['una', 27.88], ['y', 28.36], ['otra', 28.52], ['vez.', 28.86]]),
];

const Degradado = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 62%, rgba(4,6,14,.85) 75%, rgba(4,6,14,.6))'}} />;

const Rotulo = ({texto, x, y, desde, color, giro = -8, talla = 90}: {readonly texto: string; readonly x: number; readonly y: number; readonly desde: number; readonly color: string; readonly giro?: number; readonly talla?: number}) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${entre(f, desde, desde + 7, 2.4, 1, Easing.in(Easing.cubic))})`, fontFamily: 'Cabin', fontWeight: 700, fontSize: talla, whiteSpace: 'nowrap', color, border: `8px solid ${color}`, borderRadius: 18, padding: '4px 30px', background: 'rgba(8,10,18,.88)', boxShadow: `0 0 40px ${color}`}}>
      {texto}
    </div>
  );
};

/** "Simples travesuras": la puerta del muro se llena de luz. */
const Puerta = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camara src="candados" desde={[0.5, 0.45, 1.05]} hasta={[0.6, 0.66, 2.1]}>
        <Luz x={0.61} y={0.67} r={entre(f, 20, 110, 130, 620)} color="#ffc66b" fuerza={entre(f, 20, 100, 0.25, 0.9)} />
      </Camara>
      <Motas color="#ffd9a0" n={35} />
      <Degradado />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 0, 7, 1, 0)}} />
    </AbsoluteFill>
  );
};

/** "En el radar policial". Empieza en el segundo 3,8. */
const Radar = () => {
  const f = useCurrentFrame();
  const fija = 82; // "radar"
  const cx = 0.56 * W;
  const cy = 0.51 * H;
  return (
    <AbsoluteFill>
      <Camara src="policia" desde={[0.5, 0.42, 1.08]} hasta={[0.56, 0.5, 1.6]}>
        <div style={{position: 'absolute', left: cx - 420, top: cy - 420, width: 840, height: 840, borderRadius: '50%', opacity: entre(f, 30, 45, 0, 0.7), background: `conic-gradient(from ${f * 7}deg, rgba(60,255,140,.6), rgba(60,255,140,0) 25%, transparent)`, border: '4px solid rgba(60,255,140,.7)', mixBlendMode: 'screen'}} />
        {[140, 280].map((r) => <div key={r} style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '2px solid rgba(60,255,140,.5)', opacity: entre(f, 30, 45)}} />)}
        {f >= fija ? <div style={{position: 'absolute', left: 0.43 * W, top: 0.44 * H, width: 0.28 * W, height: 0.135 * H, border: '8px solid #ff3b30', boxShadow: '0 0 34px #ff3b30', opacity: f % 10 < 7 ? 1 : 0.35, transform: `scale(${entre(f, fija, fija + 9, 1.8, 1)})`}} /> : null}
      </Camara>
      <Rotulo texto="16 AÑOS" x={W / 2} y={330} desde={26} color="#ffbe46" />
      <Motas color="#b8ffd0" n={20} />
      <Degradado />
    </AbsoluteFill>
  );
};

// Candados de la imagen (0 a 1), en el orden en que se abren.
const CANDADOS: readonly (readonly [number, number])[] = [[0.414, 0.5], [0.59, 0.367], [0.253, 0.51], [0.414, 0.375], [0.59, 0.5], [0.79, 0.49], [0.257, 0.387], [0.417, 0.25], [0.79, 0.35], [0.59, 0.23], [0.257, 0.266], [0.785, 0.2], [0.417, 0.13], [0.586, 0.1], [0.78, 0.07], [0.257, 0.645], [0.81, 0.65]];

const Abierto = () => (
  <svg width="96" height="110" viewBox="0 0 96 110">
    <path d="M22 52V30a22 22 0 0 1 44 0v6" fill="none" stroke="#5dff9c" strokeWidth="11" strokeLinecap="round" transform="translate(16,-6)" />
    <rect x="12" y="50" width="66" height="52" rx="10" fill="#0d3b22" stroke="#5dff9c" strokeWidth="7" />
    <circle cx="45" cy="72" r="8" fill="#5dff9c" />
  </svg>
);

/** Ataques contra empresas y organismos. Empieza en el segundo 7,75. */
const Ataques = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camara src="candados" desde={[0.45, 0.55, 1.75]} hasta={[0.52, 0.4, 1.05]}>
        {CANDADOS.map(([x, y], i) => {
          const t = 66 + i * 6;
          if (f < t) return null;
          return (
            <div key={i}>
              <Luz x={x} y={y} r={120} color="#48ff8e" fuerza={entre(f, t, t + 14, 1, 0.4)} />
              <div style={{position: 'absolute', left: x * W - 48, top: y * H - 55, transform: `scale(${entre(f, t, t + 8, 1.9, 1, Easing.out(Easing.back(2.5)))})`, filter: 'drop-shadow(0 0 14px #36ff82)'}}><Abierto /></div>
            </div>
          );
        })}
      </Camara>
      <Rotulo texto="EMPRESAS" x={330} y={300} desde={114} color="#5dff9c" giro={-6} talla={72} />
      <Rotulo texto="ORGANISMOS PÚBLICOS" x={600} y={450} desde={143} color="#ffbe46" giro={4} talla={62} />
      <Motas color="#9fffc4" n={30} />
      <Degradado />
    </AbsoluteFill>
  );
};

/** Hamburguesas gratis y bicis que se desbloquean. Empieza en el segundo 13,9. */
const Bicis = () => {
  const f = useCurrentFrame();
  const luces: readonly (readonly [number, number])[] = [[0.66, 0.565], [0.74, 0.65], [0.79, 0.575], [0.86, 0.59], [0.655, 0.6], [0.54, 0.455], [0.5, 0.41], [0.48, 0.365]];
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={93} layout="none">
        <Camara src="bicis" desde={[0.4, 0.8, 2.1]} hasta={[0.42, 0.82, 1.65]}>
          <Pulgar src="bicis" en={[565, 1108]} radio={36} alcance={[-13, 6]} pantalla={[515, 1112]} />
          <Luz x={0.37} y={0.855} r={230} color="#ffb24d" fuerza={0.35 + 0.15 * Math.sin(f / 4)} />
          <Rotulo texto="0,00 €" x={0.57 * W} y={0.775 * H} desde={62} color="#5dff9c" talla={70} />
        </Camara>
      </Sequence>
      <Sequence from={93} layout="none">
        <Camara src="bicis" desde={[0.65, 0.57, 1.9]} hasta={[0.56, 0.48, 1.2]}>
          <Pulgar src="bicis" en={[565, 1108]} radio={36} alcance={[-13, 6]} pantalla={[515, 1112]} />
          {luces.map(([x, y], i) => {
            const t = 38 + i * 5;
            return f - 93 >= t ? <Luz key={i} x={x} y={y} r={105} color="#3dff7a" fuerza={entre(f - 93, t, t + 10, 1, 0.65)} /> : null;
          })}
          <Rotulo texto="DESBLOQUEADA" x={0.63 * W} y={0.47 * H} desde={140 - 93} color="#5dff9c" giro={-5} talla={54} />
        </Camara>
      </Sequence>
      <Motas color="#ffd59a" n={25} />
      {f >= 93 ? <Degradado /> : null}
    </AbsoluteFill>
  );
};

const Robin = () => {
  const f = useCurrentFrame(); // empieza en el segundo 19,75
  const t = entre(f, 56, 84, 0, 1, Easing.inOut(Easing.cubic));
  const x = -250 + t * 1550;
  const y = 900 - t * 380;
  return (
    <AbsoluteFill>
      <Camara src="bicis" desde={[0.38, 0.58, 1.45]} hasta={[0.43, 0.54, 2.05]}>
        <Pulgar src="bicis" en={[565, 1108]} radio={36} alcance={[-13, 6]} pantalla={[515, 1112]} />
        <Luz x={0.49} y={0.565} r={260} color="#4dff8c" fuerza={entre(f, 0, 60, 0.3, 0.75) + 0.1 * Math.sin(f / 3)} />
        {new Array(22).fill(0).map((_, i) => {
          const u = ((f + i * 9) % 60) / 60;
          return <div key={i} style={{position: 'absolute', left: 0.49 * W + (random(`r${i}`) - 0.5) * 520 * u, top: 0.56 * H - u * 420, fontSize: 30, fontWeight: 700, color: '#7dffae', opacity: entre(f, 30, 45) * (1 - u)}}>{i % 2 ? '1' : '0'}</div>;
        })}
      </Camara>
      <svg width={W} height={H} style={{position: 'absolute', filter: 'drop-shadow(0 0 22px #3dff7a)'}}>
        <g transform={`translate(${x},${y}) rotate(-14)`}>
          <line x1="-420" y1="0" x2="0" y2="0" stroke="#7dffae" strokeWidth="12" strokeLinecap="round" />
          <path d="M-10 -34L56 0L-10 34Z" fill="#d6ffe4" />
          <path d="M-420 0l-46-34M-420 0l-46 34M-380 0l-46-34M-380 0l-46 34" stroke="#7dffae" strokeWidth="9" />
        </g>
      </svg>
      <Rotulo texto="ROBIN HOOD DIGITAL" x={W / 2} y={300} desde={58} color="#5dff9c" giro={-4} talla={66} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Buscado = () => {
  const f = useCurrentFrame(); // empieza en el segundo 23,3
  return (
    <AbsoluteFill>
      <Camara src="policia" desde={[0.56, 0.5, 1.5]} hasta={[0.55, 0.48, 2.05]} />
      <AbsoluteFill style={{background: Math.floor(f / 6) % 2 ? '#ff1e1e' : '#1e52ff', mixBlendMode: 'screen', opacity: 0.28}} />
      <Degradado />
      <AbsoluteFill style={{background: '#fff', opacity: entre(f, 0, 6, 0.7, 0)}} />
    </AbsoluteFill>
  );
};

// El chico, recortado de la imagen: pies en (375,1665) y puerta con el suelo en (627,1455).
const PIES = [375, 1665] as const;
const Caminante = () => {
  const f = useCurrentFrame();
  const t = entre(f, 6, 134, 0, 1, Easing.inOut(Easing.sin));
  const escala = 1 - 0.57 * t;
  const andando = entre(f, 6, 16) * entre(f, 124, 136, 1, 0);
  const paso = Math.sin(((f - 6) / 22) * Math.PI * 2);
  const bote = Math.abs(Math.cos(((f - 6) / 22) * Math.PI * 2)) * 9 * andando;
  const capa = (nombre: string, dy: number, giro = 0) => (
    <Img src={staticFile(`imagenes/chico_${nombre}.png`)} style={{position: 'absolute', width: W, height: H, transformOrigin: '385px 1330px', transform: `translateY(${dy}px) rotate(${giro}deg)`}} />
  );
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: `${PIES[0]}px ${PIES[1]}px`, transform: `translate(${(627 - PIES[0]) * t}px, ${(1455 - PIES[1]) * t}px) scale(${escala})`, opacity: entre(f, 128, 141, 1, 0), filter: `brightness(${1 - 0.25 * t}) drop-shadow(0 0 ${6 + 14 * t}px rgba(255,180,80,${0.35 + 0.5 * t}))`}}>
        <div style={{position: 'absolute', left: PIES[0] - 130, top: PIES[1] - 28, width: 260, height: 60, borderRadius: '50%', background: 'radial-gradient(rgba(0,0,0,.75), transparent 70%)'}} />
        {capa('izq', -Math.max(0, paso) * 34 * andando, paso * 1.4 * andando)}
        {capa('der', -Math.max(0, -paso) * 34 * andando, paso * 1.4 * andando)}
        <div style={{position: 'absolute', transform: `translateY(${-bote}px) rotate(${paso * 1.1 * andando}deg)`, transformOrigin: '385px 1330px'}}>
          {capa('torso', 0)}
        </div>
      </div>
    </>
  );
};

const Reincide = () => {
  const f = useCurrentFrame(); // empieza en el segundo 25,2
  return (
    <AbsoluteFill>
      <Camara src="candados_fondo" desde={[0.45, 0.72, 1.45]} hasta={[0.56, 0.69, 1.85]}>
        <Luz x={0.58} y={0.69} r={420} color="#ffc66b" fuerza={0.45 + 0.2 * Math.sin(f / 5) + entre(f, 120, 140, 0, 0.35)} />
        <Caminante />
      </Camara>
      <Rotulo texto="ACCESO" x={300} y={1370} desde={81} color="#5dff9c" giro={-9} />
      <Rotulo texto="ACCESO" x={760} y={1500} desde={95} color="#5dff9c" giro={7} />
      <Rotulo texto="ACCESO" x={W / 2} y={1680} desde={110} color="#ff4b3e" giro={-4} talla={130} />
      <Motas color="#ffd9a0" n={30} />
    </AbsoluteFill>
  );
};

const PLANOS = [[Puerta, 0], [Radar, 114], [Ataques, 232], [Bicis, 417], [Robin, 592], [Buscado, 699], [Reincide, 756], [null, 897]] as const;

export const Escena3 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    {PLANOS.map(([Plano, desde], i) => (Plano ? <Sequence key={desde} name={Plano.name} from={desde} durationInFrames={PLANOS[i + 1][1] - desde}><Plano /></Sequence> : null))}
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena3.wav')} />
  </AbsoluteFill>
);
