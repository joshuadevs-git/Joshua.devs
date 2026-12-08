(function () {
  const canvas = document.createElement('canvas');
  canvas.id = 'bg-webgl';
  canvas.style.cssText = [
    'position:fixed', 'inset:0', 'width:100%', 'height:100%',
    'z-index:0', 'pointer-events:none', 'opacity:1'
  ].join(';');
  document.body.prepend(canvas);

  const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
  if (!gl) { canvas.remove(); return; }

  const VS = `
    attribute vec2 a_pos;
    void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
  `;

  const FS = `
    precision highp float;
    uniform vec2  u_res;
    uniform float u_time;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1,0)), u.x),
        mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 6; i++) {
        v += a * noise(p);
        p  = p * 2.1 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_res;
      uv.y = 1.0 - uv.y;

      float t = u_time * 0.06;

      vec2 q = vec2(fbm(uv + t * 0.4), fbm(uv + vec2(5.2, 1.3)));
      vec2 r = vec2(
        fbm(uv + 4.0 * q + vec2(1.7, 9.2) + t * 0.15),
        fbm(uv + 4.0 * q + vec2(8.3, 2.8) + t * 0.126)
      );

      float f = fbm(uv + 4.0 * r);

      /* ---- topology iso-lines ---- */
      float lines = 0.0;
      for (int k = 1; k <= 8; k++) {
        float thresh = float(k) / 8.0;
        float d = abs(f - thresh);
        lines += smoothstep(0.018, 0.0, d) * (0.3 + 0.7 * (1.0 - float(k) / 8.0));
      }

      /* ---- base dark palette (charcoal → near-black) ---- */
      vec3 col = mix(
        vec3(0.035, 0.035, 0.042),
        vec3(0.08,  0.072, 0.06),
        f * f
      );

      /* ---- subtle gold topology lines ---- */
      vec3 goldLine = vec3(1.0, 0.80, 0.40);
      col += goldLine * lines * 0.18;

      /* ---- deep horizon glow (bottom-center warm) ---- */
      float horizon = smoothstep(0.6, 1.0, uv.y) * 0.12;
      col += vec3(0.6, 0.38, 0.08) * horizon;

      /* ---- vignette ---- */
      vec2 vig = uv - 0.5;
      col *= 1.0 - dot(vig, vig) * 1.4;

      /* ---- faint corner glow top-left ---- */
      float corner = exp(-length(uv * vec2(3.0, 2.5)) * 1.2);
      col += vec3(0.22, 0.14, 0.04) * corner * 0.15;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes  = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  window.addEventListener('resize', resize);
  resize();

  let start = null;
  function frame(ts) {
    if (!start) start = ts;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (ts - start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();