/* Shroud and hood of the Duvo HZK25-1000mm, called by box.js. Sizes in mm, measured in Fig. 1 of the operation manual (PDF p. 91).
   s = distance in front of the mounting face, h = height above the lens axis, u = distance to the right seen from behind. */
window.FUJI_HZK=({k,H,bar,shroud,sh,pt,lampm,tag,blk,blk2,hole,at,V,rail})=>{
const {T,S,PI,G,put,plate,F,fit,rb}=H,L=V.L,skinm=k.mat('#1a1b1d',{roughness:.55,metalness:.2}),rampm=k.mat('#0e0f10',{roughness:.85,metalness:0}),hoodm=k.mat('#141516',{roughness:.6,metalness:.15}),mix=(a,b,t)=>a+(b-a)*t;
/* ---- outline: flat curve on top, rounded corners, bulging sides with a step at h = -45.7 ---- */
const side=h=>{const c=-4,f=h>c?128.7+5.3*(1-((h-c)/106.7)**2):129.4+4.6*(1-((h-c)/100.7)**2);return f-(h<-44.7?2.8*Math.min(1,(-44.7-h)/2):0)};
const bz=(a,b,c,x)=>[0,1].map(d=>(1-x)*(1-x)*a[d]+2*x*(1-x)*b[d]+x*x*c[d]),N=12;
const HS=[...new Set([102.7,98.5,96,92.5,89.8,86,80.2,74,67,62.8,58.3,54,48.6,48.5,36,24,12,0,-12,-24,-36,-44.7,-45.7,-46.7,-58,-70,-80.2,-84,-88.5,-93,-96.8,-101,-104.7])];
/* half outline from the top middle to the bottom middle, then mirrored */
const half=[];for(let i=0;i<N;i++){const u=105*i/N;half.push([u,130.5-4.4*(u/105)**2])}
for(let i=0;i<N;i++)half.push(bz([105,126.1],[126.6,123.6],[side(102.7),102.7],i/N));for(const h of HS)half.push([side(h),h]);
for(let i=1;i<=N;i++)half.push(bz([side(-104.7),-104.7],[124.6,-122.6],[100,-125],i/N));for(let i=1;i<=8;i++){const u=100*(1-i/8);half.push([u,-130.5+5.5*(u/100)**2])}
const nor=half.map((p,i)=>{const a=half[Math.max(0,i-1)],b=half[Math.min(half.length-1,i+1)],x=-(b[1]-a[1]),y=b[0]-a[0],l=Math.hypot(x,y)||1;return [x/l,y/l]});nor[0]=[0,1];nor[half.length-1]=[0,-1];
/* part of the outline as a sheet. off(u,h) = how far it lies inside the outline, iv(u,h) = list of [s0,s1] */
const sheet=(p,m,i0,i1,off,iv,g2=[1,-1])=>{const v=[],n=[];for(const g of g2)for(let i=i0;i<i1;i++){const P=(j,e)=>{const [u,h]=half[j],[x,y]=nor[j],d=off(u,h-e);return [u-x*d,h-y*d]},a=P(i,1e-6),b=P(i+1,-1e-6),A=iv(half[i][0],half[i][1]-1e-6,i),B=iv(half[i+1][0],half[i+1][1]+1e-6,i);
  for(let q=0;q<Math.min(A.length,B.length);q++){const c=[[a,A[q][0],i],[a,A[q][1],i],[b,B[q][0],i+1],[b,B[q][1],i+1]];for(const j of g>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]){const [r,s,w]=c[j];v.push(-g*r[0]*S,r[1]*S,s*S);n.push(-g*nor[w][0],nor[w][1],0)}}}
 const o=new T.BufferGeometry;o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setAttribute('normal',new T.Float32BufferAttribute(n,3));const q=k.mesh(o,m);q.material=q.material.clone();q.material.side=T.DoubleSide;p.add(q);return q};
