import IClass from './Utility.js';
import ViewEventHandler from './ViewEventHandler.js';
import II from './II.js';

class E {
  constructor(eventEmitterUtil) {
    this.eventEmitterUtil = eventEmitterUtil;
    this.main = IClass.el('main');
    this.scrollView = IClass.el('scroll_view');

    // Event listener for "barba" event
    this.eventEmitterUtil.ee.on('barba', (event) => {
      if (event === 'enter') {
        this.enter();
      }
    });

    // Add listener via this.ViewEventHandler
    ViewEventHandler.add(this.listen.bind(this));
  }

  // Initialize component
  init() {
    this.checkHash();
  }

  // Handle event listener
  listen(event) {
    if (event === ViewEventHandler.LOAD) {
      this.checkHash();
    }
  }

  // Check for hash in the query and scroll to the element if found
  checkHash() {
    const query = II.getQuery();
    if (query?.anc) {
      const targetElement = IClass.el(query.anc);
      if (targetElement) {
        IClass.delayedCall(() => {
          const position = targetElement.getBoundingClientRect().top + this.ViewEventHandler.size.sy;
          l.a.to(position, 1);
        }, 0.8);
      }
    }
  }

  // Handle "enter" event
  enter() {
    this.checkHash();
  }
}

export default E;
