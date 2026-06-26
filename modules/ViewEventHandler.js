import IClass from './Utility.js';
import EventEmitterUtil from './EventEmitterUtil.js';

// let ww; // iClass getPageSize() ww
let c = -1;

export default class ViewEventHandler {
  static eventEmitterUtil = new EventEmitterUtil();

  constructor() {
    this.ww = IClass.getPageSize().ww;
    this.initialize();
  }

  initialize() {
    try {
      const testOptions = Object.defineProperty({}, 'passive', {
        get() {
          ViewEventHandler.isSupportPassive = true;
        },
      });

      window.addEventListener('test', testOptions, testOptions);
      window.removeEventListener('test', testOptions, testOptions);
    } catch (error) {
      ViewEventHandler.isSupportPassive = false;
    }

    if (document.readyState === ViewEventHandler.COMPLETE) {
      ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.READY);
    } else {
      document.addEventListener(
        ViewEventHandler.READY,
        function handleReady() {
          document.removeEventListener(ViewEventHandler.READY, handleReady, false);
          ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.READY);
        },
        false
      );
    }

    window.addEventListener(
      ViewEventHandler.LOAD,
      function handleLoad() {
        window.removeEventListener(ViewEventHandler.LOAD, handleLoad);
        ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.LOAD);
      },
      false
    );

    window.addEventListener(
      ViewEventHandler.SCROLL,
      () => {
        ww = r.a.getPageSize();
        ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.SCROLL);
      },
      // this.passive()
      ViewEventHandler.passive()
    );

    // ww = r.a.getPageSize();

    window.addEventListener(
      ViewEventHandler.RESIZE,
      () => {
        clearTimeout(c);
        c = setTimeout(() => {
          ww = r.a.getPageSize();
          ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.RESIZE);
        }, 20);
      },
      false
    );
  }

  static passive() {
    return ViewEventHandler.isSupportPassive ? { passive: true } : false;
  }

  static setScrollTarget(target) {
    target.addEventListener(
      ViewEventHandler.SCROLL,
      () => {
        ww = r.a.getPageSize();
        ww.sy = target.scrollTop;
        ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.SCROLL);
      },
      this.passive()
    );
  }

  static scroll() {
    ww = r.a.getPageSize();
    ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.SCROLL);
  }

  static resize() {
    ww = r.a.getPageSize();

    ViewEventHandler.eventEmitterUtil.ee.emit('viewEvent', ViewEventHandler.RESIZE);
  }

  static add(eventHandler) {
    ViewEventHandler.eventEmitterUtil.ee.on('viewEvent', eventHandler);
  }

  static remove(eventHandler) {
    ViewEventHandler.eventEmitterUtil.ee.removeListener('viewEvent', eventHandler);
  }

  static get size() {
    // return this.ww;
    return IClass.getPageSize();
  }
}

ViewEventHandler.COMPLETE = 'complete';
ViewEventHandler.READY = 'ready';
ViewEventHandler.LOAD = 'load';
ViewEventHandler.SCROLL = 'scroll';
ViewEventHandler.RESIZE = 'resize';
ViewEventHandler.isSupportPassive = false;
