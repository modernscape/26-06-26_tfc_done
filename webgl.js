import App from './modules/App.js';
import IClass from './modules/Utility.js';
import Config from './modules/Config.js';
import II from './modules/II.js';
import ViewEventHandler from './modules/ViewEventHandler.js';
import EventEmitterUtil from './modules/EventEmitterUtil.js';
import RendererUtil from './modules/RendererUtil.js';
import InteractionHandler from './modules/InteractionHandler.js';
import PageTransition from './modules/PageTransition.js';
import HeaderLogo from './modules/HeaderLogo.js';
import NavigationHandler from './modules/NavigationHandler.js';
import NavigationMenu from './modules/NavigationMenu.js';
import ScrollHandler from './modules/ScrollHandler.js';
import TopModule from './modules/TopModule.js';
import WorksModule from './modules/WorksModule.js';
import CoverController from './modules/CoverController.js';
import PageEventHandler from './modules/PageEventHandler.js';
import E from './modules/E.js';
import Loader from './modules/Loader.js';
import ColorChanger from './modules/ColorChanger.js';
import Utility from './modules/Utility.js';

const config = new Config();

const eventEmitterUtil = new EventEmitterUtil();
const rendererUtil = new RendererUtil();

const colorChanger = new ColorChanger(config, eventEmitterUtil);
const app = new App(config, eventEmitterUtil, rendererUtil);
