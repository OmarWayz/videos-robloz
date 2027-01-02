import type {Bloque} from '../comun';
import {PLANOS} from './Escena1';
import {EscenaIngles} from './idioma';

// Segundos sacados del audio a la velocidad original de la voz (empieza en 0,2).
const BLOQUES: readonly Bloque[] = [
  [['Have', 0.2], ['you', 0.55], ['ever', 0.64]],
  [['had', 0.9], ['the', 0.99], ['hiccups', 1.08]],
  [['and', 1.78], ['tried', 1.87], ['to', 2.14], ['stop', 2.22], ['them', 2.66]],
  [['by', 2.84], ['holding', 2.93], ['your', 3.37], ['breath,', 3.54]],
  [['drinking', 3.92], ['water,', 4.6]],
  [['or', 4.95], ['even', 5.04], ['getting', 5.39]],
  [['someone', 5.74], ['to', 6.1], ['scare', 6.18], ['you?', 6.62]],
  [['But', 7.21], ['do', 7.24], ['you', 7.33], ['know', 7.42]],
  [["what's", 7.59], ['really', 7.86], ['happening', 8.12]],
  [['inside', 8.56], ['your', 8.82], ['body?', 9.09]],
];

export const Ingles1 = () => <EscenaIngles planos={PLANOS} cortes={[0, 58, 116, 151, 215, 296]} bloques={BLOQUES} audio="hiccups1" />;
