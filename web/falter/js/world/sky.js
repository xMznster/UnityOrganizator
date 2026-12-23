// Falter – Himmel: Kuppel, Gestirne, Wolken, Wetter, Himmelswesen. Alles läuft im Shader, die CPU schiebt nur Uniforms.
import { THREE, U, Kit, assemble, tone, mix, materials, VIEW } from "./kit.js";
import { rng, clamp } from "../model.js";
import { envDef } from "../catalog.js";

const C = (h) => new THREE.Color(h);

/* ---------- Himmel nach echter Uhrzeit ---------- */
const HOURS = [
  [0, "#070d2c", "#16275c", "#33507f", "#a9c2ff", "#33467f", 0.5, 1, "#3f568e"],
  [5, "#141d4a", "#4b4a86", "#d98a86", "#c9b0ff", "#4a5590", 0.6, 0.6, "#8a7aa8"],
  [6.5, "#5b8fd0", "#f3b3a6", "#ffe9b8", "#ffd2a0", "#a39ccb", 0.9, 0.05, "#ffe4da"],
  [9, "#2f7fd6", "#8cc8ef", "#e3f3f5", "#fff1d0", "#8fb8d8", 1.05, 0, "#ffffff"],
  [16, "#2b78cf", "#84c0ea", "#eaf1ea", "#fff0cc", "#8fb4d4", 1.05, 0, "#ffffff"],
  [18.5, "#4a5fb0", "#e8908a", "#ffd08c", "#ffbe84", "#9a83b8", 0.95, 0.08, "#ffd2ba"],
  [20.5, "#1b2560", "#6b4b8e", "#e0846f", "#c8a8e8", "#4f4f8c", 0.65, 0.55, "#7f6a9e"],
  [22, "#070d2c", "#16275c", "#33507f", "#a9c2ff", "#33467f", 0.5, 1, "#3f568e"],
  [24, "#070d2c", "#16275c", "#33507f", "#a9c2ff", "#33467f", 0.5, 1, "#3f568e"],
];
function liveSky(h) {
  let i = 0; while (i + 2 < HOURS.length && HOURS[i + 1][0] <= h) i++;
  const a = HOURS[i], b = HOURS[i + 1], t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1), m = (j) => (typeof a[j] === "number" ? a[j] + (b[j] - a[j]) * t : mix(a[j], b[j], t));
  return { top: m(1), mid: m(2), low: m(3), sun: m(4), amb: m(5), s: m(6), st: m(7), cl: m(8) };
}
export function skyColors(env, date = new Date()) {
  const def = envDef("sky", env.sky);
  if (def.live) return liveSky(date.getHours() + date.getMinutes() / 60);
  if (def.custom) { const { top, mid, low } = env.custom; const l = C(mid).getHSL({}).l; return { top, mid, low, sun: mix("#ffffff", low, 0.35), amb: mix(top, mid, 0.5), s: 0.6 + l * 0.6, st: clamp(1 - l * 2.6, 0, 1), cl: mix("#ffffff", mid, 0.35) }; }
  return def;
}

/* ---------- Wetterwerte ---------- */
// sh: Form im Fragment-Shader; v: Fallgeschwindigkeit; n: Anzahl; sz: Größe; cols: Farben; dim: Abdunklung; clouds, fog, wind
const WX = {
  klar: { clouds: 0.25, wind: 0.5 },
  wolken: { clouds: 1, wind: 0.6 },
  regen: { sh: 0, n: 700, v: -10, sz: [0.02, 0.5], cols: ["#cfe6ff", "#a9cdf0", "#ffffff"], a: 0.55, dim: 0.28, clouds: 1.3, fog: 0.25, wind: 1.1 },
  gewitter: { sh: 0, n: 1000, v: -13, sz: [0.022, 0.6], cols: ["#bcd6f5", "#8fb2dd", "#ffffff"], a: 0.6, dim: 0.5, clouds: 1.8, fog: 0.35, wind: 2.2, bolts: true },
  nebel: { sh: 8, n: 34, v: 0, sz: [5, 2.4], cols: ["#ffffff", "#ffffff", "#ffffff"], a: 0.16, dim: 0.12, clouds: 1.4, fog: 1, wind: 0.25, low: true },
  schnee: { sh: 1, n: 620, v: -1.1, sz: [0.075, 0.075], cols: ["#ffffff", "#f1f7ff", "#ffffff"], a: 0.95, sway: 0.7, dim: 0.06, clouds: 1.2, fog: 0.2, wind: 0.5 },
  laub: { sh: 3, n: 170, v: -0.9, sz: [0.16, 0.16], cols: ["#e0702a", "#f2b233", "#b5352a"], a: 1, sway: 1.5, spin: 1, clouds: 0.8, wind: 1.1 },
  blueten: { sh: 2, n: 260, v: -0.7, sz: [0.1, 0.1], cols: ["#ffc2da", "#ffe3ee", "#ff93bb"], a: 1, sway: 1.4, spin: 1, clouds: 0.8, wind: 0.8 },
  gluehen: { sh: 5, n: 90, v: 0, sz: [0.16, 0.16], cols: ["#e9ff7a", "#fff2a0", "#b8ff8a"], a: 1, wander: 1, clouds: 0.3, wind: 0.35, low: true, add: true },
  regenbogen: { clouds: 0.8, wind: 0.6, rainbow: 1 },
  blasen: { sh: 4, n: 90, v: 0.55, sz: [0.3, 0.3], cols: ["#bff4ff", "#ffc9f0", "#fff3b8"], a: 0.95, sway: 0.9, vary: 1, clouds: 0.6, wind: 0.5 },
  polarlicht: { clouds: 0.2, wind: 0.4, aurora: 1 },
  schnuppen: { clouds: 0.15, wind: 0.4, meteors: 1 },
  glut: { sh: 5, n: 230, v: 0.9, sz: [0.07, 0.07], cols: ["#ff7a2e", "#ffc04a", "#ff4a1c"], a: 1, sway: 1.2, vary: 1, clouds: 0.7, fog: 0.15, wind: 1, add: true },
  konfetti: { sh: 6, n: 300, v: -1.0, sz: [0.1, 0.06], cols: ["#e8371e", "#ffd23f", "#3f86ff"], a: 1, sway: 1.1, spin: 1, clouds: 0.5, wind: 0.7 },
  aufwaerts: { sh: 0, n: 620, v: 5, sz: [0.022, 0.4], cols: ["#ffffff", "#c9d6ff", "#e8e8f4"], a: 0.6, clouds: 0.6, wind: 0.3 },
  scherben: { sh: 7, n: 120, v: 0.12, sz: [0.2, 0.26], cols: ["#d9c4ff", "#8ff0ff", "#ff9ee0"], a: 0.95, sway: 0.5, spin: 0.5, vary: 1, clouds: 0.3, wind: 0.3 },
};
export const weatherOf = (id) => WX[id] || WX.klar;

