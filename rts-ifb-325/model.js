/* 3D model of the RTS IFB-325 listening beltpack. S = 0.05 units per mm; x right, y up, z toward you when you look at the volume knob.
   88.9 mm wide (manual p. 4). End faces measured from figure 1 (p. 5), the case, its grooves and prints from the maker's photo and photos of two used units. Needs HDParts. */
function IFBModel(k){
const T=k.T,S=.05,P=HDParts(k,S),{cy,bx,rb,rg,put,pl}=P;
const mt=(c,o)=>new T.MeshPhysicalMaterial({color:P.C(c),reflectivity:.3,metalness:0,roughness:.6,...o});
const CASE=mt('#646362',{roughness:.6}),COV=mt('#606365',{roughness:.8}),KNOB=mt('#1b1d20',{roughness:.7}),MARK=mt('#212327',{roughness:.6}),BLK=mt('#0b0c0e',{roughness:.5}),CLIP=mt('#101113',{roughness:.45}),HOLE=new T.MeshBasicMaterial({color:'#040404'}),NICK=k.mat('#8d8b84',{metalness:.9,roughness:.3}),SCR=k.mat('#9a9a97',{metalness:.85,roughness:.32}),PRT='#3b3d42';
const C=k.group(),W=44.45,H=15.7,R=9.3,Z1=35,ZF=39.4,ZB=-38.6;
/* outline of the end faces: round corners, hollow bottom */
const arc=(x,y,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
const outline=()=>[...arc(W-R,H-R,R,0,90),...arc(-W+R,H-R,R,90,180),...arc(-W+R,-H+R,R,180,277),[-18.7,-H+2.6],[18.7,-H+2.6],...arc(W-R,-H+R,R,263,360)];
const dens=o=>o.flatMap((p,i)=>{const q=o[(i+1)%o.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.7));return Array.from({length:n},(_,j)=>[p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n])});
const O=outline(),shr=(o,d)=>o.map(([x,y])=>[x*(1-d/W),y*(1-d/H)]);
/* case: extruded profile with ten lengthwise grooves */
{const c=shr(O,.5),w=W-.5,h=H-.5,g=.42,dp=.6,out=[];
 const top=[34.7,28.2,10,-10,-28.2,-34.7].flatMap(x=>[[x+g,h],[x+g,h-dp],[x-g,h-dp],[x-g,h]]),L=[7,-7].flatMap(y=>[[-w,y+g],[-w+dp,y+g],[-w+dp,y-g],[-w,y-g]]),Rr=[-7,7].flatMap(y=>[[w,y-g],[w-dp,y-g],[w-dp,y+g],[w,y+g]]);
 /* the flat of the side runs a little further than on the end covers so that the grooves sit in it */
 const r=7.6,a=(x,y,s,e)=>arc(x,y,r,s,e,12),yb=-h+2.6,bg=(x)=>[[x-g,yb],[x-g,yb+dp],[x+g,yb+dp],[x+g,yb]];
 out.push(...Rr,...a(w-r,h-r,0,90),...top,...a(-w+r,h-r,90,180),...L,...a(-w+r,-h+r,180,277),...bg(-18.2),...bg(18.2),...a(w-r,-h+r,263,360));
 const m=pl(out,2*Z1,CASE);const q=new T.Group;put(q,m,0,0,-Z1);const GR=new T.MeshBasicMaterial({color:'#2b2c2e'}),L2=2*Z1-.02;for(const x of [34.7,28.2,10,-10,-28.2,-34.7])put(q,bx(.8,.1,L2,GR),x,h-.45,0);for(const x of [-18.2,18.2])put(q,bx(.8,.1,L2,GR),x,yb+.45,0);for(const s of [-1,1])for(const y of [-7,7])put(q,bx(.1,.8,L2,GR),s*(w-.45),y,0);C.add(k.part('case',q,{zoom:12}))}
/* side print and screws, the same on both sides; RTS is nearest the knob */
for(const s of [-1,1]){const g=k.group(C,s*(W-.47)*S,0,0);g.rotation.y=s*Math.PI/2;const f=-s; /* local x: f*z */
 const X=z=>f*z,tx=(t,h,z,y,w,o={})=>{const m=P.text(t,h,{color:PRT,w:600,...o}),b=new T.Box3().setFromObject(m);m.scale.x=w*S/(b.max.x-b.min.x);put(g,m,X(z),y,.05)};
 tx('IFB-325',2.5,-15,1.3,11.9,{w:700});tx('CAT. NO. 90007488000',1.25,-15,-1.9,19);
 const d=s<0?1:-1;tx('RTS',2.9,10-d*6.4,1.4,9.4,{w:'italic 700',color:'#6d6f73'});tx('BY',1.2,10-d*.1,2.4,1.9);tx('TELEX',2.9,10+d*4.9,-.9,13,{w:'italic 700'});
 const q=new T.Group;for(const z of [-30.3,30.3]){const c=new T.Group;put(c,cy(2.75,.03,HOLE));put(c,cy(2.5,.35,SCR,{top:2.2}));for(const a of [.5,.5+Math.PI/2]){const b=bx(2.7,.62,.05,HOLE);b.rotation.z=a;put(c,b,0,0,.35)}put(q,c,X(z),0,0)}
 g.add(k.part('screws',q,{zoom:7,n:[s,0,0],at:[0,0,0]}))}
/* knob end cover: shelf over the whole outline, thick plate with a round bite for the knob */
const K=[-33.5,4.9];
{const g=new T.Group;put(g,pl(O,1.4,COV,.2),0,0,Z1);const d=dens(O),out=p=>Math.hypot(p[0]-K[0],p[1]-K[1])>11.95,n=d.length;let i0=d.findIndex((p,i)=>out(p)&&!out(d[(i-1+n)%n]));const run=[];for(let i=i0;out(d[i%n])&&run.length<n;i++)run.push(d[i%n]);
 const A=p=>Math.atan2(p[1]-K[1],p[0]-K[0])*180/Math.PI,a=A(run[run.length-1]);let b=A(run[0]);while(b<a)b+=360;let e=a+360,b0=b;
 /* follow the outline all the way round, then the bite from its end (top) back to its start (left side), through the lower right */
 let s0=a;while(s0<b0-360)s0+=360;const to=b0-360;run.push(...arc(K[0],K[1],11.5,s0,to,40).slice(1,-1));
 put(g,pl(run,ZF-Z1-1.2,COV,1),0,0,Z1+1.2);C.add(k.part('case',g,{zoom:12}))}
{const g=new T.Group;put(g,cy(10.7,.1,HOLE));put(g,cy(10.2,6.6,KNOB,{top:10.2}),0,0,.4);put(g,cy(10.2,.7,KNOB,{top:9.5}),0,0,7);const m=rb(9.6,2.3,1.1,1.1,MARK,.3);m.rotation.z=.52;put(g,m,Math.cos(.52)*4.6,Math.sin(.52)*4.6,7.5);put(C,g,K[0],K[1],Z1+1.4);k.part('vol',g,{turn:1,zoom:7})}
{const g=new T.Group;put(g,bx(5.4,2.4,.05,HOLE));put(g,rb(5,2,.35,.15,mt('#1f3a26',{roughness:.35})));const s=k.screen(4.9*S,1.9*S,60,(c,a,b,st)=>{c.clearRect(0,0,a,b);const on=!st||!st.leds||st.leds.on;if(!on)return;c.fillStyle='#27d63c';c.fillRect(0,0,a,b)});s.material.transparent=true;put(g,s,0,0,.38);put(C,g,1.6,5.3,ZF);k.part('led',g,{zoom:6})}
/* connector end: x to the right when you look at the connectors */
const B=k.group(C,0,0,-Z1*S);B.rotation.y=Math.PI;const D=-ZB-Z1,FZ=D-1.1;
{const g=new T.Group;put(g,pl(O,FZ,COV,.2));const o=P.holed(P.shape(O),[dens(shr(O,1.9)).reverse()],1.4,COV,.35);put(g,o,0,0,FZ-.3);B.add(k.part('case',g,{zoom:12}))}
const bp=(id,g,x,y,q={})=>put(B,id?k.part(id,g,{zoom:6,...q}):g,x,y,FZ);
{const g=new T.Group,h=cy(6.7,2,NICK,{seg:6});put(g,cy(7.2,.5,NICK));h.rotation.z=Math.PI/6;put(g,h,0,0,.5);put(g,rg(5.3,4.1,3.8,NICK),0,0,.4);put(g,rg(4.15,3.25,3.9,BLK),0,0,.4);put(g,cy(3.3,.1,HOLE),0,0,2.6);bp('head',g,-27.2,3.3)}
{const g=new T.Group;put(g,cy(5.6,1,BLK,{top:5.1}));bp('plug',g,0,3.9)}
{const g=new T.Group;put(g,cy(9.8,.05,HOLE));put(g,rg(9.7,8.6,.25,COV));put(g,cy(8.3,.9,BLK,{top:8.1}));for(const [x,y] of [[-3.9,-.1],[.1,3.6],[-.2,-3.9]]){put(g,rg(2,1.45,.12,mt('#1b1d20')),x,y,.9);put(g,cy(1.45,.05,HOLE),x,y,.9)}
 put(g,bx(3,4.2,.05,HOLE),10,0,.02);put(g,rb(2,2.4,1.2,.2,NICK,.15),9.6,0,0);put(g,rb(1.5,5.6,3.4,.5,NICK,.3),11.2,0,0);bp('line',g,25.5,1.7)}
{const tx=(t,h,x,y,w)=>{const m=P.text(t,h,{color:PRT,w:600}),b=new T.Box3().setFromObject(m);m.scale.x=w*S/(b.max.x-b.min.x);put(B,m,x,y,FZ+.05)};tx('HEADSET',1.7,-27,-6.6,11.4);tx('LINES',1.7,10.2,-5.6,7.6)}
/* belt clip: folded at the knob end, open toward the connectors; two screws hold the short leaf */
{const g=new T.Group,y0=-H+2.6+.05,t=.9,prof=[[4,y0],[29,y0],...arc(29,y0-2.4,2.4,90,-90,12),[24,y0-4.7],[-10,y0-3.7],[-16,y0-3.4],[-20,y0-4.6]];
 const lf=[],rt=[];prof.forEach((p,i)=>{const a=prof[Math.max(0,i-1)],b=prof[Math.min(prof.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*t/2,(b[0]-a[0])/l*t/2];lf.push([p[0]+n[0],p[1]+n[1]-t/2]);rt.unshift([p[0]-n[0],p[1]-n[1]-t/2])});
 const m=pl([...lf,...rt].reverse(),37.5,CLIP,.15);m.rotation.y=-Math.PI/2;put(g,m,18.75,0,0);for(const x of [-12,12]){const c=cy(2.6,.8,SCR,{top:2.2});c.rotation.x=Math.PI/2;put(g,c,x,y0-t,19)}C.add(k.part('clip',g,{zoom:12}))}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
