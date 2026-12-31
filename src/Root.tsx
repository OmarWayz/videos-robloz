import {Composition} from 'remotion';
import {Apertura} from './Apertura';
import {DatosDeEspana} from './DatosDeEspana';

export const Root = () => (
  <>
    <Composition id="Apertura" component={Apertura} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="DatosDeEspana" component={DatosDeEspana} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);
