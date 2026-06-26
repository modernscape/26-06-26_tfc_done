import Utility from './Utility.js';
import TouchHandler from './TouchHandler.js';

//R

export default class ColorChanger {
  constructor(config, eventEmitterUtil) {
    this.config = config;
    this.eventEmitterUtil = eventEmitterUtil;
    this.init();
  }

  init() {
    this.color_changer = Utility.el('color-changer');

    this.autoPlayInt = -1;

    new TouchHandler(
      this.config,
      this.color_changer,
      () => {},
      () => this.showChanger(),
      () => {
        this.hideChangerTrigg();
        this.startAutoPlayTimer();
      }
    );

    if (this.config.isTouch) {
      new TouchHandler(this.config, this.color_changer, () => this.showToggle());
    }

    this.body = document.body;
    this.changer_list = Utility.find1st(this.color_changer, '.color-changer__list');
    this.changer_popup = Utility.find1st(this.color_changer, '.color-changer__popup');
    this.changer_dot = Utility.find1st(this.color_changer, '.color-changer__dot');
    this.changer_dot.li = Utility.find(this.changer_dot, 'li');
    this.changer_list.wrapper = Utility.find1st(this.changer_list, '.list-wrapper');
    this.changer_list.inner = Utility.find1st(this.changer_list, '.list-inner');
    this.changer_name = Utility.find1st(this.color_changer, '.color-changer__name');
    this.changer_name.name1 = Utility.find1st(this.changer_name, '.name1');
    this.changer_name.name2 = Utility.find1st(this.changer_name, '.name2');
    this.changer_list.li = Utility.find(this.changer_list, 'li');
    this.currentListEl = this.changer_list.li[0];

    this.changer_list.li.forEach((el, index) => {
      el.index = index;
      new TouchHandler(this.config, el, () => {
        if (this.config.colorID.next !== el.index) {
          this.listClicked(el);
        }
      });
    });

    this.changer_dot.li.forEach((el, index) => (el.index = index));

    new PerfectScrollbar(this.changer_list.wrapper, {
      wheelPropagation: false,
      minScrollbarLength: this.config.isSPView ? 100 : 55,
    });

    this.hideInt = -1;
    this.popupInt1 = -1;
    this.popupInt2 = -1;
    this.IS_SHOW = false;
    this.IS_KILL = false;

    this.changeColorName();
    this.addColorClass();
    this.changeFavicon();

    this.eventEmitterUtil.ee.on('contents-start', () => {
      Utility.addClass(this.color_changer, '-loaded');
      Utility.delayedCall(() => {
        this.showPopUp();
        this.startAutoPlayTimer();
      }, 1);

      this.eventEmitterUtil.ee.on('page', (t) => {
        if (t.isHidden) {
          this.stopAutoPlayTimer();
        } else if (!this.IS_SHOW) {
          this.startAutoPlayTimer();
        }
      });

      this.eventEmitterUtil.ee.on('mouse', (t) => {
        if (t === 'mouseleave') {
          this.stopAutoPlayTimer();
        } else if (t === 'mouseenter' && !this.IS_SHOW) {
          this.startAutoPlayTimer();
        }
      });
    });

    this.eventEmitterUtil.ee.on('fluid', (t) => {
      if (t === 'change-color') {
        this.changeColor();
      }
    });

    this.eventEmitterUtil.ee.on('barba', (t) => {
      if (['afterOnce', 'enter', 'afterLeave'].includes(t)) {
        this.checkType();
      }
    });
  }

  checkType() {
    if (['top', 'en-top'].includes(this.config.ns.current)) {
      Utility.addClass(this.color_changer, '-top');
    } else {
      Utility.removeClass(this.color_changer, '-top');
    }
  }

  listClicked(el) {
    if (!this.IS_KILL) {
      this.currentListEl = el;
      this.config.setColorID(el.index);
      this.eventEmitterUtil.ee.emit('fluid', 'change-color'); //appのchangeTrigg()を発動❗️
      this.addColorClass();

      const delay = this.config.isSPView ? 2 : 1.2;
      this.IS_KILL = true;

      Utility.delayedCall(() => {
        this.IS_KILL = false;
      }, delay);

      this.startAutoPlayTimer();
    }
  }

  showChanger() {
    Utility.killDelayedCall(this.hideInt);
    Utility.killDelayedCall(this.popupInt1);
    Utility.killDelayedCall(this.popupInt2);
    this.stopAutoPlayTimer();

    if (!this.IS_SHOW) {
      const offset = this.currentListEl.offsetTop;
      const wrapperHeight = this.changer_list.wrapper.clientHeight;
      this.changer_list.wrapper.scrollTop = offset - 0.35 * wrapperHeight;
    }

    this.IS_SHOW = true;
    Utility.addClass(this.changer_list, '-show');
    Utility.removeClass(this.changer_popup, '-show');
  }

  hideChangerTrigg(delay = 0.5) {
    this.hideInt = Utility.delayedCall(() => {
      this.IS_SHOW = false;
      Utility.removeClass(this.changer_list, '-show');
    }, delay);
  }

  showToggle() {
    if (this.IS_SHOW) {
      this.hideChangerTrigg(0);
      this.startAutoPlayTimer();
    } else {
      this.showChanger();
    }
  }

  showPopUp() {
    this.popupInt1 = Utility.delayedCall(() => {
      Utility.addClass(this.changer_popup, '-show');
    }, 1);

    this.popupInt2 = Utility.delayedCall(() => {
      Utility.removeClass(this.changer_popup, '-show');
    }, 8);
  }

  startAutoPlayTimer() {
    this.stopAutoPlayTimer();

    this.autoPlayInt = Utility.delayedCall(() => {
      this.config.setRandomColorID();
      this.eventEmitterUtil.ee.emit('fluid', 'change-color');
      this.addColorClass();
      this.currentListEl = this.changer_list.li[this.config.colorID.next];
      this.startAutoPlayTimer();
    }, 10);
  }

  stopAutoPlayTimer() {
    clearTimeout(this.autoPlayInt);
  }

  changeColor() {
    this.changeColorName();
    this.changeColorDot();
    this.changeFavicon();
  }

  changeColorName() {
    this.changer_name.name1.innerHTML = this.changer_name.name2.innerHTML;
    this.changer_name.name2.innerHTML = this.config.colorName[this.config.colorID.next];
    Utility.removeClass(this.changer_name, '-change');
    Utility.delayedCall(() => {
      Utility.addClass(this.changer_name, '-change');
    }, 0.03);

    this.changer_list.li.forEach((el) => {
      if (el.index === this.config.colorID.next) {
        Utility.addClass(el, '-current');
      } else {
        Utility.removeClass(el, '-current');
      }
    });
  }

  changeColorDot() {
    this.changer_dot.li.forEach((el) => {
      if (el.index === this.config.colorID.next) {
        Utility.addClass(el, '-current');
      } else {
        Utility.removeClass(el, '-current');
      }
    });
  }

  changeFavicon() {
    // document.querySelector("link[rel='icon'][sizes='32x32']").href = `/assets/img/meta/favicon${this.config.colorID.next}.png?${Date.now()}`;
  }

  addColorClass() {
    for (let i = 0; i < 10; i++) {
      Utility.removeClass(this.body, `-color${i}`);
    }
    Utility.addClass(this.body, `-color${this.config.colorID.next}`);
  }
}