/* ---------- Kuppel ---------- */
const DOME_F = /* glsl */ `
varying vec3 vD; uniform vec3 uTop,uMid,uLow; uniform float uTime,uStars,uAurora,uRain,uMeteor,uFlash;
float h1(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return n2(p)*.55+n2(p*2.1+3.7)*.28+n2(p*4.3+9.2)*.17; }
void main(){
  vec3 d = normalize(vD); float y = d.y; float az = atan(d.x, -d.z);
  vec3 c = mix(uLow, uMid, smoothstep(-.02,.2,y)); c = mix(c, uTop, smoothstep(.14,.62,y));
  vec3 below = mix(uLow, mix(uLow,uMid,.8), smoothstep(-.02,-.35,y)); below = mix(below, mix(uMid,uTop,.75), smoothstep(-.3,-.95,y));
  c = mix(below, c, smoothstep(-.03,.0,y));
  // Sterne
  if(uStars > .01){ vec2 g = vec2(az*26., y*30.); vec2 i=floor(g), f=fract(g)-.5; float r=h1(i); vec2 o=(vec2(h1(i+7.),h1(i+13.))-.5)*.7; float s=smoothstep(.085*r,.0,length((f-o)*vec2(cos(asin(clamp(y,-1.,1.)))*1.1,1.)));
    c += s*step(.62,r)*uStars*(.65+.35*sin(uTime*2.+r*60.))*(.4+.6*r)*smoothstep(-.35,.1,y);
    float mw = fbm(vec2(az*2.2+y*2., y*5.-az))*smoothstep(.55,.0,abs(y-.25-az*.18)); c += mix(uMid,vec3(1.),.35)*mw*mw*.35*uStars; }
  if(uAurora > .01){ float a=0.; vec3 ac=vec3(0.); for(int k=0;k<3;k++){ float fk=float(k); float base=.05+.07*fk+.05*sin(az*(2.+fk)+uTime*.12*(1.+fk*.4)+fk*2.); float w=fbm(vec2(az*7.+uTime*.08*(fk+1.), fk*9.)); float b=smoothstep(base,base+.015,y)*exp(-(y-base)*(7.-fk))*(.35+.9*w); ac+=mix(vec3(.15,1.,.55),mix(vec3(.2,.6,1.),vec3(.85,.25,1.),fk*.5),smoothstep(0.,.3,y-base)+fk*.18)*b; } c+=ac*uAurora*.75; }
  if(uRain > .01){ vec3 ax=normalize(vec3(.1,-.1,-1.)); float an=acos(dot(d,ax)); float t=(an-.27)/.085; if(t>0.&&t<1.){ vec3 rb=clamp(vec3(1.5-abs(t*4.-4.),1.5-abs(t*4.-2.1),1.5-abs(t*4.-.6)),0.,1.); rb.r=max(rb.r, smoothstep(.25,.0,t)*.55); c=mix(c, rb+.12, smoothstep(0.,.18,t)*smoothstep(1.,.82,t)*.62*uRain*smoothstep(-.09,.05,y)); } }
  if(uMeteor > .01){ for(int k=0;k<5;k++){ float fk=float(k); float T=uTime*.32+fk*.37; float id=floor(T); float q=fract(T); vec2 s0=vec2((h1(vec2(id,fk))-.5)*1.3,.1+.4*h1(vec2(fk,id))); vec2 dir=normalize(vec2(-1.,-.42)); vec2 p=vec2(az,y)-(s0+dir*q*.95); float along=dot(p,-dir); float across=abs(dot(p,vec2(-dir.y,dir.x))); float tr=smoothstep(.0045,.0,across)*step(0.,along)*smoothstep(.3,0.,along)*smoothstep(0.,.1,q)*smoothstep(.75,.45,q); c+=vec3(1.,.96,.85)*tr*1.4*uMeteor; } }
  c += uFlash*vec3(.75,.8,1.)*.6;
  gl_FragColor = vec4(c,1.);
  #include <colorspace_fragment>
}`;

/* ---------- Partikel ---------- */
const WX_V = /* glsl */ `
attribute vec4 seed; uniform float uTime,uV,uSway,uSpin,uWander,uLow,uVary,uWindX,uStreak,uR; uniform vec2 uSize; varying vec2 vP; varying vec4 vS; varying float vA;
void main(){
  float H = mix(11., 3.2, uLow); vec3 p; p.x=(seed.x-.5)*uR*2.; p.z=(seed.z-.5)*uR*2.; float sp=.65+.7*seed.w;
  p.y = mod(seed.y*H + uTime*uV*sp, H) - mix(3., .1, uLow);
  float ph=seed.w*40.;
  p.x += sin(uTime*(.5+seed.x)+ph)*uSway*.5 + (uV<-3.? p.y*uWindX*.05 : sin(uTime*.2+seed.z*6.)*uWindX*.4); p.z += cos(uTime*(.4+seed.z)+ph)*uSway*.4;
  if(uWander>.5){ p.x+=sin(uTime*.35+ph)*1.6+sin(uTime*.9+ph*2.)*.5; p.z+=cos(uTime*.3+ph*1.3)*1.6; p.y+=sin(uTime*.6+ph*1.7)*.6; }
  vA = smoothstep(0.,.9,p.y+mix(3.,.1,uLow))*smoothstep(0.,1.2,H-mix(3.,.1,uLow)-p.y);
  if(uWander>.5) vA *= smoothstep(-.2,.7,sin(uTime*1.6+ph));
  vec2 q=position.xy; vP=q*2.; vS=seed; vec2 s=uSize*mix(1.,.45+1.2*seed.w,uVary);
  vec4 mv;
  if(uStreak>.5){ vec4 a=viewMatrix*vec4(p,1.); vec3 dir=normalize((viewMatrix*vec4(normalize(vec3(uWindX*.06,-1.,0.)),0.)).xyz); vec3 side=normalize(cross(dir,vec3(0.,0.,1.))); mv=a; mv.xyz+=dir*q.y*s.y+side*q.x*s.x; }
  else { float an=uSpin*(uTime*(1.+seed.x*2.)+ph); float c=cos(an),n=sin(an); q=mat2(c,-n,n,c)*q; q*=vec2(uSpin>.0? .25+.75*abs(cos(uTime*(1.2+seed.z*2.)+ph)):1.,1.); mv=viewMatrix*vec4(p,1.); mv.xy+=q*s; }
  gl_Position=projectionMatrix*mv;
}`;
const WX_F = /* glsl */ `
varying vec2 vP; varying vec4 vS; varying float vA; uniform vec3 uC0,uC1,uC2; uniform float uA,uTime; uniform int uShape;
void main(){
  vec3 c = vS.w<.34?uC0:(vS.w<.67?uC1:uC2); float a=1.; vec2 p=vP; float r=length(p);
  if(uShape==0) a=(1.-abs(p.x))*smoothstep(1.,.2,abs(p.y));
  else if(uShape==1) a=smoothstep(1.,.45,r);
  else if(uShape==2){ float w=.62*sqrt(max(0.,1.-p.y*p.y))*(1.-.25*p.y); a=smoothstep(w,w-.12,abs(p.x)); c*=.88+.2*p.y; }
  else if(uShape==3){ float w=.55*(1.-p.y*p.y)*(1.+.25*sin(p.y*14.)); a=smoothstep(w,w-.1,abs(p.x)); c*=1.-.25*smoothstep(.07,.0,abs(p.x)); }
  else if(uShape==4){ float ring=smoothstep(.74,.93,r)*smoothstep(1.,.95,r); float hl=smoothstep(.2,.05,length(p-vec2(-.38,.42))); a=ring*.85+hl*.9+.07*step(r,.95); c=mix(c,vec3(1.),hl); }
  else if(uShape==5){ a=pow(max(0.,1.-r),2.2)*1.3+smoothstep(.22,.1,r); }
  else if(uShape==6) a=1.;
  else if(uShape==7){ a=step(abs(p.x),(1.-abs(p.y))*.62); c=mix(c,vec3(1.),step(0.,p.x)*.35+.15*step(0.,p.y)); }
  else { a=pow(max(0.,1.-r),1.4); }
  a*=vA*uA; if(a<.01) discard;
  gl_FragColor=vec4(c,a);
  #include <colorspace_fragment>
}`;