/* surface between two lines of [u,h,s], on both sides */
const rib=(p,a,b,m)=>{const v=[];for(const g of [1,-1])for(let i=0;i<a.length-1;i++){const w=([u,h,s])=>[-g*u*S,h*S,s*S],q=[a[i],a[i+1],b[i],b[i+1]].map(w);v.push(...q[0],...q[1],...q[2],...q[1],...q[3],...q[2])}const o=new T.BufferGeometry;o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.computeVertexNormals();const q=k.mesh(o,m);q.material=q.material.clone();q.material.side=T.DoubleSide;p.add(q);return q};
const ix=h=>half.findIndex(p=>Math.abs(p[1]-h)<1e-9),lift=(i,d)=>{const [u,h]=half[i],[x,y]=nor[i];return [u-x*d,h-y*d]},end=half.length-1;
/* edges of the grip opening */
const sL=h=>at([[62.8,547.2],[64.5,552],[67.6,554.3],[89.3,565.7],[92.6,566.3],[95.9,564.8],[98.5,560.2]],h),sR=h=>at([[62.8,127.4],[65,123],[68.7,121.4],[91.7,121.4],[96,123.5],[98.5,127.8]],h),grip=h=>h>62.8&&h<98.5;
/* ---- body between hood and rear: three grooves low on the sides, open at the bottom for the modules ---- */
const flute=h=>{for(const [a,b,d] of [[-80.2,-96.8,1.5],[-101,-109.8,1.3],[-112.8,-119.8,1.1]])if(h<a&&h>b)return d*Math.sin(PI*(a-h)/(a-b));return 0};
const pocket=h=>h>58.3&&h<105.6;
sheet(sh,skinm,0,end,(u,h)=>h>104?2.2:.9+flute(h),(u,h,i)=>{const lo=pocket(h)?121:76;if(i>=end-8&&u<=100)return [[76,rail[0]+4],[rail[1]-4,595]];return grip(h)?[[lo,sR(h)],[sL(h),595]]:[[lo,595]]});
/* ---- upper cover with the grip ---- */
const E=[[48.5,593.7],[50.6,597.4],[80.2,613.7],[89.8,618.7],[107.8,627.8],[117.6,630.6],[122,629.6],[125.6,624.6],[127.6,614],[130.5,605]],edge=h=>at(E,h),kn=h=>Math.abs(h-82)<23.7?94.9+Math.sqrt(23.7**2-(h-82)**2):76,i48=ix(48.5);
const UP=-.5;
const iu=half.findIndex(p=>p[0]>=70);half[iu][1];
sheet(sh,skinm,iu,i48,()=>UP,(u,h)=>grip(h)?[[kn(h),sR(h)],[sL(h),edge(h)]]:[[kn(h),edge(h)]]);
/* before and behind the channel on top the cover runs on */
sheet(sh,skinm,0,iu,()=>UP,()=>[[76,98],[573,605]]);
rib(sh,half.slice(iu,i48+1).map((p,i)=>[...lift(iu+i,UP),edge(p[1])]),half.slice(iu,i48+1).map((p,i)=>[...lift(iu+i,2.4),edge(p[1])]),skinm);
{const a=lift(iu,UP),b=lift(iu,2.4);rib(sh,[[...a,98],[...a,560],[a[0]-4,a[1]+.1,573]],[[b[0]-1.6,b[1],98],[b[0]-1.6,b[1],560],[b[0]-5.6,b[1]+.1,573]],skinm);for(const s of [98,573])rib(sh,half.slice(0,iu+1).map((p,i)=>[...lift(i,UP),s]),half.slice(0,iu+1).map((p,i)=>[...lift(i,2.4),s+(s>99?-4:4)]),skinm)
 const c=lift(i48,UP),d=lift(i48,1);rib(sh,[[...c,76],[...c,593.7]],[[...d,76],[...d,593.7]],skinm);
 const q=[...Array(25)].map((_,i)=>{const w=-PI/2+i*PI/24,h=82+23.7*Math.sin(w);return [side(h)-UP,h,94.9+23.7*Math.cos(w)]});q.unshift([side(58.3)-UP,58.3,76]);q.push([side(105.6)-UP-1,105.6,76]);rib(sh,q,q.map(([u,h,s])=>[u-9,h,s]),blk2)}
/* grip: [height, depth, rear end, front end] */
{const P=[[62.8,0,127.4,547.2],[66.5,2.6,129.4,546.3],[86,20,129.4,556.7],[86.4,27,131,556],[92.5,27,131,556],[92.5,6,130,559],[96,2.3,126,564],[98.5,0,127.8,560.2]],pp=(q,j)=>[side(q[0])-UP-q[1],q[0],q[j]],a=P.map(q=>pp(q,2)),b=P.map(q=>pp(q,3));
 for(let i=0;i<P.length-1;i++)rib(sh,[a[i],b[i]],[a[i+1],b[i+1]],i>1&&i<5?hole:i==1?rampm:blk);
 for(const [f,l] of [[sR,a],[sL,b]]){const o=[],c=[],n=28,q=[0,.1,.62,.66,.8,.88,.94,1];for(let i=0;i<=n;i++){const t=i/n,h=62.8+35.7*t;o.push([side(h)-UP,h,f(h)]);let j=0;while(j<q.length-2&&t>q[j+1])j++;const w=(t-q[j])/(q[j+1]-q[j]);c.push([0,1,2].map(d=>mix(l[j][d],l[j+1][d],w)))}rib(sh,o,c,blk)}
 for(const g of [1,-1]){const b=G(sh,-g*(side(94.5)-3.4),94.4,143);b.add(rb(4,3.4,400,1.2,blk,.6));if(g>0)pt('handle',b,{zoom:14,n:[-1,.15,0],at:[-.1,-.2,0]});if(g<0)pt('handle',b,{zoom:14,n:[1,.15,0],at:[.1,-.2,0]})}}
