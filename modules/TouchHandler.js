export default class TouchHandler {
  constructor(config, el, clickFunc, enterFunc = null, leaveFunc = null, timing = TouchHandler.BTN_END) {
    this.config = config;
    this.el = el;
    this.clickFunc = clickFunc;
    this.enterFunc = enterFunc;
    this.leaveFunc = leaveFunc;
    this.timing = timing;
    this.isTouchDevice = this.config.isTouch;

    this.START = this.isTouchDevice ? 'touchstart' : 'mousedown';
    this.MOVE = this.isTouchDevice ? 'touchmove' : 'mousemove';
    this.END = this.isTouchDevice ? 'touchend' : 'mouseup';

    this.isEnable = true;
    this.isMove = false;
    this.isLeave = false;
    this.startX = 0;
    this.startY = 0;
    this.el.style.cursor = 'pointer';

    this.onStart = this.onStart.bind(this);
    this.onMove = this.onMove.bind(this);
    this.onEnd = this.onEnd.bind(this);
    this.onEnter = this.onEnter.bind(this);
    this.onLeave = this.onLeave.bind(this);

    this.attachEventListeners();
  }

  attachEventListeners() {
    if (this.isTouchDevice) {
      this.el.addEventListener(this.START, this.onStart, c.a.passive());
      this.el.addEventListener(this.MOVE, this.onMove, c.a.passive());
      this.el.addEventListener(this.END, this.onEnd);
    } else {
      this.el.addEventListener(this.START, this.onStart);
      this.el.addEventListener(this.MOVE, this.onMove);
      this.el.addEventListener(this.END, this.onEnd);
      this.el.addEventListener(TouchHandler.BTN_ENTER, this.onEnter);
      this.el.addEventListener(TouchHandler.BTN_LEAVE, this.onLeave);
    }
  }

  onStart(event) {
    if (!this.isEnable) return;

    this.isMove = false;
    this.isLeave = false;

    if (this.isTouchDevice) {
      const touch = event.changedTouches[0];
      this.startX = touch.clientX;
      this.startY = touch.clientY;
    }

    if (this.timing === TouchHandler.BTN_START) {
      this.clickFunc();
    }
  }

  onMove(event) {
    if (!this.isEnable || !this.isTouchDevice) return;

    const touch = event.changedTouches[0];
    const moveX = touch.clientX;
    const moveY = touch.clientY;

    if (Math.abs(this.startX - moveX) > 20 || Math.abs(this.startY - moveY) > 20) {
      this.isMove = true;
    }
  }

  onEnd(event) {
    if (!this.isEnable) return;

    if (this.isMove) {
      if (this.timing === TouchHandler.BTN_START && this.leaveFunc) {
        this.leaveFunc();
      }
    } else if (!this.isLeave) {
      if (this.timing === TouchHandler.BTN_END) {
        this.clickFunc();
      }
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
      if (this.leaveFunc) {
        this.leaveFunc();
      }
    }
  }

  reset() {
    this.el.style.cursor = 'auto';
    this.el.removeEventListener(this.START, this.onStart);
    this.el.removeEventListener(this.MOVE, this.onMove);
    this.el.removeEventListener(this.END, this.onEnd);

    if (!this.isTouchDevice) {
      this.el.removeEventListener(TouchHandler.BTN_ENTER, this.onEnter);
      this.el.removeEventListener(TouchHandler.BTN_LEAVE, this.onLeave);
    }
  }

  set enable(value) {
    this.isEnable = value;
    this.el.style.cursor = this.isEnable ? 'pointer' : 'auto';
  }
}

TouchHandler.BTN_START = 'btn_start';
TouchHandler.BTN_END = 'btn_end';
TouchHandler.BTN_ENTER = 'mouseenter';
TouchHandler.BTN_LEAVE = 'mouseleave';
