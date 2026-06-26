import EventEmitter from './EventEmitter.js';

// 378
class EventEmitterUtil {
  constructor() {
    this.ee = new EventEmitter();
    this.ee.setMaxListeners(0);
  }
}

export default EventEmitterUtil;
