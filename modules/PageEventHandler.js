import IClass from './Utility.js';

export default class PageEventHandler {
  constructor(config, eventEmitterUtil) {
    this.config = config;
    this.eventEmitterUtil = eventEmitterUtil;
    this.ENABLE_VISIBILITY = !!window.document && ('hidden' in document || 'webkitHidden' in document);
    this.ENABLE_PAGESHOW = !!window.document && /iPhone|iPad|iPod/.test(navigator.userAgent);
    this.ENABLE_FOCUS = !!window.document && 'onfocus' in window && 'onblur' in window;
    this.keyword = '';
    this.lastHiddenState = false;
    this.mouseInt = -1;
  }

  init() {
    if (this.ENABLE_VISIBILITY || this.ENABLE_PAGESHOW || this.ENABLE_FOCUS) {
      this.keyword = this.manageEventListeners(true);
    }

    if (this.config.isWindows) {
      document.addEventListener('mouseenter', () => {
        IClass.killDelayedCall(this.mouseInt);
        this.eventEmitterUtil.ee.emit('mouse', 'mouseenter');
      });

      document.addEventListener('mouseleave', () => {
        this.mouseInt = IClass.delayedCall(() => {
          this.eventEmitterUtil.ee.emit('mouse', 'mouseleave');
        }, 10);
      });
    }

    this.eventEmitterUtil.ee.on('page', (t) => {
      if (t.isHidden) {
        IClass.killDelayedCall(this.mouseInt);
      }
    });
  }

  manageEventListeners(add) {
    const action = add ? 'addEventListener' : 'removeEventListener';

    if (this.ENABLE_VISIBILITY) {
      if ('hidden' in document) {
        document[action]('visibilitychange', (e) => this.handlePageVisibilityEvent(e));
        return 'hidden';
      }
      if ('webkitHidden' in document) {
        document[action]('webkitvisibilitychange', (e) => this.handlePageVisibilityEvent(e));
        return 'webkitHidden';
      }
    } else if (this.ENABLE_PAGESHOW) {
      window[action]('pageshow', (e) => this.handlePageShowAndFocusEvent(e));
      window[action]('pagehide', (e) => this.handlePageShowAndFocusEvent(e));
      return 'pagehide';
    } else if (this.ENABLE_FOCUS) {
      window[action]('focus', (e) => this.handlePageShowAndFocusEvent(e));
      window[action]('blur', (e) => this.handlePageShowAndFocusEvent(e));
      return 'blur';
    }
  }

  handlePageVisibilityEvent(event) {
    this.handleEvent(document[this.keyword] || false, event.type);
  }

  handlePageShowAndFocusEvent(event) {
    this.handleEvent(event.type === this.keyword, event.type);
  }

  handleEvent(isHidden, eventType) {
    if (this.lastHiddenState !== isHidden) {
      this.lastHiddenState = isHidden;
      this.eventEmitterUtil.ee.emit('page', { isHidden, eventType });
    }
  }
}

// const handler = new PageEventHandler();
// handler.init();

// const module180 = moduleLoader_(180);
// const module32 = moduleLoader_(32);
// const module23 = moduleLoader_(23);
