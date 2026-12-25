// AJA Pak Dock, PAK Dock Pro and KiStor Dock, 3D models, sizes in mm. Measured with a camera fit in AJA's photos: Pak Dock front (Markertek) and back (thunderbolttechnology.net),
// KiStor Dock front (Markertek) and back (manual p. 3), PAK Dock Pro and PAK module (manual p. 1, 4 and 5). Scale: the size of the Pro in its manual, and the KiStor module in the Ki Pro guide.
// x from the left as seen from the front, y up from the bottom of the case, z from the front edge to the back.
const DOCK_BUILD=id=>k=>{
 const s=.06,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,u=P.u,{rb,cy,bx,rg,pl,HOLE,NI,NI2,put}=P,G=()=>new T.Group,BLUE='#0d9fdc',root=k.group(null,0,0,0);
 const [W,D,H]={pak:[61,94,26],pro:[60,110,15],ki:[131,100.5,41.4]}[id],part=(i,g,q={})=>k.part(i,g,{zoom:4.5,...q});
 const at=(o,x,y,z,p=root)=>put(p,o,x-W/2,y-H/2,D/2-z);
 const mat=(c,r=.55)=>{const m=P.paint(c,r);m.side=T.DoubleSide;return m},coat=mat('#1c1d1f'),lip=mat('#17181a',.6),mod=mat('#1d1e20',.6),mod2=mat('#141517',.7);
 // flat-shaded mesh from quads and triangles in case coordinates
 const mesh=(F,m)=>{const v=[],q=p=>v.push(u(p[0]-W/2),u(p[1]-H/2),u(D/2-p[2]));for(const f of F)for(let i=1;i<f.length-1;i++){q(f[0]);q(f[i]);q(f[i+1])}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return k.mesh(g,m)};
 // solid from a side outline [z,y] between two x values
 const side=(o,x0,x1,m)=>{const F=[];o.forEach((a,i)=>{const b=o[(i+1)%o.length];F.push([[x0,a[1],a[0]],[x1,a[1],a[0]],[x1,b[1],b[0]],[x0,b[1],b[0]]])});F.push(...tri(o).flatMap(t=>[x0,x1].map(x=>t.map(p=>[x,p[1],p[0]]))));return mesh(F,m)};
 const tri=o=>T.ShapeUtils.triangulateShape(o.map(p=>new T.Vector2(p[0],p[1])),[]).map(t=>t.map(i=>o[i]));
 // folded shell: an upside-down U (outer and inner line), front edge cut by zf(y)
 const shell=(O,I,zf,m,x0=0,z1=D)=>{const F=[],n=O.length,f=p=>[p[0],p[1],zf(p[1])],b=p=>[p[0],p[1],z1];for(let i=0;i<n-1;i++)F.push([f(O[i]),f(O[i+1]),b(O[i+1]),b(O[i])],[f(I[i]),f(I[i+1]),b(I[i+1]),b(I[i])],[f(O[i]),f(O[i+1]),f(I[i+1]),f(I[i])],[b(O[i]),b(O[i+1]),b(I[i+1]),b(I[i])]);for(const i of [0,n-1])F.push([f(O[i]),b(O[i]),b(I[i]),f(I[i])]);return mesh(F,m)};
 const U=(d,r,ys,y0=0)=>{const a=d,h=H-d,o=[];for(const y of ys)o.push([a,Math.max(y0,y)]);for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;o.push([a+r-r*Math.cos(t),h-r+r*Math.sin(t)])}for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;o.push([W-a-r+r*Math.sin(t),h-r+r*Math.cos(t)])}for(const y of [...ys].reverse())o.push([W-a,Math.max(y0,y)]);return o};
 const flatTop=(o,x,y,z)=>{const g=G();g.rotation.x=-Math.PI/2;g.add(o);at(g,x,y,z);return g};
 const cross=(r,c='#08090a')=>{const g=G(),m=P.dk(c,.6);g.add(bx(r*1.2,r*.3,.1,m));g.add(bx(r*.3,r*1.2,.1,m));return g},scr=(r=2.7)=>{const g=G();g.add(rg(r+.35,r,.1,P.dk('#0b0b0c')));g.add(cy(r,.25,P.dk('#2b2c2f',.4)));put(g,cross(r),0,0,.25);return g};
 const onSide=(o,sx,y,z)=>{const g=G();g.rotation.y=sx*Math.PI/2;g.add(o);at(g,sx>0?W+.02:-.02,y,z)};
 const B=k.face(root,'right',0,0,u(-D/2)),bk=(o,x,y,z=0)=>put(B,o,x-W/2,y-H/2,z);
 const foot=(x,z,r=4.5,h=1.6)=>{const g=G();g.rotation.x=Math.PI/2;g.add(cy(r,h,P.dk('#0c0c0d',.8),{top:r*.93}));at(g,x,0,z)};
 // 12 V socket and USB 3.0 Micro-B socket
 const dc=()=>{const g=G();g.add(rb(8.4,13,.06,.2,HOLE));g.add(P.holed(P.rr(7.9,12.6,.2),[AJAParts.rr(5.7,5.7,2.8,0,2.2)],.14,P.dk('#111214',.5),.03));put(g,cy(2.9,.03,HOLE),0,2.2,.02);put(g,cy(.95,.12,NI,{top:.7}),0,2.2,.03);return g};
 const mub=()=>{const g=G(),f=(w,h,c)=>[[-w/2+.4,h/2],[-w/2,h/2-.4],[-w/2,-h/2+c*.8],[-w/2+c*1.5,-h/2],[w/2-.4,-h/2],[w/2,-h/2+.4],[w/2,h/2-.4],[w/2-.4,h/2]];g.add(pl(f(13.6,4.1,1.5),.05,HOLE));g.add(P.holed(f(12.9,3.3,1.35),[f(12.3,2.7,1.2)],.3,NI,.05));put(g,bx(10,.7,.22,P.dk('#232427',.5)),.7,.15,.05);return g};
 const lab=(t,h,x,y,w=600)=>bk(P.flat(P.text(t,h,{color:'#e9ebec',w})),x,y,.06);
 // ---- PAK module: 54 x 107.4 x 9 mm, status light on the outer end. Origin: middle of the outer end, bottom
 const pak=g=>{const w=54,L=107.4,h=9,c=2.5,c2=1.7,n=14,a=w/2,F=[];
  // outline with a finger notch in both sides, near the outer end
  const ol=(d=0)=>{const o=[[-a+1.2+d,0],[-a+d,1.2],[-a+d,3.6]];for(let i=0;i<=6;i++){const t=i/6*Math.PI;o.push([-a+d+1.5*Math.sin(t),7.2-3.6*Math.cos(t)])}o.push([-a+d,L],[a-d,L]);for(let i=6;i>=0;i--){const t=i/6*Math.PI;o.push([a-d-1.5*Math.sin(t),7.2-3.6*Math.cos(t)])}o.push([a-d,3.6],[a-d,1.2],[a-1.2-d,0]);return o};
  const v=[],V=(p,y)=>v.push(u(p[0]),u(y),u(-p[1])),lay=(A,ya,Bb,yb)=>A.forEach((p,i)=>{const j=(i+1)%A.length;V(p,ya);V(A[j],ya);V(Bb[j],yb);V(p,ya);V(Bb[j],yb);V(Bb[i],yb)}),cap=(A,y)=>T.ShapeUtils.triangulateShape(A.map(p=>new T.Vector2(...p)),[]).forEach(t=>t.forEach(i=>V(A[i],y)));
  const O=ol(),I=ol(.35),C=ol(c);cap(O,0);lay(O,0,O,h/2-.12);lay(O,h/2-.12,I,h/2-.12);lay(I,h/2-.12,I,h/2+.12);lay(I,h/2+.12,O,h/2+.12);lay(O,h/2+.12,O,h-c2);lay(O,h-c2,C,h);cap(C,h);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.computeVertexNormals();g.add(k.mesh(q,mod));
  const t=G();t.rotation.x=-Math.PI/2;t.position.y=u(h);g.add(t);const gr=(x,z0,z1)=>put(t,rb(.95,z1-z0,.04,.45,HOLE),x,(z0+z1)/2,0);
  for(let i=0;i<n;i++){const x=-22.8+i*3.5;if(x>-15.5&&x<17){gr(x,2.6,7.2);gr(x,18.4,L-2)}else if(Math.abs(Math.abs(x)-22)<2)gr(x,2.6,L-(x<0?17:17));else gr(x,2.6,L-2)}
  for(const [x,z] of [[-12.6,4.3],[14.2,4.2],[-22.1,93],[22.3,93]])put(t,scr(2.3),x,z,.04);
  put(t,AJA_LOGO(k,P,30,{c:BLUE,r:BLUE}),.8,12.4,.12);t.children[t.children.length-1].rotation.z=Math.PI;
  // outer end: label area and light
  const e=G();g.add(e);put(e,rb(43,6.6,.05,.2,mod2),-4.6,h/2-.1,.02);put(e,rg(2.5,2,.12,HOLE),21,3.9,.02);const m=P.ink('#33463a'),l=P.flat(cy(2,.5,m,{top:1.5}));put(e,l,21,3.9,.02);m.color.set('#2fd12c').convertSRGBToLinear();return g};
 // ---- KiStor module, as in the Ki Pro guide: 124.9 x 22.5 x 92 mm
 const kist=g=>{const w=124.9,h=22.5,gr=.95,hh=h/2-gr,arc=(x,y,r,a,b,n=6)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+r*Math.sin(t)]}),half=t=>{const a=w/2,o=t>0?[[-a,0],[a,0],...arc(a-3,hh-3,3,0,90),...arc(-a+3,hh-3,3,90,180)]:[[a,hh],[-a,hh],...arc(-a+3,3,3,180,270),...arc(a-3,3,3,270,360)];return pl(o,92,mod,.6)};
  put(g,half(1),0,h/2+gr,-92);put(g,half(-1),0,0,-92);put(g,bx(w-2.6,2.2,88,P.dk('#0b0c0d',.7)),0,h/2,-46);const t=G();t.rotation.x=-Math.PI/2;put(g,t,0,h,0);put(t,rb(113,71.6,.06,1.6,HOLE),0,44.5,.01);const rib=P.paint('#26282b',.55);for(let i=0;i<7;i++){put(t,bx(111,2.4,.7,rib),0,12.1+i*4.2,.05);put(t,bx(111,2.4,.7,rib),0,54.6+i*3.95,.05)}put(t,bx(111,9.6,.7,rib),0,46,.05);return g};
 const M=G();
 if(id=='pro'){
  // extruded case with cut corners, open at the front; three grooves in both sides
  const c=2.2,wl=2.4,gz=[[34.2,37.6],[41.8,45.2],[50.9,54.3]],O=[[0,0],[0,H-c],[c,H],[W-c,H],[W,H-c],[W,0]],I=[[wl,0],[wl,H-3.6],[wl+1.6,H-wl],[W-wl-1.6,H-wl],[W-wl,H-3.6],[W-wl,0]];
  const body=G(),seg=(z0,z1)=>body.add(shell(O,I,()=>z0,coat,0,z1)),d=1.3,O2=[[d,0],[d,H-c-.2],[c+.2,H],[W-c-.2,H],[W-d,H-c-.2],[W-d,0]];let z=0;for(const [a,b] of gz){seg(z,a);body.add(shell(O2,I,()=>a,coat,0,b));z=b}seg(z,D-3);
  body.add(side([[D-3,0],[D,0],[D,H-c],[D-c,H],[D-3,H]],c,W-c,coat));body.add(side([[D-3,0],[D,0],[D,H-c-1],[D-3,H-c-1]],.02,W-.02,coat));
  body.add(mesh([[[0,H-c-1,D],[c,H-c,D],[c,H,D-c],[0,H-c,D-c]],[[W,H-c-1,D],[W-c,H-c,D],[W-c,H,D-c],[W,H-c,D-c]],[[0,H-c,D-3],[0,H-c,D-c],[c,H,D-c],[c,H,D-3]],[[W,H-c,D-3],[W,H-c,D-c],[W-c,H,D-c],[W-c,H,D-3]]],coat));
  root.add(body);part('case',body,{zoom:12,at:[0,u(H/2),0],n:[0,1,0]});
  root.add(side([[.4,0],[.4,2.2],[1.2,2.8],[D-3,2.8],[D-3,0]],wl+.02,W-wl-.02,lip));const dk=mesh([[[wl,2.8,72],[W-wl,2.8,72],[W-wl,H-wl,72],[wl,H-wl,72]]],HOLE);root.add(dk);{const f=mesh([[[wl,2.85,1.4],[W-wl,2.85,1.4],[W-wl,2.85,70],[wl,2.85,70]]],lip);root.add(f);part('slot',f,{zoom:6,at:[0,0,u(D/2)],n:[0,.3,1]})}
  for(const sx of [1,-1]){const g=G(),q=G();g.add(cy(1.9,.06,HOLE));g.add(rg(1.9,1.25,.12,P.dk('#1d1e20',.4)));put(g,cy(1,.05,HOLE,{seg:6}),0,0,.05);onSide(g,sx,3.4,15.4)}
  for(const x of [8.7,W-8.7])for(const zz of [9,D-9])foot(x,zz,2.9,1.7);
  const lg=AJA_LOGO(k,P,66,{c:BLUE,r:BLUE});lg.rotation.z=Math.PI/2;part('logo',flatTop(lg,W/2,H+.04,56.7),{zoom:8});
  // back: USB-C and power light
  const uc=G();uc.add(rb(9.3,3.6,.1,1.7,HOLE));uc.add(P.holed(P.rr(8.9,3.2,1.6),[P.rr(8.3,2.6,1.3)],.2,NI2,.04));put(uc,rb(6.4,.7,.3,.2,P.dk('#5a4630',.5)),0,0,.05);part('usb',bk(uc,30.2,4.9),{zoom:2.6});lab('USB-C',1.8,30.2,8.4,500);
  const pm=P.ink('#111'),lt=G();lt.add(cy(.75,.08,P.dk('#050505')));put(lt,P.flat(cy(.55,.05,pm)),0,0,.08);part('pwr',bk(lt,41.7,4),{zoom:2.2});lab('PWR',1.8,41.7,6.8,500);
  pak(M);at(M,W/2,3,-31.9);
 }else{
  const ki=id=='ki',h1=ki?9.2:8.2,Tz=ki?34.4:18,t=ki?2.4:1.7,r=ki?3.4:5.2,ly=ki?14.6:14.2,lz=ki?6.1:6.9,yT=H-r,zf=y=>y<=h1?0:Math.min(Tz,(y-h1)/(H-h1)*Tz),ys=[0,h1,h1+(yT-h1)/2,yT];
  const sh=shell(U(0,r,ys),U(t,Math.max(.6,r-t),ys.map(y=>Math.min(y,yT))),zf,coat);root.add(sh);part('case',sh,{zoom:ki?16:11,at:[0,u(H/2),0],n:[0,1,0]});
  // base with the front lip and the floor of the slot, back plate set in the shell
  const base=side([[.3,.4],[.3,h1],[lz,ly],[lz+1.2,ly+.1],[lz+5,ly-.6],[D-3,ly-.6],[D-3,.4]],t+.15,W-t-.15,lip);part('slot',base,{zoom:ki?14:8,at:[0,0,u(D/2)],n:[0,.5,1]});root.add(base);
  root.add(mesh([[[t,ly-.7,D-4],[W-t,ly-.7,D-4],[W-t,H-t,D-4],[t,H-t,D-4]]],HOLE));
  bk(rb(W-2*t-.7,H-t-.8,.1,Math.max(.6,r-t),coat),W/2,(H-t)/2+.1,-1.2);bk(P.holed(P.rr(W-2*t-.1,H-t-.1,Math.max(.6,r-t)),[P.rr(W-2*t-.7,H-t-.8,Math.max(.6,r-t))],.1,HOLE,.02),W/2,(H-t)/2,-1.25);
  const c=ki?{tb:[49,13.9],us:[67.8,8.9],dc:[83.2,11.4],bo:[50,20.4],ul:[67.4,13.5],dl:[83.3,18.2]}:{tb:[15.3,11.9],us:[32.7,8.6],dc:[47.6,10.6],bo:[15,18.1],ul:[32.6,12.4],dl:[47.4,17.4]},bz=-1.1;
  part('tb',bk(Q.mdp(),...c.tb,bz),{zoom:2.8});bk(AJA_BOLT(P,ki?5.4:5.1),...c.bo,bz+.06);part('usb',bk(mub(),...c.us,bz),{zoom:2.8});part('dc',bk(dc(),...c.dc,bz),{zoom:2.8});
  const l=(t,x,y)=>bk(P.flat(P.text(t,ki?1.9:1.8,{color:'#e9ebec',w:500})),x,y,bz+.06);l('USB 3.0',...c.ul);l('12 VDC',...c.dl);
  for(const sx of [1,-1]){if(ki){onSide(scr(),sx,31.5,D-5.6);onSide(scr(),sx,6,D-5.6);onSide(scr(),sx,5.8,8.9)}else{onSide(scr(),sx,13.6,D-5.2);onSide(scr(),sx,6.8,7.8)}}
  for(const x of [ki?14:11,W-(ki?14:11)])for(const z of [ki?16:12,D-(ki?16:12)])foot(x,z,5,1.2);
  if(ki){part('logo',flatTop(AJA_LOGO(k,P,33.7,{c:BLUE,r:BLUE}),W/2,H+.03,47.7),{zoom:7});const b=G();b.add(rg(2.9,2.3,.25,NI2));b.add(cy(2.3,.7,k.mat('#c9d2d6',{roughness:.12,metalness:.1}),{top:1.7}));part('lens',flatTop(b,W/2,H,84),{zoom:4})}
  else{const g=G(),a=Math.atan2(ly-h1,lz-.3);g.rotation.x=a-Math.PI/2;const lg=AJA_LOGO(k,P,32,{c:BLUE,r:BLUE});g.add(lg);at(g,29.7,(h1+ly)/2+.05,(lz+.3)/2-.03);part('logo',g,{zoom:5})}
  if(ki){kist(M);at(M,W/2,ly-.3,2.2)}else{pak(M);at(M,W/2,ly-.4,-20.5)}
 }
 k.extra('mod',M);part('mod',M,{zoom:id=='ki'?13:9});
 root.add(k.screen(.001,.001,8,()=>{}));P.backlight(root);return root};
