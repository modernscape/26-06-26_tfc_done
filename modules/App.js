import Utility from './Utility.js';
import * as THREE from 'three';
import FLUID from './FLUID.js';
import Transition from './Transition.js';
import ViewEventHandler from './ViewEventHandler.js';

export default class App {
  constructor(config_, eventEmitterUtil_, rendererUtil_) {
    this.config = config_;
    this.rendererUtil = rendererUtil_;
    this.eventEmitterUtil = eventEmitterUtil_;
    config_.setRootRatio();

    this.isDark = false;
    this.timerInt = -1;
    this.body = document.body;
    Utility.addClass(this.body, '-loading');
    this.container = Utility.el('container');
    this.effect = Utility.el('bg-effect');
    this.effect_s = this.effect.style;
    this.canvas = document.createElement('canvas');
    this.canvas_s = this.canvas.style;

    this.loading = Utility.el('loading');
    this.loading__bg = Utility.el('loading__bg');

    if (config_.IS_SHOW_LOADING) {
      this.loading__bg.appendChild(this.canvas);
    } else {
      this.effect.appendChild(this.canvas);
    }

    this.renderX = this.renderY = 0;
    this.calcPer = 0;

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: false, antialias: false, precision: 'lowp' });
    this.devicePixelRatio = 1;
    this.renderer.setPixelRatio(this.devicePixelRatio);

    this.fluidA = new FLUID(this.renderer, config_, eventEmitterUtil_);
    this.fluidB = new FLUID(this.renderer, config_, eventEmitterUtil_);
    this.transition = new Transition(this.renderer, this.fluidA, this.fluidB, config_);

    // console.log(this.fluidA.dataTex.scene);
    // console.log(this.fluidB.dataTex.scene);

    this.backItem = this.fluidA;
    this.frontItem = this.fluidB;
    this.backItem.isKill = true;
    this.loadCount1st = 0;

    eventEmitterUtil_.ee.on('fluid', (e) => {
      switch (e) {
        case 'texture-loaded-1st': // FLUID = ye
          this.loadedCheck1st();
          break;
        // ColorChanger.listClicked()で発動❗️
        // ColorChanger.startAutoPlayTimer()で発動❗️
        case 'change-color': // ColorChanger = z
          this.changeTrigg();
          break;
        // FluidRenderer.changeTexture()で発動❗️
        case 'texture-loaded-by-change': // FluidRenderer = pe
          this.changeExe();
          break;
      }
    });

    eventEmitterUtil_.ee.on('top-scroll-upper', () => this.resetDarkFilter());
    eventEmitterUtil_.ee.on('top-scroll-down', () => {
      if (config_.IS_SITE_TOP) this.darkFilter();
    });

    this.preload();
  }

  loadedCheck1st() {
    this.loadCount1st++;

    // ここ2になる
    if (this.loadCount1st >= 2) {
      Utility.delayedCall(() => {
        this.fluidA.resize();
        this.fluidB.resize();
        this.setMouseMove();
        this.startTrig();
        if (this.config.IS_SHOW_LOADING) {
          this.loading1();
        } else {
          this.skipLoading();
        }
      }, 0.1);
    }
  }

  loading1() {
    let t = 0;
    Utility.addClass(this.loading, '-ready1');
    t += 0.15;
    Utility.delayedCall(() => {
      Utility.addClass(this.loading, '-ready2');
    }, t);
    t += 3.5;
    Utility.delayedCall(() => {
      Utility.addClass(this.loading, '-hide1');
      this.effect.appendChild(this.canvas);
    }, t);
    Utility.delayedCall(() => {
      Utility.dispose(this.loading);
    }, t + 1.3);
    t += 0.9;
    Utility.delayedCall(() => {
      this.loadingFinished();
    }, t);
  }

  loadingFinished() {
    Utility.addClass(this.container, '-show');
    Utility.removeClass(this.body, '-loading');
    this.startHue();
    this.eventEmitterUtil.ee.emit('contents-start');
  }

  skipLoading() {
    let t = 0;
    t += 0.01;
    Utility.delayedCall(() => {
      Utility.addClass(this.loading, '-skip');
    }, t);
    t += 0.3;
    Utility.delayedCall(() => {
      Utility.dispose(this.loading);
      this.skipFinished();
    }, t);
  }

  skipFinished() {
    Utility.addClass(this.container, '-show2');
    Utility.removeClass(this.body, '-loading');
    this.startHue();
    this.eventEmitterUtil.ee.emit('contents-start');
  }

  startTrig() {
    // console.log('startTrig');

    this.render = this.render.bind(this);
    this.render_android = this.render_android.bind(this);
    this.startRender();

    this.eventEmitterUtil.ee.on('page', (t) => {
      t.isHidden ? this.stopRender() : this.startRender();
    });

    this.eventEmitterUtil.ee.on('mouse', (t) => {
      if (t === 'mouseleave') this.stopRender();
      else if (t === 'mouseenter') this.startRender();
    });
  }

  startRender() {
    this.stopRender();
    if (this.config.isAndroid) {
      this.rendererUtil.add(this.render_android);
    } else {
      this.rendererUtil.add(this.render);
    }
  }

  stopRender() {
    if (this.config.isAndroid) {
      this.rendererUtil.remove(this.render_android);
    } else {
      this.rendererUtil.remove(this.render);
    }
  }

  render() {
    this.transition.render();
  }

  render_android() {
    this.transition.render();
    this.calcPer -= 0.05;
    this.calcPer = Math.min(Math.max(this.calcPer, 0.08), 1);
    this.config.pointerX += (this.renderX - this.config.pointerX) * this.calcPer;
    this.config.pointerY += (this.renderY - this.config.pointerY) * this.calcPer;
  }

  startHue() {
    gsap.to(this.config.shaderHue, { delay: 2, duration: 1, s1: 0.12, s2: 0.14, ease: 'sine.inOut' });
  }

  brightFilter() {
    if (!this.isDark) {
      let e = this.config.isSPView ? 0.6 : 0.6;
      let t = 1.2;

      switch (this.config.colorID.next) {
        case 0:
          t = 1.05;
          break;
        case 8:
        case 9:
        case 10:
          t = 1.1;
          break;
        case 1:
        case 4:
        case 5:
          t = 1.4;
          break;
      }

      gsap.killTweensOf(this.config.shaderBrightness);
      gsap.to(this.config.shaderBrightness, { delay: 0, duration: e, val: t, ease: 'sine.inOut' });
      gsap.to(this.config.shaderBrightness, { delay: e, duration: 1.8, val: 1, ease: 'sine.inOut' });
    }
  }

  darkFilter() {
    this.isDark = true;
    gsap.killTweensOf(this.config.shaderBrightness);
    gsap.to(this.config.shaderBrightness, { duration: 1, val: 0.8, ease: 'power1.inOut' });
  }

  resetDarkFilter() {
    this.isDark = false;
    gsap.killTweensOf(this.config.shaderBrightness);
    gsap.to(this.config.shaderBrightness, { duration: 1, val: 1, ease: 'power1.inOut' });
  }

  preload() {
    if (this.config.isSP) {
      for (let e = 0; e <= 10; e++) {
        new Image().src = `/assets/img/color/color${e}_grad_sp.jpg`;
      }
    } else {
      for (let t = 0; t <= 10; t++) {
        new Image().src = `/assets/img/color/color${t}_grad_pc.jpg`;
      }
    }
  }

  changeTrigg() {
    if (this.frontItem === this.fluidA) {
      this.backItem = this.fluidA;
      this.frontItem = this.fluidB;
    } else {
      this.backItem = this.fluidB;
      this.frontItem = this.fluidA;
    }

    this.frontItem.isKill = false;
    this.frontItem.changeTrigg(); // --> FLUID.changeTrigg()❗️
  }

  changeExe() {
    let e = this.config.isSPView ? 2.5 : 3.5;
    this.frontItem.resize(true);
    this.transition.change(e); // transition変動❗️

    Utility.killDelayedCall(this.timerInt);
    this.timerInt = Utility.delayedCall(() => {
      this.backItem.isKill = true;
    }, e);

    this.brightFilter();
  }

  setMouseMove() {
    this.mouseMove = this.mouseMove.bind(this);
    this.touchMove = this.touchMove.bind(this);
    this.touchMove_android = this.touchMove_android.bind(this);
    this.touchStart_android = this.touchStart_android.bind(this);
    // 仮でU_
    // const options = c.a.isSupportPassive ? { passive: true } : false;

    const options = ViewEventHandler.isSupportPassive ? { passive: true } : false;
    document.addEventListener('mousemove', this.mouseMove, options);

    if (this.config.isAndroid) {
      document.addEventListener('touchstart', this.touchStart_android, options);
      document.addEventListener('touchmove', this.touchMove_android, options);
    } else {
      document.addEventListener('touchmove', this.touchMove, options);
    }
  }

  mouseMove(e) {
    // console.log('mouseMove');

    this.config.pointerX = e.clientX * this.config.rootRatio;
    this.config.pointerY = e.clientY * this.config.rootRatio;

    // console.log(this.config.pointerX);

    // Transition.render()
    //FLUID.update()によって更新される❗️
  }

  touchMove(e) {
    const t = e.touches[0];
    this.config.pointerX = t.clientX * this.config.rootRatio;
    this.config.pointerY = t.clientY * this.config.rootRatio;
  }

  touchMove_android(e) {
    const t = e.touches[0];
    this.renderX = t.clientX * this.config.rootRatio;
    this.renderY = t.clientY * this.config.rootRatio;
    this.calcPer += 0.08;
  }

  touchStart_android(e) {
    const t = e.touches[0];
    this.config.pointerX = t.clientX;
    this.config.pointerY = t.clientY;
    this.renderX = t.clientX;
    this.renderY = t.clientY;
  }
}

// export default EEE;

export const be = (e, t) => {
  t.forEach((r) => {
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if ('value' in r) {
      r.writable = true;
    }
    Object.defineProperty(e, r.key, r);
  });
};
// ここまで整形17
