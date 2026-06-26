// Scroll control class
export default class KillScroll {
  constructor() {
    this.isKill = false;
    this.body = document.body;
    this.body_s = this.body.style;

    u.a.ee.on('kill-scroll-start', () => this.start());
    u.a.ee.on('kill-scroll-stop', () => this.stop());
  }

  start() {
    if (f.a.isPCView || this.isKill) return;
    this.isKill = true;
    s.a.addClass(this.body, 'killScroll');
    this.stockScrollY = c.a.size.sy;
    this.body_s.top = `-${this.stockScrollY}px`;
    c.a.resize();
  }

  stop() {
    if (f.a.isPCView || !this.isKill) return;
    this.isKill = false;
    s.a.removeClass(this.body, 'killScroll');
    this.body_s.top = '0px';
    l.a.set(this.stockScrollY);
  }
}
