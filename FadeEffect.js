export class FadeEffect {
  apply(layer) {
    const fadeIn = layer.clip.fadeIn;
    const fadeOut = layer.clip.fadeOut;

    if (fadeIn > 0) {
      layer.opacity *= Math.min(1, layer.localTime / fadeIn);
    }

    const remain = layer.clip.duration - layer.localTime;

    if (fadeOut > 0) {
      layer.opacity *= Math.min(1, remain / fadeOut);
    }
  }
}
