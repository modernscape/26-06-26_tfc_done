import Utility from './Utility.js';

export default class PageTransition {
  constructor(eventEmitterUtil) {
    this.eventEmitterUtil = eventEmitterUtil;
    this.init();
  }

  init() {
    this.twObj = { val1: 0 };
    this.canvasWH = 300;
    this.transition = Utility.el('page-transition');
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.transition.appendChild(this.canvas);
    this.canvas.width = this.canvasWH;
    this.canvas.height = this.canvasWH;

    this.eventEmitterUtil.ee.on('barba', (event) => {
      if (event === 'enter') {
        this.out();
        if (f.a.isSPView) l.a.set(0);
      } else if (event === 'leave') {
        this.in();
      }
    });
  }

  in() {
    const targetWidth = f.a.isSPView ? 2 * this.canvasWH : this.canvasWH;

    gsap.fromTo(
      this.twObj,
      { val1: -0.7 },
      {
        duration: 0.7,
        val1: 1,
        ease: 'power1.in',
        onUpdate: () => {
          this.ctx.save();
          this.ctx.clearRect(0, 0, this.canvasWH, this.canvasWH);
          const gradient = this.ctx.createLinearGradient(0, targetWidth, this.canvasWH, 0);
          gradient.addColorStop(Math.max(0, this.twObj.val1 - 0.7), 'rgba(255,255,255,1)');
          gradient.addColorStop(Math.max(0, this.twObj.val1), 'rgba(255,255,255,1)');
          gradient.addColorStop(Math.min(1, this.twObj.val1 + 0.7), `rgba(255,255,255,${Math.max(0, this.twObj.val1)})`);
          this.ctx.fillStyle = gradient;
          this.ctx.fillRect(0, 0, targetWidth, this.canvasWH);
          this.ctx.restore();
        },
      }
    );
    Utility.addClass(this.transition, '-in');
  }

  out() {
    const targetWidth = f.a.isSPView ? 2 * this.canvasWH : this.canvasWH;

    gsap.fromTo(
      this.twObj,
      { val1: 1 },
      {
        duration: 0.8,
        val1: -0.7,
        ease: 'Sine.out',
        onUpdate: () => {
          this.ctx.save();
          this.ctx.clearRect(0, 0, this.canvasWH, this.canvasWH);
          const gradient = this.ctx.createLinearGradient(targetWidth, 0, 0, this.canvasWH);
          gradient.addColorStop(Math.max(0, this.twObj.val1 - 0.7), 'rgba(255,255,255,1)');
          gradient.addColorStop(Math.max(0, this.twObj.val1), 'rgba(255,255,255,1)');
          gradient.addColorStop(Math.min(1, this.twObj.val1 + 0.7), `rgba(255,255,255,${Math.max(0, this.twObj.val1)})`);
          this.ctx.fillStyle = gradient;
          this.ctx.fillRect(0, 0, targetWidth, this.canvasWH);
          this.ctx.restore();
        },
        onComplete: () => {
          Utility.removeClass(this.transition, '-in');
        },
      }
    );
  }
}
