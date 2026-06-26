import * as THREE from 'three';

export default class Transition {
  constructor(renderer, sceneA, sceneB, config_) {
    this.renderer = renderer;
    this.transitionParams = { transition: 0 };
    this.type = 2;
    this.scene = new THREE.Scene();
    this.cameraOrtho = new THREE.OrthographicCamera((window.innerWidth * config_.rootRatio) / -2, (window.innerWidth * config_.rootRatio) / 2, (window.innerHeight * config_.rootRatio) / 2, (window.innerHeight * config_.rootRatio) / -2, -10, 10);
    const textureLoader = new THREE.TextureLoader();
    const a = config_.isSPView ? 'sp' : 'pc';
    this.texture1 = textureLoader.load(`/assets/img/color/transition1_${a}.png`);
    this.texture2 = textureLoader.load(`/assets/img/color/transition2_${a}.png`);

    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);

    this.quadmaterial = new THREE.ShaderMaterial({
      uniforms: {
        tDiffuse1: { value: null },
        tDiffuse2: { value: null },
        mixRatio: { value: 0.01 },
        threshold: { value: 0.9 },
        useTexture: { value: 1 },
        tMixTexture: { value: this.texture1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = vec2( uv.x, uv.y );
          gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
      `,
      fragmentShader: `
        uniform float mixRatio;
        uniform sampler2D tDiffuse1;
        uniform sampler2D tDiffuse2;
        uniform sampler2D tMixTexture;
        uniform int useTexture;
        uniform float threshold;
        varying vec2 vUv;
        void main() {
          vec4 texel1 = texture2D( tDiffuse1, vUv );
          vec4 texel2 = texture2D( tDiffuse2, vUv );
          if (useTexture == 1) {
            vec4 transitionTexel = texture2D( tMixTexture, vUv );
            float r = mixRatio * (1.0 + threshold * 2.0) - threshold;
            float mixf = clamp((transitionTexel.r - r) * (1.0 / threshold), 0.0, 1.0);
            gl_FragColor = mix( texel1, texel2, mixf );
          } else {
            gl_FragColor = mix( texel2, texel1, mixRatio );
          }
        }
      `,
    });

    const planeGeometry = new THREE.PlaneGeometry(window.innerWidth * config_.rootRatio, window.innerHeight * config_.rootRatio);
    this.quad = new THREE.Mesh(planeGeometry, this.quadmaterial);
    this.scene.add(this.quad);

    this.sceneA = sceneA;
    this.sceneB = sceneB;
    this.quadmaterial.uniforms.tDiffuse1.value = this.sceneA.frameBufferObject.texture;
    this.quadmaterial.uniforms.tDiffuse2.value = this.sceneB.frameBufferObject.texture;

    this.render = () => {
      this.quadmaterial.uniforms.mixRatio.value = this.transitionParams.transition;

      // console.log(this.transitionParams.transition);

      if (this.transitionParams.transition === 0) {
        this.sceneB.update(false); // FLUID.update()
      } else if (this.transitionParams.transition === 1) {
        this.sceneA.update(false);
        // console.log('this.sceneA.update(false)');
      } else {
        //0〜1の間の時❗️
        this.sceneB.update(true);
        this.sceneA.update(true);
        this.renderer.render(this.scene, this.cameraOrtho, null, true);
      }
    };
  }

  setTexture(texture) {
    this.quadmaterial.uniforms.tMixTexture.value = texture;
  }

  change(duration) {
    this.type = this.type === 1 ? 2 : 1;
    gsap.killTweensOf(this.transitionParams);

    if (this.type === 1) {
      this.setTexture(this.texture1);
      gsap.fromTo(this.transitionParams, { transition: 0 }, { duration, transition: 1, ease: 'power3.out' });
    } else if (this.type === 2) {
      this.setTexture(this.texture2);
      gsap.fromTo(this.transitionParams, { transition: 1 }, { duration: 0.9 * duration, transition: 0, ease: 'expo.out' });
    }
  }

  resize() {
    // Resizing logic here (currently empty)
  }
}
