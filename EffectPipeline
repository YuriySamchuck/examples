class EffectPipeline {
  constructor() {
    this.effects = [new FadeEffect()];
  }

  process(scene) {
    for (const layer of scene) {
      this.effects.forEach((effect, i) => {
        effect.apply(layer);
      });
    }
  }
}
