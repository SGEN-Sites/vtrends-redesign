/* lens-gl.js: the hero's WebGL lens. Loaded after first paint, only for fine pointers on capable desktops (site.js
   decides; skipped under prefers-reduced-motion and on low-power devices). The exam-lane still is drawn softly out
   of focus; a lens with a cyan rim follows the cursor and brings what it passes over into focus. Slow daylight
   shafts drift across the room. If WebGL2 is missing, nothing happens and the still image stays. */
(() => {
  const canvas = document.querySelector('[data-gl]'), img = document.querySelector('.hero__img'), hero = document.querySelector('[data-hero]');
  if (!canvas || !img || !hero) return;
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;
  const VS = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const FS = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D t; uniform vec2 res, tex, lens; uniform float time, rad, focus;
vec2 cover(vec2 uv){ // object-fit: cover with object-position 68% 50%
  float ra = res.x / res.y, ta = tex.x / tex.y; vec2 s = ra > ta ? vec2(1., ta / ra) : vec2(ra / ta, 1.);
  vec2 off = (1. - s) * vec2(.68, .5); return off + uv * s; }
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){
  vec2 uv = vec2(v.x, 1. - v.y);
  vec2 px = uv * res; float d = length(px - lens) / rad;
  // inside the lens: a gentle magnification toward its centre
  vec2 m = d < 1. ? mix(lens / res, uv, .86 + .14 * d * d) : uv;
  vec2 cu = cover(m);
  float soft = mix(0., 2.4, smoothstep(.92, 1.25, d)) * focus;
  vec3 col;
  if (d < 1.06) { // chromatic fringe at the rim
    float ca = smoothstep(.75, 1.05, d) * .0035;
    vec2 dir = normalize(px - lens + 1e-4) / res * rad;
    col = vec3(texture(t, cover(m + dir * ca)).r, texture(t, cu).g, texture(t, cover(m - dir * ca)).b);
  } else col = texture(t, cu, soft).rgb;
  // daylight shafts drifting through exam-room glass
  float sh = 0.;
  for (int i = 0; i < 3; i++) { float fi = float(i); float x = uv.x * .9 + uv.y * .55 - .25 - fi * .23 + sin(time * .05 + fi) * .05; sh += smoothstep(.06, 0., abs(x)) * (.06 - fi * .012); }
  col += vec3(1., .97, .92) * sh * (1. - uv.y);
  // dust motes in the light
  vec2 g = floor(uv * vec2(90., 50.) + vec2(0., time * .6)); float mo = step(.997, hash(g)) * sh * 6.;
  col += mo;
  // the lens: cyan rim light, a specular arc, a slight brightening inside
  float rim = smoothstep(.035, 0., abs(d - 1.)) ;
  col += vec3(.15, .67, .88) * rim * .85;
  float spec = smoothstep(.2, 0., length((px - lens) / rad - vec2(-.42, -.48))) * .22;
  col += spec * step(d, 1.);
  col *= d < 1. ? 1.06 : .9;
  o = vec4(col, 1.);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let prog;
  try { prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return; } catch (e) { return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const u = { res: U('res'), tex: U('tex'), lens: U('lens'), time: U('time'), rad: U('rad'), focus: U('focus') };
  const source = new Image(); source.crossOrigin = 'anonymous'; source.decoding = 'async';
  source.src = img.currentSrc || img.src;
  source.onload = () => {
    const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform2f(u.tex, source.naturalWidth, source.naturalHeight);
    let W = 0, H = 0, dpr = Math.min(1.5, devicePixelRatio || 1);
    const size = () => { const r = canvas.getBoundingClientRect(); W = Math.round(r.width * dpr); H = Math.round(r.height * dpr); canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); gl.uniform2f(u.res, W, H); gl.uniform1f(u.rad, Math.min(W, H) * .2); };
    size(); addEventListener('resize', size);
    let tx0 = W * .68, ty0 = H * .42, lx = tx0, ly = ty0, active = false, visible = true, focus = 0, t0 = performance.now();
    hero.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); tx0 = (e.clientX - r.left) * dpr; ty0 = (e.clientY - r.top) * dpr; active = true; });
    hero.addEventListener('pointerleave', () => { active = false; });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });
    let running = false;
    function loop() {
      if (running) return; running = true;
      const frame = (now) => {
        if (!visible || document.hidden) { running = false; return; }
        const t = (now - t0) / 1000;
        if (!active) { tx0 = W * (.66 + .1 * Math.sin(t * .23)); ty0 = H * (.44 + .12 * Math.sin(t * .31)); }
        lx += (tx0 - lx) * .12; ly += (ty0 - ly) * .12; focus = Math.min(1, focus + .02);
        gl.uniform2f(u.lens, lx, ly); gl.uniform1f(u.time, t); gl.uniform1f(u.focus, focus);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
    loop(); canvas.classList.add('is-on');
  };
})();
