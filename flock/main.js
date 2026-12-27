var p=(o,t,e)=>Math.max(t,Math.min(e,o)),v=(o,t,e)=>o+(t-o)*e,ie=o=>o*o*(3-2*o),W=(o,t,e)=>ie(p((e-o)/(t-o),0,1));function et(o){let t=o|0,e=()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,t|1);return s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return e.setAside=s=>{let n=et(t);return t=t+Math.imul(s,1831565813)|0,n},e}var M=0,E=1,P=2,A=3,f=1/30,w=7,_=2.25,re=3,st=10,ae=5,ce=16,xt=9.8,he=26,le=[.2,1.15],St=3.2,Et=.12,yt=1.1,ue=2.2,fe=22,vt=.32,me=60,At=.34,de=24,pe=1.3,xe=.06,Se=.985,Ee=.35,ye=3.5,_t=[4,22],ve=16,Ae=6,_e=7,Re=15,we=6,Rt=78,Te=[25,70],De=200,I=21,be=6,Me=14,ge=13,Oe=6,Ie=1.1,Pe=9,Ce=["x","y","vx","vy","ax","ay","newAx","newAy","bank","fear","zigAt","zigPower","zigSide","room","bed"],wt=-99,u={x:0,y:0},b=new Float32Array(w),k=class{constructor(t,e=5){this.n=t,this.random=et(e);for(let s of Ce)this[s]=new Float32Array(t);this.state=new Uint8Array(t),this.near=new Int16Array(t*w).fill(-1),this.zigAt.fill(wt),this.time=0,this.tick=0,this.home={x:0,y:I},this.fitTo(1/0),this.mode="circle",this.pour={x:0,until:0},this.center={x:0,y:I,count:0},this.threats=[];for(let s=0;s<t;s++)this.room[s]=v(...le,this.random())}bell(){return(this.random()+this.random()+this.random())/1.5-1}fitTo(t){this.rangeX=p(t*.21,..._t),this.homingX=vt*2*p(ve/this.rangeX,1,3)}release(t,e,s,n){this.state[t]=E,this.x[t]=e,this.y[t]=s,this.vx[t]=n,this.vy[t]=0,this.zigAt[t]=wt,this.fear[t]=0}arrive(t,e=Rt){let s=this.random()<.5?-1:1,n=10+this.random()*14;this.each(M,t,i=>{this.release(i,s*(e+this.bell()*9),n+this.bell()*3,-s*st)})}clear(){this.state.fill(M),this.home.y=I}scatter(t){for(let e=t;e>0;){let s=Math.min(e,Math.ceil(v(...Te,this.random())));this.arrive(s,this.random()*this.rangeX*1.6),e-=s}}each(t,e,s){for(let n=0,i=e;n<this.n&&i>0;n++)this.state[n]===t&&(s(n),i--)}countIn(t){let e=0;for(let s=0;s<this.n;s++)this.state[s]===t&&e++;return e}putToBed(t){this.each(M,t,e=>{this.state[e]=A,this.x[e]=this.bell()*24,this.y[e]=_})}rise(t){this.each(A,t,e=>this.flush(e))}flush(t){this.release(t,this.x[t],_,(this.random()-.5)*st),this.vy[t]=5+this.random()*4}step(){this.time+=f,this.tick++,this.moveHome(),this.findCenter();for(let t=0;t<this.n;t++){let e=this.state[t];e===P&&this.drop(t),e===A&&this.threats.some(s=>this.isNear(t,s))&&this.flush(t),e===E&&((t+this.tick)%re===0&&this.findNeighbors(t),this.steer(t))}for(let t=0;t<this.n;t++)this.state[t]===E&&(this.move(t),this.mode==="roost"&&this.maybeDrop(t),this.mode==="leave"&&Math.abs(this.x[t])>Rt&&(this.state[t]=M))}get isAsleep(){return this.countIn(A)>0}isAnyoneNear(t){return this.state.some((e,s)=>(e===E||e===A)&&this.isNear(s,t))}isNear(t,e){return Math.hypot(this.x[t]-e.x,this.y[t]-e.y)<e.reach}moveHome(){let{home:t,time:e,mode:s}=this,n=s==="roost"?be:I+4*Math.sin(e*.23);t.y+=(n-t.y)*f/Me,t.x=s==="leave"?-De:7*Math.sin(e*.071)*this.rangeX/_t[1]}findCenter(){let t=0,e=0,s=0;for(let n=0;n<this.n;n++)this.state[n]===E&&(t+=this.x[n],e+=this.y[n],s++);this.center=s?{x:t/s,y:e/s,count:s}:{x:0,y:I,count:s}}maybeDrop(t){let{pour:e}=this;if(this.y[t]<=_){this.state[t]=P,this.bed[t]=this.x[t];return}if(this.y[t]>ge||this.random()>Ie*f)return;let s=this.time<e.until;s&&Math.abs(this.x[t]-e.x)>Oe||!s&&Math.abs(this.x[t])>this.rangeX||(s||(e.x=this.x[t]),e.until=this.time+.8,this.state[t]=P,this.bed[t]=e.x+this.bell()*7)}drop(t){let e=this.bed[t]-this.x[t];this.vx[t]+=(p(e*2,-7,7)-this.vx[t])*.12,this.vy[t]+=(-Pe-this.vy[t])*.1,this.bank[t]=.9,this.x[t]+=this.vx[t]*f,this.y[t]+=this.vy[t]*f,!(this.y[t]>_)&&(this.y[t]=_,this.state[t]=A)}findNeighbors(t){let{x:e,y:s,state:n,near:i}=this,r=t*w,a=w-1;b.fill(1/0),i.fill(-1,r,r+w);for(let h=0;h<this.n;h++){if(n[h]!==E||h===t)continue;let l=(e[h]-e[t])**2+(s[h]-s[t])**2;if(l>=b[a])continue;let c=a;for(;c>0&&b[c-1]>l;)b[c]=b[c-1],i[r+c]=i[r+c-1],c--;b[c]=l,i[r+c]=h}}steer(t){u.x=0,u.y=0,this.heedNeighbors(t),this.stayHome(t),this.heedThreats(t),this.zig(t),this.keepSpeed(t);let e=Math.min(1,he/(Math.hypot(u.x,u.y)+1e-6));this.newAx[t]=u.x*e,this.newAy[t]=u.y*e}heedNeighbors(t){let{x:e,y:s,vx:n,vy:i,ax:r,ay:a,near:h}=this,l=this.room[t],c=0,m=0,d=0,x=0,H=0;for(let D=t*w;D<(t+1)*w;D++){let y=h[D];if(y<0)break;c++;let Q=e[y]-e[t],J=s[y]-s[t],tt=Math.hypot(Q,J)+.001;if(m+=n[y]+r[y]*Et,d+=i[y]+a[y]*Et,x+=Q,H+=J,tt<l){let pt=fe*(1-tt/l)/tt;u.x-=Q*pt,u.y-=J*pt}this.maybeCopyZig(t,y)}if(!c)return;let R=yt+(ue-yt)*this.fear[t];u.x+=(m/c-n[t])*St+x/c*R,u.y+=(d/c-i[t])*St+H/c*R}stayHome(t){let{home:e}=this,s=e.x-this.x[t],n=e.y-this.y[t],i=Math.max(0,Math.abs(s)-this.rangeX),r=Math.max(0,Math.abs(n)-Ae);u.x+=Math.sign(s)*Math.min(14,i*this.homingX),u.y+=Math.sign(n)*Math.min(14,r*vt*4),this.joinCrowd(t),this.mode!=="roost"&&(u.y+=Math.max(0,_e-this.y[t])*9)}joinCrowd(t){let e=this.center.x-this.x[t],s=this.center.y-this.y[t],n=Math.hypot(e,s)+.01,i=p((n-Re)*.4,0,we)/n;u.x+=e*i,u.y+=s*i}heedThreats(t){for(let e of this.threats){let s=this.x[t]-e.x,n=this.y[t]-e.y,i=Math.hypot(s,n)+.01;if(i>e.reach)continue;let r=me*(1-i/e.reach)/i;u.x+=s*r,u.y+=n*r,e.isGentle||this.startZig(t,1)}}maybeCopyZig(t,e){let s=this.time-this.zigAt[e];if(s<xe||s>At)return;let n=this.zigPower[e]*Se;n>Ee&&this.startZig(t,n)}startZig(t,e){this.time-this.zigAt[t]<pe||(this.zigAt[t]=this.time,this.zigPower[t]=e,this.zigSide[t]=this.vx[t]<0?-1:1,this.fear[t]=Math.max(this.fear[t],e))}zig(t){let e=(this.time-this.zigAt[t])/At;if(e>=1)return;let s=de*this.zigPower[t]*this.zigSide[t]*Math.sin(e*2*Math.PI),n=Math.hypot(this.vx[t],this.vy[t])+.01;u.x+=-this.vy[t]/n*s,u.y+=this.vx[t]/n*s}keepSpeed(t){let e=this.vx[t],s=this.vy[t],n=Math.hypot(e,s)+.01,r=(st*(1+this.fear[t]*.2)-n)*1.4-xt*.35*s/n;u.x+=e/n*r+this.bell()*2.5,u.y+=s/n*r+this.bell()*2.5}move(t){let{x:e,y:s,vx:n,vy:i,ax:r,ay:a}=this;r[t]=this.newAx[t],a[t]=this.newAy[t],n[t]+=r[t]*f,i[t]+=a[t]*f;let h=Math.hypot(n[t],i[t])+.001,l=p(h,ae,ce)/h;n[t]*=l,i[t]*=l,e[t]+=n[t]*f,s[t]=Math.max(_,s[t]+i[t]*f);let c=Math.abs(r[t]*i[t]-a[t]*n[t])/h;this.bank[t]+=(Math.atan(c/xt)-this.bank[t])*.5,this.fear[t]*=1-f/ye}};var U=([o,t],e)=>o+(t-o)*e();var Le=[3,5],Ne=[22,45],Ge=80,Fe=[3,6],ot=12,He=21,Tt=22,C=33,Dt=5,We=6.5,bt=8,Y=75,z=class{constructor(t){this.flock=t,this.random=t.random.setAside(4096),this.isHere=!1,this.isWanted=!1,this.isCalled=!1,this.mode="away",this.untilSec=6,this.passesLeft=0,this.side=1,this.reach=Dt,Object.assign(this,{x:Y,y:C,vx:0,vy:0})}step(){this.untilSec-=f,this.mode==="away"?this.maybeCome():this.mode==="circle"?this.circle():this.mode==="stoop"?this.stoop():this.leave()}call(){this.isCalled=this.flock.center.count>0,this.isCalled&&(this.mode==="away"||this.mode==="circle")&&(this.untilSec=0)}maybeCome(){let t=this.isWanted&&this.flock.center.count>=Ge;this.untilSec>0||!(t||this.isCalled)||(this.side=this.random()<.5?-1:1,Object.assign(this,{x:this.side*Y,y:C,vx:-this.side*ot,vy:0}),this.passesLeft=Math.round(U(Le,this.random)),this.isHere=!0,this.startCircling())}startCircling(){this.mode=this.passesLeft>0&&(this.isWanted||this.isCalled)?"circle":"leave",this.reach=Dt,this.untilSec=U(Fe,this.random)}circle(){let{center:t}=this.flock;this.flyTo(t.x+this.side*Tt,C,ot,1.6);let e=Math.abs(this.x-t.x)<Tt+6&&this.y>C-6;this.untilSec>0||!e||(this.mode="stoop",this.reach=We,this.untilSec=3.5,this.passesLeft--)}stoop(){let{center:t}=this.flock;this.flyTo(t.x-this.side*9,Math.max(bt+3,t.y-5),He,3),!(!((this.x-t.x)*this.side<-5)&&this.y>bt&&this.untilSec>0)&&(this.side=-this.side,this.startCircling())}leave(){this.flyTo(this.side*Y*1.4,C+4,ot,1.2),!(Math.abs(this.x)<Y)&&(this.isHere=!1,this.isCalled=!1,this.mode="away",this.untilSec=U(Ne,this.random))}flyTo(t,e,s,n){let i=t-this.x,r=e-this.y,a=Math.hypot(i,r)+.01;this.vx+=(i/a*s-this.vx)*n*f,this.vy+=(r/a*s-this.vy)*n*f,this.x+=this.vx*f,this.y+=this.vy*f}};var L=Math.PI/180,nt=51.15*L,it=-22*L,rt=12,Ot=Math.acos(-Math.tan(nt)*Math.tan(it))/L/15,N=rt+Ot,ke=rt-Ot,Ue=-32,Ye=-10,ze=9,Xe=-20,Be=-14,Ke=8,Mt=36,Ze=1.6,Ve=5;function It(o){let t=(o-rt)*15*L,e=Math.sin(nt)*Math.sin(it)+Math.cos(nt)*Math.cos(it)*Math.cos(t);return Math.asin(e)/L}function gt(o,t){let e=(o-N)*60,s=(o-ke)*60;if(e>ze||s<Be)return{mode:"roost",wanted:0,hasFalcon:!1};if(s<Ke)return{mode:"leave",wanted:0,hasFalcon:!1};let n=W(Ue,Ye,e);return{mode:"circle",wanted:Math.round(Mt+(t-Mt)*n),hasFalcon:e>Xe}}var X=class{constructor(t,e){this.flock=t,this.falcon=e,this.waitSec=0,this.total=t.n}settle(t){let{mode:e,wanted:s}=gt(t,this.total);this.flock.clear(),e==="circle"?this.flock.scatter(s):this.flock.putToBed(this.total)}step(t,e){let{flock:s,falcon:n}=this,{mode:i,wanted:r,hasFalcon:a}=gt(t,this.total);n.isWanted=a;let h=s.countIn(E);s.mode=i,this.waitSec-=e,!(this.waitSec>0)&&(i!=="roost"&&s.countIn(A)>0?this.wakeSome():i==="circle"&&h<r?this.bringSome(r-h):i==="roost"&&h===0&&s.putToBed(this.total-(s.n-s.countIn(M))))}wakeSome(){this.waitSec=Ve,this.flock.rise(Math.ceil(this.total*.22))}bringSome(t){this.waitSec=Ze,this.flock.arrive(Math.ceil(Math.min(t,10+this.flock.random()*t*.4)))}};var je=.2,$e=.4,qe=.52,Pt=1.5,Qe=.9,Je=38,ts=.618,es=1.4,ss=1.5,os=[.8,1.35],B=class{draw(t,e,s,n,i){Object.assign(this,{ink:t,camera:e}),t.fill(0);for(let r=0;r<s.n;r++)(s.state[r]===E||s.state[r]===P)&&this.drawStarling(s,r,i);n.isHere&&this.drawFalcon(n,i)}drawStarling(t,e,s){let n=v(...os,e*ts%1),i=this.camera.scale*n,r=this.column(t.x[e]+t.vx[e]*s),a=this.row(t.y[e]+t.vy[e]*s),h=Math.hypot(t.vx[e],t.vy[e])+.01,l=t.vx[e]/h,c=-t.vy[e]/h,m=je/2*i,d=Math.sin(t.bank[e])**2,x=(qe+Pt*d*.4)*n;this.dot(r+l*m,a+c*m,x),this.dot(r-l*m,a-c*m,x),this.dot(r,a,Qe*d);let H=Math.sin(t.time*Je+e*2.4),R=$e/2*i*(.3+.7*d)*(.8+.2*H),D=(Pt*d+.12)*n;this.dot(r-c*R,a+l*R,D),this.dot(r+c*R,a-l*R,D)}drawFalcon(t,e){let s=this.camera.scale*es,n=this.column(t.x+t.vx*e),i=this.row(t.y+t.vy*e),r=Math.hypot(t.vx,t.vy)+.01,a=[t.vx/r,-t.vy/r],h=t.mode==="stoop",l=h?.3:.88+.12*Math.sin(t.untilSec*14),c=h?ss:1,m=(d,x)=>[n+(a[0]*d*c-a[1]*x)*s,i+(a[1]*d*c+a[0]*x)*s];this.line(m(-.35,0),m(.28,0),1);for(let d of[-1,1]){let x=m(.14,d*.3*l);this.line(m(.08,0),x,.9),this.line(x,m(-.18,d*.6*l),.7),this.line(m(-.05,0),m(0,d*.36*l),.8)}}line(t,e,s){let n=Math.ceil(Math.hypot(e[0]-t[0],e[1]-t[1])*1.3)+1;for(let i=0;i<=n;i++)this.dot(t[0]+(e[0]-t[0])*i/n,t[1]+(e[1]-t[1])*i/n,s)}column(t){return this.camera.width/2+(t-this.camera.x)*this.camera.scale}row(t){return this.camera.waterY-t*this.camera.scale}dot(t,e,s){let n=Math.floor(t-.5),i=Math.floor(e-.5),{width:r,height:a}=this.camera;if(n<0||i<0||n+1>=r||i+1>=a)return;let h=t-.5-n,l=e-.5-i,c=i*r+n;this.stain(c,s*(1-h)*(1-l)),this.stain(c+1,s*h*(1-l)),this.stain(c+r,s*(1-h)*l),this.stain(c+r+1,s*h*l)}stain(t,e){this.ink[t]=255-(255-this.ink[t])*Math.max(0,1-e)}};var Lt=`#version 300 es
precision highp float;
precision highp int;
`,Nt=`
float u0(vec2 p) {
p = fract(p * vec2(.1031, .1030));
p += dot(p, p.yx + 33.33);
return fract((p.x + p.y) * p.x);
}
float e1(vec2 p) {
vec2 i = floor(p), f = fract(p);
f *= f * (3. - 2. * f);
float p1 = mix(u0(i), u0(i + vec2(1, 0)), f.x);
float h0 = mix(u0(i + vec2(0, 1)), u0(i + 1.), f.x);
return mix(p1, h0, f.y);
}
float f1(vec2 s) {
return mod(s.x + 2. * mod(s.x + s.y, 2.), 4.) / 4. - .375;
}
`,ns=`#version 300 es
void main() {
vec2 k0 = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(k0 * 2. - 1., 0, 1);
}`;function Gt(o,t={}){let e=o.getContext("webgl2",{antialias:!1,alpha:!1,...t});if(!e)throw new Error("这个浏览器没有 WebGL2");return o.addEventListener("webglcontextlost",s=>s.preventDefault()),o.addEventListener("webglcontextrestored",()=>location.reload()),e.bindVertexArray(e.createVertexArray()),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e}function is(o,t){let e=t.split(`
`);return o.replace(/ERROR: \d+:(\d+): (.*)/g,(s,n,i)=>`着色器第 ${n} 行：${i}
    ${(e[n-1]??"").trim()}`)}function Ct(o,t,e){let s=o.createShader(t);if(o.shaderSource(s,e),o.compileShader(s),!o.getShaderParameter(s,o.COMPILE_STATUS))throw new Error(is(o.getShaderInfoLog(s)??"着色器没编过",e));return s}function Ft(o,t){let e=o.createProgram();if(o.attachShader(e,Ct(o,o.VERTEX_SHADER,ns)),o.attachShader(e,Ct(o,o.FRAGMENT_SHADER,t)),o.linkProgram(e),!o.getProgramParameter(e,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(e));let s={};return{program:e,at:i=>s[i]??=o.getUniformLocation(e,i)}}function Ht(o,t,e=o.TEXTURE_2D,s=o.NEAREST){let n=o.createTexture();o.activeTexture(o.TEXTURE0+t),o.bindTexture(e,n),o.texParameteri(e,o.TEXTURE_MIN_FILTER,s),o.texParameteri(e,o.TEXTURE_MAG_FILTER,s);for(let i of[o.TEXTURE_WRAP_S,o.TEXTURE_WRAP_T,o.TEXTURE_WRAP_R])o.texParameteri(e,i,o.CLAMP_TO_EDGE);return n}var rs=86400,Wt=o=>o%rs;function kt(o){o.drawArrays(o.TRIANGLES,0,3)}var Ut=o=>o.split(" ").flatMap(t=>[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255));var Yt=44,zt=`${Lt}
uniform sampler2D uInk;     
uniform vec2 uSize;
uniform vec3 uRamp[6];      
uniform vec2 uSun;          
uniform float uWaterY;      
uniform float uZenith;      
uniform float uGlow;        
uniform float uStars;
uniform float uTime;        
uniform float uCloud;       
out vec4 outColor;
${Nt}
const float a0 = 21.;   
const float b0 = 3.4;      
vec3 q0(float r1) {
float at = clamp(r1, 0., 1.) * 5.;
int b1 = min(int(at), 4);
return mix(uRamp[b1], uRamp[b1 + 1], at - float(b1));
}
float l1(vec2 s) {
float up = clamp((uWaterY - s.y) / uWaterY, 0., 1.);
float r1 = mix(.86, uZenith, pow(up, .62));
vec2 r0 = (s - uSun) / uSize.y;
r1 += uGlow * .30 * exp(-length(r0 * vec2(.8, 1.7)) * 3.2);
vec2 p = vec2(s.x * .0042 + uCloud, up * 9.);
float j0 = e1(p) * .6 + e1(p * vec2(2.7, 2.1) + 5.) * .4;
float c0 = e1(p + vec2(0, .35)) * .6 + e1((p + vec2(0, .35)) * vec2(2.7, 2.1) + 5.) * .4;
float l0 = smoothstep(.48, .78, j0) * smoothstep(.04, .2, up) * (1. - .5 * up);
r1 += l0 * (-.075 + (c0 - j0) * -.28 * uGlow);
float y0 = 1. - smoothstep(7., 8.5, length(s - uSun));
return max(r1, y0 * (.9 + .1 * uGlow));
}
float w0(vec2 s, float r1) {
float x = s.x / uSize.y;
float up = uWaterY - s.y;
float o0 = 25. + 30. * e1(vec2(x * 1.7 + 3., 1.)) + 5. * e1(vec2(x * 9., 2.));
float d1 = 21. + 13. * e1(vec2(x * 3.1 + 9., 4.)) + 6. * e1(vec2(x * 21., 5.));
if (up < o0) r1 = mix(r1, .60, .75) + .13 * (1. - up / o0);
if (up < d1) r1 = .47 + .16 * (1. - up / d1);
return r1;
}
bool h1(vec2 s, float e0, float m1, float o1, float g1, float seed) {
float i0 = floor(s.x / m1);
for (float k = -4.; k <= 4.; k++) {
float id = i0 + k;
float m0 = u0(vec2(id, seed));
float v0 = o1 * (.45 + .55 * m0);
float up = e0 - s.y;
if (up > v0) continue;
float t0 = e1(vec2(id * m1 * .012 - uTime * .22, seed)) - .3;
float f0 = up / v0;
float a1 = (t0 * .2 + (m0 - .5) * .16) * v0 * f0 * f0;
float d0 = s.x - (id + u0(vec2(id, seed + 7.))) * m1 - a1;
float s0 = (v0 - up) / min(g1, v0 * .45);
float q1 = s0 < 1. ? g1 * .55 * s0 * (1. - s0) : 0.;
q1 *= .5 + u0(vec2(id, floor(up * .5)));
float z0 = fract(f0 * 3. + m0 * 5.);
float g0 = step(.72, z0) * (1. - z0) * 22. * step(f0, .7);
float k1 = m0 > .5 ? 1. : -1.;
if (d0 * k1 > -.55 - q1 * .35 && d0 * k1 < .55 + q1) return true;
if (abs(d0 - k1 * g0) < .6 && g0 > 0.) return true;
}
return false;
}
float p0(vec2 s, float r1) {
float up = uWaterY - s.y;
float p1 = a0 * (.80 + .20 * e1(vec2(s.x * .035, 8.)) + .16 * (u0(vec2(s.x, 3.)) - .5));
float n1 = (u0(vec2(s.x, floor(up / 7.))) - .5) * .05;
if (up < p1) r1 = .21 + .13 * up / a0 * uGlow + n1;
return r1;
}
float j1(vec2 s) {
return p0(s, w0(s, l1(s)));
}
float s1(vec2 s) {
float n0 = s.y - uWaterY;
float i1 = (e1(vec2(s.x * .035 + uTime * .18, n0 * .55 - uTime * .35)) - .5) * (1. + n0 * .16);
vec2 c1 = vec2(s.x + i1 * 5., uWaterY - (n0 + i1) * b0);
c1 = floor(c1) + .5;
float r1 = j1(c1) * .9 - .02;
float x0 = max(texelFetch(uInk, ivec2(c1), 0).r, texelFetch(uInk, ivec2(c1) - ivec2(0, 2), 0).r);
r1 = mix(r1, .16, x0 * .6);
return r1 + i1 * .05 * uGlow;
}
void main() {
vec2 s = floor(vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y)) + .5;
float r1 = s.y < uWaterY ? j1(s) : s1(s);
r1 += step(.9975, u0(floor(s) + 3.)) * uStars * u0(s.yx) * step(s.y, uWaterY - 60.);
if (s.y < uWaterY) r1 = mix(r1, .05, texelFetch(uInk, ivec2(s), 0).r * .93);
float k1 = abs(s.x / uSize.x - .54) * 2.;
float o1 = 34. + 96. * k1 * k1 + 22. * e1(vec2(s.x * .013, 6.));
float e0 = uSize.y;
if (h1(s, e0, 9., o1 + 22., 17., 11.)) r1 = .15;
if (h1(s, e0, 11., o1, 22., 23.)) r1 = .045;
float bank = uSize.y - s.y - 7. - 5. * e1(vec2(s.x * .05, 9.));
if (bank < 0.) r1 = .03;
r1 += f1(s) / 90.;
outColor = vec4(q0(r1), 1);
}
`;var as=34,cs=45,hs=.3,ls=.16,us=20,K=[[-16,"05070e 0a101d 131d2f 1f2e44 32465e 5f7489",.34,0,.5],[-9,"070912 10152a 20263f 363a57 574f6c 8a7485",.38,.25,.25],[-4.5,"0c0a15 1f1a2c 3a2f47 65495c 9b6a6b d29a80",.42,.7,.04],[-.5,"110d13 2b2029 523b44 8a6057 c4906c f0c990",.46,1,0],[4,"13100f 2f2726 5a4b45 917a65 c7ab84 f3deb0",.5,.9,0],[10,"12140f 2c3230 55615d 87938c b9bdac ece6cb",.54,.6,0],[17,"11161a 2a363b 526469 82969a b3c2c0 e6ebe2",.55,.4,0]].map(([o,t,e,s,n])=>({altitude:o,zenith:e,glow:s,stars:n,ramp:Ut(t)}));function fs(o){let t=1;for(;t<K.length-1&&o>K[t].altitude;)t++;let e=K[t-1],s=K[t],n=W(e.altitude,s.altitude,o),i=r=>v(e[r],s[r],n);return{zenith:i("zenith"),glow:i("glow"),stars:i("stars"),ramp:e.ramp.map((r,a)=>v(r,s.ramp[a],n))}}var Z=class{constructor(t){this.canvas=t,this.gl=Gt(t);let{program:e,at:s}=Ft(this.gl,zt);this.at=s,this.gl.useProgram(e),Ht(this.gl,0)}size(t,e){Object.assign(this.canvas,{width:t,height:e}),this.gl.viewport(0,0,t,e),this.ink=new Uint8Array(t*e);let s=e-Yt-as;this.camera={x:0,width:t,height:e,waterY:s,scale:s/cs}}draw({altitude:t,fromSunset:e,time:s,cloud:n}){let{gl:i,at:r,camera:a}=this,{width:h,height:l,waterY:c}=a,m=fs(t);i.texImage2D(i.TEXTURE_2D,0,i.R8,h,l,0,i.RED,i.UNSIGNED_BYTE,this.ink),i.uniform2f(r("uSize"),h,l),i.uniform3fv(r("uRamp"),m.ramp);let d=p(hs+e*ls,-1,1.5)*h;i.uniform2f(r("uSun"),d,c-t*us),i.uniform1f(r("uWaterY"),c),i.uniform1f(r("uZenith"),m.zenith),i.uniform1f(r("uGlow"),m.glow),i.uniform1f(r("uStars"),m.stars),i.uniform1f(r("uTime"),Wt(s)),i.uniform1f(r("uCloud"),n),kt(i)}};var at=24,Xt=440,ms=3e3;function G(o,t,e=-1/0,s=1/0,n=globalThis.location?.search){let i=new URLSearchParams(n).get(o),r=Number.parseFloat(i);return Number.isFinite(r)?p(r,e,s):t}var ht=(o,t=location.search)=>new URLSearchParams(t).has(o),lt=o=>(o%at+at)%at,V=o=>o.getHours()+o.getMinutes()/60+o.getSeconds()/3600;function ds(o,t,e,s=Xt){let n=Math.max(1,Math.round(t*e/s));return{width:Math.ceil(o*e/n),height:Math.ceil(t*e/n),cssPerPixel:n/e}}function Bt(o,t,e=()=>Xt){let s=()=>{let n=ds(innerWidth,innerHeight,devicePixelRatio||1,e(innerWidth,innerHeight));o.style.width=`${n.width*n.cssPerPixel}px`,o.style.height=`${n.height*n.cssPerPixel}px`,t(n)};addEventListener("resize",s),s()}var ps=o=>o.metaKey||o.ctrlKey||o.altKey;function Kt(o,t){o.addEventListener("pointermove",e=>o.classList.toggle("answers",!!t(e)))}function Zt(){xs(),Ss(),addEventListener("keydown",o=>{o.code==="KeyF"&&!o.repeat&&!ps(o)&&Es()})}function xs(){let o,t=e=>{e?.type==="pointermove"&&e.movementX===0&&e.movementY===0||(clearTimeout(o),o=setTimeout(()=>document.body.classList.add("still"),ms),document.body.classList.remove("still"))};for(let e of["pointermove","pointerdown","keydown","wheel"])addEventListener(e,t,{passive:!0});t()}var ct=()=>document.visibilityState==="visible"&&!document.documentElement.matches(".in-house:not(.entered)");function Ss(){let o=!1,t=null,e=async()=>{o=!0;try{t=await navigator.wakeLock.request("screen"),t.addEventListener("release",()=>{t=null})}catch{t=null}o=!1,t&&!ct()&&t.release()},s=()=>{ct()&&!t&&!o?e():!ct()&&t&&t.release()};document.addEventListener("visibilitychange",s),new MutationObserver(s).observe(document.documentElement,{attributeFilter:["class"]}),s()}function Es(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}var lo=1/15;var ys={from:18.5,until:6};var vs=({from:o,until:t},e)=>e>=o||e<t,Vt=o=>vs(ys,o);function jt(o,t){let e=1e3/o-4,s=performance.now(),n=i=>{if(requestAnimationFrame(n),i-s<e)return;let r=(i-s)/1e3;s=i,t(r)};requestAnimationFrame(n)}var Jt=N-26/60,$t=N+14/60,As=8/3600,te=20,_s=3,Rs=60,ut=900,ws=280,Ts=1200,Ds=80,bs=60,Ms=.1,gs=.0011,Os=2.5,Is=3,Ps=.35,Cs=.25,ee=5,j="show",ft="real",qt="held",$=o=>document.querySelector(o),g=$("canvas"),T={x:0,y:0,reach:0,isGentle:!0,untilSec:0},S=Jt,F=j,mt=1,O=0,q=0;function dt(o){let t=V(new Date);ht("t")?F=qt:F=Vt(t)?ft:j,S={[qt]:lt(G("t",t)),[ft]:t,[j]:Jt}[F],q=0,o.settle(S)}function Ls(o,t){F===ft&&(S=V(new Date)),F===j&&(S=Math.min($t,S+o*As),S===$t&&(q+=o),q>te+_s&&dt(t))}function se({x:o,y:t},e){Object.assign(T,{x:o,y:t,isGentle:!e,reach:e?Is:Os}),T.untilSec=O+(e?Cs:Ps)}function Qt(o,{flock:t,falcon:e}){let s=o.y<ee&&t.isAsleep?{x:o.x,y:_}:o;se(s,!0),t.isAnyoneNear(T)||e.call()}function Ns(o){let{view:t,flock:e,falcon:s}=o,n=({clientX:i,clientY:r})=>{let{camera:a}=t;return{x:a.x+(i/mt-a.width/2)/a.scale,y:(a.waterY-r/mt)/a.scale}};g.onpointermove=i=>{O<T.untilSec&&!T.isGentle||se(n(i),!1)},g.onpointerdown=i=>Qt(n(i),o),Kt(g,i=>n(i).y<ee?e.isAsleep:e.center.count>0),$("#falcon").onclick=()=>s.call(),$("#startle").onclick=()=>Qt(e.isAsleep?{x:0,y:0}:e.center,o)}function oe({flock:o,falcon:t,keeper:e}){O+=f,e.step(S,f),t.step(),o.threats=[],t.isHere&&o.threats.push(t),O<T.untilSec&&o.threats.push(T),o.step()}function ne({view:o,painter:t,flock:e,falcon:s},n){t.draw(o.ink,o.camera,e,s,n);let i=(O+n)*gs;o.draw({altitude:It(S),fromSunset:S-N,time:O+n,cloud:i}),g.style.opacity=q>te?0:1}function Gs(o){let t=0;jt(bs,e=>{if(o.isPaused)return;e>Rs&&dt(o.keeper);let s=Math.min(Ms,e);for(t+=s,Ls(s,o.keeper);t>=f;)oe(o),t-=f;ne(o,t)})}var Fs=o=>Math.round(p(ut*o/Ds,ws,ut));function Hs(){let o=new Z(g),t=G("n",0,1,Ts)|0,e=new k(t||ut,G("seed",5)|0),s=new z(e),n=new X(e,s);Bt(g,r=>{mt=r.cssPerPixel,o.size(r.width,r.height);let a=o.camera.width/o.camera.scale;e.fitTo(a),n.total=t||Fs(a)});let i={view:o,flock:e,falcon:s,keeper:n,painter:new B,isPaused:!1,step:()=>oe(i),paint:()=>ne(i,0),get hour(){return S},set hour(r){S=r}};dt(n),Ns(i),Zt(),$("#msg").remove(),globalThis.scene=i,Gs(i)}Hs();
