class CoverController {
  static SHOW_EVENT = 'disable_cover_show';
  static HIDE_EVENT = 'disable_cover_hide';

  constructor(eventEmitterUtil) {
    this.timerId = null;
    this.coverElement = null;
    this.eventEmitterUtil = eventEmitterUtil;
  }

  init() {
    this.eventEmitterUtil.ee.on(CoverController.SHOW_EVENT, () => this.show());
    this.eventEmitterUtil.ee.on(CoverController.HIDE_EVENT, () => this.hide());
  }

  createElement() {
    if (!this.coverElement) {
      this.coverElement = document.createElement('div');
      document.body.appendChild(this.coverElement);

      Object.assign(this.coverElement.style, {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255, 0, 0, 0)',
        zIndex: 99999,
        display: 'none',
      });
    }
  }

  show() {
    this.createElement();
    this.coverElement.style.display = 'block';
  }

  hide() {
    this.createElement();
    this.coverElement.style.display = 'none';
  }

  startTimer(seconds) {
    this.show();
    clearTimeout(this.timerId);
    this.timerId = setTimeout(() => CoverController.onTimerDone(), seconds * 1000);
  }

  static onTimerDone() {
    this.eventEmitterUtil.ee.emit(CoverController.HIDE_EVENT);
  }
}

export default CoverController;
