/* Глобус из Figma 461:195: исходная карта точек, маршрут и шейдер сохранены.
   Новое: центр и радиус задаются отдельно, поэтому планета живет в сцене любого размера. */
const words = [0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x807fe800, 0x7ff, 0x0, 0x0, 0x0, 0xfc000000, 0xffffffff, 0x20000f, 0x7000004, 0x0, 0x0, 0xfdffac40, 0xfffff, 0x2f0, 0x3e000, 0x0, 0x8e00000, 0xffff87cd, 0x60000ff, 0x80000, 0x3e0, 0x0, 0x1f517000, 0xffffe00, 0x0, 0x7ffe001c, 0x3800, 0xf0000000, 0xc007efb7, 0x7fff, 0x20300000, 0x3fffffc, 0xc0000007, 0xd3fb0003, 0xfffc07fe, 0x1c000007, 0xffff0300, 0x3fffffff, 0xffff8100, 0xf1bb3fff, 0x3fff80, 0x901ffc00, 0xffffffff, 0xbfffffff, 0xfffffff0, 0xf87e1fff, 0xe000001f, 0xfffff7ff, 0xffffffff, 0xffceffff, 0xbfffffff, 0x803f01e9, 0xefdf0007, 0xffffffff, 0xffffffff, 0xfffff10f, 0x1c18ffff, 0x1e0, 0xfffffefe, 0xffffffff, 0x80ffffff, 0xffffffff, 0x1c007807, 0xe7f00000, 0xffffffff, 0xffffffff, 0x5e000fc, 0x807fffff, 0x2f, 0xfffc7e00, 0xffffffff, 0x44ffff, 0xff802c00, 0x7f83fff, 0xc1800000, 0xffffffe3, 0xffffffff, 0xf00, 0xfffff000, 0x1ffdf, 0xff541c00, 0xffffffff, 0x7003ffff, 0x0, 0xfdfffffc, 0x6000003f, 0xfffffff7, 0xffffffff, 0x303ff, 0xffc00000, 0x3ffffff, 0xfff00000, 0xffffffff, 0x3fffffff, 0x0, 0xfffff000, 0x65ff, 0xffffff00, 0xffffffff, 0x2ffff, 0x0, 0x3fffffff, 0xe0000000, 0xffffffff, 0xffffffff, 0x27, 0xfff00000, 0x7ffff, 0xfefe0000, 0xfffffbe1, 0x3fffff, 0x0, 0xffffff00, 0x7, 0x3c0fd9fc, 0xffffffff, 0x31ff, 0xf0000000, 0x3fffff, 0x47e00000, 0xffe7feff, 0x7ffffff, 0x1, 0xffff0000, 0x1ff, 0xfb043e00, 0xfffffe7f, 0x1031ff, 0x0, 0xfffffe0, 0xc0000000, 0xffff2079, 0x7fffffff, 0x1c6, 0xfc000000, 0xffff, 0x7f80000, 0xffffff00, 0xf23ffff, 0x0, 0xffff8000, 0x3, 0xf801ffc0, 0xffffffff, 0x187f, 0x0, 0x3ffff0, 0xfe000000, 0xffffff7f, 0x7ffffff, 0x0, 0xfc000000, 0x303, 0xffffe000, 0xfffffbff, 0x7fff, 0x0, 0x203fa000, 0x80000000, 0x7f7fffff, 0xfffffffe, 0x3, 0x0, 0x1f4, 0xfffc0000, 0xff2fffff, 0x3fffff, 0x0, 0x1e000000, 0x20, 0xffffffc0, 0xffff0ffe, 0x4ff, 0x0, 0x823e000, 0xfc000000, 0xffdfffff, 0xff3fe0, 0x0, 0x0, 0xe033c, 0xffffc000, 0xfc07fdff, 0x17e0, 0x0, 0x3f000000, 0x0, 0xbffffffc, 0xfe07c01f, 0x40, 0x0, 0xf0000, 0xffe00000, 0xfbffff, 0x41f8038, 0x0, 0x0, 0xe0, 0xfffffe00, 0x38001ff, 0x81f8, 0x0, 0x8000000, 0xc000001b, 0xefffffff, 0xc803000, 0x0, 0x0, 0xffb0000, 0xfff80000, 0x7ffff, 0x1000805, 0x0, 0x0, 0x1ff80, 0xffffff00, 0x40007f, 0x1101, 0x0, 0xf8000000, 0xe00000ff, 0x3ffffe3, 0x38340000, 0x0, 0x0, 0x1fff8000, 0xf8000000, 0x1fff, 0x1c280, 0x0, 0x0, 0x1fffc, 0xffffc000, 0x38000000, 0x4df, 0x0, 0xffc00000, 0x7f, 0x7fffc, 0x5e30000, 0x1, 0x0, 0x3ffffc00, 0xff800000, 0x3f, 0x1f06e60, 0x0, 0xe0000000, 0xfffff, 0x3fff000, 0x4000000, 0x27c08, 0x0, 0xfffc0000, 0x1ff, 0x3fff, 0x80038000, 0xf, 0x0, 0xfffffc0, 0xfff00000, 0x3, 0x40900200, 0x0, 0xf8000000, 0xffff, 0x3ffe00, 0x0, 0x0, 0x0, 0xffff0000, 0xf0000007, 0x47ff, 0x23800000, 0x0, 0x0, 0x7ffff0, 0x3fff0000, 0x4, 0x63f00, 0x0, 0xfc000000, 0x7ff, 0x73fff0, 0xf8000000, 0x80007f, 0x0, 0x3fff8000, 0xff000000, 0x70f, 0x7ff8000, 0x0, 0x0, 0x3fff8, 0x30ffe000, 0x0, 0x101ffff, 0x0, 0xff800000, 0x1f, 0x30ffe, 0xfff80000, 0x1f, 0x0, 0x3ffc00, 0x7fe00000, 0x10, 0x3ffff80, 0x0, 0xc0000000, 0x3ff, 0x7fe00, 0xf8000000, 0x7fff, 0x0, 0x1ffc0000, 0xc0000000, 0x3f, 0xffff8000, 0x7, 0x0, 0x1ffc0, 0x1f80000, 0x0, 0x7ffff0, 0x0, 0xfc000000, 0xf, 0xf80, 0x1f000000, 0x3fe, 0x0, 0x7fc000, 0x0, 0x0, 0x1f801000, 0x0, 0x0, 0x3fe, 0x0, 0x0, 0x2001f000, 0x0, 0xfe00000, 0x0, 0x0, 0x0, 0x60000, 0x0, 0x7e00, 0x0, 0x0, 0x800000, 0x30, 0xe0000000, 0x3, 0x0, 0x0, 0x1800800, 0x0, 0x1e0000, 0x0, 0x0, 0x0, 0xc00, 0x0, 0x1f0, 0x0, 0x0, 0x40000000, 0x0, 0xf000000, 0x0, 0x0, 0x0, 0x0, 0x0, 0x10f000, 0x0, 0x0, 0x0, 0x0, 0x0, 0xe, 0x0, 0x0, 0x0, 0x0, 0x1c00000, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x30000, 0x0, 0xf800fc00, 0x7ffffff, 0x0, 0x0, 0x34, 0xfdc00000, 0xffffe1ff, 0x1fffff, 0x0, 0x7e00000, 0xff800000, 0xcfffffff, 0xffffffff, 0x7fff, 0x98000000, 0xfc47, 0xffffffc0, 0xffffffff, 0xffffffff, 0xfe000007, 0xffffffff, 0xfe000003, 0xffffffff, 0xffffffff, 0x1fffff, 0xffffff80, 0x7ffff, 0xffffffc0, 0xffffffff, 0xffffffff, 0xf30000ff, 0xffffffff, 0xff0e0007, 0xffffffff, 0xffffffff, 0x1fffffff, 0xfffe0000, 0xffffffff, 0xfffffc78, 0xffffffff, 0xffffffff, 0x3fff, 0xffffffe0, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xf7fff03f, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xffffffff, 0xff];
const W=180,H=90,cells=new Uint8Array(W*H);
words.forEach((v,i)=>{for(let b=0;b<32;b++){const k=i*32+b;if(k<cells.length)cells[k]=(v>>>b)&1?255:0}});
export const vec=(lat,lon)=>{lat*=Math.PI/180;lon*=Math.PI/180;return[Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon)]};
/* Благовещенск, Гуанчжоу, Сан-Паулу, Буэнос-Айрес */
export const cities=[[.50682,.76906,-.38946],[.84487,.39282,-.36316],[-.66639,-.39955,.62951],[-.70094,-.56784,.43156]];
export function project(p,yaw,tilt){
  const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(tilt),d=Math.sin(tilt);
  return[a*p[0]+b*p[2],d*b*p[0]+c*p[1]-d*a*p[2],-c*b*p[0]+d*p[1]+c*a*p[2]];
}
const FRAG=`
 uniform vec4 res,city[4];
 uniform vec3 c0,c1,c2;
 uniform vec2 ctr;
 uniform vec4 focus;
 uniform float back;
 uniform float hotIdx,body;
 uniform vec4 arc[3];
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

    if (back > 0.5) {
      vec2 db = dotAt(wb, aw);
      bodyC = bodyC + pale * (db.x * db.y * 0.15);
    }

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
      vec3 nrm = arc[i].xyz;
      float dist = abs(dot(wf, nrm));
      if (dist > 0.036) { continue; }
      float wa = dot(cross(A, wf), nrm);
      float wc = dot(cross(wf, B), nrm);
      float inside = step(0.0, wa) * step(0.0, wc);
      float lw = 0.0055;
      float ln = (1.0 - smoothstep(lw - aw, lw + aw, dist)) * inside;
      float total = arc[i].w;
      float s = atan(wa, dot(A, wf)) / total;
      float hd = fract(t * 0.22 - float(i) * 0.33) * 1.3;
      float dd = hd - s;
      float tl = clamp(1.0 - dd / 0.3, 0.0, 1.0) * step(0.0, dd);
      float gl = (1.0 - smoothstep(0.0, 0.035, dist)) * inside * tl;
      arcI = max(arcI, ln * 0.5 + ln * tl * 0.5);
      comet = max(comet, gl * 0.35);
    }
    bodyC = mix(bodyC, pale, arcI) + accent * comet;

    float ba = body * ed;
    rgb = rgb * (1.0 - ba) + bodyC * ba;
    a = a * (1.0 - ba) + ba;
  }

  float rim = (1.0 - smoothstep(0.0, aa * 1.6, abs(r - 1.0))) * 0.45;
  rgb = rgb * (1.0 - rim) + pale * rim;
  a = a * (1.0 - rim) + rim;

  for (int k = 0; k < 5; k++) {
    if (k == 4 && focus.w < 0.01) { break; }
    vec4 c = k == 4 ? focus : vec4(city[k].xyz, hotIdx < -0.5 ? 0.0 : (abs(float(k) - hotIdx) < 0.5 ? 1.0 : 0.0));
    vec3 v = c0.xyz * c.x + c1.xyz * c.y + c2.xyz * c.z;
    float vis = smoothstep(-0.02, 0.18, v.z);
    float d = length(p - v.xy);
    if (d > 0.17) { continue; }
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

 void main(){color=shade(vec2(gl_FragCoord.x,res.y-gl_FragCoord.y)/res.xy);}`;