/* ---------- Wolkentextur ---------- */
function cloudTex() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const g = c.getContext("2d"), r = rng(4);
  for (const [ox, n] of [[0, 30], [256, 38]]) {
    g.save(); g.beginPath(); g.rect(ox, 0, 256, 256); g.clip();
    for (let i = 0; i < n; i++) {
      const u = i / n, x = ox + 128 + (r() - 0.5) * 150 * (1 - u * 0.35), y = 176 - u * 78 * (0.6 + r() * 0.5) * Math.cos((x - ox - 128) / 100), R = 26 + r() * 22;
      const q = g.createRadialGradient(x, y - R * 0.25, R * 0.1, x, y, R), v = Math.round(150 + 105 * Math.min(1, u * 1.25));
      q.addColorStop(0, `rgba(${v},${v},${v},.95)`); q.addColorStop(0.6, `rgba(${v - 14},${v - 14},${v - 14},.7)`); q.addColorStop(1, `rgba(${v - 24},${v - 24},${v - 24},0)`);
      g.fillStyle = q; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
    }
    g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}

/* ---------- Schwimmmaterialien für Himmelswesen ---------- */
const SWIM = {
  wal: "p.y += sin(uTime*1.1 + aPh - p.z*.9)*.16*smoothstep(.9,-1.6,p.z); p.y += sin(uTime*1.1+aPh)*.25*smoothstep(.45,1.3,abs(p.x))*step(-.2,p.z);",
  koi: "p.x += sin(uTime*4. + aPh - p.z*4.)*.16*smoothstep(.45,-.9,p.z);",
  manta: "float w=abs(p.x); p.y += sin(uTime*1.5 + aPh - w*1.1)*.42*w*w*.55; p.x *= 1.-.06*w*sin(uTime*1.5+aPh);",
  vogel: "float w=abs(p.x); p.y += sin(uTime*7. + aPh)*w*.85*smoothstep(-.6,.4,sin(uTime*.6+aPh)); p.y += w*.25;",
  drache: "p.x += sin(uTime*1.3 + aPh - p.z*.85)*.75*smoothstep(3.6,1.,p.z); p.y += cos(uTime*1.05 + aPh - p.z*.7)*.55*smoothstep(3.6,1.,p.z);",
  qualle: "float k=sin(uTime*1.8+aPh); if(p.y>-.02){ float f=1.+.13*k*(1.-p.y*.5); p.x*=f; p.z*=f; p.y*=1.-.1*k; } else { float d=-p.y; p.x+=sin(uTime*1.5+aPh-d*2.6+p.z*3.)*.13*d; p.z+=cos(uTime*1.3+aPh-d*2.2+p.x*3.)*.13*d; p.y*=1.+.06*k; }",
};
const swimCache = {};
function swimMat(kind, opts = {}) {
  const key = kind + JSON.stringify(opts);
  if (swimCache[key]) return swimCache[key];
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, ...opts });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = U.time; s.uniforms.uNight = U.night;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime; varying vec3 vNv; varying vec3 vVv;").replace("#include <begin_vertex>", `vec3 p = position; float aPh = modelMatrix[3][1]*3. + modelMatrix[3][0]*.0;\n#ifdef USE_INSTANCING\n aPh = instanceMatrix[3][1]*5.;\n#endif\n${SWIM[kind]}\nvec3 transformed = p;`).replace("#include <project_vertex>", "#include <project_vertex>\nvNv = normalize(normalMatrix*objectNormal); vVv = normalize(-mvPosition.xyz);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vNv; varying vec3 vVv; uniform float uNight;");
    if (kind === "qualle") s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "float fr = pow(1.-abs(dot(normalize(vNv),normalize(vVv))),1.6); outgoingLight = vColor.rgb*(.55+fr*1.1+uNight*.35); diffuseColor.a = clamp(.28+fr*.75,0.,1.);\n#include <opaque_fragment>");
    else s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight += vColor.rgb*(.12+.14*uNight);\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => key;
  return (swimCache[key] = m);
}

