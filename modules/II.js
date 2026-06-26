export default class II {
  constructor() {
    if (!(this instanceof II)) {
      throw new TypeError('Cannot call a class as a function');
    }
  }

  static getUserAgent() {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('iPhone')) return 'IPHONE';
    if (userAgent.includes('Android')) return 'ANDROID';
    if (userAgent.includes('iPad')) return 'IPAD';
    return 'PC';
  }

  static isSP() {
    const userAgent = navigator.userAgent;
    return (userAgent.includes('iPhone') && !userAgent.includes('iPad')) || userAgent.includes('iPod') || (userAgent.includes('Android') && userAgent.includes('Mobile'));
  }

  static isTablet() {
    const userAgent = navigator.userAgent;
    return userAgent.includes('iPad') || (userAgent.includes('Android') && !userAgent.includes('Mobile'));
  }

  static isWindows() {
    return navigator.userAgent.toLowerCase().includes('windows');
  }

  static getBrowser() {
    const userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.includes('msie')) return 'ie';
    if (userAgent.includes('trident/7')) return 'ie11';
    if (userAgent.includes('edge')) return 'edge';
    if (userAgent.includes('chrome')) return 'chrome';
    if (userAgent.includes('safari')) return 'safari';
    if (userAgent.includes('opera')) return 'opera';
    if (userAgent.includes('firefox')) return 'firefox';
    return 'unknown';
  }

  static getQuery() {
    const query = window.location.search;
    if (!query) return false;

    const queryMatch = query.match(/\?(.*)/);
    if (!queryMatch) return false;

    return queryMatch[1].split('&').reduce((acc, param) => {
      const [key, value] = param.split('=');
      if (key) acc[key] = value;
      return acc;
    }, {});
  }

  static removeQuery() {
    if (window.history && window.history.pushState) {
      let url = location.href;
      if (url.includes('?')) {
        url = url.split('?')[0];
        window.history.pushState('', document.title, url);
      }
    }
  }
}
