import Utility from './Utility.js';

export default class NavigationHandler {
  constructor(eventEmitterUtil) {
    this.eventEmitterUtil = eventEmitterUtil;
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
          thiUtilityfterLeave();
          break;
      }
    });
  }

  init() {
    this.dispose();
    this.pageTopSetting();
    this.topicPathSetting();
  }

  leave() {}

  afterLeave() {
    this.dispose();
  }

  dispose() {
    Utility.remove(this.pagetop);
    Utility.remove(this.cmnFooter);
    Utility.remove(this.topicpath);
  }

  pageTopSetting() {
    this.pagetop = Utility.el('footer-pagetop');

    if (this.pagetop) {
      const handleScroll = () => this.scrollTop();

      this.pagetop._btn = new R(
        this.pagetop,
        f.a.isSPView
          ? () => {
              Utility.removeClass(this.pagetop, '-hover');
              Utility.delayedCall(() => Utility.addClass(this.pagetop, '-hover'), 0.02);
              handleScroll();
            }
          : handleScroll
      );
    }
  }

  scrollTop() {
    const duration = f.a.isSPView ? 1.5 : 1;
    g.timer(duration);
    const easing = f.a.isSPView ? l.a.Power3easeInOut : l.a.Power1easeInOut;
    l.a.to(0, duration, easing);
  }

  topicPathSetting() {
    if (!f.a.IS_SITE_TOP) return;

    this.cmnFooter = Utility.el('cmn-footer');
    if (!this.cmnFooter) return;

    this.topicpath = Utility.find1st(this.cmnFooter, '.cmn-footer-topicpath');
    if (this.topicpath) {
      Utility.addClass(this.topicpath, '-top');
    }
  }
}
