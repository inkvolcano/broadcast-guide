/* 3D model of the JVC RM-LP25 (RM-LP25U). Scale: 1 unit = 33 mm. Panel: x right, y up along the plate, z out of the plate; 0 is the middle
   of the 105 x 310 mm plate, z 0 its upper face. Places from the drawing on page 7 (panel.js), body from the outline drawing on page 27. */
const U=1/33;
function buildLq(k){
 const T=k.T,PI=Math.PI,X=LQ.X,Y=LQ.Y,M=(c,r=.5,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0});
 const body=M('#0b0c0d',.7,.25),blk=M('#050606',.7,.2),dark=M('#101213',.55,.35),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3});
 const root=k.group(null,0,0,0);   /* upright, as on the cover of the instructions */
 const on=(o,x,y,z)=>k.put(root,o,x*U,y*U,z*U),put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const cyc=o=>{o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));return o};
 const shape=(pts,holes=[])=>{const s=new T.Shape(pts.map(([a,b])=>new T.Vector2(a*U,b*U)));s.holes.push(...holes);return s},ext=(pts,d,m,h)=>k.mesh(new T.ExtrudeGeometry(shape(pts,h),{depth:d*U,bevelEnabled:false,curveSegments:24}),m),circle=(x,y,r)=>{const p=new T.Path;p.absarc(x*U,y*U,r*U,0,2*PI);return p};
 const screw=(r=2)=>{const g=new T.Group;g.add(cyl(r,.9,met,{top:r*.7}));for(const a of [0,PI/2]){const b=box(r*1.05,r*.26,.1,blk);b.rotation.z=a;put(g,b,0,0,.92)}return g};
 const paint=(o,c,f=.17)=>o.traverse(q=>q.isMesh&&q.material.color.set(c).convertSRGBToLinear().multiplyScalar(f)),lit=[],keyM=()=>M('#808080',.55,.25);

 /* ---------- plate with its print ---------- */
 {const hs=()=>[131,959].flatMap(x=>[88,2992].map(y=>circle(X(x),Y(y),1.95))),q=[[-52.5,-155],[52.5,-155],[52.5,155],[-52.5,155]],g=new T.Group;g.add(k.put(new T.Group,ext(q,1.98,body,hs()),0,0,-2*U));
  const c=document.createElement('canvas'),F=1.5;c.width=1024*F;c.height=3021*F;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const dr=()=>{const x=c.getContext('2d');x.setTransform(F,0,0,F,-33*F,-29*F);lqPrint(x);t.needsUpdate=true};dr();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(dr);
  const sg=new T.ShapeGeometry(shape(q,hs()),20),p=sg.attributes.position,uv=sg.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/U/105+.5,p.getY(i)/U/310+.5);
  g.add(k.mesh(sg,k.mat('#a0a0a0',{map:t,roughness:.75,envMapIntensity:.2})));on(g,0,0,0);P('plate',g,{at:[0,150*U,0],n:[0,0,1],zoom:12})}

 /* ---------- housing: 97.9 mm wide, upper part 43 mm deep, lower part 78 mm deep ---------- */
 {const g=new T.Group,h=new T.Group,e=ext([[137,-2],[137,-45],[60.4,-45],[60.4,-80],[-140,-80],[-140,-2]],97.9,body);cyc(e);h.add(e);put(g,h,-48.95,0,0);
  for(const x of [-25.1,25.2]){const s=screw(3);s.rotation.x=-PI/2;put(g,s,x,137,-6)}for(const s of [-1,1]){const q=screw(3);q.rotation.y=s*PI/2;put(g,q,s*48.95,-89.7,-8)}
  on(g,0,0,0);P('housing',g,{at:[-49*U,0,-40*U],n:[-1,0,.4],zoom:13})}
 /* cover of the DIP switch, right side */
 {const g=new T.Group;g.add(rbox(22,72,.8,1.5,M('#141618',.6,.35),.2));put(g,screw(2.6),0,-31,.8);g.rotation.set(0,PI/2,0);g.position.set(48.95*U,11.3*U,-67*U);root.add(g);P('dip',g,{n:[1,0,0],zoom:7})}

 /* ---------- ledge with cable and terminals, seen from the top edge ---------- */
 {const lg=new T.Group;on(lg,0,60.4,0);lg.rotation.x=-PI/2; /* local: x right, y = towards plate negative */
  const at=(o,x,depth,h=0)=>put(lg,o,x,depth,h),D=p=>(p-597)/2.524*-1;  /* depth below the plate */
  const pl=new T.Group;at(pl,0,0,0);put(pl,rbox(96,33.6,.7,.6,M('#121416',.6,.35),.15),0,62,0);for(const x of [-44.6,44.6])for(const y of [411,479])put(pl,screw(2.4),x,D(y),.7);P('housing',pl,{at:[-20*U,50*U,0],n:[0,0,1],zoom:8});
  const cb=new T.Group;cb.add(ring(6.3,2.6,2.4,blk));cb.add(cyl(5.6,3.2,blk,{top:4.4}));const cv=new T.CatmullRomCurve3([[0,0,2],[0,1,9],[0,7,15],[0,18,17.5],[0,34,16],[0,60,14]].map(v=>new T.Vector3(...v.map(a=>a*U))));cb.add(k.mesh(new T.TubeGeometry(cv,60,2.5*U,20,false),blk));{const e=cyl(2.5,.1,blk);e.rotation.x=-PI/2;put(cb,e,0,60,14)}at(cb,-29.1,D(438),.7);P('cable',cb,{at:[0,20*U,18*U],n:[0,0,1],zoom:6});
  const tb=new T.Group;tb.add(k.box(45.2*U,13.1*U,3*U,blk));tb.children[0].position.z=1.5*U;at(tb,20.4,D(439.5),.7);for(const x of [327,346.5,365.5,384.5,404])put(tb,box(1.3,13.1,9,blk),(x-366)/2.524,0,4.5);for(const s of [-1,1])put(tb,screw(2.9),s*19.1,0,3);P('termtally',tb,{zoom:5});
  const nm={337:'termprev',356:'termtally',375:'termtally',394:'termgnd'};for(const x in nm){const g=new T.Group;g.add(rbox(5.6,8.4,.7,.3,met,.1));{const s=screw(2.7);s.children.slice(1).forEach(b=>b.rotation.z+=PI/4);put(g,s,0,0,.7)}at(g,(x-314.5)/2.524,D(439.5),3.7);P(nm[x],g,{zoom:4.5})}
  /* the names read from the rear */
  const tx=(s,x,y,h=2.7)=>{const t=k.text(s,{h:h*1.2*U,color:'#e6eaea'});t.rotation.z=PI;at(t,x,y,.85)};['PREVIEW','PVW','PGM','GND'].forEach((s,i)=>tx(s,[8.1,16.6,24.2,32][i],D(468),2.1));tx('TALLY',20.4,D(481),2.4);
  const w=M('#c9cdcd',.6,.3);at(box(15.4,.25,.1,w),20.4,D(476),.8);for(const x of [12.7,28.1])at(box(.25,2,.1,w),x,D(473.6),.8);for(const x of [337,356,375,394])at(box(.25,2.2,.1,w),(x-314.5)/2.524,D(461),.8)}

 /* ---------- buttons ---------- */
 const sid={operate:'operate',bars:'bars',gamma:'gamma',detail:'detail',knee:'knee',wpaint:'wpaint',awhite:'awhite',bpaint:'bpaint',ablack:'ablack',call:'call',preview:'preview'};
 for(const n in LQ.sq){const [x,y]=LQ.sq[n],o=new T.Group;o.add(k.frame(7.6*U,7.6*U,.5*U,.7*U,.4*U,blk));const c=rbox(7.5,7.5,2.6,.7,keyM(),.5);o.add(c);on(o,X(x),Y(y),0);P(sid[n],o,{press:1,zoom:5});lit.push(s=>paint(c,LQC[lqLight(s,n)],lqLight(s,n)?.19:.3))}
 for(const n in LQ.ov){const [x,y]=LQ.ov[n],o=new T.Group;o.add(rbox(7.6,5.5,.5,2.7,blk,.1));const c=rbox(6.3,4.3,1.6,2.1,keyM(),.4);o.add(c);on(o,X(x),Y(y),0);P(/^sc/.test(n)?'scene':/^sh/.test(n)?'shutter':/^b/.test(n)?'black':/^w/.test(n)?'wbmode':'gain',o,{press:1,zoom:6});lit.push(s=>{const l=lqLight(s,n);paint(c,l?LQC[l]:'#87949a',l?.19:.22)})}
 /* ---------- knobs ---------- */
 const kid={kSpeed:'speed',kGain:'gainlevel',kGamma:'gammalevel',kDetail:'detaillevel',kKnee:'kneepoint',kWR:'wknob',kWB:'wknob',kBR:'bknob',kBB:'bknob',kPre:'preset'};
 for(const n in LQ.kn){const [x,y,,c]=LQ.kn[n],g=new T.Group,q=new T.Group,gr=M('#25282a',.6,.35);g.add(q);q.add(cyl(6.3,2.4,blk));put(q,cyl(5.9,14.4,gr,{top:4.75}),0,0,2.4);for(let i=0;i<20;i++){const t=i/20*2*PI,b=box(.75,.7,14,gr),h=new T.Group;b.rotation.y=-.083;put(h,b,5.4,0,9.4);h.rotation.z=t;q.add(h)}
  const cap=cyl(4.7,1,M(c,.6,.25),{top:4.4});put(q,cap,0,0,16.8);put(q,box(.7,4.6,.12,M('#ffffff',.6,.25)),0,2.2,17.82);{const b=box(.7,.12,12,M('#e6e9e9',.6,.25));b.rotation.x=.083;put(q,b,0,5.62,10)}
  on(g,X(x),Y(y),0);P(kid[n],g,{turn:1,zoom:5,at:[0,0,18*U],n:[0,-.3,1]});paint(cap,c,.3);lit.push(s=>{q.rotation.z=-(s.rot[n]||0)*.42})}
 /* guards, LOCK and IRIS MODE */
 for(const x of LQ.guards){const o=rbox(4,15,4,1.9,M('#0d0e0f',.5,.4),.9);on(o,X(x),Y(336),0);P(x<300?'operate':'lock',o,{zoom:6})}
 {const g=new T.Group;g.add(k.frame(9*U,5.4*U,.4*U,.3*U,.6*U,dark));put(g,box(8,4.5,.1,blk),0,0,.1);const q=new T.Group;q.add(rbox(3,3.9,1.8,.3,M('#3a3f42',.6,.3),.3));for(const i of [-1,0,1])put(q,box(.35,3.4,.2,blk),i*.8,0,1.85);g.add(q);on(g,X(545),Y(336),0);P('lock',g,{zoom:5});lit.push(s=>{q.position.x=(s.lock-1)*2.4*U})}
 {const g=new T.Group;g.add(rbox(5.4,6.4,.6,.6,blk,.2));const q=new T.Group;put(g,q,0,0,.4);q.add(cyl(1,8,met,{top:1.5}));put(q,cyl(1.5,.5,met,{top:1}),0,0,8);on(g,X(403),Y(2415),0);P('irismode',g,{zoom:5});lit.push(s=>{q.rotation.x=[-.42,0,.42][s.mode]})}
 {const [x,y,w,h]=LQ.tally,o=rbox(w/9.75,h/9.75,.8,.3,keyM(),.2);on(o,X(x),Y(y),0);P('tally',o,{zoom:5});lit.push(s=>paint(o,['#2a2e31','#ff1d33','#2fe052'][s.tally],[.4,.3,.25][s.tally]))}
 /* ---------- iris value display ---------- */
 {const [x,y,w,h]=LQ.disp,[,,a,b]=LQ.win,g=new T.Group;g.add(k.frame(w/9.75*U,h/9.75*U,1.6*U,3*U,1.6*U,blk));put(g,box(w/9.75-2,h/9.75-2,.2,blk),0,0,.1);put(g,k.screen(a/9.75*U,b/9.75*U,560,(c,W,H,s)=>{c.fillStyle='#060908';c.fillRect(0,0,W,H);lqSeg(c,W*.03,0,W*.94,H,lqDisp(s.lq||lqStart()),'#58f07a')}),0,0,.4);on(g,X(x),Y(y),0);P('display',g,{zoom:5})}

 /* ---------- iris lever ---------- */
 {const [cx,cy]=LQ.base,hh=37.2,R=(hh*hh+13.5*13.5)/27,w=15,sl=6,b2=M('#0c0d0e',.45,.5),g=new T.Group;on(g,X(cx),Y(cy),0);
  const arch=(x0,x1,y0,y1,dr,m)=>{const p=[[y0,0]];for(let i=0;i<=60;i++){const y=y0+(y1-y0)*i/60;p.push([y,Math.max(0,Math.sqrt((R+dr)**2-y*y)-(R-13.5))])}p.push([y1,0]);const e=ext(p,x1-x0,m),h=new T.Group;cyc(e);h.add(e);h.position.x=x0*U;return h};
  g.add(arch(-w,-sl,-hh,hh,0,b2),arch(sl,w,-hh,hh,0,b2),arch(-sl,sl,-hh,-31.4,0,b2),arch(-sl,sl,31.4,hh,0,b2),arch(-sl,sl,-31.4,31.4,-4.5,blk));P('lever',g,{at:[0,34*U,6*U],n:[0,.3,1],zoom:7});
  const st=new T.Group;put(root,st,X(cx),Y(cy),13.5-R);const z=v=>v+R-13.5,up=(p,o,v,x=0,y=0)=>put(p,o,x,y,z(v));
  const lv=new T.Group;st.add(lv);up(lv,box(10,8,10,b2),12);up(lv,cyl(10,6.2,b2),16);{const s=cyl(1.4,.2,met);s.rotation.x=PI/2;up(lv,s,19,0,-10)}up(lv,cyl(19.4,6.3,b2),22.2);for(let i=0;i<24;i++){const t=i/24*2*PI,q=box(1.2,1,5.4,dark);q.rotation.z=t;up(lv,q,25.3,19.4*Math.cos(t),19.4*Math.sin(t))}
  const pr=[[0,60.6],[15,60.6],[16.8,60],[18.1,58.7],[18.8,56.8],[18.9,54],[18.9,28.5],[0,28.5]].reverse().map(([a,b])=>new T.Vector2(a*U,z(b)*U)),ob=k.mesh(new T.LatheGeometry(pr,72),M('#0a0b0b',.32,.7));ob.rotation.x=PI/2;lv.add(ob);
  for(const x of [-9.4,9.4]){const s=cyl(1.8,.3,dark);s.rotation.x=PI/2;up(lv,s,49.5,x,16.6);const s2=s.clone();s2.rotation.x=PI/2;up(lv,s2,51,x,-16.3)}
  P('lever',lv,{at:[-19*U,0,z(42)*U],n:[-.5,-.2,1],zoom:7});
  const mb=new T.Group,w2=M('#dfe3e3',.6,.25);st.add(mb);up(mb,ring(5.2,4.7,.25,w2),60.6);const dl=new T.Group;mb.add(dl);up(dl,cyl(4.7,.35,M('#16181a',.4,.5)),60.6);up(dl,box(.8,3,.15,w2),61,0,2.6);for(let i=0;i<7;i++){const t=(225-i*45)*PI/180;up(mb,cyl(i==3?.75:.5,.15,w2),60.6,7*Math.cos(t),7*Math.sin(t))}
  P('mblack',mb,{at:[0,0,z(61)*U],n:[0,-.2,1],turn:1,zoom:4.5});lit.push(s=>{st.rotation.x=-(s.lev-4)*.07;dl.rotation.z=-s.mb*.42})}
 k.screens.push(q=>q&&q.lq&&lit.forEach(f=>f(q.lq)));{const s=lqStart();lit.forEach(f=>f(s))}
}
