// Loader class to manage image loading and progress tracking
export default class Loader {
  static loadPercentages = { img: 0, total: 0 };
  static ratios = { img: 1 };

  load(config, eventEmitterUtil) {
    config.IS_LOAD_COMPLETE = false;

    // Attach event listener for loading progress
    eventEmitterUtil.ee.on('loading', (type, percentage) => {
      Loader.loadPercentages[type] = percentage;
      Loader.loadPercentages.total = Loader.loadPercentages.img * Loader.ratios.img;

      eventEmitterUtil.ee.emit('load_progress', Loader.loadPercentages.total);

      if (Loader.loadPercentages.total >= 1 && !config.IS_LOAD_COMPLETE) {
        config.IS_LOAD_COMPLETE = true;
        eventEmitterUtil.ee.emit('load_complete');
      }
    });

    this.startImageLoading();
    eventEmitterUtil.ee.emit('load_start');
  }

  startImageLoading() {
    const imgLoader = imagesLoaded(document.body, { background: true });

    const totalImages = imgLoader.images.length;
    let loadedImages = 0;

    imgLoader
      .on('always', () => {
        console.log(imgLoader);
        imgLoader.off('always').off('done').off('fail').off('progress');
      })
      .on('progress', () => {
        loadedImages++;
        eventEmitterUtil.ee.emit('loading', 'img', loadedImages / totalImages);
      });
  }
}
