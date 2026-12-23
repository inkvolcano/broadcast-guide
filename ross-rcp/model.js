/* Ross RCP-ME, RCP-QE18 and RCP-QE36 router control panels. Drawn in millimetres and scaled by RCP.S: 1 unit = 40 mm.
   Width 19 inch = 482.6 mm, height 43.2 mm (manuals, pages 17 and 18), depth 44 mm (Ultricore brochure, pages 22 and 23).
   Front positions: measured in Ross's product photos, with the four ear slots as the known points; checked against Figure 1 (RCP-ME, page 15)
   and Figures 1 to 3 (RCP-QE, page 15). Rear: Figure 6 (RCP-ME, page 16) and Figure 4 (RCP-QE, page 17). */
const RCP={S:1/40,H:43.2,D:44,BW:444.8,
 meX:i=>-199.3+17.17*i,meY:r=>r?-8.6:8.7,           /* 20 columns, 2 rows */
 fnX:i=>-212.7+17.2*i,fnY:r=>r?-8.8:7.8,            /* 4 columns, 2 rows */
 qeX:i=>-128.8+19.72*i,qeY:r=>r?-9.1:9.1};          /* 18 columns, 2 rows */
window.RCP_BUILD=(k,id)=>{
 const T=k.T,{H,D,BW}=RCP,root=k.group(null,0,0,0),up=Math.PI/2,zF=D/2,zR=-D/2,ME=id=='me',HOLE='#040505',CAP='#74797b';root.scale.setScalar(RCP.S);
 const BLK=k.mat('#0a0b0c',{metalness:0,roughness:.9}),EAR=k.mat('#070809',{metalness:0,roughness:.9}),BACK=k.mat('#8f9394',{metalness:.1,roughness:.65}),MET=k.mat('#9aa0a2',{metalness:.7,roughness:.35}),FR=k.mat('#17181a',{metalness:0,roughness:.5});
 const P=(id,p,o,x=0,y=0,z=0,opt={})=>k.part(id,k.put(p,o,x,y,z),opt);
 const ink=(w,h,draw,ppm=16)=>{const c=document.createElement('canvas');c.width=Math.min(4096,Math.round(w*ppm));const s=c.width/w;c.height=Math.round(h*s);const g=c.getContext('2d');g.scale(s,s);g.textBaseline='middle';draw(g,(t,x,y,z,col='#f2f3f3',wt=700,al='left')=>{g.save();g.translate(x,y);g.scale(z/28,z/28);g.font=wt+' 40px Barlow,Arial,sans-serif';g.textAlign=al;g.fillStyle=col;g.fillText(t,0,0);const q=g.measureText(t).width*z/28;g.restore();return q});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};
 const lin=c=>new T.Color(c).convertSRGBToLinear();

 /* ---- housing: folded front sheet with rounded edges at the top and the bottom ---- */
 {const s=new T.Shape,r=2.4,a=H/2;s.moveTo(-zF,-a);s.lineTo(-zR-1,-a);s.lineTo(-zR-1,a);s.lineTo(-zF,a);s.moveTo(-zF+r,-a);
  const q=new T.Shape;q.moveTo(zR+1,-a);q.lineTo(zF-r,-a);q.absarc(zF-r,-a+r,r,-up,0,false);q.lineTo(zF,a-r);q.absarc(zF-r,a-r,r,0,up,false);q.lineTo(zR+1,a);q.closePath();
  const g=new T.ExtrudeGeometry(q,{depth:BW,bevelEnabled:false,curveSegments:10}),m=k.mesh(g,BLK);m.rotation.y=-up;m.position.x=BW/2;const h=new T.Group;h.add(m);k.part('case',k.put(root,h,0,0,0),{at:[60,H/2,0],n:[0,1,0]})}
 /* ears, a little behind the front, with the small slot at the fold */
 for(const s of [-1,1]){const x0=BW/2-1,x1=241.3,c=2.2,q=new T.Shape,a=H/2;q.moveTo(x0,-a);q.lineTo(x1-c,-a);q.lineTo(x1,-a+c);q.lineTo(x1,a-c);q.lineTo(x1-c,a);q.lineTo(x0,a);q.closePath();
  for(const y of [-15.9,15.9]){const h=new T.Path,cx=233.4,w=1.4,r=3.3;h.moveTo(cx-w,y-r);h.absarc(cx+w,y,r,-up,up,false);h.absarc(cx-w,y,r,up,up*3,false);q.holes.push(h)}
  const e=k.ext(q,1.6,EAR,.15);if(s<0){e.scale.x=-1;e.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.side=T.DoubleSide}})}k.part('ears',k.put(root,e,0,0,zF-4.8),{at:[s*231,0,1.8]});
  k.put(root,k.box(1,7.6,2,HOLE),s*(BW/2-.2),0,zF-1.6)}

 /* ---- printing ---- */
 const L=BW/2;k.put(root,ink(BW,H,(g,t)=>{const x=v=>v+L,y=v=>H/2-v;
  let w=t('Ultri',x(-219.6),y(17.5),3,undefined,800);w+=t('core',x(-219.6)+w,y(17.5),3,undefined,400);
  if(ME){t('RCP',x(-219.6)+w+1.6,y(17.5),3,undefined,800);t('RCP-ME',x(-219.6),y(-18),2.9,undefined,800);t('ROSS',x(213.5),y(-15.6),3.9,undefined,800,'right')}
  else{t(id=='qe18'?'RCP-QE18':'RCP-QE36',x(-219.6)+w+1.6,y(17.5),3,undefined,800);t('ROSS',x(-219.4),y(-19.2),2.9,undefined,800)}},9),0,0,zF+.05);

 /* ---- button caps: rounded square with bulging sides and a shallow round dish on top ---- */
 const cap=(()=>{const N=56,w=6.85,z=6.4,ring=(h,s,n=4.6)=>{const o=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,c=Math.cos(a),q=Math.sin(a),r=s/Math.pow(Math.abs(c)**n+Math.abs(q)**n,1/n);o.push([r*c,r*q,h])}return o},
  A=[ring(0,w),ring(z-2.2,w-.25),ring(z-1,w-.55),ring(z-.3,w-1.05),ring(z,w-1.7,4.2),ring(z-.05,w-2.2,3),ring(z-.55,w-3.4,2),ring(z-1,w-5.2,2)],v=[],ix=[];
  A.forEach(r=>r.forEach(p=>v.push(...p)));v.push(0,0,z-1.15);for(let j=0;j<A.length-1;j++)for(let i=0;i<N;i++){const e=(i+1)%N,a=j*N;ix.push(a+i,a+e,a+N+e,a+i,a+N+e,a+N+i)}
  const l=(A.length-1)*N;for(let i=0;i<N;i++)ix.push(l+i,l+(i+1)%N,A.length*N);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g})();
 const hole=k.rbox(14.6,14.6,.5,3.2,HOLE,.05).geometry,lit=[];
 /* f = how to read the state of button n. Printed inserts are drawn only when the working panel gives them. */
 const button=(par,x,y,read)=>{const g=k.group(par,x,y,zF),mat=new T.MeshStandardMaterial({color:lin(CAP),roughness:.42,metalness:0,emissive:lin('#000000')}),c=new T.Mesh(cap,mat);c.castShadow=true;const h=new T.Mesh(hole,FR);h.position.z=-.3;g.add(h);g.add(c);
  const s=k.screen(9.4,9.4,96,(q,w,hh,st)=>{const r=read(st)||{};q.clearRect(0,0,w,hh);const M=c.material;M.color.copy(lin(r.c||CAP)).multiplyScalar(r.c?.3:1);M.emissive.copy(lin(r.c||'#000000')).multiplyScalar(.45)
   const l=(r.t||'').split('\n');if(!r.t)return;q.fillStyle='#17191a';q.textAlign='center';q.textBaseline='middle';const n=Math.max(...l.map(a=>a.length)),z=Math.min(w*.4,w*1.65/n);l.forEach((a,i)=>{q.font='700 '+z+'px "Barlow Semi Condensed",Arial';q.fillText(a,w/2,hh/2+(i-(l.length-1)/2)*z*1.02)})});
  s.traverse(m=>{if(m.isMesh){m.material.transparent=true;m.material.depthWrite=false;m.material.polygonOffset=true;m.material.polygonOffsetFactor=-4}});k.put(g,s,0,0,6.55);return g};

 if(ME){
  for(const r of [0,1]){const g=k.group(root,0,0,0);for(let i=0;i<20;i++)button(g,RCP.meX(i),RCP.meY(r),st=>st?.k?.[r*20+i]);k.part(r?'dst':'src',g,{at:[RCP.meX(9),RCP.meY(r),zF+7],zoom:5})}
  /* display: a window of 65 x 19 mm, 16 characters x 2 lines */
  const w=65,h=19,g=k.group(root,172.6,-.4,zF);g.add(k.frame(w+1.6,h+1.6,.8,.5,.5,'#101112'));
  k.put(g,k.screen(w,h,1100,(c,cw,ch,st)=>{const l=st?.l||['  SRC: Src1','  DST: Dest1'],i=st?.i||{};const gr=c.createLinearGradient(0,0,0,ch);gr.addColorStop(0,'#4fae2e');gr.addColorStop(1,'#64c436');c.fillStyle=gr;c.fillRect(0,0,cw,ch);const u=cw/16.6;c.textAlign='center';c.textBaseline='middle';
   for(const r of [0,1])for(let n=0;n<16;n++){const a=(l[r]||'')[n]||' ',x=u*(n+.8),y=ch*(r?.72:.29),B=i.b&&r&&n==1;c.fillStyle='rgba(10,40,8,.055)';c.fillRect(x-u*.42,y-ch*.19,u*.84,ch*.38);if(B){c.fillStyle='#0d2a0c';c.fillRect(x-u*.45,y-ch*.19,u*.9,ch*.38)}c.fillStyle=B?'#5cbc33':'#0d2a0c';c.font='700 '+ch*.36+'px "Courier New",monospace';const q=B?'B':r==0&&n==0&&i.c?i.c:r&&n==0&&i.l?'L':a;c.fillText(q,x,y+ch*.012)}}),0,0,.2);
  k.part('lcd',g,{at:[0,0,1],zoom:4});
 }else{
  /* eight function buttons */
  for(let n=0;n<8;n++){const g=k.group(root,0,0,0),x=RCP.fnX(n%4),y=RCP.fnY(n>3);button(g,x,y,st=>st?.f?.[n]);k.part('fn'+(n+1),g,{at:[x,y,zF+7],zoom:4,press:1})}
  /* LCD buttons */
  const rows=id=='qe36'?2:1,x0=RCP.qeX(0)-9.9,x1=RCP.qeX(17)+9.9;
  const DEF=(r,i)=>id=='qe36'?(r?['#7fcc28','Outpt\n'+(i+1)]:['#ed1c24','Input\n'+(i+1)]):i<9?['#7fcc28','Outpt\n'+(i+1)]:['#ed1c24','Input\n'+(i-8)];
  const hs=k.box(19.4,17.7,.6,HOLE).geometry,HB=k.mat('#0c0d0f',{metalness:0,roughness:.45});
  /* cap with sloping rim around the window */
  const rim=(()=>{const b=k.plate([[-9.3,-8.3],[9.3,-8.3],[9.3,8.3],[-9.3,8.3]],4.6,HB,.9);return b})();
  const grp={};for(let r=0;r<rows;r++)for(let i=0;i<18;i++){const pid=id=='qe36'?(r?'lout':'lin'):i<9?'lout':'lin',g=grp[pid]??=k.group(root,0,0,0),q=k.group(g,RCP.qeX(i),RCP.qeY(r),zF);
   const h=new T.Mesh(hs,FR);h.position.z=-.2;q.add(h);q.add(rim.clone());k.put(q,k.frame(16,12.7,.35,.5,.25,'#0b0c0d'),0,0,4.55);
   k.put(q,k.screen(15.5,12.2,190,(c,w,hh,st)=>{const s=st?.q?.[r*18+i],d=DEF(r,i),bg=s?s.c:d[0],t=s?s.t:d[1],fg=s?.v?bg:'#141412',b=s?.v?'#22261f':bg;c.fillStyle=b;c.fillRect(0,0,w,hh);const gr=c.createRadialGradient(w/2,hh/2,w*.1,w/2,hh/2,w*.75);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(1,'rgba(0,0,0,.16)');c.fillStyle=gr;c.fillRect(0,0,w,hh);if(!t&&!s?.g)return;c.fillStyle=fg;c.textAlign='left';c.textBaseline='middle';const l=(t||'').split('\n');c.font='700 '+hh*.31+'px "Courier New",monospace';l.forEach((a,n)=>c.fillText(a,w*.08,hh*(.27+n*.36),w*.86));RCP.icon(c,s?.g,w,hh,fg,b)}),0,0,4.62)}
  for(const p in grp){const o=p=='lout',c=id=='qe36'?8:o?4:13;k.part(p,grp[p],{at:[RCP.qeX(c),RCP.qeY(id=='qe36'&&o?1:0),zF+5],zoom:5})}
  if(id=='qe18')k.part('blank',k.put(root,k.box(354,16,.2,BLK),RCP.qeX(8.5),RCP.qeY(1),zF),{at:[0,0,.3]});
 }

 /* ---- rear, from the drawing ---- */
 const R=k.group(root,0,0,zR);R.rotation.y=Math.PI;const X=x=>(x-1089.5)*.2448,Y=y=>(169-y)*.2448;
 k.part('back',k.put(R,k.box(BW-1,H-1,1,BACK),0,0,-.5),{at:[90,0,.6]});
 {const g=k.group(R,X(341),Y(169),0);g.add(k.ring(4,3.3,.5,MET));k.put(g,k.cyl(3.3,.2,HOLE,{seg:32}),0,0,0);k.put(g,k.ring(2.8,2.35,.4,'#1c1e20'),0,0,.1);k.put(g,k.cyl(.95,.6,MET,{seg:16}),0,0,.2);k.part('dc',g,{at:[0,0,1]})}
 {const g=k.group(R,X(800),Y(157),0);g.add(k.frame(13.2,11.9,1.5,.5,.6,MET));k.put(g,k.box(10.6,8,.2,HOLE),0,.4,.1);k.put(g,k.box(4.6,2.2,.2,HOLE),0,-4.2,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,2.8,.2,'#d2ad55'),-3.6+i*1.02,2.8,.2);for(const s of [-1,1])k.put(g,k.box(2.4,1.5,.3,'#e3e6e6'),s*4.4,-3.9,.4);k.part('eth',g,{at:[0,0,1]})}
 k.put(R,ink(BW,H,(g,t)=>{const x=v=>X(v)+BW/2,y=v=>H/2-Y(v),c='#141617';t('+5V',x(310),y(197),3,c,500,'center');t('-',x(383),y(196),4.4,c,700,'center');t('ETHERNET',x(800),y(194),2.9,c,500,'center');t('ROSS',x(970),y(130),6.4,c,800,'center');
  g.strokeStyle=c;g.lineWidth=.8;g.beginPath();g.arc(x(356),y(198),2,-2.2,2.2);g.stroke();g.beginPath();g.moveTo(x(340),y(198));g.lineTo(x(356),y(198));g.stroke();g.fillStyle=c;g.beginPath();g.arc(x(356),y(198),.85,0,7);g.fill()},9),0,0,.06);
};
/* the small signs on the LCD buttons, RCP-QE manual page 17 */
RCP.icon=(c,n,w,h,fg,bg)=>{if(!n)return;c.save();c.fillStyle=c.strokeStyle=fg;c.lineWidth=h*.03;const x=w*.86,y=h*.8;
 const box=(t,yy)=>{c.fillRect(x-h*.11,yy-h*.11,h*.22,h*.22);if(t){c.fillStyle=bg;c.font='700 '+h*.2+'px "Courier New",monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,yy)}};
 if(n=='step'){c.fillRect(x-h*.1,y-h*.09,h*.025,h*.18);c.beginPath();c.moveTo(x-h*.045,y-h*.1);c.lineTo(x+h*.07,y);c.lineTo(x-h*.045,y+h*.1);c.fill()}
 if(n=='warn')box('B',y);if(n=='res')box('R',h*.55);
 if(n=='xpt'){c.beginPath();c.arc(x,y,h*.06,0,7);c.moveTo(x,y-h*.14);c.lineTo(x,y-h*.06);c.moveTo(x,y+h*.06);c.lineTo(x,y+h*.14);c.stroke()}
 if(n=='lockme'||n=='lock'){const yy=h*.28;c.beginPath();c.arc(x,yy-h*.1,h*.07,Math.PI,0);c.stroke();box(n=='lockme'?'L':'',yy)}
 if(n=='nav'){c.fillRect(x-h*.04,y-h*.16,h*.08,h*.14);c.beginPath();c.moveTo(x-h*.12,y-h*.03);c.lineTo(x+h*.12,y-h*.03);c.lineTo(x,y+h*.14);c.fill()}c.restore()};