/* ---------- Himmelswesen: Modelle, Kopf zeigt nach +Z ---------- */
const BEASTS = {
  voegel: { n: 9, s: [0.2, 0.3], h: [1.6, 5.2], v: 0.11, swim: "vogel", make: (k, i) => { const c = ["#2b2f45", "#fbf8f0", "#39404f"][i % 3]; k.ball(0.12, 0.11, 0.42, c, 0, 0, 0, { seg: 8 }); k.cone(0.05, 0.16, "#ff9a3c", 0, 0, 0.38, { r: [Math.PI / 2, 0, 0], seg: 6 }); for (const s of [-1, 1]) { k.petal(0.5, 1.05, c, 0, 0.03, 0.05, { r: [0, s * 1.45, 0], bend: 0.02 }); } k.petal(0.28, 0.5, c, 0, 0, -0.3, { r: [0, Math.PI, 0], bend: 0 }); } },
  papier: { n: 7, s: [0.42, 0.6], h: [1.5, 5], v: 0.09, tilt: 0.25, make: (k, i) => { const c = ["#ffffff", "#ffe08a", "#ff9ab8", "#9fd8ff"][i % 4]; for (const s of [-1, 1]) k.geo(tri([0, 0, 0.9], [s * 0.62, 0.12, -0.6], [0, 0.0, -0.6]), c, 0, 0, 0, { shade: [0.92, 1] }), k.geo(tri([0, 0, 0.9], [s * 0.05, 0, -0.6], [0, -0.28, -0.6]), tone(c, -0.1), 0, 0, 0, { shade: [0.9, 1] }); } },
  ballons: { n: 5, s: [0.55, 0.95], h: [1.2, 4.6], v: 0.018, upright: true, bob: 0.25, make: (k, i) => { const p = [["#e8371e", "#fff3dd"], ["#ffb800", "#e8371e"], ["#3158c9", "#ffd23f"], ["#37a48a", "#fff3dd"], ["#ee6fa0", "#8a4fd3"]][i % 5]; for (let j = 0; j < 12; j++) { const pts = []; for (let t = 0; t <= 10; t++) { const a = (t / 10) * 2.75; pts.push(new THREE.Vector2(Math.sin(a) * 0.8 * (a > 1.57 ? 1 - (a - 1.57) * 0.12 : 1), Math.cos(a) * 0.95)); } k.geo(new THREE.LatheGeometry(pts, 3, (j / 12) * 6.2832, 6.2832 / 12).toNonIndexed(), p[j % 2], 0, 0.55, 0, { shade: [0.82, 1.06] }); } k.box(0.28, 0.2, 0.28, "#96643f", 0, -0.85, 0, { b: 0.04 }); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.tube([[x * 0.13, -0.66, z * 0.13], [x * 0.26, -0.32, z * 0.26]], 0.01, "#5f3d28", { n: 1, seg: 4 }); k.ball(0.07, 0.1, 0.07, "#ffd06a", 0, -0.5, 0, { bin: "glow", seg: 7 }); } },
  laternen: { n: 22, s: [0.3, 0.5], h: [0.2, 6], v: 0.012, upright: true, bob: 0.4, rise: 0.12, make: (k, i) => { const c = ["#ffb04a", "#ff8a3c", "#ffd06a"][i % 3]; k.lathe([[0.2, -0.32], [0.29, -0.05], [0.27, 0.28], [0.16, 0.36], [0, 0.37]], c, 0, 0, 0, { bin: "glow", seg: 9, shade: [1.25, 0.6] }); k.tor(0.2, 0.02, "#7a3a1c", 0, -0.32, 0, { r: [Math.PI / 2, 0, 0] }); } },
  quallen: { n: 9, s: [0.4, 0.95], h: [0.8, 5.4], v: 0.022, upright: true, bob: 0.5, swim: "qualle", opts: { transparent: true, depthWrite: false }, make: (k, i) => { const c = ["#ff8ad8", "#8fe8ff", "#c9a4ff", "#ffd98a"][i % 4], c2 = tone(c, -0.12); k.lathe([[0, 0.62], [0.24, 0.58], [0.46, 0.42], [0.6, 0.16], [0.62, 0.0], [0.52, 0.04]], c, 0, 0, 0, { seg: 22, shade: [0.95, 1.1] }); k.ball(0.26, 0.2, 0.26, tone(c, 0.12), 0, 0.26, 0, { seg: 12, shade: [1, 1] }); for (let j = 0; j < 10; j++) { const a = j * 0.628, R = 0.5; k.geo(ribbon(1.7 + (j % 3) * 0.5, 0.035), c2, Math.cos(a) * R, -0.02, Math.sin(a) * R, { shade: [0.6, 1] }); } for (let j = 0; j < 4; j++) k.geo(ribbon(1.25, 0.14, true), tone(c, 0.14), Math.cos(j * 1.57) * 0.13, -0.02, Math.sin(j * 1.57) * 0.13, { r: [0, j * 1.57, 0], shade: [0.75, 1] }); } },
  koi: { n: 6, s: [0.5, 0.8], h: [1.2, 4.8], v: 0.045, swim: "koi", make: (k, i) => { const c = ["#fbf8f0", "#ff8a2b", "#fbf8f0", "#2b2f45"][i % 4], f = ["#e8371e", "#fff3dd", "#ffb800", "#e8371e"][i % 4]; k.geo(fishGeo(), c, 0, 0, 0, { s: [0.23, 0.27, 0.95], shade: [0.8, 1.08] }); for (const [z, y, r] of [[0.35, 0.16, 0.15], [-0.12, 0.17, 0.18], [-0.5, 0.1, 0.11]]) k.ball(r, 0.08, r * 1.2, f, 0.03 * i % 0.08, y, z, { seg: 10 }); for (const s of [-1, 1]) { k.petal(0.3, 0.5, tone(c, -0.02), s * 0.18, -0.08, 0.3, { r: [0.3, s * 2.1, 0], bend: 0 }); k.ball(0.028, 0.035, 0.03, "#23222b", s * 0.15, 0.06, 0.72, { seg: 6 }); k.petal(0.36, 0.75, f, 0, 0, -0.8, { r: [s * 0.45, Math.PI, Math.PI / 2], bend: 0.05 }); } k.petal(0.22, 0.5, f, 0, 0.2, 0.25, { r: [-0.5, Math.PI, 0], bend: 0.1 }); } },
  mantas: { n: 4, s: [0.75, 1.2], h: [1.8, 5], v: 0.035, swim: "manta", make: (k, i) => { const c = ["#27325e", "#3a2a5c", "#1f4a5f"][i % 3]; const g = new THREE.PlaneGeometry(3.2, 1.6, 20, 6).rotateX(-Math.PI / 2), a = g.attributes.position; for (let j = 0; j < a.count; j++) { const u = Math.abs(a.getX(j)) / 1.6, z = a.getZ(j) / 0.8; const front = 0.78 * (1 - u) + 0.1, back = -0.62 * (1 - u * u) ; a.setZ(j, z > 0 ? front * z - u * u * 0.35 : -back * z - u * u * 0.35); a.setY(j, 0.13 * (1 - u) * (1 - z * z)); } g.computeVertexNormals(); k.geo(g.toNonIndexed(), c, 0, 0, 0, { shade: [0.95, 1.25] }); for (const s of [-1, 1]) { k.tube([[s * 0.2, 0, 0.75], [s * 0.26, -0.03, 1.0], [s * 0.18, -0.08, 1.12]], (t) => 0.06 - t * 0.04, c, { n: 5 }); for (let j = 0; j < 4; j++) k.ball(0.09 - j * 0.015, 0.012, 0.13 - j * 0.02, "#dfe9ff", s * (0.42 + j * 0.24), 0.13 - j * 0.03, 0.12 - j * 0.12, { seg: 7 }); } k.tube([[0, 0.02, -0.5], [0, 0.02, -1.2], [0, 0, -2.0]], (t) => 0.03 - t * 0.024, c, { n: 8 }); } },
  inseln: { n: 4, s: [0.8, 1.5], h: [-1.5, 3], v: 0.006, upright: true, bob: 0.2, make: (k, i) => { k.cyl(0.85, 0.75, 0.16, ["#6db33f", "#e0a63a", "#ffa9c9", "#4fe0cf"][i % 4], 0, -0.02, 0, { seg: 11 }); k.lathe([[0.82, 0], [0.66, -0.35], [0.34, -0.8], [0.12, -1.15], [0, -1.25]], "#7a5240", 0, 0, 0, { seg: 9 }); k.cyl(0.05, 0.08, 0.5, "#6b4a34", 0.15, 0.1, 0.05, { seg: 7 }); k.leaves([{ t: "ball", p: [0.15, 0.85, 0.05], s: [0.4, 0.36, 0.4] }], ["#5fa83c", "#d8572a", "#e88bb4", "#2f7d3b"][i % 4], { size: 0.26 }); if (i % 2) { k.box(0.32, 0.26, 0.28, "#f6eedd", -0.38, 0.12, 0.1); k.gable(0.28, 0.2, 0.32, "#e8371e", "#f6eedd", -0.38, 0.38, 0.1, { r: [0, Math.PI / 2, 0], over: 0.05, th: 0.04 }); } } },
  kristalle: { n: 14, s: [0.25, 0.7], h: [0.5, 5.5], v: 0.014, spin: 0.5, bob: 0.3, make: (k, i) => { const c = ["#8ff0ff", "#d9a4ff", "#ff9ee0", "#fff0a0"][i % 4]; k.cone(0.3, 0.8, tone(c, 0.05), 0, 0, 0, { seg: 5, bin: "crystal", shade: [0.9, 1.15] }); k.cone(0.3, 0.5, c, 0, 0, 0, { seg: 5, r: [Math.PI, 0, 0], bin: "crystal", shade: [0.9, 1] }); } },
  ufos: { n: 4, s: [0.5, 0.75], h: [1.4, 4.6], v: 0.05, upright: true, spin: 1.2, bob: 0.35, make: (k, i) => { k.lathe([[0, -0.14], [0.4, -0.12], [0.95, 0.02], [0.96, 0.06], [0.5, 0.18], [0.34, 0.2]], "#aab4c2", 0, 0, 0, { bin: "metal", seg: 26 }); k.lathe([[0.36, 0.18], [0.33, 0.36], [0.18, 0.5], [0, 0.54]], "#a8ffe8", 0, 0, 0, { bin: "glass", seg: 18 }); k.ball(0.12, 0.15, 0.12, "#7be04f", 0, 0.28, 0, { seg: 10 }); for (const s of [-1, 1]) k.ball(0.035, 0.05, 0.02, "#111", s * 0.05, 0.31, 0.1, { seg: 7 }); for (let j = 0; j < 9; j++) k.ball(0.055, 0.045, 0.055, ["#ffe36b", "#ff8ad8", "#7ff0e0"][j % 3], Math.cos(j * 0.698) * 0.82, 0.0, Math.sin(j * 0.698) * 0.82, { bin: "glow", seg: 7 }); k.geo(new THREE.CylinderGeometry(0.2, 0.75, 1.8, 18, 1, true).translate(0, -1, 0).toNonIndexed(), "#b8ffe0", 0, 0, 0, { bin: "beam", shade: [0.2, 1.4] }); } },
  wal: { n: 2, s: [1.25, 1.7], h: [2.2, 4.4], v: 0.014, swim: "wal", make: (k, i) => { const c = i % 2 ? "#6a5ba8" : "#3b6ea5"; k.geo(whaleGeo(), c, 0, 0, 0, { shade: [1.35, 0.92], to: tone(c, -0.06) }); k.geo(whaleGeo(), "#e8eef4", 0, -0.055, 0.03, { s: [0.93, 0.93, 0.95], shade: [1, 0.9] }); for (const s of [-1, 1]) { k.petal(0.42, 1.0, c, s * 0.42, -0.18, 0.5, { r: [0.12, s * 2.0, 0], bend: -0.1 }); k.petal(0.42, 0.78, c, 0, 0.06, -1.95, { r: [0, Math.PI + s * 0.95, 0], bend: 0.05 }); k.ball(0.035, 0.045, 0.045, "#16161e", s * 0.47, 0.02, 0.98, { seg: 7 }); } k.petal(0.22, 0.34, c, 0, 0.42, -0.5, { r: [-0.6, Math.PI, 0], bend: 0.1 }); for (let j = 0; j < 9; j++) k.ball(0.03, 0.02, 0.03, "#dfeaff", (j % 3 - 1) * 0.16, 0.47 - Math.abs(j % 3 - 1) * 0.045, 0.75 - j * 0.12, { seg: 6 }); } },
  drache: { n: 1, s: [0.85, 0.85], h: [2.6, 3.6], v: 0.04, swim: "drache", make: (k) => { const c = "#1fa37a", b = "#ffe08a"; for (let j = 0; j < 40; j++) { const z = 3.1 - j * 0.19, r = 0.3 * Math.min(1, 0.55 + j * 0.06) * (j > 22 ? 1 - (j - 22) / 20 : 1); k.ball(r, r, 0.17, j % 2 ? c : tone(c, -0.05), 0, 0, z, { seg: 11 }); if (j % 2 === 0) k.petal(r * 0.9, r * 1.4, "#ff5a3c", 0, r * 0.75, z, { r: [-0.9, Math.PI, 0], bend: 0.15 }); k.ball(r * 0.7, r * 0.55, 0.14, b, 0, -r * 0.5, z, { seg: 8 }); } k.ball(0.36, 0.3, 0.42, c, 0, 0.08, 3.4); k.ball(0.25, 0.17, 0.35, c, 0, 0.0, 3.8); k.ball(0.2, 0.08, 0.3, b, 0, -0.14, 3.72); for (const s of [-1, 1]) { k.ball(0.085, 0.09, 0.06, "#fff8d8", s * 0.23, 0.26, 3.62, { bin: "solid", seg: 9 }); k.ball(0.04, 0.05, 0.03, "#16161e", s * 0.25, 0.27, 3.68, { seg: 7 }); k.tube([[s * 0.16, 0.32, 3.25], [s * 0.3, 0.62, 3.0], [s * 0.26, 0.86, 2.75]], (t) => 0.055 - t * 0.04, "#f6eedd", { n: 6 }); k.tube([[s * 0.16, 0.02, 4.08], [s * 0.5, 0.1, 4.0], [s * 0.85, -0.05, 3.5]], (t) => 0.025 - t * 0.02, b, { n: 8 }); for (const z of [2.2, -0.8]) k.tube([[s * 0.2, -0.15, z], [s * 0.45, -0.32, z - 0.1], [s * 0.42, -0.52, z + 0.12]], (t) => 0.08 - t * 0.04, c, { n: 5 }); for (let j = 0; j < 4; j++) k.petal(0.16, 0.5, "#ff5a3c", s * 0.2, 0.1, 3.2, { r: [-0.3 + j * 0.3, Math.PI - s * (0.4 + j * 0.2), 0] }); } } },
};
const tri = (a, b, c) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c], 3)); g.computeVertexNormals(); return g; };
const ribbon = (len, w, frill) => { const g = new THREE.PlaneGeometry(w, len, frill ? 2 : 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = 0.5 - p.getY(i) / len; p.setXYZ(i, p.getX(i) * (1 - t * 0.75) * (frill ? 1 + 0.35 * Math.sin(t * 30) : 1), -t * len, frill ? Math.sin(t * 22 + p.getX(i) * 30) * 0.05 : 0); } g.computeVertexNormals(); return g.toNonIndexed(); };
const shaped = (prof, seg = 18, rows = 22) => { const g = new THREE.SphereGeometry(1, seg, rows).rotateX(Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), q = Math.sqrt(Math.max(1e-6, 1 - z * z)), [w, h, y] = prof(z); p.setXYZ(i, (p.getX(i) / q) * w, (p.getY(i) / q) * h + (y || 0), p.getZ(i)); } g.computeVertexNormals(); return g.toNonIndexed(); };
let fG, wG;
const fishGeo = () => (fG ||= shaped((z) => { const t = (z + 1) / 2, w = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.75)), 0.75); return [w * 0.95 + 0.03, w + 0.06]; }));
const whaleGeo = () => (wG ||= (() => { const g = shaped((z) => { const t = (z + 1) / 2, w = t < 0.62 ? 0.07 + 0.43 * Math.pow(t / 0.62, 1.35) : 0.5 * Math.pow(Math.max(0, 1 - Math.pow((t - 0.62) / 0.38, 2.6)), 0.5); return [w, w * 0.92, (1 - t) * 0.12]; }, 22, 30); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 1.7 - 0.25); return g; })());

