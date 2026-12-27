var P=(o,t,e)=>Math.max(t,Math.min(e,o)),x=(o,t,e)=>o+(t-o)*e,Ko=o=>o*o*(3-2*o),A=(o,t,e)=>Ko(P((e-o)/(t-o),0,1));function k(o){let t=o|0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,t|1);return i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.setAside=i=>{let n=k(t);return t=t+Math.imul(i,1831565813)|0,n},e}var vt=24,Ft=440,Vo=3e3;function b(o,t,e=-1/0,i=1/0,n=globalThis.location?.search){let a=new URLSearchParams(n).get(o),s=Number.parseFloat(a);return Number.isFinite(s)?P(s,e,i):t}var it=(o,t=location.search)=>new URLSearchParams(t).has(o),zt=o=>(o%vt+vt)%vt,nt=o=>o.getHours()+o.getMinutes()/60+o.getSeconds()/3600;function $o(o,t,e,i=Ft){let n=Math.max(1,Math.round(t*e/i));return{width:Math.ceil(o*e/n),height:Math.ceil(t*e/n),cssPerPixel:n/e}}function Ct(o,t,e=()=>Ft){let i=()=>{let n=$o(innerWidth,innerHeight,devicePixelRatio||1,e(innerWidth,innerHeight));o.style.width=`${n.width*n.cssPerPixel}px`,o.style.height=`${n.height*n.cssPerPixel}px`,t(n)};addEventListener("resize",i),i()}var Et=o=>o.metaKey||o.ctrlKey||o.altKey;function Ut(o,t){o.addEventListener("pointermove",e=>o.classList.toggle("answers",!!t(e)))}function Gt(){qo(),Zo(),addEventListener("keydown",o=>{o.code==="KeyF"&&!o.repeat&&!Et(o)&&jo()})}function qo(){let o,t=e=>{e?.type==="pointermove"&&e.movementX===0&&e.movementY===0||(clearTimeout(o),o=setTimeout(()=>document.body.classList.add("still"),Vo),document.body.classList.remove("still"))};for(let e of["pointermove","pointerdown","keydown","wheel"])addEventListener(e,t,{passive:!0});t()}var gt=()=>document.visibilityState==="visible"&&!document.documentElement.matches(".in-house:not(.entered)");function Zo(){let o=!1,t=null,e=async()=>{o=!0;try{t=await navigator.wakeLock.request("screen"),t.addEventListener("release",()=>{t=null})}catch{t=null}o=!1,t&&!gt()&&t.release()},i=()=>{gt()&&!t&&!o?e():!gt()&&t&&t.release()};document.addEventListener("visibilitychange",i),new MutationObserver(i).observe(document.documentElement,{attributeFilter:["class"]}),i()}function jo(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}var z=24,yt=365,Jo=864e5,Ht=2027,Qo=1/15,te=2,oe={from:20,until:4};var Bt=.01,Xt="real",Yt="fast",ee="held",ie=({from:o,until:t},e)=>e>=o||e<t;function St(o){let t=Date.UTC(Ht,0,1);return Math.round((Date.UTC(Ht,o.getMonth(),o.getDate())-t)/Jo)+1}var ne=o=>((o-1)%yt+yt)%yt+1,ae=(o,t)=>(t-o+z)%z,At=class{constructor({hour:t,fixedDay:e,pace:i,realDay:n}){this.hour=t,this.pace=i,this.fixedDay=e,this.day=e??n,this.realTime=null,this.nights=0}step(t,e,i){let n=i*z+e,a=(this.realTime??n)-n;this.realTime=n,this.day=this.fixedDay??i,this.pace===Yt&&this.hurry(t),this.pace===Xt&&(a>Bt&&a<z&&(this.hour=e),this.catchUp(e,t))}hurry(t){this.advance(t*Qo*(ie(oe,this.hour)?te:1))}catchUp(t,e){let i=ae(this.hour,t);i>z-Bt||this.advance(Math.min(i,e*(1+i*1.6)))}advance(t){this.hour+=t,!(this.hour<z)&&(this.hour-=z,this.nights++)}};function Kt(o=null){let t=new Date,e=b("t",null),i=b("d",0),n=e===null?Xt:Yt;return new At({hour:zt(e??nt(t)),fixedDay:i?ne(i):o,pace:it("hold")?ee:n,realDay:St(t)})}function Vt(o,t){let e=1e3/o-4,i=performance.now(),n=a=>{if(requestAnimationFrame(n),a-i<e)return;let s=(a-i)/1e3;i=a,t(s)};requestAnimationFrame(n)}var se=.7,at=class{constructor(){this.isFlipped=!1,this.wantsLit=!1,this.share=0}press(t){this.isFlipped=!this.isFlipped,this.isFlipped&&(this.wantsLit=!t)}step(t,e){this.wantsLit===e&&(this.isFlipped=!1),this.share=P(this.share+(this.isFlipped?t:-t)/se,0,1)}};function $t(){let o=new Set,t=(...e)=>Number(e.some(i=>o.has(i)));return addEventListener("keydown",e=>{Et(e)||o.add(e.code)}),addEventListener("keyup",e=>{o.delete(e.code),e.key==="Meta"&&o.clear()}),addEventListener("blur",()=>o.clear()),()=>t("ArrowRight","KeyD")-t("ArrowLeft","KeyA")}var Zt=`#version 300 es
precision highp float;
precision highp int;
`,jt=`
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
`,re=`#version 300 es
void main() {
vec2 h1 = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(h1 * 2. - 1., 0, 1);
}`;function Jt(o,t={}){let e=o.getContext("webgl2",{antialias:!1,alpha:!1,...t});if(!e)throw new Error("这个浏览器没有 WebGL2");return o.addEventListener("webglcontextlost",i=>i.preventDefault()),o.addEventListener("webglcontextrestored",()=>location.reload()),e.bindVertexArray(e.createVertexArray()),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e}function ce(o,t){let e=t.split(`
`);return o.replace(/ERROR: \d+:(\d+): (.*)/g,(i,n,a)=>`着色器第 ${n} 行：${a}
    ${(e[n-1]??"").trim()}`)}function qt(o,t,e){let i=o.createShader(t);if(o.shaderSource(i,e),o.compileShader(i),!o.getShaderParameter(i,o.COMPILE_STATUS))throw new Error(ce(o.getShaderInfoLog(i)??"着色器没编过",e));return i}function Qt(o,t){let e=o.createProgram();if(o.attachShader(e,qt(o,o.VERTEX_SHADER,re)),o.attachShader(e,qt(o,o.FRAGMENT_SHADER,t)),o.linkProgram(e),!o.getProgramParameter(e,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(e));let i={};return{program:e,at:a=>i[a]??=o.getUniformLocation(e,a)}}function $(o,t,e=o.TEXTURE_2D,i=o.NEAREST){let n=o.createTexture();o.activeTexture(o.TEXTURE0+t),o.bindTexture(e,n),o.texParameteri(e,o.TEXTURE_MIN_FILTER,i),o.texParameteri(e,o.TEXTURE_MAG_FILTER,i);for(let a of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T,o.TEXTURE_WRAP_R])o.texParameteri(e,a,o.CLAMP_TO_EDGE);return n}var le=86400,to=o=>o%le;function oo(o){o.drawArrays(o.TRIANGLES,0,3)}var ue=4,he=300;async function fe(o){let t=await fetch(o);if(!t.ok)throw new Error(`HTTP ${t.status}`);return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})}async function eo(o){for(let t=1;t<=ue;t++)try{return await fe(o)}catch(e){console.warn("远山的图没载下来",e),await new Promise(i=>setTimeout(i,he*t))}throw new Error("远山的图没载下来，过一会儿刷新试试")}function Mt(o,t,e){$(o,t),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE,e)}var io=260,no={least:.12,most:.62},pe=90,me=7,st=class{constructor(t){this.fixed=t,this.time=io*.18,this.called=null,this.calledFor=0,this.share=t??this.usual()}usual(){let t=.5-.5*Math.cos(2*Math.PI*this.time/io);return x(no.least,no.most,A(.2,.9,t))}press(){this.called=(this.called??this.share)>.5?0:1,this.calledFor=0}step(t,{gloom:e}){this.time+=t,this.calledFor+=t,this.calledFor>pe&&(this.called=null);let i=this.called??this.fixed??Math.max(this.usual(),e*.7);this.share+=(i-this.share)*(1-Math.exp(-t/me))}};var H=o=>o.split(" ").flatMap(t=>[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255));var R=Math.PI/180,ro=15,q=35.377*R,de=.249,co=2.2,xe=23.999,ao=o=>H(o).map(t=>t**co),B=[[0,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.56],[3.6,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.58],[4.6,"0b0a18 262244 5e4668 b98088 f3cda8",.36,.74,.62,.7,.9,"b9aeb0",.6],[5.3,"1c0b12 5a1f22 a8483a e39a78 fbe6cb",.55,.9,.88,1,.6,"f7f1df",.6],[6.6,"1d141a 5a3c42 a87a68 e6c39a fcf3dc",.62,.93,.95,1,.1,"f7f1df",.55],[7.5,"191d28 485c69 8ea6a6 d8cfb2 fbf4e0",.61,.93,.97,.9,0,"e0a08a",.6],[8.6,"15212c 34566a 74a2b0 b9d6d2 f8f6e6",.6,.92,.98,.8,0,"c4503a",.44],[13.5,"14222e 2f5468 6a9db2 b0d3d6 f6f5e8",.58,.92,.99,.8,0,"c4503a",.38],[16.2,"1a1c2a 47495e 93858a dbb898 f9ecd2",.6,.92,.95,.9,.1,"c4503a",.46],[17.6,"1b0f1d 56293e a7555c e59f82 fbddb6",.52,.87,.88,1,.6,"f3e3cc",.54],[18.5,"150f22 3d2a4c 7d5572 c48f98 f3d6c6",.42,.76,.72,.8,.9,"d8c4c0",.56],[19.8,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.6]].map(([o,t,e,i,n,a,s,r,l])=>({time:o,ramp:ao(t),zenith:e,horizon:i,cloud:n,shaft:a,glow:s,flag:ao(r),cover:l})),we=["zenith","horizon","cloud","shaft","glow","cover"],so=[{tint:H("93ad6c 6a8f64 b2be8f 8ba566 8fa670 e2b4bd"),grass:.8,snow:.24,snowLine:2600,accent:.75,turf:.75,visible:38e3,cover:.02,air:[1,1,.985]},{tint:H("547f58 6f9663 9bb27a 6b935c 728f60 6f9663"),grass:1,snow:0,snowLine:5e3,accent:0,turf:1,visible:4e4,cover:.05,air:[.975,1,1.02]},{tint:H("b9583f d29a4e cbb576 c78f45 b97a45 a8433a"),grass:.9,snow:0,snowLine:5e3,accent:.8,turf:.92,visible:6e4,cover:-.06,air:[.985,1,1.015]},{tint:H("8b8078 727872 b8ad95 a08c70 94857a 8b8078"),grass:.34,snow:.95,snowLine:1050,accent:0,turf:.1,visible:7e4,cover:-.1,air:[.98,1,1.03]}],ve=["grass","snow","snowLine","accent","turf","visible","cover"],ge=2,lo=[125,206,303,356],rt=[[-21,3],[69,3],[125,0],[161,1],[258,1],[303,2],[319,2],[344,3],[434,3]];function Ee(o){let t=2*Math.PI*(o-81)/364;return{declination:23.44*Math.sin(2*Math.PI*(o+284)/365),noonShift:(9.87*Math.sin(2*t)-7.53*Math.cos(t)-1.5*Math.sin(t))/60}}function Tt(o){let t=rt.findIndex((u,h)=>o>=u[0]&&o<rt[h+1][0]),[e,i]=rt[t],[n,a]=rt[t+1],s=i===a?0:(o-e)/(n-e),r=so[i],l=so[a],c={...Ee(o),day:o};for(let u of ve)c[u]=x(r[u],l[u],s);return c.air=r.air.map((u,h)=>x(u,l.air[h],s)),c.tint=[...r.tint,...l.tint],c.turnShare=s,c.turnFromTop=a>=ge?1:0,c}var uo=o=>12-de-o.noonShift;function ye(o,t){let e=uo(t),i=Math.acos(-Math.tan(q)*Math.tan(t.declination*R))/R/ro,n=e-i,a=e+i,s=[[0,0],[n-1.7,3.65],[n,5.35],[n+2.6,8.3],[e,11.7],[a-2.4,15.6],[a,18],[a+1.8,19.8],[24,24]],r=1;for(;o>s[r][0]&&r<s.length-1;)r++;let[l,c]=s[r-1],[u,h]=s[r];return c+(h-c)*(o-l)/(u-l)}function ho(o,t){let e=P(ye(o,t),0,xe),i=B.findIndex((l,c)=>e>=l.time&&e<(B[c+1]?.time??24)),n=B[i],a=B[i+1]??B[0],s=(e-n.time)/((B[i+1]?.time??24)-n.time),r={};for(let l of we)r[l]=x(n[l],a[l],s);for(let l of["ramp","flag"])r[l]=n[l].map((c,u)=>x(c,a[l][u],s)**(1/co));return r.ramp=r.ramp.map((l,c)=>Math.min(1,l*t.air[c%3])),r.cover+=t.cover,r}function fo(o,t){let e=t.declination*R,i=(o-uo(t))*ro*R,n=Math.asin(Math.sin(q)*Math.sin(e)+Math.cos(q)*Math.cos(e)*Math.cos(i)),a=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(q)-Math.tan(e)*Math.cos(q));return{alt:n/R,az:(a/R+180+360)%360}}var Pt=[[128,126,122],[150,112,78],[66,92,74],[226,224,214],[70,74,84],[176,78,58],[186,160,104],[104,84,74],[92,116,146],[222,160,88],[126,156,84],[214,164,72]],p={grey:0,wood:1,pine:2,white:3,dark:4,red:5,straw:6,bark:7,blue:8,orange:9,leaf:10,gold:11},E={solid:255,top:200,lamp:128,ahead:100},X=class{constructor(t,e){this.resize(t,e),this.originX=0,this.originY=0,this.far=0}from(t,e){let i=Object.create(this);return i.originX=this.originX+t,i.originY=this.originY+e,i}resize(t,e){this.width=t,this.height=e,this.data=new Uint8Array(t*e*4)}clear(){this.data.fill(0)}dot(t,e,i,n,a=E.solid){let s=Math.floor(t+this.originX),r=Math.floor(e+this.originY);if(s<0||r<0||s>=this.width||r>=this.height)return;let l=(r*this.width+s)*4;this.data[l]=Math.max(0,Math.min(255,i*255)),this.data[l+1]=n,this.data[l+2]=this.far*255,this.data[l+3]=a}isEmpty(t,e){let[i,n]=[Math.floor(t+this.originX),Math.floor(e+this.originY)];return i<0||n<0||i>=this.width||n>=this.height?!0:this.data[(n*this.width+i)*4+3]===0}rect(t,e,i,n,a,s,r){for(let l=0;l<n;l++)for(let c=0;c<i;c++)this.dot(t+c,e+l,a,s,r)}line(t,e,i,n,a,s,r=1,l=E.solid){let c=Math.max(1,Math.ceil(Math.max(Math.abs(i-t),Math.abs(n-e))));for(let u=0;u<=c;u++){let h=u/c,f=Math.max(1,Math.round(typeof r=="function"?r(h):r)),d=Math.round(t+(i-t)*h-(f-1)/2),v=Math.round(e+(n-e)*h-(f-1)/2);this.rect(d,v,f,f,typeof a=="function"?a(h):a,s,l)}}quad(t,e,i,n){let a=t.map(([,s])=>s);for(let s=Math.floor(Math.min(...a));s<=Math.max(...a);s++){let r=[];if(t.forEach(([h,f],d)=>{let[v,m]=t[(d+1)%t.length];(f<=s&&m>s||m<=s&&f>s)&&r.push(h+(v-h)*(s-f)/(m-f))}),r.length<2)continue;let[l,c]=[Math.min(...r),Math.max(...r)],u=(s-Math.min(...a))/(Math.max(...a)-Math.min(...a)||1);for(let h=Math.round(l);h<Math.round(c);h++)this.dot(h,s,typeof e=="function"?e((h-l)/(c-l||1),u):e,i,n)}}};var Ae="https://api.open-meteo.com/v1/forecast?latitude=35.36&longitude=138.73&elevation=1000&current=weather_code,cloud_cover",Se=6e3,po=1200*1e3,mo="fuji-weather",[Me,Te,Pe,We]=[0,1,2,3],Z=(o,t,e)=>o>=t&&o<=e;function ke({weather_code:o,cloud_cover:t}){let e=Z(o,71,77)||Z(o,85,86),i=Z(o,51,67)||Z(o,80,82)||o>=95,n=o===3||Z(o,45,48);return{choice:e?We:i?Pe:n?Te:Me,cover:t/100}}function Re(){try{let{at:o,weather:t}=JSON.parse(sessionStorage.getItem(mo));return Date.now()-o<po?t:null}catch{return null}}function be(o){try{sessionStorage.setItem(mo,JSON.stringify({at:Date.now(),weather:o}))}catch{}}async function _e(){let o=Re();if(o)return o;try{let t=await fetch(Ae,{signal:AbortSignal.timeout(Se),credentials:"omit",referrerPolicy:"no-referrer"});if(!t.ok)return null;let e=ke((await t.json()).current);return Number.isFinite(e.cover)?(be(e),e):null}catch{return null}}async function Wt(o,t=()=>{}){if(["t","d","s","w"].some(a=>it(a)))return;let e=o.want,i=await _e();if(o.want!==e)return;i&&(o.pick(i.choice),t(i.cover));let n=o.want;setTimeout(()=>o.want===n&&Wt(o,t),po)}var N=11,C=14,Y=6,De=`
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
uniform vec3 uRings[${Y}];      
out vec4 outColor;
`,Le=`
const int m0 = 0, e0 = 1, d0 = 2, b0 = 3, h0 = 4, l0 = 5, o0 = 6, p0 = 7, g0 = 8, a0 = 9, k0 = 10;
const float i0 = ${N}., PX_PER_ELEVATION = ${C}.;
const uint n0 = ${E.top}u, LAMP = ${E.lamp}u, AHEAD = ${E.ahead}u;
const vec3 c0[${Pt.length}] = vec3[](${Pt.map(o=>`vec3(${o.map(t=>(t/255).toFixed(3))})`).join(", ")});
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
`,Ne=`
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
`,Ie=`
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
`,Oe=`
j0 t4(vec2 p) {
float n1 = p.y, g3 = clamp(n1 / 260., 0., 1.);
vec2 u4 = vec2((p.x - uPeak.x) / (6. + n1 * .34), n1 / (1. + n1 * .022) - uTime * 1.3);
float n = h3(u4), m = h3(u4 * vec2(.45, .8) + 11.);
float v3 = 0.;
for (int i = 0; i < ${Y}; i++) {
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
`,Fe=`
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
`,ze=`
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
`,xo=Zt+De+jt+Le+Ne+Ie+Oe+Fe+ze;var wo={radius:9,fade:[-9,0],strength:1},Ce={radius:7,fade:[0,7],strength:.6},_t=-1.5,Ue=[_t,5],Ge=[-_t,9],He=.55,kt={from:[-7,-2.2],to:[1.5,6],wide:520},Be=o=>(o+180)%360,Rt=[[1,2250],[50,1950],[100,2250],[135,2750],[165,3300],[185,4600],[265,4600],[280,3450],[320,2850],[345,2500],[366,2250]];function vo(o){let t=Math.max(1,Rt.findIndex(([s])=>s>=o)),[[e,i],[n,a]]=[Rt[t-1],Rt[t]];return x(i,a,(o-e)/(n-e))}function go(o,t,e){let i=fo(t,e),n={alt:-i.alt,az:Be(i.az)},a=({alt:l,az:c},{radius:u,fade:h,strength:f})=>({x:((c-o.from+540)%360-180)*N,y:-l*C,radius:u,halo:A(...h,l)*f}),s=i.alt>_t,r=s?i:n;return{light:[r.az*R,Math.max(2,r.alt)*R,A(...s?Ue:Ge,r.alt)*(s?1:He)],lit:1,discs:[a(i,wo),a(n,Ce)],day:A(-4,12,i.alt),night:1-A(-10,-4,i.alt),burn:A(...kt.from,i.alt)*(1-A(...kt.to,i.alt)),burnAt:[a(i,wo).x,kt.wide]}}var bt=[[0,.16],[3,.07],[5,.12],[6.5,.4],[9,.3],[15,.35],[17.5,.62],[21,.7],[22.5,.45],[24,.16]];function Eo(o){let t=Math.max(1,bt.findIndex(([s])=>s>=o)),[[e,i],[n,a]]=[bt[t-1],bt[t]];return x(i,a,(o-e)/(n-e))}var U={uLand:0,uPaint:1,uFront:2,uMoving:3};function yo(o,{width:t,height:e,data:i}){o.texImage2D(o.TEXTURE_2D,0,o.RGBA8UI,t,e,0,o.RGBA_INTEGER,o.UNSIGNED_BYTE,i)}var ct=class{constructor(t,e,{land:i,paint:n}){this.canvas=t,this.gl=Jt(t);let{program:a,at:s}=Qt(this.gl,xo);this.at=s;let{gl:r}=this;r.useProgram(a);for(let[l,c]of Object.entries(U))r.uniform1i(s(l),c);Mt(r,U.uLand,i),Mt(r,U.uPaint,n),$(r,U.uFront),$(r,U.uMoving),this.moving=new X(1,1),this.send({uFrom:e.from,uNear:e.near,uFar:e.far,uEye:e.eye,uUpRows:e.upRows}),r.uniform3fv(s("uPeak"),[e.peak.x,e.peak.away,e.peak.azimuth])}wearFront(t){let{gl:e,at:i}=this;e.activeTexture(e.TEXTURE0+U.uFront),yo(e,t),e.uniform2f(i("uFrontSize"),t.width,t.height)}send(t){for(let[e,i]of Object.entries(t))this.gl.uniform1f(this.at(e),i)}size(t,e,i){this.width=t,this.height=e,this.horizon=i,this.canvas.width=t,this.canvas.height=e,this.moving.resize(t,e),this.gl.viewport(0,0,t,e)}draw({pan:t,corner:e,tone:i,sky:n,season:a,weather:s,time:r,clock:l,cap:c,mist:u,litShare:h,snowLine:f,rings:d,drift:v,lamp:m}){let{gl:g,at:y}=this;g.activeTexture(g.TEXTURE0+U.uMoving),yo(g,this.moving),g.uniform2f(y("uSize"),this.width,this.height),g.uniform2fv(y("uFrontCorner"),e),g.uniform3fv(y("uRamp"),i.ramp),g.uniform3fv(y("uTint"),a.tint),g.uniform3fv(y("uSun"),[n.light[0],n.light[1],n.light[2]*n.lit]),g.uniform4fv(y("uDiscs"),n.discs.flatMap(({x:S,y:M,radius:T,halo:W})=>[S,M,T,W])),g.uniform2fv(y("uBurnAt"),n.burnAt),g.uniform3fv(y("uRings"),Array.from({length:Y},(S,M)=>d[M]??[0,0,-1]).flat()),g.uniform2fv(y("uDrift"),v),this.send({uPan:t,uHorizon:this.horizon,uTime:to(r),uClock:l,uWind:s.wind,uZenith:i.zenith,uSkyline:i.horizon,uCloud:i.cloud,uCover:i.cover,uGlow:i.glow,uLamp:m,uDay:n.day,uNight:n.night,uBurn:n.burn,uAccent:a.accent,uBare:1-a.turf,uSnowLine:f,uTurnShare:a.turnShare,uTurnFromTop:a.turnFromTop,uVisible:a.visible,uGloom:s.gloom,uFog:s.fog,uWet:s.wet,uFall:s.fall,uSnowy:s.snowy,uFresh:s.fresh,uMist:u,uCap:c,uLitShare:h}),oo(g)}};var Ao=[{gloom:0,fall:0,wind:1,fog:0,warm:0},{gloom:.85,fall:0,wind:1.15,fog:.3,warm:0},{gloom:1,fall:1,wind:1.9,fog:.62,warm:4},{gloom:.85,fall:.85,wind:1.3,fog:.5,warm:-4}],Xe=2,Ye=1500,Ke=.05,Ve=1450,$e=9e3,So=.05,Mo=2870,qe=.006,Ze=(o,t)=>-.5+12.3*Math.cos((o-218)/365*2*Math.PI)+1.8*Math.cos((t-14)/12*Math.PI),lt=class{constructor(t,e,i,n=Mo){this.pick(t),this.warmer=(Mo-n)*qe,Object.assign(this,Ao[t],{snowy:0,wet:0,fresh:0});for(let a=0;a<Ye;a++)this.step(Ke,e,i)}pick(t){this.want=t}turn(){this.pick(this.want<Xe?this.want+1:0)}near(t,e,i,n){this[t]+=(e-this[t])*(1-Math.exp(-n/i))}step(t,e,i){let n=Ao[this.want];this.near("gloom",n.gloom,2.6,t),this.near("wind",n.wind,2.2,t),this.near("fog",n.fog,4,t),this.near("warm",n.warm,2,t),this.near("fall",n.fall*A(.5,.8,this.gloom),n.fall?2.2:1.4,t),this.temp=Ze(e,i)+this.warmer+this.warm,this.snowy=1-A(-.5,1.5,this.temp),this.soak(t)}soak(t){let e=this.fall*(1-this.snowy),i=this.fall*this.snowy,n=1-this.gloom,a=this.fresh>.1&&this.temp>0;e>So?this.near("wet",1,5/e,t):this.near("wet",a?.6:0,30-14*n,t),i>So?this.near("fresh",.92,16/i,t):this.near("fresh",0,this.temp<-3?400:45-20*n-15*e,t)}};function je(o,t){for(let e=0;e<o.length;e+=3){let i=o[e]*.3+o[e+1]*.59+o[e+2]*.11;[.965,1,1.045].forEach((n,a)=>{o[e+a]=x(o[e+a],i*n,t*.62)})}}function To(o,t,e,i){let{gloom:n,fall:a,snowy:s,fresh:r,fog:l}=i,{zenith:c,horizon:u}=o,h=1-.1*n-.05*a*(1-s);je(o.ramp,n),o.zenith=x(c,c*.45+u*.5,n)*h,o.horizon=u*x(1,.93,n)*h,o.cloud*=h,o.shaft*=1-n,o.glow=Math.max(o.glow,.55*n*x(.7,1,a)),o.cover+=.16*n,t.lit*=1-.93*n;for(let d of t.discs)d.halo*=1-.9*n,n>.55&&(d.radius=0);e.snow=Math.max(e.snow,r);let f=Math.min(e.snowLine,Ve);e.snowLine=x(e.snowLine,f,A(.05,.7,r)),e.visible=x(e.visible,$e,l)}var Je={wide:440,tall:620},Qe={wide:.56,tall:.53},_={faster:1.25,left:-200,top:-330,right:360,bottom:440},ti=190,oi=3.2,ei=.05,ii=6,ni=.3,ai=.0035,Dt={ripples:.01,snow:8,inSnowfall:8},si=5,ri=60,K={usual:.35,share:.5,seconds:8},ut=[3.8,6,7.5,9.5],Po=(o,t)=>o<t*.85,I=document.querySelector("canvas");function ko({peakAzimuth:o,peakAway:t,...e}){return{...e,far:6e4,upRows:e.up*C,width:(e.to-e.from)*N,peak:{x:(o-e.from)*N,away:t,azimuth:o*Math.PI/180}}}function ci(o){let{camera:t}=o,e=null,i=({clientX:a,clientY:s})=>({x:a/o.cell,y:s/o.cell});I.onpointerdown=a=>{!a.isPrimary||a.button!==0||(e={startX:a.clientX,startY:a.clientY,x:t.x,lastX:a.clientX,lastTime:a.timeStamp,isTap:!0},t.speed=0,I.setPointerCapture(a.pointerId))},I.onpointermove=a=>{if(!a.isPrimary||!e||(Math.hypot(a.clientX-e.startX,a.clientY-e.startY)>ii&&(e.isTap=!1),e.isTap))return;t.x=e.x-(a.clientX-e.startX)/o.cell;let s=Math.max(1,a.timeStamp-e.lastTime)/1e3;t.speed=x(t.speed,-(a.clientX-e.lastX)/o.cell/s,.4),Object.assign(e,{lastX:a.clientX,lastTime:a.timeStamp})};let n=a=>{!a.isPrimary||!e||(a.type==="pointerup"&&e.isTap&&Wo(o,i(a))?.(),a.timeStamp-e.lastTime>90&&(t.speed=0),e=null)};I.onpointerup=n,I.onpointercancel=n,Ut(I,a=>!e&&Wo(o,i(a))),o.isDragging=()=>e!==null&&!e.isTap}function Ro({weather:o,clouds:t}){o.turn(),t.wanted=K.usual}function Wo(o,{x:t,y:e}){let{life:i,camera:n,view:a,place:s,cap:r,rings:l}=o,c=i.answerTo({x:t,y:e});if(c)return c;let[u,h]=[t+n.x,e-a.horizon];if(i.isWater(u,h))return()=>{l.unshift([u,h,0]),l.length=Math.min(l.length,Y)};if(h>=0)return null;let f=Math.abs(u-s.peak.x);return f<330&&-h<s.peak.rise*Math.max(0,1-f/330)+30?()=>r.press():()=>Ro(o)}var bo=(o,t)=>P(o,0,Math.max(0,t.place.width-t.view.width));function li(o,t,e){let{camera:i}=t;e?i.speed=x(i.speed,e*ti,1-Math.exp(-o*7)):t.isDragging()||(i.speed*=Math.exp(-o*oi)),t.isDragging()||(i.x+=i.speed*o),i.x=bo(i.x,t)}function ui(o,t,e){return o.isLampHour=t>ni,o.lamp.step(e,o.isLampHour),x(t,o.lamp.wantsLit?1:0,o.lamp.share)}var hi=(o,{gloom:t,fog:e})=>Math.max(A(ut[0],ut[1],o)*(1-A(ut[2],ut[3],o))*(1-t*.4),e*.7);function fi(o,t){let{clock:e,weather:i,view:n,camera:a,place:s,life:r,cap:l,rings:c}=o,u=Tt(e.day),h=ho(e.hour,u),f=go(s,e.hour,u);To(h,f,u,i),h.cover+=(o.clouds.now-K.usual)*K.share,f.burn*=1-i.gloom,n.moving.clear(),o.frontPan=Math.round(a.x+(_.faster-1)*(a.x+n.width/2-s.peak.x));let d=[o.frontPan-_.left,-n.horizon-_.top],v={pan:Math.round(a.x),frontPan:o.frontPan,corner:d,sky:f,season:u,weather:i,hour:e.hour,day:e.day,time:o.time};r.draw(n.moving,n,v),n.draw({...v,tone:h,clock:e.nights*24+e.hour+o.time*ai,cap:l.share,mist:hi(e.hour,i),litShare:Eo(e.hour),snowLine:vo(e.day),rings:c,drift:o.drift,lamp:ui(o,h.glow,t)})}function pi(o,t,e){let i=new Date,{clock:n,weather:a,cap:s,life:r}=o;o.time+=t,n.step(t,nt(i),St(i)),a.step(t,n.day,n.hour),s.step(t,a),o.clouds.now+=(o.clouds.wanted-o.clouds.now)*(1-Math.exp(-t/K.seconds)),o.drift[0]+=t*Dt.ripples*a.wind,o.drift[1]+=t*(Dt.snow+Dt.inSnowfall*a.fall);for(let l of o.rings)l[2]+=t;o.rings=o.rings.filter(([,,l])=>l<si),n.day!==o.frontDay&&_o(o),li(t,o,e()),r.step(t,o),fi(o,t)}function mi(o,t,e){let i=new X(o.width+_.right-_.left,_.bottom-_.top);return t(i.from(-_.left,-_.top),e),i}function _o(o){o.frontDay=o.clock.day,o.view.wearFront(mi(o.place,o.drawFront,Tt(o.clock.day)))}async function Do({place:o,drawFront:t,openLife:e}){let[i,n]=await Promise.all(["land.webp","paint.webp"].map(eo)),a=Kt(lo[b("s",-1)]??null),s={place:o,drawFront:t,clock:a,weather:new lt(P(b("w",0)|0,0,3),a.day,a.hour,o.eye),view:new ct(I,o,{land:i,paint:n}),camera:{x:0,speed:0},cap:new st(b("cap",null,0,1)),lamp:new at,clouds:{now:K.usual,wanted:K.usual},drift:[0,0],rings:[],cell:1,time:b("from",0)},{view:r,camera:l}=s;_o(s),Ct(I,u=>{let h=l.x+(r.width??0)/2,f=Po(u.width,u.height)?"tall":"wide";s.cell=u.cssPerPixel,r.size(u.width,u.height,Math.round(u.height*Qe[f])),l.x=bo((r.wasSized?h:b("x",o.peak.x+o.beside*Math.min(1,u.width/700)))-u.width/2,s),r.wasSized=!0},(u,h)=>Je[Po(u,h)?"tall":"wide"]),s.life=e(s),ci(s),document.querySelector("#sky").onclick=()=>Ro(s),document.querySelector("#cap").onclick=()=>s.cap.press(),Gt();let c=$t();s.advance=u=>pi(s,u,c),s.advance(0),document.querySelector("#msg").remove(),globalThis.scene=s,Vt(ri,u=>s.advance(Math.min(ei,u))),Wt(s.weather,u=>{s.clouds.wanted=u})}var Lo=180/Math.PI,No=N*Lo,di=C*Lo,j=(o,[t,e,i])=>[o+t/i*No,e/i*di],J=(o,t,e,i,n,a)=>o.quad(e.map(s=>j(t,s)),i,n,a);function Lt(o,t,e,i,n,a,s,r){let[l,c]=[j(t,e),j(t,i)];o.line(...l,...c,a,s,u=>n/(e[2]+(i[2]-e[2])*u)*No,r)}var Io={from:105,until:290},ft=({day:o})=>o>Io.from&&o<Io.until?p.leaf:p.straw;function Nt({turf:o,accent:t,day:e},i){return e>280&&e<345?{share:e>325?x(.7,0,(e-325)/20):.9,ink:i?p.gold:t>.4?p.red:p.gold}:{share:Math.max(0,o*1.3-.25),ink:p.leaf}}var ht=k(3);function Oo(o,t,e,i,{share:n,ink:a}){let s=Math.round(n*i*1.5);for(let r=0;r<s;r++)o.dot(t+(ht()-.5)*i,e+(ht()-.5)*i,.35+ht()*.4,a,ht()<.3?E.top:E.solid)}function Fo(o,t,{x:e,foot:i,tall:n,thick:a,leaves:s}){let r=(t()-.5)*.05,l=.22+t()*.08;for(let c=l;c<.985;c+=.007+t()*.012){let u=t()<.5?-1:1,h=Math.sin(Math.PI*((1-c)/(1-l))**.62*.72),f=(n*.115*h+1.5)*(.55+t()*.6),[d,v]=[e+n*r*c,i-n*c],[m,g]=[d,v],y=Math.max(3,Math.round(f/4));for(let S=1;S<=y;S++){let M=S/y,T=d+u*f*M,W=v+f*(.34*M-.52*M*M);o.line(m,g,T,W,.2+.06*M,p.bark),t()<.8&&o.line(T,W,T+u*t()*2,W+1+t()*3,.27,p.bark),Oo(o,T,W,7,s),[m,g]=[T,W]}}o.line(e,i,e+n*r,i-n,c=>.15+.05*c,p.bark,c=>Math.max(1,a*(1-c)))}function zo(o,t,{x:e,y:i,angle:n,long:a,thick:s,leaves:r,deepest:l=7}){let c=[],u=[],h=(f,d,v,m,g,y)=>{let[S,M,T]=[f,d,v],W=5;for(let F=0;F<W;F++){let G=S+Math.cos(T)*m/W,et=M+Math.sin(T)*m/W,L=g*(1-.3*F/W);o.line(S,M,G,et,.13+y*.012,p.bark,L),L>3&&u.push([S+L*.3,M-L*.1,G+L*.28,et-L*.1]),L<4&&y>2&&Math.abs(Math.sin(T))<.75&&c.push({x:G,y:et-L/2,along:Math.tan(T)}),[S,M]=[G,et],T+=(t()-.5)*.34}if(y>=l||m<5){Oo(o,S,M,15,r);return}let Ot=t()<.35?3:2;for(let F=0;F<Ot;F++){let G=(F-(Ot-1)/2)*(.62+t()*.4)+(t()-.5)*.3;h(S,M,T+G,m*(.62+t()*.24),Math.max(1,g*.66),y+1)}};h(e,i,n,a,s,0);for(let f of u)o.line(...f,()=>.17+.12*t(),p.bark,1,E.top);return c}var D=ko({from:175,to:325,up:13,near:12,eye:989,peakAzimuth:246.6,peakAway:16998,beside:0});D.peak.rise=128;var w=D.peak.x,It=8,xi=440,Co={left:4.6,right:6.6,near:30,far:66,above:.55,post:4},Q={x:-306,foot:214,long:78,thick:17},tt=o=>178-36*Math.min(1.5,Math.abs((o+10)/330))**2.2+3*Math.sin(o/57+1)+1.4*Math.sin(o/19+2);function wi(o,t,e){let i=ft(e);for(let n=-D.width;n<D.width;n++){let a=Math.round(tt(n));for(let s=a;s<xi;s++){let r=(s-a)/26+.5*Math.sin(n/17+s/9)+(t()-.5)*.5;s-a<3?o.dot(w+n,s,.22+.04*(s-a),p.bark):r<.9?o.dot(w+n,s,.36+.1*r+.12*(t()-.5),p.bark,E.top):o.dot(w+n,s,.32+.1*t(),i,E.top)}}for(let n=0;n<700;n++){let a=(t()-.5)*D.width*1.6,s=tt(a)+2+t()**2*40,r=1+Math.round(t()*(s/90));o.rect(w+a,s,r,1,.5+t()*.16,p.grey,E.top),o.rect(w+a,s+1,r,1,.18,p.dark)}for(let n=0;n<6e3;n++){let a=(t()-.5)*D.width*1.6,s=tt(a)+24+t()*180;o.line(w+a,s,w+a+(t()-.5)*3,s-2-t()*5,.26+t()*.3,i,1,t()<.3?E.top:E.solid)}}function vi(o){let{left:t,right:e,near:i,far:n,above:a,post:s}=Co,r=It-a;for(let c=n;c>=i;c-=s)for(let u of[t+.1,e-.1])Lt(o,w,[u,r-.05,c],[u,It+.9,c],.2,.17,p.wood);J(o,w,[[t,r,i],[e,r,i],[e,r+.22,i],[t,r+.22,i]],.2,p.wood),J(o,w,[[t,r,n],[t,r,i],[t,r+.22,i],[t,r+.22,n]],.18,p.wood),J(o,w,[[t,r,n],[e,r,n],[e,r,i],[t,r,i]],.24,p.wood);let l=46;for(let c=0;c<l;c++){let[u,h]=[n-(n-i)*c/l,n-(n-i)*(c+.86)/l];J(o,w,[[t,r,u],[e,r,u],[e,r,h],[t,r,h]],.5+.07*Math.sin(c*2.7),p.wood,E.top)}for(let c of[n,(n+i)/2+2])Lt(o,w,[t+.1,r,c],[t+.1,r-.75,c],.2,.3,p.wood)}function Uo(o,t){let e=k(29);vi(o);let i=Nt(t,!0);for(let[a,s,r,l]of[[296,176,232,3],[336,178,290,5],[372,172,250,4],[430,176,300,5]])Fo(o,e,{x:w+a,foot:s,tall:r,thick:l,leaves:i});let n=zo(o,k(7),{x:w+Q.x,y:Q.foot,angle:-Math.PI/2+.12,long:Q.long,thick:Q.thick,leaves:Nt(t,!1),deepest:8});return wi(o,e,t),n.filter(({x:a,y:s})=>a>w+Q.x&&s<40)}function Go(){let[t,e]=j(w,[Co.left-1.1,It,50]);return{x:t,y:e}}var V=17,gi=6,pt=class{constructor(){this.spot=Go(),this.rocking=0,this.phase=0}step(t,e){this.rocking=Math.max(0,this.rocking-t/gi),this.phase+=t*(1.1+this.rocking*2.2+e*.2)}isNear(t,e){return Math.abs(t-this.spot.x+V*.6)<V+4&&Math.abs(e-this.spot.y)<11}draw(t){let e=Math.sin(this.phase)*(.02+.08*this.rocking),i=Math.sin(this.phase*.7+1)*(.5+this.rocking),n=this.spot.x-V*.6;for(let a=-V;a<=V;a++){let s=a/V,r=this.spot.y-4-3.2*s*s*s*s-.8*s+a*e+i,l=this.spot.y+1.6*(1-s**6)+i*.4;for(let c=Math.round(r);c<=l;c++){let u=(c-r)/Math.max(1,l-r);t.dot(n+a,c,u<.2?.62:.4-.14*u,u<.2?p.white:p.blue)}Math.abs(s)<.8&&t.dot(n+a,Math.round(r)-1,.16,p.dark),t.far=.45;for(let c=1;c<6;c++)(c+Math.floor(this.phase))%2&&Math.abs(s)<1-c*.05&&t.dot(n+a+Math.sin(c+this.phase)*1.2,l+c,.24,p.blue);t.far=0}for(let a of[-6,4])t.rect(n+a,this.spot.y-5+i+a*e,3,1,.55,p.wood,E.top)}};var Ei=[-236,-186,-92,30,188,236,300],yi=13,mt=class{constructor(){let t=k(41);this.stalks=Ei.flatMap(e=>Array.from({length:yi},()=>{let i=e+(t()+t()-1)*26;return{x:w+i,y:tt(i)+10+t()*16,tall:22+t()*26,lean:(t()-.5)*9,phase:t()*2}})).sort((e,i)=>e.y-i.y)}draw(t,e,i,n){let a=ft(n),s=a===p.leaf?p.leaf:p.white;for(let{x:r,y:l,tall:c,lean:u,phase:h}of this.stalks){let f=.5+.5*Math.sin(e*.45-r*.012),d=u+i*(3+5*f+1.6*Math.sin(e*1.9+h*3)),v=m=>[r+d*m*m,l-c*m+Math.abs(d)*.18*m*m];for(let m=0;m<c;m++)t.dot(...v(m/c),.34+.16*m/c,a,E.ahead);for(let m=0;m<8;m++){let[g,y]=v(1+m*.022);t.dot(g+m*.35,y+m*.25,.78,s,E.ahead),m>1&&m<7&&t.dot(g+m*.35,y+m*.25+1,.62,s,E.ahead)}}}};var O=([o,t],e)=>o+(t-o)*e(),ot=(o,t)=>o[Math.floor(t()*o.length)];var Ai=14,Si=3.2,Mi=5,Ti=5,dt={left:w-330,right:w+300,top:46,bottom:128},Pi=[{x:w-96,y:84,side:1},{x:w-122,y:78,side:1},{x:w-150,y:92,side:1,isGrey:!0},{x:w+168,y:62,side:-1}],Ho={from:18.5,until:5.5},Wi=["..........WWo","..........Wk.","..........W..","..ww.....WW..",".WWWWww..W...","WWWWWWWWWW...",".WWWWWWWWw...","..wwwwwww...."],ki=["...WW....WWo.","..WWWWw..Wk..","..WWWWWw.W...",".WWWWWWWwWW..",".WWWWWWWWW...","WWWWWWWWWW...",".WWWWWWWWw...","..wwwwwww...."],Ri=["....WW.......","..WWWWWw.....",".WWWWWWWWw...","WWWWWWWWWW...",".WWWWWWWWw...","..wwwwwww...."],bi={W:[.98,p.white],w:[.74,p.white],o:[.7,p.orange],k:[.1,p.dark]},xt=class{constructor(){this.random=k(Date.now()%1e5+5),this.swans=Pi.map(t=>({...t,wantsY:t.y,hurry:0,turnIn:O([20,70],this.random),phase:this.random()*9}))}near(t,e){return this.swans.find(i=>Math.hypot(i.x-t,(i.y-4-e)*1.2)<Ai)}step(t,e){this.isAsleep=e>Ho.from||e<Ho.until;for(let i of this.swans){i.phase+=t,i.hurry=Math.max(0,i.hurry-t/Ti);let n=this.isAsleep&&i.hurry===0?0:Si*(.6+.4*Math.sin(i.phase*1.6))*(1+i.hurry*Mi);i.x+=i.side*n*t,i.y+=P(i.wantsY-i.y,-1,1)*t*1.2,i.turnIn-=t;let a=i.x<dt.left&&i.side<0||i.x>dt.right&&i.side>0;(i.turnIn<0||a)&&(i.side=a?-i.side:i.side*(this.random()<.5?-1:1),i.wantsY=O([dt.top,dt.bottom],this.random),i.turnIn=O([25,80],this.random))}}draw(t,e,i,n){for(let a of[...this.swans].sort((s,r)=>s.y-r.y)){let s=a.hurry>.15?ki:this.isAsleep?Ri:Wi,r=x(.7,1.35,P((a.y-40)/90,0,1));this.drawOne(t,a,s,r,e,i,n)}}drawOne(t,e,i,n,a,s,r){let[l,c]=[Math.round(i.length*n),Math.round(i[0].length*n)],[u,h]=[e.x+a,e.y+s];t.far=.06;for(let f=0;f<l;f++)for(let d=0;d<c;d++){let v=i[Math.floor(f/n)]?.[Math.floor(d/n)],m=bi[v==="k"&&n<1.15?"W":v];if(!m)continue;let g=m[0]*(e.isGrey?.72:1),y=u+e.side*(d-c/2);t.dot(y,h-l+f,g,m[1]);let S=Math.floor((l-f)*.6);(S+Math.floor(r*2))%3&&t.dot(y+Math.sin(S*1.3+r*2)*.8,h+S,g*.62,m[1])}if(!this.isAsleep||e.hurry>0)for(let f=3;f<16+e.hurry*22;f+=2){let d=u-e.side*(c/2+f-4);for(let v of[-1,1])t.dot(d,h+v*f*.16,.82-f*.006,p.white)}t.far=0}};var _i=11,Di=90,Bo=[.7,4.5],Li=.22,Ni=150,Ii=[14,30],Oi=26,Xo={from:17,until:6.4},Fi=[".dWW.","bbWoW","bWWWW",".WWW.","..w.."],zi={W:[.98,p.white],w:[.6,p.white],b:[.36,p.bark],d:[.2,p.dark],o:[.08,p.dark]},wt=class{constructor(t,e){this.random=k(Date.now()%1e5),this.trees=[t,e],this.settle(0),this.birds=Array.from({length:_i},()=>{let i=ot(this.spots,this.random);return{spot:i,x:i.x,y:i.y,move:null,wait:O(Bo,this.random),side:this.random()<.5?-1:1}})}settle(t){this.tree=t;let e=this.trees[t],i=ot(e,this.random);this.spots=e.filter(n=>Math.hypot(n.x-i.x,n.y-i.y)<Di/2)}startle(){this.settle(1-this.tree),this.comeBack=this.tree===1?O(Ii,this.random):null,this.birds.forEach((t,e)=>{t.wait=e*.09+this.random()*.25,t.isLeaving=!0})}isNear(t,e){return!this.isAsleep&&this.birds.some(i=>Math.hypot(i.x-t,i.y-e)<Oi)}step(t,{clock:e,weather:i}){this.isAsleep=e.hour>Xo.from||e.hour<Xo.until||i.fall>.5,this.comeBack!==null&&this.comeBack!==void 0&&(this.comeBack-=t,this.comeBack<0&&this.startle());for(let n of this.birds)this.stepBird(n,t)}stepBird(t,e){if(t.move){let{move:r}=t;r.passed+=e;let l=Math.min(1,r.passed/r.seconds);t.x=x(r.from.x,r.to.x,l),t.y=x(r.from.y,r.to.y,A(0,1,l))-r.arc*Math.sin(Math.PI*l)+(r.isFlight?5*Math.sin(r.passed*7)*(1-l):0),l===1&&(t.move=null);return}if(t.wait-=e,t.wait>0)return;let i=this.spots.filter(r=>Math.hypot(r.x-t.x,r.y-t.y)<22),n=t.isLeaving||!i.length?ot(this.spots,this.random):ot(i,this.random),a=Math.hypot(n.x-t.x,n.y-t.y),s=a>40;t.side=Math.sign(n.x-t.x)||t.side,t.move={from:{x:t.x,y:t.y},to:n,passed:0,seconds:s?a/Ni:Li,arc:s?10+this.random()*14:3,isFlight:s},t.isLeaving=!1,t.wait=O(Bo,this.random)}draw(t){if(!this.isAsleep)for(let{x:e,y:i,move:n,side:a}of this.birds){let[s,r]=[Math.round(e),Math.round(i)],l=n?.isFlight&&Math.sin(n.passed*34)>0,c=(u,h,f,d)=>t.dot(s+u*a,r+h,f,d,E.ahead);for(let u=0;u<6;u++)c(-3-u,n?-2:-1+Math.floor(u*.7),.14,p.dark);if(Fi.forEach((u,h)=>[...u].forEach((f,d)=>{f!=="."&&c(d-2,h-4,...zi[f])})),n)for(let u of[1,2,3,4])c(-u+1,l?-4-u:-2+u,.4,p.bark)}}};var Ci=Array.from({length:40},(o,t)=>({x:w+306+t*37%62,y:-20+t*53%130})),Ui=7,Yo=[];function Gi(o){let t=new wt(Yo,Ci),e=new xt,i=new pt,n=new mt,{view:a}=o;return{answerTo:({x:r,y:l})=>{let c=l-a.horizon,u=[r+o.frontPan,c];if(t.isNear(...u))return()=>t.startle();if(i.isNear(...u))return()=>{i.rocking=1};let h=e.near(r+o.camera.x,c);return h?()=>{h.hurry=1}:null},isWater:(r,l)=>l>Ui,step(r){t.step(r,o),e.step(r,o.clock.hour),i.step(r,o.weather.wind)},draw(r,l,{pan:c,frontPan:u,time:h,weather:f,season:d}){e.draw(r,-c,a.horizon,h);let v=r.from(-u,a.horizon);i.draw(v),n.draw(v,h,f.wind,d),t.draw(v)}}}await Do({place:D,drawFront:(o,t)=>{Yo=Uo(o,t)},openLife:Gi});
