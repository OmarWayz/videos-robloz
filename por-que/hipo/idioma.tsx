import {createContext, useContext, type FC} from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Rotulos, T, type Bloque} from '../comun';

const Ingles = createContext(false);

/** Devuelve el texto en el idioma del video. */
export const useTexto = () => {
  const ingles = useContext(Ingles);
  return (es: string, en: string) => (ingles ? en : es);
};

// plano, fotograma en que empieza y en que acaba
export type Planos = readonly (readonly [FC, number, number])[];

/** Reproduce un plano ajustando su ritmo a la duración del audio en inglés. */
const Ajustado = ({Plano, ritmo}: {readonly Plano: FC; readonly ritmo: number}) => (
  <Freeze frame={Math.round(useCurrentFrame() * ritmo)}>
    <Plano />
  </Freeze>
);

/** Una escena en inglés: los mismos planos, con otros cortes, subtítulos y voz. */
export const EscenaIngles = ({planos, cortes, bloques, audio}: {readonly planos: Planos; readonly cortes: readonly number[]; readonly bloques: readonly Bloque[]; readonly audio: string}) => (
  <Ingles.Provider value>
    <AbsoluteFill style={{backgroundColor: T}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {planos.map(([Plano, a, b], i) => (
          <Sequence key={a} from={cortes[i]} durationInFrames={cortes[i + 1] - cortes[i]} layout="none">
            <Ajustado Plano={Plano} ritmo={(b - a) / (cortes[i + 1] - cortes[i])} />
          </Sequence>
        ))}
      </svg>
      <Rotulos bloques={bloques} />
      <Audio src={staticFile(`clips/${audio}.wav`)} />
    </AbsoluteFill>
  </Ingles.Provider>
);
