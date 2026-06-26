import * as THREE from 'three';
import ViewEventHandler from './ViewEventHandler.js';
import FluidRenderer from './FluidRenderer.js';
import EventEmitterUtil from './EventEmitterUtil.js';

export default class FLUID {
  constructor(renderer_, config, eventEmitterUtil_) {
    this.renderer = renderer_;
    this.isKill = false;
    this.isReady = false;
    this.width = this.height = 1;
    this.config = config;
    this.eventEmitterUtil = eventEmitterUtil_;
    this.setSize();

    const renderTarget = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBFormat,
      stencilBuffer: false,
    };

    this.frameBufferObject = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, renderTarget);
    this.update = this.update.bind(this);

    this.initWebGL().then(() => {
      this.startTime = Date.now();
      this.startRender();
    });
  }

  // WebGLの初期化を行う非同期メソッド。
  async initWebGL() {
    this.devicePixelRatio = 1;
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(0.5 * -this.width, 0.5 * this.width, 0.5 * this.height, 0.5 * -this.height, 0, 100);
    this.camera.position.z = 10;

    this.fluid = new FluidRenderer(this.devicePixelRatio, this.renderer, this.camera, this.config, this.eventEmitterUtil);

    this.isMousePosInited = false;
    this.beforePointerPos = new THREE.Vector2();

    await this.fluid.init(this.config.getImgPath(), this.width, this.height);
    this.scene.add(this.fluid.mesh); // 描画❓

    // console.log(this.fluid.scene);

    this.width = ViewEventHandler.size.ww * this.config.rootRatio;
    this.height = window.innerHeight * this.config.rootRatio;
    ViewEventHandler.add(this.listen.bind(this));
    // new EventEmitterUtil().ee.emit('fluid', 'texture-loaded-1st');
    this.eventEmitterUtil.ee.emit('fluid', 'texture-loaded-1st');
    // appのloadedCheck1st()を発動❗️
  }

  // イベント（例: RESIZE）に応じて処理を実行するハンドラー。
  listen(e) {
    switch (e) {
      case ViewEventHandler.RESIZE:
        this.resize();
        break;
    }
  }

  // テクスチャを変更するメソッド。
  changeTrigg() {
    // console.log('changeTrigg');
    // console.log(this.config.getImgPath());

    this.fluid.changeTexture(this.config.getImgPath()); //アニメ❗️ transition.change()
  }

  // ウィンドウサイズに基づいてシミュレーションのサイズを設定するメソッド。
  setSize() {
    const w = ViewEventHandler.size.ww * this.config.rootRatio;
    let h = window.innerHeight * this.config.rootRatio;

    if (this.config.isSP) {
      if ((h = screen.availHeight) > this.height) {
        this.height = h;
      }
      this.width = w;
    } else {
      this.width = w;
      this.height = h;
    }
  }

  // ウィンドウリサイズに対応するメソッド。カメラやフレームバッファのサイズを調整します。
  resize(e = false) {
    let f = true;
    const w = ViewEventHandler.size.ww * this.config.rootRatio;
    let h = window.innerHeight * this.config.rootRatio;

    if (this.config.isSP) {
      if ((h = screen.availHeight) > this.height) {
        this.height = h;
      } else {
        f = false;
      }
      this.width = w;
    } else {
      this.width = w;
      this.height = h;
    }

    if (!this.isReady) {
      f = true;
    }

    if (e) {
      f = true;
    }

    if (f) {
      this.renderer.setSize(this.width, this.height);
      this.camera.top = 0.5 * this.height;
      this.camera.bottom = 0.5 * -this.height;
      this.camera.left = 0.5 * -this.width;
      this.camera.right = 0.5 * this.width;
      this.camera.updateProjectionMatrix();
      this.fluid.resize(this.width, this.height);
      this.frameBufferObject.setSize(this.width, this.height);
    }

    this.isReady = true;
  }

  // レンダリングを開始するメソッド。
  startRender() {}

  // フレームごとの更新処理を行うメソッド。
  update(flag, _ = null, __ = null) {
    // console.log(this.config.pointerX, this.config.pointerY); // null null

    // console.log('FLUID update');

    if (this.isKill) return;

    const date = Date.now() - this.startTime;
    let pos = new THREE.Vector2();

    // console.log(this.config.pointerX); // null

    if (this.config.pointerX !== null) {
      if (this.isMousePosInited) {
        pos.set(this.config.pointerX, this.config.pointerY);
      } else {
        this.isMousePosInited = true;
        pos = this.beforePointerPos;
      }
    }

    // console.log(this.fluid);

    this.fluid.update(date, pos, this.beforePointerPos);
    this.beforePointerPos = pos;

    if (flag) {
      //Transition.sceneA.update(true)❗️
      this.renderer.render(this.scene, this.camera, this.frameBufferObject, true); //renderTargetに描画❗️
    } else {
      this.renderer.render(this.scene, this.camera); // App.renderer.tender()❗️
      // console.log(this.scene); // 379
    }
  }
}
