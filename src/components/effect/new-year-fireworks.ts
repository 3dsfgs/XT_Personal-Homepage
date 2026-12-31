// Absolute instants keep the holiday window on Beijing time for every visitor.
const starts = Date.parse("2026-12-31T00:00:00+08:00");
const ends = Date.parse("2027-01-04T00:00:00+08:00");
const liftTime = 0.84;
const secondDelay = 0.68;
const maxLife = 3.85;
const duration = liftTime + secondDelay + maxLife + 0.1;
const tau = Math.PI * 2;

function sparkSet(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const angle = ((i + Math.random() * 0.8) * tau) / count;
    const reach = (0.48 + Math.sqrt(Math.random()) * 0.54) * (i % 5 ? 1 : 0.5);
    return {
      x: Math.cos(angle) * reach,
      y: Math.sin(angle) * reach * 0.92,
      lag: Math.random() * 0.09,
      life: maxLife - Math.random() * 1.45,
      tail: 0.42 + Math.random() * 0.46,
      weight: 0.95 + Math.random() * 0.85,
      glint: i % 9 === 0,
    };
  });
}

// Share a small soft light across the trail tips. This avoids applying a
// full-canvas shadow filter to every spark on a high-DPI phone.
function makeLight() {
  const image = document.createElement("canvas");
  image.width = image.height = 48;
  const ctx = image.getContext("2d");
  if (!ctx) return image;
  const gradient = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  gradient.addColorStop(0, "#fff5cd");
  gradient.addColorStop(0.18, "#ffce82a0");
  gradient.addColorStop(0.5, "#ffac4f30");
  gradient.addColorStop(1, "#ff9a4200");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 48, 48);
  return image;
}

