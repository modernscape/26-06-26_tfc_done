import * as THREE from 'three';
import Texture from './Texture.js';

export default class FluidRenderer {
  constructor(devicePixelRatio, renderer, camera, config, eventEmitterUtil) {
    this.eventEmitterUtil = eventEmitterUtil;
    this.update = this.update.bind(this);
    this.resize = this.resize.bind(this);
    this.devicePixelRatio = devicePixelRatio;
    this.renderer = renderer;
    this.camera = camera;
    this.config = config;
  }

  async init(texturePath, width, height) {
    this.dataTexPixelRatio = 0.44;
    this.solverIteration = 4;
    this.attenuation = 0.9;
    this.alpha = 1;
    this.beta = 1;
    this.viscosity = 1;
    this.forceRadius = 200;
    this.forceCoefficient = 0.1;
    this.autoforceCoefficient = 0.045;

    if (this.config.isSP) {
      this.attenuation = 0.935;
      this.forceRadius = 140;
    }

    if (this.config.isLightWeight) {
      this.dataTexPixelRatio = 0.46;
      this.solverIteration = 2;
      this.attenuation = 0.9;
      this.forceRadius = 100;
    }

    const planeGeometry = new THREE.PlaneGeometry(2.08, 2.08);

    this.shaderMaterials = {
      // 379
      render: new THREE.RawShaderMaterial({
        vertexShader: document.getElementById('vertexShader_58').textContent,
        fragmentShader: document.getElementById('fragmentShader_379').textContent,
        depthTest: false,
        depthWrite: false,
        transparent: false,
        uniforms: {
          time: { type: '1f', value: 0 },
          texPixelRatio: { type: '1f', value: this.dataTexPixelRatio },
          dataTex: { type: 't', value: null },
          outputImgTex: { type: 't', value: null },
          resolution: { type: '2f', value: null },
          devicePixelRatio: { type: '1f', value: this.devicePixelRatio },
          brightness: { type: '1f', value: 1 },
          s1: { type: '1f', value: 0 },
          s2: { type: '1f', value: 0 },
        },
      }),
      // 380
      updateDivergence: new THREE.RawShaderMaterial({
        vertexShader: document.getElementById('vertexShader_58').textContent,
        fragmentShader: document.getElementById('fragmentShader_380').textContent,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          texPixelRatio: { type: '1f', value: this.dataTexPixelRatio },
          resolution: { type: '2f', value: null },
          dataTex: { type: 't', value: null },
        },
      }),
      // 381
      updatePressure: new THREE.RawShaderMaterial({
        vertexShader: document.getElementById('vertexShader_58').textContent,
        fragmentShader: document.getElementById('fragmentShader_381').textContent,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          texPixelRatio: { type: '1f', value: this.dataTexPixelRatio },
          resolution: { type: '2f', value: null },
          dataTex: { type: 't', value: 0 },
          alpha: { type: '1f', value: this.alpha },
          beta: { type: '1f', value: this.beta },
        },
      }),
      // 382
      updateVelocity: new THREE.RawShaderMaterial({
        vertexShader: document.getElementById('vertexShader_58').textContent,
        fragmentShader: document.getElementById('fragmentShader_382').textContent,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          time: { type: '1f', value: 0 },
          texPixelRatio: { type: '1f', value: this.dataTexPixelRatio },
          viscosity: { type: '1f', value: this.viscosity },
          forceRadius: { type: '1f', value: this.forceRadius },
          forceCoefficient: { type: '1f', value: this.forceCoefficient },
          autoforceCoefficient: { type: '1f', value: this.autoforceCoefficient },
          resolution: { type: '2f', value: null },
          dataTex: { type: 't', value: null },
          pointerPos: { type: '2f', value: null },
          beforePointerPos: { type: '2f', value: null },
        },
      }),
      // 383
      advectData: new THREE.RawShaderMaterial({
        vertexShader: document.getElementById('vertexShader_58').textContent,
        fragmentShader: document.getElementById('fragmentShader_383').textContent,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          resolution: { type: '2f', value: null },
          texPixelRatio: { type: '1f', value: this.dataTexPixelRatio },
          dataTex: { type: 't', value: null },
          attenuation: { type: '1f', value: this.attenuation },
        },
      }),
      // 384
      initRenderImg: new THREE.RawShaderMaterial({
        vertexShader: document.getElementById('vertexShader_58').textContent,
        fragmentShader: document.getElementById('fragmentShader_384').textContent,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          time: { type: '1f', value: 0 },
          texPixelRatio: { type: '1f', value: this.devicePixelRatio },
          tex: { type: 't', value: null },
          texResolution: { type: '2f', value: new THREE.Vector2() },
          resolution: { type: '2f', value: new THREE.Vector2(width, height) },
        },
      }),
    };

    // 385
    const materialTemplate = new THREE.RawShaderMaterial({
      vertexShader: document.getElementById('vertexShader_58').textContent,
      fragmentShader: document.getElementById('fragmentShader_385').textContent,
      depthTest: false,
      depthWrite: false,
    });

    const textureType = /(iPad|iPhone|iPod)/g.test(navigator.userAgent) ? THREE.HalfFloatType : THREE.FloatType;

    this.dataTex = new Texture(
      Math.round(width * this.dataTexPixelRatio), //
      Math.round(height * this.dataTexPixelRatio),
      this.renderer,
      this.camera,
      materialTemplate, // initShaderMaterial 385
      materialTemplate.clone(), // updateShaderMaterial
      textureType,
      planeGeometry
    );

    this.mesh = new THREE.Mesh(planeGeometry, this.shaderMaterials.render); // 379

    return new Promise((resolve) => {
      new THREE.TextureLoader().load(texturePath, (texture) => {
        // texture.wrapS = THREE.RepeatWrapping;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        // texture.wrapT = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        this.setShaderUniform('initRenderImg', 'tex', texture);
        this.setShaderUniform('initRenderImg', 'texResolution', new THREE.Vector2(texture.image.width, texture.image.height));
        texture.needsUpdate = true;
        this.outputImgTex = new Texture(width, height, this.renderer, this.camera, this.shaderMaterials.initRenderImg, this.shaderMaterials.initRenderImg.clone(), textureType, planeGeometry);
        this.setShaderUniform('render', 'outputImgTex', this.outputImgTex.getTexture());
        this.config.loadedTextureArr.push({ path: texturePath, texture });
        resolve();
      });
    });
  }

  changeTexture(path) {
    // console.log('changeTexture');
    // console.log(path);

    let targetTexture = null;
    // console.log(this.config.loadedTextureArr);

    for (const textureObj of this.config.loadedTextureArr) {
      if (textureObj.path === path) {
        targetTexture = textureObj.texture;
        // console.log('targetTexture', targetTexture);

        break;
      }
    }

    if (targetTexture) {
      // targetTexture.wrapS = THREE.RepeatWrapping;
      targetTexture.wrapS = THREE.ClampToEdgeWrapping;
      // targetTexture.wrapT = THREE.RepeatWrapping;
      targetTexture.wrapT = THREE.ClampToEdgeWrapping;
      this.setShaderUniform('initRenderImg', 'tex', targetTexture);
      this.setShaderUniform('initRenderImg', 'texResolution', new THREE.Vector2(targetTexture.image.width, targetTexture.image.height));
      targetTexture.needsUpdate = true;

      // AppのchangeExe()を発動❗️
      this.eventEmitterUtil.ee.emit('fluid', 'texture-loaded-by-change');
    } else {
      new THREE.TextureLoader().load(path, (texture) => {
        // texture.wrapS = THREE.RepeatWrapping;
        texture.wrapS = THREE.ClampToEdgeWrapping;
        // texture.wrapT = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        this.setShaderUniform('initRenderImg', 'tex', texture);
        this.setShaderUniform('initRenderImg', 'texResolution', new THREE.Vector2(texture.image.width, texture.image.height));
        texture.needsUpdate = true;
        this.eventEmitterUtil.ee.emit('fluid', 'texture-loaded-by-change');
        this.config.loadedTextureArr.push({ path, texture });
      });
    }
    // console.log(this.shaderMaterials.initRenderImg.uniforms.tex);
  }

  updateData(shaderKey) {
    this.setShaderUniform(shaderKey, 'dataTex', this.dataTex.getTexture());
    this.dataTex.swapTexture();
    this.dataTex.setMeshMaterial(this.shaderMaterials[shaderKey]);
    this.renderer.render(this.dataTex.scene, this.dataTex.camera, this.dataTex.getRenderTarget());
  }

  setShaderUniform(shaderKey, uniformName, value) {
    const uniform = this.shaderMaterials[shaderKey]?.uniforms[uniformName];
    if (uniform) {
      uniform.value = value;
      this.shaderMaterials[shaderKey].needsUpdate = true;
    }
  }

  // フレーム毎
  update(time, pointerPos, beforePointerPos) {
    // console.log('FluidRenderer.update'); //

    // 380
    this.updateData('updateDivergence');

    // 381
    for (let i = 0; i < this.solverIteration; i++) {
      this.updateData('updatePressure');
    }

    // 382
    this.setShaderUniform('updateVelocity', 'time', time);
    this.setShaderUniform('updateVelocity', 'pointerPos', pointerPos);
    this.setShaderUniform('updateVelocity', 'beforePointerPos', beforePointerPos);
    this.updateData('updateVelocity');

    // 383
    this.updateData('advectData');

    // 379
    this.setShaderUniform('render', 'brightness', this.config.shaderBrightness.val);
    this.setShaderUniform('render', 's1', this.config.shaderHue.s1);
    this.setShaderUniform('render', 's2', this.config.shaderHue.s2);
    this.setShaderUniform('render', 'time', time);
    this.setShaderUniform('render', 'dataTex', this.dataTex.getTexture());
    this.setShaderUniform('render', 'outputImgTex', this.outputImgTex.getTexture());
  }

  reset() {}

  resize(width, height) {
    for (const key in this.shaderMaterials) {
      this.setShaderUniform(key, 'resolution', new THREE.Vector2(width, height));
    }

    const newWidth = Math.round(width * this.dataTexPixelRatio);
    const newHeight = Math.round(height * this.dataTexPixelRatio);
    this.dataTex.resize(newWidth, newHeight);
    this.dataTex.reset();

    if (this.outputImgTex) {
      this.outputImgTex.resize(width * this.devicePixelRatio, height * this.devicePixelRatio);
      this.outputImgTex.reset();
    }
  }
}
