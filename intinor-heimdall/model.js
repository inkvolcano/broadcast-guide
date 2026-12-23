/* 3D models of the Intinor Heimdall 5G modem units.
   Rack: 1RU, 19 inch front of 482.6 mm. Positions are measured in Intinor's straight photos of the front and rear; the depth of about 350 mm comes from a camera fitted to the angled photo.
   Lite: Intinor gives no size, so the model has the proportions of the one photo (width : height : depth = 100 : 14.6 : 36.5, from a fitted camera). */
const IH_KIT=(k,mm)=>{
 const T=THREE,q=2.743,b=BM(k,mm/q);
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString();
 const body=b.body('#17191b',{roughness:.62}),panel=b.body('#121416',{roughness:.65}),alu=k.mat('#0f1112',{metalness:.45,roughness:.36,envMapIntensity:.55}),blk=b.body('#0d0f10',{roughness:.5}),dark=b.black(),chrome=k.mat('#9c9f9e',{metalness:1,roughness:.24,envMapIntensity:.62}),gold=k.mat('#dcae45',{metalness:.85,roughness:.27,envMapIntensity:.9}),brush=k.mat('#8f8f8a',{metalness:1,roughness:.4,envMapIntensity:.55});
 const put=(f,o,x,y,z=0)=>k.put(f,o,x*mm,y*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm),cyl=(r,h,m,o={})=>k.cyl(r*mm,h*mm,m,{...o,...(o.top!=null?{top:o.top*mm}:{})}),ring=(a,c,h,m)=>k.ring(a*mm,c*mm,h*mm,m);
 const poly=(P,R)=>{const n=P.length,s=new T.Path;P.forEach((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],r=p[2]??R,u=(v)=>{const L=Math.hypot(v[0]-p[0],v[1]-p[1]);return[(p[0]+(v[0]-p[0])/L*r)*mm,(p[1]+(v[1]-p[1])/L*r)*mm]},A=u(a),C=u(c);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0]*mm,p[1]*mm,...C)});s.closePath();return s};
 const wall=(w,h,d,holes,m=body)=>{const s=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*mm)));holes.forEach(p=>s.holes.push(p));return k.ext(s,d*mm,m,.35*mm)};
 const lathe=(p,m,n=32)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*mm,z*mm)),n);g.rotateX(Math.PI/2);m=typeof m=='string'?k.mat(m):m.clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 const hex=(r,h,m,a=0)=>{const g=new T.CylinderGeometry(r*mm,r*mm,h*mm,6);g.rotateX(Math.PI/2);g.rotateZ(a);g.translate(0,0,h/2*mm);return k.mesh(g,m)};
 const txt=(f,t,x,y,h=3,z=.2,o={})=>put(f,k.text(t,{h:h*mm,color:'#eef1f1',w:600,...o}),x,y,z);
 const sma=()=>{const g=new T.Group;g.add(cyl(4.9,.9,gold));put(g,hex(4.7,2,gold,.2),0,0,.8);put(g,lathe([[3.1,0],[3.1,.8],[2.85,1],[3.1,1.4],[2.85,1.8],[3.1,2.2],[2.85,2.6],[3.1,3],[2.85,3.4],[3.1,3.8],[3.1,6.6],[2.4,6.8],[2.4,5.6]],gold,36),0,0,2.6);put(g,cyl(2.4,.3,k.mat('#e9e4d2',{roughness:.6,envMapIntensity:.3})),0,0,8);put(g,cyl(.62,.1,gold),0,0,8.3);put(g,cyl(.35,.06,dark),0,0,8.41);return g};
 const mini=()=>{const g=new T.Group;g.add(lathe([[3.75,0],[3.75,.7],[2.9,.8]],chrome));put(g,lathe([[2.65,0],[2.65,3],[2.35,3.2],[2.35,3.9],[2.6,4.2],[2.6,5.6],[2.05,5.8],[1.95,2.2]],gold),0,0,.6);put(g,cyl(1.95,.2,k.mat('#8b6a22',{roughness:.6})),0,0,2.6);put(g,lathe([[.95,0],[.95,2],[.45,2],[.45,1]],gold,16),0,0,2.7);return g};
 const ink=k.mat('#e9ecec',{roughness:.8,envMapIntensity:.15}),lamp=(c,r)=>{const g=cyl(r,.5,new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}));return g};
 const flat=(p,m=ink)=>{const g=k.mesh(new T.ShapeGeometry(k.shape(p.map(a=>a.map(v=>v*mm)))),m);g.castShadow=false;return g};
 return {T,q,b,dim,body,panel,alu,blk,dark,chrome,gold,brush,put,box,rb,cyl,ring,poly,wall,lathe,hex,txt,sma,mini,ink,lamp,flat}};