function drawBurst(
  ctx: CanvasRenderingContext2D,
  light: HTMLCanvasElement,
  sparks: ReturnType<typeof sparkSet>,
  time: number,
  x: number,
  y: number,
  radius: number,
  right: boolean,
) {
  if (time < -liftTime || time >= maxLife + 0.1) return;
  ctx.save();
  ctx.translate(x, y);
  const color = right ? "#ffae86" : "#ffba55";
  const white = right ? "#ffe3c9" : "#ffe4a3";
  const size = Math.min(1, 0.55 + radius / 330);
  ctx.fillStyle = white;

  // Keep the rising tail visible until the first ring opens.
  if (time < 0.3) {
    for (let i = 0; i < 32; i++) {
      const k = -time / liftTime + i / 86;
      if (k < 0 || k > 1) continue;
      const px = (right ? -1 : 1) * radius * (0.22 + k * 0.13) * k;
      const py = radius * 1.38 * k ** 1.4;
      ctx.globalAlpha = Math.min(1, (1 - k) * 6) * (1 - i / 32) ** 2;
      if (!i) ctx.drawImage(light, px - 12, py - 12, 24, 24);
      ctx.beginPath();
      ctx.arc(px, py, (i ? 1.25 : 2.5) * size, 0, tau);
      ctx.fill();
    }
  }

  if (time >= 0) {
    const bloom = radius * (0.18 + Math.min(time, 1) * 0.7);
    ctx.globalAlpha = 0.48 * Math.max(0, 1 - time / 1.05);
    ctx.drawImage(light, -bloom, -bloom, 2 * bloom, 2 * bloom);

    // A fast opening, followed by a slower, curved fall.
    const gravity = (t: number) => radius * (0.078 * t * t + 0.032 * t);
    const reach = (t: number) => radius * (1 - Math.exp(-2.12 * t));
    for (let i = 0; i < sparks.length; i++) {
      const spark = sparks[i];
      const age = time - spark.lag;
      if (age < 0 || age >= spark.life) continue;
      const fade = 1 - (age / spark.life) ** 2;
      const glow = fade * (0.83 + 0.17 * Math.cos(9 * age + i));
      const px = spark.x * reach(age);
      const py = spark.y * reach(age) + gravity(age);
      const weight = spark.weight * size;
      ctx.strokeStyle = i % 3 ? color : white;
      let lastX = px;
      let lastY = py;
      for (let j = 1; j <= 10; j++) {
        const t = Math.max(0, age - (spark.tail * j) / 10);
        const nextX = spark.x * reach(t);
        const nextY = spark.y * reach(t) + gravity(t);
        ctx.globalAlpha = glow * (1 - j / 11);
        ctx.lineWidth = weight * (1 - j / 17);
        if (i % 4 || j % 3 === 0) {
          ctx.beginPath();
          ctx.moveTo(lastX, lastY);
          ctx.lineTo(nextX, nextY);
          ctx.stroke();
        }
        lastX = nextX;
        lastY = nextY;
        if (t === 0) break;
      }
      ctx.globalAlpha = glow;
      const halo = weight * (spark.glint ? 7.5 : 4.5);
      ctx.drawImage(light, px - halo, py - halo, 2 * halo, 2 * halo);
      ctx.beginPath();
      ctx.arc(px, py, weight, 0, tau);
      ctx.fill();
      if (spark.glint) {
        const span = 5.3 * size * fade;
        ctx.lineWidth = 1.2 * size;
        ctx.beginPath();
        ctx.moveTo(px - span, py);
        ctx.lineTo(px + span, py);
        ctx.moveTo(px, py - span * 1.35);
        ctx.lineTo(px, py + span * 1.35);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export function scheduleFireworks() {
  const now = Date.now();
  if (now >= ends || starts - now > 86400000) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let canvas: HTMLCanvasElement | undefined;

  function clear() {
    window.cancelAnimationFrame(frame);
    canvas?.remove();
    document.removeEventListener("visibilitychange", start);
    reduced.removeEventListener("change", clear);
  }

  function start() {
    if (document.hidden) {
      document.addEventListener("visibilitychange", start, { once: true });
      return;
    }
    if (Date.now() >= ends || reduced.matches) return;

    const layer = document.createElement("canvas");
    const ctx = layer.getContext("2d");
    if (!ctx) return;
    canvas = layer;
    layer.setAttribute("aria-hidden", "true");
    layer.className = "pointer-events-none fixed inset-x-0 top-0 z-0";
    layer.style.width = "100%";
    document.body.appendChild(layer);
    reduced.addEventListener("change", clear);

    const light = makeLight();
    const smallScreen = window.innerWidth < 700;
    const left = sparkSet(smallScreen ? 48 : 96);
    const right = sparkSet(smallScreen ? 44 : 84);
    let elapsed = 0;
    let previous = 0;
    function paint(stamp: number) {
      // Don't lose the show if a background tab or a slow first frame stalls.
      if (previous) elapsed += Math.min(stamp - previous, 80) / 1000;
      previous = stamp;
      if (elapsed >= duration || Date.now() >= ends || !ctx) {
        clear();
        return;
      }
      const width = window.innerWidth;
      const height = Math.ceil(window.innerHeight * 0.54);
      const compact = width < 700;
      const scale = Math.min(window.devicePixelRatio || 1, compact ? 2 : 1.5);
      const pixelWidth = Math.round(width * scale);
      const pixelHeight = Math.round(height * scale);
      if (!layer.style.height || layer.width !== pixelWidth || layer.height !== pixelHeight) {
        layer.style.height = height + "px";
        layer.width = pixelWidth;
        layer.height = pixelHeight;
        ctx.scale(scale, scale);
        ctx.lineCap = "round";
        ctx.globalCompositeOperation = "lighter";
      }
      ctx.clearRect(0, 0, width, height);
      // On narrow screens centre each burst between the avatar and screen edge.
      const inset = compact
        ? Math.min(width * 0.145, Math.max(30, (width - 160) / 4))
        : width * 0.21;
      const radius = Math.max(1, Math.min(inset - 5, width * 0.137, height * 0.37, 198));
      const leftY = compact ? Math.max(height * 0.235, radius + 6) : height * 0.41;
      const rightY = compact ? Math.max(height * 0.175, radius * 0.9 + 6) : height * 0.34;
      drawBurst(ctx, light, left, elapsed - liftTime, inset, leftY, radius, false);
      drawBurst(ctx, light, right, elapsed - liftTime - secondDelay,
        compact ? width - inset : width * 0.78, rightY, radius * 0.9, true);
      frame = window.requestAnimationFrame(paint);
    }
    frame = window.requestAnimationFrame(paint);
  }

  const timer = window.setTimeout(start, Math.max(0, starts - now));
  return () => {
    window.clearTimeout(timer);
    clear();
  };
}
