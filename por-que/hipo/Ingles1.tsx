import type {Bloque} from '../comun';
import {PLANOS} from './Escena1';
import {EscenaIngles} from './idioma';

// Segundos sacados del audio (la voz empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Have', 0.2], ['you', 0.52], ['ever', 0.6]],
  [['had', 0.84], ['the', 0.92], ['hiccups', 1.0]],
  [['and', 1.64], ['tried', 1.72], ['to', 1.96], ['stop', 2.04], ['them', 2.44]],
  [['by', 2.6], ['holding', 2.68], ['your', 3.08], ['breath,', 3.24]],
  [['drinking', 3.58], ['water,', 4.2]],
  [['or', 4.52], ['even', 4.6], ['getting', 4.92]],
  [['someone', 5.24], ['to', 5.56], ['scare', 5.64], ['you?', 6.04]],
  [['But', 6.57], ['do', 6.6], ['you', 6.68], ['know', 6.76]],
  [["what's", 6.92], ['really', 7.16], ['happening', 7.4]],
  [['inside', 7.8], ['your', 8.04], ['body?', 8.28]],
];

export const Ingles1 = () => <EscenaIngles planos={PLANOS} cortes={[0, 78, 106, 138, 196, 270]} bloques={BLOQUES} audio="hiccups1" />;
