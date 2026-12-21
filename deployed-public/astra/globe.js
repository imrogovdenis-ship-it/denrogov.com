(() => {
  // AI Class · Глобус, Figma 461:195. WGSL ported to GLSL ES 3.0 for WebGL2.
  const root = document.getElementById("rp"),
    canvas = root.querySelector("canvas"),
    reduce = matchMedia("(prefers-reduced-motion: reduce)");
  var words = [
    0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0,
    0x0, 0x0, 0x0, 0x807fe800, 0x7ff, 0x0, 0x0, 0x0, 0xfc000000, 0xffffffff,
    0x20000f, 0x7000004, 0x0, 0x0, 0xfdffac40, 0xfffff, 0x2f0, 0x3e000, 0x0,
    0x8e00000, 0xffff87cd, 0x60000ff, 0x80000, 0x3e0, 0x0, 0x1f517000,
    0xffffe00, 0x0, 0x7ffe001c, 0x3800, 0xf0000000, 0xc007efb7, 0x7fff,
    0x20300000, 0x3fffffc, 0xc0000007, 0xd3fb0003, 0xfffc07fe, 0x1c000007,
    0xffff0300, 0x3fffffff, 0xffff8100, 0xf1bb3fff, 0x3fff80, 0x901ffc00,
    0xffffffff, 0xbfffffff, 0xfffffff0, 0xf87e1fff, 0xe000001f, 0xfffff7ff,
    0xffffffff, 0xffceffff, 0xbfffffff, 0x803f01e9, 0xefdf0007, 0xffffffff,
    0xffffffff, 0xfffff10f, 0x1c18ffff, 0x1e0, 0xfffffefe, 0xffffffff,
    0x80ffffff, 0xffffffff, 0x1c007807, 0xe7f00000, 0xffffffff, 0xffffffff,
    0x5e000fc, 0x807fffff, 0x2f, 0xfffc7e00, 0xffffffff, 0x44ffff, 0xff802c00,
    0x7f83fff, 0xc1800000, 0xffffffe3, 0xffffffff, 0xf00, 0xfffff000, 0x1ffdf,
    0xff541c00, 0xffffffff, 0x7003ffff, 0x0, 0xfdfffffc, 0x6000003f, 0xfffffff7,
    0xffffffff, 0x303ff, 0xffc00000, 0x3ffffff, 0xfff00000, 0xffffffff,
    0x3fffffff, 0x0, 0xfffff000, 0x65ff, 0xffffff00, 0xffffffff, 0x2ffff, 0x0,
    0x3fffffff, 0xe0000000, 0xffffffff, 0xffffffff, 0x27, 0xfff00000, 0x7ffff,
    0xfefe0000, 0xfffffbe1, 0x3fffff, 0x0, 0xffffff00, 0x7, 0x3c0fd9fc,
    0xffffffff, 0x31ff, 0xf0000000, 0x3fffff, 0x47e00000, 0xffe7feff, 0x7ffffff,
    0x1, 0xffff0000, 0x1ff, 0xfb043e00, 0xfffffe7f, 0x1031ff, 0x0, 0xfffffe0,
    0xc0000000, 0xffff2079, 0x7fffffff, 0x1c6, 0xfc000000, 0xffff, 0x7f80000,
    0xffffff00, 0xf23ffff, 0x0, 0xffff8000, 0x3, 0xf801ffc0, 0xffffffff, 0x187f,
    0x0, 0x3ffff0, 0xfe000000, 0xffffff7f, 0x7ffffff, 0x0, 0xfc000000, 0x303,
    0xffffe000, 0xfffffbff, 0x7fff, 0x0, 0x203fa000, 0x80000000, 0x7f7fffff,
    0xfffffffe, 0x3, 0x0, 0x1f4, 0xfffc0000, 0xff2fffff, 0x3fffff, 0x0,
    0x1e000000, 0x20, 0xffffffc0, 0xffff0ffe, 0x4ff, 0x0, 0x823e000, 0xfc000000,
    0xffdfffff, 0xff3fe0, 0x0, 0x0, 0xe033c, 0xffffc000, 0xfc07fdff, 0x17e0,
    0x0, 0x3f000000, 0x0, 0xbffffffc, 0xfe07c01f, 0x40, 0x0, 0xf0000,
    0xffe00000, 0xfbffff, 0x41f8038, 0x0, 0x0, 0xe0, 0xfffffe00, 0x38001ff,
    0x81f8, 0x0, 0x8000000, 0xc000001b, 0xefffffff, 0xc803000, 0x0, 0x0,
    0xffb0000, 0xfff80000, 0x7ffff, 0x1000805, 0x0, 0x0, 0x1ff80, 0xffffff00,
    0x40007f, 0x1101, 0x0, 0xf8000000, 0xe00000ff, 0x3ffffe3, 0x38340000, 0x0,
    0x0, 0x1fff8000, 0xf8000000, 0x1fff, 0x1c280, 0x0, 0x0, 0x1fffc, 0xffffc000,
    0x38000000, 0x4df, 0x0, 0xffc00000, 0x7f, 0x7fffc, 0x5e30000, 0x1, 0x0,
    0x3ffffc00, 0xff800000, 0x3f, 0x1f06e60, 0x0, 0xe0000000, 0xfffff,
    0x3fff000, 0x4000000, 0x27c08, 0x0, 0xfffc0000, 0x1ff, 0x3fff, 0x80038000,
    0xf, 0x0, 0xfffffc0, 0xfff00000, 0x3, 0x40900200, 0x0, 0xf8000000, 0xffff,
    0x3ffe00, 0x0, 0x0, 0x0, 0xffff0000, 0xf0000007, 0x47ff, 0x23800000, 0x0,
    0x0, 0x7ffff0, 0x3fff0000, 0x4, 0x63f00, 0x0, 0xfc000000, 0x7ff, 0x73fff0,
    0xf8000000, 0x80007f, 0x0, 0x3fff8000, 0xff000000, 0x70f, 0x7ff8000, 0x0,
    0x0, 0x3fff8, 0x30ffe000, 0x0, 0x101ffff, 0x0, 0xff800000, 0x1f, 0x30ffe,
    0xfff80000, 0x1f, 0x0, 0x3ffc00, 0x7fe00000, 0x10, 0x3ffff80, 0x0,
    0xc0000000, 0x3ff, 0x7fe00, 0xf8000000, 0x7fff, 0x0, 0x1ffc0000, 0xc0000000,
    0x3f, 0xffff8000, 0x7, 0x0, 0x1ffc0, 0x1f80000, 0x0, 0x7ffff0, 0x0,
    0xfc000000, 0xf, 0xf80, 0x1f000000, 0x3fe, 0x0, 0x7fc000, 0x0, 0x0,
    0x1f801000, 0x0, 0x0, 0x3fe, 0x0, 0x0, 0x2001f000, 0x0, 0xfe00000, 0x0, 0x0,
    0x0, 0x60000, 0x0, 0x7e00, 0x0, 0x0, 0x800000, 0x30, 0xe0000000, 0x3, 0x0,
    0x0, 0x1800800, 0x0, 0x1e0000, 0x0, 0x0, 0x0, 0xc00, 0x0, 0x1f0, 0x0, 0x0,
    0x40000000, 0x0, 0xf000000, 0x0, 0x0, 0x0, 0x0, 0x0, 0x10f000, 0x0, 0x0,
    0x0, 0x0, 0x0, 0xe, 0x0, 0x0, 0x0, 0x0, 0x1c00000, 0x0, 0x0, 0x0, 0x0, 0x0,
    0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0,
    0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x30000,
    0x0, 0xf800fc00, 0x7ffffff, 0x0, 0x0, 0x34, 0xfdc00000, 0xffffe1ff,
    0x1fffff, 0x0, 0x7e00000, 0xff800000, 0xcfffffff, 0xffffffff, 0x7fff,
    0x98000000, 0xfc47, 0xffffffc0, 0xffffffff, 0xffffffff, 0xfe000007,
    0xffffffff, 0xfe000003, 0xffffffff, 0xffffffff, 0x1fffff, 0xffffff80,
    0x7ffff, 0xffffffc0, 0xffffffff, 0xffffffff, 0xf30000ff, 0xffffffff,
    0xff0e0007, 0xffffffff, 0xffffffff, 0x1fffffff, 0xfffe0000, 0xffffffff,
    0xfffffc78, 0xffffffff, 0xffffffff, 0x3fff, 0xffffffe0, 0xffffffff,
    0xffffffff, 0xffffffff, 0xffffffff, 0xf7fff03f, 0xffffffff, 0xffffffff,
    0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff,
    0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff,
    0xffffffff, 0xffffffff, 0xff,
  ];
  var cells = new Uint8Array(180 * 90);
  for (var i = 0; i < words.length; i++) {
    for (var b = 0; b < 32; b++) {
      var idx = i * 32 + b;
      if (idx < cells.length) {
        cells[idx] = ((words[i] >>> b) & 1) === 1 ? 255 : 0;
      }
    }
  }
  const cities = [
    0.50682, 0.76906, -0.38946, 0, 0.84487, 0.39282, -0.36316, 0, -0.66639,
    -0.39955, 0.62951, 0, -0.70094, -0.56784, 0.43156, 1,
  ];

  function renderer(gl) {
    const program = gl.createProgram();
    function attach(type, body) {
      const shader = gl.createShader(type);
      gl.shaderSource(
        shader,
        "#version 300 es\nprecision highp float;\n" + body,
      );
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    attach(
      gl.VERTEX_SHADER,
      "void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}",
    );
    attach(
      gl.FRAGMENT_SHADER,
      `
 uniform vec4 res,city[4];
 uniform vec3 c0,c1,c2;
 uniform vec2 ctr;
 uniform highp sampler2D landTex;
 out vec4 color;
 vec2 dotAt(vec3 w,float aw) {
  float lat = asin(clamp(w.y, -1.0, 1.0));
  float lon = atan(w.x, w.z);
  float latStep = 0.0436332;
  float li = round(lat / latStep);
  float latC = li * latStep;
  float cl = cos(latC);
  float cnt = max(1.0, round(cl * 144.0));
  float lonStep = 6.2831853 / cnt;
  float off = 0.5 * abs(li - 2.0 * floor(li * 0.5));
  float lonC = (round(lon / lonStep - off) + off) * lonStep;
  vec3 c = vec3(cl * sin(lonC), sin(latC), cl * cos(lonC));
  float d = length(w - c);
  float dr = 0.0122;
  float m = 1.0 - smoothstep(dr - aw, dr + aw, d);
  float uu = fract(lonC / 6.2831853 + 0.5);
  float vv = clamp(0.5 - latC / 3.14159265, 0.0, 0.9999);
  int tx = clamp(int(floor(uu * 180.0)), 0, 179);
  int ty = clamp(int(floor(vv * 90.0)), 0, 89);
  float land = texelFetch(landTex, ivec2(tx, ty), 0).r;
  return vec2(m, land);
}

vec4 shade(vec2 uv) {
  float R = res.z;
  vec2 q = (uv * res.xy - ctr.xy) / R;
  vec2 p = vec2(q.x, -q.y);
  float r = length(p);
  if (r > 1.5) { return vec4(0.0); }
  float t = res.w;
  float aa = 1.2 / R;
  vec3 accent = vec3(0.314, 0.694, 0.976);
  vec3 pale = vec3(0.541, 0.804, 0.984);

  float g = pow(clamp(1.0 - (r - 1.0) / 0.5, 0.0, 1.0), 2.6) * 0.32 * step(1.0, r);
  vec3 rgb = accent * g;
  float a = g;

  if (r < 1.0 + aa) {
    float ed = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
    float z = sqrt(max(0.0, 1.0 - r * r));
    vec3 vf = vec3(p, z);
    vec3 wf = vec3(dot(c0.xyz, vf), dot(c1.xyz, vf), dot(c2.xyz, vf));
    vec3 vb = vec3(p, -z);
    vec3 wb = vec3(dot(c0.xyz, vb), dot(c1.xyz, vb), dot(c2.xyz, vb));
    float fres = pow(1.0 - z, 2.6);
    float lit = clamp(dot(vf, normalize(vec3(-0.45, 0.55, 0.7))), 0.0, 1.0);
    vec3 bodyC = mix(vec3(0.030, 0.058, 0.115), vec3(0.050, 0.105, 0.205), lit) + accent * fres * 0.5;
    float aw = 0.9 / R / max(z, 0.22);

    vec2 db = dotAt(wb, aw);
    bodyC = bodyC + pale * (db.x * db.y * 0.15);

    vec2 df = dotAt(wf, aw);
    vec3 landCol = mix(accent, vec3(0.86, 0.95, 1.0), lit * 0.75);
    vec3 dotCol = mix(accent * 0.9, landCol, df.y);
    float fa = df.x * mix(0.10, 0.95, df.y) * mix(0.35, 1.0, smoothstep(0.0, 0.45, z));
    bodyC = mix(bodyC, dotCol, fa);

    float arcI = 0.0;
    float comet = 0.0;
    for (int i = 0; i < 3; i++) {
      vec3 A = city[i].xyz;
      vec3 B = city[i + 1].xyz;
      vec3 nrm = normalize(cross(A, B));
      float dist = abs(dot(wf, nrm));
      float wa = dot(cross(A, wf), nrm);
      float wc = dot(cross(wf, B), nrm);
      float inside = step(0.0, wa) * step(0.0, wc);
      float lw = 0.0055;
      float ln = (1.0 - smoothstep(lw - aw, lw + aw, dist)) * inside;
      float total = acos(clamp(dot(A, B), -1.0, 1.0));
      float s = atan(wa, dot(A, wf)) / total;
      float hd = fract(t * 0.22 - float(i) * 0.33) * 1.3;
      float dd = hd - s;
      float tl = clamp(1.0 - dd / 0.3, 0.0, 1.0) * step(0.0, dd);
      float gl = (1.0 - smoothstep(0.0, 0.035, dist)) * inside * tl;
      arcI = max(arcI, ln * 0.5 + ln * tl * 0.5);
      comet = max(comet, gl * 0.35);
    }
    bodyC = mix(bodyC, pale, arcI) + accent * comet;

    float ba = 0.88 * ed;
    rgb = rgb * (1.0 - ba) + bodyC * ba;
    a = a * (1.0 - ba) + ba;
  }

  float rim = (1.0 - smoothstep(0.0, aa * 1.6, abs(r - 1.0))) * 0.45;
  rgb = rgb * (1.0 - rim) + pale * rim;
  a = a * (1.0 - rim) + rim;

  for (int k = 0; k < 4; k++) {
    vec4 c = city[k];
    vec3 v = c0.xyz * c.x + c1.xyz * c.y + c2.xyz * c.z;
    float vis = smoothstep(-0.02, 0.18, v.z);
    float d = length(p - v.xy);
    float hot = c.w;
    float rc = mix(0.017, 0.025, hot);
    float ph = fract(t * mix(0.45, 0.7, hot) + float(k) * 0.27);
    float rr = mix(rc, mix(0.075, 0.14, hot), ph);
    float rw = 0.006;
    float rg = (1.0 - smoothstep(rw - aa, rw + aa, abs(d - rr))) * (1.0 - ph) * vis * mix(0.55, 0.95, hot);
    float hl = exp(-d * d / mix(0.0016, 0.0036, hot)) * 0.55 * vis;
    float cr = (1.0 - smoothstep(rc - aa, rc + aa, d)) * vis;
    vec3 pc = mix(pale, vec3(1.0), hot);
    rgb = rgb * (1.0 - hl) + accent * hl;
    a = a * (1.0 - hl) + hl;
    rgb = rgb * (1.0 - rg) + pale * rg;
    a = a * (1.0 - rg) + rg;
    rgb = rgb * (1.0 - cr) + pc * cr;
    a = a * (1.0 - cr) + cr;
  }

  if (a <= 0.0005) { return vec4(0.0); }
  return vec4(rgb / a, a);
}

 void main(){color=shade(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/res.xy);}`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.R8,
      180,
      90,
      0,
      gl.RED,
      gl.UNSIGNED_BYTE,
      cells,
    );
    const u = (k) => gl.getUniformLocation(program, k);
    const [res, ctr, c0, c1, c2] = ["res", "ctr", "c0", "c1", "c2"].map(u);
    gl.uniform4fv(u("city[0]"), cities);
    return (size, t, a, b, c, d) => {
      gl.viewport(0, 0, size, size);
      gl.uniform4f(res, size, size, size / 2.8, t);
      gl.uniform2f(ctr, size / 2, size / 2);
      gl.uniform3f(c0, a, d * b, -c * b);
      gl.uniform3f(c1, 0, c, d);
      gl.uniform3f(c2, b, -d * a, c * a);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  }
  function fallback() {
    const ctx = canvas.getContext("2d"),
      pts = [];
    for (let i = -35; i < 36; i++) {
      const lat = (i * Math.PI) / 72,
        n = Math.round(144 * Math.cos(lat));
      for (let j = 0; j < n; j++) {
        let u = (j + Math.abs(i % 2) * 0.5) / n,
          l = (u - 0.5) * 2 * Math.PI;
        if (cells[Math.floor(45 - i * 1.25) * 180 + Math.floor(u * 180)])
          pts.push([
            Math.sin(l) * Math.cos(lat),
            Math.sin(lat),
            Math.cos(l) * Math.cos(lat),
          ]);
      }
    }
    return (s, t, a, b, c, d) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, s, s);
      ctx.translate(s / 2, s / 2);
      ctx.scale(s / 2.8, s / 2.8);
      function dot(x, y, r, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowColor = "#50b1f9";
      ctx.shadowBlur = s / 14;
      dot(0, 0, 1, "#0b172a");
      ctx.shadowBlur = 0;
      function point(x, y, z, hot) {
        let h = z * a - x * b;
        if (y * d + h * c > 0)
          dot(
            x * a + z * b,
            h * d - y * c,
            hot ? 0.024 : 0.011,
            hot ? "white" : "#50b1f9",
          );
      }
      for (let p of pts) point(...p);
      for (let i = 0; i < 16; i += 4) point(...cities.slice(i, i + 3), true);
    };
  }
  let gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
  });
  let draw = gl ? renderer(gl) : fallback(),
    active = false,
    frame = 0,
    offset = 0,
    tilt = 0.16,
    drag = null,
    last = -100;
  const stops = [...root.querySelectorAll("[data-city]")];
  let target = null;
  function resetRoute() {
    target = null;
    stops.forEach((el) => el.setAttribute("aria-pressed", "false"));
  }
  const progress = () =>
    reduce.matches
      ? 0
      : (Math.max(0, -root.getBoundingClientRect().top) / root.offsetHeight) *
        4.6;
  stops.forEach(
    (button, i) =>
      (button.onclick = () => {
        const [x, y, z] = cities.slice(4 * i, 4 * i + 3);
        const angle = 1.01 - Math.atan2(x, z) - 0.85 - progress() - offset;
        target = {
          angle: offset + Math.atan2(Math.sin(angle), Math.cos(angle)),
          lat: Math.asin(y) * 0.56,
        };
        stops.forEach((el) =>
          el.setAttribute("aria-pressed", String(el === button)),
        );
        queue();
      }),
  );
  addEventListener(
    "scroll",
    () => {
      if (target) resetRoute();
    },
    { passive: true },
  );
  function paint(now) {
    frame = 0;
    if (!active) return;
    if (now - last >= 32 || reduce.matches) {
      last = now;
      const size = Math.min(
        1120,
        Math.round(canvas.clientWidth * devicePixelRatio),
      );
      if (canvas.width !== size) canvas.width = canvas.height = size;
      if (target) {
        const step = reduce.matches ? 1 : 0.15;
        offset += (target.angle - offset) * step;
        tilt += (target.lat - tilt) * step;
      }
      const scroll = progress();
      const yaw = 0.85 + scroll + offset;
      draw(
        size,
        reduce.matches ? 0 : now / 1000,
        Math.cos(yaw),
        Math.sin(yaw),
        Math.cos(tilt),
        Math.sin(tilt),
      );
    }
    if (!reduce.matches) queue();
  }
  function queue() {
    if (!frame && active) frame = requestAnimationFrame(paint);
  }
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    queue();
  }).observe(canvas);
  new ResizeObserver(queue).observe(canvas);
  reduce.addEventListener("change", queue);
  canvas.onpointerdown = (e) => {
    resetRoute();
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, offset];
  };
  canvas.onpointermove = (e) => {
    if (drag)
      offset = drag[1] + ((e.clientX - drag[0]) * 4) / canvas.clientWidth;
    else if (!target && !reduce.matches && e.pointerType === "mouse")
      tilt = 0.16 + 0.55 * (e.offsetY / canvas.clientHeight - 0.5);
    queue();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      resetRoute();
      offset += e.key === "ArrowRight" ? 0.35 : -0.35;
      queue();
    }
  };
})();
