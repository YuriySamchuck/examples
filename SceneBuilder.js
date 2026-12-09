export class SceneBuilder {
  build(timeline, currentTime) {
    const scene = [];
    let order = timeline.tracks.length;

    for (const track of timeline.tracks) {
      for (const clip of track.clips) {
        if (!clip.isVisible(currentTime)) continue;

        const element = clip.element;

        const naturalW =
          element?.videoWidth || element?.naturalWidth || element?.width || 0;
        const naturalH =
          element?.videoHeight || element?.naturalHeight || element?.height || 0;

        const width = clip.width || naturalW || 0;
        const height = clip.height || naturalH || 0;

        const opacity =
          clip.properties?.opacity ?? clip.opacity ?? 1;

        scene.push({
          clip,
          track,
          order,
          localTime: currentTime - clip.start,

          x: clip.x ?? 0,
          y: clip.y ?? 0,
          width,
          height,
          rotation: clip.rotation ?? 0,
          scale: clip.scale ?? 1,
          opacity,
          effects: [],
          filters: clip.filters ?? [],
          transitions: clip.transitions ?? [],
        });
      }

      order--;
    }

    scene.sort((a, b) => a.order - b.order);

    return scene;
  }
}