function beast(id) {
  const b = BEASTS[id], group = new THREE.Group(), r = rng(id.length * 77 + id.charCodeAt(0)), list = [], M = materials();
  const kinds = [];
  for (let i = 0; i < b.n; i++) {
    const v = i % 5; if (!kinds[v]) { kinds[v] = new Kit(id + v); b.make(kinds[v], v); }
    const o = assemble(kinds[v]);
    if (b.swim) o.traverse((m) => { if (m.isMesh && m.material !== M.glow) m.material = swimMat(b.swim, b.opts); });
    o.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; } });
    const s = b.s[0] + (b.s[1] - b.s[0]) * r(); o.scale.setScalar(s);
    group.add(o);
    // Bahn: gestauchte Ellipse, die von vorn gesehen meist hinter und über der Insel liegt
    list.push({ o, a: (i / b.n) * 6.283 + r() * 0.6, rx: 6.5 + r() * 4.5, rz: 3.5 + r() * 3.5, cz: -6.5 - r() * 3, h: b.h[0] + (b.h[1] - b.h[0]) * ((i + 0.5) / b.n), v: b.v * (0.75 + r() * 0.5) * (r() < 0.5 && !b.swim ? 1 : -1), p: r() * 6.28 });
  }
  const update = (t) => {
    for (const q of list) {
      const a = q.a + t * q.v, x = Math.cos(a) * q.rx, z = q.cz + Math.sin(a) * q.rz;
      let y = q.h + Math.sin(t * 0.5 + q.p) * (b.bob ?? 0.25);
      if (b.rise) { const H = b.h[1] + 3; y = ((q.h + t * b.rise * (1 + q.p * 0.1)) % H) - 1.5; }
      q.o.position.set(x, y, z);
      if (b.upright) q.o.rotation.y = b.spin ? t * b.spin : Math.sin(t * 0.2 + q.p) * 0.5;
      else if (b.spin) q.o.rotation.set(t * 0.2 + q.p, t * b.spin + q.p, 0);
      else { const s = Math.sign(q.v), dx = -Math.sin(a) * q.rx * s, dz = Math.cos(a) * q.rz * s; q.o.rotation.set(Math.sin(t * 0.4 + q.p) * 0.12, Math.atan2(dx, dz), Math.sin(t * 0.3 + q.p) * (b.tilt || 0.1)); }
    }
  };
  return { group, update };
}

