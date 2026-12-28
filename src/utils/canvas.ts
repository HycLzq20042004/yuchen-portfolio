let options: CanvasRenderingContext2DSettings | undefined;

function detectCanvasOptions(): CanvasRenderingContext2DSettings {
  // Some Safari hosts return a context even when the default surface is unusable.
  // Probe a disposable pixel once, before choosing a backing store for the real canvases.
  const probe = document.createElement('canvas');
  probe.width = probe.height = 16;
  try {
    const ctx = probe.getContext('2d');
    ctx?.fillRect(0, 0, 1, 1);
    if (ctx?.getImageData(0, 0, 1, 1).data[3] === 255) return {};
  } catch {
    // WebKit can throw InvalidStateError on the first pixel read.
  }
  return { willReadFrequently: true };
}

export function context2D(canvas: HTMLCanvasElement | null) {
  return canvas?.getContext('2d', options ??= detectCanvasOptions());
}
