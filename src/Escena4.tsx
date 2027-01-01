import {AbsoluteFill, Audio, Easing, Img, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Camara, entre, H, Luz, Motas, W} from './Camara';
import {Pulgar} from './Pulgar';
import {Subtitulos, type Frase, type Palabra} from './Subtitulos';

const frase = (y: number, hasta: number, ...lineas: Palabra[][]): Frase => ({y, hasta, lineas});
// Tiempos sacados del audio del narrador.
const FRASES: readonly Frase[] = [
  frase(230, 3.25, [['Entonces', 0.2], ['llegó', 0.85]], [['octubre', 1.25], ['de', 1.8], ['2022,', 1.9]]),
  frase(230, 7.25, [['y', 3.3], ['con', 3.45], ['él', 3.65], ['uno', 4.1], ['de', 4.35], ['los', 4.5]], [['episodios', 4.6], ['más', 5.3], ['grandes', 5.5]], [['de', 5.9], ['su', 6.05], ['trayectoria.', 6.2]]),
  frase(1360, 9.65, [['Un', 7.35], ['ataque', 7.5], ['al', 7.96]], [['Punto', 8.1], ['Neutro', 8.45], ['Judicial,', 8.9]]),
  frase(1360, 11.85, [['el', 9.72], ['sistema', 9.96], ['que', 10.45], ['conecta', 10.6]], [['a', 11.08], ['los', 11.16], ['juzgados', 11.32]]),
  frase(1360, 13.6, [['con', 11.86], ['el', 11.96], ['resto', 12.06], ['de', 12.45]], [['administraciones,', 12.6]]),
  frase(1360, 16.15, [['permitió', 13.65], ['sustraer', 14.2]], [['información', 14.9], ['bancaria', 15.5]]),
  frase(1360, 17.9, [['y', 16.18], ['personal', 16.24], ['de', 16.7]], [['los', 16.84], ['contribuyentes,', 16.92]]),
  frase(1360, 20.05, [['según', 17.96], ['la', 18.36], ['investigación', 18.45]], [['judicial.', 19.25]]),
  frase(1360, 22.4, [['Más', 20.1], ['de', 20.5], ['medio', 20.7], ['millón', 21.08]], [['de', 21.55], ['personas.', 21.72]]),
  frase(1360, 25.75, [['Sus', 22.45], ['nombres,', 22.76], ['sus', 23.48], ['cuentas,', 23.8]], [['sus', 24.6], ['datos,', 24.92]]),
  frase(1360, 27.1, [['en', 25.8], ['manos', 26.12], ['de', 26.44]], [['un', 26.52], ['chico', 26.68]]),
  frase(1360, 29.4, [['que', 27.12], ['todavía', 27.2], ['no', 27.64], ['había', 27.8]], [['cumplido', 28.04], ['los', 28.52], ['veinte.', 28.68]]),
  frase(230, 31.7, [['¿Y', 29.45], ['si', 29.85], ['tus', 29.93], ['datos', 30.17]], [['estuvieran', 30.49], ['entre', 31.13], ['ellos?', 31.29]]),
  frase(230, 33.85, [['¿Crees', 31.75], ['que', 32.05], ['la', 32.12], ['justicia', 32.28]], [['consiguió', 32.76], ['frenarlo?', 33.24]]),
  frase(230, 36.9, [['Te', 33.9], ['leo', 34.2], ['en', 34.52]], [['los', 34.6], ['comentarios.', 34.76]]),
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

/** La hoja de septiembre se cae y deja ver octubre de 2022. */
const Calendario = () => {
  const f = useCurrentFrame();
  const cae = entre(f, 30, 58, 0, 1, Easing.in(Easing.quad));
  const golpe = 159; // "grandes"
  const tiembla = f >= golpe && f < golpe + 10 ? golpe + 10 - f : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${(random(`a${f}`) - 0.5) * tiembla * 4}px, ${(random(`b${f}`) - 0.5) * tiembla * 4}px)`}}>
      <Camara src="calendario" desde={[0.5, 0.52, 1.02]} hasta={[0.5, 0.54, 1.1]}>
        {cae < 1 ? (
          <div style={{position: 'absolute', left: 0.036 * W, top: 0.349 * H, width: 0.93 * W, height: 0.52 * H, background: 'linear-gradient(#fbe3a4, #f2c873)', transformOrigin: '20% 0%', transform: `translate(${cae * 260}px, ${cae * 1500}px) rotate(${cae * 38}deg)`, boxShadow: '0 16px 40px rgba(60,10,0,.5)', textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, color: '#241308', paddingTop: 110, fontSize: 190, lineHeight: 1.35}}>
            2022
            <br />
            <span style={{fontSize: 170}}>septiembre</span>
          </div>
        ) : null}
        <Luz x={0.5} y={0.66} r={600} color="#ffd27a" fuerza={entre(f, 55, 70, 0, 0.25) + (f >= golpe ? entre(f, golpe, golpe + 20, 0.45, 0.1) : 0)} />
      </Camara>
      <Motas color="#ffdc9a" n={35} />
    </AbsoluteFill>
  );
};

const NODOS: readonly (readonly [number, number])[] = [[0.24, 0.33], [0.5, 0.29], [0.78, 0.34], [0.2, 0.45], [0.82, 0.45]];

const Edificio = () => (
  <svg width="70" height="70" viewBox="0 0 70 70" fill="#7dffb0">
    <path d="M35 6L64 22H6Z" />
    <path d="M12 26h8v28h-8zM31 26h8v28h-8zM50 26h8v28h-8zM6 58h58v8H6z" />
  </svg>
);

/** El Punto Neutro Judicial conectado con las administraciones. Empieza en el segundo 7,2. */
const Red = () => {
  const f = useCurrentFrame();
  const c = [0.48, 0.515] as const;
  return (
    <AbsoluteFill>
      <Camara src="juzgado" desde={[0.5, 0.55, 1.05]} hasta={[0.5, 0.47, 1.35]}>
        <AbsoluteFill style={{background: '#020806', opacity: entre(f, 80, 105, 0, 0.45)}} />
        <Luz x={c[0]} y={c[1]} r={260} color="#ff5a3c" fuerza={0.35 + 0.25 * Math.sin(f / 4)} />
        <svg width={W} height={H} style={{position: 'absolute', filter: 'drop-shadow(0 0 12px #3dff8a)'}}>
          {NODOS.map(([x, y], i) => {
            const t = entre(f, 100 + i * 12, 116 + i * 12);
            const u = ((f - i * 7) % 30) / 30;
            if (t === 0) return null;
            return (
              <g key={i}>
                <line x1={c[0] * W} y1={c[1] * H} x2={(c[0] + (x - c[0]) * t) * W} y2={(c[1] + (y - c[1]) * t) * H} stroke="#5dff9c" strokeWidth="6" strokeDasharray="18 12" strokeDashoffset={-f * 3} />
                {t === 1 ? <circle cx={(c[0] + (x - c[0]) * u) * W} cy={(c[1] + (y - c[1]) * u) * H} r="12" fill="#fff" /> : null}
              </g>
            );
          })}
        </svg>
        {NODOS.map(([x, y], i) => (f >= 114 + i * 12 ? (
          <div key={i} style={{position: 'absolute', left: x * W - 62, top: y * H - 62, width: 124, height: 124, borderRadius: '50%', background: '#07150f', border: '6px solid #5dff9c', boxShadow: '0 0 34px #3dff8a', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${entre(f, 114 + i * 12, 124 + i * 12, 0.2, 1, Easing.out(Easing.back(2.5)))})`}}><Edificio /></div>
        ) : null))}
      </Camara>
      <Rotulo texto="PUNTO NEUTRO JUDICIAL" x={W / 2} y={300} desde={27} color="#ff5a4a" giro={-3} talla={62} />
      <Degradado />
    </AbsoluteFill>
  );
};

