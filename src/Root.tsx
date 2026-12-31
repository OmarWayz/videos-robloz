import {Composition} from 'remotion';
import {Apertura} from './Apertura';
import {DatosDeEspana} from './DatosDeEspana';
import {Escena1} from './Escena1';
import {Escena2} from './Escena2';

export const Root = () => (
  <>
    <Composition id="Escena2" component={Escena2} durationInFrames={354} fps={30} width={1080} height={1920} />
    <Composition id="Escena1" component={Escena1} durationInFrames={255} fps={30} width={1080} height={1920} />
    <Composition id="Apertura" component={Apertura} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="DatosDeEspana" component={DatosDeEspana} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);
