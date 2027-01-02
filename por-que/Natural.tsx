import type {FC} from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {Escena1 as PorQue1} from './Escena1';
import {Escena2 as PorQue2} from './Escena2';
import {Escena3 as PorQue3} from './Escena3';
import {Escena4 as PorQue4} from './Escena4';
import {Escena5 as PorQue5} from './Escena5';

// Las escenas se hicieron con la voz a 1,1x. Aquí se reproducen a la velocidad original
// de la voz (que sigue empezando en 0,2 s). Se renderizan sin sonido: ver natural.py.
const K = 1.1;
const VOZ = 6; // fotograma en que empieza la voz

const alRitmo = (Escena: FC): FC => () => (
  <Freeze frame={(useCurrentFrame() - VOZ) / K + VOZ}>
    <Escena />
  </Freeze>
);

const ESCENAS = [[PorQue1, 186], [PorQue2, 249], [PorQue3, 186], [PorQue4, 252], [PorQue5, 270]] as const;

export const NATURALES = ESCENAS.map(([Escena, dura], i) => ({
  id: `Natural${i + 1}`,
  Componente: alRitmo(Escena),
  dura: Math.round((dura - VOZ) * K + VOZ),
}));
