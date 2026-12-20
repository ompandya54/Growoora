/**
 * Canvas-drawn textures and custom materials for the ball run. Each is a
 * lazily created module singleton: the scene exists once per page, and
 * keeping them outside React lets useFrame update them without touching
 * React state.
 */

import * as THREE from "three";
import { PAINTS, PINK, PINK_DEEP, SCREEN, SCREEN_HIT } from "./path";

const FONT = '"Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, Consolas, monospace';

function canvasTexture(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return { canvas, ctx: canvas.getContext("2d"), texture };
}

/** Canvas text drawn before the web fonts load falls back; redraw once they're in. */
function whenFontsReady(fn) {
  if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(fn);
}

function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

/* ------------------------------------------------------------------ */
/* Website mock-up for the Design screen (full colour; the shader      */
/* shows it in black & white until the painted ball touches it).       */
/* ------------------------------------------------------------------ */

let uiTex = null;
export function getUiTexture() {
  if (uiTex) return uiTex;
  const { ctx, texture } = canvasTexture(1120, 680);
  drawUi(ctx);
  texture.needsUpdate = true;
  whenFontsReady(() => {
    drawUi(ctx);
    texture.needsUpdate = true;
  });
  uiTex = texture;
  return uiTex;
}

function drawUi(ctx) {
  const W = 1120;
  ctx.fillStyle = "#FFF8FB";
  ctx.fillRect(0, 0, W, 680);

  // Nav
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, 78);
  ctx.beginPath();
  ctx.arc(52, 39, 17, 0, Math.PI * 2);
  ctx.fillStyle = PAINTS[0];
  ctx.fill();
  ctx.fillStyle = "#1E1A22";
  ctx.font = `800 26px ${FONT}`;
  ctx.fillText("brightcafe", 80, 48);
  ctx.font = `600 18px ${FONT}`;
  ["Menu", "Order", "About"].forEach((t, i) => {
    ctx.fillStyle = "#6B6470";
    ctx.fillText(t, 560 + i * 110, 46);
  });
  roundRect(ctx, 920, 20, 160, 40, 20, PINK);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 17px ${FONT}`;
  ctx.fillText("Order now", 958, 46);

  // Hero copy
  ctx.fillStyle = "#1E1A22";
  ctx.font = `800 62px ${FONT}`;
  ctx.fillText("Fresh coffee,", 56, 190);
  ctx.fillText("delivered fast.", 56, 262);
  ctx.fillStyle = "#6B6470";
  ctx.font = `500 22px ${FONT}`;
  ctx.fillText("Order in two taps. Pay with UPI.", 58, 312);
  roundRect(ctx, 56, 344, 190, 58, 29, PINK_DEEP);
  roundRect(ctx, 262, 344, 170, 58, 29, "#FFFFFF");
  ctx.strokeStyle = "#E6D9DF";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 20px ${FONT}`;
  ctx.fillText("Get started", 92, 380);
  ctx.fillStyle = "#1E1A22";
  ctx.fillText("See menu", 300, 380);

  // Hero image card
  const g = ctx.createLinearGradient(620, 110, 1070, 420);
  g.addColorStop(0, PAINTS[1]);
  g.addColorStop(1, PAINTS[3]);
  roundRect(ctx, 610, 110, 460, 300, 28, g);
  ctx.beginPath();
  ctx.arc(980, 180, 42, 0, Math.PI * 2);
  ctx.fillStyle = PAINTS[2];
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(610, 410);
  ctx.lineTo(760, 250);
  ctx.lineTo(880, 360);
  ctx.lineTo(950, 300);
  ctx.lineTo(1070, 410);
  ctx.closePath();
  ctx.fillStyle = PAINTS[0];
  ctx.fill();

  // Feature cards
  const cards = [
    [PAINTS[0], "Fast delivery"],
    [PAINTS[1], "Live tracking"],
    [PAINTS[2], "UPI payments"],
  ];
  cards.forEach(([color, title], i) => {
    const x = 56 + i * 345;
    roundRect(ctx, x, 450, 320, 190, 24, "#FFFFFF");
    roundRect(ctx, x + 26, 476, 56, 56, 16, color);
    ctx.fillStyle = "#1E1A22";
    ctx.font = `800 24px ${FONT}`;
    ctx.fillText(title, x + 26, 576);
    roundRect(ctx, x + 26, 596, 230, 12, 6, "#EADFE4");
    roundRect(ctx, x + 26, 616, 170, 12, 6, "#EADFE4");
  });
}

