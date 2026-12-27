var P=(o,t,e)=>Math.max(t,Math.min(e,o)),d=(o,t,e)=>o+(t-o)*e,Go=o=>o*o*(3-2*o),g=(o,t,e)=>Go(P((e-o)/(t-o),0,1));function V(o){let t=o|0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,t|1);return i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.setAside=i=>{let a=V(t);return t=t+Math.imul(i,1831565813)|0,a},e}var ft=24,Dt=440,Wo=3e3;function _(o,t,e=-1/0,i=1/0,a=globalThis.location?.search){let n=new URLSearchParams(a).get(o),r=Number.parseFloat(n);return Number.isFinite(r)?P(r,e,i):t}var Q=(o,t=location.search)=>new URLSearchParams(t).has(o),Lt=o=>(o%ft+ft)%ft,tt=o=>o.getHours()+o.getMinutes()/60+o.getSeconds()/3600;function Ho(o,t,e,i=Dt){let a=Math.max(1,Math.round(t*e/i));return{width:Math.ceil(o*e/a),height:Math.ceil(t*e/a),cssPerPixel:a/e}}function Nt(o,t,e=()=>Dt){let i=()=>{let a=Ho(innerWidth,innerHeight,devicePixelRatio||1,e(innerWidth,innerHeight));o.style.width=`${a.width*a.cssPerPixel}px`,o.style.height=`${a.height*a.cssPerPixel}px`,t(a)};addEventListener("resize",i),i()}var mt=o=>o.metaKey||o.ctrlKey||o.altKey;function kt(o,t){o.addEventListener("pointermove",e=>o.classList.toggle("answers",!!t(e)))}function It(){Xo(),Bo(),addEventListener("keydown",o=>{o.code==="KeyF"&&!o.repeat&&!mt(o)&&Ko()})}function Xo(){let o,t=e=>{e?.type==="pointermove"&&e.movementX===0&&e.movementY===0||(clearTimeout(o),o=setTimeout(()=>document.body.classList.add("still"),Wo),document.body.classList.remove("still"))};for(let e of["pointermove","pointerdown","keydown","wheel"])addEventListener(e,t,{passive:!0});t()}var pt=()=>document.visibilityState==="visible"&&!document.documentElement.matches(".in-house:not(.entered)");function Bo(){let o=!1,t=null,e=async()=>{o=!0;try{t=await navigator.wakeLock.request("screen"),t.addEventListener("release",()=>{t=null})}catch{t=null}o=!1,t&&!pt()&&t.release()},i=()=>{pt()&&!t&&!o?e():!pt()&&t&&t.release()};document.addEventListener("visibilitychange",i),new MutationObserver(i).observe(document.documentElement,{attributeFilter:["class"]}),i()}function Ko(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}var F=24,dt=365,Yo=864e5,Ot=2027,Vo=1/15,$o=2,qo={from:20,until:4};var Ft=.01,Ct="real",zt="fast",Zo="held",jo=({from:o,until:t},e)=>e>=o||e<t;function wt(o){let t=Date.UTC(Ot,0,1);return Math.round((Date.UTC(Ot,o.getMonth(),o.getDate())-t)/Yo)+1}var Jo=o=>((o-1)%dt+dt)%dt+1,Qo=(o,t)=>(t-o+F)%F,xt=class{constructor({hour:t,fixedDay:e,pace:i,realDay:a}){this.hour=t,this.pace=i,this.fixedDay=e,this.day=e??a,this.realTime=null,this.nights=0}step(t,e,i){let a=i*F+e,n=(this.realTime??a)-a;this.realTime=a,this.day=this.fixedDay??i,this.pace===zt&&this.hurry(t),this.pace===Ct&&(n>Ft&&n<F&&(this.hour=e),this.catchUp(e,t))}hurry(t){this.advance(t*Vo*(jo(qo,this.hour)?$o:1))}catchUp(t,e){let i=Qo(this.hour,t);i>F-Ft||this.advance(Math.min(i,e*(1+i*1.6)))}advance(t){this.hour+=t,!(this.hour<F)&&(this.hour-=F,this.nights++)}};function Ut(o=null){let t=new Date,e=_("t",null),i=_("d",0),a=e===null?Ct:zt;return new xt({hour:Lt(e??tt(t)),fixedDay:i?Jo(i):o,pace:Q("hold")?Zo:a,realDay:wt(t)})}function Gt(o,t){let e=1e3/o-4,i=performance.now(),a=n=>{if(requestAnimationFrame(a),n-i<e)return;let r=(n-i)/1e3;i=n,t(r)};requestAnimationFrame(a)}var te=.7,ot=class{constructor(){this.isFlipped=!1,this.wantsLit=!1,this.share=0}press(t){this.isFlipped=!this.isFlipped,this.isFlipped&&(this.wantsLit=!t)}step(t,e){this.wantsLit===e&&(this.isFlipped=!1),this.share=P(this.share+(this.isFlipped?t:-t)/te,0,1)}};function Wt(){let o=new Set,t=(...e)=>Number(e.some(i=>o.has(i)));return addEventListener("keydown",e=>{mt(e)||o.add(e.code)}),addEventListener("keyup",e=>{o.delete(e.code),e.key==="Meta"&&o.clear()}),addEventListener("blur",()=>o.clear()),()=>t("ArrowRight","KeyD")-t("ArrowLeft","KeyA")}var Xt=`#version 300 es
precision highp float;
precision highp int;
`,Bt=`
float k2(vec2 p) {
p = fract(p * vec2(.1031, .1030));
p += dot(p, p.yx + 33.33);
return fract((p.x + p.y) * p.x);
}
float h3(vec2 p) {
vec2 i = floor(p), f = fract(p);
f *= f * (3. - 2. * f);
float p4 = mix(k2(i), k2(i + vec2(1, 0)), f.x);
float c1 = mix(k2(i + vec2(0, 1)), k2(i + 1.), f.x);
return mix(p4, c1, f.y);
}
float j3(vec2 s) {
return mod(s.x + 2. * mod(s.x + s.y, 2.), 4.) / 4. - .375;
}
`,oe=`#version 300 es
void main() {
vec2 h1 = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(h1 * 2. - 1., 0, 1);
}`;function Kt(o,t={}){let e=o.getContext("webgl2",{antialias:!1,alpha:!1,...t});if(!e)throw new Error("这个浏览器没有 WebGL2");return o.addEventListener("webglcontextlost",i=>i.preventDefault()),o.addEventListener("webglcontextrestored",()=>location.reload()),e.bindVertexArray(e.createVertexArray()),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e}function ee(o,t){let e=t.split(`
`);return o.replace(/ERROR: \d+:(\d+): (.*)/g,(i,a,n)=>`着色器第 ${a} 行：${n}
    ${(e[a-1]??"").trim()}`)}function Ht(o,t,e){let i=o.createShader(t);if(o.shaderSource(i,e),o.compileShader(i),!o.getShaderParameter(i,o.COMPILE_STATUS))throw new Error(ee(o.getShaderInfoLog(i)??"着色器没编过",e));return i}function Yt(o,t){let e=o.createProgram();if(o.attachShader(e,Ht(o,o.VERTEX_SHADER,oe)),o.attachShader(e,Ht(o,o.FRAGMENT_SHADER,t)),o.linkProgram(e),!o.getProgramParameter(e,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(e));let i={};return{program:e,at:n=>i[n]??=o.getUniformLocation(e,n)}}function $(o,t,e=o.TEXTURE_2D,i=o.NEAREST){let a=o.createTexture();o.activeTexture(o.TEXTURE0+t),o.bindTexture(e,a),o.texParameteri(e,o.TEXTURE_MIN_FILTER,i),o.texParameteri(e,o.TEXTURE_MAG_FILTER,i);for(let n of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T,o.TEXTURE_WRAP_R])o.texParameteri(e,n,o.CLAMP_TO_EDGE);return a}var ie=86400,Vt=o=>o%ie;function $t(o){o.drawArrays(o.TRIANGLES,0,3)}var ne=4,ae=300;async function re(o){let t=await fetch(o);if(!t.ok)throw new Error(`HTTP ${t.status}`);return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})}async function qt(o){for(let t=1;t<=ne;t++)try{return await re(o)}catch(e){console.warn("远山的图没载下来",e),await new Promise(i=>setTimeout(i,ae*t))}throw new Error("远山的图没载下来，过一会儿刷新试试")}function gt(o,t,e){$(o,t),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE,e)}var Zt=260,jt={least:.12,most:.62},se=90,le=7,et=class{constructor(t){this.fixed=t,this.time=Zt*.18,this.called=null,this.calledFor=0,this.share=t??this.usual()}usual(){let t=.5-.5*Math.cos(2*Math.PI*this.time/Zt);return d(jt.least,jt.most,g(.2,.9,t))}press(){this.called=(this.called??this.share)>.5?0:1,this.calledFor=0}step(t,{gloom:e}){this.time+=t,this.calledFor+=t,this.calledFor>se&&(this.called=null);let i=this.called??this.fixed??Math.max(this.usual(),e*.7);this.share+=(i-this.share)*(1-Math.exp(-t/le))}};var H=o=>o.split(" ").flatMap(t=>[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255));var T=Math.PI/180,to=15,q=35.377*T,ce=.249,oo=2.2,ue=23.999,Jt=o=>H(o).map(t=>t**oo),X=[[0,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.56],[3.6,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.58],[4.6,"0b0a18 262244 5e4668 b98088 f3cda8",.36,.74,.62,.7,.9,"b9aeb0",.6],[5.3,"1c0b12 5a1f22 a8483a e39a78 fbe6cb",.55,.9,.88,1,.6,"f7f1df",.6],[6.6,"1d141a 5a3c42 a87a68 e6c39a fcf3dc",.62,.93,.95,1,.1,"f7f1df",.55],[7.5,"191d28 485c69 8ea6a6 d8cfb2 fbf4e0",.61,.93,.97,.9,0,"e0a08a",.6],[8.6,"15212c 34566a 74a2b0 b9d6d2 f8f6e6",.6,.92,.98,.8,0,"c4503a",.44],[13.5,"14222e 2f5468 6a9db2 b0d3d6 f6f5e8",.58,.92,.99,.8,0,"c4503a",.38],[16.2,"1a1c2a 47495e 93858a dbb898 f9ecd2",.6,.92,.95,.9,.1,"c4503a",.46],[17.6,"1b0f1d 56293e a7555c e59f82 fbddb6",.52,.87,.88,1,.6,"f3e3cc",.54],[18.5,"150f22 3d2a4c 7d5572 c48f98 f3d6c6",.42,.76,.72,.8,.9,"d8c4c0",.56],[19.8,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.6]].map(([o,t,e,i,a,n,r,l,s])=>({time:o,ramp:Jt(t),zenith:e,horizon:i,cloud:a,shaft:n,glow:r,flag:Jt(l),cover:s})),he=["zenith","horizon","cloud","shaft","glow","cover"],Qt=[{tint:H("93ad6c 6a8f64 b2be8f 8ba566 8fa670 e2b4bd"),grass:.8,snow:.24,snowLine:2600,accent:.75,turf:.75,visible:38e3,cover:.02,air:[1,1,.985]},{tint:H("547f58 6f9663 9bb27a 6b935c 728f60 6f9663"),grass:1,snow:0,snowLine:5e3,accent:0,turf:1,visible:4e4,cover:.05,air:[.975,1,1.02]},{tint:H("b9583f d29a4e cbb576 c78f45 b97a45 a8433a"),grass:.9,snow:0,snowLine:5e3,accent:.8,turf:.92,visible:6e4,cover:-.06,air:[.985,1,1.015]},{tint:H("8b8078 727872 b8ad95 a08c70 94857a 8b8078"),grass:.34,snow:.95,snowLine:1050,accent:0,turf:.1,visible:7e4,cover:-.1,air:[.98,1,1.03]}],fe=["grass","snow","snowLine","accent","turf","visible","cover"],pe=2,eo=[125,206,303,356],it=[[-21,3],[69,3],[125,0],[161,1],[258,1],[303,2],[319,2],[344,3],[434,3]];function me(o){let t=2*Math.PI*(o-81)/364;return{declination:23.44*Math.sin(2*Math.PI*(o+284)/365),noonShift:(9.87*Math.sin(2*t)-7.53*Math.cos(t)-1.5*Math.sin(t))/60}}function vt(o){let t=it.findIndex((u,h)=>o>=u[0]&&o<it[h+1][0]),[e,i]=it[t],[a,n]=it[t+1],r=i===n?0:(o-e)/(a-e),l=Qt[i],s=Qt[n],c={...me(o),day:o};for(let u of fe)c[u]=d(l[u],s[u],r);return c.air=l.air.map((u,h)=>d(u,s.air[h],r)),c.tint=[...l.tint,...s.tint],c.turnShare=r,c.turnFromTop=n>=pe?1:0,c}var io=o=>12-ce-o.noonShift;function de(o,t){let e=io(t),i=Math.acos(-Math.tan(q)*Math.tan(t.declination*T))/T/to,a=e-i,n=e+i,r=[[0,0],[a-1.7,3.65],[a,5.35],[a+2.6,8.3],[e,11.7],[n-2.4,15.6],[n,18],[n+1.8,19.8],[24,24]],l=1;for(;o>r[l][0]&&l<r.length-1;)l++;let[s,c]=r[l-1],[u,h]=r[l];return c+(h-c)*(o-s)/(u-s)}function no(o,t){let e=P(de(o,t),0,ue),i=X.findIndex((s,c)=>e>=s.time&&e<(X[c+1]?.time??24)),a=X[i],n=X[i+1]??X[0],r=(e-a.time)/((X[i+1]?.time??24)-a.time),l={};for(let s of he)l[s]=d(a[s],n[s],r);for(let s of["ramp","flag"])l[s]=a[s].map((c,u)=>d(c,n[s][u],r)**(1/oo));return l.ramp=l.ramp.map((s,c)=>Math.min(1,s*t.air[c%3])),l.cover+=t.cover,l}function ao(o,t){let e=t.declination*T,i=(o-io(t))*to*T,a=Math.asin(Math.sin(q)*Math.sin(e)+Math.cos(q)*Math.cos(e)*Math.cos(i)),n=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(q)-Math.tan(e)*Math.cos(q));return{alt:a/T,az:(n/T+180+360)%360}}var Et=[[128,126,122],[150,112,78],[66,92,74],[226,224,214],[70,74,84],[176,78,58],[186,160,104],[104,84,74],[92,116,146],[222,160,88],[126,156,84],[214,164,72]],p={grey:0,wood:1,pine:2,white:3,dark:4,red:5,straw:6,bark:7,blue:8,orange:9,leaf:10,gold:11},x={solid:255,top:200,lamp:128,ahead:100},B=class{constructor(t,e){this.resize(t,e),this.originX=0,this.originY=0,this.far=0}from(t,e){let i=Object.create(this);return i.originX=this.originX+t,i.originY=this.originY+e,i}resize(t,e){this.width=t,this.height=e,this.data=new Uint8Array(t*e*4)}clear(){this.data.fill(0)}dot(t,e,i,a,n=x.solid){let r=Math.floor(t+this.originX),l=Math.floor(e+this.originY);if(r<0||l<0||r>=this.width||l>=this.height)return;let s=(l*this.width+r)*4;this.data[s]=Math.max(0,Math.min(255,i*255)),this.data[s+1]=a,this.data[s+2]=this.far*255,this.data[s+3]=n}isEmpty(t,e){let[i,a]=[Math.floor(t+this.originX),Math.floor(e+this.originY)];return i<0||a<0||i>=this.width||a>=this.height?!0:this.data[(a*this.width+i)*4+3]===0}rect(t,e,i,a,n,r,l){for(let s=0;s<a;s++)for(let c=0;c<i;c++)this.dot(t+c,e+s,n,r,l)}line(t,e,i,a,n,r,l=1,s=x.solid){let c=Math.max(1,Math.ceil(Math.max(Math.abs(i-t),Math.abs(a-e))));for(let u=0;u<=c;u++){let h=u/c,f=Math.max(1,Math.round(typeof l=="function"?l(h):l)),m=Math.round(t+(i-t)*h-(f-1)/2),v=Math.round(e+(a-e)*h-(f-1)/2);this.rect(m,v,f,f,typeof n=="function"?n(h):n,r,s)}}quad(t,e,i,a){let n=t.map(([,r])=>r);for(let r=Math.floor(Math.min(...n));r<=Math.max(...n);r++){let l=[];if(t.forEach(([h,f],m)=>{let[v,A]=t[(m+1)%t.length];(f<=r&&A>r||A<=r&&f>r)&&l.push(h+(v-h)*(r-f)/(A-f))}),l.length<2)continue;let[s,c]=[Math.min(...l),Math.max(...l)],u=(r-Math.min(...n))/(Math.max(...n)-Math.min(...n)||1);for(let h=Math.round(s);h<Math.round(c);h++)this.dot(h,r,typeof e=="function"?e((h-s)/(c-s||1),u):e,i,a)}}};var xe="https://api.open-meteo.com/v1/forecast?latitude=35.36&longitude=138.73&elevation=1000&current=weather_code,cloud_cover",we=6e3,ro=1200*1e3,so="fuji-weather",[ge,ve,Ee,Se]=[0,1,2,3],Z=(o,t,e)=>o>=t&&o<=e;function Ae({weather_code:o,cloud_cover:t}){let e=Z(o,71,77)||Z(o,85,86),i=Z(o,51,67)||Z(o,80,82)||o>=95,a=o===3||Z(o,45,48);return{choice:e?Se:i?Ee:a?ve:ge,cover:t/100}}function Me(){try{let{at:o,weather:t}=JSON.parse(sessionStorage.getItem(so));return Date.now()-o<ro?t:null}catch{return null}}function ye(o){try{sessionStorage.setItem(so,JSON.stringify({at:Date.now(),weather:o}))}catch{}}async function Pe(){let o=Me();if(o)return o;try{let t=await fetch(xe,{signal:AbortSignal.timeout(we),credentials:"omit",referrerPolicy:"no-referrer"});if(!t.ok)return null;let e=Ae((await t.json()).current);return Number.isFinite(e.cover)?(ye(e),e):null}catch{return null}}async function St(o,t=()=>{}){if(["t","d","s","w"].some(n=>Q(n)))return;let e=o.want,i=await Pe();if(o.want!==e)return;i&&(o.pick(i.choice),t(i.cover));let a=o.want;setTimeout(()=>o.want===a&&St(o,t),ro)}var L=11,C=14,K=6,Te=`
precision highp usampler2D;
uniform sampler2D uLand, uPaint;    
uniform usampler2D uFront, uMoving; 
uniform vec2 uSize, uFrontSize;     
uniform vec2 uFrontCorner;          
uniform float uPan, uHorizon, uUpRows;  
uniform float uFrom, uNear, uFar, uEye;     
uniform vec3 uPeak;                 
uniform float uTime, uClock, uWind; 
uniform vec2 uDrift;                
uniform vec3 uRamp[5];
uniform float uZenith, uSkyline, uCloud, uCover, uGlow, uLamp; 
uniform vec3 uSun;                  
uniform vec4 uDiscs[2];
uniform float uDay, uNight, uBurn;  
uniform vec2 uBurnAt;               
uniform vec3 uTint[12];
uniform float uAccent, uSnowLine, uTurnShare, uTurnFromTop, uVisible, uBare;
uniform float uGloom, uFog, uMist, uWet, uFall, uSnowy, uFresh;
uniform float uCap, uLitShare;      
uniform vec3 uRings[${K}];      
out vec4 outColor;
`,Re=`
const int m0 = 0, e0 = 1, d0 = 2, b0 = 3, h0 = 4, l0 = 5, o0 = 6, p0 = 7, g0 = 8, a0 = 9, k0 = 10;
const float i0 = ${L}., PX_PER_ELEVATION = ${C}.;
const uint n0 = ${x.top}u, LAMP = ${x.lamp}u, AHEAD = ${x.ahead}u;
const vec3 c0[${Et.length}] = vec3[](${Et.map(o=>`vec3(${o.map(t=>(t/255).toFixed(3))})`).join(", ")});
struct j0 {
float s4;   
vec3 n4;     
float t0;  
vec3 y2;    
float a3;     
};
float c3(vec3 c) {
return dot(c, vec3(.30, .59, .11));
}
vec3 ramp(float s4) {
s4 = clamp(s4, 0., 1.) * 4.;
int i = min(int(s4), 3);
return mix(uRamp[i], uRamp[i + 1], s4 - float(i));
}
vec3 r1(vec3 c, vec3 n4, float t0) {
vec3 y2 = ramp(.86);
t0 *= 1. - .55 * smoothstep(.58, .95, c3(c));
return mix(c, n4 / max(c3(n4), .02) * c3(c) * mix(vec3(1), y2 / c3(y2), .75), t0);
}
vec3 a4(int i, float m4) {
return mix(uTint[i], uTint[i + 6], smoothstep(m4 - .1, m4 + .1, uTurnShare * 1.2 - .1));
}
float y0(float px) {
return radians(uFrom + px / i0);
}
float g1(vec2 p) {
return h3(p) * .5 + h3(p * 2.03 + 7.) * .27 + h3(p * 4.1 + 3.) * .15 + h3(p * 8.3) * .08;
}
`,be=`
vec2 n2(float px, float w3) {
float x0 = y0(px), w0 = 1. / (tan(radians(max(w3, 0.))) + .085);
vec2 w = vec2(sin(x0), cos(x0)) * w0 * .62 + vec2(uClock * 1.7 + 4.2, uClock * .5 + 1.3);
float c4 = g1(w * vec2(1., 1.5));
float s1 = mix(.76, .34, clamp(uCover, 0., 1.)), l4 = smoothstep(s1, s1 + .26, c4);
vec2 i4 = vec2(sin(uSun.x), cos(uSun.x)) * .22;
float d4 = clamp((c4 - g1((w + i4) * vec2(1., 1.5))) * 4., -1., 1.);
return vec2(l4 * smoothstep(.2, 2.6, w3), d4);
}
vec2 d1(float px, float w3) {
float x = tan((px - uPeak.x) / i0 * .0174533) * uPeak.y;
float z = uEye + uPeak.y * tan(radians(w3)) + uPeak.y * uPeak.y / 1.46e7;
if (z < 2700. || uCap <= 0. || abs(x) > 14000.) return vec2(0);
float f2 = max(3776. - z, 0.) * 1.55 + 900. + 700. * uCap, v0 = x / f2, l4 = 0., y2 = 0.;
if (abs(v0) < 1.) {
float q4 = asin(v0);
float n = g1(vec2(q4 * 1.5 - uTime * .035, (z - v0 * v0 * 260.) / 330. + uTime * .012));
float a1 = 3830. + 120. * uCap, p4 = max(a1 + 60., 4170. + 330. * uCap - 420. * v0 * v0);
float v2 = 1. - smoothstep(a1, p4, z + (n - .5) * 160.);
float g4 = smoothstep(2900., 3500., z + (n - .5) * 900. - (1. - uCap) * 620.);
l4 = v2 * g4 * smoothstep(.30, .52, n + uCap * .34 - .12) * (1. - smoothstep(.72, 1., abs(v0)));
y2 = (z - 3560.) / 700. + (n - .5) * .9;
}
if (x > 0.) {  
float r0 = x / 9000., x2 = 3640. + 420. * r0 - 200. * r0 * r0;
float n = g1(vec2((x - uTime * 95.) / 1500., z / 420. + r0 * 2. - uTime * .01));
float b1 = 1. - smoothstep(.35, 1., abs(z - x2) / (170. + 620. * r0) + (n - .5) * 1.5);
float j4 = b1 * smoothstep(-.02, .10, r0) * (1. - smoothstep(.45, 1.25, r0 + (n - .5) * .5));
j4 *= smoothstep(.34, .56, n + uCap * .22);
if (j4 > l4) y2 = (z - x2) / 500. + (n - .5);
l4 = max(l4, j4);
}
return vec2(clamp(l4 * smoothstep(0., .25, uCap), 0., 1.), clamp(y2, -1., 1.));
}
void q0(inout j0 s3, float px, float l4, float y2) {
float g3 = exp(-pow((px - uBurnAt.x) / uBurnAt.y, 2.));
float u3 = clamp(uBurn * g3 * l4 * (.55 + .45 * y2) * 1.25, 0., .9);
if (u3 <= s3.a3) return;  
s3.y2 = mix(vec3(.84, .30, .26), vec3(1., .60, .30), clamp(.45 + y2 * .55, 0., 1.));
s3.a3 = u3;
}
j0 h4(float px, float y3) {
j0 s3 = j0(0., vec3(.5), 0., vec3(0), 0.);
float w3 = -y3 / PX_PER_ELEVATION;
float v = mix(uSkyline, uZenith, pow(clamp(w3 / 15., 0., 1.), .72));
float k1 = 0.;
for (int i = 0; i < 2; i++) {
vec2 w0 = vec2(px, y3) - uDiscs[i].xy;
float r = length(w0);
k1 = max(k1, step(r, uDiscs[i].z));
v += uDiscs[i].w * (.17 * exp(-r / 70.) + .06 * exp(-abs(w0.y) / 30. - abs(w0.x) / 300.));
}
vec2 cloud = n2(px, w3);
bool r2 = uNight > 0. && uGloom < .6 && k2(floor(vec2(px, y3)) + 7.) > .9972;
if (r2) v += uNight * .5 * k2(floor(vec2(px, y3)) + 1.) * (1. - cloud.x);
if (k1 > .5 && uGloom < .55) {
s3.y2 = vec3(1., .97, .88);
s3.a3 = 1. - cloud.x * .8;
}
float b1 = mix(uCloud - .05 - .17 * cloud.x, uCloud, .5 + .5 * cloud.y);
b1 = mix(b1, v + .06 - .12 * cloud.x, .35 * uDay + .6 * uNight + uGloom * .25);
s3.s4 = mix(v, b1, cloud.x * mix(.82, .95, uGloom));
q0(s3, px, cloud.x, cloud.y);
return s3;
}
`,_e=`
vec4 t2(vec2 p) {
ivec2 f4 = textureSize(uLand, 0);
int y3 = int(floor(p.y + uUpRows));
if (y3 < 0) return vec4(0);
return texelFetch(uLand, ivec2(clamp(int(floor(p.x)), 0, f4.x - 1), min(y3, f4.y - 1)), 0) * 255.;
}
vec3 l3(vec2 p) {
ivec2 f4 = textureSize(uPaint, 0);
return texelFetch(uPaint, ivec2(clamp(int(floor(p.x)), 0, f4.x - 1), clamp(int(floor(p.y + uUpRows)), 0, f4.y - 1)), 0).rgb;
}
float l1(vec4 land, float b2) {
return uNear * exp((land.r - 1. + b2) / 254. * log(uFar / uNear));
}
float d3(vec2 w, float s0, vec3 i3) {
vec2 c2 = w - uPeak.y * vec2(sin(uPeak.z), cos(uPeak.z));
float u0 = atan(c2.x, c2.y);
float i2 = h3(vec2(u0 * 26., s0 / 900.)) * .6 + h3(vec2(u0 * 61., s0 / 500. + 4.)) * .4;
float z2 = s0 - uSnowLine + (i2 - .5) * 1150. + i3.x * 160.;
return smoothstep(-70., 130., z2);
}
void m3(inout j0 s3, int s2, vec2 p, float m1, vec3 i3, float t1) {
float x0 = y0(p.x), l2 = 1. - exp(-m1 / (uVisible * .62)), f1 = 1. - l2;
float s0 = uEye + m1 * tan(radians(-p.y / PX_PER_ELEVATION)) + m1 * m1 / 1.46e7;
vec2 w = m1 * vec2(sin(x0), cos(x0));
float o3 = h3(w / 1300.), p3 = h3(w / 330. + 9.), q3 = h3(w / vec2(90., 140.) + 5.);
float v = mix(uZenith * .46 + .05, uSkyline - .06, l2) + (t1 - .42) * .40 * f1 * uSun.z;
v += (i3.x * -.06 + (p3 - .5) * .06 + (q3 - .5) * .05) * f1;
float m2 = clamp((s0 - 900.) / 1300., 0., 1.);
float r4 = clamp(mix(m2, 1. - m2, uTurnFromTop) * .5 + o3 * .3 + (p3 - .5) * .5 + .1, 0., 1.);
vec3 n4 = mix(a4(0, r4), a4(1, r4), smoothstep(.36, .66, o3 * .6 + p3 * .4));
n4 = mix(n4, vec3(.38, .42, .40), smoothstep(.42, .62, h3(w / 700. + 31.)) * .7);  
if (s2 != e0) n4 = mix(a4(2, r4), n4, smoothstep(.40, .62, o3) * .75);
n4 = mix(n4, vec3(.44, .46, .42), .30);  
float z0 = smoothstep(2150., 2650., s0 + (p3 - .5) * 500.);  
n4 = mix(n4, vec3(.44, .39, .41), z0);
v += z0 * .02;
float accent = uAccent * smoothstep(1250., 1000., s0) * smoothstep(.62, .76, h3(w / 420. + 17.));
n4 = mix(n4, a4(5, r4), accent);
float snow = max(d3(w, s0, i3), uFresh * smoothstep(.35, .7, q3 * .5 + uFresh * .6));
float v4 = uCloud - .15 + .07 * uDay * (1. - uGloom) + (t1 - .4) * .42 * uSun.z + (q3 - .5) * .05;
s3.s4 = mix(v, mix(v4, uSkyline, l2 * .5), snow * .92);
s3.n4 = n4;
s3.t0 = .85 * (1. - l2 * .7) * (1. - snow * .9);
if (s2 == h0 && uNight > .02) {
float i1 = .10 * smoothstep(.4, .7, h3(floor(p) * .06));
if (k2(floor(p) + 3.) > .88 - i1) {
s3.y2 = vec3(1., .74, .42);
s3.a3 = uNight * uLitShare * (.45 + .4 * k2(floor(p) + 9.));
}
}
}
bool q2(vec3 paint) {
return paint.r < uLitShare;
}
void n3(inout j0 s3, int s2, vec2 p, float m1, vec3 i3, float t1, vec3 paint) {
vec3 k3 = paint;
float t0 = .74, h2 = k2(floor(p)) - .5, o4 = c3(paint);
float x0 = y0(p.x), r4 = clamp(paint.r * .8 + .1, 0., 1.);
vec2 w = m1 * vec2(sin(x0), cos(x0));
bool o2 = s2 == b0 || s2 == l0 || s2 == g0 || s2 == a0 || s2 == e0;
if (s2 == p0) {
k3 = vec3(.40, .47, .54);
o4 = .24 + .16 * paint.r + .10 * step(.72, paint.r);
} else if (s2 == g0) {
k3 = vec3(.36, .42, .36);
o4 = .19 + .15 * paint.g + h2 * .07;
t0 = .7;
} else if (s2 == a0) {
k3 = mix(a4(0, r4), a4(1, r4), step(.5, fract(paint.r * 7.3)));
o4 = .30 + .20 * paint.g + h2 * mix(.08, .20, uBare);
o4 += uBare * .06 * paint.g;
if (fract(paint.r * 13.7) < .18 * uAccent) {
k3 = a4(5, r4);
o4 += (c3(k3) - .55) * .6;
}
t0 = .82;
} else if (s2 == b0 || s2 == e0) {
float t3 = h3(w / 26.), x1 = h3(w / 7.);
k3 = mix(a4(2, t3), vec3(.55, .53, .50), smoothstep(.45, .7, t3) * .7);
o4 = .46 + (t3 - .5) * .18 + (x1 - .5) * .10 + h2 * .04;
} else if (s2 == k0) {
k3 = vec3(.52, .52, .54);
o4 = .47 + h2 * .04;
t0 = .5;
} else {
o4 += h2 * .025;
}
float w2 = mix(.30, 1., max(uDay, uNight * .55));
float v = mix(.05, .70, o4) * mix(.62, 1., w2) + (t1 - .34) * mix(.20, .42, o4) * uSun.z;
v -= .05 * (1. - paint.b) * float(s2 == g0 || s2 == a0);  
if (s2 == o0) v -= .05 * (1. - uSun.z);
v -= uWet * .05;
if (s2 == k0) v += uWet * .10 * uSkyline;
float snow = 0.;
if (o2) snow = smoothstep(.12, .5, uFresh + (h3(w / 5.) - .5) * .35) * mix(.55, 1., smoothstep(.2, .8, i3.z));
v = mix(v, uCloud - .12 + (t1 - .4) * .3 * uSun.z, snow * .9);
float l2 = 1. - exp(-m1 / mix(10500., 2600., uFog));
s3.s4 = mix(v, uSkyline - .07, l2);
s3.n4 = k3;
s3.t0 = t0 * (1. - l2 * .8) * (1. - snow * .85);
if (s2 == p0 && q2(paint)) {
s3.y2 = mix(vec3(1., .72, .38), vec3(1., .90, .72), step(.6, fract(paint.r * 31.)));
s3.a3 = uGlow * .92;
}
if (s2 == k0 && uNight > .02 && k2(floor(p / vec2(2., 1.)) + 21.) > .984) {
s3.y2 = vec3(1., .84, .60);
s3.a3 = uNight * .8;
}
}
float w4(vec2 p) {
float glow = 0.;
for (int i = 0; i < 8; i++) {
float u0 = float(i) * .7854, w1 = i % 2 == 0 ? 1.5 : 3.2;
vec2 q = p + vec2(cos(u0), sin(u0)) * w1;
if ((int(t2(q).b + .5) & 15) == p0 && q2(l3(q))) glow += i % 2 == 0 ? .15 : .07;
}
return min(glow, .5);
}
j0 z3(vec2 p) {
vec4 land = t2(p);
int s2 = int(land.b + .5) & 15;
j0 s3;
if (s2 == m0) s3 = h4(p.x, p.y);
else {
s3 = j0(0., vec3(.5), 0., vec3(0), 0.);
vec3 paint = l3(p);
bool p2 = s2 <= h0 || s2 == k0;
float m1 = l1(land, p2 ? paint.r : 0.), x0 = y0(p.x);
vec3 i3 = vec3((land.g - 128.) / 127., (floor((land.b + .5) / 16.) - 8.) / 7.5, 0.);
i3.z = sqrt(max(0., 1. - dot(i3.xy, i3.xy)));
float q4 = uSun.x - x0, w2 = cos(uSun.y);
float t1 = max(0., dot(i3, vec3(sin(q4) * w2, -cos(q4) * w2, sin(uSun.y))));
if (s2 == h0 || (s2 == e0 || s2 == b0) && m1 > 3000.) m3(s3, s2, p, m1, i3, t1);
else n3(s3, s2, p, m1, i3, t1, paint);
float a2 = uMist * smoothstep(1500., 9000., m1) * smoothstep(-62., -6., p.y) * smoothstep(.30, .62, g1(vec2(p.x * .008 - uTime * .004, p.y * .05)) + .16);
s3.s4 = mix(s3.s4, uCloud - .05, a2);
s3.t0 *= 1. - a2;
}
vec2 cap = d1(p.x, -p.y / PX_PER_ELEVATION);
if (cap.x > 0. && (s2 == m0 || l1(land, 0.) > uPeak.y * .72)) {
float b1 = uCloud - .13 + cap.y * .13 * max(uDay, .4) - .05 * uGloom;
s3.s4 = mix(s3.s4, b1, cap.x * .95);
s3.t0 *= 1. - cap.x;
s3.a3 *= 1. - cap.x;
q0(s3, p.x, cap.x, cap.y);
}
return s3;
}
`,De=`
j0 t4(vec2 p) {
float n1 = p.y, g3 = clamp(n1 / 260., 0., 1.);
vec2 u4 = vec2((p.x - uPeak.x) / (6. + n1 * .34), n1 / (1. + n1 * .022) - uTime * 1.3);
float n = h3(u4), m = h3(u4 * vec2(.45, .8) + 11.);
float v3 = 0.;
for (int i = 0; i < ${K}; i++) {
if (uRings[i].z < 0.) continue;
float z1 = clamp(uRings[i].y / 330., .10, .6);
float r = length((p - uRings[i].xy) * vec2(1., 1. / z1)), wide = uRings[i].z * (16. + 46. * z1);
v3 += sin((r - wide) * .8) * exp(-pow((r - wide) / 7., 2.)) * exp(-uRings[i].z * .55);
}
float j2 = smoothstep(.50, .70, g1(vec2(p.x * .0045 + uDrift.x, n1 * .022)) + (uWind - 1.) * .12) * smoothstep(0., 40., n1);
float x3 = mix(.35, 1.4, j2) * min(uWind, 1.8);
vec2 b4 = vec2(p.x + (m - .5) * (1. + g3 * 7.) * x3 + v3 * 5., -n1 + (n - .5) * (1.5 + g3 * 20.) * x3 + v3 * 9.);
b4.y = min(b4.y, -1.);
j0 s3 = z3(b4);
float j1 = smoothstep(0., 300., n1);
float b1 = mix(uZenith * .62, uSkyline * .52, .35);
s3.s4 = mix(s3.s4 - .035, b1, .10 + .34 * j1);
s3.s4 = mix(s3.s4, mix(uSkyline, uZenith, .45) - .03, j2 * .42);
s3.s4 += (n - .5) * .07 * x3 * smoothstep(3., 60., n1) + v3 * .16;
s3.n4 = mix(s3.n4, vec3(.40, .53, .60), .35 + .3 * j1);
s3.t0 = max(s3.t0 * .8, .34);
s3.a3 *= mix(.72, .42, j1);
for (int i = 0; i < 2; i++) {
float r3 = exp(-pow((p.x - uDiscs[i].x) / (10. + n1 * .22), 2.)) * uDiscs[i].w * smoothstep(40., -14., uDiscs[i].y);
float g2 = h3(vec2(p.x / (2.5 + n1 * .05), n1 / (.8 + n1 * .006) - uTime * 2.2));
s3.s4 += r3 * smoothstep(.52, .72, g2) * .34;
}
s3.s4 = mix(s3.s4, uCloud - .06, uMist * .7 * exp(-n1 / 26.) * smoothstep(.3, .6, g1(vec2(p.x * .006 + uTime * .006, 3.)) + .1));
if (uFall * (1. - uSnowy) > .1 && k2(floor(vec2(p.x / (1. + g3 * 2.), n1)) + floor(uTime * 8.) * 3.1) > 1. - .022 * uFall) s3.s4 += .05 + .06 * g3;
return s3;
}
`,Le=`
float u1(vec2 s) {
float t0 = 0.;
for (int i = 0; i < 3; i++) {
float u2 = float(i), f4 = 1. - u2 * .24;
vec2 p = s + vec2(uPan * f4, 0.);
if (uSnowy < 1.) {
float x = floor(p.x - p.y * (.06 + uWind * .06)), b3 = 64. * f4;
float y = (p.y - uTime * 430. * f4) / b3 + k2(vec2(x, u2 * 7. + 1.)) * 9.;
t0 += step(k2(vec2(x, floor(y) + u2 * 31.)), .06 * uFall * (1. - uSnowy)) * step(fract(y), .24) * (.8 - .2 * u2);
}
if (uSnowy > 0.) {
float e1 = 17. * f4;
vec2 r = (p - vec2(uDrift.y + sin(uTime * .7 + u2 * 2.) * 9., uTime * 30. * f4)) / e1, k = floor(r);
vec2 y1 = vec2(k2(k + u2 * 13.), k2(k + u2 * 13. + 5.)) * .7 + .15;
t0 += step(length((fract(r) - y1) * e1), 1.25 - .35 * u2) * step(k2(k + u2 * 17. + 9.), .62 * uFall * uSnowy) * 1.4;
}
}
return min(t0, 1.4);
}
uvec4 e2(vec2 s) {
ivec2 e1 = ivec2(floor(s + uFrontCorner));
if (e1.x < 0 || e1.y < 0 || e1.x >= int(uFrontSize.x) || e1.y >= int(uFrontSize.y)) return uvec4(0);
return texelFetch(uFront, e1, 0);
}
j0 p1(uvec4 k4) {
j0 s3 = j0(0., c0[int(k4.g)], .80, vec3(0), 0.);
float o4 = float(k4.r) / 255., w1 = float(k4.b) / 255.;
float v = mix(.02, .78, o4) * mix(.60, 1., max(uDay, uNight * .3)) + (o4 - .3) * .10 * uSun.z;
v += .10 * smoothstep(.80, 1., o4) * uSkyline;  
if (k4.a == n0) {
v += .05 * uSun.z;
v = mix(v, uCloud - .10, smoothstep(.15, .6, uFresh));
s3.t0 *= 1. - smoothstep(.15, .6, uFresh);
}
if (k4.a == LAMP) {
s3.y2 = vec3(1., .76, .42);
s3.a3 = uLamp;
}
s3.s4 = mix(v, uSkyline - .07, w1);
s3.t0 *= 1. - w1 * .8;
return s3;
}
`,Ne=`
const float f0 = 48.;  
void main() {
vec2 s = floor(vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y)) + .5;
vec2 p = vec2(s.x + uPan, s.y - uHorizon);
uvec4 f3 = texelFetch(uMoving, ivec2(s), 0), d2 = e2(s);
uvec4 o1 = d2.a == 0u || f3.a == AHEAD ? f3 : d2;  
j0 s3;
float glow = 0.;
if (o1.a > 0u) s3 = p1(o1);
else if ((int(t2(p).b + .5) & 15) == d0) s3 = t4(p);
else {
s3 = z3(p);
if (uGlow > .05 && p.y > -30.) glow = w4(p) * uGlow;
}
if (uFall > .01) {
float q1 = u1(s);
s3.s4 = mix(s3.s4, mix(uSkyline, uCloud, uSnowy) + .03, q1 * mix(.26, .62, uSnowy));
s3.t0 *= 1. - min(q1, 1.) * .5;
}
s3.s4 = floor(s3.s4 * f0 + .5 + j3(s) * .7) / f0;
vec3 c = r1(ramp(s3.s4), s3.n4, s3.t0 * (1. - uNight * .45));
c = mix(c, pow(c, vec3(.80)), uNight);
c += vec3(1., .62, .28) * glow;
c = mix(c, s3.y2, clamp(s3.a3, 0., 1.));
outColor = vec4(c, 1);
}
`,lo=Xt+Te+Bt+Re+be+_e+De+Le+Ne;var co={radius:9,fade:[-9,0],strength:1},ke={radius:7,fade:[0,7],strength:.6},Pt=-1.5,Ie=[Pt,5],Oe=[-Pt,9],Fe=.55,At={from:[-7,-2.2],to:[1.5,6],wide:520},Ce=o=>(o+180)%360,Mt=[[1,2250],[50,1950],[100,2250],[135,2750],[165,3300],[185,4600],[265,4600],[280,3450],[320,2850],[345,2500],[366,2250]];function uo(o){let t=Math.max(1,Mt.findIndex(([r])=>r>=o)),[[e,i],[a,n]]=[Mt[t-1],Mt[t]];return d(i,n,(o-e)/(a-e))}function ho(o,t,e){let i=ao(t,e),a={alt:-i.alt,az:Ce(i.az)},n=({alt:s,az:c},{radius:u,fade:h,strength:f})=>({x:((c-o.from+540)%360-180)*L,y:-s*C,radius:u,halo:g(...h,s)*f}),r=i.alt>Pt,l=r?i:a;return{light:[l.az*T,Math.max(2,l.alt)*T,g(...r?Ie:Oe,l.alt)*(r?1:Fe)],lit:1,discs:[n(i,co),n(a,ke)],day:g(-4,12,i.alt),night:1-g(-10,-4,i.alt),burn:g(...At.from,i.alt)*(1-g(...At.to,i.alt)),burnAt:[n(i,co).x,At.wide]}}var yt=[[0,.16],[3,.07],[5,.12],[6.5,.4],[9,.3],[15,.35],[17.5,.62],[21,.7],[22.5,.45],[24,.16]];function fo(o){let t=Math.max(1,yt.findIndex(([r])=>r>=o)),[[e,i],[a,n]]=[yt[t-1],yt[t]];return d(i,n,(o-e)/(a-e))}var z={uLand:0,uPaint:1,uFront:2,uMoving:3};function po(o,{width:t,height:e,data:i}){o.texImage2D(o.TEXTURE_2D,0,o.RGBA8UI,t,e,0,o.RGBA_INTEGER,o.UNSIGNED_BYTE,i)}var nt=class{constructor(t,e,{land:i,paint:a}){this.canvas=t,this.gl=Kt(t);let{program:n,at:r}=Yt(this.gl,lo);this.at=r;let{gl:l}=this;l.useProgram(n);for(let[s,c]of Object.entries(z))l.uniform1i(r(s),c);gt(l,z.uLand,i),gt(l,z.uPaint,a),$(l,z.uFront),$(l,z.uMoving),this.moving=new B(1,1),this.send({uFrom:e.from,uNear:e.near,uFar:e.far,uEye:e.eye,uUpRows:e.upRows}),l.uniform3fv(r("uPeak"),[e.peak.x,e.peak.away,e.peak.azimuth])}wearFront(t){let{gl:e,at:i}=this;e.activeTexture(e.TEXTURE0+z.uFront),po(e,t),e.uniform2f(i("uFrontSize"),t.width,t.height)}send(t){for(let[e,i]of Object.entries(t))this.gl.uniform1f(this.at(e),i)}size(t,e,i){this.width=t,this.height=e,this.horizon=i,this.canvas.width=t,this.canvas.height=e,this.moving.resize(t,e),this.gl.viewport(0,0,t,e)}draw({pan:t,corner:e,tone:i,sky:a,season:n,weather:r,time:l,clock:s,cap:c,mist:u,litShare:h,snowLine:f,rings:m,drift:v,lamp:A}){let{gl:w,at:M}=this;w.activeTexture(w.TEXTURE0+z.uMoving),po(w,this.moving),w.uniform2f(M("uSize"),this.width,this.height),w.uniform2fv(M("uFrontCorner"),e),w.uniform3fv(M("uRamp"),i.ramp),w.uniform3fv(M("uTint"),n.tint),w.uniform3fv(M("uSun"),[a.light[0],a.light[1],a.light[2]*a.lit]),w.uniform4fv(M("uDiscs"),a.discs.flatMap(({x:W,y:b,radius:I,halo:O})=>[W,b,I,O])),w.uniform2fv(M("uBurnAt"),a.burnAt),w.uniform3fv(M("uRings"),Array.from({length:K},(W,b)=>m[b]??[0,0,-1]).flat()),w.uniform2fv(M("uDrift"),v),this.send({uPan:t,uHorizon:this.horizon,uTime:Vt(l),uClock:s,uWind:r.wind,uZenith:i.zenith,uSkyline:i.horizon,uCloud:i.cloud,uCover:i.cover,uGlow:i.glow,uLamp:A,uDay:a.day,uNight:a.night,uBurn:a.burn,uAccent:n.accent,uBare:1-n.turf,uSnowLine:f,uTurnShare:n.turnShare,uTurnFromTop:n.turnFromTop,uVisible:n.visible,uGloom:r.gloom,uFog:r.fog,uWet:r.wet,uFall:r.fall,uSnowy:r.snowy,uFresh:r.fresh,uMist:u,uCap:c,uLitShare:h}),$t(w)}};var mo=[{gloom:0,fall:0,wind:1,fog:0,warm:0},{gloom:.85,fall:0,wind:1.15,fog:.3,warm:0},{gloom:1,fall:1,wind:1.9,fog:.62,warm:4},{gloom:.85,fall:.85,wind:1.3,fog:.5,warm:-4}],ze=2,Ue=1500,Ge=.05,We=1450,He=9e3,xo=.05,wo=2870,Xe=.006,Be=(o,t)=>-.5+12.3*Math.cos((o-218)/365*2*Math.PI)+1.8*Math.cos((t-14)/12*Math.PI),at=class{constructor(t,e,i,a=wo){this.pick(t),this.warmer=(wo-a)*Xe,Object.assign(this,mo[t],{snowy:0,wet:0,fresh:0});for(let n=0;n<Ue;n++)this.step(Ge,e,i)}pick(t){this.want=t}turn(){this.pick(this.want<ze?this.want+1:0)}near(t,e,i,a){this[t]+=(e-this[t])*(1-Math.exp(-a/i))}step(t,e,i){let a=mo[this.want];this.near("gloom",a.gloom,2.6,t),this.near("wind",a.wind,2.2,t),this.near("fog",a.fog,4,t),this.near("warm",a.warm,2,t),this.near("fall",a.fall*g(.5,.8,this.gloom),a.fall?2.2:1.4,t),this.temp=Be(e,i)+this.warmer+this.warm,this.snowy=1-g(-.5,1.5,this.temp),this.soak(t)}soak(t){let e=this.fall*(1-this.snowy),i=this.fall*this.snowy,a=1-this.gloom,n=this.fresh>.1&&this.temp>0;e>xo?this.near("wet",1,5/e,t):this.near("wet",n?.6:0,30-14*a,t),i>xo?this.near("fresh",.92,16/i,t):this.near("fresh",0,this.temp<-3?400:45-20*a-15*e,t)}};function Ke(o,t){for(let e=0;e<o.length;e+=3){let i=o[e]*.3+o[e+1]*.59+o[e+2]*.11;[.965,1,1.045].forEach((a,n)=>{o[e+n]=d(o[e+n],i*a,t*.62)})}}function go(o,t,e,i){let{gloom:a,fall:n,snowy:r,fresh:l,fog:s}=i,{zenith:c,horizon:u}=o,h=1-.1*a-.05*n*(1-r);Ke(o.ramp,a),o.zenith=d(c,c*.45+u*.5,a)*h,o.horizon=u*d(1,.93,a)*h,o.cloud*=h,o.shaft*=1-a,o.glow=Math.max(o.glow,.55*a*d(.7,1,n)),o.cover+=.16*a,t.lit*=1-.93*a;for(let m of t.discs)m.halo*=1-.9*a,a>.55&&(m.radius=0);e.snow=Math.max(e.snow,l);let f=Math.min(e.snowLine,We);e.snowLine=d(e.snowLine,f,g(.05,.7,l)),e.visible=d(e.visible,He,s)}var Ye={wide:440,tall:620},Ve={wide:.56,tall:.53},D={faster:1.25,left:-200,top:-330,right:360,bottom:440},$e=190,qe=3.2,Ze=.05,je=6,Je=.3,Qe=.0035,Tt={ripples:.01,snow:8,inSnowfall:8},ti=5,oi=60,Y={usual:.35,share:.5,seconds:8},rt=[3.8,6,7.5,9.5],vo=(o,t)=>o<t*.85,N=document.querySelector("canvas");function So({peakAzimuth:o,peakAway:t,...e}){return{...e,far:6e4,upRows:e.up*C,width:(e.to-e.from)*L,peak:{x:(o-e.from)*L,away:t,azimuth:o*Math.PI/180}}}function ei(o){let{camera:t}=o,e=null,i=({clientX:n,clientY:r})=>({x:n/o.cell,y:r/o.cell});N.onpointerdown=n=>{!n.isPrimary||n.button!==0||(e={startX:n.clientX,startY:n.clientY,x:t.x,lastX:n.clientX,lastTime:n.timeStamp,isTap:!0},t.speed=0,N.setPointerCapture(n.pointerId))},N.onpointermove=n=>{if(!n.isPrimary||!e||(Math.hypot(n.clientX-e.startX,n.clientY-e.startY)>je&&(e.isTap=!1),e.isTap))return;t.x=e.x-(n.clientX-e.startX)/o.cell;let r=Math.max(1,n.timeStamp-e.lastTime)/1e3;t.speed=d(t.speed,-(n.clientX-e.lastX)/o.cell/r,.4),Object.assign(e,{lastX:n.clientX,lastTime:n.timeStamp})};let a=n=>{!n.isPrimary||!e||(n.type==="pointerup"&&e.isTap&&Eo(o,i(n))?.(),n.timeStamp-e.lastTime>90&&(t.speed=0),e=null)};N.onpointerup=a,N.onpointercancel=a,kt(N,n=>!e&&Eo(o,i(n))),o.isDragging=()=>e!==null&&!e.isTap}function Ao({weather:o,clouds:t}){o.turn(),t.wanted=Y.usual}function Eo(o,{x:t,y:e}){let{life:i,camera:a,view:n,place:r,cap:l,rings:s}=o,c=i.answerTo({x:t,y:e});if(c)return c;let[u,h]=[t+a.x,e-n.horizon];if(i.isWater(u,h))return()=>{s.unshift([u,h,0]),s.length=Math.min(s.length,K)};if(h>=0)return null;let f=Math.abs(u-r.peak.x);return f<330&&-h<r.peak.rise*Math.max(0,1-f/330)+30?()=>l.press():()=>Ao(o)}var Mo=(o,t)=>P(o,0,Math.max(0,t.place.width-t.view.width));function ii(o,t,e){let{camera:i}=t;e?i.speed=d(i.speed,e*$e,1-Math.exp(-o*7)):t.isDragging()||(i.speed*=Math.exp(-o*qe)),t.isDragging()||(i.x+=i.speed*o),i.x=Mo(i.x,t)}function ni(o,t,e){return o.isLampHour=t>Je,o.lamp.step(e,o.isLampHour),d(t,o.lamp.wantsLit?1:0,o.lamp.share)}var ai=(o,{gloom:t,fog:e})=>Math.max(g(rt[0],rt[1],o)*(1-g(rt[2],rt[3],o))*(1-t*.4),e*.7);function ri(o,t){let{clock:e,weather:i,view:a,camera:n,place:r,life:l,cap:s,rings:c}=o,u=vt(e.day),h=no(e.hour,u),f=ho(r,e.hour,u);go(h,f,u,i),h.cover+=(o.clouds.now-Y.usual)*Y.share,f.burn*=1-i.gloom,a.moving.clear(),o.frontPan=Math.round(n.x+(D.faster-1)*(n.x+a.width/2-r.peak.x));let m=[o.frontPan-D.left,-a.horizon-D.top],v={pan:Math.round(n.x),frontPan:o.frontPan,corner:m,sky:f,season:u,weather:i,hour:e.hour,day:e.day,time:o.time};l.draw(a.moving,a,v),a.draw({...v,tone:h,clock:e.nights*24+e.hour+o.time*Qe,cap:s.share,mist:ai(e.hour,i),litShare:fo(e.hour),snowLine:uo(e.day),rings:c,drift:o.drift,lamp:ni(o,h.glow,t)})}function si(o,t,e){let i=new Date,{clock:a,weather:n,cap:r,life:l}=o;o.time+=t,a.step(t,tt(i),wt(i)),n.step(t,a.day,a.hour),r.step(t,n),o.clouds.now+=(o.clouds.wanted-o.clouds.now)*(1-Math.exp(-t/Y.seconds)),o.drift[0]+=t*Tt.ripples*n.wind,o.drift[1]+=t*(Tt.snow+Tt.inSnowfall*n.fall);for(let s of o.rings)s[2]+=t;o.rings=o.rings.filter(([,,s])=>s<ti),a.day!==o.frontDay&&yo(o),ii(t,o,e()),l.step(t,o),ri(o,t)}function li(o,t,e){let i=new B(o.width+D.right-D.left,D.bottom-D.top);return t(i.from(-D.left,-D.top),e),i}function yo(o){o.frontDay=o.clock.day,o.view.wearFront(li(o.place,o.drawFront,vt(o.clock.day)))}async function Po({place:o,drawFront:t,openLife:e}){let[i,a]=await Promise.all(["land.webp","paint.webp"].map(qt)),n=Ut(eo[_("s",-1)]??null),r={place:o,drawFront:t,clock:n,weather:new at(P(_("w",0)|0,0,3),n.day,n.hour,o.eye),view:new nt(N,o,{land:i,paint:a}),camera:{x:0,speed:0},cap:new et(_("cap",null,0,1)),lamp:new ot,clouds:{now:Y.usual,wanted:Y.usual},drift:[0,0],rings:[],cell:1,time:_("from",0)},{view:l,camera:s}=r;yo(r),Nt(N,u=>{let h=s.x+(l.width??0)/2,f=vo(u.width,u.height)?"tall":"wide";r.cell=u.cssPerPixel,l.size(u.width,u.height,Math.round(u.height*Ve[f])),s.x=Mo((l.wasSized?h:_("x",o.peak.x+o.beside*Math.min(1,u.width/700)))-u.width/2,r),l.wasSized=!0},(u,h)=>Ye[vo(u,h)?"tall":"wide"]),r.life=e(r),ei(r),document.querySelector("#sky").onclick=()=>Ao(r),document.querySelector("#cap").onclick=()=>r.cap.press(),It();let c=Wt();r.advance=u=>si(r,u,c),r.advance(0),document.querySelector("#msg").remove(),globalThis.scene=r,Gt(oi,u=>r.advance(Math.min(Ze,u))),St(r.weather,u=>{r.clouds.wanted=u})}var To=180/Math.PI,G=L*To,j=C*To,U=(o,[t,e,i])=>[o+t/i*G,e/i*j],J=(o,t,e,i,a,n)=>o.quad(e.map(r=>U(t,r)),i,a,n);function Rt(o,t,e,i,a,n,r,l){let[s,c]=[U(t,e),U(t,i)];o.line(...s,...c,n,r,u=>a/(e[2]+(i[2]-e[2])*u)*G,l)}var R=So({from:128,to:322,up:13,near:60,eye:1e3,peakAzimuth:195.2,peakAway:16156,beside:60});R.peak.rise=135;var lt={azimuth:163.5,away:1560,foot:163},ci=.17,st=[[150,8],[120,10],[70,30],[10,58],[-40,79],[-58,78],[-78,40],[-96,9],[-118,34],[-140,62],[-158,60],[-176,28],[-190,12],[-206,30],[-222,44],[-238,36],[-246,18],[-230,10],[-196,22],[-160,34],[-126,20],[-90,12],[-50,28],[-10,34],[30,16],[70,12],[110,22],[150,26],[178,16],[176,8],[150,8]],y={x:236,high:50,radius:24},Ro=6,bo=7,_o=48,Do={from:9,until:18},ui=9.8,hi=13,fi=82,pi=R.peak.x+(lt.azimuth-195.2)*11,bt=o=>(lt.foot-o)/lt.away*j,_t=o=>pi+o/lt.away*G;function mi(){let o=[],t=i=>st[(i+st.length)%st.length];for(let i=0;i<st.length-1;i++){let[a,n,r,l]=[t(i-1),t(i),t(i+1),t(i+2)];for(let s=0;s<24;s++){let c=s/24;o.push([0,1].map(u=>n[u]+.5*c*(r[u]-a[u]+c*(2*a[u]-5*n[u]+4*r[u]-l[u]+c*(3*(n[u]-r[u])+l[u]-a[u])))))}}let e=0;return o.map((i,a)=>(a&&(e+=Math.hypot(i[0]-o[a-1][0],i[1]-o[a-1][1])),{across:i[0],high:Math.max(6,i[1]),along:e}))}var ct=class{constructor(){this.path=mi(),this.length=this.path.at(-1).along,this.summit=this.path.reduce((t,e)=>e.high>t.high?e:t).along,this.waited=_o-6,this.along=null,this.turn=0}launch(){this.along===null&&(this.along=0)}spotAt(t){let e=Math.max(0,Math.min(this.length,t));return this.path.find(i=>i.along>=e)??this.path.at(-1)}step(t,e){this.turn+=t*.05;let i=e>Do.from&&e<Do.until;if(this.waited+=t,i&&this.waited>_o&&(this.waited=0,this.launch()),this.along===null)return;let{high:a}=this.spotAt(this.along),n=this.along<this.summit?hi:Math.sqrt(2*ui*Math.max(4,fi-a));this.along+=n*t,this.along>this.length+Ro*bo&&(this.along=null)}isNear({x:t,y:e}){return t>_t(-250)&&t<_t(265)&&e>bt(88)&&e<bt(0)}draw(t,e,i,a){t.far=ci;let n=(r,l,s,c,u)=>t.dot(_t(r)+e,bt(l)+i,s,c,u);for(let r=0;r<this.path.length;r+=9){let{across:l,high:s}=this.path[r];for(let c=0;c<s;c+=3.4)n(l,c,.5,p.grey);if(r%18===0)for(let c=4;c<s-4;c+=3.4)n(l+c*.9%22-11,c,.56,p.grey)}if(this.path.forEach(({across:r,high:l})=>n(r,l,.72,p.white)),this.drawWheel(n,a),this.along!==null)for(let r=0;r<Ro;r++){let l=this.along-r*bo;if(l<0||l>this.length)continue;let{across:s,high:c}=this.spotAt(l);n(s,c+4,.45,p.red),n(s+3,c+4,.4,p.red)}t.far=0}drawWheel(t,e){for(let a of[-9,9])for(let n=0;n<y.high;n+=3)t(y.x+a*(1-n/y.high),n,.6,p.grey);let i=40;for(let a=0;a<i;a++){let n=2*Math.PI*a/i+this.turn,[r,l]=[y.x+Math.cos(n)*y.radius,y.high+Math.sin(n)*y.radius];if(t(r,l,.8,p.white),a%5===0){t(r,l-2,.6,a%10?p.red:p.blue,e?x.lamp:x.solid);for(let s=5;s<y.radius;s+=5)t(d(y.x,r,s/y.radius),d(y.high,l,s/y.radius),.74,p.grey)}}}};var di=1.65,Lo={from:17.4,until:6.2},xi=16,wi=7,gi=[{at:R.peak.x+190,away:78,up:6,radius:18,seconds:21,turn:1,phase:.4},{at:R.peak.x-210,away:190,up:26,radius:46,seconds:30,turn:-1,phase:2.1}],ut=class{constructor(){this.kites=gi.map(t=>({circle:t,angle:t.phase,startled:0,flap:0,nextFlap:5+t.phase*4,drift:t.phase*9}))}step(t,{clock:e,weather:i}){let a=e.hour>Lo.from||e.hour<Lo.until||i.fall>.4;for(let n of this.kites){let{circle:r}=n;n.isAsleep=a,n.startled=Math.max(0,n.startled-t/wi),n.drift+=t,n.angle+=r.turn*t*2*Math.PI/r.seconds*(1+n.startled*.9),n.nextFlap-=t,n.nextFlap<0&&(n.flap=1,n.nextFlap=6+9*Math.abs(Math.sin(n.drift*1.7))),n.flap=Math.max(0,n.flap-t/1.6);let l=r.away+Math.cos(n.angle)*r.radius,s=r.up+5*Math.sin(n.drift*.09)+15*g(0,1,n.startled);Object.assign(n,{x:r.at+(Math.sin(n.angle)*r.radius+14*Math.sin(n.drift*.05))/l*G,y:-s/l*j,away:l,heading:Math.cos(n.angle)*r.turn})}}near({x:t,y:e}){return this.kites.find(i=>!i.isAsleep&&Math.hypot(i.x-t,i.y-e)<xi)}draw(t,e,i,a){for(let n of this.kites){if(n.isAsleep)continue;t.far=Math.min(.3,n.away/900);let r=n.flap>0?Math.sin(a*14)*g(0,.3,n.flap):0;vi(t.from(Math.round(n.x+e),Math.round(n.y+i)),n,r)}t.far=0}};function vi(o,{away:t,heading:e,circle:i,startled:a},n){let r=di/2/t*G,l=i.turn*(.42+.3*a)*e,s=Math.sign(e)||1;for(let u of[-1,1])for(let h=1;h<=r;h++){let f=h/r,v=-(f<.5?f*.34:.17-(f-.5)*.22)*r*(1+n*1.6)-u*l*h*.55,A=f<.8?Math.max(1,r*.24*(1.1-f*.5)):1;for(let w=0;w<A;w++)o.dot(u*h,v+w,f>.58&&f<.78&&w>0?.44:.15,p.bark)}let c=Math.max(2,r*.42);for(let u=-c*.7;u<=c;u++)o.dot(-s*u*.8,u*.3,.13,p.bark);for(let u of[-1,1])o.dot(-s*(c*.8+1),c*.3+(u>0?1:0),.18,p.bark)}var No={from:105,until:290},ko=({day:o})=>o>No.from&&o<No.until?p.leaf:p.straw;function Io({turf:o,accent:t,day:e},i){return e>280&&e<345?{share:e>325?d(.7,0,(e-325)/20):.9,ink:i?p.gold:t>.4?p.red:p.gold}:{share:Math.max(0,o*1.3-.25),ink:p.leaf}}var ht=V(3);function Ei(o,t,e,i,{share:a,ink:n}){let r=Math.round(a*i*1.5);for(let l=0;l<r;l++)o.dot(t+(ht()-.5)*i,e+(ht()-.5)*i,.35+ht()*.4,n,ht()<.3?x.top:x.solid)}function Oo(o,t,{x:e,foot:i,tall:a,thick:n,leaves:r}){let l=(t()-.5)*.05,s=.22+t()*.08;for(let c=s;c<.985;c+=.007+t()*.012){let u=t()<.5?-1:1,h=Math.sin(Math.PI*((1-c)/(1-s))**.62*.72),f=(a*.115*h+1.5)*(.55+t()*.6),[m,v]=[e+a*l*c,i-a*c],[A,w]=[m,v],M=Math.max(3,Math.round(f/4));for(let W=1;W<=M;W++){let b=W/M,I=m+u*f*b,O=v+f*(.34*b-.52*b*b);o.line(A,w,I,O,.2+.06*b,p.bark),t()<.8&&o.line(I,O,I+u*t()*2,O+1+t()*3,.27,p.bark),Ei(o,I,O,7,r),[A,w]=[I,O]}}o.line(e,i,e+a*l,i-a,c=>.15+.05*c,p.bark,c=>Math.max(1,n*(1-c)))}var S=R.peak.x+30,E={high:1,thick:.35,foot:17.5},Si=.9,Co=[{left:-34,right:-25.5,near:82,far:91,top:15.6},{left:19,right:28,near:76,far:85,top:14.6},{left:-19.5,right:-10.5,near:62,far:71,top:12.4},{left:8.6,right:17.6,near:57,far:66,top:11.9},{left:-4.8,right:4.8,near:46,far:56,top:9.6,isOurs:!0}];function Ai(o,{left:t,right:e,near:i,far:a,top:n,isOurs:r}){let l=n+E.high,s={left:t+E.thick,right:e-E.thick,near:i+E.thick,far:a-E.thick},c=(f,m,v,A)=>J(o,S,f,m,v,A);t>0&&c([[t,n,a],[t,n,i],[t,E.foot,i],[t,E.foot,a]],.6,p.white),e<0&&c([[e,n,i],[e,n,a],[e,E.foot,a],[e,E.foot,i]],.56,p.white),c([[s.left,l,s.far],[s.right,l,s.far],[s.right,l,s.near],[s.left,l,s.near]],f=>f*22%1<.14?.32:.46+.04*Math.sin(Math.floor(f*22)*2.4),p.wood,x.top),c([[s.left,n,s.far],[s.right,n,s.far],[s.right,l,s.far],[s.left,l,s.far]],(f,m)=>.72-.16*m,p.white),c([[s.left,n,s.near],[s.left,n,s.far],[s.left,l,s.far],[s.left,l,s.near]],.64,p.white),c([[s.right,n,s.far],[s.right,n,s.near],[s.right,l,s.near],[s.right,l,s.far]],.78,p.white),r&&Mi(o,l);let u=f=>c(f.map(([m,v])=>[m,n,v]),.2,p.dark,x.top);u([[t,a],[e,a],[e,s.far],[t,s.far]]),u([[t,a],[s.left,a],[s.left,i],[t,i]]),u([[s.right,a],[e,a],[e,i],[s.right,i]]),u([[t,s.near],[e,s.near],[e,i],[t,i]]),c([[t,n,i],[e,n,i],[e,E.foot,i],[t,E.foot,i]],(f,m)=>.6-.07*m-(m*(E.foot-n)/Si%1<.13?.05:0),p.white);let h=t+(e-t)*.7;c([[h,n+1.6,i],[h+1.1,n+1.6,i],[h+1.1,n+3.6,i],[h,n+3.6,i]],(f,m)=>f>.3?.3-.08*m:.4,p.blue,x.lamp)}function Fo(o,t,e,i){for(let n of[0,.72])Rt(o,S,[t+n,i,e],[t+n,i-.36,e+.1],.07,.24,p.wood);J(o,S,[[t,i-.42,e+1.1],[t+.72,i-.42,e+1.1],[t+.72,i-.34,e],[t,i-.34,e]],.86,p.white,x.top),J(o,S,[[t-.02,i-1.12,e-.45],[t+.72+.02,i-1.12,e-.45],[t+.72,i-.34,e],[t,i-.34,e]],(n,r)=>n<.12||n>.86?.34:.74-.12*r,p.straw)}function Mi(o,t){Fo(o,-1.75,50.6,t),Fo(o,.95,50.4,t);let e={x:0,z:50.7,high:.5};Rt(o,S,[e.x,t,e.z],[e.x,t-e.high,e.z],.08,.22,p.wood),J(o,S,[[-.36,t-e.high,51.4],[.36,t-e.high,51.4],[.4,t-e.high,50.4],[-.4,t-e.high,50.4]],.62,p.wood,x.top);let[i,a]=U(S,[e.x,t-e.high,e.z]);o.rect(i-1,a-6,3,4,.9,p.orange,x.lamp),o.rect(i-1,a-7,3,1,.2,p.dark),o.rect(i-1,a-2,3,1,.2,p.dark),o.dot(i,a-8,.2,p.dark);let[n,r]=U(S,[3.5,t,53.6]);o.rect(n-3,r-5,7,5,.34,p.dark);for(let l=0;l<15;l++){let s=Math.round(l*.36+l%4*.5);for(let c=-s;c<=s;c++)o.dot(n+c,r-20+l,.3+.16*((c+l*3)%3===0)+.1*(c<0),p.pine,l%4===0?x.top:x.solid)}}var k={top:158,half:330,falls:150,bottom:440};function yi(o,t,e){let i=ko(e),a=n=>k.top+k.falls*Math.abs(n/k.half)**3+2*Math.sin(n/13)+2*Math.sin(n/31+1);for(let n=-k.half*1.3;n<k.half*1.3;n++)for(let r=Math.round(a(n));r<k.bottom;r++)o.dot(S+n,r,.36+.05*Math.sin(n/19+r/7)+.05*t(),i,x.top);for(let n=0;n<5200;n++){let r=(t()-.5)*k.half*2.6,l=a(r),s=l+t()**1.4*(k.bottom-l),c=2+(s-l)/40+t()*3;o.line(S+r,s,S+r+(t()-.5)*3,s-c,.24+t()*.32,t()<.12?p.bark:i,1,t()<.3?x.top:x.solid)}}var zo=()=>U(S,[0,Co.at(-1).top+E.high-.75,50.7]);function Uo(o,t){let e=V(11);yi(o,e,t);let i=Io(t,!0);for(let[a,n,r,l]of[[-318,236,250,4],[-296,230,196,3],[292,240,262,4],[322,236,214,3],[350,250,290,5]])Oo(o,e,{x:S+a,foot:n,tall:r,thick:l,leaves:i});for(let a of Co)Ai(o,a)}var Pi=22;function Ti(o){let t=new ut,e=new ct,[i,a]=zo(),n=({x:s,y:c})=>({x:s+o.camera.x,y:c-o.view.horizon}),r=({x:s,y:c})=>Math.hypot(s+o.frontPan-i,c-o.view.horizon-a)<Pi;return{answerTo:s=>{if(r(s))return()=>o.lamp.press(o.isLampHour);let c=t.near(n(s));return c?()=>{c.startled=1}:e.isNear(n(s))?()=>e.launch():null},isWater:()=>!1,step(s){t.step(s,o),e.step(s,o.clock.hour)},draw(s,c,{pan:u,time:h,sky:f}){e.draw(s,-u,c.horizon,f.night>.3),t.draw(s,-u,c.horizon,h)}}}await Po({place:R,drawFront:Uo,openLife:Ti});
