export default class Utility {
  constructor() {
    if (!(this instanceof Utility)) {
      throw new TypeError('Cannot call a class as a function');
    }
  }

  static r(min, max) {
    return Math.random() * (max - min) + min;
  }

  static remove(obj) {
    if (obj) {
      obj._btn?.reset();
      obj = null;
    }
  }

  static removeArr(arr) {
    if (arr) {
      arr.forEach((item) => {
        item._btn?.reset();
      });
      arr = null;
    }
  }

  static el(id) {
    return document.getElementById(id) || null;
  }

  static elClass(className) {
    return Array.from(document.getElementsByClassName(className)) || null;
  }

  static find(element, selector) {
    return element ? Array.from(element.querySelectorAll(selector)) : undefined;
  }

  static find1st(element, selector) {
    return element ? element.querySelector(selector) : undefined;
  }

  static append(parent, child) {
    if (parent && child) {
      parent.appendChild(child);
    }
  }

  static insertAfter(referenceNode, newNode) {
    referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
  }

  static empty(element) {
    if (element) {
      element.textContent = '';
    }
  }

  static getAttr(element, attr) {
    return element?.getAttribute(attr);
  }

  static setAttr(element, attr, value) {
    if (element) {
      element.setAttribute(attr, value);
    }
  }

  static hasAttr(element, attr) {
    return element?.hasAttribute(attr);
  }

  static prepend(parent, child) {
    if (parent && child) {
      parent.insertBefore(child, parent.firstChild);
    }
  }

  static dispose(element) {
    if (element) {
      while (element.firstChild) {
        element.removeChild(element.firstChild);
      }
      element.remove();
    }
  }

  static addClass(element, className) {
    element?.classList?.add(className);
  }

  static removeClass(element, className) {
    element?.classList?.remove(className);
  }

  static hasClass(element, className) {
    return element?.classList?.contains(className) || false;
  }

  static toggleClass(element, className) {
    element?.classList?.toggle(className);
  }

  static getPageSize() {
    const docEl = document.documentElement;
    const body = document.body;
    return {
      sx: docEl.scrollLeft || body.scrollLeft,
      sy: docEl.scrollTop || body.scrollTop,
      ww: docEl.clientWidth || body.clientWidth || body.scrollWidth,
      wh: docEl.clientHeight || body.clientHeight || body.scrollHeight,
      dw: docEl.scrollWidth || body.scrollWidth,
      dh: docEl.scrollHeight || body.scrollHeight,
    };
  }

  static getRelativePosition(element) {
    return { x: element.offsetLeft, y: element.offsetTop };
  }

  static getPosition(element) {
    const rect = element.getBoundingClientRect();
    const docEl = document.documentElement;
    const body = document.body;
    return {
      x: Math.floor(rect.left + (docEl.scrollLeft || body.scrollLeft)),
      y: Math.floor(rect.top + (docEl.scrollTop || body.scrollTop)),
    };
  }

  static getRect(element) {
    const position = IClass.getPosition(element);
    return { ...position, width: element.offsetWidth, height: element.offsetHeight };
  }

  static getW(element) {
    return element?.offsetWidth;
  }

  static getH(element) {
    return element?.offsetHeight;
  }

  static delayedCall(callback, delay) {
    return setTimeout(callback, delay * 1000);
  }

  static killDelayedCall(timeoutId) {
    clearTimeout(timeoutId);
  }

  static shuffle(array) {
    let shuffled = array.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}
