import * as THREE from 'three';

class Texture {
  constructor(width, height, renderer, camera, initShaderMaterial, updateShaderMaterial, type, u = null) {
    this.renderer = renderer;
    this.camera = camera;
    this.initShaderMaterial = initShaderMaterial;
    this.updateShaderMaterial = updateShaderMaterial;
    this.currentTextureIndex = 0;
    this.renderTargets = [
      new THREE.WebGLRenderTarget(width, height, {
        magFilter: THREE.NearestFilter,
        minFilter: THREE.NearestFilter,
        // wrapS: THREE.RepeatWrapping,
        wrapS: THREE.ClampToEdgeWrapping,
        // wrapT: THREE.RepeatWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
        format: THREE.RGBAFormat,
        type: type,
        depthBuffer: false,
        stencilBuffer: false,
      }),
    ];
    this.renderTargets[1] = this.renderTargets[0].clone();
    const geometry = u !== null ? u : new THREE.PlaneGeometry(100, 100);
    this.mesh = new THREE.Mesh(geometry, this.initShaderMaterial);
    this.mesh.material.needsUpdate = true;
    this.scene = new THREE.Scene();
    this.scene.add(this.mesh);
    this.reset();
  }

  reset() {
    this.mesh.material = this.initShaderMaterial;
    this.renderer.render(this.scene, this.camera, this.renderTargets[0]);
    this.renderer.render(this.scene, this.camera, this.renderTargets[1]);
    this.mesh.material = this.updateShaderMaterial;
    this.mesh.material.needsUpdate = true;
  }

  setDefine(key, value) {
    this.updateShaderMaterial.defines[key] = value;
  }

  initUniforms(uniforms) {
    for (const key in uniforms) {
      if (Object.prototype.hasOwnProperty.call(uniforms, key)) {
        this.updateShaderMaterial.uniforms[key] = uniforms[key];
      }
    }
  }

  updateUniform(key, value) {
    this.updateShaderMaterial.uniforms[key].value = value;
  }

  update() {
    this.updateShaderMaterial.uniforms.texture.value = this.getTexture();
    this.swapTexture();
    this.render();
  }

  render() {
    this.renderer.render(this.scene, this.camera, this.renderTargets[this.currentTextureIndex]);
  }

  setMeshMaterial(material) {
    this.mesh.material = material;
    this.mesh.material.needsUpdate = true;
  }

  swapTexture() {
    this.currentTextureIndex = (this.currentTextureIndex + 1) % 2;
  }

  getTexture() {
    // console.log('Texture getTexture ', this.getRenderTarget().texture.uuid);
    return this.getRenderTarget().texture;
  }

  getRenderTarget() {
    return this.renderTargets[this.currentTextureIndex];
  }

  resize(width, height) {
    this.renderTargets[0].setSize(width, height);
    this.renderTargets[1].setSize(width, height);
  }
}

export default Texture;
