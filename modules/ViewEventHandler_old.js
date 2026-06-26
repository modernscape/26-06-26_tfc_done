export default class ViewEventHandler {
  static COMPLETE = 'complete';
  static READY = 'DOMContentLoaded';
  static LOAD = 'load';
  static SCROLL = 'scroll';
  static RESIZE = 'resize';

  static isSupportPassive = false;
  static SS = {};

  constructor() {
    this.initializePassiveSupport();
    this.initializeEventListeners();
  }

  initializePassiveSupport() {
    try {
      const testOptions = {
        get passive() {
          ViewEventHandler.isSupportPassive = true;
          return false;
        },
      };
      window.addEventListener('test', testOptions, testOptions);
      window.removeEventListener('test', testOptions, testOptions);
    } catch (error) {
      ViewEventHandler.isSupportPassive = false;
    }
  }

  initializeEventListeners() {
    if (document.readyState === ViewEventHandler.COMPLETE) {
      this.emit('viewEvent', ViewEventHandler.READY);
    } else {
      document.addEventListener(
        ViewEventHandler.READY,
        () => {
          document.removeEventListener(ViewEventHandler.READY, this.emitViewEvent);
          this.emit('viewEvent', ViewEventHandler.READY);
        },
        false
      );
    }

    window.addEventListener(
      ViewEventHandler.LOAD,
      () => {
        window.removeEventListener(ViewEventHandler.LOAD, this.emitViewEvent);
        this.emit('viewEvent', ViewEventHandler.LOAD);
      },
      false
    );

    window.addEventListener(
      ViewEventHandler.SCROLL,
      () => {
        ViewEventHandler.SS = this.getPageSize();
        this.emit('viewEvent', ViewEventHandler.SCROLL);
      },
      this.passiveOption()
    );

    ViewEventHandler.SS = this.getPageSize();

    let resizeTimeout;
    window.addEventListener(
      ViewEventHandler.RESIZE,
      () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          ViewEventHandler.SS = this.getPageSize();
          this.emit('viewEvent', ViewEventHandler.RESIZE);
        }, 20);
      },
      false
    );
  }

  passiveOption() {
    return ViewEventHandler.isSupportPassive ? { passive: true } : false;
  }

  setScrollTarget(target) {
    target.addEventListener(
      ViewEventHandler.SCROLL,
      () => {
        ViewEventHandler.SS = this.getPageSize();
        ViewEventHandler.SS.sy = target.scrollTop;
        this.emit('viewEvent', ViewEventHandler.SCROLL);
      },
      this.passiveOption()
    );
  }

  scroll() {
    ViewEventHandler.SS = this.getPageSize();
    this.emit('viewEvent', ViewEventHandler.SCROLL);
  }

  resize() {
    ViewEventHandler.SS = this.getPageSize();
    this.emit('viewEvent', ViewEventHandler.RESIZE);
  }

  add(listener) {
    this.on('viewEvent', listener);
  }

  remove(listener) {
    this.removeListener('viewEvent', listener);
  }

  get size() {
    return ViewEventHandler.SS;
  }

  emit(event, data) {
    // Placeholder emit method
    console.log(`Event emitted: ${event}`, data);
  }

  on(event, listener) {
    // Placeholder for adding event listeners
  }

  removeListener(event, listener) {
    // Placeholder for removing event listeners
  }

  getPageSize() {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }
}

// const eventEmitter = new EventEmitter();
