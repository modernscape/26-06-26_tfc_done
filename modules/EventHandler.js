import Utility from './Utility.js';

class EventHandler {
  static BTN_START = 'start';
  static BTN_END = 'end';
  static BTN_ENTER = 'mouseenter';
  static BTN_LEAVE = 'mouseleave';

  constructor(el, clickFunc, enterFunc = null, leaveFunc = null, timing = EventHandler.BTN_END) {
    this.el = el;
    this.clickFunc = clickFunc;
    this.enterFunc = enterFunc;
    this.leaveFunc = leaveFunc;
    this.timing = timing;
    this.isTouchDevice = 'ontouchstart' in window;
    this.isEnable = true;
    this.isMove = false;
    this.isLeave = false;
    this.startX = 0;
    this.startY = 0;

    this.START = this.isTouchDevice ? 'touchstart' : 'mousedown';
    this.MOVE = this.isTouchDevice ? 'touchmove' : 'mousemove';
    this.END = this.isTouchDevice ? 'touchend' : 'mouseup';

    this.el.style.cursor = 'pointer';

    this._bindEvents();
  }

  _bindEvents() {
    this.el.addEventListener(this.START, this.onStart.bind(this), { passive: true });
    this.el.addEventListener(this.MOVE, this.onMove.bind(this), { passive: true });
    this.el.addEventListener(this.END, this.onEnd.bind(this));

    if (!this.isTouchDevice) {
      this.el.addEventListener(EventHandler.BTN_ENTER, this.onEnter.bind(this));
      this.el.addEventListener(EventHandler.BTN_LEAVE, this.onLeave.bind(this));
    }
  }

  onStart(event) {
    if (!this.isEnable) return;

    this.isMove = false;
    this.isLeave = false;

    if (this.isTouchDevice) {
      const { clientX, clientY } = event.changedTouches[0];
      this.startX = clientX;
      this.startY = clientY;
    }

    if (this.timing === EventHandler.BTN_START) {
      this.clickFunc();
    }
  }

  onMove(event) {
    if (!this.isEnable || !this.isTouchDevice) return;

    const { clientX, clientY } = event.changedTouches[0];
    if (Math.abs(this.startX - clientX) > 20 || Math.abs(this.startY - clientY) > 20) {
      this.isMove = true;
    }
  }

  onEnd() {
    if (!this.isEnable) return;

    if (this.isMove) {
      if (this.timing === EventHandler.BTN_START && this.leaveFunc) {
        this.leaveFunc();
      }
    } else if (!this.isLeave && this.timing === EventHandler.BTN_END) {
      this.clickFunc();
    }
  }

  onEnter() {
    if (this.isEnable && this.enterFunc) {
      this.enterFunc();
    }
  }

  onLeave() {
    if (this.isEnable) {
      this.isLeave = true;
      if (this.leaveFunc) this.leaveFunc();
    }
  }

  reset() {
    this.el.style.cursor = 'auto';
    this.el.removeEventListener(this.START, this.onStart);
    this.el.removeEventListener(this.MOVE, this.onMove);
    this.el.removeEventListener(this.END, this.onEnd);

    if (!this.isTouchDevice) {
      this.el.removeEventListener(EventHandler.BTN_ENTER, this.onEnter);
      this.el.removeEventListener(EventHandler.BTN_LEAVE, this.onLeave);
    }
  }

  set enable(value) {
    this.isEnable = value;
    this.el.style.cursor = value ? 'pointer' : 'auto';
  }
}

export default EventHandler;
