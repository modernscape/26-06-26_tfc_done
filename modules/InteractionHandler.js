import IClass from './Utility.js';

export default class InteractionHandler {
  constructor(eventEmitterUtil) {
    this.hoverTarget = [];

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
          this.afterLeave();
          break;
      }
    });
  }

  init() {
    this.dispose();
    this.hoverTarget = [];

    const buttonClasses = ['cmn-btn-more', 'cmn-grid-btns', 'cmn-grid-bottom-btns', 'division-list-banner', 'division-column2-2', 'group-item__logo', 'js-hover'];

    buttonClasses.forEach((className) => {
      const elements = IClass.elClass(className);
      if (elements) {
        elements.forEach((element) => {
          const items = IClass.find(element, className === 'js-hover' ? undefined : 'li, a');
          if (items) this.hoverTarget = this.hoverTarget.concat(items);
        });
      }
    });

    const specificButtons = ['division-btn-modal2', 'division-btn-modal3'];
    specificButtons.forEach((id) => {
      const element = IClass.el(id);
      if (element) this.hoverTarget = this.hoverTarget.concat(element);
    });

    if (this.hoverTarget.length > 0) {
      const buttonHandler = f.a.isSPView ? this.createSPButtonHandler() : this.createDesktopButtonHandler();
      this.hoverTarget.forEach((element) => {
        element._btn = buttonHandler(element);
      });
    }

    objectFitImages('img.obj-fit');
  }

  createSPButtonHandler() {
    return (element) =>
      new R(
        element,
        () => {
          IClass.removeClass(element, '-hover');
          IClass.delayedCall(() => IClass.addClass(element, '-hover'), 0.02);
        },
        () => {},
        () => IClass.removeClass(element, '-hover'),
        R.BTN_START
      );
  }

  createDesktopButtonHandler() {
    return (element) =>
      new R(
        element,
        () => {},
        () => {
          IClass.removeClass(element, '-hover');
          IClass.delayedCall(() => IClass.addClass(element, '-hover'), 0.02);
        },
        () => IClass.removeClass(element, '-hover')
      );
  }

  leave() {}

  afterLeave() {
    this.dispose();
  }

  dispose() {
    if (this.hoverTarget) {
      this.hoverTarget.forEach((element) => {
        element._btn.reset();
      });
      this.hoverTarget = null;
    }
  }
}

// const interactionHandler = new InteractionHandler();
