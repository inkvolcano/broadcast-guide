/* K3-type grip of the Fujinon XA20sx8.5, XT17sx4.5, XT20sx4.7 and (with o.la) the LA16x8 lenses. Sizes in mm, measured in the outline drawing of the XT17sx4.5BRM-K3 (manual PDF p. 29) and the LA16x8BRM-XB1A (PDF p. 41).
   s = distance in front of the mount face of the XT17sx4.5BRM (rear end of the grip at 24.5), u = distance from the lens axis, h = height. Needs lens3d.js. */
window.FUJI_K3=(k,H,root,o)=>{
const {T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,frame,plate,txt,line,dot,F,loft,at,tube,scr,fine,hr10,rr,turn,layOn}=H,pt=o.pt,la=o.la;
const pl=k.mat('#1d1e20',{roughness:.88,metalness:0}),pl2=k.mat('#151618',{roughness:.7,metalness:.05}),btn=k.mat('#26282a',{roughness:.6}),hole=k.mat('#030303',{roughness:1}),lth=k.mat('#1b1a19',{roughness:.95}),W=k.mat(ink,{roughness:.5}),mv={};
const grip=G(root);
/* ---- body: cross sections along the lens axis ---- */
const Q=[[36.6,-31],[36.6,-12],[37.5,-4],[40,4],[46,15],[53,27],[57,34],[60,36.7],[63,37.1],[67,36.4],[72,34.8],[77,32.4],[81,29],[85,24.3],[88,18],[90.3,9],[91.3,0],[91,-8],[89.5,-17],[86.5,-26],[82,-34],[76,-40.5],[69,-45],[61.5,-48],[52,-50.2],[45,-50.7],[42,-50.7],[42,-35]],
 UM=[[24.5,70],[28,75],[33,78.5],[45,83],[60,88],[70,91],[80,92],[95,91],[110,88.5],[125,84.5],[140,80.5],[150,78],[153.5,76.5],[155,74]],
 HT=[[24.5,4],[26,13],[29,23],[33,29.5],[40,34],[52,37],[75,37.1],[95,36],[105,31.5],[115,26],[128,18.5],[140,11.5],[149,5],[153,0],[155,-4]],
 HB=[[24.5,-27],[27,-33],[33,-41],[45,-46.5],[60,-49.5],[75,-50.7],[90,-50.5],[110,-49],[130,-46],[148,-42],[153,-39],[155,-36]],
 WL=[[-50.7,42],[-41,53],[0,60],[29,61.5],[37,61.5]];
const sec=s=>{const U=at(UM,s),t=at(HT,s),b=at(HB,s),w=Math.max(0,Math.min(1,(s-112)/38)),sh=.2*Math.max(0,(50-s)/25.5);return Q.map(([u,h],i)=>{const H1=b+(h+50.7)/87.8*(t-b);let v=u>62?62+(u-62)*(U-62)/29.3:u;if(i<8||i>24)v+=w*Math.max(0,at(WL,h)-v)*(i>24?.9:1);return [-v,H1,s+sh*Math.max(0,u-42)-(s>138?(s-138)/17*Math.max(0,60-v)*.75:0)]})};
const ss=[24.5,25.2,26.5,29,33,38,45,52,60,70,80,90,96,102,108,115,122,130,138,145,150,152.6,154.3,155];
const rs=ss.map(sec),body=loft(rs,pl,{crease:38});grip.add(body);
/* seam between the outer shell and the inner side */
tube(grip,rs.slice(2,-1).map(r=>[r[7][0],r[7][1]+.05,r[7][2]]),.28,hole);
const R=new T.Raycaster,hit=(ob,p,d)=>{root.updateWorldMatrix(true,true);const a=root.localToWorld(new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),v=new T.Vector3(...d).transformDirection(root.matrixWorld);R.set(a,v);R.far=200*S;const q=R.intersectObject(ob,true)[0];if(!q)return null;const w=root.worldToLocal(q.point.clone());return [w.x/S,w.y/S,w.z/S]},
 top=(u,s,ob=body)=>(hit(ob,[-u,80,s],[0,-1,0])||[0,36,0])[1],rear=(u,h)=>(hit(body,[-u,h,0],[0,0,1])||[0,0,30])[2],front=(u,h)=>(hit(body,[-u,h,190],[0,0,-1])||[0,0,155])[2];
pt('drive',grip,{zoom:11,n:[-1,.35,.2],at:[-90*S,2*S,85*S]});
/* ---- iris controls on the slope at the front ---- */
{const a=-31*deg,nz=[0,Math.cos(31*deg),Math.sin(31*deg)],s0=129,u0=71.4,p=F(root,-u0,top(u0,s0)+.3,s0,[-1,0,-.02],[0,-nz[2],nz[1]]);p.rotateY(.13);
 put(p,plate([[-5.8,-24],[4.8,-24],[6.8,-20],[6.6,18],[3.6,25],[-3.4,26],[-6,23]],2.6,pl2,.6),0,0,-1.9);
 const e=G(p,0,0,.95);{const t=txt('IRIS',1.7);put(e,t,-.4,19.6,.04);const m=txt('M',2);put(e,m,0,-4.5,.04);line(e,[[-1.2,-7.4],[1.4,-7.4]],.35,.05);const q=txt('PUSH',1.7);put(e,q,0,-19.8,.04);const r=txt('AUTO',1.7);put(e,r,0,-22.2,.04)}
 {const g=G(e,0,7.4,0);g.add(frame(9.4,19,.5,.7,1.2,pl2));put(g,box(8.2,17.6,.05,hole),0,0,.02);const kn=G(g,0,2,0);put(kn,rb(7.4,13.4,2.4,1,btn,.4),0,0,1.2);for(const y of [-.4,1,2.4])put(kn,box(7,.5,.5,pl2),0,y,2.4);mv.am=kn;pt('am',g,{zoom:3.6})}
 {const g=G(e,0,-13,0);g.add(frame(8.4,8,.5,.6,1.3,pl2));put(g,rb(7,6.6,1.8,1,btn,.4),0,0,.7);pt('irisb',g,{zoom:3.6})}}
/* ---- zoom seesaw ---- */
{const g=G(root,-70,30,80),L=[[56,62,73.5,35.4],[57.4,61.6,75,38.6],[60.5,61.6,76.5,44],[63.5,62,77,45.9],[67.5,62.5,77.5,45.8],[71.5,63,77.5,44.6],[76,63.8,77.3,40.9],[80,64.5,77,38.8],[85,65,77.2,37.6],[91,65.2,78,37.8],[96,65,79.3,38.8],[100,65,79.6,38.7],[103.4,65.2,78.8,37],[105.2,65.6,77.6,34],[106,66.2,76.6,31]],
 q=L.map(([s,a,b,h])=>{const d=(b-a)*.2,y=h-30;return [[a,y-12],[a,y-1.4],[a+1.2,y],[b-1.4,y-d],[b,y-d-1.6],[b,y-13]].map(([u,v])=>[70-u,v,s-80])});const ro=loft(q,btn,{crease:42});g.add(ro);
 for(const c of [100,65])for(let i=0;i<4;i++){const s=c+(i-1.5)*1.25,[,a,b,h]=[s,at(L.map(x=>[x[0],x[1]]),s),at(L.map(x=>[x[0],x[2]]),s),at(L.map(x=>[x[0],x[3]]),s)],w=b-a-2.6,m=box(w,.42,.55,hole);m.rotation.z=.2;put(g,m,70-(a+b)/2,h-30-(b-a)*.1+.02,s-80)}
 for(const [c,s,u] of [['T',91,71.5],['W',72.8,70.5]]){const T0=1,f=F(root,-u,top(u,s,g)+.1,s,[0,s==91?.02:.55,1],[1,.2,0]),t=txt(c,4.4);put(f,t,0,0,.06);root.updateWorldMatrix(true,true);layOn(g,t);g.attach(t);root.remove(f)}
 pt('rocker',g,{zoom:4.6,n:[-.35,.9,-.25],at:[0,10*S,0]});mv.rocker=k.parts.rocker[0].obj}
/* ---- RET ---- */
{const n=[-.33,.94,0],f=F(root,-68.5,34.6,47,[-1,-.33,0],[0,.02,1]);const pad=loft([[-5,0],[3.2,0],[4.2,1.2]].map(([z,d])=>[[-8.5+d,-8.5+d],[6.5-d,-10+d],[8-d,-7],[8-d,4],[6-d,8.6-d],[-6+d,8.8-d],[-8.6+d,6]].map(([x,y])=>[x,y,z])),pl2,{crease:40});f.add(pad);
 const b=G(f,1.4,-1.6,4);b.add(frame(9.4,11,.6,.6,1.6,pl2));put(b,rb(8.2,9.8,2.4,1.4,btn,.5),0,0,1);const t=txt('RET',2.2);put(b,t,0,0,3.1);pt('ret',b,{zoom:3.6,n:[-.35,.9,-.4]})}
/* ---- rear ---- */
{const uv=60.7,z=rear(uv,-1),g=F(root,-uv,-1,z+1.4,[-1,0,0],[0,1,0]);const e=k.shape?plate(Array.from({length:40},(_,i)=>{const t=i/40*2*PI;return [8.1*Math.cos(t)+(Math.cos(t)>0?2.6*Math.cos(t):0),8.4*Math.sin(t)]}),2.6,pl2,.7):null;g.add(e);put(g,ring(8.1,6.6,1.2,pl2),0,0,2.4);const b=G(g,0,0,2.4);b.add(cyl(6.4,1.1,btn,{seg:40}));const t=txt('VTR',2.4);put(b,t,0,0,1.14);pt('vtr',b,{zoom:3.6});
 for(const [u,h] of [[45.8,-1.7],[49.2,-1.6],[49.5,-4.7],[46.3,-5.7],[50.6,-7.4],[47.6,-9.2],[52.3,-9.8],[54.5,-11.5],[49.8,-12.2],[52.7,-14.5]]){const d=F(root,-u,h,rear(u,h)-.02,[-1,0,0],[0,1,0]);d.add(cyl(.75,.06,hole,{seg:16}))}
 scr(F(root,-58.2,19,rear(58.2,19)+.6,[-1,0,0],[0,1,0]),0,0,0,2.4);
 {const d=F(root,-68.5,6,0,[-1,0,0],[0,1,0]);root.remove(d)}}
/* ---- switches behind the rubber cap at the front ---- */
{const a=15*deg,u0=66,h0=-15.6,z=Math.max(front(u0,h0),154.6),f=F(root,-u0,h0,z,[Math.cos(a),Math.sin(a),0],[-Math.sin(a),Math.cos(a),0]),q=[[-8.4,-5.4],[-6.2,-8.1],[5.4,-8.1],[8.1,-5.4],[8.1,5.2],[5.2,8.1],[-3.8,8.1],[-7,5.4]];
 f.add(plate(q,.5,pl2,.2));put(f,plate(q.map(([x,y])=>[x*.94,y*.94]),.12,hole,.03),0,0,.45);
 const sw=G(f,-4.6,.9,.6);sw.add(box(5.4,13.6,.5,k.mat('#15171a')));mv.dip=[];for(let i=0;i<4;i++){const y=4.4-i*2.85;put(sw,box(2.1,1,.1,hole),.7,y,.28);const w=box(1,.86,.7,k.mat('#f3f3f0'));put(sw,w,1.2,y,.5);mv.dip.push(w);const t=txt(''+(i+1),1.2);t.rotation.z=-PI/2;put(sw,t,-1.4,y,.28)}{const t=txt('ON',.9);t.rotation.z=-PI/2*0;put(sw,t,-1.2,6.2,.28);line(sw,[[.4,6.2],[1.8,6.2]],.16,.28);line(sw,[[.9,6.6],[.4,6.2],[.9,5.8]],.16,.28)}
 pt('sw',sw,{zoom:2.8,n:[0,0,1]});
 const tr=G(f,4,4.9,.6);{put(tr,cyl(1.7,.7,W),0,0,0);const c=G(tr,0,0,.7);c.add(box(2.4,.4,.12,hole));put(c,box(.4,2.4,.12,hole));mv.ig=c;for(let i=0;i<11;i++){const t=(150+i*24)*deg;const l=box(1.1,.24,.06,W);l.rotation.z=t;put(tr,l,2.8*Math.cos(t),2.8*Math.sin(t),0)}}pt('ig',tr,{zoom:2.8,n:[0,0,1]});
 put(f,cyl(1.7,.1,hole),.3,-3.3,.55);{const c=F(root,0,0,0,[1,0,0],[0,1,0]);root.remove(c)}const sc=G(f,4.9,-4.3,.5);sc.add(ring(2.6,2,.5,pl2));scr(sc,0,0,.1,1.9);
 const cp=G(f,0,0,.5);cp.add(plate(q.map(([x,y])=>[x*.99,y*.99]),2.2,pl2,.7));put(cp,rb(6.6,.7,.5,.3,pl),0,7.2,2.2);pt('capk',cp,{zoom:4,n:[0,0,1]});k.extra('cap',cp,true)}
/* ---- saddle between grip and lens ---- */
const LR=o.lr||(s=>s<54?28.6:s<64.4||s>86&&s<94.2?33.6:36.6),feet=o.feet||[59,90],hf=o.hf||[35.6,35.8],sk=o.skirt||[[94.5,8.5],[98,12],[104,20],[110,28],[118,36.5],[126,42],[135,46.5],[143,49.5],[150,52]],re=o.rear||[[40.5,50],[42.5,45],[46,38],[50,27],[52,20],[54.6,11]];
{const cx=o.cx||0;/* walls: from the lens outwards, below the top sheet */
 const wall=(s,a0,a1,r,ht,hb)=>{const p=[];for(let i=0;i<=14;i++){const t=(a0+(a1-a0)*i/14)*deg;p.push([cx-r*Math.cos(t),r*Math.sin(t),s])}const lo=p.at(-1),hi=p[0];return [...p,[-(o.bu||20),Math.min(lo[1]-.6,hb[0]),s],[-(o.bu||20)-17,hb[1],s],[-43,hb[2],s],[-60,-20,s],[-61,20,s],[-59,ht,s],[-Math.max(48,-hi[0]+2),ht-.5,s]]};
 const HBs=s=>{const b=at(HB,s);return [Math.max(-39.5,b+9),Math.max(-48.4,b+1.4),b+.4]};
 const [f0,f1]=feet,run=(l)=>root.add(loft(l,pl,{crease:35}));
 run([[f0-3.8,60,-66],[f0,60,-66],[f0+5,60,-66]].map(([s,a,b])=>wall(s,a,b,LR(f0)+.1,34.4,HBs(s))));
 run([[f0+5.2,la?48:38,-62],[f1-4.2,la?48:38,-62]].map(([s,a,b])=>wall(s,a,b,LR(75)+.9,34.4,HBs(s))));
 run([[f1-4,60,-66],[f1,60,-66],[f1+3.8,60,-66]].map(([s,a,b])=>wall(s,a,b,LR(f1)+.1,34.4,HBs(s))));
 /* rear end of the saddle, with the cable outlet */
 run([[27,-38,-60,-27,-30,-14],[31,-36,-62,-33,-37,-12],[36,-28,-64,-36.4,-41,-4],[40,-6,-65,-37.6,-43.6,12],[45,24,-66,-39,-45.6,28],[50,40,-66,-39.3,-47,32],[f0-3.9,48,-66,-39.5,-48,33.8]].filter(x=>x[0]<f0-5||x[0]==f0-3.9).map(([s,a,b,h1,h2,ht])=>{const r=Math.max(LR(s),o.rr||0)+.7,p=[];for(let i=0;i<=10;i++){const t=(a+(b-a)*i/10)*deg;p.push([cx-r*Math.cos(t),r*Math.sin(t),s])}return [...p,[p.at(-1)[0]-3,h1,s],[-37,h2,s],[-42.5,h2+.5,s],[-48,ht-4,s],[-46,ht,s],[Math.min(p[0][0]-1,-22),Math.min(ht,p[0][1]+4),s]]}));
 /* skirt in front, along the focus ring */
 run([[f1+3.9,o.k0||37.6,28,-41],[104,o.k1||38.2,27,-41],[112,o.k2||39,25,-42],[120,o.k3||41,20,-41],[130,o.k4||41.6,15,-40],[140,o.k5||43.2,9,-38],[148,o.k6||44,4,-36],[154,57,-5,-27]].map(([s,u,t,b])=>[[-u,t-5,s],[-u-1,t,s],[-u-4,t+2.4,s],[-62,Math.max(t+3,at(HT,s)-3),s],[-64,0,s],[-57,b+6,s],[-47-(s>130?9:0),b-3,s],[-u-1.5,b+2,s],[-u,b+7,s]]));
 /* top sheet */
 const zu=o.zu||30.8,lo=[...re,[f0-3.6,9.2],[f0-2,8.3],[f0+2.4,8.3],[f0+4,9.6],[f0+6.6,20],[f0+8.6,zu-1.4],[f0+10.4,zu],[f1-9.6,zu],[f1-7.8,zu-1.4],[f1-5.8,20],[f1-3.6,9.6],[f1-2,8.3],[f1+2.6,8.3],...sk],up=[[lo[0][0],56],[46,58.4],[60,59.6],[100,61.5],[130,61.5],[lo.at(-1)[0],61]];
 const HTs=s=>{let t=0;for(let i=-4;i<=4;i++)t+=at(HT,s+i*1.6);return t/9},smin=(a,b,w)=>{const x=Math.max(0,w-Math.abs(a-b))/w;return Math.min(a,b)-x*x*w*.25};
 const hh=(s,u)=>{const w=Math.max(0,Math.min(1,(u-10)/50)),a=hf[0]+(hf[1]-hf[0])*w;return smin(a,HTs(s)+(s>70?Math.max(0,(62-u)*.2):0),3)-(s<44?(44-s)*(44-s)*.12:0)};
 {const S1=[],a=lo[0][0],b=lo.at(-1)[0];for(let s=a;s<b;s+=1.5)S1.push(s);for(const [s] of lo)S1.push(s);S1.sort((x,y)=>x-y);const v=[],m=18,add=(p,q,r)=>v.push(...p,...r,...q);
  const col=s=>{const l=at(lo,s),h=Math.max(l+.5,at(up,s)),c=[];for(let i=0;i<=m;i++){const u=l+(h-l)*i/m;c.push([-u,hh(s,u),s])}const d=(s-a)/(b-a);return {t:c,e:[-(l+.35),c[0][1]-2.3,s]}};
  const cs=S1.map(col);for(let i=0;i<cs.length-1;i++){const A=cs[i],B=cs[i+1];if(B.t[0][2]-A.t[0][2]<1e-6)continue;for(let q=0;q<m;q++){add(A.t[q],B.t[q],B.t[q+1]);add(A.t[q],B.t[q+1],A.t[q+1])}add(A.t[0],A.e,B.e);add(A.t[0],B.e,B.t[0])}
  const N=[],P=v.map(x=>x*S);for(let i=0;i<v.length;i+=9){const tri=[0,3,6].map(q=>v.slice(i+q,i+q+3)),side=tri.some((p,q)=>Math.abs(p[1]-hh(p[2],-p[0]))>1);if(side){const A=tri.map(p=>new T.Vector3(...p)),n=new T.Vector3().crossVectors(A[1].sub(A[0]),A[2].sub(A[0])).normalize();for(let q=0;q<3;q++)N.push(n.x,n.y,n.z)}else for(const p of tri){const u=-p[0],s=p[2],e=.6,n=new T.Vector3((hh(s,u+e)-hh(s,u-e))/(2*e),1,-(hh(s+e,u)-hh(s-e,u))/(2*e)).normalize();N.push(n.x,n.y,n.z)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o1=k.mesh(g,pl);o1.material=o1.material.clone();o1.material.side=T.DoubleSide;o1.material.shadowSide=T.BackSide;root.add(o1)}
 for(const s of feet){const f=F(root,-16,hh(s,16)+.05,s,[-1,0,0],[0,0,1]);f.add(cyl(2.9,.35,pl2));scr(f,0,0,.3,2.5)}
 /* name plate: type and range */
 const np=F(root,-49,hh(85,49)+.25,85,[0,0,-1],[-1,0,0]),y=(s,u)=>[85-s,u-49];np.add(plate([y(117.7,53.8),y(52.3,48.2),y(56.4,39.2),y(109,44)],.25,k.mat('#101112',{roughness:.45}),.05));const gm=k.mat('#07493f',{roughness:.8});put(np,plate([y(97,45.4),y(54,42.6),y(56.4,39.4),y(95,42.3)],.05,gm,.01),0,0,.27);
 {const a=txt(o.name[0],2.5),b=txt(o.name[1],2.3);a.rotation.z=b.rotation.z=-5*deg;put(np,a,...y(72,47.6),.32);put(np,b,...y(74,42.7),.36)}pt('model',np,{zoom:6,n:[0,1,-.1]});
 mv.hh=hh}
/* screws on the upper inner edge */
for(const [s,u] of [[107.5,57.5],[82.6,55.4]]){const y=Math.max(mv.hh(s,u),top(u,s));const f=F(root,-u,y+.1,s,[-1,-.05,0],[0,0,1]);f.add(cyl(2.4,.3,pl2));scr(f,0,0,.2,1.9)}
if(la){const f=F(root,-46.3,mv.hh(111.6,46.3)+.1,111.6,[-1,0,0],[0,-.45,1]);const b0=plate(Array.from({length:24},(_,i)=>{const t=i/24*2*PI;return [.95*Math.cos(t),2*Math.sin(t)]}),.4,k.mat('#2a1512',{roughness:.3}),.1);f.rotateZ(-.9);f.add(b0);pt('ffind',b0,{zoom:3.4,n:[0,1,.2]});mv.lamp=k.parts.ffind[0].obj}
/* ---- cable outlet ---- */
{const g=F(root,-32,-17.3,27,[-1,0,0],[0,1,0]);const b=plate(rr(4.6,5.1,4.4),6,pl,.6);put(g,b,0,0,-1);put(g,cyl(3,3,k.mat('#111214',{roughness:.9}),{top:2.5}),0,0,4.6);const c=k.mat('#141516',{roughness:.85});tube(g,[[0,0,6],[0,-1.6,12],[2,-9,18],[7,-22,21],[11,-38,20],[13,-54,17]],2.4,c);const pg=F(g,13.4,-55,16.8,[1,0,0],[0,.18,.98]);pg.rotation.set(PI/2-.15,0,0);put(pg,cyl(3.4,7,c,{top:4.2}),0,0,0);put(pg,cyl(5.2,12,nik),0,0,7);put(pg,ring(6,5,7,nik),0,0,14);put(pg,ring(5.2,4.4,9,nik),0,0,19);pt('cable',g,{zoom:5,n:[.1,-.1,-1],at:[2*S,-8*S,12*S]})}
/* ---- underside ---- */
const under=[-.46,-.89];
{const g=F(root,-(o.zk?o.zk[1]:27),o.zk?o.zk[2]:-42.2,o.zk?o.zk[0]:79,[0,0,1],[-.89,.46,0]);if(new T.Vector3(0,0,1).applyQuaternion(g.quaternion).y>0)g.rotateX(PI);
 put(g,cyl(7.6,2.4,pl2,{seg:40}),0,0,-1.8);const c=G(g,0,0,.6);c.add(cyl(6.6,3,btn,{seg:40,top:6.2}));{const a=rb(5.4,12.6,4.6,1.2,btn,.6);put(c,a,0,-5.6,2.6);for(let i=0;i<4;i++)put(c,box(5.6,.4,.4,pl2),0,-8.6-i*.9,4.9)}put(c,cyl(2,.12,pl),0,0,3);line(c,[[0,2.6],[0,5]],.6,3.1);mv.zsm=c;const a=txt('SERVO',1.7),b=txt('MANUAL',1.7);put(g,a,9.4,-6.4,.1);put(g,b,-10,-6.4,.1);pt('zsm',c,{zoom:3.6,n:[.35,-.9,.1]})}
const con=(id,s,u,h,d,r,l,pins)=>{const z=new T.Vector3(...d).normalize(),x=new T.Vector3(-1,0,0),y=new T.Vector3().crossVectors(z,x),g=F(root,-u,h,s,[-1,0,0],y.toArray());put(g,cyl(r+1.2,3.4,pl2),0,0,-2.6);put(g,cyl(r-.7,l-2,pl2),0,0,0);put(g,hr10(r,4,{pins,m:pl2,sil:nik}),0,0,l-3);{const w=box(.9,1.1,.6,nik);put(g,w,0,r-1.7,l-1.4)}pt(id,g,{zoom:3.6});return g};
{const c=o.zc||[51.2,31.6,-40.5],z=con('zoomc',c[0],c[1],c[2],[0,-8,-3],6.9,9.4,8);if(!la)con('focc',34.8,29,-33.2,[0,-8,-3.9],5,9.6,3)}
if(la){const g=F(root,-33.5,-42.6,105.1,[0,0,1],[-.89,.46,0]);if(new T.Vector3(0,0,1).applyQuaternion(g.quaternion).y>0)g.rotateX(PI);put(g,ring(5.4,3.6,1.4,pl2),0,0,-.6);const b=G(g);put(b,cyl(3.4,1,pl2),0,0,-.8);put(b,cyl(1.7,2.4,btn,{top:1.5}),0,0,.2);pt('ffsw',b,{zoom:3.6,n:[.3,-.9,0]})}
/* ---- hand band ---- */
{const g=G(root),strip=(P,w,m)=>{/* P: [s,u,h of the upper edge, h of the lower edge, extra u at the upper edge] */const n=P.length,r=P.map(([s,u,a,b,e=0],i)=>{const p=P[Math.max(0,i-1)],q=P[Math.min(n-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l*w/2,ny=(q[0]-p[0])/l*w/2;return [[-(u+e+ny),a,s+nx],[-(u+ny),b,s+nx],[-(u-ny),b,s-nx],[-(u+e-ny),a,s-nx]]});const q=loft(fine(r,5),m,{crease:50});g.add(q);return q};
 strip([[154,63,-26,-40],[158.5,64,-25,-40,1],[161,69,-23,-40,2],[160.6,76,-19,-40,4],[155,82,-14,-39.5,6],[147,84.5,-11.5,-39,7],[139,86,-10,-39,8],[120,88.5,-9.5,-39,10],[100,91.5,-9,-39.2,11.5],[80,95,-8.8,-39.4,12],[62,97,-8.8,-39.4,12],[52,96,-9,-39.4,12],[45,93.5,-9.4,-39,11.5]],1.6,lth);
 strip([[46,94.5,-9,-39.6,12],[40,95.8,-8.5,-40,12],[33,95.4,-8,-40,11.6],[27.5,91,-4,-38.8,8.5],[27,85,1,-37,4],[31.5,79,3,-35,1.5]],2.6,pl2);
 strip([[59,83,-17,-29,5],[55,83,-17,-29,5],[51,88,-17,-29,5],[45,92,-16,-29,5]],3,lth);strip([[24,81,-17,-29,4],[18.5,84,-17,-29,4],[16.6,91,-17,-29,4],[19.5,97,-17,-29,5],[25,98.5,-17,-29,5]],3,lth);
 pt('strap',g,{zoom:9,n:[-1,.1,-.1],at:[-100*S,-24*S,75*S]});k.extra('strap',g,true)}
return {mv,top,body,FT:HT};
};