pt('shroud',sh,{zoom:16,n:[1,.15,.1],at:[134*S,20*S,330*S]});
/* print */
{const f=F(shroud,(side(-60.7)+side(-66.3))/2-.75,-63.5,138,[0,0,-1],[side(-60.7)-side(-66.3),5.6,0]);const o=fit(f,0,'25-1000',-46,46,0,15.6,{color:'#22c3a0'});pt('model',f,{zoom:9,n:[0,0,1]})}
/* ---- hood ---- */
const hood=G(shroud),FR=[[-130.5,661.1],[-106.3,662.2],[-94,662],[-86.7,660],[-79,656.7],[-68,655.9],[-45.4,657],[0,658.7],[50.2,659.8],[60,661.5],[72,665.9],[80.6,668.7],[130.5,670.2]],fr=h=>at(FR,h);
/* the opening has as many points as the outline */
const inn=[];{const io=h=>h>-10?124.2-3.4*((h+10)/98)**2:124.2-4.4*((h+10)/90)**2;for(let i=0;i<N;i++)inn.push([106*i/N,100]);for(let i=0;i<N;i++)inn.push(bz([106,100],[119.5,100],[io(86),86],i/N));for(let i=0;i<HS.length;i++)inn.push([io(mix(86,-98,i/(HS.length-1))),mix(86,-98,i/(HS.length-1))]);for(let i=1;i<=N;i++)inn.push(bz([io(-98),-98],[119,-117],[104,-117],i/N));for(let i=1;i<=8;i++)inn.push([104*(1-i/8),-117])}
const bk=L-52,row=(a,d,f)=>a.map((p,i)=>{const n=nor[i],q=[p[0]-n[0]*d,p[1]-n[1]*d];return [...q,f(p[1])]});
const cut=n=>half.map((p,i)=>[p[0]-nor[i][0]*n,p[1]-nor[i][1]*n]);
const R=[row(half,3,()=>594.2),row(half,.6,()=>594.2),row(half,0,()=>595),row(half,0,h=>fr(h)-1.6),row(half,.6,h=>fr(h)-.4),row(half,1.8,fr),half.map((p,i)=>{const q=inn[i];return [q[0]-(q[0]-p[0])*.18,q[1]-(q[1]-p[1])*.18,fr(p[1])]}),half.map((p,i)=>[...inn[i],fr(p[1])-1.6]),half.map((p,i)=>[inn[i][0]*.995,inn[i][1]*.995,bk])];
for(let i=0;i<R.length-1;i++)rib(hood,R[i],R[i+1],i>6?blk2:hoodm);
pt('hood',hood,{zoom:16,n:[.6,.2,1],at:[132*S,-20*S,(L-30)*S]});
{const all=[...inn,...inn.slice(1,-1).reverse().map(([u,h])=>[-u,h])],g=new T.Shape(all.map(([u,h])=>new T.Vector2(-u*S*.996,h*S*.996)));const O=[];for(let i=0;i<=120;i++){const a=i/120*2*PI;O.push([Math.max(-122,Math.min(122,123.5*Math.cos(a))),Math.max(-116,Math.min(99,123.5*Math.sin(a)))])}g.holes.push(new T.Path(O.map(([x,y])=>new T.Vector2(x*S,y*S))));put(hood,k.mesh(new T.ShapeGeometry(g,40),blk2),0,0,bk)}
/* tally lamps */
const lamps=[],cap=(l,r)=>{const q=[];for(const [c,a] of [[l/2-r,-PI/2],[r-l/2,PI/2]])for(let j=0;j<=12;j++)q.push([c+r*Math.cos(a+j/12*PI),r*Math.sin(a+j/12*PI)]);return q};
const t0=G(hood);for(const u of [-112,112]){const m=tag(lampm());put(t0,plate(cap(14,4),1,m,.3),u,85,bk+.2);lamps.push(m)}pt('tallyf',t0,{zoom:9,n:[.2,.15,1],at:[112*S,85*S,bk*S]});
for(const g of [1,-1]){const f=F(hood,g*(side(80)+side(90))/2,85,616.5,[0,0,-g],[g*(side(90)-side(80)),10,0]),m=tag(lampm());put(f,plate(cap(27.8,4.8),1.2,blk2,.2),0,0,.1);put(f,plate(cap(25.8,3.8),1.2,m,.4),0,0,.5);lamps.push(m);pt('tally',f,{zoom:8,n:[0,.1,1]})}
bar.userData.lamps=lamps;
};
