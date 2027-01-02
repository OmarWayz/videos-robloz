import type {Bloque} from '../comun';
import {PLANOS} from './Escena2';
import {EscenaIngles} from './idioma';

// Segundos sacados del audio, a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['It', 0.28], ['all', 0.52], ['starts', 0.68]],
  [['with', 1.0], ['a', 1.16], ['muscle', 1.24]],
  [["you've", 1.8], ['probably', 2.2]],
  [['never', 2.68], ['seen,', 2.92]],
  [['but', 3.39], ['that', 3.56], ['you', 3.8], ['use', 3.96]],
  [['all', 4.28], ['the', 4.44], ['time', 4.6]],
  [['to', 4.84], ['breathe:', 5.0]],
  [['the', 6.16], ['diaphragm.', 6.3]],
  [['This', 7.7], ['muscle', 7.8]],
  [['sits', 8.04], ['below', 8.36]],
  [['your', 8.6], ['lungs', 8.84]],
  [['and', 9.32], ['helps', 9.4]],
  [['you', 9.72], ['breathe.', 9.88]],
];

export const Ingles2 = () => <EscenaIngles planos={PLANOS} cortes={[0, 100, 180, 216, 309]} bloques={BLOQUES} audio="hiccups2" />;