/** Salida de información. Empieza en el segundo 13,55. */
const Fuga = () => {
  const f = useCurrentFrame();
  const pct = Math.round(entre(f, 12, 120, 0, 100, Easing.inOut(Easing.quad)));
  return (
    <AbsoluteFill>
      <Camara src="juzgado" desde={[0.74, 0.56, 1.7]} hasta={[0.6, 0.53, 1.25]}>
        <Luz x={0.78} y={0.55} r={300} color="#ff4b3e" fuerza={0.25 + 0.2 * Math.sin(f / 3)} />
      </Camara>
      {new Array(26).fill(0).map((_, i) => {
        const t = (f - i * 5) / 40;
        if (t < 0 || f > 150) return null;
        const u = t % 1;
        return (
          <div key={i} style={{position: 'absolute', left: 760 - u * (560 + random(`x${i}`) * 300), top: 940 - u * (200 + random(`y${i}`) * 600) + Math.sin(u * 3.14) * 60, width: 54, height: 68, borderRadius: 8, background: '#eafff2', border: '4px solid #3dff8a', boxShadow: '0 0 24px #3dff8a', opacity: Math.sin(u * Math.PI), transform: `rotate(${(random(`g${i}`) - 0.5) * 50}deg)`, fontFamily: 'Cabin', fontWeight: 700, fontSize: 34, color: '#0b5c30', textAlign: 'center', lineHeight: '66px'}}>{['€', '≡', 'ID'][i % 3]}</div>
        );
      })}
      <div style={{position: 'absolute', left: 130, right: 130, top: 250, padding: '22px 30px 30px', background: 'rgba(6,12,10,.92)', border: '5px solid #5dff9c', borderRadius: 22, fontFamily: 'Cabin', fontWeight: 700, color: '#eafff2', fontSize: 46, boxShadow: '0 0 40px rgba(61,255,138,.5)'}}>
        Extrayendo datos… <span style={{float: 'right', color: '#ffbe46'}}>{pct} %</span>
        <div style={{height: 22, marginTop: 22, background: '#15402a', borderRadius: 11}}>
          <div style={{width: `${pct}%`, height: 22, background: pct < 100 ? '#5dff9c' : '#ff4b3e', borderRadius: 11}} />
        </div>
      </div>
      <Rotulo texto="SEGÚN LA INVESTIGACIÓN" x={W / 2} y={560} desde={132} color="#ffbe46" giro={-3} talla={54} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Contador = () => {
  const f = useCurrentFrame(); // empieza en el segundo 20,05
  const n = Math.round(entre(f, 12, 46, 0, 500, Easing.out(Easing.quad))) * 1000;
  return (
    <AbsoluteFill>
      <Camara src="datos" desde={[0.5, 0.45, 1.05]} hasta={[0.68, 0.24, 1.55]}>
        {new Array(40).fill(0).map((_, i) => {
          const t = entre(f, i, i + 8);
          return <Luz key={i} x={0.5 + random(`px${i}`) * 0.42} y={0.08 + random(`py${i}`) * 0.25} r={36} color="#ffb24d" fuerza={t * (0.5 + 0.5 * Math.sin(f / 3 + i))} />;
        })}
      </Camara>
      <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: 'Cabin', fontWeight: 700, color: '#fff', textShadow: '0 0 40px #ff7a1e, 0 4px 14px #000', opacity: entre(f, 8, 14)}}>
        <div style={{fontSize: 210, transform: `scale(${f >= 46 ? entre(f, 46, 54, 1.18, 1) : 1})`}}>+{n.toLocaleString('de-DE')}</div>
        <div style={{fontSize: 84, color: '#ffbe46'}}>PERSONAS</div>
      </div>
      <Degradado />
    </AbsoluteFill>
  );
};

