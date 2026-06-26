import Utility from './Utility.js';

export default class HeaderLogo {
  constructor(eventEmitterUtil) {
    this.eventEmitterUtil = eventEmitterUtil;
    this.init();
  }

  init() {
    this.headerLogo = Utility.el('header-logo');

    this.eventEmitterUtil.ee.on('barba', (event) => {
      if (['afterOnce', 'enter', 'afterLeave'].includes(event)) {
        this.checkType();
      }
    });

    this.eventEmitterUtil.ee.on('contents-start', () => {
      Utility.addClass(this.headerLogo, '-loaded');
    });
  }

  checkType() {
    if (['top', 'en-top'].includes(f.a.ns.current)) {
      Utility.addClass(this.headerLogo, '-top');
    } else {
      Utility.removeClass(this.headerLogo, '-top');
    }
  }
}