/* ---------- Gestirne ---------- */
const ORB_F = /* glsl */ `
varying vec2 vP; uniform int uKind; uniform float uTime; uniform vec3 uCol,uSky; 
float h1(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
vec4 moon(vec2 p, float R, vec3 a, vec3 b, float seed){ float r=length(p); float m=smoothstep(R,R-.012,r); vec3 n=vec3(p/R,sqrt(max(0.,1.-dot(p,p)/(R*R)))); float l=clamp(dot(n,normalize(vec3(-.5,.45,.75))),0.,1.); float cr=0.; for(int i=0;i<7;i++){ vec2 q=vec2(h1(vec2(seed,float(i)))-.5,h1(vec2(float(i),seed+3.))-.5)*1.5*R; float cR=R*(.08+.16*h1(vec2(float(i)*3.,seed))); cr=max(cr,smoothstep(cR,cR*.8,length(p-q))); } vec3 c=mix(b,a,l)*(1.-cr*.13); return vec4(c,m); }
void main(){
  vec2 p=vP; float r=length(p); vec4 o=vec4(0.);
  if(uKind==1){ float core=smoothstep(.37,.355,r); float g=pow(max(0.,1.-r),2.6)*.75; float rays=.5+.5*sin(atan(p.y,p.x)*14.+uTime*.25); g+=pow(max(0.,1.-r),4.)*rays*.35; o=vec4(mix(uCol,vec3(1.,.99,.93),core),max(core,g)); }
  else if(uKind==2){ o=moon(p,.4,vec3(1.,.98,.92),vec3(.5,.56,.74),1.); float g=pow(max(0.,1.-r),3.)*.45; o=vec4(mix(vec3(.85,.9,1.),o.rgb,o.a),max(o.a,g)); }
  else if(uKind==3){ vec4 a=moon(p-vec2(-.18,.08),.36,vec3(1.,.9,.8),vec3(.6,.42,.5),2.); vec4 b=moon(p-vec2(.42,-.22),.17,vec3(.8,.95,1.),vec3(.3,.42,.65),5.); float g=pow(max(0.,1.-r),3.)*.35; o=vec4(mix(vec3(1.,.9,.9),a.rgb,a.a),max(a.a,g)); o=mix(o,vec4(b.rgb,1.),b.a); }
  else if(uKind==4){ float R=.34; vec2 q=mat2(.94,-.34,.34,.94)*p; float m=smoothstep(R,R-.01,r); float band=n2(vec2(q.y*22.,1.))*.5+n2(vec2(q.y*9.,q.x*2.+uTime*.05))*.5; vec3 n=vec3(p/R,sqrt(max(0.,1.-dot(p,p)/(R*R)))); float l=clamp(dot(n,normalize(vec3(-.6,.5,.6)))*1.1+.12,0.,1.); vec3 c=mix(vec3(.75,.42,.3),vec3(1.,.85,.62),band)*mix(vec3(.35,.2,.35),vec3(1.05),l); vec2 e=q*vec2(1.,4.2); float er=length(e); float rg=smoothstep(.5,.52,er)*smoothstep(.92,.9,er)*(.55+.45*step(.35,n2(vec2(er*38.,2.)))); vec3 rc=mix(vec3(.95,.8,.6),vec3(.7,.5,.45),n2(vec2(er*20.,5.))); float front=step(q.y,0.); o=vec4(c,m); float ra=rg*.92; if(front>.5||m<.5) o=vec4(mix(o.rgb,rc,ra),max(o.a,ra)); }
  else if(uKind==5){ float d=smoothstep(.335,.33,r); float a=atan(p.y,p.x); float cor=pow(max(0.,1.-(r-.33)*1.6),7.)*(.7+.5*n2(vec2(a*5.,uTime*.12))+.25*sin(a*9.+uTime*.1)); vec3 c=mix(vec3(1.,.75,.45),vec3(1.),smoothstep(.42,.33,r)); float bead=smoothstep(.09,.0,length(p-vec2(.235,.235))); o=vec4(mix(c,vec3(.015,.01,.02),d),max(d,clamp(cor,0.,1.)*step(.32,r))); o.rgb+=bead*vec3(1.,.95,.85); o.a=max(o.a,bead); }
  else if(uKind==6){ float R=.36; float m=smoothstep(R,R-.008,r); vec3 n=vec3(p/R,sqrt(max(0.,1.-dot(p,p)/(R*R)))); float lat=asin(clamp(n.y,-1.,1.)), lon=atan(n.x,n.z)+uTime*.25; vec2 g=vec2(lon*5.1*max(.25,cos(floor(lat*7.)/7.)),lat*7.); vec2 f=fract(g); float tile=step(.07,f.x)*step(.07,f.y); float v=h1(floor(g)+floor(uTime*1.2)*.0+floor(vec2(uTime*1.6,0.))); vec3 c=mix(vec3(.35,.3,.5),mix(vec3(1.,.5,.85),vec3(.45,.95,1.),h1(floor(g)+9.)),v)*(.55+.7*n.z); c=mix(vec3(.1),c+step(.93,v)*.9,tile); float rays=pow(max(0.,1.-r),2.)*max(0.,sin(atan(p.y,p.x)*8.+uTime*.5))*.4; o=vec4(mix(vec3(1.,.7,.95),c,m),max(m,rays)); float line=smoothstep(.006,.003,abs(p.x))*step(R-.01,p.y); o=mix(o,vec4(.8,.8,.9,1.),line); }
  else if(uKind==7){ float ay=.36*pow(max(0.,1.-pow(abs(p.x)/.82,2.)),.85); float open=ay*(1.-.96*pow(max(0.,sin(uTime*.33)),60.)); float m=smoothstep(0.,.012,open-abs(p.y)); vec2 look=vec2(sin(uTime*.4)*.14,sin(uTime*.27)*.04); float ir=length(p-look); vec3 w=mix(vec3(1.,.96,.93),vec3(.9,.7,.72),smoothstep(.25,.85,abs(p.x))); float a=atan(p.y-look.y,p.x-look.x); vec3 iris=mix(vec3(1.,.72,.2),vec3(.55,.12,.5),smoothstep(.06,.25,ir)+.2*sin(a*22.)*.5); vec3 c=mix(w,iris,smoothstep(.255,.245,ir)); c=mix(c,vec3(.03,.01,.05),smoothstep(.105,.095,ir)); c+=smoothstep(.05,.03,length(p-look-vec2(-.07,.08))); float lid=smoothstep(.045,.02,abs(abs(p.y)-open))*step(abs(p.x),.84); float g=pow(max(0.,1.-r),2.5)*.4; o=vec4(mix(uSky*.7+.3,c,m),max(m,g)); o=mix(o,vec4(.12,.04,.16,1.),lid*.9); }
  else if(uKind==8){ float a=atan(p.y,p.x); vec2 q=mat2(.97,.24,-.24,.97)*p; float hole=smoothstep(.225,.215,r); float e=length(q*vec2(1.,5.2)); float disk=smoothstep(.24,.34,e)*pow(max(0.,1.-smoothstep(.34,.95,e)),1.3); disk*=.6+.6*n2(vec2(e*16.-uTime*.6,atan(q.y*5.2,q.x)*2.+uTime*.9)); float lens=smoothstep(.215,.235,r)*pow(max(0.,1.-(r-.23)*5.5),2.); vec3 dc=mix(vec3(1.,.35,.1),vec3(1.,.95,.8),clamp(1.25-e*1.1,0.,1.)); dc*=1.+.55*(-q.x); float front=step(q.y,.0); float v=max(lens*.95,disk*(front>.5?1.:1.-hole)); o=vec4(mix(dc,vec3(1.,.9,.75),lens*.6),clamp(v,0.,1.)); float hv=hole*(1.-disk*front); o=mix(o,vec4(0.,0.,0.,1.),hv); float g=pow(max(0.,1.-r),2.5)*.25; o.a=max(o.a,g); }
  if(o.a<.004) discard; gl_FragColor=o;
  #include <colorspace_fragment>
}`;
const ORB_KIND = { keins: 0, sonne: 1, mond: 2, doppelmond: 3, ring: 4, finsternis: 5, disko: 6, auge: 7, loch: 8 };