window.IH_RACK=k=>{
 const mm=11/482.6,K=IH_KIT(k,mm),{T,q,b,body,blk,dark,chrome,gold,put,box,rb,cyl,ring,poly,wall,lathe,hex,txt,sma,ink,lamp,flat}=K,W=432,H=43,D=350,shellM=b.body('#15161a');
 const root=k.group(null,0,0,0),F=k.face(root,'left',0,0,D/2*mm),R=k.face(root,'right',0,0,-D/2*mm),U=k.face(root,'top',0,H/2*mm,0);
 const con=(f,i,o,x,y,z,zoom=5)=>{put(f,o,x,y,z);k.part(i,o,{zoom})},X=(i,x)=>((i*548.33+x/3.405)-828.5)*.2966,Y=(i,y)=>([281,862,1446][i]-y)*.0903,RX=(i,x)=>((i*487+x*.26351)-738.4)*.29946,RY=(i,y)=>([320,985,1655][i]-y)*.0789;
 {const g=new T.Group;k.put(g,k.box((W-5)*mm,(H-1)*mm,(D-3)*mm,shellM),0,-.4*mm,0);k.put(g,k.box(W*mm,1.4*mm,(D-2)*mm,shellM),0,(H/2-.7)*mm,0);for(const s of [-1,1])k.put(g,k.box(1.2*mm,8.3*mm,(D-2)*mm,shellM),s*(W/2-.6)*mm,(H/2-4.6)*mm,0);root.add(g);put(R,box(W,8.3,1.2,shellM),0,H/2-4.15,-.6);k.part('housing',g,{zoom:17})}
 /* ---------- front plate ---------- */
 {const o=(x,y)=>{const a=4.35,r=3.2,p=new T.Path;p.moveTo((x-a+r)*mm,(y-r)*mm);p.lineTo((x+a-r)*mm,(y-r)*mm);p.absarc((x+a-r)*mm,y*mm,r*mm,-Math.PI/2,Math.PI/2);p.lineTo((x-a+r)*mm,(y+r)*mm);p.absarc((x-a+r)*mm,y*mm,r*mm,Math.PI/2,Math.PI*1.5);return p},p=wall(482.6,44,2.4,[-1,1].flatMap(a=>[-1,1].map(c=>o(a*232.6,c*15.9))));put(F,p,0,0,0);k.part('ears',p,{zoom:18})}
 const zf=2.45;put(F,k.text('5G',{h:15.6*mm,color:'#eceeee',w:700}),X(0,473),Y(0,284),zf+.1);
 for(const [i,x,y,c] of [[0,740,398,'#3fe08a'],[0,1416,185,'#5fb4ff'],[1,320,975,'#ff3b1e']])con(F,'lights',lamp(c,2),X(i,x),Y(i,y),zf);
 const br=k.mat('#b9ab86',{metalness:.8,roughness:.35});
 const slot=(i,x,y,n,ny,id)=>{const g=new T.Group,on=id=='sim1';g.add(rb(18.8,2.1,.35,.5,b.body(on?'#4d4a47':'#050505',{roughness:.6}),.05));put(g,box(17.4,1.1,.2,dark),0,0,.32);if(on){put(g,box(2,1.4,.3,br),8.1,0,.35);put(g,box(.9,.6,.1,dark),8.1,0,.66)}con(F,id,g,X(i,x),Y(i,y),zf);txt(F,String(n),X(i,x),Y(i,ny),8.6,zf+.1,{w:500})};
 slot(1,919,852,1,772,'sim1');slot(1,1206,852,2,772,'sim1');slot(1,919,897,3,973,'sim1');slot(1,1206,897,4,973,'sim1');
 slot(2,538,1433,5,1350,'sim2');slot(2,838,1433,6,1350,'sim2');slot(2,538,1479,7,1560,'sim2');slot(2,838,1479,8,1560,'sim2');
 for(const [i,x,y] of [[1,1506,883],[2,1173,1467]]){const g=new T.Group;g.add(flat([[-9.7,8.8],[-7.6,-5],[-3.2,-8.8],[7.2,-8.8],[9.7,8.8]]));for(const s of [-1,1])for(let r=0;r<3;r++)put(g,flat([[-1,-.75],[1,-.75],[1,.75],[-1,.75]],dark),s*3,2+(r-1)*2.6+.2,.04);put(g,flat([[-1.1,-3.2],[1.6,-3.2],[1.6,-1.6],[.6,-1.6],[.6,3.6],[-1.1,3.6]],dark),0,2,.04);put(F,g,X(i,x),Y(i,y),zf+.08)}
 /* ---------- rear ---------- */
 const ax=[...[282,480,680,875,1070,1265,1463,1662].map(x=>RX(0,x)),...[20,215,413,608,803,1003,1195,1395].map(x=>RX(1,x))];
 ax.forEach((x,i)=>{const n=8-(i>>1);if(i<8){const g=new T.Group;g.add(lathe([[4,0],[4,.4],[3.4,1.6],[1.5,1.8],[1.5,.4]],k.mat('#4c4644',{metalness:.7,roughness:.45,envMapIntensity:.5}),30));put(g,hex(1.5,.3,dark),0,0,.3);con(R,'ant2',g,x,-.2,0)}else con(R,'ant1',sma(),x,-.6,0);
  txt(R,i%2?'M':'A',x,8.5,5.5,.12);if(!(i%2))txt(R,String(n),x+7.3,9.7,7.9,.12)});
 const side=(t,x,y)=>{const o=k.text(t,{h:6.6*mm,color:'#eef1f1',w:700});o.rotation.z=Math.PI/2;put(R,o,x,y,.12)};side('USB1',RX(1,1605),RY(1,1025));side('USB2',RX(2,568),RY(2,1680));
 const fl=(x,y)=>{const g=new T.Group;g.add(rb(26,31,1.6,1.8,blk,.4));for(const [a,c] of [[-9.6,12],[9.6,-12]])put(g,lathe([[2.6,0],[2.6,.5],[1.1,.6],[1.1,.1],[0,.1]],b.body('#1d2022',{roughness:.45}),24),a,c,1.6);put(g,ring(11.8,10.4,2.6,b.body('#15181a',{roughness:.4})),0,0,1.4);return g};
 {const g=fl();put(g,cyl(10.4,1.2,dark),0,0,1.3);const s=[[-5.6,-5.2],[5.6,-5.2],[5.6,2.6],[3,5.2],[-3,5.2],[-5.6,2.6]],o=k.shape(s.map(p=>p.map(v=>v*mm)));o.holes.push(new T.Path(k.shape(s.map(p=>p.map(v=>v*.9*mm))).getPoints()));put(g,k.ext(o,2.6*mm,chrome,0),0,0,1.6);put(g,box(4.6,2.6,2,b.body('#33383b',{roughness:.5})),0,-.3,1.8);con(R,'usb1',g,69.8,-2.6,0)}
 {const g=fl();put(g,cyl(10.4,2.2,b.body('#111315',{roughness:.5})),0,0,1.4);const l=box(.7,15,.25,dark);l.rotation.z=.5;put(g,l,0,0,3.65);con(R,'usb2',g,96.7,-3,0)}
 con(R,'mains',b.iec(24.5*q,31*q),139,-3.7,0,6);
 {const p=[],w=43,h=32.6,xs=14,L=[];for(let c=0;c<xs;c++)for(let r=0;r<9;r++){const x=(c-6.5)*3.07,y=(4-r)*3.55-(c%2?1.77:0)+.8;if(y<-14.8||y>15.2)continue;const h6=new T.Path;for(let i=0;i<6;i++){const a=i/6*Math.PI*2,X0=(x+1.55*Math.cos(a))*mm,Y0=(y+1.55*Math.sin(a))*mm;i?h6.lineTo(X0,Y0):h6.moveTo(X0,Y0)}h6.closePath();p.push(h6)}
  const g=new T.Group;put(g,box(w,h,.3,dark),0,0,0);const s=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(a=>a.map(v=>v*mm)));p.forEach(x=>s.holes.push(x));put(g,k.ext(s,.7*mm,k.mat(K.dim('#b9bdb6',.4),{metalness:.4,roughness:.5,envMapIntensity:.4}),0),0,0,.4);con(R,'vent',g,175.3,-2.4,0,6)}
 for(const [x,y] of [[128.6,15.2],[201,15],[200.3,-17.6]]){const g=new T.Group;g.add(lathe([[3.3,0],[3.3,.5],[2.6,1.4],[1.2,1.9],[0,2]],chrome,28));for(const a of [0,1])put(g,box(a?.6:3,a?3:.6,.3,dark),0,0,1.85);put(R,g,x,y,.7)}
};
window.IH_LITE=k=>{
 const mm=.095,K=IH_KIT(k,mm),{T,q,b,body,blk,dark,chrome,gold,put,box,rb,cyl,ring,poly,wall,lathe,hex,txt,sma,ink,flat}=K,W=100,H=14.6,D=36.5,pn=b.body('#141618',{roughness:.5});
 const root=k.group(null,0,0,0),F=k.face(root,'left',0,0,D/2*mm),A=k.face(root,'rear',W/2*mm,0,0),x=u=>u-50,y=t=>H/2-t;
 const g=new T.Group;root.add(g);const slab=(u0,u1,t0,t1,r=.5,d=D)=>{const o=k.rbox((u1-u0)*mm,(t1-t0)*mm,d*mm,r*mm,pn,.25*mm);k.put(g,o,x((u0+u1)/2)*mm,y((t0+t1)/2)*mm,-d/2*mm)};
 slab(0,100,3.9,9.35,.5);slab(-.4,100.4,9.5,14.6,.7);slab(0,17.1,0,5.5,.7);slab(22.9,32.7,0,5.5,.7);slab(86,100,0,5.5,.7);k.part('housing',g,{zoom:12});
 {const f=new T.Group,l=[],u=[19.1,21];for(let i=0;i<16;i++)u.push(35+i*3.26);const e=new T.BoxGeometry(.55*mm,4.1*mm,(D-1)*mm);u.forEach(v=>l.push([e,x(v)*mm,y(2)*mm,0]));f.add(b.merge(l,pn));root.add(f);k.part('fins',f,{zoom:10,el:.6})}
 for(const u of [11.1,93.7]){const s=sma();s.scale.setScalar(.6);put(F,s,x(u),y(5.6),0);k.part('ant',s,{zoom:4})}
 {const s=new T.Group,p=[[19.9,12.8],[20.2,13.5],[20.9,13.8],[34.2,13.8],[34.9,13.5],[35.2,12.8],[35.2,5.9],[34.7,5],[33.8,4.7],[33,4.4],[32.6,3.6],[32.6,1.5],[32.2,1.1],[23.4,1.1],[23,1.5],[23,3.6],[22.6,4.4],[21.4,4.7],[20.4,5],[19.9,5.9]].map(([a,t])=>[(a-27.55)*mm,(9.1-t)*mm]),sh=k.shape(p);s.add(k.ext(sh,.7*mm,b.body('#1a1c1f',{roughness:.5}),.15*mm));put(s,lathe([[2,0],[2,1.8],[1.8,2],[1,2],[1,.8],[0,.8]],b.body('#1e2123',{roughness:.4}),30),.25,5,.7);put(s,k.text('SIM',{h:2.3*mm,color:'#e9ecec',w:600}),0,0,.95);put(F,s,x(27.55),y(9.1),.05);k.part('sim',s,{zoom:4})}
 {const c=new T.Group;c.add(flat([[-2.5,-3.4],[2.5,-3.4],[2.5,3.4],[-1.4,3.4],[-2.5,2.3]]));put(c,flat([[-.28,-2.2],[.28,-2.2],[.28,.6],[1,.6],[0,2.3],[-1,.6],[-.28,.6]],dark),0,0,.03);put(F,c,x(39.5),y(9),.2)}
 for(const [u,t,c] of [[49.5,11.7,'#2f7d4f'],[65.3,7.1,'#4f8db8'],[82.3,11.4,'#b3303c']]){const o=k.box(1.3*mm,1.1*mm,.12*mm,k.mat(K.dim(c,.5),{roughness:.8,envMapIntensity:.12}));put(F,o,x(u),y(t),.12);k.part('marks',o,{zoom:4})}
 put(F,k.text('HEIMDALL LITE 5G',{h:1.45*mm,color:'#e9ecec',w:600}),x(10),y(12.3),.2);
 {const c=new T.Group,P=[[50,-1,2],[56,-1.6,3],[63,-4,14],[60,-6,32],[42,-6.3,44],[10,-6.3,48],[-25,-6.3,44],[-52,-6.2,30],[-62,-5,12],[-58,-3,-8],[-46,-1,-22],[-34,0,-28]];c.add(k.cable(P.map(p=>p.map(v=>v*mm)),1.35*mm,blk));put(A,lathe([[2.2,0],[2.2,1.2],[1.6,2.6]],blk,24),-(D/2-2)+34,-1,0).visible=false;
  const p=new T.Group;p.add(rb(5.4,9,13,1.6,blk,.6));k.put(p,k.box(1.8*mm,4.6*mm,9*mm,chrome),0,0,17*mm);k.put(c,p,-34*mm,0,-28*mm);p.lookAt(new T.Vector3(-20*mm,.6*mm,-34*mm));root.add(c);k.part('cable',c,{zoom:12})}
};
