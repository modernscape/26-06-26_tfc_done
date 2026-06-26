class RendererUtil {
  constructor() {
    this.callbacks = [];
    this.isRunning = false;
    this.animationFrameId = -1;

    // Polyfill for requestAnimationFrame and cancelAnimationFrame
    window.requestAnimationFrame = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.setTimeout;

    window.cancelAnimationFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame || window.webkitCancelAnimationFrame || window.msCancelAnimationFrame || window.clearTimeout;
  }

  add(callback) {
    if (!this.callbacks.includes(callback)) {
      this.callbacks.push(callback);
      this.start();
    }
  }

  remove(callback) {
    // console.log(callback);

    const index = this.callbacks.indexOf(callback);
    // console.log(index);

    if (index !== -1) {
      this.callbacks.splice(index, 1);
    }

    if (this.callbacks.length === 0) {
      this.stop();
    }
  }

  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.animate();
    }
  }

  stop() {
    // 追加
    if (this.isRunning == true) {
      this.isRunning = false;
      window.cancelAnimationFrame(this.animationFrameId);
    }
  }

  animate() {
    this.animationFrameId = window.requestAnimationFrame(() => this.animate());

    if (this.callbacks.length === 0) {
      this.stop();
    }

    for (const callback of this.callbacks) {
      callback();
    }
  }
}

export default RendererUtil;
