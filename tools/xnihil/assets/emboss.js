var e = 48,
  t = {
    giallo: { base: [1, 0.804, 0.055], hi: [1, 0.906, 0.478], lo: [0.784, 0.451, 0.043], sc: [1, 0.545, 0.055] },
    carta: { base: [0.941, 0.933, 0.906], hi: [0.984, 0.98, 0.965], lo: [0.761, 0.706, 0.604], sc: [0.91, 0.78, 0.608] },
    osso: { base: [0.902, 0.863, 0.808], hi: [0.961, 0.937, 0.902], lo: [0.702, 0.596, 0.459], sc: [0.878, 0.659, 0.471] },
    sabbia: { base: [0.831, 0.745, 0.6], hi: [0.922, 0.863, 0.753], lo: [0.612, 0.451, 0.267], sc: [0.851, 0.604, 0.306] },
    taupe: { base: [0.839, 0.702, 0.639], hi: [0.941, 0.878, 0.831], lo: [0.612, 0.427, 0.373], sc: [0.902, 0.51, 0.408] },
    moonrock: { base: [0.604, 0.573, 0.529], hi: [0.753, 0.722, 0.675], lo: [0.42, 0.353, 0.282], sc: [0.659, 0.506, 0.361] },
    ardesia: { base: [0.494, 0.506, 0.518], hi: [0.659, 0.671, 0.682], lo: [0.29, 0.278, 0.247], sc: [0.494, 0.416, 0.345] },
    cuoio: { base: [0.69, 0.478, 0.275], hi: [0.835, 0.659, 0.463], lo: [0.416, 0.235, 0.09], sc: [0.769, 0.4, 0.11] },
    cacao: { base: [0.431, 0.306, 0.235], hi: [0.612, 0.451, 0.349], lo: [0.227, 0.129, 0.086], sc: [0.647, 0.322, 0.165] },
    militare: { base: [0.416, 0.42, 0.314], hi: [0.573, 0.576, 0.478], lo: [0.259, 0.227, 0.133], sc: [0.541, 0.431, 0.18] },
    acido: { base: [0.718, 0.776, 0.235], hi: [0.851, 0.886, 0.471], lo: [0.431, 0.396, 0.086], sc: [0.761, 0.604, 0.102] },
    lilla: { base: [0.647, 0.58, 0.706], hi: [0.784, 0.737, 0.824], lo: [0.42, 0.29, 0.369], sc: [0.69, 0.369, 0.525] },
    rosso: { base: [0.831, 0.196, 0.114], hi: [0.941, 0.451, 0.318], lo: [0.475, 0.078, 0.086], sc: [0.949, 0.22, 0.098] },
    oxblood: { base: [0.369, 0.125, 0.141], hi: [0.561, 0.267, 0.251], lo: [0.18, 0.051, 0.063], sc: [0.62, 0.141, 0.094] },
    blu: { base: [0.176, 0.275, 0.659], hi: [0.4, 0.486, 0.808], lo: [0.176, 0.114, 0.322], sc: [0.478, 0.247, 0.659] },
    nero: { base: [0.106, 0.106, 0.11], hi: [0.29, 0.29, 0.31], lo: [0.043, 0.031, 0.027], sc: [0.196, 0.129, 0.11] },
  },
  n = {
    src: `per-vulnera-via.png`,
    palette: `giallo`,
    depth: 2,
    stroke: -2,
    clean: 0.6,
    die: 2.2,
    membrane: 2.2,
    sss: 0.75,
    detail: 0.4,
    lightZ: 0.35,
    contrast: 1,
    sheen: 0.16,
    deboss: !0,
    fit: 0.86,
    maxDpr: 2,
    gyro: !0,
    drift: `idle`,
  },
  r = `#version 300 es
  out vec2 vUv;
  void main(){
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    vUv = p;
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
  }`,
  i = `#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 frag;
  uniform sampler2D uTex;
  uniform vec2  uTexel;
  uniform vec2  uDir;
  uniform float uSigW, uSigN, uFlat;
  uniform int   uRadius;
  uniform int   uMode;      // 0 = legge la sorgente rgb, 1 = legge l'altezza rg
  uniform int   uDie;       // 1 = applica la sagoma dello stampo in uscita
  uniform int   uMorph;     // 0 = gaussiana, -1 = erode (assottiglia), +1 = dilata
  uniform float uMorphF;    // coda frazionaria del raggio: il tratto non salta di un texel

  // Lo stampo: fondo piatto, cima piatta, raccordo TONDO.
  // smoothstep e non clamp lineare: il raccordo lineare lascia una piega dove
  // lo smusso incontra il piano, ed è quella piega a far sembrare tutto un
  // bevel di Photoshop invece di una membrana tirata sopra una matrice.
  float die(float x){
    float w = 0.5 / max(uFlat, 1.0);
    return smoothstep(0.5 - w, 0.5 + w, x);
  }

  vec2 fetch(vec2 uv){
    vec4 c = texture(uTex, clamp(uv, uTexel*0.5, 1.0 - uTexel*0.5));
    if (uMode == 0){
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      float h = 1.0 - l;                 // inchiostro (nero) = rilievo alto
      return vec2(h, h);
    }
    return c.rg;
  }

  void main(){
    // Assottigliare non è sfocare. Sfocando, il tratto perde ampiezza e la
    // soglia dello stampo lo mangia dai bordi: si accorcia, ma intanto è
    // diventato molle. Qui c'è un'erosione vera — minimo su una finestra — che
    // sposta il contorno e basta. Gira sul bitmap crudo, PRIMA della pulizia,
    // così matrice e grana continuano a voler dire quello che volevano dire.
    if (uMorph != 0){
      vec2 a0 = fetch(vUv), a1 = a0;
      for (int i = -${e}; i <= ${e}; i++){
        if (i < -uRadius - 1 || i > uRadius + 1) continue;
        vec2 s = fetch(vUv + uDir * uTexel * float(i));
        bool inner = (i >= -uRadius && i <= uRadius);
        if (uMorph > 0){ if (inner) a0 = max(a0, s); a1 = max(a1, s); }
        else           { if (inner) a0 = min(a0, s); a1 = min(a1, s); }
      }
      frag = vec4(mix(a0, a1, uMorphF), 0.0, 1.0);
      return;
    }

    float aW = 0.0, aN = 0.0, sW = 0.0, sN = 0.0;
    for (int i = -${e}; i <= ${e}; i++){
      if (i < -uRadius || i > uRadius) continue;
      float fi = float(i);
      vec2  s  = fetch(vUv + uDir * uTexel * fi);
      float wW = exp(-(fi*fi) / (2.0 * uSigW * uSigW));
      float wN = exp(-(fi*fi) / (2.0 * uSigN * uSigN));
      aW += s.r * wW;  sW += wW;
      aN += s.g * wN;  sN += wN;
    }
    vec2 o = vec2(aW / sW, aN / sN);
    if (uDie == 1) o = vec2(die(o.x), die(o.y));
    frag = vec4(o, 0.0, 1.0);
  }`,
  a = `#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 frag;

  uniform sampler2D uH;
  uniform vec2  uRes;          // canvas px
  uniform vec2  uHSize;        // px della texture di altezza
  uniform vec2  uFit;          // dimensione della lastra a schermo, in px canvas
  uniform vec3  uLight;
  uniform vec3  uBase, uHi, uLo, uScat;
  uniform float uDepth, uDetail, uPower, uSign, uTime, uSheen, uSSS;

  float hash(vec2 p){
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 toPlate(vec2 uv){
    vec2 p = (uv - 0.5) * uRes;
    return p / uFit + 0.5;
  }
  bool inside(vec2 q){
    return q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0;
  }
  vec2 hsample(vec2 q){
    if (!inside(q)) return vec2(0.0);
    return texture(uH, q).rg;
  }
  float height(vec2 q){
    vec2 h = hsample(q);
    return h.r + uDetail * (h.g - h.r);
  }

  void main(){
    vec2 q  = toPlate(vUv);
    vec2 t  = 1.0 / uHSize;

    // --- due normali: una netta dal rilievo, una molto ammorbidita.
    // Nel silicone soft-touch la luce entra, rimbalza dentro il materiale e
    // riesce a qualche millimetro di distanza: la diffusa non "vede" lo
    // spigolo, vede una versione sfocata della superficie. È questa la
    // differenza fra silicone e gomma verniciata, non una texture.
    float h  = height(q);
    float hL = height(q - vec2(t.x, 0.0));
    float hR = height(q + vec2(t.x, 0.0));
    float hD = height(q - vec2(0.0, t.y));
    float hU = height(q + vec2(0.0, t.y));

    float k  = uDepth * uSign;
    vec3  N  = normalize(vec3((hL - hR) * k, (hD - hU) * k, 1.0));

    float R  = 7.0;                                  // raggio di scattering, in texel
    float sL = height(q - vec2(t.x * R, 0.0));
    float sR = height(q + vec2(t.x * R, 0.0));
    float sD = height(q - vec2(0.0, t.y * R));
    float sU = height(q + vec2(0.0, t.y * R));
    vec3  Ns = normalize(vec3((sL - sR) * k / R, (sD - sU) * k / R, 1.0));

    vec3 L = normalize(uLight);

    // half-lambert elevato a potenza: terminatore lunghissimo, la luce gira
    // intorno al rilievo invece di staccarsi netta.
    float resp0 = pow(clamp(0.5 * L.z + 0.5, 0.0, 1.0), 1.7);
    float rHard = pow(clamp(0.5 * dot(N,  L) + 0.5, 0.0, 1.0), 1.7);
    float rSoft = pow(clamp(0.5 * dot(Ns, L) + 0.5, 0.0, 1.0), 1.7);
    float raw   = (mix(rHard, rSoft, uSSS) - resp0) * mix(9.0, 5.0, uSSS);
    float d     = raw / (1.0 + abs(raw));            // -1..1, mai in clipping
    float lit   = pow(max( d, 0.0), 1.0 / uPower);
    float dark  = pow(max(-d, 0.0), 1.0 / uPower);

    // velo di velluto: il soft-touch schiarisce i fianchi radenti, senza
    // punto luce. GGX volutamente ruvidissimo, tinto col colore del materiale.
    vec3  Hv = normalize(L + vec3(0.0, 0.0, 1.0));
    float a2 = 0.62 * 0.62;
    float nh = max(dot(N, Hv), 0.0);
    float dd = nh * nh * (a2 - 1.0) + 1.0;
    float fr = 0.05 + 0.35 * pow(1.0 - max(Hv.z, 0.0), 4.0);
    float sheen = (a2 / (3.14159265 * dd * dd)) * fr * uSheen;

    // spessore: il fondo del solco perde luce per assorbimento. È il motivo
    // per cui un'incisione nel silicone si legge come una riga scura e non
    // come uno smusso illuminato.
    float below = clamp(-uSign * h, 0.0, 1.0);

    vec3 col = uBase;
    col = mix(col, uHi, lit  * 0.92);
    col = mix(col, uLo, dark * 0.92);

    // bagliore sottopelle: massimo a metà ombra, nullo sulla superficie piatta
    float glow = dark * (1.0 - dark) * 4.0;
    col = mix(col, uScat, clamp(glow, 0.0, 1.0) * uSSS * 0.30);

    // Il fondo del solco vira verso l'ombra calda invece di scurirsi e basta:
    // una moltiplicazione desatura verso il nero e legge sintetica, uno
    // spostamento di tinta verso l'arancio legge come materia.
    col = mix(col, uLo, below * (0.10 + 0.22 * uSSS));
    col += sheen * mix(uBase, vec3(1.0), 0.12);

    // Rampa direzionale, non un alone radiale: la distanza da un punto legge
    // come un faretto puntato addosso, una rampa legge come luce d'ambiente.
    // E la parte lontana dalla luce vira verso l'ombra calda, non verso il grigio.
    float ramp = clamp(dot(vUv - 0.5, normalize(L.xy + vec2(1e-5))) * 1.25, -0.5, 0.5);
    col = mix(col, uLo, max(-ramp, 0.0) * 0.30);
    col = mix(col, uHi, max( ramp, 0.0) * 0.10);

    // dither: rompe il banding a 8 bit
    col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;

    frag = vec4(col, 1.0);
  }`,
  o = (e) => `rgb(${e.map((e) => Math.round(e * 255)).join(`,`)})`;
