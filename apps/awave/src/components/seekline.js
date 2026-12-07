import { html, lite } from '../lib/dom.js';

/*
 * The seek line, shared by the music bar and the video player: a plain bar
 * (grey rail, red fill, round knob) with the range input on top for
 * dragging, clicking and the keyboard.
 *
 * While something plays, the red fill is bent by the same kind of wave as the
 * titles and the card pictures: an SVG displacement filter fed by fractal
 * noise, its bands drifting slowly. It reads as a signal with interference,
 * not as a line that slithers. The wave is held still at both ends (the
 * start of the bar and the knob), like a plucked string, so the line always
 * meets the knob. When playback stops the wave dies down and the bar is
 * straight. The fill and the knob glide every frame from the
 * player's clock instead of jumping at each time update.
 */

const KNOB = 7; // half the knob (and the range thumb) width
let uid = 0;

/** The markup: pass the range input (with class "sk-range"). */
export const seekLine = (input) => {
  const id = `sk-${++uid}`;
  return html`<span class="sk" data-filter="${id}"><svg class="nc-fx" aria-hidden="true" focusable="false"><filter id="${id}" x="-2%" y="0" width="104%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.024 0.012" numOctaves="1" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 1 0 0 0  0 0 1 0 0  0 0 0 0 1" result="m"/><feFlood flood-color="#000" result="k"/><feFlood class="sk-hold" flood-color="#fff" x="13" y="-100" width="0" height="10000" result="w"/><feGaussianBlur in="w" stdDeviation="6.5 0" x="-100" y="-100" width="100000" height="10000" result="wb"/><feMerge result="t"><feMergeNode in="k"/><feMergeNode in="wb"/></feMerge><feComposite in="m" in2="t" operator="arithmetic" k1="1" k2="0" k3="-.5" k4=".5" result="d"/><feDisplacementMap in="SourceGraphic" in2="d" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg><span class="sk-rail" aria-hidden="true"></span><span class="sk-fill" aria-hidden="true"></span><span class="sk-knob" aria-hidden="true"></span>${input}</span>`;
};

/** Wire a seek line. Returns { set(pos, len, playing), stop() }. */
export const mountSeekLine = (wrap) => {
  const range = wrap.querySelector('.sk-range');
  const rail = wrap.querySelector('.sk-rail');
  const fill = wrap.querySelector('.sk-fill');
  const knob = wrap.querySelector('.sk-knob');
  const fid = wrap.dataset.filter;
  const f = wrap.querySelector('filter');
  const disp = f.querySelector('feDisplacementMap');
  const turb = f.querySelector('feTurbulence');
  // What holds the ends still: a white band over the fill's middle, blurred
  // sideways, scales the wave (built in the filter, since Chrome won't take a
  // displacement map that comes from an image).
  const hold = f.querySelector('.sk-hold');
  const END = 13; // the wave is half-strength this far from each end
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Touch devices: the wave filter is redrawn on the CPU, so while it just
  // plays the line is redrawn about 12 times a second, not every frame (the
  // knob moves a pixel or two a second; dragging stays every frame).
  const STEP = lite() ? 80 : 0;
  let drawn = 0;
  let pos = 0; let len = 1; let on = false; let at = 0;
  let amp = 0; let raf = 0; let last = 0; let drag = false; let bent = false;

  const draw = (now) => {
    raf = 0;
    if (STEP && !drag && on && now - drawn < STEP && Math.abs(amp - 1) < 0.01) { raf = requestAnimationFrame(draw); return; }
    drawn = now;
    const dt = last ? Math.min(50, now - last) : 16;
    last = now;
    const t = now / 1000;
    const want = on && !calm ? 1 : 0;
    amp += (want - amp) * Math.min(1, dt / 420);
    const w = wrap.clientWidth; const h = wrap.clientHeight;
    if (!w) return;
    const est = drag ? Number(range.value) : on ? Math.min(pos + (now - at) / 1000, pos + 1.5) : pos;
    const p = Math.max(0, Math.min(1, est / len));
    const x = KNOB + p * (w - KNOB * 2);
    fill.style.width = `${(x - KNOB).toFixed(1)}px`;
    // The grey rail is only what's left to play, so no straight line sits behind the wave.
    rail.style.left = `${x.toFixed(1)}px`;
    // translate, not transform: the hover scale would otherwise scale the offset too.
    knob.style.translate = `${(x - KNOB).toFixed(1)}px 0`;
    if (amp > 0.01) {
      if (!bent) { fill.style.filter = `url(#${fid})`; bent = true; }
      // Bands of noise that drift, as in New on A Wave's titles. Up and down
      // only (the map's red is held at the middle), so the ends stay clean.
      const fw = Math.max(1, x - KNOB);
      hold.setAttribute('width', Math.max(0, fw - END * 2).toFixed(1));
      disp.setAttribute('scale', (amp * Math.min(34, h * 1.15)).toFixed(2));
      turb.setAttribute('baseFrequency', `${(0.024 + Math.sin(t * 0.9) * 0.005).toFixed(5)} ${(0.012 + Math.sin(t * 1.4 + 1) * 0.004).toFixed(4)}`);
    } else if (bent) { fill.style.filter = ''; disp.setAttribute('scale', '0'); bent = false; }
    if (on || drag || Math.abs(want - amp) > 0.005) raf = requestAnimationFrame(draw);
    else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const ro = new ResizeObserver(kick);
  ro.observe(wrap);
  const down = () => { drag = true; kick(); };
  const up = () => { if (drag) { drag = false; kick(); } };
  range.addEventListener('pointerdown', down);
  range.addEventListener('input', kick);
  addEventListener('pointerup', up);
  return {
    set(npos, nlen, non) {
      pos = npos || 0; len = nlen || 1; on = non; at = performance.now();
      kick();
    },
    stop() { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointerup', up); },
  };
};
