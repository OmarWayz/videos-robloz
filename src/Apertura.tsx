import {AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {Rotulo} from './Rotulo';

// [desde, hasta, líneas, línea destacada]. Van seguidos: no hay huecos sin texto.
const FRASES: [number, number, string[], number][] = [
  [0, 78, ['¿Sabías que el hacker', 'más famoso de España'], 1],
  [78, 129, ['empezó siendo', 'un adolescente'], 1],
  [129, 177, ['encerrado en', 'su habitación?'], 1],
  [177, 228, ['Se hacía llamar...', 'Alcasec.'], 1],
  [228, 264, ['Aprendió de forma', 'autodidacta,'], 1],
  [264, 300, ['viendo tutoriales', 'en internet.'], 0],
];

export const Apertura = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    <OffthreadVideo muted src={staticFile('clips/apertura.mp4')} style={{width: '100%', height: '100%'}} />
    <Audio src={staticFile('clips/apertura.wav')} />
    {FRASES.map(([desde, hasta, lineas, destacada]) => (
      <Sequence key={desde} name={lineas.join(' ')} from={desde} durationInFrames={hasta - desde}>
        <Rotulo lineas={lineas} destacada={destacada} y={1560} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
