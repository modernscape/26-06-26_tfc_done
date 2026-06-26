import IClass from './Utility.js';

export default class ScrollHandler {
  constructor(eventEmitterUtil) {
    eventEmitterUtil.ee.on('barba', (event) => {
      if (event === 'leave') this.leave();
      if (event === 'afterLeave') thiIClassfterLeave();
    });

    eventEmitterUtil.ee.on('contents-start', () => {
      IClass.delayedCall(() => {
        c.a.add(this.listen.bind(this));
        this.scroll();
      }, 1);
    });

    this.startLoop = this.startLoop.bind(this);
    this.top_scroll = IClass.el('top-scroll');
    this.top_scroll_p = IClass.find1st(this.top_scroll, 'p');
    this.top_scroll_line = IClass.find1st(this.top_scroll, '.top-scroll__line');
  }

  leave() {}

  afterLeave() {
    IClass.delayedCall(() => {
      this.scroll();
    }, 1);
  }

  listen(event) {
    if ([c.a.SCROLL, c.a.RESIZE].includes(event)) this.scroll();
  }

  scroll() {
    if (f.a.IS_SITE_TOP) {
      if (c.a.size.sy > 2) {
        IClass.removeClass(this.top_scroll, '-show');
        this.stopLoop();
      } else {
        IClass.addClass(this.top_scroll, '-show');
        this.show1st();
      }
    } else {
      IClass.removeClass(this.top_scroll, '-show');
      this.stopLoop();
    }
  }

  show1st() {
    gsap.killTweensOf(this.top_scroll_line);
    gsap.killTweensOf(this.top_scroll_p);
    let delay = 0;

    this.tw?.clear();
    this.tw = gsap.timeline({ onComplete: this.startLoop });

    this.tw
      .set(this.top_scroll_line, { scaleY: 0, y: '-30%', force3D: true, transformOrigin: '0 0' })
      .to(this.top_scroll_line, { duration: 0.5, delay, scaleY: 1, y: '0%', force3D: true, ease: 'power2.in' })
      .to(this.top_scroll_line, { duration: 0.3, scaleY: 0, transformOrigin: '0 100%', force3D: true, ease: 'power2.out' })
      .set(this.top_scroll_line, { scaleY: 0, transformOrigin: '0 0' })
      .to(this.top_scroll_line, { duration: 0.8, scaleY: 1, force3D: true, ease: 'power3.out' });

    delay += 0.4;
    gsap.fromTo(this.top_scroll_p, { y: '-180%', alpha: 0 }, { delay, duration: 1, y: '0%', alpha: 1, force3D: true, ease: 'power3.out' });
  }

  startLoop() {
    gsap.fromTo(
      this.top_scroll_line,
      { scaleY: 1, transformOrigin: '0 100%' },
      {
        delay: 0.6,
        duration: 0.5,
        scaleY: 0,
        y: '0%',
        force3D: true,
        ease: 'power2.in',
        onComplete: () => {
          gsap.fromTo(
            this.top_scroll_line,
            { scaleY: 0, transformOrigin: '0 0' },
            {
              duration: 0.8,
              scaleY: 1,
              force3D: true,
              ease: 'power3.out',
              onComplete: this.startLoop,
            }
          );
        },
      }
    );
  }

  stopLoop() {}
}
