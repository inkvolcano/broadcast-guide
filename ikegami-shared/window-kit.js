/* Program windows as flat models. The device is software, so the model is the window itself: a thin plate with the buttons a little raised.
   WindowKit(k, q, w, h): positions in pixels of the manual's picture, x to the right and y down; q units per pixel; the window is centered. */
window.WindowKit=(k,q,w,h)=>{
 const T=k.T,F=k.face(null,'left'),M=c=>k.mat(c,{roughness:1,metalness:0}),at=(o,x,y,z=0,p=F)=>p==F?k.put(F,o,(x-w/2)*q,(h/2-y)*q,z*q):k.put(p,o,x*q,-y*q,z*q);
 /* plate from corner to corner */
 const box=(x0,y0,x1,y1,c,o={})=>at(k.rbox((x1-x0)*q,(y1-y0)*q,(o.d||4)*q,Math.min(o.r??3,(x1-x0)/2.2,(y1-y0)/2.2)*q,M(c),.004),(x0+x1)/2,(y0+y1)/2,o.z||0,o.p);
 const tx=(s,x,y,h,c='#ffffff',o={})=>{const m=k.text(s,{h:h*q,w:o.w||600,color:c,align:o.align});if(o.fw){m.geometry.computeBoundingBox();const b=m.geometry.boundingBox,a=(b.max.x-b.min.x)/q;if(a>o.fw)m.scale.x=o.fw/a}return at(m,x,y,o.z||0,o.p)};/* fw: greatest width in pixels */
 const line=(x0,y0,x1,y1,c,z=0,p)=>box(Math.min(x0,x1)-2,Math.min(y0,y1)-2,Math.max(x0,x1)+2,Math.max(y0,y1)+2,c,{z,d:1.5,r:.5,p});
 const poly=(pts,c,d,z,p)=>{const s=k.shape(pts.map(([x,y])=>p?[x*q,-y*q]:[(x-w/2)*q,(h/2-y)*q]).reverse());return k.put(p||F,k.ext(s,d*q,M(c),0),0,0,z*q)};
 const g=(x,y)=>at(new T.Group,x,y,0);
 const part=(id,o,opt={})=>k.part(id,o,opt);
 return {T,F,M,at,box,tx,line,poly,g,part,q,w,h};
};
