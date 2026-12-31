import {Composition} from 'remotion';
import {DatosDeEspana} from './DatosDeEspana';

export const Root = () => (
  <Composition
    id="DatosDeEspana"
    component={DatosDeEspana}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
  />
);
