// <buinet-network color="#0B5F66" speed="1"></buinet-network>
// Animación del hero de BuiNet. SVG + requestAnimationFrame, sin dependencias.
(() => {
  if (customElements.get('buinet-network')) return;
  const NS = 'http://www.w3.org/2000/svg';
  const T = 11; // duración del loop (s)
  const cl = x => Math.max(0, Math.min(1, x));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const outBack = t => { const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const inBack = t => { const c = 1.70158; return (c + 1) * t * t * t - c * t * t; };
  const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const out = t => 1 - Math.pow(1 - t, 3);
  const RC = 37, RS = 29, SW = 7;
  // geometría del ícono original: ángulo (deg), distancia al centro
  const SAT = [[-22, 147], [53, 164], [127, 164], [202, 147], [268, 143]];
  // íconos de servicios (grilla 24×24), en el orden de SAT
  const ICONS = [
    '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', // Control de Accesos
    '<rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="15" r="3.5"/><circle cx="12" cy="7.5" r="1.2"/>', // Audio IP
    '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01" stroke-width="3"/>', // Datacenter
    '<circle cx="12" cy="5" r="2.5"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/><path d="M12 7.5V12M12 12l-4.6 4.6M12 12l4.6 4.6"/>', // Infraestructura de Red
    '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>' // Video inteligente
  ];
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };

  class BuinetNetwork extends HTMLElement {
    static get observedAttributes() { return ['color', 'speed']; }
    attributeChangedCallback() { if (this.svg) this.applyColor(); }
    connectedCallback() {
      this.style.display = this.style.display || 'block';
      const svg = this.svg = mk('svg', { viewBox: '-260 -260 520 520', width: '100%', height: '100%', 'aria-hidden': 'true' });
      svg.style.overflow = 'visible';
      const defs = mk('defs', {}, svg);
      const f = mk('filter', { id: 'bnGlow', x: '-150%', y: '-150%', width: '400%', height: '400%' }, defs);
      mk('feGaussianBlur', { stdDeviation: '14' }, f);
      this.gPulse = mk('g', {}, svg);
      this.gLines = mk('g', {}, svg);
      this.gHand = mk('g', {}, svg);
      this.gPack = mk('g', {}, svg);
      this.gNodes = mk('g', {}, svg);
      const node = (r, icon) => {
        const g = mk('g', {}, this.gNodes);
        const n = { r, glow: mk('circle', { r: 0, filter: 'url(#bnGlow)' }, g), fill: mk('circle', { r: 0 }, g), ring: mk('circle', { r, fill: 'none', 'stroke-width': icon ? SW / 2 : SW }, g) };
        if (icon) {
          n.icon = mk('g', {}, g);
          const ia = { fill: 'none', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
          n.iconA = mk('g', ia, n.icon); n.iconB = mk('g', { ...ia, stroke: '#fff' }, n.icon);
          n.iconA.innerHTML = icon; n.iconB.innerHTML = icon;
        }
        return n;
      };
      this.lines = SAT.map(() => mk('line', { 'stroke-width': SW / 2, 'stroke-linecap': 'butt' }, this.gLines));
      this.center = node(RC);
      this.sats = SAT.map((_, i) => node(RS, ICONS[i]));
      this.hands = [0, 1, 2, 3].map(i => mk('line', { 'stroke-width': i ? 2 : 3, 'stroke-linecap': 'round' }, this.gHand));
      this.cPulses = [0, 1].map(() => mk('circle', { fill: 'none', 'stroke-width': 2 }, this.gPulse));
      this.sPulses = SAT.map(() => mk('circle', { fill: 'none', 'stroke-width': 2 }, this.gPulse));
      this.packs = SAT.flatMap(() => [mk('circle', { r: 5.6 }, this.gPack), mk('circle', { r: 5.6 }, this.gPack)]);
      this.appendChild(svg);
      this.applyColor();
      this.reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.t0 = performance.now(); this.last = this.t0; this.time = 0;
      const loop = now => {
        const sp = parseFloat(this.getAttribute('speed')) || 1;
        this.time += (now - this.last) / 1000 * sp; this.last = now;
        this.draw(this.reduced ? 9 : this.time % T);
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }
    disconnectedCallback() { cancelAnimationFrame(this.raf); this.svg && this.svg.remove(); this.svg = null; }
    applyColor() {
      const c = this.getAttribute('color') || '#0B5F66';
      [this.center, ...this.sats].forEach(n => { n.ring.setAttribute('stroke', c); n.iconA && n.iconA.setAttribute('stroke', c); n.fill.setAttribute('fill', c); n.glow.setAttribute('fill', c); });
      [...this.lines, ...this.hands, ...this.cPulses, ...this.sPulses].forEach(l => l.setAttribute('stroke', c));
      this.packs.forEach(p => p.setAttribute('fill', c));
    }
    draw(t) {
      // aguja (1.0–3.6s): barrido de 360° desde las 12
      const sweepP = seg(t, 1.0, 3.6);
      const sweep = -90 + 360 * inOut(sweepP);
      const handOn = t > 0.9 && t < 3.8 ? Math.min(seg(t, 0.9, 1.1), 1 - seg(t, 3.55, 3.8)) : 0;
      this.hands.forEach((h, i) => {
        const a = (sweep - i * 7) * Math.PI / 180, o = handOn * (i ? 0.28 - i * 0.07 : 0.9);
        h.setAttribute('x1', Math.cos(a) * (RC + 10)); h.setAttribute('y1', Math.sin(a) * (RC + 10));
        h.setAttribute('x2', Math.cos(a) * 205); h.setAttribute('y2', Math.sin(a) * 205);
        h.setAttribute('opacity', o);
      });
      // centro: lleno al colapsar, se vacía al expandir, se enciende con la aguja, se apaga en reposo
      let fc;
      if (t >= 10) fc = seg(t, 10, 10.6);
      else if (t < 1) fc = 1 - seg(t, 0.55, 0.95);
      else if (t < 7.6) fc = out(seg(t, 1.0, 1.3));
      else fc = 1 - out(seg(t, 7.6, 8.0));
      this.setNode(this.center, 0, 0, RC, fc);
      SAT.forEach(([ang, d], i) => {
        // distancia: sale con rebote (0–1s), colapsa al final (10–11s)
        let k = 1;
        if (t < 1) k = outBack(seg(t, i * 0.06, 0.72 + i * 0.06));
        else if (t >= 10) k = 1 - inBack(seg(t, 10 + i * 0.05, 10.8 + i * 0.05));
        const a = ang * Math.PI / 180, x = Math.cos(a) * d * k, y = Math.sin(a) * d * k;
        const r = RS * cl(k * 1.4);
        // relleno: se enciende cuando pasa la aguja, se apaga escalonado (7.0s)
        let fs = 0;
        if (t >= 1 && t < 7) fs = t < 3.6 ? out(cl((sweep - ang) / 35)) : 1;
        else if (t >= 7 && t < 8.2) fs = 1 - out(seg(t, 7 + i * 0.12, 7.35 + i * 0.12));
        this.setNode(this.sats[i], x, y, r, fs);
        // conector
        const L = Math.hypot(x, y), ln = this.lines[i];
        if (L > RC + r) {
          const ux = x / L, uy = y / L;
          ln.setAttribute('x1', ux * RC); ln.setAttribute('y1', uy * RC);
          ln.setAttribute('x2', x - ux * r); ln.setAttribute('y2', y - uy * r);
          ln.setAttribute('opacity', 1);
        } else ln.setAttribute('opacity', 0);
        // pulso de cada nodo (3.7s)
        const sp = seg(t, 3.75 + i * 0.09, 4.7 + i * 0.09), pc = this.sPulses[i];
        pc.setAttribute('cx', x); pc.setAttribute('cy', y);
        pc.setAttribute('r', RS + 34 * out(sp)); pc.setAttribute('opacity', sp > 0 && sp < 1 ? 0.6 * (1 - sp) : 0);
        // paquetes de datos centro → nodo (4.6–7.0s)
        [4.7, 5.85].forEach((s0, j) => {
          const p = seg(t, s0 + i * 0.16, s0 + 0.75 + i * 0.16), pk = this.packs[i * 2 + j];
          const e = inOut(p), dd = RC + (d - RC - RS) * e;
          pk.setAttribute('cx', Math.cos(a) * dd); pk.setAttribute('cy', Math.sin(a) * dd);
          pk.setAttribute('opacity', p > 0 && p < 1 ? Math.min(1, p * 6, (1 - p) * 6) : 0);
        });
      });
      // ondas desde el centro (3.6s)
      this.cPulses.forEach((c, j) => {
        const p = seg(t, 3.6 + j * 0.35, 5.0 + j * 0.35);
        c.setAttribute('r', RC + 210 * out(p)); c.setAttribute('opacity', p > 0 && p < 1 ? 0.45 * (1 - p) : 0);
      });
    }
    setNode(n, x, y, r, f) {
      [n.glow, n.fill, n.ring].forEach(c => { c.setAttribute('cx', x); c.setAttribute('cy', y); });
      n.ring.setAttribute('r', Math.max(0, r)); n.ring.setAttribute('opacity', r > 1 ? 1 : 0);
      n.fill.setAttribute('r', Math.max(0, (r - (n.icon ? SW / 4 : SW / 2)) * f));
      n.glow.setAttribute('r', Math.max(0, r * 0.95)); n.glow.setAttribute('opacity', 0.42 * f);
      if (n.icon) {
        const s = 1.15 * Math.max(0, r) / RS;
        n.icon.setAttribute('transform', `translate(${x} ${y}) scale(${s}) translate(-12 -12)`);
        n.icon.setAttribute('opacity', r > 4 ? 1 : 0);
        n.iconA.setAttribute('opacity', 1 - seg(f, 0.3, 0.7));
        n.iconB.setAttribute('opacity', seg(f, 0.6, 1));
      }
    }
  }
  customElements.define('buinet-network', BuinetNetwork);
})();