function webgl(gl){
  const prog=gl.createProgram();
  const add=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);gl.attachShader(prog,s);return s};
  const parts=[add(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}'),add(gl.FRAGMENT_SHADER,FRAG)];
  gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(parts.map(s=>gl.getShaderInfoLog(s)).join(' '));
  gl.useProgram(prog);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,W,H,0,gl.RED,gl.UNSIGNED_BYTE,cells);
  const u={};for(const k of ['res','ctr','c0','c1','c2','focus','hotIdx','body','back'])u[k]=gl.getUniformLocation(prog,k);
  gl.uniform4fv(gl.getUniformLocation(prog,'city[0]'),cities.flatMap(c=>[...c,0]));
  /* Дуги маршрута считаются один раз, а не в каждом пикселе */
  gl.uniform4fv(gl.getUniformLocation(prog,'arc[0]'),[0,1,2].flatMap(i=>{const[a,b]=[cities[i],cities[i+1]],n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l=Math.hypot(...n);
    return[...n.map(v=>v/l),Math.acos(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])]}));
  gl.enable(gl.SCISSOR_TEST);
  return(w,h,s)=>{
    const a=Math.cos(s.yaw),b=Math.sin(s.yaw),c=Math.cos(s.tilt),d=Math.sin(s.tilt),f=s.focus||[0,0,0];
    gl.viewport(0,0,w,h);gl.scissor(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
    const q=s.R*1.5,x0=Math.max(0,Math.floor(s.cx-q)),y0=Math.max(0,Math.floor(h-s.cy-q));
    gl.scissor(x0,y0,Math.max(0,Math.min(w,Math.ceil(s.cx+q))-x0),Math.max(0,Math.min(h,Math.ceil(h-s.cy+q))-y0));
    gl.uniform4f(u.res,w,h,s.R,s.t);gl.uniform2f(u.ctr,s.cx,s.cy);
    gl.uniform3f(u.c0,a,d*b,-c*b);gl.uniform3f(u.c1,0,c,d);gl.uniform3f(u.c2,b,-d*a,c*a);
    gl.uniform4f(u.focus,f[0],f[1],f[2],s.focus?1:0);gl.uniform1f(u.hotIdx,s.hot??-1);gl.uniform1f(u.body,s.body??.985);gl.uniform1f(u.back,s.back?1:0);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}
function flat(canvas){
  const x=canvas.getContext('2d'),pts=[];
  for(let i=-35;i<36;i++){const lat=i*Math.PI/72,n=Math.round(144*Math.cos(lat));
    for(let j=0;j<n;j++){const uu=((j+Math.abs(i%2)*.5)/n)%1;
      if(cells[Math.min(89,Math.floor(45-i*1.25))*W+Math.floor(uu*W)])pts.push(vec(i*2.5,uu*360-180))}}
  return(w,h,s)=>{
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
    const dot=(px,py,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
    x.shadowColor='#50b1f9';x.shadowBlur=s.R*.18;dot(s.cx,s.cy,s.R,'#0b172a');x.shadowBlur=0;
    const put=(p,r,c)=>{const v=project(p,s.yaw,s.tilt);if(v[2]>0)dot(s.cx+v[0]*s.R,s.cy-v[1]*s.R,r*s.R,c)};
    for(const p of pts)put(p,.0115,'#50b1f9');
    cities.forEach((c,i)=>put(c,i===s.hot?.024:.017,'#fff'));if(s.focus)put(s.focus,.024,'#fff');
  };
}
/* state(now) возвращает геометрию кадра в CSS-пикселях; null пропускает кадр */
let cap=1.5; /* найденный предел устройства общий для обоих глобусов */
export function mount(canvas,state){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let draw,scale=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1.5e6/Math.max(1,canvas.clientWidth*canvas.clientHeight))),on=false,raf=0,last=0,slow=0,lastScroll=0;
  const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false,powerPreference:'high-performance'});
  try{draw=gl?webgl(gl):flat(canvas)}catch(e){console.warn('Глобус: упрощенный режим',e);const c=canvas.cloneNode();canvas.replaceWith(c);canvas=c;draw=flat(c)}
  const frame=now=>{
    raf=0;if(!on)return;
    const moving=now-lastScroll<400,gap=now-last;
    if(moving||gap>=30||reduce.matches){
      /* Слабое устройство: снижаем разрешение, а не плавность */
      if(moving&&gap<250){slow=slow*.85+(gap>24?.15:0);if(slow>.6&&scale>.5){cap=scale=Math.max(.5,scale*.78);slow=0}}
      last=now;scale=Math.min(scale,cap);
      const s=state(now),w=Math.round(canvas.clientWidth*scale),h=Math.round(canvas.clientHeight*scale);
      if(s&&w&&h){
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
        draw(w,h,{...s,cx:s.cx*scale,cy:s.cy*scale,R:s.R*scale,t:reduce.matches?0:now/1000});
      }
    }
    if(!reduce.matches)raf=requestAnimationFrame(frame);
  };
  const wake=()=>{if(on&&!raf)raf=requestAnimationFrame(frame)};
  addEventListener('scroll',()=>{lastScroll=performance.now();wake()},{passive:true});
  new IntersectionObserver(([e])=>{on=e.isIntersecting;wake()}).observe(canvas);
  new ResizeObserver(wake).observe(canvas);
  reduce.addEventListener('change',wake);
  return{canvas,wake,reduce};
}
/* Вращение мышью, пальцем и стрелками */
export function drag(canvas,radius,wake){
  const o={yaw:0,tilt:0,held:false};let p=null;
  canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);p=[e.clientX,o.yaw];o.held=true});
  canvas.addEventListener('pointermove',e=>{if(p){o.yaw=p[1]+(e.clientX-p[0])/radius();wake()}});
  canvas.addEventListener('lostpointercapture',()=>{p=null;o.held=false});
  canvas.addEventListener('keydown',e=>{const k={ArrowLeft:-.3,ArrowRight:.3}[e.key];if(k){e.preventDefault();o.yaw+=k;wake()}});
  return o;
}