/* ---------- Himmel ---------- */
export class Sky {
  constructor(scene) {
    this.scene = scene; this.group = new THREE.Group(); scene.add(this.group);
    this.cur = null; this.beasts = new Map(); this.flash = 0; this.nextBolt = 6;
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { uTime: U.time, uTop: { value: C("#2f7fd6") }, uMid: U.sky, uLow: U.low, uStars: { value: 0 }, uAurora: { value: 0 }, uRain: { value: 0 }, uMeteor: { value: 0 }, uFlash: { value: 0 } }, vertexShader: "varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }", fragmentShader: DOME_F }));
    this.dome.renderOrder = -10; this.dome.frustumCulled = false; this.group.add(this.dome);
    this.orb = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uKind: { value: 1 }, uTime: U.time, uCol: { value: C("#fff1d0") }, uSky: U.sky }, vertexShader: "varying vec2 vP; void main(){ vP=position.xy*2.; vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.); c.xy+=position.xy*vec2(length(modelMatrix[0].xyz)); gl_Position=projectionMatrix*c; }", fragmentShader: ORB_F }));
    this.orb.renderOrder = -9; this.orb.frustumCulled = false; this.group.add(this.orb);
    this.sunL = new THREE.DirectionalLight("#fff1d0", 2.4); this.sunL.position.set(-9, 13, 6.5); this.sunL.castShadow = true;
    this.sunL.shadow.mapSize.set(2048, 2048); this.sunL.shadow.bias = -0.0006; this.sunL.shadow.normalBias = 0.03; this.sunL.shadow.radius = 5;
    this.hemi = new THREE.HemisphereLight("#8fb8d8", "#7a9a5a", 1.6);
    scene.add(this.sunL, this.sunL.target, this.hemi);
    scene.fog = new THREE.Fog("#e3f3f5", 26, 85);
    this.clouds = this.makeClouds(); this.group.add(this.clouds);
    this.wx = null; this.target = null;
  }
  shadowRange(r) { const c = this.sunL.shadow.camera, d = r + 2.2; c.left = -d; c.right = d; c.top = d; c.bottom = -d; c.near = 1; c.far = 40; c.updateProjectionMatrix(); }
  makeClouds() {
    const n = 64, g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1), r = rng(21); g.index = q.index; g.setAttribute("position", q.attributes.position); g.setAttribute("uv", q.attributes.uv);
    const a = new Float32Array(n * 4), b = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const low = i < 46, R = low ? 15 + r() * 34 : 30 + r() * 24; a.set([r() * 6.283, low ? -6 - r() * 9 : 2.5 + r() * 9, R, (low ? 9 : 6) + r() * 9], i * 4); b.set([Math.floor(r() * 2), i / n], i * 2); }
    g.setAttribute("aP", new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute("aV", new THREE.InstancedBufferAttribute(b, 2)); g.instanceCount = n;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.time, uTex: { value: cloudTex() }, uCl: { value: C("#fff") }, uSky: U.sky, uLow: U.low, uAmt: { value: 1 }, uFlash: this.dome.material.uniforms.uFlash },
      vertexShader: "attribute vec4 aP; attribute vec2 aV; uniform float uTime,uAmt; varying vec2 vUv; varying float vA; void main(){ float a=aP.x+uTime*.006*(1.+aV.y); vec3 p=vec3(cos(a)*aP.z,aP.y+sin(uTime*.1+aP.x*5.)*.3,sin(a)*aP.z); vec4 mv=viewMatrix*vec4(p,1.); mv.xy+=position.xy*vec2(aP.w*1.5,aP.w*.8); vUv=vec2((uv.x+aV.x)*.5,uv.y); vA=(aP.y<0.? clamp(uAmt*1.2,.35,1.) : clamp(uAmt*1.4-aV.y*.9,0.,1.)); vA*=smoothstep(7.,14.,-mv.z); gl_Position=projectionMatrix*mv; }",
      fragmentShader: "uniform sampler2D uTex; uniform vec3 uCl,uSky,uLow; uniform float uFlash; varying vec2 vUv; varying float vA; void main(){ vec4 t=texture2D(uTex,vUv); vec3 c=mix(mix(uSky,uCl,.35),uCl,smoothstep(.5,.95,t.r)); c=mix(c,uLow,.18)+uFlash*.35; gl_FragColor=vec4(c,t.a*vA*.82);\n#include <colorspace_fragment>\n}" });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = -5; return mesh;
  }
  makeWeather(id) {
    if (this.wx) { this.group.remove(this.wx); this.wx.geometry.dispose(); this.wx.material.dispose(); this.wx = null; }
    const w = weatherOf(id); this.w = w; if (w.sh === undefined) return;
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1), r = rng(9); g.index = q.index; g.setAttribute("position", q.attributes.position);
    const s = new Float32Array(w.n * 4); for (let i = 0; i < s.length; i++) s[i] = r(); g.setAttribute("seed", new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = w.n;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: w.add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uTime: U.time, uV: { value: w.v }, uSway: { value: w.sway || 0 }, uSpin: { value: w.spin || 0 }, uWander: { value: w.wander || 0 }, uLow: { value: w.low ? 1 : 0 }, uVary: { value: w.vary || 0 }, uWindX: { value: w.wind }, uStreak: { value: w.sh === 0 ? 1 : 0 }, uR: { value: w.low ? 9 : 13 }, uSize: { value: new THREE.Vector2(...w.sz) }, uA: { value: w.a }, uShape: { value: w.sh }, uC0: { value: C(w.cols[0]) }, uC1: { value: C(w.cols[1]) }, uC2: { value: C(w.cols[2]) } }, vertexShader: WX_V, fragmentShader: WX_F });
    this.wx = new THREE.Mesh(g, m); this.wx.frustumCulled = false; this.wx.renderOrder = 6; this.group.add(this.wx);
  }
  /** Umgebung setzen. Farben gleiten weich hinüber, Wetter und Wesen wechseln sofort. */
  set(env, now = false) {
    const col = skyColors(env), w = weatherOf(env.weather), dim = (w.dim || 0) * clamp(env.power, 0.4, 1.5);
    if (this.weatherId !== env.weather) { this.weatherId = env.weather; this.makeWeather(env.weather); }
    if (this.wx) this.wx.geometry.instanceCount = Math.round(w.n * clamp(env.power, 0.15, 1));
    const dk = (h) => C(h).lerp(C("#5a6478").multiplyScalar(C(h).getHSL({}).l * 1.4 + 0.1), dim);
    const lum = C(col.mid).getHSL({}, THREE.SRGBColorSpace).l;
    this.target = { top: dk(col.top), mid: dk(col.mid), low: dk(col.low), sun: C(col.sun), amb: C(col.amb), cl: dk(col.cl), s: col.s * (1 - dim * 0.7), st: col.st * (1 - dim), night: clamp((col.st || 0) * 1.1 + (lum < 0.4 ? 0.35 : 0) + dim * 0.4, 0, 1), aurora: w.aurora ? env.power : 0, rain: w.rainbow ? clamp(env.power, 0, 1.3) : 0, meteor: w.meteors ? env.power : 0, clouds: w.clouds, fog: w.fog || 0, wind: w.wind * (0.5 + env.power * 0.5), ground: C(envDef("grass", env.grass).custom ? env.custom.grass : envDef("grass", env.grass).b) };
    const kind = ORB_KIND[env.orb] ?? 0; this.orb.visible = kind > 0; this.orb.material.uniforms.uKind.value = kind;
    const size = [0, 21, 17, 21, 26, 25, 18, 22, 26][kind]; this.orb.scale.setScalar(size); this.orb.position.set(kind === 6 ? -7 : -9.5, 7.8, -52);
    const want = new Set(env.floats); for (const [id, b] of this.beasts) if (!want.has(id)) { this.group.remove(b.group); this.beasts.delete(id); }
    for (const id of want) if (!this.beasts.has(id) && BEASTS[id]) { const b = beast(id); this.beasts.set(id, b); this.group.add(b.group); }
    if (!this.cur || now) { this.cur = Object.fromEntries(Object.entries(this.target).map(([k, v]) => [k, v.isColor ? v.clone() : v])); this.apply(); }
  }
  apply() {
    const c = this.cur, u = this.dome.material.uniforms;
    u.uTop.value.copy(c.top); U.sky.value.copy(c.mid); U.low.value.copy(c.low); u.uStars.value = c.st; u.uAurora.value = c.aurora; u.uRain.value = c.rain; u.uMeteor.value = c.meteor;
    this.sunL.color.copy(c.sun); this.sunL.intensity = 2.5 * c.s + this.flash * 2; this.hemi.color.copy(c.amb).lerp(C("#ffffff"), 0.38); this.hemi.groundColor.copy(c.ground).lerp(C("#ffffff"), 0.15); this.hemi.intensity = 1.05 + 0.55 * c.s + this.flash;
    this.scene.fog.color.copy(c.low).lerp(c.mid, 0.3); this.scene.fog.near = 30 - 18 * c.fog; this.scene.fog.far = 95 - 58 * c.fog;
    this.clouds.material.uniforms.uCl.value.copy(c.cl); this.clouds.material.uniforms.uAmt.value = c.clouds; this.orb.material.uniforms.uCol.value.copy(c.sun);
    U.night.value = c.night; U.wind.value = c.wind; u.uFlash.value = this.flash;
  }
  update(t, dt) {
    if (this.target) { const k = 1 - Math.exp(-dt * 3); for (const [n, v] of Object.entries(this.target)) if (v.isColor) this.cur[n].lerp(v, k); else this.cur[n] += (v - this.cur[n]) * k; }
    this.flash *= Math.exp(-dt * 7);
    if (this.w?.bolts && t > this.nextBolt) { this.flash = 1; this.bolt(); this.nextBolt = t + 4 + Math.random() * 8; }
    if (this.boltMesh) this.boltMesh.visible = this.flash > 0.25;
    this.apply(); for (const b of this.beasts.values()) b.update(t);
  }
  bolt() {
    if (this.boltMesh) { this.group.remove(this.boltMesh); this.boltMesh.geometry.dispose(); }
    const p = []; let x = (Math.random() - 0.5) * 16, y = 13; const seg = (x0, y0, x1, y1, w) => p.push(x0 - w, y0, -24, x0 + w, y0, -24, x1 + w * 0.7, y1, -24, x0 - w, y0, -24, x1 + w * 0.7, y1, -24, x1 - w * 0.7, y1, -24);
    while (y > -4) { const nx = x + (Math.random() - 0.5) * 2.2, ny = y - 0.8 - Math.random(); seg(x, y, nx, ny, 0.09); if (Math.random() < 0.25) { let bx = nx, by = ny; for (let i = 0; i < 4; i++) { const cx = bx + (Math.random() - 0.3) * 1.6, cy = by - 0.6; seg(bx, by, cx, cy, 0.04); bx = cx; by = cy; } } x = nx; y = ny; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); this.boltMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#f4f6ff", side: THREE.DoubleSide, toneMapped: false, fog: false })); this.group.add(this.boltMesh);
  }
}
