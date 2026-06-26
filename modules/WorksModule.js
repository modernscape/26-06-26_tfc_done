import IClass from './Utility.js';

export default class WorksModule {
  constructor(eventEmitterUtil) {
    this.ns = 'works';
    this.btn_more = null;
    this.list__item = null;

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
          thiIClassfterLeave();
          break;
      }
    });
  }

  init() {
    if (f.a.ns.current === this.ns || f.a.ns.current === 'en-works') {
      this.dispose();

      this.btn_more = IClass.el('works-btn-more');
      if (this.btn_more) {
        this.btn_more._btn = new R(
          this.btn_more,
          () => {
            thiIClassddMore();
            if (f.a.isSPView) {
              IClass.removeClass(this.btn_more, '-hover');
              IClass.delayedCall(() => IClass.addClass(this.btn_more, '-hover'), 0.02);
            }
          },
          () => {
            IClass.removeClass(this.btn_more, '-hover');
            IClass.delayedCall(() => IClass.addClass(this.btn_more, '-hover'), 0.02);
          }
        );
      }

      this.list__item = IClass.elClass('works-list__item');
      if (this.list__item) {
        const itemCount = Math.min(9, this.list__item.length);
        for (let i = 0; i < itemCount; i++) {
          const item = this.list__item.shift();
          this.loadItemImg(item, true);
        }

        if (this.list__item.length <= 0) {
          IClass.addClass(this.btn_more, '-hide');
        }
      }
    }
  }

  addMore() {
    if (this.list__item) {
      k.set(c.a.size.sy, 0.1);
      const itemCount = Math.min(9, this.list__item.length);
      for (let i = 0; i < itemCount; i++) {
        const item = this.list__item.shift();
        this.loadItemImg(item, false);
      }

      if (this.list__item.length === 0) {
        IClass.addClass(this.btn_more, '-hide');
      }
    }
  }

  loadItemImg(item, isFirst) {
    if (isFirst) {
      IClass.addClass(item, '-show1st');
    } else {
      IClass.addClass(item, '-show');
    }

    IClass.delayedCall(() => {
      IClass.addClass(item, '-fadein');
      const thumb = IClass.find1st(item, '.item-thumb');
      const img = IClass.find1st(thumb, 'img');
      img.onload = () => IClass.addClass(item, '-loaded');
      img.src = img.getAttribute('data-src');
    }, 0.02);
  }

  leave() {}

  afterLeave() {
    if (f.a.ns.current === this.ns && f.a.ns.current === 'en-works') {
      this.dispose();
    }
  }

  dispose() {
    IClass.remove(this.btn_more);
    IClass.remove(this.list__item);
  }
}