// Carpetas y archivos de la imagen que flotan: [x, y, radio x, radio y] de 0 a 1.
const ARCHIVOS: readonly (readonly [number, number, number, number])[] = [[0.8, 0.22, 0.11, 0.065], [0.14, 0.82, 0.1, 0.085], [0.52, 0.46, 0.06, 0.055], [0.63, 0.54, 0.06, 0.058], [0.195, 0.232, 0.06, 0.055], [0.77, 0.397, 0.065, 0.045], [0.62, 0.13, 0.055, 0.05]];

const Manos = () => {
  const f = useCurrentFrame(); // empieza en el segundo 22,4
  return (
    <AbsoluteFill>
      <Camara src="archivos" desde={[0.5, 0.42, 1.22]} hasta={[0.48, 0.47, 1.02]}>
        {ARCHIVOS.map(([x, y, rx, ry], i) => {
          const mascara = `radial-gradient(ellipse ${rx * W}px ${ry * H}px at ${x * W}px ${y * H}px, #000 70%, transparent 100%)`;
          return (
            <AbsoluteFill key={i}>
              <Img src={staticFile('imagenes/archivos.jpg')} style={{position: 'absolute', width: W, height: H, transform: `translateY(${Math.sin(f / 11 + i * 2) * 16}px)`, WebkitMaskImage: mascara, maskImage: mascara}} />
              <Luz x={x} y={y} r={rx * W * 1.5} color="#3dffb0" fuerza={0.2 + 0.2 * Math.sin(f / 6 + i)} />
            </AbsoluteFill>
          );
        })}
      </Camara>
      <Motas color="#9fffe0" n={40} />
      <Rotulo texto="NOMBRES" x={330} y={330} desde={11} color="#5dff9c" />
      <Rotulo texto="CUENTAS" x={730} y={530} desde={42} color="#57d8ff" giro={6} />
      <Rotulo texto="DATOS" x={380} y={730} desde={76} color="#ffbe46" giro={-4} />
      <Rotulo texto="AÚN SIN 20 AÑOS" x={W / 2} y={1080} desde={188} color="#ff5a4a" giro={-5} talla={76} />
      <Degradado />
    </AbsoluteFill>
  );
};

