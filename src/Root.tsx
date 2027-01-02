import {Composition, Still} from 'remotion';
import {Apertura} from './Apertura';
import {DatosDeEspana} from './DatosDeEspana';
import {Escena1} from './Escena1';
import {Escena2} from './Escena2';
import {Escena3} from './Escena3';
import {Escena4} from './Escena4';
import {Escena5} from './Escena5';
import {Escena6} from './Escena6';
import {Escena7} from './Escena7';
import {Escena8} from './Escena8';
import {Mitnick1} from './Mitnick1';
import {Muestra} from '../por-que/Muestra';
import {Escena1 as PorQue1} from '../por-que/Escena1';
import {Escena2 as PorQue2} from '../por-que/Escena2';
import {Escena3 as PorQue3} from '../por-que/Escena3';
import {Escena4 as PorQue4} from '../por-que/Escena4';
import {Escena5 as PorQue5} from '../por-que/Escena5';
import {Miniatura} from '../por-que/Miniatura';
import {Escena1 as Hipo1} from '../por-que/hipo/Escena1';
import {Escena2 as Hipo2} from '../por-que/hipo/Escena2';
import {Escena3 as Hipo3} from '../por-que/hipo/Escena3';
import {Escena4 as Hipo4} from '../por-que/hipo/Escena4';
import {Escena5 as Hipo5} from '../por-que/hipo/Escena5';
import {Ingles1 as Hiccups1} from '../por-que/hipo/Ingles1';
import {Ingles2 as Hiccups2} from '../por-que/hipo/Ingles2';
import {NATURALES} from '../por-que/Natural';
import {Escena1 as Cosquillas1} from '../por-que/cosquillas/Escena1';
import {Escena2 as Cosquillas2} from '../por-que/cosquillas/Escena2';
import {Escena3 as Cosquillas3} from '../por-que/cosquillas/Escena3';
import {Escena4 as Cosquillas4} from '../por-que/cosquillas/Escena4';
import {Escena5 as Cosquillas5} from '../por-que/cosquillas/Escena5';
import {Banner, Logo} from '../por-que/Canal';
import {Miniatura as HipoMiniatura, PortadaFacebook as HipoPortadaFB} from '../por-que/hipo/Miniatura';

export const Root = () => (
  <>
    <Composition id="Hiccups2" component={Hiccups2} durationInFrames={309} fps={30} width={1080} height={1920} />
    <Composition id="Hiccups1" component={Hiccups1} durationInFrames={296} fps={30} width={1080} height={1920} />
    {NATURALES.map(({id, Componente, dura}) => <Composition key={id} id={id} component={Componente} durationInFrames={dura} fps={30} width={1080} height={1920} />)}
    <Still id="HipoPortadaFacebook" component={HipoPortadaFB} width={1080} height={1920} />
    <Composition id="Cosquillas1" component={Cosquillas1} durationInFrames={363} fps={30} width={1080} height={1920} />
    <Composition id="Cosquillas2" component={Cosquillas2} durationInFrames={846} fps={30} width={1080} height={1920} />
    <Composition id="Cosquillas3" component={Cosquillas3} durationInFrames={426} fps={30} width={1080} height={1920} />
    <Composition id="Cosquillas4" component={Cosquillas4} durationInFrames={749} fps={30} width={1080} height={1920} />
    <Composition id="Cosquillas5" component={Cosquillas5} durationInFrames={459} fps={30} width={1080} height={1920} />
    <Still id="CanalLogo" component={Logo} width={800} height={800} />
    <Still id="CanalBanner" component={Banner} width={2560} height={1440} />
    <Still id="HipoMiniatura" component={HipoMiniatura} width={1080} height={1920} />
    <Composition id="Hipo5" component={Hipo5} durationInFrames={418} fps={30} width={1080} height={1920} />
    <Composition id="Hipo4" component={Hipo4} durationInFrames={394} fps={30} width={1080} height={1920} />
    <Composition id="Hipo3" component={Hipo3} durationInFrames={450} fps={30} width={1080} height={1920} />
    <Composition id="Hipo2" component={Hipo2} durationInFrames={381} fps={30} width={1080} height={1920} />
    <Composition id="Hipo1" component={Hipo1} durationInFrames={345} fps={30} width={1080} height={1920} />
    <Still id="PorQueMiniatura" component={Miniatura} width={1080} height={1920} />
    <Composition id="PorQue5" component={PorQue5} durationInFrames={270} fps={30} width={1080} height={1920} />
    <Composition id="PorQue4" component={PorQue4} durationInFrames={252} fps={30} width={1080} height={1920} />
    <Composition id="PorQue3" component={PorQue3} durationInFrames={186} fps={30} width={1080} height={1920} />
    <Composition id="PorQue2" component={PorQue2} durationInFrames={249} fps={30} width={1080} height={1920} />
    <Composition id="PorQue1" component={PorQue1} durationInFrames={186} fps={30} width={1080} height={1920} />
    <Composition id="PorQueMuestra" component={Muestra} durationInFrames={210} fps={30} width={1080} height={1920} />
    <Composition id="Mitnick1" component={Mitnick1} durationInFrames={441} fps={30} width={1080} height={1920} />
    <Composition id="Escena8" component={Escena8} durationInFrames={825} fps={30} width={1080} height={1920} />
    <Composition id="Escena7" component={Escena7} durationInFrames={768} fps={30} width={1080} height={1920} />
    <Composition id="Escena6" component={Escena6} durationInFrames={900} fps={30} width={1080} height={1920} />
    <Composition id="Escena5" component={Escena5} durationInFrames={432} fps={30} width={1080} height={1920} />
    <Composition id="Escena4" component={Escena4} durationInFrames={1104} fps={30} width={1080} height={1920} />
    <Composition id="Escena3" component={Escena3} durationInFrames={897} fps={30} width={1080} height={1920} />
    <Composition id="Escena2" component={Escena2} durationInFrames={396} fps={30} width={1080} height={1920} />
    <Composition id="Escena1" component={Escena1} durationInFrames={255} fps={30} width={1080} height={1920} />
    <Composition id="Apertura" component={Apertura} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="DatosDeEspana" component={DatosDeEspana} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);
