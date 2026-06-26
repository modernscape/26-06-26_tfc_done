class EventEmitter {
  constructor() {
    this._events = Object.create(null);
    this._eventsCount = 0;
    this._maxListeners = EventEmitter.defaultMaxListeners;
  }

  static defaultMaxListeners = 10;

  static setDefaultMaxListeners(value) {
    if (typeof value !== 'number' || value < 0 || Number.isNaN(value)) {
      throw new RangeError(`The value of "defaultMaxListeners" must be a non-negative number.`);
    }
    EventEmitter.defaultMaxListeners = value;
  }

  setMaxListeners(n) {
    if (typeof n !== 'number' || n < 0 || Number.isNaN(n)) {
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number.');
    }
    this._maxListeners = n;
    return this;
  }

  getMaxListeners() {
    return this._maxListeners || EventEmitter.defaultMaxListeners;
  }

  emit(eventName, ...args) {
    const events = this._events[eventName];
    if (!events) return false;

    if (typeof events === 'function') {
      events.apply(this, args);
    } else {
      for (const listener of events.slice()) {
        listener.apply(this, args);
      }
    }
    return true;
  }

  on(eventName, listener) {
    return this._addListener(eventName, listener, false);
  }

  once(eventName, listener) {
    const wrapped = (...args) => {
      this.removeListener(eventName, wrapped);
      listener.apply(this, args);
    };
    wrapped.listener = listener;
    return this.on(eventName, wrapped);
  }

  _addListener(eventName, listener, prepend) {
    if (typeof listener !== 'function') {
      throw new TypeError('The "listener" argument must be of type Function.');
    }

    if (!this._events[eventName]) {
      this._events[eventName] = listener;
      this._eventsCount++;
    } else if (typeof this._events[eventName] === 'function') {
      this._events[eventName] = prepend ? [listener, this._events[eventName]] : [this._events[eventName], listener];
    } else {
      prepend ? this._events[eventName].unshift(listener) : this._events[eventName].push(listener);
    }

    if (this.getMaxListeners() > 0 && this._events[eventName].length > this.getMaxListeners()) {
      console.warn(`Possible EventEmitter memory leak detected. ${this._events[eventName].length} listeners added.`);
    }

    return this;
  }

  removeListener(eventName, listener) {
    const listeners = this._events[eventName];
    if (!listeners) return this;

    if (listeners === listener || listeners.listener === listener) {
      delete this._events[eventName];
      this._eventsCount--;
    } else if (Array.isArray(listeners)) {
      const index = listeners.findIndex((l) => l === listener || l.listener === listener);
      if (index !== -1) listeners.splice(index, 1);
      if (listeners.length === 1) this._events[eventName] = listeners[0];
    }

    return this;
  }

  removeAllListeners(eventName) {
    if (!eventName) {
      this._events = Object.create(null);
      this._eventsCount = 0;
    } else {
      delete this._events[eventName];
    }
    return this;
  }

  listeners(eventName) {
    const listeners = this._events[eventName];
    return typeof listeners === 'function' ? [listeners] : (listeners || []).slice();
  }

  listenerCount(eventName) {
    const listeners = this._events[eventName];
    return typeof listeners === 'function' ? 1 : listeners ? listeners.length : 0;
  }

  eventNames() {
    return Object.keys(this._events);
  }
}

export default EventEmitter;
