/* Front of the Intinor 2RU units (rack+ and the 2RU option). Size 440 x 450 x 90 mm (data sheet).
   Positions are pixels of Intinor's straight front photo of the router (2020 presentation, page 15), enlarged four times: 3500 px = 440 mm.
   The black link version follows the angled photo in the 2021 data sheet. No photo shows the rear, so it is a blank plate that says so. */
window.ID_PLUS=(k,id)=>{
 const T=THREE,mm=11/482.6,b=BM(k,11/1324),px=1324/482.6,L=ID_LOOK[id],H=89,W=440,D=450,u=440/3500,PT=(x,y)=>[(x-1917)*u,(352-y)*u];
 /* the stage is brightly lit, so paint and plate get a darker base colour to come out as in the photos */
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString(),paper=()=>k.mat(dim('#f3f4f3',.42),{roughness:.8,envMapIntensity:.12});
 const steel=k.mat(dim('#b4babd',.36),{metalness:.6,roughness:.5,envMapIntensity:.4}),lid=k.mat(dim('#cfd3d4',.24),{metalness:.2,roughness:.6,envMapIntensity:.25}),paint=id=='link'?b.body(L.body,{roughness:.55}):k.mat(dim(L.body,.36),{metalness:0,roughness:.42,envMapIntensity:.1}),blk=b.body('#121315',{roughness:.6}),dark=b.black(),chrome=k.mat('#c2c8ca',{metalness:.9,roughness:.25,envMapIntensity:.8});
 const put=(f,o,p,z=0)=>k.put(f,o,p[0]*mm,p[1]*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm);
 const plate=(w,h,d,m,holes,r=.6,v=.25)=>{const s=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*mm)));for(const [x,y,a,c,q=r] of holes){const p=new T.Path,A=a/2*mm,C=c/2*mm,R=Math.min(q*mm,A*.98,C*.98),X=x*mm,Y=y*mm;p.moveTo(X-A+R,Y-C);p.lineTo(X+A-R,Y-C);p.absarc(X+A-R,Y-C+R,R,-Math.PI/2,0);p.lineTo(X+A,Y+C-R);p.absarc(X+A-R,Y+C-R,R,0,Math.PI/2);p.lineTo(X-A+R,Y+C);p.absarc(X-A+R,Y+C-R,R,Math.PI/2,Math.PI);p.lineTo(X-A,Y-C+R);p.absarc(X-A+R,Y-C+R,R,Math.PI,Math.PI*1.5);s.holes.push(p)}
  v*=mm;const g=new T.ExtrudeGeometry(s,{depth:d*mm-2*v,bevelEnabled:v>0,bevelSize:v,bevelThickness:v,bevelOffset:-v,bevelSegments:1,curveSegments:2});g.translate(0,0,v);return k.mesh(g,m)};

 const root=k.group(null,0,0,0),F=k.face(root,'left',0,0,D/2*mm),R=k.face(root,'right',0,0,-D/2*mm),BX=(x0,x1,y0,y1)=>[...PT((x0+x1)/2,(y0+y1)/2),(x1-x0)*u,(y1-y0)*u];
 /* housing: plain, because the photo only shows a light lid and side */
 {const g=new T.Group;for(const s of [-1,1])k.put(g,box(1.2,H-1,D-3,steel),s*(W/2-.6)*mm,0,0);k.put(g,box(W-1,1.2,D-3,steel),0,(-H/2+.6)*mm,0);k.put(g,box(W,1.2,D-2,lid),0,(H/2-.6)*mm,0);k.put(g,box(W-4,H-4,D-40,dark),0,0,0);k.put(g,box(W-4,.4,D-6,dark),0,(-H/2+1.5)*mm,0);root.add(g);k.part('chassis',g,{zoom:18})}
 {const g=new T.Group;g.add(rb(W-1,H-1,1.4,.6,b.body('#3a3f41'),.2));put(g,k.text('No photo shows this rear',{h:9*mm,color:'#eef1f1',w:600}),[0,0],1.8);put(R,g,[0,0],-1);k.part('rear',g,{zoom:18})}
 /* ---------- front plate with both groups of openings and the drive bay cut out ---------- */
 const cells=[];for(let c=0;c<35;c++)for(let r=0;r<7;r++)cells.push([...PT(757+48.56*c,335+49.2*r),3.8,3.8]);for(let c=0;c<15;c++)for(let r=0;r<5;r++)cells.push([...PT(2912+48.7*c,91+50*r),3.8,3.8]);
 const LC=PT(2918,501),bay=[238,2843,20,270];
 {const g=new T.Group;put(g,plate(W,H,1.6,paint,[...cells,[...BX(...bay),.2],[...LC,80.6,25.6],[...PT(368,490),25,8.6]],.45),[0,0]);put(g,box(1755*u,360*u,.5,dark),PT(1583,483),-17);put(g,box(740*u,260*u,.5,dark),PT(3253,191),-17);F.add(g);k.part('grille',g,{zoom:9,at:[PT(1583,483)[0]*mm,PT(1583,483)[1]*mm,0]});
  for(const y of [-1,1])put(F,box(W,1.1,12,paint),[0,y*(H/2-.55)],-6)}
 b.text(F,{link:'DIREKT\nLINK',router:'DIREKT\nROUTER'}[id],PT(250,365).map(v=>v*mm),3.3*px,{align:'left',w:700,z:1.8*px,c:'#dfe3e4'});
 {const g=new T.Group;g.add(k.frame(29.4*mm,12.9*mm,2.6*mm,2.3*mm,1*mm,blk));put(g,box(25,9,.4,dark),[0,0],-1);const r=k.mesh((()=>{const s=k.shape([[-11.2,0],[11.2,0],[11.2,2.2],[6.5,3.1],[-6.5,4],[-11.2,4.6]].map(p=>p.map(v=>v*mm))),e=new T.ExtrudeGeometry(s,{depth:8.2*mm,bevelEnabled:true,bevelSize:.25*mm,bevelThickness:.25*mm,bevelSegments:2});e.translate(0,0,-4.1*mm);e.rotateX(Math.PI/2);return e})(),b.body('#25282b',{roughness:.5}));put(g,r,[0,0],0);put(F,g,PT(368,490),1.5);k.part('power',g,{zoom:6})}
 for(const [X,Y,c] of [[1050,533,'#35ff45'],[1533,387,'#25c8ff'],[2068,535,'#ff2b36']]){const g=new T.Group,d=new T.Mesh(new T.PlaneGeometry(3.6*mm,3.6*mm),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}));d.userData.ink=1;put(g,d,[0,0],.9);g.add(k.frame(4.5*mm,4.5*mm,1.3*mm,.3*mm,.3*mm,k.mat(c,{roughness:.4})));put(F,g,PT(X,Y),.2);k.part('logolights',g,{zoom:6})}
 /* ---------- three drive carriers ---------- */
 {const g=new T.Group,car=b.body('#17181a',{roughness:.5}),wine=k.mat(dim('#7a2c44',.42),{roughness:.5,envMapIntensity:.2}),grey=k.mat('#54585b',{metalness:.5,roughness:.4,envMapIntensity:.5});
  put(g,box(...BX(...bay).slice(2),.5,dark),BX(...bay).slice(0,2),-16);const fr=k.frame(BX(...bay)[2]*mm,BX(...bay)[3]*mm,1.4*mm,.7*mm,.4*mm,steel);put(g,fr,BX(...bay).slice(0,2),0);
  for(let i=0;i<3;i++){const o=870*i,c=new T.Group,[cx,cy,cw,ch]=BX(258+o,1112+o,42,264),hs=[];
   for(let n=0;n<15;n++)for(let r=0;r<2;r++){const q=PT(308+48.6*n+o,77+53*r);hs.push([q[0]-cx,q[1]-cy,5,5,1.4])}
   put(c,plate(cw,ch,1.4,car,hs,.8,.2),[0,0]);const at=(x,y)=>{const q=PT(x+o,y);return[q[0]-cx,q[1]-cy]};
   put(c,box(...BX(290,1020,168,246).slice(2),.3,dark),at(655,207),1.4);put(c,rb(520*u,46*u,2.6,.8,car,.5),at(560,200),1.5);
   put(c,rb(100*u,34*u,3.4,1.2,grey,.7),at(868,200),1.6);put(c,rb(96*u,56*u,4,.8,wine,.6),at(962,199),1.5);
   for(const y of [88,125]){put(c,k.ring(1.7*mm,1.25*mm,.5*mm,'#3a3d40'),at(1075,y),1.4);put(c,k.cyl(1.25*mm,.3*mm,b.body('#0c0d0e')),at(1075,y),1.4)}
   put(g,c,[cx,cy],-.6);if(i)put(g,box(1.1,ch+1,3,steel),PT(1119+o-870,152),-.8)}
  F.add(g);k.part('bays',g,{zoom:9,at:[PT(1540,145)[0]*mm,PT(1540,145)[1]*mm,0]})}
 /* ---------- lights, display, keys ---------- */
 const lamps=[433,478,523,566].map((y,i)=>{const g=new T.Group;g.add(k.ring(2.1*mm,1.7*mm,.4*mm,'#5c6366'));const m=k.mesh(new T.SphereGeometry(1.72*mm,20,10,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:'#55656f',toneMapped:false}));m.rotation.x=Math.PI/2;m.scale.y=.6;m.userData.ink=1;g.add(m);put(F,g,PT(2497,y),1.55);k.part('ppm',g,{zoom:5});return m});
 const C={off:'#4c5a63',g:'#c8ec3a',o:'#ff9c1a',r:'#ff2a22'};k.screens.push(st=>lamps.forEach((m,i)=>m.material.color.set(C[(st.ppm||['off','off','g','g'])[i]]).convertSRGBToLinear()));k.screens.at(-1)({});
 const pan=p=>{const g=new T.Group;g.add(k.mesh(b.lathe([[2.9*px,0],[2.9*px,.4*px],[2.3*px,1.1*px],[1.2*px,1.5*px],[0,1.6*px]],24),chrome));for(const a of [0,1])put(g,box(a?.55:2.9,a?2.9:.55,.3,dark),[0,0],1.45);return g};
 for(const p of [[2497,385],[2497,622],[3339,386],[3570,386],[3570,624]])put(F,pan(),PT(...p),1.6);
 {const g=new T.Group;put(g,box(82,27,.6,dark),[0,0],-1.6);put(g,k.screen(80.4*mm,25.4*mm,1200,(c,w,h,st)=>ID_LCD(c,w,h,st,id)),[0,0],1.1);put(g,k.frame(81*mm,26*mm,.5*mm,.35*mm,.4*mm,blk),[0,0],1.2);put(F,g,LC);k.part('lcd',g,{zoom:6.5})}
 /* rubber keys */
 const cap=dim('#c6cbdd',.45),rim=k.mat(dim('#8a93b4',.45),{roughness:.5,envMapIntensity:.2}),capM=k.mat(cap,{roughness:.5,envMapIntensity:.15});
 const key=(pts,i,x,y,icon)=>{const g=new T.Group,P=q=>pts.map(([a,c])=>[a*q*mm,c*q*mm]);g.add(k.ext(k.shape(P(1)),1.6*mm,rim,.25*mm));put(g,k.ext(k.shape(P(.93)),2*mm,capM,.6*mm),[0,0],1);const z=3.05;for(const [q,c,s=0] of icon){const m=k.mesh(new T.ShapeGeometry(k.shape(q.map(p=>p.map(v=>v*mm)))),k.mat(c,{roughness:.6,envMapIntensity:.2}));m.castShadow=false;put(g,m,[0,0],z+s)}put(F,g,PT(x,y),1.5);k.part(i,g,{zoom:4.6,press:1})};
 const f=8.09,arrow=[[0,46],[41,13],[41,-43],[0,-13],[-41,-43],[-41,13]].map(p=>p.map(v=>v/f)),tip=[[0,25],[17,-17],[0,-8],[-17,-17]].map(p=>p.map(v=>v/f)),rot=(p,a)=>p.map(([x,y])=>a==0?[x,y]:a==1?[-y,x]:a==2?[-x,-y]:[y,-x]);
 [['up',3456,416,0],['left',3363,508,1],['down',3456,598,2],['right',3548,508,3]].forEach(([i,x,y,a])=>{const q=rot(arrow,a),t=rot(tip,a);key(q.slice().reverse(),i,x,y,[[t.slice().reverse(),'#0b0c10']])});
 key([[0,49],[-49,0],[0,-49],[49,0]].map(p=>p.map(v=>v/f)),'ok',3456,508,[[[[-20,-1],[-14,5],[-5,-6],[16,17],[22,11],[-5,-19]].map(p=>p.map(v=>v/f)).reverse(),'#0b7a28']]);
 {const o=[...Array(8)].map((_,i)=>{const a=Math.PI/8+i*Math.PI/4;return[42*Math.cos(a)/f,42*Math.sin(a)/f]}),u=2.7,w=.62;key(o,'back',3363,596,[1,-1].map(d=>[[[-u-w,-(u-w)*1],[-u+w,-u-w],[u+w,u-w],[u-w,u+w]].map(([x,y])=>[x*d,y]).sort(()=>0),'#b01320',d>0?0:.01]).map(([p,c,s])=>[p[0][0]*p[1][1]-p[1][0]*p[0][1]>0?p:p.slice().reverse(),c,s]))}
 /* ---------- brackets with two oval holes and a bow handle ---------- */
 for(const s of [-1,1]){const g=new T.Group,w=20.3,x=s*(W/2+w/2);put(g,plate(w,H-2,3,blk,[303,405].map(y=>[s*(w/2-9.5),(352-y)*u,8.6,5,2.4]),1,.3),[x,0],-1.6);
  const hx=s*(W/2+7.6),c=new T.CatmullRomCurve3([[hx,38,0],[hx,38,13],[hx,34,24],[hx,24,29],[hx,-24,29],[hx,-34,24],[hx,-38,13],[hx,-38,0]].map(p=>new T.Vector3(...p.map(v=>v*mm))),false,'catmullrom',.35),sh=new T.Shape;{const a=5.6*mm,q=2.7*mm,r=2*mm;sh.moveTo(-a+r,-q);sh.lineTo(a-r,-q);sh.absarc(a-r,-q+r,r,-Math.PI/2,0);sh.lineTo(a,q-r);sh.absarc(a-r,q-r,r,0,Math.PI/2);sh.lineTo(-a+r,q);sh.absarc(-a+r,q-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-q+r);sh.absarc(-a+r,-q+r,r,Math.PI,Math.PI*1.5)}
  g.add(k.mesh(new T.ExtrudeGeometry(sh,{steps:80,extrudePath:c,curveSegments:5}),blk));F.add(g);k.part('ears',g,{zoom:8})}
};
