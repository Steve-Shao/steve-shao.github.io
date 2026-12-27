var v={x:18,z:320},Rt={x:6,z:365},$={x:330,z:480},W=.02,{sin:N,cos:H,exp:Zt,PI:qt}=Math,zt=t=>t*t,Y=(t,e)=>.0045*t+.085*N(t*.047+e*.021+1)+.06*N(e*.038-t*.03+2)+.035*N(t*.13+e*.071)-.38*Zt(-zt((t+38+22*N(e*.012)+9*N(e*.031))/7))+.12*Zt(-(zt(t-34)/500+zt(e-320)/9e3)),It=17,Pe=12.42,Ce=3.15,He=2.6,U=t=>Ce*H(2*qt*(t-It)/Pe)-He,jt=t=>U(t+.02)>U(t),K=qt/180,st=39.8*K,Lt=13.9*K,Ye=11.7,Fe=258,Ge=1.3,Vt=9;function $t(t){let e=(t-Ye)*15*K,n=Math.asin(N(st)*N(Lt)+H(st)*H(Lt)*H(e)),i=((Math.atan2(N(e),H(e)*N(st)-Math.tan(Lt)*H(st))/K+180-Fe+540)%360-180)*K,r=Math.abs(i)<Ge;return{alt:n/K,rel:i,x:r?Math.tan(i):Vt,y:r?Math.tan(n)/H(i):Vt}}var E=(t,e,n)=>Math.max(e,Math.min(n,t)),B=(t,e,n)=>t+(e-t)*n,Ke=t=>t*t*(3-2*t),it=(t,e,n)=>Ke(E((n-t)/(e-t),0,1)),rt=(t,e)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function Ot(t){let e=t|0,n=()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,e|1);return o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296};return n.setAside=o=>{let s=Ot(e);return e=e+Math.imul(o,1831565813)|0,s},n}var M=t=>Math.floor(t/4),F=(t,e,n)=>(Math.imul(t,73856093)^Math.imul(e,19349663)^Math.imul(n,83492791))>>>0&8191,at=(t,e)=>F(M(t),0,M(e));var ct=15,Ue=30,ht=256,We=520,Be=Math.atan2(150,330),Xe=520,Jt=()=>({x:v.x,y:12,z:v.z,heading:0,turn:0,changeAt:0,height:14,trail:new Float32Array(ht),trailIndex:0});function Nt(t,e){t.heading=e,t.trail.fill(e)}var Qt=({trail:t,trailIndex:e},n)=>t[(e-Math.round(n*Ue)+ht)%ht];function kt(t,e){t.mode==="ground"?Ze(t):t.mode==="away"?Ve(t):t.mode==="land"?qe(t):je(t,e)}function Ze(t){if(t.t<=t.startleAt||(t.startleAt=t.t+16+t.random()*22,t.jumpiness<=.45||t.standing<=t.n*.5))return;let e=t.random()*t.n|0;t.state[e]===0&&t.scare(t.x[e],t.z[e])}function Ve(t){if(t.dry<=.14)return;let{lead:e}=t;t.mode="back",Object.assign(e,{x:$.x,y:26,z:We,turn:0}),Nt(e,Math.atan2(v.z-e.z,v.x-e.x));for(let n=0;n<t.n;n++)t.hide(n),t.state[n]=1,t.since[n]=t.t-5,t.vx[n]=Math.cos(e.heading)*ct,t.vz[n]=Math.sin(e.heading)*ct,t.vy[n]=0}function qe(t){t.airborne>=t.n*.02||(t.mode="ground",t.startleAt=t.t+14+t.random()*20)}function je(t,e){let{lead:n,t:o}=t,s=Rt.x-n.x,i=Rt.z-n.z,r=Math.hypot(s,i),a=null;if(t.mode==="leave"?a=Be:(t.mode==="back"||r>42)&&(a=Math.atan2(i,s)),o>n.changeAt&&(n.changeAt=o+1.6+t.random()*3,n.turn=(t.random()<.5?-1:1)*(.25+t.random()*.75),n.height=t.mode==="leave"?30:15+t.random()*20),a!==null){let c=E(rt(n.heading,a)*1.6,-.95,.95);n.turn+=(c-n.turn)*.12}$e(n,e),Je(t,r)}function $e(t,e){t.heading+=t.turn*e,t.x+=Math.cos(t.heading)*ct*e,t.z+=Math.sin(t.heading)*ct*e,t.y+=(t.height-t.y)*e*.7,t.trailIndex=(t.trailIndex+1)%ht,t.trail[t.trailIndex]=t.heading}function Je(t,e){let n=e<60;if(t.mode==="back"&&n&&(t.mode="circle",t.circleUntil=t.t+6),t.mode==="circle"&&t.t>t.circleUntil&&n){let o=t.dry>.12&&t.site;t.mode=o?"land":"leave";for(let s=0;s<t.n;s++)o&&t.state[s]===1&&t.chooseLanding(s),!o&&t.state[s]===0&&t.takeOff(s)}if(t.mode==="leave"&&(t.gone>t.n*.97||t.lead.x>Xe)){t.mode="away";for(let o=0;o<t.n;o++)t.hide(o)}}var Qe=.13,ke=2.5,tn=.4,en=.3,nn=5,on=.997,sn=.62,rn=.7,an=.25,cn=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],te=.42,ee=({mode:t})=>t==="circle"||t==="leave";function ne(t,e,n){let o=t.x[e],s=t.z[e],i=t.depth(o,s);if(hn(t,e,i,n)||un(t,e,n))return;mn(t,e,n);let r=ln(t,e,i,n);pn(t,e,r,n)}function hn(t,e,n,o){return n<=Qe||t.random()>=o*ke?!1:ee(t)?(t.takeOff(e),!0):oe(t,e)?!0:t.mode!=="ground"?!1:(t.scare(t.x[e],t.z[e]),!0)}function oe(t,e){let n=t.x[e],o=t.z[e];for(let s=0;s<6;s++){let i=n+8+t.random()*28,r=o+(t.random()-.5)*34;if(!(i>=62-1.5||t.depth(i,r)>=W))return t.takeOff(e),t.state[e]=2,t.targetX[e]=i,t.targetZ[e]=r,t.alarmAt(n,o,sn),!0}return!1}function un(t,e,n){let o=t.x[e],s=t.z[e],i=dn(t,M(o),M(s));if(i<=en)return!1;if(t.random()<i*n*nn){if(ee(t))return t.takeOff(e),t.alarmAt(o,s,i*on),!0;if(t.random()<an&&oe(t,e))return t.alarmAt(o,s,i*rn),!0}return t.pose[e]=2,t.timer[e]=.6,!1}function dn(t,e,n){let o=0;for(let[s,i]of cn){let r=F(e+s,0,n+i);t.t-t.alarmTime[r]<tn&&(o=Math.max(o,t.alarmLevel[r]))}return o}function mn(t,e,n){let o=t.timer[e]-n;if(t.timer[e]=o,o>=0)return;let s=t.random(),i=.4*(1-t.jumpiness*.7);s<te?t.pose[e]=0:s<te+i?t.pose[e]=1:t.pose[e]=2,t.timer[e]=.6+t.random()*2.2,t.face[e]+=t.bell()*.7}function ln(t,e,n,o){let s=t.x[e],i=t.z[e],r=(Y(s+2,i)-Y(s-2,i))*60,a=(Y(s,i+2)-Y(s,i-2))*60,c=t.pose[e]===0,h=c?.35:0,u=0;return n>.04?(h=.5+Math.min(.9,n*7),u=Math.atan2(a+.02,r+.35)):n<-.1&&c&&(u=Math.atan2(-a,-r-.2)),u&&(t.face[e]+=rt(t.face[e],u)*Math.min(1,o*2.5)),h}function pn(t,e,n,o){let s=t.x[e],i=t.z[e],r=Math.cos(t.face[e])*n*o,a=Math.sin(t.face[e])*n*o,c=0;for(let h=t.head[at(s,i)];h>=0&&c<14;h=t.next[h]){if(h===e||t.state[h]!==0)continue;c++;let u=s-t.x[h],l=i-t.z[h],d=u*u+l*l;if(d>=.3||d<=1e-6)continue;let m=(.55-Math.sqrt(d))*.25/Math.sqrt(d);r+=u*m,a+=l*m}t.vx[e]=r/o,t.vz[e]=a/o,t.x[e]=Math.min(62-.5,s+r),t.z[e]=i+a}var se=16,ie=20,re=24,xn=9.8,fn=300,En=26,yn=5,gn=13,Pt={height:7,ahead:.075,perSec:1.25},mt={height:4.5,x:.07,z:.03,perSec:.8},An=6.283,p={x:0,y:0,z:0},y={count:0,vx:0,vy:0,vz:0,toX:0,toY:0,toZ:0};function ae(t,e,n){vn(t,e),(t.state[e]===2?Sn(t,e):Dn(t,e))&&(t.y[e]<1&&t.state[e]===1&&(p.y+=8*(1-t.y[e])),Tn(t,e,n))}function vn(t,e){let{x:n,y:o,z:s,vx:i,vy:r,vz:a,head:c,next:h,state:u}=t,l=n[e],d=o[e],m=s[e],g=M(l),A=M(d),T=M(m),x=l/4-g<.5?-1:1,_=d/4-A<.5?-1:1,z=m/4-T<.5?-1:1;Object.assign(p,{x:0,y:0,z:0}),Object.assign(y,{count:0,vx:0,vy:0,vz:0,toX:0,toY:0,toZ:0});for(let R=0;R<8&&y.count<14;R++){let Tt=F(g+(R&1?x:0),A+(R&2?_:0),T+(R&4?z:0));for(let L=c[Tt];L>=0&&y.count<14;L=h[L]){if(L===e||u[L]===0)continue;let et=l-n[L],nt=d-o[L],ot=m-s[L],j=et*et+nt*nt+ot*ot;if(j>16||j<1e-6||(y.count++,y.vx+=i[L],y.vy+=r[L],y.vz+=a[L],y.toX-=et,y.toY-=nt,y.toZ-=ot,j>=5.3))continue;let wt=9*(2.3-Math.sqrt(j))/j;p.x+=et*wt,p.y+=nt*wt,p.z+=ot*wt}}}function Sn(t,e){let{vx:n,vy:o,vz:s}=t,i=t.y[e],r=t.targetX[e]-t.x[e],a=t.targetZ[e]-t.z[e],c=Math.hypot(r,a),h=Math.min(14,c*.9+1.4),u=r/(c+.01)*h,l=a/(c+.01)*h,d=E((Math.min(9,c*.2)-i)*1.6,-5,4),m=t.t-t.since[e]<1?1.5:3;return p.x=p.x*.5+(u-n[e])*m,p.y=p.y*.4+(d-o[e])*m,p.z=p.z*.5+(l-s[e])*m,c>=1.3||i>=.5?!0:t.depth(t.x[e],t.z[e])<=.12?(_n(t,e),!1):Mn(t,e)?!0:(t.takeOff(e),!1)}function _n(t,e){t.state[e]=0,t.y[e]=0,t.roll[e]=0,t.pose[e]=2,t.timer[e]=.5+t.random(),t.face[e]=Math.atan2(t.vz[e],t.vx[e])}function Mn(t,e){let[n,o,s]=t.findSpot(t.x[e],t.z[e],16,24);return s>.05?!1:(t.targetX[e]=n,t.targetZ[e]=o,!0)}function Dn(t,e){let{lead:n,vx:o,vy:s,vz:i}=t,r=t.x[e],a=t.y[e],{count:c}=y;c&&(p.x+=(y.vx/c-o[e])*2.6+y.toX/c*.22,p.y+=(y.vy/c-s[e])*2+y.toY/c*.2,p.z+=(y.vz/c-i[e])*2.6+y.toZ/c*.22);let h=n.x-r,u=n.z-t.z[e],l=Math.hypot(h,u),d=-(h*Math.cos(n.heading)+u*Math.sin(n.heading)),m=E(1-d/En,0,yn),g=Qt(n,m),A=Math.min(1,(t.t-t.since[e])/1.6)*1.5,T=(t.phase[e]/An-.5)*gn,x=Pt.height*Math.sin(d*Pt.ahead-t.t*Pt.perSec),_=mt.height*Math.sin(h*mt.x+u*mt.z+t.t*mt.perSec),z=Math.max(2.5,n.y+(T+x+_));p.x+=(Math.cos(g)*se-o[e])*A,p.z+=(Math.sin(g)*se-i[e])*A,p.y+=((z-a)*.7-s[e])*A;let R=Math.min(10,Math.max(0,l-10-Math.sqrt(t.n)*.3)*.45)/(l+.01);return p.x+=h*R,p.z+=u*R,t.mode==="leave"&&r>fn?(t.hide(e),!1):((t.mode==="land"||t.mode==="ground")&&t.chooseLanding(e),!0)}function Tn(t,e,n){let{x:o,y:s,z:i,vx:r,vy:a,vz:c}=t,h=re/Math.max(re,Math.hypot(p.x,p.y,p.z)),u=p.x*h,l=p.y*h,d=p.z*h,m=r[e]+u*n,g=a[e]+l*n,A=c[e]+d*n,T=ie/Math.max(ie,Math.hypot(m,g,A)),x=m*T,_=g*T,z=A*T,R=Math.hypot(x,z)+.01,Tt=(u*-z+d*x)/R;t.roll[e]+=(Math.atan2(Tt,xn)-t.roll[e])*.22,o[e]+=x*n,s[e]=Math.max(.1,s[e]+_*n),i[e]+=z*n,r[e]=x,a[e]=_,c[e]=z}var Z=1/30,wn=.1,ce=3,he=6.283,zn=-9,ue={x:60,z:90},Ln=["x","y","z","vx","vy","vz","roll","face","targetX","targetZ","since","timer"],pt=class{constructor(e,n,o=7){this.n=e,this.t=0,this.level=n,this.random=Ot(o),this.owedSec=0,this.tick=0;for(let s of Ln)this[s]=new Float32Array(e);this.state=new Uint8Array(e),this.pose=new Uint8Array(e),this.phase=Float32Array.from({length:e},()=>this.random()*he),this.head=new Int32Array(8192),this.next=new Int32Array(e),this.alarmTime=new Float32Array(8192).fill(zn),this.alarmLevel=new Float32Array(8192),this.lead=Jt(),this.mode="ground",this.circleUntil=0,this.startleAt=14,this.surveyAt=0,this.flightCenter=null,this.placeBirds()}placeBirds(){this.survey();let e=this.dry>.04;e||(this.mode="away");for(let n=0;n<this.n;n++){if(this.face[n]=this.random()*he,this.timer[n]=this.random()*3,!e){this.hide(n);continue}let[o,s]=this.findSpot(v.x-14,v.z,26,62,.05);this.x[n]=o,this.z[n]=s}}bell(){return(this.random()+this.random()+this.random()-1.5)*1.6}depth(e,n){return this.level-Y(e,n)}hide(e){this.state[e]=3,this.x[e]=$.x+this.random()*ue.x,this.y[e]=24+this.random()*14,this.z[e]=$.z+this.random()*ue.z}findSpot(e,n,o,s,i=W){let r=[e,n,9];for(let a=0;a<8;a++){let c=Math.min(62-1.5,e+this.bell()*o),h=n+this.bell()*s,u=this.depth(c,h);if(u<i)return[c,h,u];u<r[2]&&(r=[c,h,u])}return r}survey(){let n=0,o=-9;this.site=null;for(let s=0;s<90;s++){let i=-60+this.random()*118,r=230+this.random()*200;if(this.depth(i,r)>W)continue;n++;let a=this.dryAround(i,r)-(Math.abs(r-v.z)/60+Math.abs(i-v.x)/60);a<=o||(o=a,this.site=[i,r])}this.dry=n/90,this.jumpiness=1-it(.12,.6,this.dry)}dryAround(e,n){let o=0;for(let[s,i]of[[9,0],[-9,0],[0,25],[0,-25]])e+s<62&&this.depth(e+s,n+i)<W&&o++;return o}scare(e,n){if(!(this.mode==="away"||this.mode==="back")){if(this.mode!=="circle"){let o=Math.PI+(this.random()-.5)*1.6;Object.assign(this.lead,{x:e,y:5,z:n,turn:0,changeAt:this.t+2.5}),Nt(this.lead,o)}this.mode="circle",this.circleUntil=this.t+24+this.random()*16,this.alarmAt(e,n,1);for(let o=0;o<this.n;o++)this.state[o]===2&&this.takeOff(o)}}alarmAt(e,n,o){let s=at(e,n);this.alarmTime[s]=this.t,this.alarmLevel[s]=o}takeOff(e){let n=this.lead.heading+this.bell()*.5;this.state[e]===0&&(this.vx[e]=Math.cos(n)*4,this.vz[e]=Math.sin(n)*4,this.vy[e]=3+this.random()*2,this.y[e]=.25),this.state[e]=1,this.since[e]=this.t}update(e,n){for(this.level=n,this.owedSec=Math.min(wn,this.owedSec+e);this.owedSec>=Z;)this.step(),this.owedSec-=Z}step(){this.t+=Z,this.tick++,this.sortIntoCells(),this.findFlightCenter(),this.t>this.surveyAt&&(this.surveyAt=this.t+.5,this.survey()),kt(this,Z);for(let e=0;e<this.n;e++){let n=this.state[e];n===0&&(e+this.tick)%ce===0&&ne(this,e,Z*ce),(n===1||n===2)&&ae(this,e,Z)}}sortIntoCells(){let{head:e,next:n,state:o,x:s,y:i,z:r}=this;e.fill(-1),this.standing=0,this.airborne=0,this.gone=0;for(let a=0;a<this.n;a++){if(o[a]===3){this.gone++;continue}o[a]===0?this.standing++:this.airborne++;let c=F(M(s[a]),o[a]===0?0:M(i[a]),M(r[a]));n[a]=e[c],e[c]=a}}findFlightCenter(){let e=0,n=0;for(let o=0;o<this.n;o+=7)this.state[o]===1&&(e+=this.x[o],n++);this.flightCenter=n>20?e/n:null}chooseLanding(e){let[n,o]=this.site??[v.x,v.z],[s,i]=this.findSpot(n,o,13,34);this.state[e]=2,this.targetX[e]=s,this.targetZ[e]=i}};var me=`#version 300 es
precision highp float;
precision highp int;
`,le=`
float h1(vec2 p) {
p = fract(p * vec2(.1031, .1030));
p += dot(p, p.yx + 33.33);
return fract((p.x + p.y) * p.x);
}
float u1(vec2 p) {
vec2 i = floor(p), f = fract(p);
f *= f * (3. - 2. * f);
float m2 = mix(h1(i), h1(i + vec2(1, 0)), f.x);
float p0 = mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x);
return mix(m2, p0, f.y);
}
float v1(vec2 s) {
return mod(s.x + 2. * mod(s.x + s.y, 2.), 4.) / 4. - .375;
}
`,Rn=`#version 300 es
void main() {
vec2 u0 = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(u0 * 2. - 1., 0, 1);
}`;function pe(t,e={}){let n=t.getContext("webgl2",{antialias:!1,alpha:!1,...e});if(!n)throw new Error("这个浏览器没有 WebGL2");return t.addEventListener("webglcontextlost",o=>o.preventDefault()),t.addEventListener("webglcontextrestored",()=>location.reload()),n.bindVertexArray(n.createVertexArray()),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n}function In(t,e){let n=e.split(`
`);return t.replace(/ERROR: \d+:(\d+): (.*)/g,(o,s,i)=>`着色器第 ${s} 行：${i}
    ${(n[s-1]??"").trim()}`)}function de(t,e,n){let o=t.createShader(e);if(t.shaderSource(o,n),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(In(t.getShaderInfoLog(o)??"着色器没编过",n));return o}function xe(t,e){let n=t.createProgram();if(t.attachShader(n,de(t,t.VERTEX_SHADER,Rn)),t.attachShader(n,de(t,t.FRAGMENT_SHADER,e)),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n));let o={};return{program:n,at:i=>o[i]??=t.getUniformLocation(n,i)}}function fe(t,e,n=t.TEXTURE_2D,o=t.NEAREST){let s=t.createTexture();t.activeTexture(t.TEXTURE0+e),t.bindTexture(n,s),t.texParameteri(n,t.TEXTURE_MIN_FILTER,o),t.texParameteri(n,t.TEXTURE_MAG_FILTER,o);for(let i of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T,t.TEXTURE_WRAP_R])t.texParameteri(n,i,t.CLAMP_TO_EDGE);return s}var On=86400,Ee=t=>t%On;function ye(t){t.drawArrays(t.TRIANGLES,0,3)}var xt=t=>t.split(" ").flatMap(e=>[0,2,4].map(n=>parseInt(e.slice(n,n+2),16)/255));var Nn=72,bn=79,Pn=85,Cn=`
uniform sampler2D uBirds;
uniform vec2 uSize;
uniform vec3 uCamera;     
uniform float uFocal, uHorizonY, uLevel, uTime, uNight, uClock;
uniform vec3 uZenith, uHorizon, uGlow, uSunlight, uAmbient;  
uniform vec2 uSun;        
uniform vec3 uDisc;       
out vec4 outColor;
const float a0 = ${62}., DYKE_TOP = ${Nn}., DYKE_BACK = ${bn}., TREES = ${Pn}.;
const float b0 = .45, k0 = 4.5, j0 = 1.2;  
`,Hn=`
float t0(vec2 p) {
return u1(p) * .55 + u1(p * 2.1 + 7.) * .3 + u1(p * 4.3 + 3.) * .15;
}
float k2(float a) {
return a * a;
}
float ground(float x, float z) {
return .0045 * x
+ .085 * sin(x * .047 + z * .021 + 1.)
+ .06 * sin(z * .038 - x * .03 + 2.)
+ .035 * sin(x * .13 + z * .071)
- .38 * exp(-k2((x + 38. + 22. * sin(z * .012) + 9. * sin(z * .031)) / 7.))
+ .12 * exp(-(k2(x - 34.) / 500. + k2(z - 320.) / 9000.));
}
vec3 i2(float x, float up) {
up = max(up, 0.);
vec3 c = mix(uHorizon, uZenith, pow(clamp(up / .42, 0., 1.), .62));
float d1 = length(vec2(x - uSun.x, (up - uSun.y) * 1.25));
c = mix(c, uGlow, exp(-d1 * 3.) * .85 * step(uSun.x, 5.));
float e2 = 1. / (up + .07);
vec2 p = vec2(x * e2 * .75 + uClock * .35, e2 * .62);
float s0 = t0(p), z0 = s0 - t0(p + vec2(.10, -.05));
float v0 = smoothstep(.50, .72, s0) * smoothstep(.0, .05, up) * .62;
vec3 r1 = mix(uHorizon, uGlow, clamp(.5 + z0 * 5., 0., 1.));
return mix(c, r1 * mix(.80, 1.05, clamp(.5 + z0 * 6., 0., 1.)), v0);
}
`,Yn=`
const int g0 = 0, d0 = 1, c0 = 2, f0 = 3, e0 = 4, h0 = 5;
void q0(float dx, float dy, out float y0, out int k1, out float n2) {
y0 = 1e9;
k1 = g0;
n2 = 0.;
if (dy > 0.) {
float t = uCamera.y / dy;
if (uCamera.x + dx * t < a0) {
y0 = t;
k1 = d0;
}
}
{
float q = dy + b0 * dx, t = (uCamera.y - (uCamera.x - a0) * b0) / q, x = uCamera.x + dx * t;
if (q > 0. && x >= a0 && x < DYKE_TOP && t < y0) {
y0 = t;
k1 = c0;
}
}
if (dy > 0.) {
float t = (uCamera.y - k0) / dy, x = uCamera.x + dx * t;
if (t > 0. && x >= DYKE_TOP && x < DYKE_BACK && t < y0) {
y0 = t;
k1 = f0;
}
t = (uCamera.y - j0) / dy;
x = uCamera.x + dx * t;
if (t > 0. && x >= DYKE_BACK && t < y0) {
y0 = t;
k1 = e0;
}
}
if (dx > 0.) {
float t = (TREES - uCamera.x) / dx, z = uCamera.z + t, y = uCamera.y - dy * t;
float l0 = abs(fract(z / 6.) - .5) * 2., l2 = 6. + 4.5 * h1(vec2(floor(z / 6.), 3.));
float w0 = (1. - l0 * l0 * l0 * .55) * l2;
bool l1 = y < w0 * (.86 + .2 * u1(vec2(z * 1.3, y * 1.1))) || (t > 700. && y < 7.);
bool g1 = h1(vec2(floor(z / 42.), 9.)) > .22;  
if (t < y0 && t < 2600. && y > j0 && l1 && g1) {
y0 = t;
k1 = h0;
n2 = y / l2;
}
}
}
`,Fn=`
vec3 a2(vec2 s, float dx, float up) {
vec3 c = i2(dx, up);
float j1 = .004 + .034 * t0(vec2(dx * 4.2 + 4., 1.)) + .010 * t0(vec2(dx * 17., 5.));
j1 *= smoothstep(-.10, .34, dx);
if (uNight > 0. && up > j1 && h1(floor(s) + 7.) > .9972) c += uNight * .55 * h1(floor(s));
if (length(vec2(dx - uDisc.x, up - uDisc.y)) < uDisc.z && uSun.x < 5.) c = mix(uGlow, vec3(1., .97, .88), .72);
if (up < j1) c = mix(uHorizon, uHorizon * vec3(.62, .68, .76), .55);
return c;
}
vec3 x1(vec2 s, float dx, float dy, vec2 p, float y0, float c1, vec3 q1) {
float x = p.x, z = p.y;
float f2 = .010 * sin(uTime * .9 + x * .35 + u1(vec2(x * .2, z * .05)) * 6.);
float x0 = uLevel + f2 * exp(-y0 / 500.) - ground(x, z), a1 = 1. / (1. + c1 * 1.2);
float f1 = exp(-dy * 3.2);  
float e1 = (u1(vec2(x * 1.7, z * .55)) - .5) * a1 + (u1(vec2(x * .35, z * .12)) - .5) * .7;
vec3 t1 = mix(vec3(.41, .36, .31), vec3(.55, .49, .41), clamp(.5 + e1 * .9, 0., 1.)) * q1;
float r2 = 1. - smoothstep(0., .32, -x0);
float d2 = .55 + .45 * smoothstep(.35, .62, u1(vec2(x * .12, z * .045) + 3.));
float h2 = (.10 + .62 * r2 * d2) * mix(.45, 1., f1);
t1 = mix(t1, i2(dx + e1 * .05, dy * .8 + .015) * .93, h2);
float q2 = (u1(vec2(x * .9 + uTime * .8, z * .35 - uTime * .5)) - .5) * a1;
q2 = q2 + (u1(vec2(x * .14 + uTime * .12, z * .03)) - .5) * .8;
vec3 s1 = i2(dx + q2 * .10, dy * .9 + .02 + q2 * .07);
vec3 p2 = mix(vec3(.44, .47, .43) * q1, s1, mix(.50, .90, f1));
p2 *= 1. + q2 * .07;
float n1 = smoothstep(-.002, .006, x0);
vec3 c = mix(t1, p2, n1);
float b1 = smoothstep(.0, .004, x0) * (1. - smoothstep(.007, .016, x0));
b1 *= step(.38, u1(vec2(x * .8, z * .3 + uTime * .2)));
c = mix(c, uHorizon * .55 + q1 * .42, b1 * .55 * exp(-y0 / 600.));
float c2 = exp(-k2((dx - uSun.x) / (.035 + dy * .16))) * step(uSun.x, 5.);
c2 *= smoothstep(-.05, .06, uSun.y) * (1. - smoothstep(.25, .75, uSun.y));
float j2 = step(.42, u1(vec2(s.x * .30, s.y * .9 + uTime * 1.4)) + c2 * .22);
return c + uGlow * c2 * mix(r2 * .30, .42, n1) * j2;
}
vec3 w1(vec2 p, float c1) {
float n0 = p.y / 2.4, g2 = (p.x - a0) / 1.7, y = (p.x - a0) * b0;
float o1 = step(.09, fract(n0 + floor(g2) * .5)) * step(.10, fract(g2));
vec3 c = mix(vec3(.50, .48, .44), vec3(.58, .56, .51), h1(vec2(floor(n0), floor(g2))));
c *= mix(1., .80 + .2 * o1, 1. / (1. + c1 * .5));
float m0 = 1. - smoothstep(uLevel + .2, 1.5 + u1(vec2(p.y * .2, 1.)) * .5, y);
c = mix(c, vec3(.33, .36, .27), m0 * .7);
return c * (uAmbient + uSunlight * .45);
}
vec3 z1(vec2 p, vec3 q1) {
float o2 = smoothstep(.30, .5, abs(fract((p.x - DYKE_TOP) / 7.) - .5));
return mix(vec3(.60, .57, .51), vec3(.52, .53, .40), o2) * q1;
}
vec3 y1(vec2 p, float dx, float dy, vec3 q1) {
vec2 r0 = fract(vec2(p.x - DYKE_BACK, p.y) / vec2(70., 110.));
bool m1 = min(min(r0.x, 1. - r0.x) * 70., min(r0.y, 1. - r0.y) * 110.) > 4.;
if (m1) return mix(vec3(.40, .44, .40) * q1, i2(dx, dy * .9 + .02), .72);
return mix(vec3(.49, .50, .34), vec3(.58, .54, .40), u1(vec2(p.x * .2, p.y * .1))) * q1;
}
vec3 b2(float z, float i1) {
float p1 = clamp(i1 * .7 + u1(vec2(z * .9, i1 * 5.)) * .4, 0., 1.);
return mix(vec3(.30, .35, .26), vec3(.47, .52, .36), p1) * (uAmbient + uSunlight * .5);
}
`,Gn=`
const float i0 = 46.;  
void main() {
vec2 s = floor(vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y)) + .5;
float dx = (s.x - uSize.x * .5) / uFocal, dy = (s.y - uHorizonY) / uFocal, y0, n2;
int k1;
q0(dx, dy, y0, k1, n2);
vec2 p = vec2(uCamera.x + dx * y0, uCamera.z + y0);
float c1 = y0 * y0 / (uCamera.y * uFocal);
vec3 q1 = uAmbient + uSunlight * .62, c;
if (k1 == g0) c = a2(s, dx, -dy);
else {
if (k1 == d0) c = x1(s, dx, dy, p, y0, c1, q1);
else if (k1 == c0) c = w1(p, c1);
else if (k1 == f0) c = z1(p, q1);
else if (k1 == e0) c = y1(p, dx, dy, q1);
else c = b2(p.y, n2);
c = mix(c, mix(i2(dx, .012), uHorizon, .4), 1. - exp(-y0 / 1150.));  
}
vec4 o0 = texelFetch(uBirds, ivec2(s), 0);
if (o0.a > 0.) c = mix(c, o0.rgb * (uAmbient * 1.02 + uSunlight * .55), o0.a);
outColor = vec4(floor(c * i0 + .5 + v1(s) * .75) / i0, 1);
}
`,ge=me+Cn+le+Hn+Yn+Fn+Gn;var ft=[[-18,"101b2c","22344a","2c4058",[.14,.18,.24],[.2,.25,.33]],[-8,"1e2a46","565a78","a37c7c",[.05,.06,.09],[.29,.33,.43]],[-2,"43516f","a89296","e4a582",[.22,.12,.08],[.46,.46,.52]],[3,"667894","cfb7a2","f4c892",[.55,.36,.23],[.52,.52,.56]],[10,"7792a8","dacfbb","f6e2bc",[.56,.47,.35],[.56,.57,.59]],[25,"7fa4ba","d4dad3","f0ebd8",[.48,.45,.39],[.58,.6,.62]],[65,"7aa6c0","d0dddd","eaeee6",[.44,.43,.4],[.6,.62,.64]]].map(([t,e,n,o,s,i])=>({altitude:t,colors:{uZenith:xt(e),uHorizon:xt(n),uGlow:xt(o),uSunlight:s,uAmbient:i}})),Kn=-6,Un=1.9,Wn=.017,Bn=.011,Xn=9;function Zn(t){let e=1;for(;e<ft.length-1&&t>ft[e].altitude;)e++;let n=ft[e-1],o=ft[e],s=it(n.altitude,o.altitude,t),i=([r,a])=>[r,a.map((c,h)=>B(c,o.colors[r][h],s))];return Object.fromEntries(Object.entries(n.colors).map(i))}function Vn(t){return t.alt>=Kn?{x:t.x,y:t.y,radius:Wn,isVisible:t.x<5}:{x:Math.tan(t.rel-Math.PI*Math.sign(t.rel)),y:Math.tan(-t.alt*Math.PI/180),radius:Bn,isVisible:Math.abs(t.rel)>Un}}var Et=class{constructor(e){this.canvas=e,this.gl=pe(e);let{program:n,at:o}=xe(this.gl,ge);this.at=o,this.gl.useProgram(n),fe(this.gl,0)}size(e,n){this.width=e,this.height=n,this.canvas.width=e,this.canvas.height=n,this.overlay=new Uint8Array(e*n*4),this.gl.viewport(0,0,e,n)}draw({camera:e,sun:n,level:o,time:s,cloudClock:i}){let{gl:r,at:a}=this,c=Vn(n);r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,this.width,this.height,0,r.RGBA,r.UNSIGNED_BYTE,this.overlay),r.uniform2f(a("uSize"),this.width,this.height),r.uniform3f(a("uCamera"),e.x,e.height,e.z),r.uniform1f(a("uFocal"),e.focal),r.uniform1f(a("uHorizonY"),e.horizonY),r.uniform1f(a("uLevel"),o),r.uniform1f(a("uTime"),Ee(s)),r.uniform1f(a("uClock"),i),r.uniform1f(a("uNight"),E((-4-n.alt)/8,0,1)),r.uniform2f(a("uSun"),c.isVisible?c.x:Xn,c.y),r.uniform3f(a("uDisc"),c.x,c.y,c.radius);for(let[h,u]of Object.entries(Zn(n.alt)))r.uniform3fv(a(h),u);ye(r)}};var Q=[104,91,78],k=[232,224,208],Ht=[166,108,78],V=[58,50,44],Ae=[70,62,56],Yt=1024,qn=1.5,ve=4,yt=30,jn=3,$n=2.6,gt=(t,e,n)=>[B(t[0],e[0],n),B(t[1],e[1],n),B(t[2],e[2],n)],Ft=t=>t%3!==0;function Jn(t,e){let n=Math.hypot(t.vx[e],t.vy[e],t.vz[e])+.01,o=[t.vx[e]/n,t.vy[e]/n,t.vz[e]/n],s=Math.hypot(o[0],o[2])+.001,i=[-o[2]/s,0,o[0]/s],r=[-o[1]*o[0]/s,s,-o[1]*o[2]/s],a=Math.cos(t.roll[e]),c=Math.sin(t.roll[e]);return{front:o,right:[i[0]*a-r[0]*c,-r[1]*c,i[2]*a-r[2]*c],up:[r[0]*a+i[0]*c,r[1]*a,r[2]*a+i[2]*c]}}var At=class{constructor(e){this.nextInBin=new Int32Array(e),this.bins=new Int32Array(Yt)}draw(e,n,o,s,i){Object.assign(this,{flock:e,camera:o,time:i,buffer:n.overlay,width:n.width,height:n.height}),this.buffer.fill(0),this.sortByDistance();for(let r=Yt-1;r>=0;r--)for(let a=this.bins[r];a>=0;a=this.nextInBin[a])this.drawBird(a,s)}sortByDistance(){let{flock:e,bins:n,camera:o}=this;n.fill(-1);for(let s=0;s<e.n;s++){if(e.state[s]===3)continue;let i=e.z[s]-o.z;if(i<ve)continue;let r=Math.min(Yt-1,i*qn|0);this.nextInBin[s]=n[r],n[r]=s}}drawBird(e,n){let{flock:o,camera:s}=this,i=o.state[e]===0,r=o.x[e]+o.vx[e]*n,a=o.y[e]+(i?0:o.vy[e]*n),c=o.z[e]+o.vz[e]*n-s.z;if(c<ve)return;let h=s.focal/c,u=this.width/2+(r-s.x)*h,l=s.horizonY+(s.height-a)*h;u<-yt||u>this.width+yt||l<-yt||l>this.height+yt||(i?this.drawStanding(e,h,u,l):this.drawFlying(e,h,u,l,(s.x-r)/c,(s.height-a)/c))}dot(e,n,o,s){let i=Math.floor(e),r=Math.floor(n);if(i<0||r<0||i>=this.width||r>=this.height)return;let{buffer:a}=this,c=(r*this.width+i)*4,h=s+a[c+3]/255*(1-s),u=s/h;a[c]+=(o[0]-a[c])*u,a[c+1]+=(o[1]-a[c+1])*u,a[c+2]+=(o[2]-a[c+2])*u,a[c+3]=h*255}line(e,n,o,s=1){let i=Math.max(Math.abs(n[0]-e[0]),Math.abs(n[1]-e[1])),r=Math.max(1,Math.ceil(i)),a=Math.max(1,Math.round(s)),c=(a-1)/2;for(let h=0;h<=r;h++){let u=e[0]+(n[0]-e[0])*h/r-c,l=e[1]+(n[1]-e[1])*h/r-c;for(let d=0;d<a;d++)for(let m=0;m<a;m++)this.dot(u+d,l+m,o,1)}}drawStanding(e,n,o,s){let{flock:i}=this,r=i.depth(i.x[e],i.z[e])>-.04,a=Math.cos(i.face[e]),c=a<0?-1:1,h=Ft(e)?gt(Q,Ht,.45):Q;if(n<jn){this.dot(o,s-1,h,Math.min(1,n*n*.17+.05)),n>2.2&&this.dot(o+c,s-1,h,.5),r&&n>1.6&&this.dot(o,s,V,.18);return}let u=Math.max(1,.13*n),l=Math.max(2,.3*n*(.45+.55*Math.abs(a))),d=s-u-.05*n;if(r)for(let m=0;m<l;m++)this.dot(o-l/2+m,s+u+1,V,.22);this.drawLegs(e,n,o,s,d),this.drawStandingBody(e,{scale:n,x:o,y:d,length:l,facing:c,color:h}),this.drawHead(e,{scale:n,x:o+c*(l/2+.02*n),y:d,groundY:s,facing:c,color:h})}drawLegs(e,n,o,s,i){let{flock:r,time:a}=this,h=r.pose[e]===0?Math.sin(a*11+r.phase[e])*.05*n:0;this.line([o,i],[o+h,s],Ae),n>9&&this.line([o-.05*n,i],[o-.05*n-h,s],Ae)}drawStandingBody(e,{scale:n,x:o,y:s,length:i,facing:r,color:a}){let c=Math.max(1,.12*n),h=(u,l)=>[o+i*u*r,s+l];this.line([o-i/2*r,s],[o+i/2*r,s-.02*n],a,c),!(n<=9)&&(this.line(h(-.3,c/2),h(.35,c/2),Ft(e)?Ht:k),this.line(h(-.62,-.01*n),h(-.3,-.05*n),V))}drawHead(e,{scale:n,x:o,y:s,groundY:i,facing:r,color:a}){let{flock:c,time:h}=this,u=c.pose[e],l=u===1,d=o+r*.06*n,m=s-(u===2?.17:.11)*n;if(l){let A=.5+.5*Math.sin(h*9+c.phase[e]*5);m=s+.02*n+A*.05*n}if(n>5&&this.line([o-r,s-.02*n],[d,m],a,Math.max(1,.05*n)),this.dot(d,m,a,1),n>9&&(this.dot(d+r,m,a,1),this.dot(d,m-1,Q,1)),n<=6)return;let g=l?[d+r*.06*n,i+.02*n]:[d+r*.15*n,m+.03*n];this.line([d+r*Math.max(1,.04*n),m],g,V)}drawFlying(e,n,o,s,i,r){let{flock:a,time:c}=this,h=Jn(a,e),{up:u,right:l}=h,d=(u[0]*i+u[1]*r-u[2])/Math.hypot(i,r,1),m=E(.5-d*1.7,0,1),g=gt(Q,k,m),A=Math.sin(c*34+a.phase[e]);if(n<$n){let T=.1+.13*Math.abs(d)+.05*Math.abs(A),x=Math.min(1,T*n*n+.06),_=Math.abs(l[0])>.5;this.dot(o,s,g,x),n>1.7&&this.dot(o+(_?1:0),s+(_?0:1),g,x*.55);return}this.drawFlyingBird(e,{scale:n,x:o,y:s,axes:h,pale:m,color:g,beat:A})}drawFlyingBird(e,{scale:n,x:o,y:s,axes:i,pale:r,color:a,beat:c}){let{front:h,right:u,up:l}=i,d=(x,_,z)=>[o+(h[0]*x+u[0]*_+l[0]*z)*n,s-(h[1]*x+u[1]*_+l[1]*z)*n],m=gt(Q,Ft(e)?Ht:k,r),g=n>9?gt(V,k,r*.6):a,A=c*.1+.03,T=c*.24-.02;for(let x of[-1,1]){let _=d(.05,.17*x,A);this.line(d(.04,.05*x,.01),_,a,Math.max(1,.1*n)),this.line(_,d(-.06,.37*x,T),g,Math.max(1,.06*n))}this.line(d(-.17,0,0),d(.13,0,0),m,Math.max(1,.09*n)),n>5&&(this.dot(...d(-.2,0,0),k,1),this.line(d(.13,0,0),d(.2,0,.01),m,Math.max(1,.05*n))),n>8&&this.line(d(.21,0,0),d(.31,0,0),V)}};var Gt=24,Se=440,Qn=3e3;function q(t,e,n=-1/0,o=1/0,s=globalThis.location?.search){let i=new URLSearchParams(s).get(t),r=Number.parseFloat(i);return Number.isFinite(r)?E(r,n,o):e}var vt=(t,e=location.search)=>new URLSearchParams(e).has(t),tt=t=>(t%Gt+Gt)%Gt,St=t=>t.getHours()+t.getMinutes()/60+t.getSeconds()/3600;function kn(t,e,n,o=Se){let s=Math.max(1,Math.round(e*n/o));return{width:Math.ceil(t*n/s),height:Math.ceil(e*n/s),cssPerPixel:s/n}}function _e(t,e,n=()=>Se){let o=()=>{let s=kn(innerWidth,innerHeight,devicePixelRatio||1,n(innerWidth,innerHeight));t.style.width=`${s.width*s.cssPerPixel}px`,t.style.height=`${s.height*s.cssPerPixel}px`,e(s)};addEventListener("resize",o),o()}var Ut=t=>t.metaKey||t.ctrlKey||t.altKey;function Me(t,e){t.addEventListener("pointermove",n=>t.classList.toggle("answers",!!e(n)))}function De(){to(),eo(),addEventListener("keydown",t=>{t.code==="KeyF"&&!t.repeat&&!Ut(t)&&no()})}function to(){let t,e=n=>{n?.type==="pointermove"&&n.movementX===0&&n.movementY===0||(clearTimeout(t),t=setTimeout(()=>document.body.classList.add("still"),Qn),document.body.classList.remove("still"))};for(let n of["pointermove","pointerdown","keydown","wheel"])addEventListener(n,e,{passive:!0});e()}var Kt=()=>document.visibilityState==="visible"&&!document.documentElement.matches(".in-house:not(.entered)");function eo(){let t=!1,e=null,n=async()=>{t=!0;try{e=await navigator.wakeLock.request("screen"),e.addEventListener("release",()=>{e=null})}catch{e=null}t=!1,e&&!Kt()&&e.release()},o=()=>{Kt()&&!e&&!t?n():!Kt()&&e&&e.release()};document.addEventListener("visibilitychange",o),new MutationObserver(o).observe(document.documentElement,{attributeFilter:["class"]}),o()}function no(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}var ys=1/15;var oo={from:18.5,until:6};var so=({from:t,until:e},n)=>n>=t||n<e,Te=t=>so(oo,t);function we(t,e){let n=1e3/t-4,o=performance.now(),s=i=>{if(requestAnimationFrame(s),i-o<n)return;let r=(i-o)/1e3;o=i,e(r)};requestAnimationFrame(s)}var Mt=[4,8,20],Ie=It-1.45,io=1/60,ro=3,ao=6,co=-2,ho=.012,uo=60,mo=.05,lo=60,po=4e3,ze=60,xo=[-60,75],fo=260,Eo=6,yo=1500,go=3e3,Wt=t=>document.querySelector(t),b=Wt("canvas"),f={x:q("x",v.x-6),z:0,height:0,focal:1,horizonY:0},C=f.x,Dt=E(q("z",1)|0,0,Mt.length-1),O=Mt[Dt],w=Ie,Bt=!1,_t=1,D=null,Xt=-1/0;function Ao(){let t=Math.min(innerWidth,innerHeight)<600;return q("n",t?yo:go,50,12e3)|0}function Oe(t){Dt=E(t,0,Mt.length-1)}function Ne(){let t=St(new Date);Bt=!vt("t")&&Te(t),w=Bt?t:tt(q("t",Ie))}function Le(t){C+=t/O,Xt=performance.now()}function be(t,{x:e,z:n}){let o=-1,s=1/0;for(let i=0;i<t.n;i++){if(t.state[i]!==0)continue;let r=(t.x[i]-e)**2+(t.z[i]-n)**2;r>=s||(s=r,o=i)}o>=0&&t.scare(t.x[o],t.z[o])}function vo(){addEventListener("keydown",t=>{if(Ut(t))return;let{code:e}=t;/^Digit[1-3]$/.test(e)&&Oe(Number(e.at(-1))-1),(e==="ArrowLeft"||e==="KeyA")&&Le(-ze),(e==="ArrowRight"||e==="KeyD")&&Le(ze)})}function So(){let t=0;b.addEventListener("wheel",e=>{e.preventDefault();let n=performance.now();n-t<fo||Math.abs(e.deltaY)<4||(t=n,Oe(Dt+(e.deltaY<0?1:-1)))},{passive:!1})}function Re(t,e){let n=(t.clientY/_t-f.horizonY)/f.focal;if(n<=.01)return null;let o=f.height/n,s=(t.clientX/_t-e.width/2)/f.focal;return{x:f.x+s*o,z:f.z+o}}function _o(t,e){b.onpointerdown=n=>{if(!n.isPrimary||n.button!==0)return;let{clientX:o,clientY:s}=n;D={startX:o,startY:s,cameraX:C,hasMoved:!1},b.setPointerCapture(n.pointerId)},b.onpointermove=n=>{!D||!n.isPrimary||(Math.hypot(n.clientX-D.startX,n.clientY-D.startY)>Eo&&(D.hasMoved=!0),D.hasMoved&&(Xt=performance.now(),C=D.cameraX-(n.clientX-D.startX)/_t/O))},b.onpointerup=n=>{if(!n.isPrimary)return;let o=D&&!D.hasMoved?Re(n,e):null;o&&be(t,o),D=null},b.onpointercancel=()=>{D=null},Me(b,n=>!D&&Re(n,e)&&t.standing>0)}function Mo(t){return t.mode==="away"&&!jt(w)?ro:U(w)<co?ao:1}function Do(t){let e=Mt[Dt];O*=Math.exp(Math.log(e/O)*(1-Math.exp(-t*4))),Math.abs(O/e-1)<.002&&(O=e)}function To(t,e,n,o){n.flightCenter!==null&&n.mode!=="leave"&&e-Xt>po&&(C+=(E(n.flightCenter,-45,60)-C)*(1-Math.exp(-t*.9))),C=E(C,...xo),f.x+=(C-f.x)*(1-Math.exp(-t*8)),f.focal=o.height*2.05,f.horizonY=o.height*.55,f.z=v.z-f.focal/O,f.height=O<8?19+(O-4)*-1.75:12-(O-8)*.46}function wo(t,e){Bt?w=St(new Date):vt("hold")||(w=tt(w+t*io*Mo(e)))}function zo({flock:t,view:e,painter:n}){let o=w;we(uo,s=>{s>lo&&Ne();let i=Math.min(mo,s);wo(i,t),o+=i*ho;let r=U(w);t.update(i,r),Do(i),To(i,performance.now(),t,e),n.draw(t,e,f,t.owedSec,t.t+t.owedSec),e.draw({camera:f,sun:$t(w),level:r,time:t.t,cloudClock:o})})}function Lo(){Ne();let t=Ao(),e=new Et(b),n={view:e,camera:f,flock:new pt(t,U(w)),painter:new At(t)};_e(b,o=>{_t=o.cssPerPixel,e.size(o.width,o.height)}),Wt("#startle").onclick=()=>be(n.flock,{x:f.x,z:v.z}),vo(),So(),_o(n.flock,e),De(),Wt("#msg").remove(),globalThis.scene={...n,get hour(){return w},set hour(o){w=tt(o)}},zo(n)}Lo();