const Pregunta = () => {
  const f = useCurrentFrame(); // empieza en el segundo 29
  const alerta = Math.max(0, Math.sin(f / 4));
  const entra = entre(f, 20, 34, 0, 1, Easing.out(Easing.back(1.6)));
  return (
    <AbsoluteFill>
      <Camara src="movil" desde={[0.52, 0.47, 1.25]} hasta={[0.5, 0.5, 1.03]}>
        <Pulgar src="movil" en={[772, 1246]} radio={70} alcance={[20, 14]} pantalla={[842, 1240]} />
        <Luz x={0.79} y={0.645} r={330} color="#ff2a1a" fuerza={0.15 + 0.55 * alerta} />
        <Luz x={0.47} y={0.4} r={300} color="#ff2a1a" fuerza={0.05 + 0.18 * alerta} />
      </Camara>
      <Motas color="#ff9a80" n={25} />
      {f >= 20 ? (
        <div style={{position: 'absolute', left: 120, right: 120, top: 520, padding: '26px 34px', background: 'rgba(25,8,8,.92)', border: '5px solid #ff4b3e', borderRadius: 30, fontFamily: 'Cabin', fontWeight: 700, color: '#fff', boxShadow: '0 0 50px rgba(255,60,40,.7)', opacity: entre(f, 150, 165, 1, 0), transform: `translateY(${(1 - entra) * -90}px) scale(${0.6 + 0.4 * entra})`}}>
          <div style={{fontSize: 38, color: '#ff8a7e'}}>⚠ ALERTA DE SEGURIDAD</div>
          <div style={{fontSize: 76}}>¿Tus datos?</div>
        </div>
      ) : null}
      <Rotulo texto="TE LEO 💬" x={470} y={590} desde={148} color="#57d8ff" giro={-5} talla={86} />
      {f >= 158 ? (
        <svg width="230" height="150" style={{position: 'absolute', left: 690 + Math.sin(f / 4) * 20, top: 660, filter: 'drop-shadow(0 0 18px #57d8ff)'}}>
          <path d="M10 20Q90 140 190 110" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
          <path d="M150 70L215 103L155 142Z" fill="#fff" />
        </svg>
      ) : null}
      <Rotulo texto="PARTE 2 ▶" x={W / 2} y={1500} desde={178} color="#ffbe46" giro={0} talla={96} />
      <AbsoluteFill style={{background: '#000', opacity: entre(f, 0, 8, 0.8, 0)}} />
    </AbsoluteFill>
  );
};

const PLANOS = [[Calendario, 0], [Red, 216], [Fuga, 406], [Contador, 601], [Manos, 672], [Pregunta, 870], [null, 1104]] as const;

export const Escena4 = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    {PLANOS.map(([Plano, desde], i) => (Plano ? <Sequence key={desde} name={Plano.name} from={desde} durationInFrames={PLANOS[i + 1][1] - desde}><Plano /></Sequence> : null))}
    <Subtitulos frases={FRASES} />
    <Audio src={staticFile('clips/escena4.wav')} />
  </AbsoluteFill>
);
