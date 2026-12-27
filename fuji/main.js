var d=(t,o,e)=>Math.max(o,Math.min(e,t)),E=(t,o,e)=>t+(o-t)*e,gt=t=>t*t*(3-2*t),A=(t,o,e)=>gt(d((e-t)/(o-t),0,1));function jt(t){let o=t|0,e=()=>{o=o+1831565813|0;let n=Math.imul(o^o>>>15,o|1);return n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.setAside=n=>{let s=jt(o);return o=o+Math.imul(n,1831565813)|0,s},e}var es=374761393,ns=668265263,Ro=1274126177,ss=4294967296;function _(t,o,e){let n=Math.imul(t,es)^Math.imul(o,ns)^Math.imul(e,Ro);return n=Math.imul(n^n>>>13,Ro),((n^n>>>16)>>>0)/ss}function j(t,o,e){let n=Math.floor(t),s=Math.floor(o),i=gt(t-n),a=gt(o-s),r=_(n,s,e)*(1-i)+_(n+1,s,e)*i,c=_(n,s+1,e)*(1-i)+_(n+1,s+1,e)*i;return r*(1-a)+c*a}var at=[[260,2793.4],[265,2797.8],[269,2799.6],[274,2801.2],[278,2805.1],[283,2809.1],[287,2813.2],[291,2815.2],[296,2816.5],[300,2817.3],[304,2820.1],[308,2821.9],[312,2824.5],[316,2828.3],[320,2830.1],[324,2834.1],[328,2838],[333,2840.3],[337,2841],[341,2843.4],[345,2847.2],[349,2850.5],[353,2852.8],[357,2855.3],[361,2857.2],[365,2860.6],[370,2861.5],[374,2864],[378,2866.4],[382,2868.5],[386,2869.9],[390,2871.5],[394,2873.3],[398,2875.2],[402,2876.7],[407,2876.5],[411,2877.2],[415,2878.3],[419,2879.9],[423,2881.8],[427,2884.1],[431,2888.7],[435,2891.2]],Do=291,Po=386;var S=1280,v=1e3,P=30,w={air:0,rock:1,ash:2,wood:3,plant:4,steel:5,stone:6,glow:7},Z=8,Jt=268,is=2799,as=830,Co=27,rs=19;function O(t){let o=Jt+t/Z,e=1;for(;e<at.length-1&&at[e][0]<o;)e++;let[n,s]=at[e-1],[i,a]=at[e],r=d((o-n)/(i-n),0,1);return as-(E(s,a,r)-is)*Z}var qt=(Do-Jt)*Z,$t=(Po-Jt)*Z,lt=[{x0:qt-118,x1:qt+124,y:O(qt)|0},{x0:556,x1:668,y:O(610)|0},{x0:$t-116,x1:$t+128,y:O($t)|0}],[z,No,Y]=lt,Ho=t=>lt.find(o=>t>=o.x0&&t<o.x1);function ko(t,o){let e=o/5|0,n=_(e,1,5)*60,s=(t+n)/Co,i=Math.floor(s);s-i<_(i,e,6)*.5&&i--;let a=(i+.75)*Co-n,r=(_(i,e,7)-.5)*15,c=(t-a)*(_(i,e,8)-.7)*.3;return O(d(a,0,S-1))-5+r+c}function ct(t,o=10){return Ho(t)?.y??ko(t,o)}function cs(t,o,e){let n=o-e+j(t/70,o/50,30)*34,s=Math.floor(n/rs),i=_(s,3,31),a=-.7;i>.4&&(a=.1),i>.62&&(a=.9);let r=i>.62&&_((t+s*13)/17,s,33)>.7?-.8:0;return a*(.5+.5*j(t/46,s,32))+r}var At=9,Go=13,ls=t=>14+_(t/5,0,11)*5+(t%5<1?-5:0),hs=t=>t%6<1?20:13;function ps(t){let o=(s,i,a)=>s<0||i<0||a<0||s>=S||i>=v||a>=P?0:t[(a*v+(i|0))*S+(s|0)],e=(s,i,a,r,c=16)=>{let l=s|0,h=i|0,p=a|0;if(l<0||h<0||p<0||l>=S||h>=v||p>=P)return;let m=r?r|d(c|0,0,31)<<3:0;t[(p*v+h)*S+l]=m};return{at:o,put:e,box:(s,i,a,r,c,l,h,p)=>{let m=typeof p=="function"?p:()=>p;for(let u=a|0;u<=l;u++)for(let x=i|0;x<=c;x++)for(let y=s|0;y<=r;y++)e(y,x,u,h,m(y,x))}}}function us(t,o){let e=Ho(t);if(!e){let s=o<5?(5-o)*3.4:0;return ko(t,o)-Math.max(0,o-19)*1.6+s}if(o<4)return e.y+3+_(t>>4,o,12)*5;if(o<=23)return e.y;let n=(o-23)*7+j(t/18,o/3,13)*16;return e.y-n*A(e.x0+20,e.x1,t)}function fs(t){for(let o=0;o<P;o++)for(let e=0;e<S;e++){let n=Math.round(us(e,o)+j(e/5,o/2,14)*2.4),s=j(e/34,o/9,15)*26+12,i=O(e);for(let a=Math.max(0,n);a<v;a++){let r=a-n,c=0;if(r<s+26&&(c=_((e+(a>>4)*9)/23,(a+e*.4)/15,16)*4.6*(1-A(s*.4,s+26,r))),o<c)continue;let l=r<3?w.ash:w.rock;t[(o*v+a)*S+e]=l|d(16+cs(e,a,i)*13,0,31)<<3}}}function Zt({at:t,put:o},e,n,s,i){let c=(l,h,p)=>{for(let m=p;m<p+90;m++){if(m>p+s-4&&t(l,m,i+1))return;let u=(m-p)%6,x=u<1?19:13,y=i+(u<2?1:0);for(let g=h?i-2:y;g<i+4;g++)o(l,m,g,w.steel,h?20:x)}};for(let l=e;l<n;l+=24){let h=Math.min(ct(l+4,i),ct(l+20,i))-s|0;for(let p=l;p<l+24&&p<=n;p++)c(p,p-l<3,h)}}function rt({box:t},o,e,n,s,i,a){t(o,n,i,e,s,a,w.stone,(r,c)=>{let l=(c-n)/7|0,h=(r+l*6)/(11+l%3*2);return h%1<.1||(c-n)%7<1?5:14+_(h,l,18)*7})}function ms(t,o){let e=O(o.x0)+12;if(o===No){rt(t,o.x0-6,o.x0-1,o.y,e,4,27);return}for(let n=5;n<28;n++){let s=(n-5)%6<1?20:13;t.box(o.x0-5,o.y-2,n,o.x0+3,e,n,w.steel,(i,a)=>s+((a-o.y)%7<1?5:0))}}function xs({put:t},o,e,n,s,i,a){let r=i?-s+6:-s+8,c=i?0:-s*.36,l=a?[w.glow,29]:[w.steel,5];for(let h=r;h<c;h++)for(let p=0;p<15;p++){let m=p%7===0||!i&&(h+s)%8===0,[u,x]=m?[w.wood,7]:l;t(o+p,e+h,n,w.air),t(o+p,e+h,n+1,u,x)}}function ds({put:t},{x0:o,x1:e,z0:n,z1:s},i){let a=(n+s)/2,r=(s-n)/2+3;for(let c=n-3;c<=s+2;c++){let l=Math.min(1,Math.abs(c-a)/r),h=i-Go*(1-l)-1;for(let p=o-At;p<=e+At;p++){for(let u=0;u<3;u++)t(p,h+u,c,w.steel,p%13<1?19:11);if(l>.35&&_(p/9,c/3,19)>.72&&p%9<6)for(let u=1;u<4;u++)t(p,h-u,c,w.stone,15+_(p/9,c,20)*6)}}}function Ss(t,o){let{x0:e,x1:n,y:s,z0:i,z1:a,wallHeight:r,litWindows:c}=o,{box:l}=t,h=s-11,p=26,m=2,u=[];rt(t,e-8,n+8,h,s+2,i-1,a),l(e,h-r,i+1,n,h,a,w.wood,ls);for(let y=e;y<=n;y+=p)l(y,h-r,i,y+2,h,i+1,w.wood,9);l(e,h-r,i,n,h+2-r,i,w.wood,9);for(let y=e+7,g=0;y+13<n;y+=p,g++){let D=c.includes(g);xs(t,y,h,i,r,g===m,D),D&&u.push({x:y+7,y:h-r*.6,z:i})}ds(t,o,h-r);let x={x0:e-At,x1:n+At,y0:h-r-Go,y1:s};return{lamps:u,ridge:{x0:e,x1:n,z:Math.round((i+a)/2)},area:x}}function Es(t){let o=[{x0:z.x0+42,x1:z.x0+176,y:z.y,z0:11,z1:23,wallHeight:30,litWindows:[1,3]},{x0:Y.x0+58,x1:Y.x0+194,y:Y.y,z0:12,z1:24,wallHeight:30,litWindows:[0,3,4]},{x0:Y.x0+92,x1:Y.x0+172,y:Y.y-44,z0:15,z1:24,wallHeight:23,litWindows:[1]}].map(e=>Ss(t,e));return t.box(z.x0+186,z.y-26,14,z.x0+204,z.y,22,w.steel,hs),o}function ys(t){let{x0:o,y:e}=No;rt(t,o+26,o+36,e-32,e,9,21),rt(t,o+26,o+92,e-24,e,20,22),rt(t,o+78,o+90,e-15,e,9,21);for(let n=0;n<70;n++)t.put(o+30+n,e-32+n*.36,15,w.wood,10),t.put(o+30+n,e-31+n*.36,15,w.wood,8),t.put(o+30+n,e-30+n*.36,15,w.wood,6)}var ht=Y.x0+8;function ws({box:t}){let o=ht,{y:e}=Y;for(let[n,s]of[[0,.05],[34,-.05]])for(let i=0;i<50;i++){let a=o+n+i*s;t(a,e-i,7,a+3,e-i,9,w.wood,12)}t(o-5,e-39,7,o+42,e-36,9,w.wood,12),t(o+17,e-47,8,o+20,e-39,8,w.wood,9);for(let n=-11;n<=48;n++){let s=((n-18.5)/30)**2*4;t(o+n,e-51-s,6,o+n,e-47-s,10,w.wood,14)}}function gs({box:t}){let o=[];for(let e=26;e<S;e+=34){if(Math.abs(e-ht-18)<30)continue;let n=Math.min(ct(e,6),ct(e+2,6));if(_(e,1,21)<.1){o.push(null);continue}t(e,n-19,6,e+1,n+6,7,w.steel,12),o.push({x:e+1,y:n-18,z:6})}return o}function As({box:t}){return[18,330,700,838,1096,1262].map(o=>{let e=ct(o,21);return t(o,e-96,21,o+2,e+10,22,w.wood,10),t(o-9,e-92,21,o+11,e-91,21,w.wood,9),{x:o+1,y:e-92,z:21}})}function vs({box:t}){let o={x:z.x0+24,y:z.y-58,z:8};return t(o.x-1,o.y-2,o.z,o.x,z.y+2,o.z,w.wood,9),o}function Ts({put:t},o,e,n,s){let i=(_(o,n,25)-.5)*1.3;for(let a=1;a<=s;a++)t(o+i*a,e-a,n,w.plant,10+a),a>2&&a%3===0&&t(o+i*a+(a%2?1:-1),e-a,n,w.plant,14)}function Ms(t){for(let o=2;o<S-2;o++)for(let e=1;e<28;e++){let n=j(o/30,e/6,22);if(n<.4||_(o,e,23)>(n-.34)*1.15)continue;let s=Math.max(1,O(o)-80|0);for(;s<v-1&&!t.at(o,s,e);)s++;let i=t.at(o,s,e)&7;i!==w.ash&&i!==w.rock||Ts(t,o,s,e,3+_(o,e,24)*9*n)}}function zo(){let t=new Uint8Array(S*v*P),o=ps(t);fs(t);for(let a of lt)ms(o,a);Zt(o,372,516,17,17),Zt(o,716,812,15,18),Zt(o,1130,1250,17,17);let e=Es(o);ys(o),ws(o);let n=gs(o),s=As(o),i=vs(o);return Ms(o),{voxels:t,posts:n,poles:s,flag:i,lamps:e.flatMap(({lamps:a})=>a),ridges:e.map(({ridge:a})=>a),hutAreas:e.map(({area:a})=>a)}}var Qt=30,Fo=.98,_s=8,Ls=6,k=12,Yo=8,vt=2.6,Wo=4,Xo=.5,oo=1,Bo=(t,o,e,n)=>({x:t,y:o,z:e,previousX:t,previousY:o,pin:n,load:0});function eo(t,o,e,n,s){let i=Math.hypot(o.x-t.x,o.y-t.y)*n/e,a=Array.from({length:e+1},(r,c)=>Bo(t.x+(o.x-t.x)*c/e,t.y+(o.y-t.y)*c/e+Math.sin(c/e*Math.PI)*4,t.z,c===0||c===e));return{length:i,air:s,points:a}}function Is(t){let o=[],e=n=>({...n,y:n.y+9});for(let n=1;n<t.length;n++)!t[n-1]||!t[n]||(o.push(eo(t[n-1],t[n],7,1.06,oo)),o.push(eo(e(t[n-1]),e(t[n]),7,1.03,oo)));return o}function Os(t){let o=[],e=(n,s)=>({...n,x:n.x+s});for(let n=1;n<t.length;n++)for(let s of[-8,9])o.push(eo(e(t[n-1],s),e(t[n],s),18,1.02,Xo));return o}function Rs(t){let o=[];for(let e=0;e<Yo;e++)for(let n=0;n<k;n++)o.push(Bo(t.x+n*vt,t.y+e*vt,t.z,n===0));return o}function Uo(t,o,e,n){if(t.pin)return;let s=(t.x-t.previousX)*Fo,i=(t.y-t.previousY)*Fo;if(t.previousX=t.x,t.previousY=t.y,t.x+=s+o,t.y+=i+e+t.load,!n)return;let a=Math.hypot(t.x-n.x,t.y-n.y);a>=Qt||(t.x+=n.vx*(1-a/Qt)*.2,t.y+=n.vy*(1-a/Qt)*.2)}function to(t,o,e){let n=o.x-t.x,s=o.y-t.y,i=Math.hypot(n,s)||1;if(i<e)return;let a=(i-e)/i,r=.5;o.pin&&(r=1),t.pin&&(r=0),t.x+=n*a*r,t.y+=s*a*r,!o.pin&&(o.x-=n*a*(1-r),o.y-=s*a*(1-r))}var Tt=class{constructor({posts:o,poles:e,flag:n}){this.t=0,this.wind=0,this.gust=1,this.ropes=[...Is(o),...Os(e)],this.cloth=Rs(n)}step(o,e){this.t+=o,this.wind=(.75+Math.sin(this.t*.37)*.45+Math.sin(this.t*1.3+1)*.2)*this.gust;for(let n of this.ropes)this.swingRope(n,e);this.waveCloth(e)}swingRope({points:o,length:e,air:n},s){for(let i of o){let a=(.012+Math.sin(this.t*2.1+i.x*.04)*.012)*n;Uo(i,this.wind*a,.09,s)}for(let i=0;i<_s;i++)for(let a=1;a<o.length;a++)to(o[a-1],o[a],e)}waveCloth(o){let{cloth:e,t:n}=this;e.forEach((s,i)=>{let a=i%k,r=i/k|0,c=.11+Math.sin(n*7-a*.9)*.05,l=.035+Math.sin(n*8.3-a*.8+r*.3)*.12;Uo(s,this.wind*c,l,o)});for(let s=0;s<Ls;s++)for(let i=0;i<e.length;i++)i%k<k-1&&to(e[i],e[i+1],vt),i<e.length-k&&to(e[i],e[i+k],vt)}draw(o,e,n,s){o.fill(0);let i=(r,c,l,h,p)=>{let m=r|0,u=c|0;if(m<0||u<0||m>=e||u>=n)return;let x=(u*e+m)*4;o[x]=h|d(p,0,31)<<3,o[x+1]=l+1},a=(r,c,l,h)=>{let[p,m]=s(r.x,r.y,r.z),[u,x]=s(c.x,c.y,c.z);if(Math.max(p,u)<0||Math.min(p,u)>e)return;let y=Math.max(1,Math.ceil(Math.max(Math.abs(u-p),Math.abs(x-m))));for(let g=0;g<=y;g++)i(p+(u-p)*g/y,m+(x-m)*g/y,r.z,l,h)};this.drawRopes(a),this.drawCloth(a)}drawRopes(o){for(let e of[Xo,oo])for(let{points:n}of this.ropes.filter(s=>s.air===e))for(let s=1;s<n.length;s++)o(n[s-1],n[s],w.steel,10)}drawCloth(o){let{cloth:e}=this,n=(s,i,a)=>({x:E(s.x,i.x,a),y:E(s.y,i.y,a),z:s.z});for(let s=0;s<Yo-1;s++)for(let i=0;i<k-1;i++){let a=s*k+i,[r,c]=[e[a],e[a+1]],[l,h]=[e[a+k],e[a+k+1]],p=10+(r.y+c.y-2*e[s*k].y)*.5,m=d(p,4,20)|0;for(let u=0;u<=Wo;u++){let x=u/Wo;o(n(r,l,x),n(c,h,x),w.glow,m)}}}};var M=([t,o],e)=>t+(o-t)*e();function Ko(t,o){let e=Object.entries(t).filter(([,s])=>s>0),n=o()*e.reduce((s,[,i])=>s+i,0);for(let[s,i]of e)if(n-=i,n<0)return s;return e.at(-1)?.[0]??null}var pt=t=>1+(t-8)*.0048,bo=(t,o,e)=>({x:e.x+t,y:e.y+o,slantX:t*.0048+e.swayX,slantY:o*.0048+e.swayY});var f=Z,N=9.8*f,L=2.2;var Ds=4.5*f,Ps=11*f,Cs=9*f,Vo=5,no=24,jo=[-300,-150,0,150,300],qo=40,$o=[-1.5,1.5],Zo=[.5,1.5,2.5,3.5],Jo=t=>t!==0&&(t&7)!==w.plant,Mt=class{constructor(o){this.voxels=o,this.tops=new Int16Array(S*P).fill(v),this.measureTops(),this.bulk=this.withoutThinThings()}measureTops(){for(let o=0;o<P;o++)for(let e=0;e<S;e++){let n=0;for(;n<v&&!this.isSolid(e,n,o);)n++;this.tops[o*S+e]=n}}withoutThinThings(){let o=new Int16Array(this.tops.length);for(let e=0;e<P;e++){let n=s=>{let i=0;for(let a=0;a<Vo;a++)i=Math.max(i,this.topAt(s+a,e));return i};for(let s=0;s<S;s++){let i=v;for(let a=0;a<Vo;a++)i=Math.min(i,n(s-a));o[e*S+s]=i}}return o}isSolid(o,e,n){let s=d(Math.floor(o),0,S-1),i=Math.floor(e);return i<0?!1:i>=v?!0:Jo(this.voxels[(Math.round(n)*v+i)*S+s])}topAt(o,e){return this.tops[Math.round(e)*S+d(Math.floor(o),0,S-1)]}barrierAt(o,e){return this.bulk[Math.round(e)*S+d(Math.floor(o),0,S-1)]}isBlocked(o,e,n){return this.isSolid(o,e,n)&&e>=this.barrierAt(o,n)}highestTop(o,e,n){let s=v,i=Math.round(Math.max(e,n));for(let a=Math.round(Math.min(e,n));a<=i;a++)s=Math.min(s,this.barrierAt(o,a));return s}hiddenShare(o,e,n,s=Boolean){let i=0;for(let a of jo){let r=o+a,c=O(d(r,0,S-1))-qo;for(let l of $o)for(let h of Zo)i+=Number(this.isBehind(o+l,e-h,n,r,c,s))}return i/(jo.length*$o.length*Zo.length)}buriedShare(o,e,n){return this.hiddenShare(o,e,n,Jo)}isBehind(o,e,n,s,i,a){for(let r=0;r<n;r++)if(a(this.valueOnSight(o,e,n,s,i,r)))return!0;return!1}hasSkyBehind(o,e,n){let s=O(d(o,0,S-1))-qo;for(let i=n+3;i<P;i++)if(this.valueOnSight(o,e-3,n,o,s,i))return!1;return!0}valueOnSight(o,e,n,s,i,a){let r=pt(a)/pt(n),c=d(Math.floor(s+(o-s)*r),0,S-1),l=d(Math.floor(i+(e-i)*r),0,v-1);return this.voxels[(a*v+l)*S+c]}};function _t(t,o,e){let n=Math.min(Ps,e*Ds),s=(O(t-no)-O(t+no))/(2*no),i=Math.max(0,O(t)-o);return{x:n,y:-n*s*Math.exp(-i/Cs)}}var[Lt,J,Qo]=lt,ut=24,Ns=.2,Hs=36,X=5,ks=5,Gs=3,zs=8,Fs=[["tank",Lt.x0+189,Lt.x0+202,14,6],["wall",J.x0+28,J.x0+35,9,4],["wall",J.x0+80,J.x0+88,9,4],["wall",376,512,18,12],["wall",720,808,19,12],["wall",1134,1246,18,12],["torii",ht-9,ht+46,6,9],["ground",Lt.x0+16,Lt.x1-8,X,14],["ground",J.x0+26,J.x1-8,X,14],["ground",Qo.x0+4,Qo.x1-8,X,14]],It=(t,o,e,n,s=null)=>({kind:t,x:o,y:e,z:n,point:s,hasSky:!1});function Ws(t,o){let e=o.map(({x0:s,x1:i,z:a})=>["ridge",s,i,a,10]),n=[];for(let[s,i,a,r,c]of[...Fs,...e])for(let l=i;l<=a;l+=c)n.push(It(s,l+.5,t.topAt(l,r),r));return n}function Us(t,{posts:o,poles:e,flag:n}){let s=(i,a,r)=>It(i,a+.5,t.topAt(a,r),r);return[...o.filter(Boolean).map(({x:i,z:a})=>s("post",i,a)),...e.flatMap(({x:i,z:a})=>[s("pole",i,a),s("pole",i-7,a),s("pole",i+8,a)]),s("pole",n.x,n.z)]}function Ys(t){let o=[],e=n=>{let s=t.topAt(n,X);return t.topAt(n-5,X)-s>=ks&&Math.abs(t.topAt(n+5,X)-s)<=2};for(let n=ut;n<S-ut;n++)e(n)&&(o.push(It("rock",n+2.5,t.topAt(n+2,X),X)),n+=12);return o}var Xs=({x:t,y:o,z:e},n)=>[-16,0,16].some(s=>o>n.highestTop(t+s,e-4,e+2)-Hs);function Bs(t,o){let e=[];for(let{points:n}of o){let s=n.length===zs;n.forEach((i,a)=>{i.pin||s&&a!==Gs||!s&&Xs(i,t)||e.push(It(s?"rail":"wire",i.x,i.y,i.z,i))})}return e}function te(t,o,e){let n=[...Ws(t,o.ridges),...Us(t,o),...Ys(t),...Bs(t,e)],s=({x:r,y:c})=>r>ut&&r<S-ut&&c>ut,i=({x:r,y:c,z:l})=>t.hiddenShare(r,c,l)<=Ns,a=n.filter(r=>s(r)&&i(r));for(let r of a)r.hasSky=t.hasSkyBehind(r.x,r.y,r.z);return a}function oe(t){t.point&&(t.x=t.point.x,t.y=t.point.y)}var Ks=.12,bs=.6*f,so=[4,24],Vs=so[1]/(1*f),js=.35,Ot=class{constructor(){this.leave()}leave(){this.isHere=!1,this.speed=0,this.trust=0}step(o,e){if(!e){this.leave();return}let n=this.isHere?Math.hypot(e.x-this.x,e.y-this.y):0;this.speed+=(n/o-this.speed)*(1-Math.exp(-o/Ks));let s=this.speed>bs?-n*Vs:o;this.trust=d(this.trust+s,0,so[1]);let{x:i,y:a,slantX:r=0,slantY:c=0}=e;Object.assign(this,{x:i,y:a,slantX:r,slantY:c,isHere:!0})}get threat(){return 1-(1-js)*A(...so,this.trust)}offsetFrom({x:o,y:e,z:n}){let s=n-8;return{x:this.x+this.slantX*s-o,y:this.y+this.slantY*s-e}}distanceTo(o){if(!this.isHere)return 1/0;let{x:e,y:n}=this.offsetFrom(o);return Math.hypot(e,n)}sideOf(o){return this.x===void 0?0:Math.sign(this.offsetFrom(o).x)||1}};var qs=.5*f,$s=.13,ee=.8,Zs=.6,Js=.27,Qs=.018,ne=[21,.5],se=[38,.75],ti=[15,.8],oi=.2,io=.45,ei=.5,ni=.28,si=.09,ii=2.5*f,ai=1.9*f,ri=[.7,2.2],ci=9,I={stand:{pitch:.1,legs:1,ahead:1.8,up:1.85},alert:{pitch:.65,legs:1.15,ahead:1.5,up:2.5},peck:{pitch:-.35,legs:.85,ahead:2.3,up:-1.4},preenBack:{pitch:.14,legs:1,ahead:-1.2,up:.9},preenBackLift:{pitch:.14,legs:1,ahead:-.4,up:1.9},preenBreast:{pitch:.14,legs:1,ahead:1.8,up:-.3},preenBreastLift:{pitch:.14,legs:1,ahead:1.9,up:.8},call:{pitch:.05,legs:.95,ahead:2.5,up:.7},hunch:{pitch:.18,legs:.8,ahead:1,up:.7},crouch:{pitch:.25,legs:.55,ahead:1.9,up:.9},fly:{pitch:0,legs:1,ahead:2.1,up:.25}},ft=([t,o],e,n)=>-t*t*e-2*o*t*n,Rt=class{constructor(o,e,n){Object.assign(this,{size:o,beatsPerSec:e}),Object.assign(this,{x:0,y:0,z:0,vx:0,vy:0,pitch:.5,pitchSpeed:0}),this.yaw=1,this.facing=1,this.look=1,this.pose=I.stand,this.head={x:1.7,y:-1.5,vx:0,vy:0},this.wings={spread:0,angle:0,phase:n,rock:n,effort:0,isFlapping:!1,beatLeft:0},this.feet=[0,1].map(()=>({x:0,y:0,fromX:0,swing:0})),this.stance={x:0,y:0},this.rope=null,this.isGrounded=!1,this.aside=0,this.legsDown=0,this.walking=0,this.hopping=null,this.wingAjar=0,this.shaking=0,this.headHoldX=null}get anchorY(){return this.isGrounded?this.stance.y:this.y+L}placeAt(o){let{x:e,y:n,z:s}=o;Object.assign(this,{x:e,y:n-L,z:s,vx:0,vy:0}),this.grip(o)}grip({x:o,y:e,point:n}){this.isGrounded=!0,this.aside=0,this.rope=n,this.hopping=null,this.walking=0,this.stance={x:o,y:e};for(let s of this.feet)Object.assign(s,{x:o,y:e,swing:0})}leap(o,e=1){this.isGrounded=!1,this.rope=null,this.hopping=null,this.walking=0,this.vx+=o*ai*e,this.vy=-ii*e}hop(o,e){let n=Js+Qs*Math.abs(e-this.stance.y),{x:s,y:i}=this.stance,a=(e-i)/n-N*n/2;this.hopping={x:o,y:e,fromX:s,fromY:i,vy:a,seconds:n,age:0},this.walking=0}stepOnFeet(o,e){this.rope&&Object.assign(this.stance,{x:this.rope.x,y:this.rope.y}),this.hopping?this.stepHop(o):this.walking&&this.walk(o,e),this.stepFeet(o,e),this.balance(o),this.turn(o,oi),this.tilt(o,this.pose.pitch),this.stepHead(o,this.pose),this.foldWings(o)}stepHop(o){let e=this.hopping;e.age=Math.min(e.seconds,e.age+o);let n=(e.age/e.seconds)**(e.y<e.fromY?1.7:.6);this.stance.x=E(e.fromX,e.x,n),this.stance.y=e.fromY+e.vy*e.age+N*e.age*e.age/2,!(e.age<e.seconds)&&(Object.assign(this.stance,{x:e.x,y:e.y}),this.hopping=null)}walk(o,e){this.facing=this.walking,this.look=this.walking,this.stance.x+=this.walking*qs*o,this.stance.y=e.topAt(this.stance.x,this.z)}stepFeet(o,e){let{stance:n,feet:s}=this;if(this.rope||this.hopping){for(let i of s)Object.assign(i,{x:n.x,y:n.y,swing:0});return}s.forEach((i,a)=>{let r=n.x+this.walking*ee;i.swing>0?(i.swing=Math.max(0,i.swing-o/$s),i.x=E(r,i.fromX,i.swing)):Math.abs(n.x-i.x)>ee*.8&&s[1-a].swing===0&&(Object.assign(i,{swing:1,fromX:i.x}),this.headHoldX=this.walking?r+this.walking*this.pose.ahead:null),i.y=e.topAt(i.x,this.z)-Math.sin(i.swing*Math.PI)*Zs}),this.walking||(this.headHoldX=null)}balance(o){let e=this.stance.y-L*this.pose.legs;this.vx+=ft(ne,this.x-this.stance.x,this.vx)*o,this.vy+=ft(ne,this.y-e,this.vy)*o,this.x+=this.vx*o,this.y+=this.vy*o}turn(o,e){this.yaw=d(this.yaw+this.facing*2*o/e,-1,1)}faceAhead(o){Math.abs(this.vx)>.8*f&&(this.facing=Math.sign(this.vx)),this.turn(o,io),this.aside*=Math.exp(-o/ei)}faceHeading(o,e){this.facing=Math.sign(e)||this.facing,this.yaw+=d(e-this.yaw,-2*o/io,2*o/io)}tilt(o,e){this.pitchSpeed+=ft(ti,this.pitch-e,this.pitchSpeed)*o,this.pitch+=this.pitchSpeed*o}stepHead(o,e){let{head:n}=this,s=this.look!==this.facing,i=this.yaw*e.ahead*(s?.55:1),a=this.headHoldX===null?i:this.headHoldX-this.x,r=this.isGrounded?0:Math.sin(this.pitch)*e.ahead;n.vx+=ft(se,n.x-a,n.vx)*o,n.vy+=ft(se,n.y+e.up+r,n.vy)*o,n.x+=n.vx*o,n.y+=n.vy*o}foldWings(o){let{wings:e}=this,n=Math.hypot(this.x-this.stance.x,this.y-this.stance.y+L*this.pose.legs);this.shaking=Math.max(0,this.shaking-o);let s=Math.max(this.wingAjar,.75*A(...ri,n));this.hopping&&this.hopping.y<this.hopping.fromY-3&&(s=.5),this.shaking>0&&(s=.35,e.phase=(e.phase+ci*o)%1),this.openWings(o,s);let i=this.shaking>0?Math.sin(e.phase*2*Math.PI)*.6:.5;e.angle+=(i-e.angle)*(1-Math.exp(-o/.05)),e.isFlapping=!1}openWings(o,e){let{wings:n}=this,s=e-n.spread;n.spread+=d(s,-o/ni,o/si)}poseInAir(o,e,{isLanding:n,heading:s}){let i=1-A(2.5*f,7*f,e),a=s===void 0?Math.abs(this.vx)+f:e,r=Math.atan2(-this.vy,a);s===void 0?this.faceAhead(o):this.faceHeading(o,s),this.look=this.facing,this.tilt(o,d(r*.6,-.6,.8)+.75*i),this.headHoldX=null,this.stepHead(o,I.fly),this.openWings(o,1),this.legsDown+=(+!!n-this.legsDown)*(1-Math.exp(-o/.08))}};var li=[.51,.6],hi=.56,pi=[4.1,3.6],ui={pole:1,ridge:.9,torii:.9,wall:.75,tank:.7,wire:.35,post:.4,rock:.9,rail:.25,ground:.7},fi=t=>Object.fromEntries(Object.entries(ui).map(([o,e])=>[o,e*E(.45,1.8,t())]));function ie(t,o){let e=o(),n=E(...li,e)/hi;return{index:t,random:o,body:new Rt(n,E(...pi,e),o()),mateIndex:t^1,rank:e*.6+o()*.4,timidity:E(.6,1.6,o()),restless:E(.7,1.4,o()),hopShare:E(.25,.7,o()),glider:E(.5,1.6,o()),likings:fi(o),wakeAltitude:E(-7,-2.5,o()),bedAltitude:E(3,11,o()),lagSec:E(.5,6,o()),isAway:!0,landedAt:-1/0,changeOfMindSec:0,mood:"look",moodLeft:o()*3,memo:{},perch:null,formerPerch:null,homesickAt:1/0,homeTries:0,wary:0,hunger:o(),wantsShake:0,alarm:null}}var mi=1*f,xi=3*f,re=13*f,ae=[0,1.5*S],di={flee:[5*f,21*f],trip:[6*f,34*f],yield:[3*f,12*f],arrive:ae,opening:ae},Si=[.7,1.5],Ei=.08,yi=.8,wi=2,gi=1.6,Ai=12*f,vi=1.7,Ti=5*f,Mi=4*f,_i=new Set(["pole","wire","post","rail"]),Li=[1.3,2.1],ce=7,Q=(t,o)=>Math.hypot(t.x-o.x,t.y-o.y);function le(t,o,e){return e.some(n=>{if(n===o||n.isAway||!n.perch)return!1;let s=n.index===o.mateIndex?mi:xi;return Q(t,n.perch)<s})}var Ii=({perch:t,body:o})=>o.isGrounded?[t,o.stance]:[t];function he(t,o,e,n){return n.filter(i=>i!==e&&!i.isAway&&i.perch).flatMap(Ii).some(i=>{let a=Q({x:t,y:o},i);return a<ce&&a<Q(e.body.stance,i)})}function pe(t,o,e){return e.some(n=>n!==o&&!n.isAway&&n.body.isGrounded&&n.perch&&Q(t,n.perch)<ce)}var Oi=(t,{x:o,y:e,halfWidth:n,halfHeight:s})=>Math.max(Math.abs(t.x-o)/n,Math.abs(t.y-e)/s);function Ri(t,o,e,n){let{body:s}=o,{walker:i,sky:a,visitor:r}=e,c=Q(t,s),[l,h]=di[n.reach];if(c<l||c>h)return 0;let p=n.reach!=="arrive"&&n.reach!=="opening";if(p&&Math.abs(t.y-s.y)>vi*Math.abs(t.x-s.x))return 0;let m=i.distanceTo(t);if(m<re*o.timidity*i.threat||le(t,o,e.crows))return 0;let u=o.likings[t.kind]*(.3+.7*e.random());(t.kind==="ground"||t.kind==="rock")&&(u*=.6+.9*o.hunger),_i.has(t.kind)&&(u*=1-.8*A(...Li,a.wind));let x=Oi(t,r);if(n.reach==="opening"&&(!t.hasSky||x>yi))return 0;u*=1-(1-Ei)*A(...Si,x),t.hasSky&&e.present.length<=wi&&(u*=gi),n.reach==="flee"&&i.isHere&&((t.x-s.x)*i.sideOf(s)>0||m<i.distanceTo(s)*1.15)&&(u*=.05);let y=Math.max(0,s.y-t.y-Ti);return p&&(u*=Math.exp(-y/Mi)),n.near&&(u*=.15+Math.exp(-Q(t,n.near)/Ai)*3),u*u}function R(t,o,e){let n=o.perches.map(a=>Ri(a,t,o,e)),s=o.random()*n.reduce((a,r)=>a+r,0);if(s===0)return null;let i=n.findIndex(a=>(s-=a,s<0));return o.perches[i]??null}function ue(t,o,e){return e.walker.distanceTo(t)>re*o.timidity*e.walker.threat&&!le(t,o,e.crows)}var Di=new Set(["post","pole","wire","rail"]),K=2.6,fe=7,Pi=10,xe=2.5,me=1,Ci=.2,Ni=.35,Hi=3*f,mt=t=>!!t.perch&&!Di.has(t.perch.kind);function ki(t,o,{stance:e,z:n},s){let i=s.buriedShare(t,o,n);return i>Ci&&i>=s.buriedShare(e.x,e.y,n)}function ao(t,o,{ground:e,crows:n}){let{body:s}=t,{x:i}=s.stance,a=e.topAt(i,s.z),r=e.topAt(i+o*K,s.z),c=e.topAt(i+o*K/2,s.z);return i+o*K<8||i+o*K>S-8||e.topAt(i+o*(K+xe),s.z)<r-fe||c<Math.min(a,r)-2||r<a-fe||r>a+Pi||he(i+o*K,r,t,n)||ki(i+o*K,r,s,e)?null:Math.abs(r-a)<=me&&Math.abs(c-a)<=me?"walk":"hop"}function Gi(t,o,e){let{body:n}=t;n.facing=o,n.look=o;let s=n.stance.x+o*K;e.topAt(s,n.z)>n.stance.y+3&&(s+=o*xe/2),n.hop(s,e.topAt(s,n.z))}function zi(t){let{stance:o,z:e}=t.body;t.perch={kind:t.perch.kind,x:o.x,y:o.y,z:e,point:null}}function Fi(t,o){let{body:e,memo:n}=t;if(!(o.ground.hiddenShare(e.stance.x,e.stance.y,e.z)>Ni)||n.toGo<-Hi)return null;let i=ao(t,n.direction,o);return i||n.hasTurnedBack?i:(Object.assign(n,{hasTurnedBack:!0,direction:-n.direction}),ao(t,n.direction,o))}function Dt(t,o){let{body:e,memo:n}=t;if(e.hopping)return!1;let s=Math.abs(e.stance.x-n.lastX);n.lastX=e.stance.x,n.toGo-=s,zi(t);let a=(n.toGo>0?ao(t,n.direction,o):null)??Fi(t,o);return a?(a==="walk"&&!n.hops?e.walking=n.direction:Gi(t,n.direction,o.ground),!1):(e.walking=0,!0)}function Pt(t,o,e,n){Object.assign(t.memo,{toGo:o,direction:e,lastX:t.body.stance.x,hops:n.random()<t.hopShare})}var ro=.16,de=.24,Wi=[.28,.5],Ui={tuck:[.5,1.5],lift:[.07,.16],nibble:[.08,.22],rest:[.5,2]},Yi=[.2,.6],Xi=.3;function Bi(t,o,e){let{body:n,memo:s}=t;return n.pose=I.stand,s.flipIn=(s.flipIn??.4)-e,s.flipIn>0||(s.flipIn=M([.3,1.5],o.random)*(1+o.random()),n.look=-n.look,o.random()<.22&&o.sky.wind<1.5&&(n.facing=-n.facing)),!1}function Ki(t,o){return t.body.pose=I.stand,t.memo.toGo===void 0&&Pt(t,M([1*f,4*f],o.random),o.random()<.5?-1:1,o),Dt(t,o)}function bi(t,o,e){let{body:n,memo:s}=t;if(s.stage??="peck",s.clock=(s.clock??0)+e,s.stage==="move"){if(n.pose=I.stand,!Dt(t,o))return!1;Object.assign(s,{stage:"peck",clock:0,pecks:1+(o.random()*4|0)})}else if(s.stage==="peck")s.pecks??=2,n.pose=s.clock%(ro+de)<ro?I.peck:I.crouch,n.look=n.facing,t.hunger=Math.max(0,t.hunger-e*.06),s.clock>s.pecks*(ro+de)&&Object.assign(s,{stage:"glance",clock:0,glance:M([.4,1.6],o.random)});else if(s.clock>s.glance){let i=o.random()<.7?n.facing:-n.facing;Pt(t,M([3,13],o.random),i,o),s.stage="move"}else n.pose=I.stand;return!1}function Vi(t,o,e){let{body:n,memo:s}=t;return s.beatLeft=(s.beatLeft??0)-e,s.beatLeft<0&&ji(s,o.random),n.pose=s.pose,n.look=s.isBack?-n.facing:n.facing,n.wingAjar=s.isLifting?Xi:0,!1}function ji(t,o){if(!t.beats?.length){let n=2+(o()*3|0);t.spot=o()<.6?"preenBack":"preenBreast",t.isLifting=o()<.35,t.beats=["tuck",...Array(n).fill(["lift","nibble"]).flat(),"rest"]}let e=t.beats.shift();t.beatLeft=M(Ui[e],o),t.isBack=t.spot==="preenBack"&&e!=="rest",e==="rest"?Object.assign(t,{pose:I.stand,isLifting:!1}):t.pose=e==="lift"?I[`${t.spot}Lift`]:I[t.spot]}function qi(t,o,e){let{body:n,memo:s}=t;s.clock=(s.clock??0)+e,s.calls??=2+(o.random()*4|0);let[i,a]=Wi;return n.look=n.facing,n.pose=s.clock%(i+a)<i?I.call:I.stand,s.clock>s.calls*(i+a)}function $i(t,o){let{body:e}=t;return e.pose=I.hunch,e.facing=-1,e.look=-1,t.wantsShake>1&&(e.shaking=.7,t.wantsShake=-o.random()),!1}function Zi(t,o,e){let{body:n,memo:s}=t;return n.pose=I.alert,n.look=o.walker.sideOf(n),n.facing===n.look?(s.turnIn=null,!1):(s.turnIn=(s.turnIn??M(Yi,o.random))-e,s.turnIn<0&&(n.facing=n.look),!1)}function Ji(t,o){let{body:e,memo:n}=t;if(e.pose=I.alert,e.hopping)return!1;let s=-o.walker.sideOf(e);n.toGo===void 0&&(Pt(t,M([5,14],o.random),s,o),n.hops=!0);let i=!mt(t)||Dt(t,o);return i&&(e.look=-s),i}var Se={look:Bi,stroll:Ki,forage:bi,preen:Vi,call:qi,hunch:$i,watchWalker:Zi,sidle:Ji};var Ee=5,Qi=1.5*N,ye=5.5*f,ta=9*f,oa=.06,ea=2,na=.6,sa=1.7,ia=.8,aa=.2,ra=.07,ca=.55,la=.4,ha=.5,pa=.5,ua=.6,fa=.12,ma=.45,xa=[.95,.12];function da(t,o,e,n,s){let i=e/s,a=n/s,r=t*i+o*a,c=t-r*i,l=o-r*a,h=l<0?Math.hypot(c,l):0,p=N*Math.min(ea,(s/ye)**2),m=Math.min(h,p),u=h>0?m/h:0,x=(s/ta)**2,y=N*oa*(x+(m/N)**2/Math.max(.25,x)),g=-r-y,D=N*na*Math.min(1,(s/ye)**2),V=y+d(g,0,D);return{x:c*u-V*i,y:l*u-V*a}}function Sa(t,o,e,n){t.beatLeft-=n,o>(e?ca:aa)?(t.isFlapping||(t.beatLeft=ha),t.isFlapping=!0):o<(e?la:ra)&&t.beatLeft<0&&(t.isFlapping=!1)}var we=({isFlapping:t,rock:o})=>t?0:fa*Math.sin(o*2*Math.PI);function Ea(t,o){let{wings:e}=t;if(e.isFlapping){e.phase=(e.phase+o*t.beatsPerSec*(1+pa*e.effort))%1;let[n,s]=xa;e.angle=s+n*(.75+.25*e.effort)*Math.cos(e.phase*2*Math.PI)}else e.rock=(e.rock+o*ma)%1,e.angle+=(ua-e.angle)*(1-Math.exp(-o/.09)),e.phase=.2}function ge(t,o,e,n){let{wings:s}=t,i=(o.vx-t.vx)*Ee,a=(o.vy-t.vy)*Ee,r=Math.max(1,Math.hypot(i,a)/Qi),c=i/r,l=a/r-N,h=t.vx-e.x,p=t.vy-e.y,m=Math.max(1,Math.hypot(h,p,t.aside)),u=da(c,l,h,p,m),x=c-u.x,y=l-u.y,g=Math.hypot(x,y);if(Sa(s,g/N,o.isLazy,n),s.effort+=(d(g/N-.3,0,1)-s.effort)*(1-Math.exp(-n/.12)),s.isFlapping&&g>0){let D=1+ia*Math.sin(s.phase*2*Math.PI),V=Math.min(g,sa*N)*D/g;u.x+=x*V,u.y+=y*V}t.vx+=u.x*n,t.vy+=(u.y+N)*n,t.x+=t.vx*n,t.y+=t.vy*n,Ea(t,n),t.poseInAir(n,m,o)}var ya=[6.5*f,12*f],wa=[6*f,45*f],ga=4.2*f,Aa=1.4*f,tt=4.2*f,Ae=5*f,ve=1.7,Te=[.16,22],va={depth:4,near:6,far:26},Me=7,Ta=.9,_e=9,co=12,Ie=1.4,Ma=4*f,_a=12,Ct=3,Le=11,La=2,Ia=.6,Oa=2,Oe=t=>({x:t.x,y:t.y-L,z:t.z,isStop:!0});function Ra(t,o,e){let n=t.y+L;return e.highestTop(t.x-o*7,t.z,t.z)>n+14&&e.highestTop(t.x-o*16,t.z,t.z)>n+14}function Da(t,o,e,n){if(!t.isStop)return t.y;let s=Math.min(Te[1],Te[0]*o),{depth:i,near:a,far:r}=va,l=o<r&&Ra(t,e,n)?i*Math.sin(Math.PI*d((o-a/2)/(r-a/2),0,1)):0;return t.y-s*A(0,40,o)+l}function lo(t,o,e,n,s,i){let a=e.isStop?n-3:1/0,r=Math.min(a,14+Math.abs(t.vx)*Ta),c=o.y+L;for(let l=0;l<=_e;l++){let h=2+(r-2)*l/_e;if(h>a)return;let p=e.isStop?Math.min(Me,1+(n-h)*.3):Me,m=c-(i.highestTop(o.x+s*h,o.z,e.z)-p);if(m<=0)continue;let u=h/Math.max(1,Math.abs(t.vx));t.vy=Math.min(t.vy,-Math.min(tt,m/u)),t.isLazy=!1,m/u>tt&&(t.vx=s*Math.min(Math.abs(t.vx),tt*h/m))}}function Pa(t,o,e){let n=Math.sign(o.x-t.x),s=Math.abs(o.x-t.x);for(let i=0;i===0||i<s-2;i+=2){let a=E(t.y,o.y,i/Math.max(s,1))+L-1;if(e.highestTop(t.x+n*i,t.z,o.z)<a)return!1}return!0}function Ca(t,o,e){let n=o.z-t.z;if(Math.abs(n)<1)return 0;let s=o.z-Math.sign(n),i=[-Ct,0,Ct].map(a=>e.highestTop(t.x+a,t.z,s));return Math.max(0,t.y+L+Oa-Math.min(...i))}function Na(t,o,e,n){let s=o.x-t.x,i=o.y-t.y,a=Math.hypot(s,i),r=Math.sign(s)||t.facing,c=o.speed??E(...ya,A(...wa,a)),l=o.isStop?Math.sqrt(Aa**2+2*ga*a):1/0,h=o.isStop&&a<co,p=o.isStop&&Math.abs(s)<2*co?Ca(t,o,e):0;if(h&&p===0&&Pa(t,o,e)){let g=Math.min(l,2+a*3.4);return{vx:s/a*g,vy:i/a*g,isLanding:!0}}let m=Math.abs(s),u=Da(o,m,r,e)-t.y,x={vx:0,vy:d(u*ve,-tt,Ae)};x.vx=r*Math.min(c+r*n.x*Ia,l);let y=Math.abs(u)/(u<0?tt:Ae);return o.isStop&&m<Math.abs(x.vx)*y&&(x.vx=r*Math.max(f,m/y)),lo(x,t,o,m,r,e),p>0&&(x.vy=Math.min(x.vy,-Math.min(tt,p*ve)),x.vx*=.5),x.isLanding=o.isStop&&a<2*co,x}function Ha(t,o,e,n){let s=o.z-t.z;if(Math.abs(s)<.01){t.z=o.z;return}let i=Math.abs(o.x-t.x)/Math.max(f,Math.abs(t.vx)),a=Math.min(_a,Math.abs(s)/Math.max(.15,i*.6)),r=t.z+Math.sign(s)*Math.min(Math.abs(s),a*n),c=t.y+L,l=d(o.x-t.x,-Le,Le);((Math.hypot(o.x-t.x,o.y-t.y)<2*Ie?[0]:[-Ct,0,Ct,l/2,l]).every(u=>e.barrierAt(t.x+u,r)>=c)||Math.round(r)===Math.round(t.z))&&(t.z=r)}function ka(t,o,e){let n=t.y+L,s=i=>n-o.barrierAt(i,t.z)>La;if(s(t.x)&&!s(e)){t.x=e,t.vx=0;return}o.isBlocked(t.x,n-1,t.z)&&(t.y-=Math.min(1,n-o.barrierAt(t.x,t.z)),t.vy=Math.min(t.vy,0))}function ho(t,o,e,{ground:n,wind:s},i){let a=t.x;ge(t,o,s,i),Ha(t,e,n,i),ka(t,n,a)}function xt(t,o,e,n,s){let i=_t(t.x,t.y,n);return ho(t,Na(t,o,e,i),o,{ground:e,wind:i},s),Math.hypot(o.x-t.x,o.y-t.y)<Ie&&t.z===o.z&&Math.hypot(t.vx,t.vy)<Ma}var Ga=14,za=14,po=-40,Re=11*f,De=13*f,Fa=2.6*f,Wa=[2.5*f,9*f];function ot(t,o,e){let{body:n,memo:s}=t;if(!n.isGrounded)return!0;if(n.hopping)return!1;let i=Math.sign(o-n.x)||n.facing;return s.crouchLeft=(s.crouchLeft??.2)-e,n.pose=I.crouch,n.facing=i,n.look=i,s.crouchLeft>0?!1:(n.leap(i,s.isHurried?1.3:1),!0)}function Ua(t,o,e){let{body:n,memo:s}=t;return!ot(t,t.perch.x,e)||(s.clock=(s.clock??0)+e,s.clock>Ga&&(t.perch=R(t,o,{reach:"arrive"})??t.perch,s.clock=0),!xt(n,Oe(t.perch),o.ground,o.sky.wind,e))?!1:(n.grip(t.perch),t.landedAt=o.time,!0)}function uo(t,o,{body:e},{ground:n}){let s=d(t,0,S-1);return{x:t,y:Math.min(O(s),n.topAt(s,e.z))-o-L}}function Ya(t,o,e){let{body:n,memo:s}=t,{random:i,ground:a,sky:r}=o;if(!s.goal||Math.abs(n.x-s.goal.x)<za){let c=s.goal?-Math.sign(n.vx):s.side,l=d(n.x+c*M([50,130],i),90,S-90);s.goal=uo(l,M(Wa,i),t,o)}return ot(t,s.goal.x,e)&&xt(n,{...s.goal,z:n.z,speed:De*.92},a,r.wind,e),!1}function Xa(t,o,e){let{body:n,memo:s}=t,{rival:i}=s;if(i.isAway||i.mood!=="dodge")return!0;let a=Math.sign(i.body.vx)||1,r={x:i.body.x-a*Fa,y:i.body.y-2,z:n.z,speed:De};return ot(t,r.x,e)&&xt(n,r,o.ground,o.sky.wind,e),!1}function Ba(t,o,e){let{body:n}=t;if(!ot(t,po,e))return!1;let s={...uo(n.x-120,Re,t,o),z:n.z};return xt(n,s,o.ground,o.sky.wind,e),n.x>po?!1:(t.isAway=!0,t.perch=null,!0)}function Pe(t,o,e){let{body:n}=t,{x:s,y:i}=uo(po,Re*(.8+.8*e.random()),t,e);Object.assign(n,{x:s,y:i,z:o.z,vx:9*f,vy:0,isGrounded:!1,facing:1,yaw:1}),Object.assign(t,{isAway:!1,perch:o})}var fo={travel:Ua,dodge:Ya,chase:Xa,leave:Ba};var mo=7.8*f,Ka=.125,Ce={forward:{heading:[-.95,-.7],seconds:[7,13]},back:{heading:[-.3,.05],seconds:[4,7]}},Ne=.45,ba=[90,60],He=3*f,Va=6*f,ke=13*f,Ge=2.6*f,ze=90,ja=.65;function Fe(t,o,e){t.leg=o,t.legLeft=M(Ce[o].seconds,e),t.wantedHeading=M(Ce[o].heading,e)}function qa(t,o,e){let[n,s]=ba,i=t.leg==="forward"?o<Math.max(ze,t.homeX-n):o>Math.min(S-ze,t.homeX+s);t.legLeft>0&&!i||Fe(t,t.leg==="forward"?"back":"forward",e)}function $a(t,o,e,n){let s=A(ke,ke*1.4,e),i=o.isClimbing?-Ge:n.y+mo*Ka+s*Ge;return{vx:n.x+mo*o.heading,vy:i,isLazy:!o.isClimbing,heading:o.heading}}function We(t,o,e){let{body:n,memo:s}=t,{random:i,ground:a,sky:r}=o;if(!ot(t,n.x-1,e))return!1;s.leg||(Fe(s,"forward",i),Object.assign(s,{homeX:n.x,heading:-.8,isClimbing:!0})),s.legLeft-=e,qa(s,n.x,i),s.heading+=d(s.wantedHeading-s.heading,-Ne*e,Ne*e);let c=a.topAt(n.x,n.z)-n.y-L;c<He&&(s.isClimbing=!0),c>Va&&(s.isClimbing=!1);let l=_t(n.x,n.y,r.wind),h=$a(n,s,c,l),p=Math.sign(h.vx)||-1;return lo(h,n,{x:n.x,z:n.z},1/0,p,a),n.aside=mo*Math.sqrt(1-s.heading**2),ho(n,h,{x:n.x,y:n.y,z:n.z},{ground:a,wind:l},e),c<He&&r.wind<ja}var Ue={...Se,...fo,soar:We},Ye=new Set([...Object.keys(fo),"soar"]);function G(t,o,e,n={}){t.mood=o,t.moodLeft=e,t.memo=n,t.body.walking=0,t.body.wingAjar=0}var Be=12*f,Za=1.18,Ja=[1,2],Ke=8*f,Qa=5*f,tr=10*f,or=22*f,er=.35,nr=25,be=[14,40],sr=8,ir=26*f,ar=.6,rr=[.5,2.8],cr=.45,lr=26*f,hr=3*f,pr=.45,ur=.3,fr=150,mr=2,xr=[2,5],dr=[4,9],Sr=[1.5,4],Er=.5,dt=(t,o)=>o.time-t.landedAt>mr;function et(t,o,e=1/0,n={}){t.perch=o,G(t,"travel",e,n)}function yr(t,o){for(let e of o.crows){if(e===t||e.isAway||e.alarm||!e.body.isGrounded)continue;let n=Math.hypot(e.body.x-t.body.x,e.body.y-t.body.y),s=ar*(1-n/ir)*e.timidity;o.random()<s&&(e.alarm={at:o.time+M(rr,o.random)})}}function Ve(t,o){let e=R(t,o,{reach:"flee"})??R(t,o,{reach:"trip"})??R(t,o,{reach:"arrive"});e&&(t.homesickAt===1/0&&(t.formerPerch=t.perch),t.homeTries=0,t.homesickAt=o.time+M(be,o.random),t.wary=1,et(t,e,1/0,{crouchLeft:.08,isHurried:!0}))}function wr(t,{walker:o}){if(!o.isHere)return 0;let e=t.timidity*o.threat*(1+er*t.wary),n=o.distanceTo(t.body)/e;return n<(o.speed>or?tr:Qa)?3:n<Ke?2:n<Be*(t.mood==="watchWalker"?Za:1)?1:0}function gr(t,o,e){let n=wr(t,o);return n===3?(yr(t,o),Ve(t,o),!0):n===2&&mt(t)&&t.mood!=="sidle"&&o.time>(t.sidleAgainAt??0)?(G(t,"sidle",4),t.sidleAgainAt=o.time+1.2+o.random()*2,!0):n>0?(t.mood!=="sidle"&&t.mood!=="watchWalker"&&G(t,"watchWalker",1/0),t.memo.calmIn=null,!0):(t.mood==="watchWalker"&&Ar(t,o,e),!1)}function Ar(t,o,e){let{memo:n}=t;n.calmIn=(n.calmIn??M(Ja,o.random))-e,n.calmIn<0&&G(t,"look",1+o.random()*2)}function vr(t,o){if(t.mood!=="travel"||t.body.isGrounded||o.time<(t.reconsiderAt??0))return;t.reconsiderAt=o.time+.5;let e=o.walker.distanceTo(t.perch)<Ke*t.timidity*o.walker.threat,n=!!t.memo.rival;!e&&(n||!pe(t.perch,t,o.crows))||(t.perch=R(t,o,{reach:"trip"})??t.perch)}var Tr=(t,o,{walker:e})=>e.distanceTo(t)>Be*o.timidity*e.threat;function Mr(t,o){let e=n=>o.crows.some(({memo:s})=>s.rival===n);return o.crows.find(n=>n!==t&&!n.isAway&&n.body.isGrounded&&n.rank<t.rank&&n.index!==t.mateIndex&&Math.hypot(n.body.x-t.body.x,n.body.y-t.body.y)<lr&&!e(n)&&dt(n,o)&&Tr(n.perch,t,o))}function _r(t,o){let e=Mr(t,o);return e?(et(t,{...e.perch},1/0,{rival:e}),!0):!1}function Lr(t,o){let{rival:e}=t.memo;if(!e||t.mood!=="travel"||t.body.isGrounded||Math.hypot(e.body.x-t.body.x,e.body.y-t.body.y)>hr||(t.memo.rival=null,e.isAway||!e.body.isGrounded))return;if(!dt(e,o)){t.perch=R(t,o,{reach:"trip"})??t.perch;return}let n=Math.sign(e.body.x-t.body.x)||1;if(o.random()<pr){let i=3+o.random()*5;G(e,"dodge",i,{side:n,crouchLeft:.05,isHurried:!0}),G(t,"chase",i,{rival:e});return}let s=R(e,o,{reach:"yield"})??R(e,o,{reach:"trip"});s&&et(e,s,1/0,{crouchLeft:.05,isHurried:!0})}function Ir(t,o){if(o.time<t.homesickAt)return!1;let e=ue(t.formerPerch,t,o);t.homeTries++;let n=e||t.homeTries>=sr;return t.homesickAt=n?1/0:o.time+M(be,o.random),e&&je(t,t.formerPerch,o),e}function Or(t,o){let e=o.crows[t.mateIndex],n=e&&!e.isAway&&e.perch&&o.random()<.3?e.perch:null,s=R(t,o,{reach:"trip",near:n});return s&&je(t,s,o),!!s}function je(t,o,e){let n=e.crows[t.mateIndex];et(t,o),n&&!n.isAway&&n.body.isGrounded&&!n.alarm&&e.random()<cr&&(n.alarm={at:e.time+1+e.random()*4,near:o})}function Rr(t,{sky:o}){let e=o.fall>ur?1:0,n=1-A(1.3,1.9,o.wind),s=A(25,55,o.sunAltitude),i=mt(t)?1:0,a=t.perch.kind==="ground"||t.perch.kind==="rock"?1:.25;return{look:1.7,stroll:i*(1-.8*e),forage:i*a*(.4+2*t.hunger)*(1-.7*e),preen:(.6+.6*s)*n*(1-t.wary),call:.35*(1-.7*e),hunch:5*e+2*(1-n),trip:t.restless*(1.1-.4*s)*(1-.7*e),soar:t.glider*.45*A(.75,1.05,o.wind)*(1-e)*(1-o.fog),oust:.3*t.rank*(1-e)}}var Xe={look:[2,8],stroll:[2,8],forage:[5,14],preen:[5,10],call:[4,5],hunch:[8,25],soar:[15,35]};function Dr(t,o){let e=t.wary>Er;t.alarm=null,G(t,"look",M(e?dr:xr,o.random));let n=o.walker.sideOf(t.body);!e||n===0||(t.body.look=n,t.memo.flipIn=M(Sr,o.random))}function Pr(t,o){if(!t.body.isGrounded){let s=R(t,o,{reach:"trip"})??R(t,o,{reach:"arrive"});s&&et(t,s);return}if(t.mood==="travel"){Dr(t,o);return}if(Ir(t,o))return;let e=Ko(Rr(t,o),o.random);if(e==="trip"&&Or(t,o)||e==="oust"&&_r(t,o))return;let n=e in Xe?e:"look";G(t,n,M(Xe[n],o.random))}function Cr(t,o){if(!t.alarm||o.time<t.alarm.at||!dt(t,o))return!1;let{near:e}=t.alarm;if(t.alarm=null,!e)return Ve(t,o),!0;let n=R(t,o,{reach:"trip",near:e});return n&&et(t,n),!!n}function Nr(t,{sky:o},e){t.wary=Math.max(0,t.wary-e/nr),t.hunger=Math.min(1,t.hunger+e/fr),t.wantsShake+=e*o.fall*(1-o.snowy)/25}function qe(t,o,e){Nr(t,o,e),t.body.isGrounded&&!Ye.has(t.mood)&&!Cr(t,o)&&gr(t,o,e),vr(t,o),Lr(t,o),t.moodLeft-=e;let s=Ue[t.mood](t,o,e);t.isAway||t.body.hopping||(s||t.moodLeft<0)&&Pr(t,o)}var $e=[[1,.45],[121,.7],[152,1],[305,.7],[335,.45]];function Hr(t){return $e.findLast(([o])=>t>=o)?.[1]??$e[0][1]}function Ze(t,o,e){let{day:n,temp:s,fall:i,snowy:a,fog:r}=o,c=e?t:Math.ceil(t*Hr(n)-1e-9),l=i*a>.35;return l&&s<-6?0:l||r>.45&&a>.5?Math.min(1,c):c}function Je(t,{hour:o,sunAltitude:e,fall:n}){return o<12?e>t.wakeAltitude+3*n:e>t.bedAltitude}var Qe=4,tn=12,kr=[12,20],Gr=.25,Nt=class{constructor({mountain:o,ropes:e,count:n,seed:s,sky:i,visitor:a,keepsAll:r=!1}){this.random=jt(s),this.ground=new Mt(o.voxels),this.perches=te(this.ground,o,e),this.walker=new Ot,this.crows=Array.from({length:n},(c,l)=>ie(l,this.random)),this.keepsAll=r,this.time=0,this.sky=i,this.visitor=a,this.crows.forEach(c=>this.settle(c))}settle(o){if(!this.belongsHere(o))return;let e=o.index===0?R(o,this,{reach:"opening"}):null,n=e??R(o,this,{reach:"arrive"});n&&(Object.assign(o,{isAway:!1,perch:n}),o.body.placeAt(n),e&&(o.moodLeft=M(kr,this.random)))}belongsHere(o){return o.index<Ze(this.crows.length,this.sky,this.keepsAll)&&Je(o,this.sky)}step(o,{sky:e,hand:n,visitor:s}){this.time+=o,this.sky=e,this.visitor=s,this.walker.step(o,n);for(let i of this.crows)this.comeOrGo(i,o),i.isAway||this.live(i,o);this.pressRopes()}live(o,e){o.perch&&oe(o.perch),qe(o,this,e),!o.isAway&&o.body.isGrounded&&o.body.stepOnFeet(e,this.ground)}comeOrGo(o,e){let n=this.belongsHere(o)!==o.isAway;o.changeOfMindSec=n?0:o.changeOfMindSec+e,!(o.changeOfMindSec<o.lagSec)&&(o.isAway?this.comeUp(o):o.mood!=="leave"&&!o.body.hopping&&dt(o,this)&&G(o,"leave",1/0))}comeUp(o){let e=R(o,this,{reach:"arrive"});e&&(Pe(o,e,this),G(o,"travel",1/0))}pressRopes(){for(let{point:o}of this.perches)o&&(o.load=0);for(let{isAway:o,body:e}of this.crows)!o&&e.isGrounded&&e.rope&&(e.rope.load=Gr)}get present(){return this.crows.filter(o=>!o.isAway)}};var nt=9,zr=12,Fr=21,Wr=3.7,on={at:.9,radius:1.35},en={at:-.7,radius:.95},nn={at:-2.7,radius:.45},Ur=1,Yr=.95,xo={length:1.6,drop:.3,radius:.5},Xr=.3,Br=.4,b=(t,o,e,n,s,i)=>({ax:t,ay:o,bx:e,by:n,ar:s,br:i});function Kr({ax:t,ay:o,bx:e,by:n,ar:s,br:i},a,r){let c=e-t,l=n-o,h=d(((a-t)*c+(r-o)*l)/(c*c+l*l||1),0,1);return Math.hypot(a-t-c*h,r-o-l*h)<s+(i-s)*h}function sn(t,o,e){let{wings:n,size:s,yaw:i}=t,a=Wr*s*n.spread,r=e*(Br+.6*(1-Math.abs(i))),c=-Math.sign(i||1)*.35,l=n.isFlapping?.45*Math.cos(n.phase*2*Math.PI+1.2):.1,h=(g,D)=>({x:(Math.cos(g)*r+c)*a*D,y:-Math.sin(g)*a*D}),p=n.angle+(t.isGrounded?0:e*we(n)),m=h(p,.55),u=h(p-l,.5),x=o.x+m.x,y=o.y+m.y;return[b(o.x,o.y,x,y,1,.85),b(x,y,x+u.x,y+u.y,.8,.45)]}function br(t,o,e){return t.isGrounded?t.feet.map(n=>b(o.x,o.y,n.x-e,n.y-t.anchorY-.4,.4,.45)):t.legsDown<.4?[]:[b(o.x,o.y,o.x+t.facing*.8,o.y+1.6*t.legsDown,.45,.45)]}function Vr(t){let{size:o,pitch:e,head:n,look:s}=t,i=t.isGrounded?t.stance.x:t.x,a={x:t.x-i,y:t.y-t.anchorY},r=Math.sign(t.yaw||1)*Math.max(Xr,Math.abs(t.yaw)),c=x=>({x:a.x+Math.cos(e)*r*x*o,y:a.y-Math.sin(e)*x*o}),[l,h,p]=[c(on.at),c(en.at),c(nn.at)],m={x:a.x+n.x*o,y:a.y+n.y*o},u=[b(l.x,l.y,h.x,h.y,on.radius*o,en.radius*o),b(h.x,h.y,p.x,p.y,.7*o,nn.radius),b(l.x,l.y,m.x,m.y,Ur,Yr*o),b(m.x,m.y,m.x+s*xo.length,m.y+xo.drop,.6,xo.radius),...br(t,{x:h.x*.5+l.x*.5,y:a.y+.5},i)];if(t.wings.spread>.08){let x=c(.3);u.push(...sn(t,x,1),...sn(t,x,-1))}return u}function jr(t,o,e,n,s){let i=t.isGrounded?t.stance.x:t.x,a=Math.round(t.z),[r,c]=s(i,t.isGrounded?t.anchorY:t.y+L,a),l=Math.floor(r),h=Math.round(c);if(l<-nt||l>e+nt)return;let p=Vr(t);for(let m=-nt;m<=nt;m++){let u=!0;for(let x=-nt*1.5|0;x<nt;x++){let y=l+m,g=h+x;if(y<0||g<0||y>=e||g>=n||!p.some(os=>Kr(os,m,x+.5)))continue;let D=(g*e+y)*4,V=u?Fr:zr;u=!1,!(o[D+1]!==0&&o[D+1]<a+1)&&(o[D]=w.wood|V<<3,o[D+1]=a+1,o[D+2]=1)}}}function an(t,o,e,n,s){let i=[...t].sort((a,r)=>r.body.z-a.body.z);for(let{body:a}of i)jr(a,o,e,n,s)}var Ht=class{constructor(){this.vanish()}press({clientX:o,clientY:e}){this.last={clientX:o,clientY:e},this.spot=this.last,this.isLeaving=!1}moveTo(o){(o.clientX!==this.last?.clientX||o.clientY!==this.last?.clientY)&&this.press(o)}lift(){this.isLeaving=!0}vanish(){this.spot=null,this.isLeaving=!1}look(){let{spot:o}=this;return this.isLeaving&&this.vanish(),o}};var cn=`#version 300 es
precision highp float;
precision highp int;
`,ln=`
float k2(vec2 p) {
p = fract(p * vec2(.1031, .1030));
p += dot(p, p.yx + 33.33);
return fract((p.x + p.y) * p.x);
}
float p3(vec2 p) {
vec2 i = floor(p), f = fract(p);
f *= f * (3. - 2. * f);
float i5 = mix(k2(i), k2(i + vec2(1, 0)), f.x);
float c1 = mix(k2(i + vec2(0, 1)), k2(i + 1.), f.x);
return mix(i5, c1, f.y);
}
float r3(vec2 s) {
return mod(s.x + 2. * mod(s.x + s.y, 2.), 4.) / 4. - .375;
}
`,qr=`#version 300 es
void main() {
vec2 j1 = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
gl_Position = vec4(j1 * 2. - 1., 0, 1);
}`;function hn(t,o={}){let e=t.getContext("webgl2",{antialias:!1,alpha:!1,...o});if(!e)throw new Error("这个浏览器没有 WebGL2");return t.addEventListener("webglcontextlost",n=>n.preventDefault()),t.addEventListener("webglcontextrestored",()=>location.reload()),e.bindVertexArray(e.createVertexArray()),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e}function $r(t,o){let e=o.split(`
`);return t.replace(/ERROR: \d+:(\d+): (.*)/g,(n,s,i)=>`着色器第 ${s} 行：${i}
    ${(e[s-1]??"").trim()}`)}function rn(t,o,e){let n=t.createShader(o);if(t.shaderSource(n,e),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw new Error($r(t.getShaderInfoLog(n)??"着色器没编过",e));return n}function pn(t,o){let e=t.createProgram();if(t.attachShader(e,rn(t,t.VERTEX_SHADER,qr)),t.attachShader(e,rn(t,t.FRAGMENT_SHADER,o)),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(e));let n={};return{program:e,at:i=>n[i]??=t.getUniformLocation(e,i)}}function St(t,o,e=t.TEXTURE_2D,n=t.NEAREST){let s=t.createTexture();t.activeTexture(t.TEXTURE0+o),t.bindTexture(e,s),t.texParameteri(e,t.TEXTURE_MIN_FILTER,n),t.texParameteri(e,t.TEXTURE_MAG_FILTER,n);for(let i of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T,t.TEXTURE_WRAP_R])t.texParameteri(e,i,t.CLAMP_TO_EDGE);return s}var Zr=86400,un=t=>t%Zr;function fn(t){t.drawArrays(t.TRIANGLES,0,3)}var Jr=4,Qr=300;async function tc(t){let o=await fetch(t);if(!o.ok)throw new Error(`HTTP ${o.status}`);return createImageBitmap(await o.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})}async function mn(t){for(let o=1;o<=Jr;o++)try{return await tc(t)}catch(e){console.warn("远山的图没载下来",e),await new Promise(n=>setTimeout(n,Qr*o))}throw new Error("远山的图没载下来，过一会儿刷新试试")}function xn(t,o,e){St(t,o),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e)}var st=t=>t.split(" ").flatMap(o=>[0,2,4].map(e=>parseInt(o.slice(e,e+2),16)/255));var C=Math.PI/180,En=15,Et=35.377*C,oc=.249,yn=2.2,ec=23.999,dn=t=>st(t).map(o=>o**yn),it=[[0,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.56],[3.6,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.58],[4.6,"0b0a18 262244 5e4668 b98088 f3cda8",.36,.74,.62,.7,.9,"b9aeb0",.6],[5.3,"1c0b12 5a1f22 a8483a e39a78 fbe6cb",.55,.9,.88,1,.6,"f7f1df",.6],[6.6,"1d141a 5a3c42 a87a68 e6c39a fcf3dc",.62,.93,.95,1,.1,"f7f1df",.55],[7.5,"191d28 485c69 8ea6a6 d8cfb2 fbf4e0",.61,.93,.97,.9,0,"e0a08a",.6],[8.6,"15212c 34566a 74a2b0 b9d6d2 f8f6e6",.6,.92,.98,.8,0,"c4503a",.44],[13.5,"14222e 2f5468 6a9db2 b0d3d6 f6f5e8",.58,.92,.99,.8,0,"c4503a",.38],[16.2,"1a1c2a 47495e 93858a dbb898 f9ecd2",.6,.92,.95,.9,.1,"c4503a",.46],[17.6,"1b0f1d 56293e a7555c e59f82 fbddb6",.52,.87,.88,1,.6,"f3e3cc",.54],[18.5,"150f22 3d2a4c 7d5572 c48f98 f3d6c6",.42,.76,.72,.8,.9,"d8c4c0",.56],[19.8,"04070d 0e1b2b 1f3a4d 426678 93b3b3",.26,.54,.62,.5,1,"8c9a94",.6]].map(([t,o,e,n,s,i,a,r,c])=>({time:t,ramp:dn(o),zenith:e,horizon:n,cloud:s,shaft:i,glow:a,flag:dn(r),cover:c})),nc=["zenith","horizon","cloud","shaft","glow","cover"],Sn=[{tint:st("93ad6c 6a8f64 b2be8f 8ba566 8fa670 e2b4bd"),grass:.8,snow:.24,snowLine:2600,accent:.75,turf:.75,visible:38e3,cover:.02,air:[1,1,.985]},{tint:st("547f58 6f9663 9bb27a 6b935c 728f60 6f9663"),grass:1,snow:0,snowLine:5e3,accent:0,turf:1,visible:4e4,cover:.05,air:[.975,1,1.02]},{tint:st("b9583f d29a4e cbb576 c78f45 b97a45 a8433a"),grass:.9,snow:0,snowLine:5e3,accent:.8,turf:.92,visible:6e4,cover:-.06,air:[.985,1,1.015]},{tint:st("8b8078 727872 b8ad95 a08c70 94857a 8b8078"),grass:.34,snow:.95,snowLine:1050,accent:0,turf:.1,visible:7e4,cover:-.1,air:[.98,1,1.03]}],sc=["grass","snow","snowLine","accent","turf","visible","cover"],ic=2,wn=[125,206,303,356],kt=[[-21,3],[69,3],[125,0],[161,1],[258,1],[303,2],[319,2],[344,3],[434,3]];function ac(t){let o=2*Math.PI*(t-81)/364;return{declination:23.44*Math.sin(2*Math.PI*(t+284)/365),noonShift:(9.87*Math.sin(2*o)-7.53*Math.cos(o)-1.5*Math.sin(o))/60}}function So(t){let o=kt.findIndex((h,p)=>t>=h[0]&&t<kt[p+1][0]),[e,n]=kt[o],[s,i]=kt[o+1],a=n===i?0:(t-e)/(s-e),r=Sn[n],c=Sn[i],l={...ac(t),day:t};for(let h of sc)l[h]=E(r[h],c[h],a);return l.air=r.air.map((h,p)=>E(h,c.air[p],a)),l.tint=[...r.tint,...c.tint],l.turnShare=a,l.turnFromTop=i>=ic?1:0,l}var gn=t=>12-oc-t.noonShift;function rc(t,o){let e=gn(o),n=Math.acos(-Math.tan(Et)*Math.tan(o.declination*C))/C/En,s=e-n,i=e+n,a=[[0,0],[s-1.7,3.65],[s,5.35],[s+2.6,8.3],[e,11.7],[i-2.4,15.6],[i,18],[i+1.8,19.8],[24,24]],r=1;for(;t>a[r][0]&&r<a.length-1;)r++;let[c,l]=a[r-1],[h,p]=a[r];return l+(p-l)*(t-c)/(h-c)}function An(t,o){let e=d(rc(t,o),0,ec),n=it.findIndex((c,l)=>e>=c.time&&e<(it[l+1]?.time??24)),s=it[n],i=it[n+1]??it[0],a=(e-s.time)/((it[n+1]?.time??24)-s.time),r={};for(let c of nc)r[c]=E(s[c],i[c],a);for(let c of["ramp","flag"])r[c]=s[c].map((l,h)=>E(l,i[c][h],a)**(1/yn));return r.ramp=r.ramp.map((c,l)=>Math.min(1,c*o.air[l%3])),r.cover+=o.cover,r}function Gt(t,o){let e=o.declination*C,n=(t-gn(o))*En*C,s=Math.asin(Math.sin(Et)*Math.sin(e)+Math.cos(Et)*Math.cos(e)*Math.cos(n)),i=Math.atan2(Math.sin(n),Math.cos(n)*Math.sin(Et)-Math.tan(e)*Math.cos(Et));return{alt:s/C,az:(i/C+180+360)%360}}var cc=110,Eo=60,yo=7,lc={sink:0,scale:14,radius:10,fade:[-9,0],strength:1,rise:-2.5},hc={sink:2.5,scale:7,radius:7,fade:[1,8],strength:.6,rise:1.5},wo=-2.5,pc=[wo,3],uc=[-wo,8],fc=.75,vn=t=>(t+180)%360;function Tn(t,o,e){return{x:((e-Eo+540)%360-180)*yo,y:-((o-t.sink)*t.scale),radius:o>t.rise?t.radius:0,halo:A(...t.fade,o)*t.strength}}function Mn(t,o){let e=Gt(t,o),n=e.alt>wo,s=n?e.az:vn(e.az),i=n?e.alt:-e.alt,a=(s-cc)*C,r=Math.cos(i*C),c=Math.sin(a)*r,l=Math.cos(a)*r,h=Math.max(.06,Math.sin(i*C)),p=Math.min(3.4/Math.max(.3,Math.abs(l)),5.5/Math.hypot(c,h)),m=A(...n?pc:uc,i),u=Math.hypot(Math.sin(s*C),Math.cos(s*C));return{lightStep:[c*p,-h*p,l>0?1:-1],lightFrom:[c,-l,h],bearing:[Math.sin(s*C)/u,Math.cos(s*C)/u],lit:m*A(.03,.25,Math.abs(l))*(n?1:fc),day:A(-3,14,e.alt),night:1-A(-10,-3,e.alt),clock:t,discs:[Tn(lc,e.alt,e.az),Tn(hc,-e.alt,vn(e.az))]}}var yt=8,_n={width:1120,height:350},xc=Object.entries(w).map(([t,o])=>`${t.toUpperCase()} = ${o}`).join(", "),dc=`
precision highp usampler2DArray;
precision highp usampler2D;
uniform usampler2DArray uVoxels;  
uniform usampler2D uOverlay;      
uniform sampler2D uPanorama;      
uniform vec2 uSize, uCamera, uSway;
uniform float uTime, uFallTime, uWind, uClock;  
uniform vec3 uRamp[5];            
uniform float uZenith, uHorizon, uCloud, uShaft, uGlow, uCover;
uniform vec3 uFlag, uLightStep, uLightFrom;
uniform vec2 uBearing;            
uniform vec4 uDiscs[2];           
uniform float uLit, uDay, uNight;
uniform vec3 uTint[12];           
uniform float uGrass, uSnow, uSnowLine, uAccent, uTurf, uVisible, uTurnShare, uTurnFromTop;
uniform float uGloom, uFog, uWet, uFall, uSnowy;
uniform vec3 uLamps[${yt}];
out vec4 outColor;
`,Sc=`
const float h0 = ${.0048}, FOCUS_SLICE = ${8}.;
const int j0 = ${S}, HEIGHT = ${v}, DEPTH = ${P};
const int ${xc};
float v0(float px) {
return radians(float(${Eo}) + px / float(${yo}));
}
float g1(vec2 p) {
return p3(p) * .55 + p3(p * 2.1) * .3 + p3(p * 4.3) * .15;
}
float k3(vec3 c) {
return dot(c, vec3(.30, .59, .11));
}
vec3 ramp(float n5) {
n5 = clamp(n5, 0., 1.) * 4.;
int i = min(int(n5), 3);
return mix(uRamp[i], uRamp[i + 1], n5 - float(i));
}
vec3 u1(vec3 c, vec3 d5, float r0) {
vec3 h3 = ramp(.86);
r0 *= 1. - .55 * smoothstep(.58, .92, k3(c));
return mix(c, d5 / k3(d5) * k3(c) * mix(vec3(1), h3 / k3(h3), .75), r0);
}
vec3 k4(int i, float c5) {
return mix(uTint[i], uTint[i + 6], smoothstep(c5 - .1, c5 + .1, uTurnShare * 1.2 - .1));
}
vec2 h5(vec2 s, float z) {
return uCamera + (s - uSize * .5) * (1. + (z - FOCUS_SLICE) * h0) + uSway * (z - FOCUS_SLICE);
}
vec2 g5(vec2 q, float z) {
return uSize * .5 + (q - uCamera - uSway * (z - FOCUS_SLICE)) / (1. + (z - FOCUS_SLICE) * h0);
}
`,Ec=`
int o5(ivec2 p, int z) {
return int(texelFetch(uVoxels, ivec3(clamp(p, ivec2(0), ivec2(j0 - 1, HEIGHT - 1)), z), 0).r);
}
bool u2(ivec2 p, int z) {
return o5(p, z) == 0;
}
int p5(ivec2 p, int z) {
int n2 = o5(p, z), l3 = n2 & 7;
if (l3 != 0 && l3 != PLANT) return n2;
if (k2(vec2(float(p.x / 3), float(z))) > uGrass) return 0;
int a1 = int(round(uWind * 1.1 + sin(uTime * 2.1 + float(p.x) * .05 + float(z)) * .8));
int m5 = o5(p - ivec2(a1, 0), z);
return (m5 & 7) == PLANT ? m5 : 0;
}
int t3(vec2 s, int z) {
ivec2 i = ivec2(floor(s));
if (i.x < 0 || i.y < 0 || i.x >= int(uSize.x) || i.y >= int(uSize.y)) return 0;
uvec4 b5 = texelFetch(uOverlay, i, 0);
return int(b5.g) == z + 1 ? int(b5.r) : 0;
}
bool r2(vec2 s) {
return texelFetch(uOverlay, ivec2(floor(s)), 0).b == 1u;
}
float a5(vec2 q, int z, int g2, int y4) {
for (int i = g2; i <= 22; i += y4) {
int r4 = z + int(uLightStep.z) * i;
if (r4 < 0 || r4 >= DEPTH) break;
vec2 p = q + uLightStep.xy * float(i);
if (p.y < 0. || p.x < 0.) break;
if (o5(ivec2(floor(p)), r4) != 0) return 0.;
}
return 1.;
}
`,yc=`
float h4(vec2 p, float f3, float p4) {
float q4 = .10 + uWind * .07, x = floor(p.x - p.y * q4), g3 = 64. * p4;
float n4 = k2(vec2(x, f3 * 7. + 1.));
float y = (p.y - uFallTime * 430. * p4) / g3 + n4 * 9.;
float n2 = step(k2(vec2(x, floor(y) + f3 * 31.)), .075 * uFall * (1. - uSnowy));
return n2 * step(fract(y), .24) * (.85 - .2 * f3);
}
float t4(vec2 p, float f3, float p4) {
float e1 = 17. * p4;
vec2 r1 = vec2(uFallTime * 17. + sin(uFallTime * .7 + f3 * 2.) * 9., uFallTime * 34. * p4);
vec2 r = (p - r1) / e1, k = floor(r);
vec2 h2 = vec2(k2(k + f3 * 13.), k2(k + f3 * 13. + 5.)) * .7 + .15;
h2.x += sin(uFallTime * 1.4 + h2.y * 20.) * .1;
float n2 = step(length((fract(r) - h2) * e1), 1.25 - .35 * f3);
return n2 * step(k2(k + f3 * 17. + 9.), .62 * uFall * uSnowy) * 1.5;
}
float c2(vec2 s, float r4) {
float r0 = 0.;
for (int i = 0; i < 3; i++) {
float f3 = float(i), m1 = 2. + f3 * 9.;
if (r4 <= m1) break;
float p4 = 1. - f3 * .24;
vec2 p = s + uCamera / (1. + (m1 - FOCUS_SLICE) * h0);
if (uSnowy < 1.) r0 += h4(p, f3, p4);
if (uSnowy > 0.) r0 += t4(p, f3, p4);
}
return min(r0, 1.5);
}
`,wc=`
const int e0 = 0, b0 = 2, d0 = 3, c0 = 4;
const float a0 = 2874.;  
struct g0 {
float n5;       
vec3 d5;         
float f5;  
float p1;        
float k5;        
};
float h1(vec2 w, float q1) {
w = w / 4200. + vec2(uClock * .8 + 3.7, 1.9 - uClock * .3);
float d2 = smoothstep(30000., 90000., q1), f2 = 1. - smoothstep(12000., 34000., q1);
float b1 = abs(p3(w * 3.1 + 5.) - .5) * 2.;
float l1 = p3(w) * .62 + (1. - b1) * .26;
l1 = l1 + (1. - abs(p3(w * 8.3) - .5) * 2.) * .12 * f2 + .06 * (1. - f2);
l1 = mix(l1, .52, d2 * .75);
float a2 = mix(.74, .36, uCover);
float j4 = 430. * smoothstep(a2, a2 + .36, l1);
return 1000. + j4 + 90. * (l1 - .5) * smoothstep(a2 + .05, a2 + .2, l1);
}
void a4(inout g0 g4, float px, float y) {
float v = mix(uHorizon, uZenith, pow(clamp(-y / (uSize.y * .46), 0., 1.), .75));
for (int i = 0; i < 2; i++) {
vec4 p1 = uDiscs[i];
vec2 t0 = vec2(px, y) - p1.xy;
float r = length(t0);
if (r < p1.z) g4.p1 = 1.;
v += p1.w * (.15 * exp(-r / 80.) + .05 * exp(-abs(t0.y) / 26. - abs(t0.x) / 260.));
}
float w4 = g1(vec2(px * .0045 + uClock * .35, y * .04 + uClock * .05));
v -= .045 * smoothstep(.55, .66, w4) * (1. - smoothstep(-46., -14., y));
v += .03 * smoothstep(.36, .28, w4) * (1. - smoothstep(-46., -14., y));
float s3 = g1(vec2(px * .0032 + uClock * .5, y * .013 + uClock * .08)) - .5;
v += s3 * .20 * uGloom * (1. - smoothstep(-60., 0., y));
bool w2 = uNight > 0. && uGloom < .6 && k2(floor(vec2(px, y)) + 7.) > .9975;
if (w2) v += uNight * .45 * k2(floor(vec2(px, y)));
g4.n5 = v;
}
void x3(inout g0 g4, float px, float y) {
g4.d5 = vec3(.44, .56, .62);
g4.f5 = .6;
g4.n5 = uHorizon - .23 + .02 * sin(y * 2. + p3(vec2(px * .3, uTime)) * 3.);
}
void z3(inout g0 g4, float px, float y) {
g4.d5 = vec3(.47, .58, .63);
g4.f5 = .5;
float i4 = step(.45, p3(vec2(px * .35, y * 1.7 + uTime * .8)));
g4.n5 = mix(uHorizon - .22, uHorizon - .07, smoothstep(20., 2., y));
for (int i = 0; i < 2; i++) g4.n5 += uDiscs[i].w * .16 * exp(-pow((px - uDiscs[i].x) / 24., 2.)) * i4;
}
void y3(inout g0 g4, int y2, ivec2 e1, float px, float elevation, float q1, vec3 q3) {
float l2 = 1. - exp(-q1 / uVisible), f1 = 1. - l2;
float b2 = dot(q3, uLightFrom), u0 = v0(px);
float v = mix(uZenith * .50, uHorizon - .05, l2);
v += (b2 - .55) * .34 * (1. - l2 * .72) * uLit + q3.x * -.05 * f1;
float q0 = a0 + q1 * tan(radians(elevation)) + q1 * q1 / 1.46e7;
vec2 w = q1 * vec2(sin(u0), cos(u0));
float c4 = p3(w / 1500.), d4 = p3(w / 420. + 9.);
v += (d4 - .5) * .05 * f1;
float o2 = clamp((q0 - 700.) / 1100., 0., 1.);
float l5 = clamp(mix(o2, 1. - o2, uTurnFromTop) * .5 + c4 * .3 + (d4 - .5) * .5 + .1, 0., 1.);
vec3 i2 = k4(0, l5), d5;
if (y2 == c0) d5 = mix(k4(2, l5), i2, smoothstep(.5, .75, c4) * .6);
else {
d5 = mix(i2, k4(1, l5), smoothstep(.36, .66, c4 * .6 + d4 * .4));
d5 = mix(d5, vec3(.31, .42, .34), smoothstep(.62, .74, p3(w / 800. + 31.)) * .6);  
}
float accent = uAccent * smoothstep(1250., 1000., q0) * smoothstep(.64, .76, p3(w / 520. + 17.));
vec3 k0 = k4(5, l5);
d5 = mix(d5, k0, accent);
v += accent * (k3(k0) - .55) * .5 * f1;
float snow = smoothstep(-160., 160., q0 - uSnowLine + (d4 - .5) * 500. + q3.y * 120.);
g4.n5 = mix(v, uCloud - .13 + (b2 - .5) * .34 * uLit, snow * .85 * (1. - l2 * .45));
g4.d5 = d5;
g4.f5 = .88 * (1. - l2 * .72) * (1. - snow * .85);
if (y2 == c0 && uNight > .02) {
vec2 c = vec2(e1);
float k1 = .12 * smoothstep(.45, .7, p3(c * .06));
g4.k5 = step(.90 - k1, k2(c + 3.)) * uNight * (1. - l2 * .55);
}
}
void v3(inout g0 g4, float px, float elevation, float a3) {
float slope = tan(radians(-elevation)), u0 = v0(px), d3 = 1., c3 = 0.;
vec2 o1 = vec2(sin(u0), cos(u0));
for (int i = 0; i < 24; i++) {
float m2 = mix(1470., 1040., float(i) / 23.), s1 = a0 - m2;
float q = slope * slope - 2. * s1 / 7.3e6;
if (slope <= 0. || q < 0.) continue;
float q1 = 7.3e6 * (slope - sqrt(q)), j2 = m2 - h1(o1 * q1, q1);
if (j2 < 0.) {
float p2 = c3 > 0. ? mix(c3, q1, d3 / (d3 - j2)) : q1;
if (p2 > a3) break;
float i5 = h1(o1 * p2, p2);
float o4 = clamp((i5 - h1(o1 * p2 + uBearing * 420., p2)) / 170., -1., 1.);
float cloud = uCloud - .12 * (1. - smoothstep(1060., 1430., i5)) + o4 * .11 * uLit;
float cover = smoothstep(1035., 1190., i5) * smoothstep(0., 900., a3 - p2);
float l2 = 1. - exp(-p2 / mix(60000., 9000., uFog));
g4.n5 = mix(g4.n5, mix(cloud, uHorizon - .012, l2), cover);
g4.p1 = 0.;
g4.k5 *= 1. - cover;
g4.f5 *= 1. - cover;
break;
}
if (q1 > a3) break;
d3 = j2;
c3 = q1;
}
}
void w3(inout g0 g4, vec2 s) {
float q2 = uSize.y * .46 - (uCamera.y - 500.) * .03;
float y = s.y - q2, px = s.x + uCamera.x * .03 + uSway.x * 3., elevation = -y / 14.;
a4(g4, px, y);
ivec2 e1 = ivec2(floor(vec2(px + 84., y + 56.)));
float a3 = 1e9;
vec4 b5 = vec4(0);
ivec2 b3 = ivec2(${_n.width-1}, ${_n.height-1});
if (e1.y >= 0) b5 = texelFetch(uPanorama, ivec2(clamp(e1.x, 0, b3.x), min(e1.y, b3.y)), 0) * 255.;
int y2 = int(b5.b + .5) & 7;
if (y2 != e0) {
a3 = 700. * exp((b5.r - 1.) / 254. * log(150000. / 700.));
g4.p1 = 0.;
vec3 q3 = vec3((b5.g - 128.) / 127., (floor((b5.b + .5) / 8.) - 16.) / 15., 0.);
q3.z = sqrt(max(0., 1. - dot(q3.xy, q3.xy)));
if (y2 == b0) x3(g4, px, y);
else if (y2 == d0) z3(g4, px, y);
else y3(g4, y2, e1, px, elevation, a3, q3);
}
v3(g4, px, elevation, a3);
}
`,gc=`
struct i0 {
ivec2 e1;
vec2 q;
int z;
float r4;
int l3;
float m4;     
float j5;   
float h3;     
float j1;    
bool t2;   
};
void j3(inout i0 v4) {
ivec2 e1 = v4.e1;
int z = v4.z;
v4.h3 = a5(v4.q, z, 1, 1);
v4.j5 = u2(e1 + ivec2(0, -1), z) ? 1. : 0.;
v4.j1 = 0.;
if (z <= 2) return;
for (int i = 0; i < 4; i++) {
float s0 = float(i) * 1.5708 + .6;
v4.j1 += u2(e1 + ivec2(vec2(cos(s0), sin(s0)) * 5.), z - 2) ? 0. : .25;
}
}
float u4(i0 v4) {
float o3 = .035 + .15 * max(uDay, uNight * .75), e2 = .50 + .04 * uDay;
float w0 = mix(o3, e2, pow(v4.r4 / 29., 1.05));
if (v4.t2) return w0 * .7 + .02;
int m = v4.l3;
bool l4 = u2(v4.e1 + ivec2(0, -5), v4.z) && u2(v4.e1 + ivec2(0, -5), max(v4.z - 3, 0));
float i1 = mix(.085, .16, smoothstep(1., 14., v4.r4));
float n5 = w0 + v4.m4 * i1 * (m == ROCK ? .7 : 1.) + v4.h3 * (.15 + .07 * v4.j5) * uLit;
n5 += v4.j5 * (l4 ? 1. : 0.) * .05 - v4.j1 * .06;
if (m == ASH) n5 += .035;
if (m == PLANT) n5 -= .03;
if (m == STONE) n5 += .03;
return n5;
}
void w1(inout g0 g4, i0 v4) {
int m = v4.l3;
g4.d5 = vec3(.50, .49, .46);
if (m == ROCK) g4.d5 = mix(vec3(.43, .40, .39), vec3(.50, .41, .36), smoothstep(-.5, .5, v4.m4));
if (m == ASH) g4.d5 = vec3(.52, .42, .37);
if (m == WOOD) g4.d5 = vec3(.57, .44, .33);
if (m == PLANT) g4.d5 = k4(3, p3(v4.q * .05 + v4.r4 * .2));
if (m == STEEL) g4.d5 = vec3(.49, .43, .41);
g4.f5 = .72;
if (m == STEEL) g4.f5 = .55;
if (m <= ASH) g4.f5 = .90;
}
void n0(inout g0 g4, i0 v4) {
if (v4.l3 > ASH) return;
float n3 = 0.;
if (u2(v4.e1 + ivec2(0, -9), v4.z)) n3 = 1.;
else if (u2(v4.e1 + ivec2(3, -24), v4.z)) n3 = .75;
else if (u2(v4.e1 + ivec2(-4, -44), v4.z)) n3 = .4;
float f4 = p3(v4.q * .055 + v4.r4 * .3) * .6 + p3(v4.q * .21) * .4;
float turf = uTurf * n3 * smoothstep(.34, .66, f4 + n3 * .08);
vec3 d5 = k4(4, p3(v4.q * .035 + v4.r4 * .15 + 8.));
g4.d5 = mix(g4.d5, d5, turf);
g4.f5 = mix(g4.f5, .78, turf);
g4.n5 += turf * (.045 + .03 * (k2(floor(v4.q / 2.)) - .5)) * uDay;
}
void o0(inout g0 g4, i0 v4) {
if (v4.l3 != GLOW && v4.l3 != PLANT) {
g4.n5 -= uWet * .05 * (1. - v4.j5);
g4.n5 += uWet * v4.j5 * uHorizon * .13;
g4.f5 *= 1. - .25 * uWet * v4.j5;
}
bool d1 = uFall * (1. - uSnowy) > .1 && !v4.t2 && v4.j5 > 0.;
if (d1 && k2(vec2(v4.e1) + floor(uFallTime * 9.) * 3.1) > 1. - .05 * uFall) g4.n5 += .14;
}
float s4(i0 v4) {
if (u2(v4.e1 + ivec2(0, -1), v4.z)) return 1.;
if (u2(v4.e1 + ivec2(0, -3), v4.z)) return .96;
if (u2(v4.e1 + ivec2(0, -6), v4.z)) return .80;
if (v4.l3 > ASH) return 0.;
if (u2(v4.e1 + ivec2(2, -16), v4.z)) return .62;
if (u2(v4.e1 + ivec2(-3, -34), v4.z)) return .47;
return .30;
}
void m0(inout g0 g4, i0 v4) {
if (uSnow <= 0. || v4.t2 || v4.l3 == GLOW) return;
float hold = s4(v4);
vec2 p0 = vec2(dot(v4.q, vec2(.86, -.51)), dot(v4.q, vec2(.51, .86)));
float x4 = p3(p0 * vec2(.013, .06) + v4.r4 * .08) * .65;
x4 = x4 + p3(p0 * vec2(.05, .19) + 3.) * .35 - .5;
float r0 = hold * (v4.l3 == PLANT ? .8 : 1.) + uSnow * 1.35 - 1.28 + x4 * .75 + v4.m4 * .16;
r0 += (p3(v4.q * .42) - .5) * .16;
float snow = smoothstep(.0, .05, r0) * step(.01, hold) * smoothstep(.02, .2, uSnow);
float n1 = (1. - smoothstep(0., 16., v4.r4)) * mix(.27, .12, smoothstep(.45, .95, hold));
float q5 = uCloud - .10 - v4.j1 * .10 + v4.h3 * .07 * uLit - n1 + x4 * .10;
g4.n5 = mix(g4.n5, q5, snow);
g4.f5 *= 1. - snow * .92;
}
void l0(inout g0 g4, i0 v4) {
float m3 = g1(vec2(v4.q.x * .006 - uTime * .03, v4.q.y * .013 + uTime * .012 + v4.r4 * .05));
float r0 = smoothstep(.50, .78, m3) * smoothstep(7., 26., v4.r4) * .55;
r0 = r0 + smoothstep(12., 29., v4.r4) * .20;
r0 = r0 + uFog * (.10 + .75 * smoothstep(3., 29., v4.r4)) * (.55 + .9 * m3);
r0 = clamp(r0, 0., .88);
g4.n5 = mix(g4.n5, uCloud, r0);
g4.f5 *= 1. - r0 * .8;
}
void b4(inout g0 g4, i0 v4) {
j3(v4);
g4.n5 = u4(v4);
w1(g4, v4);
n0(g4, v4);
if (v4.l3 == PLANT) g4.n5 += .05 * uDay;
o0(g4, v4);
m0(g4, v4);
l0(g4, v4);
}
void u3(inout g0 g4, i0 v4) {
g4.n5 = .012 + .07 * pow(v4.r4 / 29., 1.4) * uDay + max(v4.m4, 0.) * .22 * uLit;
g4.d5 = vec3(.40, .42, .50);
g4.f5 = .5;
float f1 = g4.n5;
l0(g4, v4);
g4.n5 = mix(f1, g4.n5, .38 * uDay * uDay);
}
float i3(vec2 s, float r4) {
float z4 = 0., x2 = k2(s) * 4.;
for (int i = 0; i < 5; i++) {
float m1 = 2. + float(i) * 5.5 + x2;
if (m1 >= r4) break;
z4 += a5(h5(s, m1), int(m1), 2, 3);
}
return z4;
}
float z2(vec2 s, float r4, bool v2) {
float glow = 0.;
for (int i = 0; i < ${yt}; i++) {
if (uLamps[i].z < 0.) break;
vec2 e = s - g5(uLamps[i].xy, uLamps[i].z);
float dz = (r4 - uLamps[i].z) * 4.;
glow += .5 * exp(-length(e) / 16.) + (v2 ? .55 / (1. + (dot(e, e) + dz * dz) / 420.) : 0.);
}
return glow;
}
`,Ac=`
const float f0 = 44.;  
void main() {
vec2 s = floor(vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y)) + .5, q;
int p2 = 0, z = 0;
bool t2 = false;
for (; z < DEPTH; z++) {
q = h5(s, float(z));
p2 = t3(s, z);
if (p2 != 0) {
t2 = true;
break;
}
p2 = p5(ivec2(floor(q)), z);
if (p2 != 0) break;
}
bool v2 = p2 != 0;
float r4 = float(z), m4 = float(p2 >> 3) / 31. - .5;
g0 g4 = g0(0., vec3(.5), 0., 0., 0.);
i0 v4 = i0(ivec2(floor(q)), q, z, r4, p2 & 7, m4, 0., 0., 0., t2);
if (t2 && r2(s)) u3(g4, v4);
else if (v2) b4(g4, v4);
else w3(g4, s);
if (v2) g4.n5 += i3(s, r4) * .012 * uShaft * uLit;
if (uFall > .01) {
float t1 = c2(s, v2 ? r4 : 99.);
g4.n5 = mix(g4.n5, mix(uHorizon, uCloud, uSnowy) + .03, t1 * mix(.30, .62, uSnowy));
g4.f5 *= 1. - min(t1, 1.) * .5;
}
g4.n5 = floor(g4.n5 * f0 + .5 + r3(s) * .7) / f0;
vec3 c = u1(ramp(g4.n5), g4.d5, g4.f5 * (1. - uNight * .45));
c = mix(c, pow(c, vec3(.76)), uNight);
if (g4.p1 > .5) c = mix(ramp(1.), vec3(1., .97, .88), .6);
if (g4.k5 > 0.) c = mix(c, vec3(1., .72, .38), min(g4.k5, .9));
bool s2 = (p2 & 7) == GLOW;
if (s2) c = m4 > .3 ? mix(ramp(.72), vec3(1., .74, .36), uGlow) : uFlag * (.72 + .5 * (m4 + .35));
if (uGlow > 0.) c += vec3(1., .56, .22) * z2(s, r4, v2) * uGlow * (s2 ? .12 : .62);
outColor = vec4(c, 1);
}
`,Ln=cn+dc+ln+Sc+Ec+yc+wc+gc+Ac;var In=0,go=1,On=2,vc=3600;function Tc(t,o,e,n){return{uZenith:t.zenith,uHorizon:t.horizon,uCloud:t.cloud,uShaft:t.shaft,uGlow:t.glow,uCover:t.cover,uLit:o.lit,uDay:o.day,uNight:o.night,uClock:o.clock,uGrass:e.grass,uSnow:e.snow,uSnowLine:e.snowLine,uAccent:e.accent,uTurf:e.turf,uVisible:e.visible,uTurnShare:e.turnShare,uTurnFromTop:e.turnFromTop,uGloom:n.gloom,uFog:n.fog,uWet:n.wet,uFall:n.fall,uSnowy:n.snowy}}function Mc(t){let o=new Float32Array(yt*3).fill(-1);return t.slice(0,yt).forEach((e,n)=>o.set([e.x,e.y,e.z],n*3)),o}var zt=class{constructor(o,{voxels:e,lamps:n},s){this.canvas=o,this.gl=hn(o);let{program:i,at:a}=pn(this.gl,Ln);this.at=a,this.gl.useProgram(i),this.loadTextures(e,s),this.gl.uniform3fv(a("uLamps"),Mc(n))}loadTextures(o,e){let{gl:n,at:s}=this;St(n,In,n.TEXTURE_2D_ARRAY),n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.R8UI,S,v,P,0,n.RED_INTEGER,n.UNSIGNED_BYTE,o),St(n,go),xn(n,On,e),n.uniform1i(s("uVoxels"),In),n.uniform1i(s("uOverlay"),go),n.uniform1i(s("uPanorama"),On)}size(o,e){this.width=o,this.height=e,this.canvas.width=o,this.canvas.height=e,this.overlay=new Uint8Array(o*e*4),this.gl.viewport(0,0,o,e)}toScreen(o){return(e,n,s)=>{let i=s-8,a=pt(s);return[this.width/2+(e-o.x-o.swayX*i)/a,this.height/2+(n-o.y-o.swayY*i)/a]}}draw({camera:o,tone:e,sky:n,season:s,weather:i,time:a,wind:r}){let{gl:c,at:l}=this;c.activeTexture(c.TEXTURE0+go),c.texImage2D(c.TEXTURE_2D,0,c.RGBA8UI,this.width,this.height,0,c.RGBA_INTEGER,c.UNSIGNED_BYTE,this.overlay),c.uniform2f(l("uSize"),this.width,this.height),c.uniform2f(l("uCamera"),o.x,o.y),c.uniform2f(l("uSway"),o.swayX,o.swayY),c.uniform1f(l("uTime"),un(a)),c.uniform1f(l("uFallTime"),a%vc),c.uniform1f(l("uWind"),r),c.uniform3fv(l("uRamp"),e.ramp),c.uniform3fv(l("uFlag"),e.flag),c.uniform3fv(l("uTint"),s.tint),c.uniform3fv(l("uLightStep"),n.lightStep),c.uniform3fv(l("uLightFrom"),n.lightFrom),c.uniform2fv(l("uBearing"),n.bearing),c.uniform4fv(l("uDiscs"),n.discs.flatMap(({x:h,y:p,radius:m,halo:u})=>[h,p,m,u]));for(let[h,p]of Object.entries(Tc(e,n,s,i)))c.uniform1f(l(h),p);fn(c)}};var Rn=[{gloom:0,fall:0,wind:1,fog:0,warm:0},{gloom:.85,fall:0,wind:1.15,fog:.3,warm:0},{gloom:1,fall:1,wind:1.9,fog:.62,warm:4},{gloom:.85,fall:.85,wind:1.3,fog:.5,warm:-4}],_c=2,Lc=1500,Ic=.05,Oc=1450,Rc=9e3,Dn=.05,Pn=2870,Dc=.006,Pc=(t,o)=>-.5+12.3*Math.cos((t-218)/365*2*Math.PI)+1.8*Math.cos((o-14)/12*Math.PI),Ft=class{constructor(o,e,n,s=Pn){this.pick(o),this.warmer=(Pn-s)*Dc,Object.assign(this,Rn[o],{snowy:0,wet:0,fresh:0});for(let i=0;i<Lc;i++)this.step(Ic,e,n)}pick(o){this.want=o}turn(){this.pick(this.want<_c?this.want+1:0)}near(o,e,n,s){this[o]+=(e-this[o])*(1-Math.exp(-s/n))}step(o,e,n){let s=Rn[this.want];this.near("gloom",s.gloom,2.6,o),this.near("wind",s.wind,2.2,o),this.near("fog",s.fog,4,o),this.near("warm",s.warm,2,o),this.near("fall",s.fall*A(.5,.8,this.gloom),s.fall?2.2:1.4,o),this.temp=Pc(e,n)+this.warmer+this.warm,this.snowy=1-A(-.5,1.5,this.temp),this.soak(o)}soak(o){let e=this.fall*(1-this.snowy),n=this.fall*this.snowy,s=1-this.gloom,i=this.fresh>.1&&this.temp>0;e>Dn?this.near("wet",1,5/e,o):this.near("wet",i?.6:0,30-14*s,o),n>Dn?this.near("fresh",.92,16/n,o):this.near("fresh",0,this.temp<-3?400:45-20*s-15*e,o)}};function Cc(t,o){for(let e=0;e<t.length;e+=3){let n=t[e]*.3+t[e+1]*.59+t[e+2]*.11;[.965,1,1.045].forEach((s,i)=>{t[e+i]=E(t[e+i],n*s,o*.62)})}}function Cn(t,o,e,n){let{gloom:s,fall:i,snowy:a,fresh:r,fog:c}=n,{zenith:l,horizon:h}=t,p=1-.1*s-.05*i*(1-a);Cc(t.ramp,s),t.zenith=E(l,l*.45+h*.5,s)*p,t.horizon=h*E(1,.93,s)*p,t.cloud*=p,t.shaft*=1-s,t.glow=Math.max(t.glow,.55*s*E(.7,1,i)),t.cover+=.16*s,o.lit*=1-.93*s;for(let u of o.discs)u.halo*=1-.9*s,s>.55&&(u.radius=0);e.snow=Math.max(e.snow,r);let m=Math.min(e.snowLine,Oc);e.snowLine=E(e.snowLine,m,A(.05,.7,r)),e.visible=E(e.visible,Rc,c)}var Ao=24,Nn=440,Nc=3e3;function F(t,o,e=-1/0,n=1/0,s=globalThis.location?.search){let i=new URLSearchParams(s).get(t),a=Number.parseFloat(i);return Number.isFinite(a)?d(a,e,n):o}var Wt=(t,o=location.search)=>new URLSearchParams(o).has(t),Hn=t=>(t%Ao+Ao)%Ao,Ut=t=>t.getHours()+t.getMinutes()/60+t.getSeconds()/3600;function Hc(t,o,e,n=Nn){let s=Math.max(1,Math.round(o*e/n));return{width:Math.ceil(t*e/s),height:Math.ceil(o*e/s),cssPerPixel:s/e}}function kn(t,o,e=()=>Nn){let n=()=>{let s=Hc(innerWidth,innerHeight,devicePixelRatio||1,e(innerWidth,innerHeight));t.style.width=`${s.width*s.cssPerPixel}px`,t.style.height=`${s.height*s.cssPerPixel}px`,o(s)};addEventListener("resize",n),n()}var To=t=>t.metaKey||t.ctrlKey||t.altKey;function Gn(t,o){t.addEventListener("pointermove",e=>t.classList.toggle("answers",!!o(e)))}function zn(){kc(),Gc(),addEventListener("keydown",t=>{t.code==="KeyF"&&!t.repeat&&!To(t)&&zc()})}function kc(){let t,o=e=>{e?.type==="pointermove"&&e.movementX===0&&e.movementY===0||(clearTimeout(t),t=setTimeout(()=>document.body.classList.add("still"),Nc),document.body.classList.remove("still"))};for(let e of["pointermove","pointerdown","keydown","wheel"])addEventListener(e,o,{passive:!0});o()}var vo=()=>document.visibilityState==="visible"&&!document.documentElement.matches(".in-house:not(.entered)");function Gc(){let t=!1,o=null,e=async()=>{t=!0;try{o=await navigator.wakeLock.request("screen"),o.addEventListener("release",()=>{o=null})}catch{o=null}t=!1,o&&!vo()&&o.release()},n=()=>{vo()&&!o&&!t?e():!vo()&&o&&o.release()};document.addEventListener("visibilitychange",n),new MutationObserver(n).observe(document.documentElement,{attributeFilter:["class"]}),n()}function zc(){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>{})}var Fc="https://api.open-meteo.com/v1/forecast?latitude=35.36&longitude=138.73&elevation=1000&current=weather_code,cloud_cover",Wc=6e3,Fn=1200*1e3,Wn="fuji-weather",[Uc,Yc,Xc,Bc]=[0,1,2,3],wt=(t,o,e)=>t>=o&&t<=e;function Kc({weather_code:t,cloud_cover:o}){let e=wt(t,71,77)||wt(t,85,86),n=wt(t,51,67)||wt(t,80,82)||t>=95,s=t===3||wt(t,45,48);return{choice:e?Bc:n?Xc:s?Yc:Uc,cover:o/100}}function bc(){try{let{at:t,weather:o}=JSON.parse(sessionStorage.getItem(Wn));return Date.now()-t<Fn?o:null}catch{return null}}function Vc(t){try{sessionStorage.setItem(Wn,JSON.stringify({at:Date.now(),weather:t}))}catch{}}async function jc(){let t=bc();if(t)return t;try{let o=await fetch(Fc,{signal:AbortSignal.timeout(Wc),credentials:"omit",referrerPolicy:"no-referrer"});if(!o.ok)return null;let e=Kc((await o.json()).current);return Number.isFinite(e.cover)?(Vc(e),e):null}catch{return null}}async function Mo(t,o=()=>{}){if(["t","d","s","w"].some(i=>Wt(i)))return;let e=t.want,n=await jc();if(t.want!==e)return;n&&(t.pick(n.choice),o(n.cover));let s=t.want;setTimeout(()=>t.want===s&&Mo(t,o),Fn)}var qc=({x0:t,x1:o,y0:e,y1:n},s,i)=>s>=t&&s<=o&&i>=e&&i<=n;function Un({voxels:t,hutAreas:o},e){for(let n=0;n<P;n++){let s=Math.floor(e.x+e.slantX*(n-8)),i=Math.floor(e.y+e.slantY*(n-8));if(!(s<0||s>=S||i<0||i>=v||!t[(n*v+i)*S+s]))return o.some(a=>qc(a,s,i))?"hut":"slope"}return"sky"}var q=24,_o=365,$c=864e5,Yn=2027,Zc=1/15,Jc=2,Qc={from:20,until:4};var Xn=.01,Bn="real",Kn="fast",tl="held",ol=({from:t,until:o},e)=>e>=t||e<o;function Io(t){let o=Date.UTC(Yn,0,1);return Math.round((Date.UTC(Yn,t.getMonth(),t.getDate())-o)/$c)+1}var el=t=>((t-1)%_o+_o)%_o+1,nl=(t,o)=>(o-t+q)%q,Lo=class{constructor({hour:o,fixedDay:e,pace:n,realDay:s}){this.hour=o,this.pace=n,this.fixedDay=e,this.day=e??s,this.realTime=null,this.nights=0}step(o,e,n){let s=n*q+e,i=(this.realTime??s)-s;this.realTime=s,this.day=this.fixedDay??n,this.pace===Kn&&this.hurry(o),this.pace===Bn&&(i>Xn&&i<q&&(this.hour=e),this.catchUp(e,o))}hurry(o){this.advance(o*Zc*(ol(Qc,this.hour)?Jc:1))}catchUp(o,e){let n=nl(this.hour,o);n>q-Xn||this.advance(Math.min(n,e*(1+n*1.6)))}advance(o){this.hour+=o,!(this.hour<q)&&(this.hour-=q,this.nights++)}};function bn(t=null){let o=new Date,e=F("t",null),n=F("d",0),s=e===null?Bn:Kn;return new Lo({hour:Hn(e??Ut(o)),fixedDay:n?el(n):t,pace:Wt("hold")?tl:s,realDay:Io(o)})}function Vn(t,o){let e=1e3/t-4,n=performance.now(),s=i=>{if(requestAnimationFrame(s),i-n<e)return;let a=(i-n)/1e3;n=i,o(a)};requestAnimationFrame(s)}var sl=.7,Yt=class{constructor(){this.isFlipped=!1,this.wantsLit=!1,this.share=0}press(o){this.isFlipped=!this.isFlipped,this.isFlipped&&(this.wantsLit=!o)}step(o,e){this.wantsLit===e&&(this.isFlipped=!1),this.share=d(this.share+(this.isFlipped?o:-o)/sl,0,1)}};function jn(){let t=new Set,o=(...e)=>Number(e.some(n=>t.has(n)));return addEventListener("keydown",e=>{To(e)||t.add(e.code)}),addEventListener("keyup",e=>{t.delete(e.code),e.key==="Meta"&&t.clear()}),addEventListener("blur",()=>t.clear()),()=>o("ArrowRight","KeyD")-o("ArrowLeft","KeyA")}var qn={wide:420,tall:262},il=210,al=.05,Bt=1/60,Xt=16,rl=.004,cl=6,ll=.3,hl=60,Kt=t=>document.querySelector(t),W=Kt("canvas"),T={x:0,y:v*.6,swayX:0,swayY:0,speed:0},bt={x:0,y:0},$n=jn(),Vt=1,U=null,$=new Ht,H=null,Oo=({clientX:t,clientY:o},e)=>bo(t/Vt-e.width/2,o/Vt-e.height/2,T);function pl(t,o){let{x:e,y:n}=Oo(t,o);U={x:e,y:n,vx:U?d(e-U.x,-Xt,Xt):0,vy:U?d(n-U.y,-Xt,Xt):0}}function ul({view:t,mountain:o,answers:e}){let n=s=>Un(o,Oo(s,t));W.onpointerdown=s=>{!s.isPrimary||s.button!==0||($.press(s),H={startX:s.clientX,startY:s.clientY,cameraX:T.x,isTap:!0},W.setPointerCapture(s.pointerId))},W.onpointerup=s=>{s.isPrimary&&(H?.isTap&&e[n(s)]?.(),H=null,s.pointerType==="touch"&&$.lift())},W.onpointercancel=s=>{s.isPrimary&&(H=null,$.vanish())},W.onpointerleave=s=>{s.pointerType!=="touch"&&$.vanish()},W.onpointermove=s=>{s.isPrimary&&(bt.x=(s.clientX/innerWidth-.5)*1.5,bt.y=(s.clientY/innerHeight-.5)*.7,H&&Math.hypot(s.clientX-H.startX,s.clientY-H.startY)>cl&&(H.isTap=!1),H&&!H.isTap&&(T.x=H.cameraX-(s.clientX-H.startX)/Vt,T.speed=0),$.moveTo(s),pl(s,t))},Gn(W,s=>!H&&n(s)in e)}function fl(t){let{lamp:o,weather:e}=t;t.answers={hut:()=>o.press(t.isLampHour),sky:()=>e.turn()},Kt("#lamps").onclick=t.answers.hut,Kt("#sky").onclick=t.answers.sky}function Zn(t,o){let e=o.width*.56+18;return e*2>S?S/2:d(t,e,S-e)}function Jn(t){let o=t.height*.56+8,e=(O(T.x-60)+O(T.x+60))/2-t.height*.09;return d(e,o,v-o)}function ml(t,o){let e=n=>1-Math.exp(-t*n);T.speed=E(T.speed,$n()*il,e(7)),T.x=Zn(T.x+T.speed*t,o),T.y=E(T.y,Jn(o),e(5)),T.swayX=E(T.swayX,bt.x,e(3)),T.swayY=E(T.swayY,bt.y,e(3))}function xl(t){t.step(Bt,H?null:U),U&&(U.vx*=.7,U.vy*=.7)}function Qn(t,o,e){let{fall:n,snowy:s,fog:i,temp:a}=o,r=Gt(t.hour,So(t.day)).alt;return{day:t.day,hour:t.hour,sunAltitude:r,wind:e,fall:n,snowy:s,fog:i,temp:a}}var ts=t=>({x:T.x,y:T.y,halfWidth:t.width/2,halfHeight:t.height/2});function dl({clock:t,weather:o,ropes:e,crows:n,view:s}){let i=0;return a=>{let r=Qn(t,o,e.wind);for($n()!==0&&$.vanish(),i+=a;i>Bt;){xl(e);let c=$.look();n.step(Bt,{sky:r,hand:c&&Oo(c,s),visitor:ts(s)}),i-=Bt}}}function Sl(t,o,e){let{lamp:n}=t;return t.isLampHour=o>ll,n.step(e,t.isLampHour),E(o,n.wantsLit?1:0,n.share)}function El(t,o){let{clock:e,weather:n,ropes:s,crows:i,view:a}=t,r=So(e.day),c=An(e.hour,r),l=Mn(e.hour,r);l.clock=e.nights*24+e.hour+s.t*rl,Cn(c,l,r,n),c.glow=Sl(t,c.glow,o),s.draw(a.overlay,a.width,a.height,a.toScreen(T)),an(i.present,a.overlay,a.width,a.height,a.toScreen(T)),a.draw({camera:T,tone:c,sky:l,season:r,weather:n,time:s.t,wind:s.wind})}function yl(t){let{clock:o,weather:e,ropes:n,view:s}=t,i=dl(t);t.advance=a=>{let r=new Date;o.step(a,Ut(r),Io(r)),e.step(a,o.day,o.hour),n.gust=e.wind,i(a),ml(a,s),El(t,a)},Vn(hl,a=>t.advance(Math.min(al,a)))}function wl(t,{clock:o,weather:e,ropes:n,view:s}){let i=F("crows",null,0,tn);return new Nt({mountain:t,ropes:n.ropes,count:Math.round(i??Qe),keepsAll:i!==null,seed:F("seed",Date.now()%1e6),sky:Qn(o,e,n.wind),visitor:ts(s)})}async function gl(){let t=await mn("view.png"),o=bn(wn[F("s",-1)]??null),e=new Ft(d(F("w",0)|0,0,3),o.day,o.hour),n=zo(),s=new zt(W,n,t),i={clock:o,weather:e,view:s,mountain:n,ropes:new Tt(n),camera:T,lamp:new Yt};kn(W,a=>{Vt=a.cssPerPixel,s.size(a.width,a.height)}),T.x=Zn(F("x",s.width<s.height?qn.tall:qn.wide),s),T.y=Jn(s),i.crows=wl(n,i),fl(i),ul(i),zn(),Kt("#msg").remove(),globalThis.scene=i,yl(i),Mo(e)}await gl();
