import Utility from './Utility.js';
import R from './EventHandler.js';

export default class NavigationMenu {
  constructor() {
    this.init();
  }

  init() {
    this.nav = Utility.el('cmn-nav');
    this.navBg = Utility.find1st(this.nav, '.nav-bg');
    this.navOpen = Utility.el('btn-nav-open');
    this.navClose = Utility.el('btn-nav-close');

    new R(this.navOpen, () => eventEmitterUtil.ee.emit('show_nav'));
    new R(this.navClose, () => eventEmitterUtil.ee.emit('hide_nav'));
    new R(this.navBg, () => eventEmitterUtil.ee.emit('hide_nav'));

    this.navBg.style.cursor = 'auto';

    eventEmitterUtil.ee.on('show_nav', () => this.openHandler());
    eventEmitterUtil.ee.on('hide_nav', () => this.closeHandler());

    eventEmitterUtil.ee.on('barba', (event) => {
      switch (event) {
        case 'afterOnce':
        case 'enter':
          this.checkNavOpenVisible();
          break;
        case 'leave':
          eventEmitterUtil.ee.emit('hide_nav');
          break;
        case 'afterLeave':
          thiUtilityfterLeave();
      }
    });

    eventEmitterUtil.ee.on('contents-start', () => Utility.addClass(this.navOpen, '-loaded'));
  }

  checkNavOpenVisible() {
    if (f.a.ns.current === 'en-top') {
      Utility.addClass(this.navOpen, '-en-top');
    } else {
      Utility.removeClass(this.navOpen, '-en-top');
    }
  }

  afterLeave() {
    this.checkNavOpenVisible();
  }

  openHandler() {
    Utility.removeClass(this.nav, '-hide');
    Utility.removeClass(this.navOpen, '-hide');
    Utility.addClass(this.nav, '-open');
    f.a.IS_NAV_OPEN = true;
    g.timer(0.5);
    eventEmitterUtil.ee.emit('kill-scroll-start');
  }

  closeHandler() {
    if (!f.a.IS_NAV_OPEN) return;

    Utility.addClass(this.nav, '-hide');
    Utility.addClass(this.navOpen, '-hide');
    Utility.delayedCall(() => Utility.removeClass(this.nav, '-open'), 0.6);
    f.a.IS_NAV_OPEN = false;
    g.timer(0.7);
    eventEmitterUtil.ee.emit('kill-scroll-stop');
  }

  resize() {
    this.scroll();
  }

  scroll() {}
}
