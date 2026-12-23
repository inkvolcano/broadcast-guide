/* Body of the RTS CB-1000 charging bay as a distance function in mm, turned into a mesh when the page loads.
   x to the right seen from the front, y up from the bottom plate, z towards the front (0 = rearmost, 150 = front).
   Outline and openings follow the drawings on p. 31-32 of the manual (front tilted 14.5 degrees, back and bottom square-on) and the maker's photos. */
const CB=(()=>{
const A=44*Math.PI/180,CA=Math.cos(A),SA=Math.sin(A);
const tab=(t,y)=>{if(y<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(y<=t[i][0]){const a=t[i-1],b=t[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return t[t.length-1][1]};
const smax=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k*.25},sstep=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const SEAM=[[0,107],[6,96],[12,88],[22,79],[35,70],[52,60.5],[70,53],[86,47.5],[102,43.6],[116,41],[130,39.8],[154,39.5]],seam=z=>tab(SEAM,z);
const HV=[[0,4.6],[36,4.7],[86,7.1],[105,9.5],[118,12],[126,14]],HU=[[62,12.9],[87,13.2],[106,17.2],[118,21],[126,24]];
const half=z=>192-5.5*z/150;
const foot=(x,z,hw)=>{const r=z>75?25:11,qx=x-(hw-r),qz=Math.abs(z-78.5)-(71.5-r);return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-r};
const rbox=(px,py,hx,hy,r)=>{const a=Math.abs(px)-hx+r,b=Math.abs(py)-hy+r;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r};
/* bays: middle x, start along the slope */
const BAYS=[{c:-132,v:85},{c:-66,v:18.5},{c:0,v:85},{c:66,v:18.5},{c:132,v:85}],D=47;
const vw=(y,z)=>[(y-40)*CA*.0+((y-40)*SA+(146-z)*CA),-((y-40)*CA+(z-146)*SA)];
function f(X,y,z){const x=Math.abs(X),[v,w]=vw(y,z),hw=half(z);
 const kf=4+11*sstep(142,112,z);
 let d=smax(smax(foot(x,z,hw-1-.045*Math.max(0,y-40)),-w,kf),y-125.2,11);
 d=Math.min(d,Math.max(foot(x,z,hw),y-seam(z)));
 d=Math.min(d,Math.max(rbox(x-173.5,y-36,8.5,35,2),z-10,-z));
 d=Math.max(d,-y);
 const ks=3+7*sstep(84,118,y);
 /* rear bays and front bays, by symmetry */
 const q=x>66?x-132:x,q2=x-66;
 for(const [u,v0,k,n] of [[q,85,6,10.9],[q2,18.5,1.6,13]]){
  const p=smax(rbox(u,v-v0-28.5,47,28.5,13.5),w-D,5);d=smax(d,-p,k);
  const t=Math.max(rbox(u,v-(v0+8-(8+n)/2),15.5,(8+n)/2,1.5),w-26);d=smax(d,-t,1.2)}
 /* openings at the back of the rear bays for the headset cable */
 {const yy=y-.3*z,e=yy<75?Math.hypot(q,yy-75)-13:Math.abs(q)-tab(HU,y);d=smax(d,-e,ks)}
 /* narrow valleys behind the front bays, with a round opening at the bottom */
 {const y0=15+.4*z,e=Math.max(Math.abs(q2)-tab(HV,y)-Math.max(0,5.5-Math.max(0,w)*.2),y0-y);d=smax(d,-e,ks);d=smax(d,-Math.max(Math.hypot(q2,(y-y0)*.93)-11.8,z-100),1.5)}
 /* recess low at the back, and the channel for the power cord */
 d=smax(d,-Math.max(x-83.5,y-36,z-24),1.5);
 {const o=X-172,i=(107.6+y*.66)-X;d=smax(d,-Math.max(o,i,y-29.5,z-92),1)}
 return d}
/* surface nets on a grid of h mm; far blocks are skipped */
function mesh(h=1.8){const nx=Math.ceil(392/h),ny=Math.ceil(130/h),nz=Math.ceil(156/h),x0=-nx*h/2,y0=-2.1,z0=-2.7,F=new Float32Array((nx+1)*(ny+1)*(nz+1)).fill(99),I=(i,j,k)=>(k*(ny+1)+j)*(nx+1)+i,B=8,R=B*h*.9;
 for(let c=0;c<=nz;c+=B)for(let b=0;b<=ny;b+=B)for(let a=0;a<=nx;a+=B){const m=f(x0+(a+B/2)*h,y0+(b+B/2)*h,z0+(c+B/2)*h);if(Math.abs(m)>R+3){if(m<0)for(let k=c;k<Math.min(c+B,nz+1);k++)for(let j=b;j<Math.min(b+B,ny+1);j++)for(let i=a;i<Math.min(a+B,nx+1);i++)F[I(i,j,k)]=-99;continue}
  for(let k=c;k<Math.min(c+B,nz+1);k++)for(let j=b;j<Math.min(b+B,ny+1);j++)for(let i=a;i<Math.min(a+B,nx+1);i++)F[I(i,j,k)]=f(x0+i*h,y0+j*h,z0+k*h)}
 const V=new Int32Array(F.length).fill(-1),P=[],N=[],T=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],co=[0,1,2,3,4,5,6,7].map(n=>[n&1,n>>1&1,n>>2]),g=(x,y,z)=>{const e=.35,a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,c)||1;return [a/l,b/l,c/l]};
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let n=0;const s=co.map(([a,b,c],q)=>{const t=F[I(i+a,j+b,k+c)];if(t<0)n|=1<<q;return t});if(!n||n==255)continue;let c=0,p=[0,0,0];for(const [a,b] of E){const A=s[a],B2=s[b];if(A<0==B2<0)continue;const t=A/(A-B2);for(let q=0;q<3;q++)p[q]+=co[a][q]+(co[b][q]-co[a][q])*t;c++}
  let q=[x0+(i+p[0]/c)*h,y0+(j+p[1]/c)*h,z0+(k+p[2]/c)*h],m=g(...q);const e=Math.max(-h*.6,Math.min(h*.6,f(...q)));q=q.map((t,r)=>t-m[r]*e);m=g(...q);V[I(i,j,k)]=P.length/3;P.push(...q);N.push(...m)}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?T.push(a,c,b,a,d,c):T.push(a,b,c,a,c,d)};
 for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const o=F[I(i,j,k)]<0;if(o!=F[I(i+1,j,k)]<0)quad(V[I(i,j-1,k-1)],V[I(i,j,k-1)],V[I(i,j,k)],V[I(i,j-1,k)],!o);if(o!=F[I(i,j+1,k)]<0)quad(V[I(i-1,j,k-1)],V[I(i-1,j,k)],V[I(i,j,k)],V[I(i,j,k-1)],!o);if(o!=F[I(i,j,k+1)]<0)quad(V[I(i-1,j-1,k)],V[I(i,j-1,k)],V[I(i,j,k)],V[I(i-1,j,k)],!o)}
 return {P,N,T}}
const normal=(x,y,z)=>{const e=.3,a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,c)||1;return [a/l,b/l,c/l]};
return {f,mesh,normal,seam,half,vw,BAYS,D,A}})();
if(typeof module!='undefined')module.exports=CB;
