/* Pocket UltraScope: only what the drawing shows. The thickness and the USB socket are not pictured anywhere. */
const US_POCKET=m=>k=>{
 const T=THREE,M=.085,u=2.7434,b=BM(k,M/u),root=k.group(null,0,0,0),mt=(c,o={})=>k.mat(c,{roughness:.6,metalness:.1,envMapIntensity:.4,...o}),C=mt('#606161'),bk=mt('#0c0d0e'),dk=new T.MeshBasicMaterial({color:'#111'});
 const A=k.group(root,0,0,0),q=k.rbox?k.rbox(m.W*M,m.H*M,m.D*M,.6*M,C,.2*M):k.box(m.W*M,m.H*M,m.D*M,C);q.position.set(0,0,0);if(k.rbox){q.geometry.computeBoundingBox();const c=new T.Vector3;q.geometry.boundingBox.getCenter(c);q.geometry.translate(-c.x,-c.y,-c.z)}A.add(q);k.part('case',A,{zoom:9});
 const R=k.group(k.face(root,'rear',0,0,0),0,0,m.W/2*M),F=k.group(k.face(root,'front',0,0,0),0,0,m.W/2*M),g=b.bncs([[0,0]],.95);k.put(R,g,0,0,-1.4*M);k.part('psdi',g,{zoom:3});
 const s=k.group(F,0,0,0);k.put(s,k.box(13*M,6*M,.1*M,bk),0,0,.03*M);k.part('pusb',s,{zoom:3});
 const t=k.group(k.face(root,'top',0,0,0),0,0,(m.H/2+.2)*M),X=x=>(x-963)*.246*M,put=(o,x,r)=>{k.put(t,o,X(x),0,.02*M);if(r)o.rotation.z=-Math.PI/2};
 put(k.text('Pocket UltraScope',{h:4.6*M,w:700,color:'#111'}),1044);put(k.text('SDI IN',{h:1.7*M,w:600,color:'#111'}),1177,1);put(k.mesh(new T.PlaneGeometry(.2*M,22*M),dk),933);
 /* SuperSpeed sign, simplified to its letters and trident */
 {const o=new T.Group;const a=k.text('SS',{h:2*M,w:700,color:'#111'});k.put(o,a,-2.4*M,0,0);const l=(x,y,w,h)=>k.put(o,k.mesh(new T.PlaneGeometry(w*M,h*M),dk),x*M,y*M,0);l(1.6,0,5,.3);l(2.3,.7,.3,1.2);l(3,-.7,.3,1.2);const c=k.mesh(new T.CircleGeometry(.5*M,14),dk);k.put(o,c,-.7*M,0,0);put(o,751,1)}
};