/* Screen shader: greyscale UI, with colour spreading from the touch point. */
let screenMat = null;
export function getScreenMaterial() {
  if (screenMat) return screenMat;
  screenMat = new THREE.ShaderMaterial({
    uniforms: {
      map: { value: getUiTexture() },
      uReveal: { value: 0 },
      uCenter: { value: new THREE.Vector2(...SCREEN_HIT.uv) },
      uAspect: { value: SCREEN.w / SCREEN.h },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform float uReveal;
      uniform vec2 uCenter;
      uniform float uAspect;
      uniform float uTime;
      varying vec2 vUv;
      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec4 tex = texture2D(map, vUv);
        float grey = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        vec2 d = (vUv - uCenter) * vec2(uAspect, 1.0);
        float ang = atan(d.y, d.x);
        float wobble = (n2(vec2(ang * 3.0, uTime * 0.6)) - 0.5) * 0.12 + (n2(vUv * 9.0) - 0.5) * 0.05;
        float dist = length(d) + wobble * smoothstep(0.0, 0.25, uReveal);
        float m = 1.0 - smoothstep(uReveal - 0.03, uReveal, dist);
        float rim = smoothstep(uReveal - 0.05, uReveal - 0.01, dist) * m * step(0.001, uReveal) * (1.0 - step(1.6, uReveal));
        vec3 bw = vec3(grey) * 0.94 + 0.02;
        vec3 col = mix(bw, tex.rgb, m);
        col += rim * 0.35;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  return screenMat;
}

/** How far the colour has spread (0 = all grey) and the clock for its wavy edge. */
export function setScreenReveal(reveal, time) {
  const m = getScreenMaterial();
  m.uniforms.uReveal.value = reveal;
  m.uniforms.uTime.value = time;
}

/* ------------------------------------------------------------------ */
/* Code editor for the Development monitor                             */
/* ------------------------------------------------------------------ */

const CODE = [
  [["k", "import"], ["t", " { Nav, Hero } "], ["k", "from"], ["s", ' "./ui"'], ["t", ";"]],
  [],
  [["k", "export default function"], ["f", " Site"], ["t", "() {"]],
  [["t", "  "], ["k", "const"], ["t", " [cart, setCart] = "], ["f", "useState"], ["t", "([]);"]],
  [["t", "  "], ["k", "return"], ["t", " ("]],
  [["t", "    <"], ["f", "Nav"], ["t", " logo="], ["s", '"brightcafe"'], ["t", " />"]],
  [["t", "    <"], ["f", "Hero"], ["t", " title="], ["s", '"Fresh coffee"'], ["t", " />"]],
  [["t", "    <"], ["f", "Button"], ["t", " onClick={order}>"], ["s", "Order"], ["t", "</"], ["f", "Button"], ["t", ">"]],
  [["t", "    <"], ["f", "Menu"], ["t", " items={items} />"]],
  [["t", "    <"], ["f", "Footer"], ["t", " />"]],
  [["t", "  );"]],
  [["t", "}"]],
  [],
  [["c", "// build ✓   tests ✓   ready to ship"]],
];
const CODE_COLORS = { k: "#FF7AB6", f: "#7CC8FF", s: "#A8F06A", t: "#ECE6EE", c: "#8A8290" };
export const CODE_CHARS = CODE.reduce((n, line) => n + line.reduce((m, [, txt]) => m + txt.length, 0) + 1, 0);

let codeTex = null;
let codeDrawn = -1;
export function getCodeTexture() {
  if (!codeTex) {
    codeTex = canvasTexture(1024, 640);
    whenFontsReady(() => {
      codeDrawn = -1;
    });
  }
  return codeTex.texture;
}

/** Redraws the editor with `chars` characters typed (cheap; only on change). */
export function drawCode(chars) {
  getCodeTexture();
  const n = Math.round(chars);
  if (n === codeDrawn) return;
  codeDrawn = n;
  const { ctx, texture } = codeTex;
  ctx.fillStyle = "#1E1B24";
  ctx.fillRect(0, 0, 1024, 640);
  // Window chrome
  ctx.fillStyle = "#2A2631";
  ctx.fillRect(0, 0, 1024, 44);
  ["#FF5F57", "#FEBC2E", "#28C840"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(26 + i * 22, 22, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.fillStyle = "#8A8290";
  ctx.font = `500 16px ${MONO}`;
  ctx.fillText("site.jsx", 110, 28);

  // Code
  let left = n;
  let lineIndex = 0;
  ctx.font = `500 19px ${MONO}`;
  for (const line of CODE) {
    if (left <= 0) break;
    const y = 86 + lineIndex * 34;
    ctx.fillStyle = "#5C5563";
    ctx.fillText(String(lineIndex + 1).padStart(2, " "), 18, y);
    let x = 62;
    for (const [kind, txt] of line) {
      if (left <= 0) break;
      const part = txt.slice(0, left);
      left -= part.length;
      ctx.fillStyle = CODE_COLORS[kind];
      ctx.fillText(part, x, y);
      x += ctx.measureText(part).width;
    }
    left -= 1;
    lineIndex++;
    if (left <= 0) {
      ctx.fillStyle = PINK;
      ctx.fillRect(x + 2, y - 18, 10, 22);
    }
  }

  // Live preview pane that builds as the components are typed.
  const px = 640;
  roundRect(ctx, px, 64, 360, 552, 18, "#FFF8FB");
  const typedLines = lineIndex;
  if (typedLines >= 6) {
    roundRect(ctx, px + 18, 82, 324, 34, 10, "#FFFFFF");
    ctx.beginPath();
    ctx.arc(px + 38, 99, 8, 0, Math.PI * 2);
    ctx.fillStyle = PAINTS[0];
    ctx.fill();
  }
  if (typedLines >= 7) {
    ctx.fillStyle = "#1E1A22";
    ctx.font = `800 30px ${FONT}`;
    ctx.fillText("Fresh coffee", px + 22, 170);
    roundRect(ctx, px + 22, 186, 220, 12, 6, "#EADFE4");
    const g = ctx.createLinearGradient(px, 220, px + 360, 360);
    g.addColorStop(0, PAINTS[1]);
    g.addColorStop(1, PAINTS[3]);
    roundRect(ctx, px + 22, 216, 316, 130, 16, g);
  }
  if (typedLines >= 8) roundRect(ctx, px + 22, 362, 130, 40, 20, PINK_DEEP);
  if (typedLines >= 9) {
    [PAINTS[0], PAINTS[1], PAINTS[2]].forEach((c, i) => {
      roundRect(ctx, px + 22 + i * 108, 420, 96, 110, 14, "#FFFFFF");
      roundRect(ctx, px + 34 + i * 108, 432, 30, 30, 9, c);
    });
  }
  if (typedLines >= 10) roundRect(ctx, px + 18, 552, 324, 44, 12, "#2B2530");
  texture.needsUpdate = true;
}

/* ------------------------------------------------------------------ */
/* Small labels                                                        */
/* ------------------------------------------------------------------ */

const labelCache = new Map();
export function getLabelTexture(text, { bg = "#FFFFFF", fg = "#2B2530", w = 512, h = 160, size = 72 } = {}) {
  const key = `${text}|${bg}|${fg}|${w}|${h}|${size}`;
  if (labelCache.has(key)) return labelCache.get(key);
  const { ctx, texture } = canvasTexture(w, h);
  const draw = () => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg;
    ctx.font = `800 ${size}px ${FONT}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2 + 4);
    texture.needsUpdate = true;
  };
  draw();
  whenFontsReady(draw);
  labelCache.set(key, texture);
  return texture;
}

/* ------------------------------------------------------------------ */
/* Ball material: glossy pink with paint blotches that grow per colour */
/* ------------------------------------------------------------------ */

let ballMat = null;
export const BALL_PAINT = { value: new THREE.Vector4(0, 0, 0, 0) };
export function getBallMaterial() {
  if (ballMat) return ballMat;
  ballMat = new THREE.MeshPhysicalMaterial({
    color: PINK,
    roughness: 0.28,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    sheen: 0.3,
    sheenColor: new THREE.Color("#FFD1E4"),
  });
  ballMat.onBeforeCompile = (shader) => {
    shader.uniforms.uPaint = BALL_PAINT;
    shader.uniforms.uPaintColors = { value: PAINTS.map((c) => new THREE.Color(c)) };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vBallPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvBallPos = position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
        varying vec3 vBallPos;
        uniform vec4 uPaint;
        uniform vec3 uPaintColors[4];
        float bHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float bNoise(vec3 x) {
          vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(bHash(i), bHash(i + vec3(1,0,0)), f.x), mix(bHash(i + vec3(0,1,0)), bHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(bHash(i + vec3(0,0,1)), bHash(i + vec3(1,0,1)), f.x), mix(bHash(i + vec3(0,1,1)), bHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float blot(vec3 p, float seed, float cover) {
          float n = bNoise(p * 4.2 + seed) * 0.7 + bNoise(p * 9.5 - seed) * 0.3;
          float t = 1.0 - cover * 0.3;
          return smoothstep(t, t + 0.025, n) * step(0.001, cover);
        }`
      )
      .replace(
        "#include <color_fragment>",
        /* glsl */ `#include <color_fragment>
        vec3 bp = normalize(vBallPos);
        diffuseColor.rgb = mix(diffuseColor.rgb, uPaintColors[0], blot(bp, 1.7, uPaint.x));
        diffuseColor.rgb = mix(diffuseColor.rgb, uPaintColors[1], blot(bp, 7.3, uPaint.y));
        diffuseColor.rgb = mix(diffuseColor.rgb, uPaintColors[2], blot(bp, 13.1, uPaint.z));
        diffuseColor.rgb = mix(diffuseColor.rgb, uPaintColors[3], blot(bp, 19.9, uPaint.w));`
      );
  };
  return ballMat;
}
