/* 3D model of the JVC KA-790G. Scale: 1 unit = 24 mm.
   Measured in millimetres from the drawings on sheet 1 of JVC's instructions LST1095-001A. Colours from a photo of the product.
   x goes to the right as seen from the front (so the left side of the unit is at +x), y up from the bottom, z back from the front edge. */
const U=1/24;
const LOOK={barl:[1,.3,.3],barr:[-1,.3,.3],shoe:[-.35,.8,.6],scr1:[-1,.15,.35],scr2:[-1,.1,.35],clip:[-.5,1,.5],lever:[-.45,1,.35],pin:[-.3,1,.75],holes:[-.15,-1,.25],foot:[-.2,-1,.2],loop:[-.5,.6,-1],strap:[-.8,.45,-1],cap:[-.5,.2,-1],door:[-1,.35,.75],base:[.8,.5,.8],col:[1,.3,-.5],plate:[-.3,.35,1],floor:[-.2,1,.5],open:[-1,.6,.6]};
function buildK79(k){
 const T=k.T,PI=Math.PI,root=k.group(null,0,-135*U,200*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
 const body=DK('#0f1011',.62),front=DK('#17191b',.7),dark=DK('#0a0b0c',.75),blk=DK('#050506',.8),key=DK('#131416',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3}),metD=k.mat('#7f8487',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),wht=k.mat('#dfe3e2',{roughness:.6}),ink='#e4e7e6',LINE=k.mat('#c9cdcc');
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.3)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||28}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,(z||0)*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o});
 const P=(i,o,q)=>{const w=LOOK[i];if(w){root.updateMatrixWorld(true);q={...q,n:new T.Vector3(...w).normalize().applyQuaternion(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).toArray(),az:0,el:.1}}return k.part(i,o,q)};
 const F=(o,x,y,z=0)=>put(FR,o,x,y,-z),G=(o,x,y,z)=>put(RE,o,x,y,z);
 const cross=(r,m=metD)=>{const g=new T.Group;g.add(cyl(r,1.2,m,18));for(const [w,h] of [[r*1.15,r*.28],[r*.28,r*1.15]])put(g,box(w,h,.12,blk),0,0,1.2);return g};
 const pts=(L,S=new T.Shape)=>{L.forEach(([x,y],i)=>i?S.lineTo(x*U,y*U):S.moveTo(x*U,y*U));S.closePath&&S.closePath();return S},rect=(x,y,w,h)=>pts([[x-w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2]],new T.Path),hole=(x,y,r)=>{const p=new T.Path;p.absarc(x*U,y*U,r*U,0,PI*2,true);return p};

 /* polygon with a rounded corner at each point [x,y,r] */
 const rp=(L,S=new T.Shape)=>{const n=L.length;L.forEach(([x,y,r=0],i)=>{const [ax,ay]=L[(i+n-1)%n],[bx,by]=L[(i+1)%n],da=Math.hypot(ax-x,ay-y),db=Math.hypot(bx-x,by-y),q=Math.min(r,da/2,db/2),p1=[(x+(ax-x)/da*q)*U,(y+(ay-y)/da*q)*U],p2=[(x+(bx-x)/db*q)*U,(y+(by-y)/db*q)*U];i?S.lineTo(...p1):S.moveTo(...p1);if(q)S.quadraticCurveTo(x*U,y*U,...p2)});S.closePath();return S},PT=()=>new T.Path;
 const rrect=(x,y,w,h,r,S)=>rp([[x-w/2,y-h/2,r],[x-w/2,y+h/2,r],[x+w/2,y+h/2,r],[x+w/2,y-h/2,r]],S);
 /* extruded outline, front face at depth z1, rear at z2 (seen from the front) */
 const slab=(sh,z1,z2,m,b=0)=>{const o=k.ext(sh,(z2-z1-2*b)*U,m,b*U);return F(o,0,0,z2-b)};
 /* side profile [z,y] extruded over x */
 const prof=(p,x1,x2,m,g=root)=>{const o=k.ext(rp(p.map(([z,y,r])=>[-z,y,r])),(x2-x1)*U,m,0),q=new T.Group;o.rotation.y=PI/2;/* local x -> -z */o.scale.x=-1;o.position.x=x1*U;q.add(o);g.add(q);return q};
 /* surface through rows of points, flat shaded */
 const loft=(rows,m,ends)=>{const V=[],t=(...p)=>p.forEach(([x,y,z])=>V.push(x*U,y*U,-z*U));for(let j=0;j<rows.length-1;j++)for(let i=0;i<rows[j].length-1;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i],d=rows[j+1][i+1];t(a,b,c,b,d,c)}if(ends)for(const r of [rows[0],rows[rows.length-1]])for(let i=1;i<r.length-1;i++)t(r[0],r[i],r[i+1]);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const q=m.clone();q.side=T.DoubleSide;const o=new T.Mesh(g,q);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 const scr=k.mat('#3a3d42',{metalness:.6,roughness:.45});
 const zcyl=(r,z1,z2,m,x,y,s)=>F(cyl(r,z2-z1,m,s),x,y,z2);
 const lamp=(w,h,f)=>k.screen(w*U,h*U,64,(c,a,b,st)=>{c.fillStyle=f(st);c.fillRect(0,0,a,b)});

 const plan=(p,y1,y2,m,bv=0)=>{const o=k.ext(rp(p),(y2-y1-2*bv)*U,m,bv*U),q=new T.Group;o.rotation.x=-PI/2;o.position.y=(y1+bv)*U;q.add(o);root.add(q);return q};
 const lathe=(p,m,x,y)=>{const o=new T.Mesh(new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*U,z*U)),64),m);o.rotation.x=-PI/2;o.position.set(x*U,y*U,0);o.castShadow=o.receiveShadow=true;root.add(o);return o};
 const rub=DK('#0e0f11',.85);rub.side=T.DoubleSide;const rib=DK('#101114',.6);
 const top=k.face(root,'top',0,0,0),place=(f,o,x,y,z)=>{f.add(o);root.updateMatrixWorld(true);const w=root.localToWorld(new T.Vector3(x*U,y*U,-z*U));f.worldToLocal(w);o.position.copy(w);return o},onT=(o,x,y,z)=>place(top,o,x,y,z),bot=k.face(root,'bottom',0,0,0);
 const sx=(o,x,y,z,s=1)=>{const g=new T.Group;g.add(o);g.rotation.y=s*PI/2;g.position.set(x*U,y*U,-z*U);root.add(g);return g};


 /* closed solid through loops of points [x,y,z] */
 const solid=(rows,m)=>loft(rows.map(r=>[...r,r[0]]),m,true);
 const screw=(r,m)=>{const g=new T.Group;g.add(cyl(r,.7,m||DK('#1b1c1e',.45),22));for(const [w,h] of [[r*1.2,r*.24],[r*.24,r*1.2]])put(g,box(w,h,.1,blk),0,0,.72);return g},boss=(r=3.5,h=3.2)=>{const g=new T.Group;g.add(ring(r,1.5,h,rub));put(g,cyl(1.5,.3,dark),0,0,h-1.6);return g};


 const bump=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,64,64);for(const [x,y] of [[16,16],[48,48]]){const q=g.createRadialGradient(x,y,1,x,y,15);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(x-16,y-16,32,32)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(16,20);return t})();
 const gripM=k.mat('#121314',{roughness:.75});gripM.bumpMap=bump;gripM.bumpScale=.05;const red=DK('#b3202a',.45);
 const coin=()=>{const g=new T.Group;g.add(cyl(7,2.4,key,32));put(g,cyl(5.8,1.4,key,32),0,0,2.4);put(g,box(9.4,1.5,.3,blk),0,0,3.75);return g};
 /* rectangle in plan at height y: x from a to b, z from c to d, corners cut by e */
 const R=(y,a,b,c,d,e=0)=>{const X=Math.min(a,b),W=Math.max(a,b);return e?[[X,y,c+e],[X+e,y,c],[W-e,y,c],[W,y,c+e],[W,y,d-e],[W-e,y,d],[X+e,y,d],[X,y,d-e]]:[[X,y,c],[W,y,c],[W,y,d],[X,y,d]]},S=(rows,m=body)=>solid(rows,m);
 /* a slab between two outlines in the side view: x1 outer edge, bevelled */
 const side=(p,x1,x2,m=body)=>{const o=k.ext(rp(p.map(([z,y,r])=>[-z,y,r])),(Math.abs(x2-x1)-4)*U,m,2*U),q=new T.Group;o.rotation.y=PI/2;o.scale.x=-1;o.position.x=(Math.min(x1,x2)+2)*U;q.add(o);root.add(q);return q};
 const G0=()=>{const g=new T.Group;root.add(g);return g};

 /* ---------- base ---------- */
 {const g=G0(),A=o=>g.attach(o);A(S([R(0,-76,73,19,313,5),R(4,-83,81,17,315,5),R(20,-90,91,17,320,5)]));
  A(S([R(20,60,91,17,109,5),R(49,60,104,17,91,5),R(52,60,104,17,89,5)]));A(S([R(20,60,91,228,320,5),R(49,60,104,250,331,5),R(60,60,104,249,329,5)]));
  /* front post, left side of the unit */
  A(side([[18,50],[18,120,8],[28,134,8],[68,134,8],[86,124,3],[86,104,2],[99,50]],104,62));A(F(rb(34,58,1.2,5,front,.3),83,92,17.6));for(const y of [109,84])A(F(cyl(2,.3,blk,14),82,y,16.2));
  /* right side under the door */
  A(S([R(20,-90,-60,17,320,4),R(27,-94,-60,17,322,4),R(32,-94,-60,17,322,4)]));P('base',g,{zoom:12})}
 {const g=G0(),A=o=>g.attach(o);const p=(e,y1,y2)=>plan([[-75+e,0+e,15],[75-e,0+e,15],[75-e,40],[-75+e,40]],y1,y2,body);A(p(0,0,14));A(S([[[-75,14,14],[-61,14,0],[61,14,0],[75,14,14],[75,14,30],[-75,14,30]],[[-70,29,26],[-58,29,14],[58,29,14],[70,29,26],[70,29,30],[-70,29,30]]]));
  A(S([[[-60,26,14.5],[60,26,14.5],[60,26,24],[-60,26,24]],[[-60,58,17.5],[60,58,17.5],[60,58,24],[-60,58,24]]]));const t=txt('JVC',15,{w:800,color:'#1d1f21'});t.rotation.x=-.094;A(F(t,0,42,15.7));P('plate',g,{zoom:8})}
 /* ---------- floor with the camera mount ---------- */
 {const g=G0(),A=o=>g.attach(o);A(plan([[-60,22],[60,22],[60,322],[-60,322]],20,40,front));for(const x of [-52,50])A(plan([[x-8,24],[x+8,24],[x+8,318],[x-8,318]],38,59,body,.6));A(plan([[-42,240,8],[42,240,8],[42,306,4],[-42,306,4]],38,56,body,.8));
  for(const x of [-35,35]){const o=ring(8,1.7,4,body);A(G(o,x,49,318))}P('floor',g,{zoom:10})}
 {const g=G0(),A=o=>g.attach(o);A(plan([[-40,60,6],[40,60,6],[40,154,6],[-40,154,6]],38,50,body,.8));for(const s of [-1,1])A(plan([[s*40,60,3],[s*40,150,3],[s*30,150,3],[s*14,96,4],[s*14,60,3]],48,57,key,.8));A(plan([[-12,64],[12,64],[12,140],[-12,140]],49.8,50.6,dark));P('mount',g,{zoom:7})}
 {const g=G0(),c=k.cyl(4.6*U,7*U,met,{seg:24});g.attach(onT(c,0,50.4,92));g.attach(onT(rb(12,12,2.4,2,metD,.3),0,50.4,78));P('clip',g,{zoom:4.5})}
 {const g=G0(),A=o=>g.attach(o);A(prof([[166,46,2],[166,55,3],[214,58,2],[222,54,2],[222,45,2]],42,50,metD));A(onT(cyl(4,2.4,met,22),46,56.6,206));A(prof([[172,48,2],[172,60,3],[186,60,3],[190,48,2]],50.4,56,red));P('lever',g,{zoom:4.5})}
 {const g=G0();g.attach(onT(cyl(8,1.6,metD,28),0,56,266));g.attach(onT(cyl(4,4,met,24),0,57.4,266));g.attach(onT(cyl(7,2.4,met,28),0,61.2,266));g.attach(onT(box(10,1.4,.3,blk),0,63.7,266));P('pin',g,{zoom:4})}

 /* ---------- column and head, left part of the unit ---------- */
 const yb=z=>203+(z-211)*.254,rear=y=>338+(280-y)*.262;
 /* one leg of the head at x side s, and the block above it */
 const head=s=>{const o=[],sec=t=>{const zf=211,zz=y=>zf+t*(rear(y)-zf);return zz};const L=t=>{const z=sec(t),b=t?238:203;return [[s*61,280],[s*75,271],[s*83.5,246],[s*91,Math.max(b+1,214)],[s*84,b],[s*57,b],[s*51,Math.max(b+1,245)],[s*38,247],[s*38,276],[s*42,280]].map(([x,y])=>[x,y,z(y)])};
  /* two convex parts so the ends close cleanly */
  const part=(ix)=>S([0,1].map(t=>{const l=L(t);return ix.map(i=>l[i])}));o.push(part([0,1,2,6,7,8,9]),part([2,3,4,5,6]));return o};
 const colm=s=>{const w=s>0?1:0,o=[];
  o.push(S([R(52,s*(w?104:122),s*59,207,331,4),R(131,s*(w?104:124),s*59,207,313,4),R(160,s*(w?102:119),s*59,207,302,6),R(w?170:180,s*(w?91:110),s*59,208,w?299:298,6),R(w?178:194,s*88,s*59,209,w?297:294,5),R(204,s*83,s*58,216,291,4),R(222,s*83,s*57,226,290,3)]));return o};
 {const g=G0(),A=o=>g.attach(o);head(1).forEach(A);A(S([0,1].map(t=>[[-37.4,246],[38,246],[38,276],[-37.4,276]].map(([x,y])=>[x,y,211+t*(rear(y)-211)]))));for(const x of [30,-30])A(F(cyl(1.7,.2,blk,14),x,254,211.1));for(const x of [30,-30])A(G(cyl(1.7,.2,blk,14),-x,254,345));colm(1).forEach(A);
  A(side([[245,62],[245,150,8],[252,168,8],[298,168,4],[322,62]],106,96));for(const y of [150,92])A(F(cyl(1.9,.2,blk,14),83,y,207));P('col',g,{zoom:12})}
 {const g=G0(),A=o=>g.attach(o);A(onT(rb(39,76,1,2,key,.2),0,276,284));const o=k.ext(rp([[-6,277],[6,277],[13,281.6],[13,285.4],[4.5,285.4],[4.5,283],[-4.5,283],[-4.5,285.4],[-13,285.4],[-13,281.6]]),73.5*U,dark,.2*U);A(F(o,0,0,321));P('shoe',g,{zoom:5})}

 /* ---------- bars ---------- */
 const bar=s=>{const o=[],A=x=>(o.push(x),x),X=s*118,c=(r,a,b,m)=>A(F(cyl(r,b-a,m,44),X,115,b));c(13,88,206,gripM);c(13.4,86,89.5,key);c(13.4,204,207.5,key);c(11.6,30,270,body);
  A(side([[30,96,4],[30,128,5],[34,131,4],[86,131,1],[86,103,2],[82,102,3],[80,90,3],[34,90,4]],s*128,s*98));A(side([[32,104,8],[32,124,8],[66,124,10],[66,106,10]],s*131.4,s*120,key));A(sx(txt('JVC',7.6,{w:800}),s*131.6,114.6,48,s));return o};
 {const g=G0(),A=o=>g.attach(o);bar(1).forEach(A);A(side([[236,99],[236,131],[274,131,6],[274,100,6]],131,101));A(side([[243,94,8],[243,138,8],[280,138,16],[289,128,12],[289,102,12],[280,92,12]],108,100,front));for(const y of [139,99]){A(side([[215,y-5],[215,y+7],[234,y+7],[234,y-5]],110,102,key));A(sx(screw(3),110,y+1,219))}P('barl',g,{zoom:8})}

 /* ---------- door, right part of the unit ---------- */
 const list=[],reg=(id,o,opt)=>list.push([id,o,opt]);
 {const g=G0(),A=o=>g.attach(o);head(-1).forEach(A);colm(-1).forEach(A);
  A(side([[20,36,3],[18,120,8],[28,134,8],[68,134,8],[86,124,3],[86,104,2],[99,36]],-104,-62));A(side([[36,48,4],[33,88,4],[84,88,3],[84,60,3],[78,50,3]],-111,-100,front));A(F(rb(34,58,1.2,5,front,.3),-83,92,17.6));for(const y of [109,84])A(F(cyl(2,.3,blk,14),-82,y,16.2));
  A(S([R(34,-97,-62,82,322,3),R(40,-101,-62,82,326,3),R(58,-103,-62,82,328,4),R(62,-100,-62,84,326,3)]));A(side([[96,36,5],[96,62,5],[196,62,5],[200,36,5]],-108,-98,front));
  A(side([[226,99,8],[222,134,8],[282,134,10],[290,99,8]],-130.6,-119,key));reg('door',g,{zoom:12})}
 {const g=G0();g.attach(sx(ring(10,8,1.2,dark),-87,258,232,-1));g.attach(sx(coin(),-86.4,258,232,-1));g.rotation.z=0;reg('scr1',g,{zoom:4})}
 {const g=G0();g.attach(sx(coin(),-104,28+8,60,-1));reg('scr2',g,{zoom:4})}
 {const g=G0();bar(-1).forEach(o=>g.attach(o));reg('barr',g,{zoom:8})}
 {const g=G0();g.attach(G(rb(41,47,7,9,front,1),92,87,326));g.attach(G(cyl(1.4,.2,blk,12),88,71,334.2));reg('cap',g,{zoom:5})}
 {const D=G0(),W=G0();W.position.set(-95*U,30*U,0);for(const [,g] of list){const c=g.clone();D.add(c)}root.updateMatrixWorld(true);W.attach(D);W.rotation.z=PI*.52;k.extra('open',W);for(const [,g] of list)k.extra('open',g,true);for(const [i,g,o] of list)P(i,g,o);const h=k.group(null,0,0,0);W.attach(h)}

 /* ---------- rear loop and strap ---------- */
 {const g=G0(),A=o=>g.attach(o);const out=(e)=>[[79-e,316],[64-e,384-e,3],[52,400-e,14],[-52,400-e,14],[-64+e,384-e,3],[-79+e,316]],inn=[[55,316],[55,380,8],[-55,380,8],[-55,316]];
  const sh=(e)=>rp([[79-e,316],[66-e,382,6],[56,400-e,14],[-56,400-e,14],[-66+e,382,6],[-79+e,316],[-55,316],[-55,379,8],[55,379,8],[55,316]]);const o=k.ext(sh(0),30*U,body,.8*U),q=new T.Group;o.rotation.x=-PI/2;o.position.y=10*U;q.add(o);root.add(q);
  q.traverse(m=>{if(m.isMesh){const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const z=p.getY(i)/U,h=p.getZ(i)/U;if(h>5)p.setZ(i,(h/30*(36-(z-316)/84*12-0))*U)}p.needsUpdate=true;m.geometry.computeVertexNormals();m.material=m.material.clone();m.material.side=T.DoubleSide}});A(q);
  for(const x of [-32,0,32])A(onT(rb(1.4,18,.4,.3,dark,0),x,34.3,390));P('loop',g,{zoom:8})}
 {const g=G0(),o=k.ext((()=>{const s=rrect(-72,28,20,30,8);s.holes.push(rrect(-72,28,17,27,6.6,PT()));return s})(),22*U,DK('#0b0b0c',.95),.2*U);const q=new T.Group;q.add(o);q.rotation.y=-.18;q.position.set(1*U,0,-392*U);root.add(q);g.attach(q);P('strap',g,{zoom:5})}

 /* ---------- bottom ---------- */
 const B=(o,x,z,y=0)=>place(bot,o,x,y,z);
 {const g=G0(),A=o=>g.attach(o);for(const z of [107.45,139.45,177.45,209.45,241.45,273.45]){A(B(ring(5.2,3.6,.4,met),0,z));A(B(cyl(3.6,.2,blk,24),0,z))}for(const z of [123.45,155.45,193.45,225.45,257.45]){A(B(ring(3.2,2,.4,met),0,z));A(B(cyl(2,.2,blk,20),0,z))}P('holes',g,{zoom:7})}
 {const g=G0(),A=o=>g.attach(o);for(const z of [115,195,275]){const o=new T.Group;o.add(ring(9,4.4,1.6,rub));put(o,screw(4));A(B(o,-29,z));A(B(screw(3.6),29,z,-.4))}for(const [a,b] of [[27,122],[125.5,228],[231,310]])A(B(k.frame((b-a)*0+38*U,(b-a)*U,.5*U,1.4*U,.15*U,key),33,(a+b)/2));A(B(rb(24,31,.2,.6,DK('#2b2d2f',.6),0),-61,280));P('foot',g,{zoom:9})}
 return root;
}
