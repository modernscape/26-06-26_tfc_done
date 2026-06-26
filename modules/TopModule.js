import ViewEventHandler from './ViewEventHandler.js';

export default class TopModule {
  constructor(eventEmitterUtil) {
    this.eventEmitterUtil = eventEmitterUtil;
    this.ns = 'top';
    this.kv = null;
    this.works = null;
    this.parallax = null;

    eventEmitterUtil.ee.on('barba', (event) => {
      switch (event) {
        case 'afterOnce':
        case 'enter':
          this.init();
          break;
        case 'leave':
          this.leave();
          break;
        case 'afterLeave':
          this.afterLeave();
          break;
      }
    });

    ViewEventHandler.add(this.listen.bind(this));
  }

  init() {
    if (f.a.ns.current === this.ns || f.a.ns.current === 'en-top') {
      this.dispose();
      this.kv = new K();
      this.works = new X();
      this.parallax = new Q();
    }
  }

  leave() {
    this.scroll();
  }

  afterLeave() {
    if (f.a.ns.current === this.ns && f.a.ns.current === 'en-top') {
      this.dispose();
    }
  }

  dispose() {
    if (this.kv) {
      this.kv.afterLeave();
      this.kv = null;
    }
    if (this.works) {
      this.works.afterLeave();
      this.works = null;
    }
    if (this.parallax) {
      this.parallax.afterLeave();
      this.parallax = null;
    }
  }

  listen(event) {
    if (event === ViewEventHandler.SCROLL || event === ViewEventHandler.RESIZE) {
      this.scroll();
    }
  }

  scroll() {
    if (!f.a.IS_SITE_TOP) {
      if (!f.a.IS_TOP_SCROLL_DOWN) return;
      f.a.IS_TOP_SCROLL_DOWN = false;
      this.eventEmitterUtil.ee.emit('top-scroll-upper');
      return;
    }

    if (ViewEventHandler.size.sy > Math.min(700, ViewEventHandler.size.wh)) {
      if (f.a.IS_TOP_SCROLL_DOWN) return;
      f.a.IS_TOP_SCROLL_DOWN = true;
      this.eventEmitterUtil.ee.emit('top-scroll-down');
    } else {
      if (!f.a.IS_TOP_SCROLL_DOWN) return;
      f.a.IS_TOP_SCROLL_DOWN = false;
      this.eventEmitterUtil.ee.emit('top-scroll-upper');
    }
  }
}