function s(s, c = {}) {
  if (!s) throw Error(`createEmboss: elemento ospite mancante`);
  let l = { ...n, ...c },
    u = t[l.palette] || t.giallo;
  (getComputedStyle(s).position === `static` && (s.style.position = `relative`), (s.style.background = o(u.base)));
  let d = document.createElement(`canvas`);
  (d.setAttribute(`aria-hidden`, `true`),
    Object.assign(d.style, { position: `absolute`, inset: `0`, width: `100%`, height: `100%`, display: `block`, zIndex: `0`, touchAction: `pan-y` }),
    s.prepend(d));
  let f = d.getContext(`webgl2`, { antialias: !1, alpha: !1, powerPreference: `low-power` });
  if (!f)
    return {
      canvas: d,
      destroy() {
        d.remove();
      },
      setParams() {},
      setPalette() {},
    };
  let p = f.getExtension(`EXT_color_buffer_half_float`) || f.getExtension(`EXT_color_buffer_float`) ? f.RGBA16F : f.RGBA8,
    m = null,
    h = null,
    g = null,
    _ = null,
    v = null,
    y = null,
    b = null,
    x = null,
    S = null,
    C = 1,
    w = 1,
    T = 1,
    E = 1,
    D = 1,
    O = 1,
    k = !0,
    A = !1,
    j = 0,
    M = !0,
    N = !1,
    P = !1,
    F = !1,
    I = 0.35,
    L = 0.45,
    R = 0.35,
    z = 0.45,
    B = !1,
    V = !1,
    ee = performance.now();
  function te(e, t) {
    let n = f.createShader(t);
    if ((f.shaderSource(n, e), f.compileShader(n), !f.getShaderParameter(n, f.COMPILE_STATUS))) throw Error(f.getShaderInfoLog(n));
    return n;
  }
  function ne(e) {
    let t = f.createProgram();
    if ((f.attachShader(t, te(r, f.VERTEX_SHADER)), f.attachShader(t, te(e, f.FRAGMENT_SHADER)), f.linkProgram(t), !f.getProgramParameter(t, f.LINK_STATUS)))
      throw Error(f.getProgramInfoLog(t));
    let n = {};
    for (let e = 0, r = f.getProgramParameter(t, f.ACTIVE_UNIFORMS); e < r; e++) {
      let r = f.getActiveUniform(t, e);
      n[r.name] = f.getUniformLocation(t, r.name);
    }
    return { p: t, u: n };
  }
  function re(e, t, n) {
    let r = f.createTexture();
    return (
      f.bindTexture(f.TEXTURE_2D, r),
      f.texStorage2D(f.TEXTURE_2D, 1, n, e, t),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MIN_FILTER, f.LINEAR),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MAG_FILTER, f.LINEAR),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_S, f.CLAMP_TO_EDGE),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_T, f.CLAMP_TO_EDGE),
      r
    );
  }
  function ie(e) {
    let t = f.createFramebuffer();
    return (
      f.bindFramebuffer(f.FRAMEBUFFER, t),
      f.framebufferTexture2D(f.FRAMEBUFFER, f.COLOR_ATTACHMENT0, f.TEXTURE_2D, e, 0),
      f.bindFramebuffer(f.FRAMEBUFFER, null),
      t
    );
  }
  function ae() {
    ((m = ne(i)), (h = ne(a)), (g = f.createVertexArray()), S && H(S));
  }
  function H(e) {
    ((T = e.naturalWidth || e.width), (E = e.naturalHeight || e.height));
    let t = Math.min(f.getParameter(f.MAX_TEXTURE_SIZE), 1600),
      n = Math.min(1, t / Math.max(T, E));
    ((C = Math.max(2, Math.round(T * n))), (w = Math.max(2, Math.round(E * n))));
    let r = document.createElement(`canvas`);
    ((r.width = C), (r.height = w));
    let i = r.getContext(`2d`);
    ((i.imageSmoothingQuality = `high`),
      i.drawImage(e, 0, 0, C, w),
      _ && f.deleteTexture(_),
      (_ = f.createTexture()),
      f.bindTexture(f.TEXTURE_2D, _),
      f.pixelStorei(f.UNPACK_FLIP_Y_WEBGL, !0),
      f.texImage2D(f.TEXTURE_2D, 0, f.RGBA8, f.RGBA, f.UNSIGNED_BYTE, r),
      f.pixelStorei(f.UNPACK_FLIP_Y_WEBGL, !1),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MIN_FILTER, f.LINEAR),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MAG_FILTER, f.LINEAR),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_S, f.CLAMP_TO_EDGE),
      f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_T, f.CLAMP_TO_EDGE),
      [v, y].forEach((e) => e && f.deleteTexture(e)),
      [b, x].forEach((e) => e && f.deleteFramebuffer(e)),
      (v = re(C, w, p)),
      (b = ie(v)),
      (y = re(C, w, p)),
      (x = ie(y)),
      (A = !0),
      (k = !0));
  }
  function U() {
    (f.useProgram(m.p),
      f.bindVertexArray(g),
      f.viewport(0, 0, C, w),
      f.uniform2f(m.u.uTexel, 1 / C, 1 / w),
      f.uniform1f(m.u.uFlat, l.die),
      f.uniform1i(m.u.uTex, 0),
      f.activeTexture(f.TEXTURE0));
    let t = (t, n, r, i, a, o, s) => {
        (f.bindFramebuffer(f.FRAMEBUFFER, t),
          f.bindTexture(f.TEXTURE_2D, n),
          f.uniform2f(m.u.uDir, r[0], r[1]),
          f.uniform1f(m.u.uSigW, i),
          f.uniform1f(m.u.uSigN, a),
          f.uniform1i(m.u.uRadius, Math.min(e, Math.max(1, Math.ceil(Math.max(i, a) * 3)))),
          f.uniform1i(m.u.uMode, o),
          f.uniform1i(m.u.uDie, s),
          f.uniform1i(m.u.uMorph, 0),
          f.drawArrays(f.TRIANGLES, 0, 3));
      },
      n = (e, t, n, r, i, a) => {
        let o = Math.min(46, Math.floor(i));
        (f.bindFramebuffer(f.FRAMEBUFFER, e),
          f.bindTexture(f.TEXTURE_2D, t),
          f.uniform2f(m.u.uDir, n[0], n[1]),
          f.uniform1i(m.u.uRadius, o),
          f.uniform1i(m.u.uMode, a),
          f.uniform1i(m.u.uDie, 0),
          f.uniform1i(m.u.uMorph, r),
          f.uniform1f(m.u.uMorphF, Math.min(1, i - o)),
          f.drawArrays(f.TRIANGLES, 0, 3));
      },
      r = Math.max(0.35, l.clean),
      i = Math.max(0.35, l.clean * 0.22),
      a = _,
      o = 0;
    if (Math.abs(l.stroke) > 0.02) {
      let e = l.stroke < 0 ? -1 : 1,
        t = Math.abs(l.stroke);
      (n(b, _, [1, 0], e, t, 0), n(x, v, [0, 1], e, t, 1), (a = y), (o = 1));
    }
    (t(b, a, [1, 0], r, i, o, 0),
      t(x, v, [0, 1], r, i, 1, 1),
      l.membrane > 0.05 && (t(b, y, [1, 0], l.membrane, l.membrane, 1, 0), t(x, v, [0, 1], l.membrane, l.membrane, 1, 0)),
      f.bindFramebuffer(f.FRAMEBUFFER, null),
      (k = !1));
  }
  function W() {
    (f.bindFramebuffer(f.FRAMEBUFFER, null), f.viewport(0, 0, D, O), f.clearColor(u.base[0], u.base[1], u.base[2], 1), f.clear(f.COLOR_BUFFER_BIT));
  }
  function G() {
    let e = Math.min(window.devicePixelRatio || 1, l.maxDpr),
      t = s.getBoundingClientRect(),
      n = Math.max(1, Math.round(t.width * e)),
      r = Math.max(1, Math.round(t.height * e));
    (n !== D || r !== O) && ((D = n), (O = r), (d.width = D), (d.height = O), W());
  }
  function K(e) {
    if (((j = 0), !P)) {
      if (A && !F) {
        if ((k && U(), !V && l.drift === `idle`)) {
          let t = (e - ee) / 1e3;
          ((R = Math.cos(t * 0.28) * 0.55), (z = 0.35 + Math.sin(t * 0.21) * 0.4));
        }
        ((I += (R - I) * 0.09), (L += (z - L) * 0.09), q(e));
      }
      N && (j = requestAnimationFrame(K));
    }
  }
  function q(e) {
    let t = Math.min(D / T, O / E) * l.fit;
    (f.bindFramebuffer(f.FRAMEBUFFER, null),
      f.viewport(0, 0, D, O),
      f.useProgram(h.p),
      f.bindVertexArray(g),
      f.activeTexture(f.TEXTURE0),
      f.bindTexture(f.TEXTURE_2D, y));
    let n = h.u;
    (f.uniform1i(n.uH, 0),
      f.uniform2f(n.uRes, D, O),
      f.uniform2f(n.uHSize, C, w),
      f.uniform2f(n.uFit, T * t, E * t),
      f.uniform3f(n.uLight, I, L, l.lightZ),
      f.uniform3fv(n.uBase, u.base),
      f.uniform3fv(n.uHi, u.hi),
      f.uniform3fv(n.uLo, u.lo),
      f.uniform3fv(n.uScat, u.sc),
      f.uniform1f(n.uDepth, l.depth),
      f.uniform1f(n.uDetail, l.detail),
      f.uniform1f(n.uPower, l.contrast),
      f.uniform1f(n.uSign, l.deboss ? -1 : 1),
      f.uniform1f(n.uSheen, l.sheen),
      f.uniform1f(n.uSSS, l.sss),
      f.uniform1f(n.uTime, e * 0.001),
      f.drawArrays(f.TRIANGLES, 0, 3));
  }
  function oe() {
    N || P || ((N = !0), (j ||= requestAnimationFrame(K)));
  }
  function J() {
    ((N = !1), (j &&= (cancelAnimationFrame(j), 0)));
  }
  let Y = () => {
    M && !document.hidden ? oe() : J();
  };
  function se(e, t) {
    let n = s.getBoundingClientRect();
    n.width && n.height && ((V = !0), (R = ((e - n.left) / n.width) * 2 - 1), (z = -(((t - n.top) / n.height) * 2 - 1)));
  }
  let X = (e) => {
      l.hold || (e.pointerType === `touch` && B) || se(e.clientX, e.clientY);
    },
    Z = (e) => {
      if (e.beta == null && e.gamma == null) return;
      ((B = !0), (V = !0));
      let t = (screen.orientation && screen.orientation.angle) || window.orientation || 0,
        n = (e.gamma || 0) / 45,
        r = ((e.beta || 0) - 45) / 45;
      if (t === 90) {
        let e = n;
        ((n = r), (r = -e));
      } else if (t === -90 || t === 270) {
        let e = n;
        ((n = -r), (r = e));
      } else t === 180 && ((n = -n), (r = -r));
      ((R = Math.max(-1.3, Math.min(1.3, n))), (z = Math.max(-1.3, Math.min(1.3, -r))));
    };
  function ce() {
    if (!l.gyro || !window.DeviceOrientationEvent) return;
    let e = window.DeviceOrientationEvent;
    if (typeof e.requestPermission == `function`) {
      let t = () => {
        (s.removeEventListener(`pointerdown`, t),
          e
            .requestPermission()
            .then((e) => {
              e === `granted` && window.addEventListener(`deviceorientation`, Z);
            })
            .catch(() => {}));
      };
      s.addEventListener(`pointerdown`, t, { once: !0 });
    } else window.addEventListener(`deviceorientation`, Z);
  }
  let le = (e) => {
      (e.preventDefault(), J(), (A = !1));
    },
    Q = () => {
      (ae(), (k = !0), Y());
    };
  (d.addEventListener(`webglcontextlost`, le), d.addEventListener(`webglcontextrestored`, Q));
  let ue = new ResizeObserver(G);
  ue.observe(s);
  let de = new IntersectionObserver(
    ([e]) => {
      ((M = e.isIntersecting), Y());
    },
    { rootMargin: `120px` },
  );
  (de.observe(s),
    document.addEventListener(`visibilitychange`, Y),
    window.addEventListener(`pointermove`, X, { passive: !0 }),
    window.addEventListener(`pointerdown`, X, { passive: !0 }),
    ae(),
    G(),
    W(),
    ce());
  let $ = new Image();
  return (
    ($.crossOrigin = `anonymous`),
    ($.decoding = `async`),
    ($.onload = () => {
      ((S = $), H($), Y());
    }),
    ($.onerror = () => console.warn(`[emboss] bitmap non caricato: ${l.src}`)),
    ($.src = l.src),
    {
      canvas: d,
      setParams(e = {}) {
        (Object.assign(l, e),
          [`stroke`, `clean`, `die`, `membrane`].some((t) => t in e) && (k = !0),
          `palette` in e && fe(e.palette),
          N || (j ||= requestAnimationFrame(K)));
      },
      setPalette: fe,
      setLight(e, t) {
        ((V = !0), (R = I = e), (z = L = t), N || (j ||= requestAnimationFrame(K)));
      },
      getLight() {
        return { x: I, y: L };
      },
      exportPNG({ scale: e = 2, width: t = 0 } = {}) {
        return new Promise((n, r) => {
          if (!A) return r(Error(`[emboss] bitmap non ancora pronto`));
          let i = Math.min(f.getParameter(f.MAX_RENDERBUFFER_SIZE) || 4096, 16384),
            a = Math.min(t ? t / D : e, i / Math.max(D, O), Math.sqrt(23e7 / (D * O))),
            o = Math.max(1, Math.round(D * a)),
            s = Math.max(1, Math.round(O * a)),
            c = D,
            l = O;
          ((F = !0),
            (d.width = D = o),
            (d.height = O = s),
            k && U(),
            q(performance.now()),
            d.toBlob((e) => {
              ((d.width = D = c), (d.height = O = l), (F = !1), q(performance.now()), e ? n(e) : r(Error(`[emboss] export troppo grande`)));
            }, `image/png`));
        });
      },
      destroy() {
        ((P = !0),
          J(),
          ue.disconnect(),
          de.disconnect(),
          document.removeEventListener(`visibilitychange`, Y),
          window.removeEventListener(`pointermove`, X),
          window.removeEventListener(`pointerdown`, X),
          window.removeEventListener(`deviceorientation`, Z),
          d.removeEventListener(`webglcontextlost`, le),
          d.removeEventListener(`webglcontextrestored`, Q),
          [_, v, y].forEach((e) => e && f.deleteTexture(e)),
          [b, x].forEach((e) => e && f.deleteFramebuffer(e)),
          f.getExtension(`WEBGL_lose_context`)?.loseContext(),
          d.remove());
      },
    }
  );
  function fe(e) {
    ((u = t[e] || u), (l.palette = e), (s.style.background = o(u.base)), N || W());
  }
}
export { s as createEmboss, s as default };
