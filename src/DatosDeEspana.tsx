import {AbsoluteFill, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {Rotulo} from './Rotulo';

export const DatosDeEspana = () => (
  <AbsoluteFill style={{backgroundColor: '#05070f'}}>
    <OffthreadVideo muted src={staticFile('clips/mapa_datos.mp4')} style={{width: '100%', height: '100%'}} />
    <Sequence name="Medio millón" from={8} durationInFrames={62}>
      <Rotulo lineas={['Más de medio millón', 'de personas.']} destacada={0} y={1590} />
    </Sequence>
    <Sequence name="Sus datos" from={72} durationInFrames={78}>
      <Rotulo lineas={['Sus nombres, sus cuentas,', 'sus datos.']} destacada={1} y={1590} />
    </Sequence>
  </AbsoluteFill>
);
