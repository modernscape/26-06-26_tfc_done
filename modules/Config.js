import II from "./II.js"
import Utility from "./Utility.js"

export default class Config {
  constructor() {
    this.isDebug = false
    this.isPCView = undefined
    this.isSPView = undefined
    this.isSP = II.isSP()
    this.isTablet = II.isTablet()
    this.isAndroid = II.getUserAgent() === "ANDROID"
    this.isFF = II.getBrowser() === "firefox"
    this.isIE11 = II.getBrowser() === "ie11"
    this.isEdge = II.getBrowser() === "edge"
    this.isWindows = II.isWindows()
    this.isTouch = false
    this.isLocal = false
    this.IS_SITE_TOP = true
    this.IS_SITE_EN_TOP = false
    this.IS_MENU_SP_OPEN = false
    this.IS_LOAD_COMPLETE = false
    this.IS_TOP_SCROLL_DOWN = false
    this.transY = 0
    this.ns = {current: "top", prev: ""}
    this.colorID = {next: 0, prev: 0}
    this.colorName = [
      "SHINSHA",
      "WILD",
      "ACROBATIC",
      "BRILLIANT",
      "EPOCH",
      "EVOLUTION",
      "FRESH",
      "CASUAL",
      "BREEZY",
      "EARTH",
      "PROGRESSIVE",
    ]
    this.loadedTextureArr = []
    this.pointerX = null
    this.pointerY = null
    this.isLightWeight = false
    this.rootRatio = 1
    this.colors = {
      c0: "#00aecc",
      c1: "#786749",
      c2: "#008955",
      c3: "#f4aa29",
      c4: "#9ab6c6",
      c5: "#d8e9d6",
      c6: "#9ad6df",
      c7: "#0089be",
      c8: "#bee1f6",
      c9: "#d8e9d6",
      c10: "#d1c9df",
    }
    this.shaderBrightness = {val: 1}
    this.shaderHue = {s1: 0, s2: 0}
    this.IS_SHOW_LOADING = true

    this.init()
  }

  init() {
    const hostname = window.location.hostname
    if (hostname.includes("tfc.co.jp")) {
      Object(i.a)(false)
    }
    if (hostname.includes("localhost") || hostname.includes("192.168")) {
      this.isLocal = true
    }
    if (this.isSP || this.isTablet) {
      this.isTouch = true
    }
    // this.setViewFlag();
    this.checkVisited()
  }

  setViewFlag() {
    this.isPCView = a.a.size.ww >= 900
    this.isSPView = !this.isPCView
  }

  updateNS(current) {
    this.ns.current = current
    this.IS_SITE_TOP = current === "top"
    this.IS_SITE_EN_TOP = current === "en-top"
  }

  updatePrevNS(prev) {
    this.ns.prev = prev
  }

  setColorID(next) {
    this.colorID.prev = this.colorID.next
    this.colorID.next = next
  }

  setRandomColorID() {
    let randomColorID
    do {
      // randomColorID = r.a.r(0, 11) >> 0;
      randomColorID = Utility.r(0, 11) >> 0
    } while (randomColorID === this.colorID.next)

    this.colorID.prev = this.colorID.next
    this.colorID.next = randomColorID
  }

  getImgPath() {
    const viewType = this.isSPView ? "sp" : "pc"
    return `./assets/img/color/color${this.colorID.next}_grad_${viewType}.jpg`
  }

  setRootRatio() {
    if (this.isSPView) {
      this.rootRatio = 1
      this.isLightWeight = false
    } else {
      this.rootRatio = 0.5
      this.isLightWeight = true
    }
  }

  checkVisited() {
    const visit = sessionStorage.getItem("visit")
    this.IS_SHOW_LOADING = visit !== "true"
    sessionStorage.setItem("visit", "true")
  }
}
