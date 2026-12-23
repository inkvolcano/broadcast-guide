/* TriCaster TC1 3D models, in inches (scaled per model).
   Panels: positions from layout.js, sizes from the shops (see the sources), shape of the caps, T-bars and joystick from the product photos.
   TC1: 19 x 3.5 x 19.57 in with rack ears. Front, back and right side measured in the product photos; the right half of the back also in the drawing on page 19 of the manual. */
const tcM=k=>{const m={},T=k.T;return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:'#111111',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
const tcMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));return q};
const tcHex=(k,r,n=6)=>{const g=new k.T.CylinderGeometry(r,r,.012,n);g.rotateX(Math.PI/2);return g};

/* ================= control panels ================= */
function tcPanel(k,D,S,lp){
 const T=k.T,P=tcM(k),W=D.w,L=D.d,SL=lp?.9:.85,R=new T.Group;R.scale.setScalar(S);k.scene.add(R);
 const ox=(W-(lp?1868:1399)*D.s)/2,X=x=>ox+x*D.s,Y=y=>L-D.oy-y*D.s,F={n:[0,-.55,1],az:0,el:.55};
 const O=k.put(R,new T.Group,-W/2,SL,L/2),top=k.put(O,new T.Group);top.rotation.x=-Math.PI/2;   /* x right, y away from you, z up */
 const BLK=P('#0b0c0d'),BODY=P('#17181a'),met=k.mat('#5d6163',{metalness:.6,roughness:.3});
 /* housing: a flat top with a front edge in two steps, as in the photos. The rest of the housing is not shown anywhere */
 {const g=new T.Group;top.add(g);const c=[[.0,.12],[.12,0],[W-.12,0],[W,.12],[W,L],[0,L]];k.put(g,k.plate(c,.56,BODY,.05),0,0,-.56);k.put(g,k.box(W-1.4,L-.5,SL-.52,P('#101113')),W/2,L/2+.06,-.5-(SL-.52)/2);k.put(g,k.box(W-.3,L-.3,.012,P('#0a0b0c',{specular:'#0a0b0c'})),W/2,L/2,.004);
  k.part(lp?'l-body':'s-body',g,{at:[W*.3,.05,0],n:[0,-1,.8],zoom:lp?16:13,az:0,el:.4})}
 /* one merged mesh per control and colour */
 const merge=(geo,pos,m)=>{const q=geo.index?geo.toNonIndexed():geo,p=q.attributes.position.array,n=q.attributes.normal.array,v=new Float32Array(p.length*pos.length),u=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}u.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(u,3));return k.mesh(G,m)};
 const geo={},H=D.h,cap=(w,h)=>geo[w+','+h]??={c:k.rbox(w-.03,h-.03,H,.05,BLK,.05).geometry,h:k.rbox(w+.07,h+.07,.03,.03,BLK,.008).geometry,f:k.rbox(w-.13,h-.13,.01,.05,BLK,0).geometry};
 /* colours of the pictures, darkened for the strong stage lights. First the cap, then its lighter middle */
 const CL={w:['#8b9096','#a9aeb3'],o:['#b06a10','#d08314'],b:['#1f86b8','#2ea2d8'],r:['#a03034','#c63c40'],g:['#2b7e34','#379c40'],y:['#a39a20','#c4b928'],lb:['#4f8ba0','#6fabc0'],lo:['#a87a42','#c99350'],lr:['#9c4a4c','#bd5f61'],lg:['#5c8c4e','#76ab64']},lab=[];
 const ids=[...new Set(D.b.map(b=>b[0]))];
 for(const id of ids){const q=new T.Group,all=D.b.filter(b=>b[0]==id),by={};all.forEach(b=>(by[b[3]+b[4]]??=[]).push(b));
  for(const i in by){const [,,,pw,c]=by[i][0],h=pw>60?41:pw,g=cap(pw*D.s,h*D.s),p=by[i].map(b=>[X(b[1]),Y(b[2])]);q.add(merge(g.h,p.map(a=>[...a,.01]),BLK));q.add(merge(g.c,p.map(a=>[...a,.035]),P(CL[c][0])));q.add(merge(g.f,p.map(a=>[...a,.032+H]),P(CL[c][1])))}
  all.forEach(b=>lab.push(b));const f=all[all.length>6?Math.floor(all.length/2):Math.floor((all.length-1)/2)];top.add(q);k.part(id,q,{...F,at:[X(f[1]),Y(f[2]),H+.05],zoom:all.length>9?12:5,press:all.length>9?0:.12})}
 /* knobs */
 for(const [id,x,y] of D.kn){const q=new T.Group;q.add(k.cyl(.26,.03,'#050606'));q.add(k.knob(.2,.8,{n:18,mark:0,m:P('#131416')}));if(lp)k.put(q,k.cyl(.16,.01,P('#3a3d40')),0,0,.8);k.part(id,k.put(top,q,X(x),Y(y),.012),{...F,turn:1,zoom:4})}
 /* T-bars: a barrel of metal on a black arm. The LP has two light rings, the SP a black band */
 for(const [id,x,y0,y1,c] of D.bar){const q=new T.Group,l=(y1-y0)*D.s,by=Y(y0)-Y((y0+y1)/2);q.add(k.box(.24,l+.2,.02,P('#010101',{specular:'#000000'})));
  const lathe=(p,m)=>{const g=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),36);g.rotateZ(Math.PI/2);return k.mesh(g,m)};
  const w=lp?1.0:1.12,h=k.put(q,new T.Group,0,by-(lp?.1:l*.35),1.35);h.add(lathe([[0,-w],[.2,-w],[.23,-w+.05],[.32,-.3],[.33,0],[.32,.3],[.23,w-.05],[.2,w],[0,w]],met));
  const band=(x0,x1,m)=>h.add(lathe([[.325,x0],[.345,x0],[.345,x1],[.325,x1]],m));if(lp){const m=k.mat(lp&&id=='l-mtbar'?'#8a0a12':'#6a1488',{emissive:c,emissiveIntensity:.35});band(-.3,-.1,m);band(-.1,.1,P('#050505'));band(.1,.3,m)}else band(-.13,.13,P('#050505'));
  const arm=k.box(.16,.3,1.25,P('#0c0d0e'));k.put(q,arm,0,h.position.y,.65);k.part(id,k.put(top,q,X(x),Y((y0+y1)/2),.012),{...F,at:[0,h.position.y,1.4],zoom:7})}
 if(D.led){const q=new T.Group;D.led.forEach(([x,y],i)=>{k.put(q,k.cyl(.09,.03,'#050606'),X(x),Y(y),0);k.put(q,k.cyl(.06,.05,k.mat(i?'#1c3a20':'#25a83c',i?{}:{emissive:'#1c9c30',emissiveIntensity:.5})),X(x),Y(y),0)});k.part('s-leds',k.put(top,q,0,0,.012),{...F,at:[X(D.led[0][0]),Y(D.led[0][1]),.05],zoom:4})}
 /* joystick: rubber bellows, a thin stick and a black grip in steps */
 {const [id,x,y,r]=D.joy,q=new T.Group,r1=r*D.s,B=P('#101113'),lz=(p,m)=>{const g=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),44);g.rotateX(Math.PI/2);return k.mesh(g,m)};
  q.add(k.cyl(r1+.12,.05,P('#0e0f10',{specular:'#050505'})));const p=[];for(let i=0;i<5;i++){const a=r1*(1-i*.17);p.push([a,.05+i*.06],[a-.05,.14+i*.06])}p.push([.16,.5],[0,.5]);q.add(lz(p,P('#141517',{specular:'#050505'})));k.put(q,k.cyl(.13,1.5,B),0,0,.4);
  k.put(q,lz([[0,0],[.3,0],[.42,.12],[.5,.35],[.52,.36],[.52,.62],[.56,.64],[.56,1],[.5,1.04],[.48,1.3],[.36,1.36],[.34,1.42],[.34,1.78],[.3,1.82],[0,1.82]],B),0,0,1.75);for(let i=0;i<40;i++){const a=i/40*Math.PI*2,c=k.put(q,k.box(.03,.03,.3,B),Math.cos(a)*.565,Math.sin(a)*.565,2.57);c.rotation.z=a}k.put(q,k.cyl(.17,.05,P('#1e2022')),0,0,3.56);
  k.part(id,k.put(top,q,X(x),Y(y),.012),{...F,at:[0,0,2.7],zoom:8})}
 /* printed texts, in halves so that they stay sharp */
 const font=(d,s,wt=600)=>d.font=`${wt} ${s}px "Barlow Semi Condensed",Arial Narrow,Arial,sans-serif`,N=lp?2:2;
 for(let i=0;i<N;i++){const w=W/N,x0=i*w,px=lp?210:260,sheet=(z,fn)=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(L*px);const d=c.getContext('2d');d.textBaseline='middle';fn(d,x=>(X(x)-x0)*px,y=>(L-Y(y))*px,D.s*px);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,L),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=2;m.raycast=()=>{};k.put(top,m,x0+w/2,L/2,z)};
  sheet(.013,(d,x,y,s)=>{d.fillStyle='#20272d';D.zone.forEach(([a,b,c,e])=>d.fillRect(x(a),y(b),c*s,e*s));d.fillStyle='#1779a8';D.line.forEach(([a,b,c])=>d.fillRect(x(a),y(b)-s,c*s,2*s));d.fillStyle='#e8eaeb';D.tx.forEach(([t,a,b,al,h])=>{font(d,h*1.12*s,t=='TriCaster'?500:600);d.textAlign={l:'left',r:'right',c:'center'}[al];d.fillText(t,x(a),y(b))})});
  sheet(.05+H,(d,x,y,s)=>{d.fillStyle='#0a0b0c';d.textAlign='center';lab.forEach(([,a,b,w,,t])=>{const u=x(a),v=y(b),sm=Math.min(w,41)/34*s;
   if(t[0]=='@'){const q=7*sm,tri=(o,f)=>{d.beginPath();d.moveTo(u+o-f*q*.6,v-q);d.lineTo(u+o+f*q*.8,v);d.lineTo(u+o-f*q*.6,v+q);d.fill()};if(t=='@stop')d.fillRect(u-q*.8,v-q*.8,1.6*q,1.6*q);if(t=='@play')tri(0,1);if(t=='@prev'){tri(q*.1,-1);d.fillRect(u-q*1.1,v-q,q*.3,2*q)}if(t=='@next'){tri(-q*.1,1);d.fillRect(u+q*.8,v-q,q*.3,2*q)}return}
   const l=t.split('|'),big=/^\d+$|^[A-D]$/.test(t);l.forEach((e,n)=>{const un=e.endsWith('_');e=e.replace('_','');font(d,(big?17:e.length<3?13:10.5)*sm,700);const yy=v+(l.length>1?(n?6:-6)*sm:0);d.fillText(e,u,yy,w*.86*s);if(un)d.fillRect(u-9*sm,v-.7*sm,18*sm,1.4*sm)})})})}
}

/* ================= TC1 ================= */
function tcUnit(k){
 const T=k.T,P=tcM(k),R=new T.Group;R.scale.setScalar(.25);k.scene.add(R);const W=16.82,H=3.5,L=18.6,K='#050606',MET=k.mat('#7e8284',{metalness:.7,roughness:.32}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),SH=P('#26282b'),DK=P('#131416'),Wt='#e8eaea';
 const zf=L/2-.35,zb=-L/2;
 {const g=new T.Group;R.add(g);k.put(g,k.box(W,H,L-.35,SH),0,0,-.175);k.part('u-case',g,{at:[3,H/2,-1],n:[0,1,.2],zoom:18,el:.8})}
 /* thin air holes along the back edge of the top */
 {const pp=[];for(let r=0;r<4;r++)for(let i=0;i<100;i++)pp.push([-W/2+.45+i*.16+(r%2?.08:0),r*.15,0]);const t=k.put(R,new T.Group,0,H/2+.004,zb+.75);t.rotation.x=-Math.PI/2;t.add(tcMany(k,tcHex(k,.05,8),pp,P('#010101')));k.part('u-topvent',t,{at:[0,.2,0],n:[0,0,1],zoom:8})}
 /* right side: two columns of slots near the back, and small screws */
 {const s=k.put(R,new T.Group,W/2,0,0);s.rotation.y=Math.PI/2;const g=new T.Group;for(let r=0;r<13;r++)for(const x of [L/2-1.55,L/2-.75])k.put(g,k.box(.68,.09,.012,P('#010101',{specular:'#000000'})),x,.98-r*.17,.004);s.add(g);k.part('u-sidevent',g,{at:[L/2-1.1,0,.02],n:[0,0,1],zoom:6,az:.5});for(const x of [.6,3.6])k.put(s,k.cyl(.07,.02,'#0a0b0c'),x,.05,0)}
 /* front */
 const f=k.put(R,new T.Group,0,0,zf),e=.010133,fx=x=>(x-953)*e,fy=y=>(243.5-y)*e;
 {const g=new T.Group;g.add(k.put(new T.Group,k.rbox(16.9,3.2,.3,.05,DK,.04),0,-.1,0));const bar=k.cyl(.17,16.9,P('#2c2f32'));bar.rotation.y=Math.PI/2;k.put(g,bar,-8.45,fy(90),.14);
  k.put(g,k.rbox(17.0,1.92,.08,.08,P('#0b0c0d'),.02),0,fy(202),.29);
  const sc=k.screen(16.7,1.72,2000,(c,a,b)=>{c.fillStyle='#050607';c.fillRect(0,0,a,b);const x=v=>(v-128)/1650*a,q=c.createLinearGradient(x(600),0,x(1330),0);q.addColorStop(0,'#050607');q.addColorStop(1,'#55626a');c.fillStyle=q;c.beginPath();c.moveTo(x(560),0);c.lineTo(x(1355),0);c.lineTo(x(1238),b);c.lineTo(x(560),b);c.fill();c.fillStyle='#1d86c4';c.fillRect(0,b*.8,a,b*.018);c.textBaseline='middle';c.textAlign='left';c.fillStyle='#f0763a';c.font='600 46px Barlow,Arial';c.fillText('vizrt',x(168),b*.38);c.fillStyle='#f2f4f4';c.textAlign='right';c.font='500 48px Barlow,Arial';c.fillText('TriCaster',x(1740),b*.4);c.font='500 19px Barlow,Arial';c.fillText('TC1 | Live Production System',x(1740),b*.915)});k.put(g,sc,0,fy(202),.375);
  f.add(g);k.part('u-door',g,{at:[-2,fy(202),.4],n:[0,0,1],zoom:12})}
 for(const s of [-1,1]){const g=new T.Group;{const v=new T.Shape,h=new T.Path;v.moveTo(-.47,-1.75);v.lineTo(.47,-1.75);v.lineTo(.47,1.75);v.lineTo(-.47,1.75);h.moveTo(-.3,-1.2);h.lineTo(-.3,1.2);h.lineTo(-.02,1.2);h.lineTo(-.02,-1.2);v.holes.push(h);const m=k.ext(v,.14,P('#1b1d1f'),.015);m.rotation.y=-Math.PI/2;k.put(g,m,s*8.7+.07,-.02,.42)}const x=new T.Shape,o=(a,b,c,d,r)=>{x.moveTo(a+r,b);x.lineTo(c-r,b);x.quadraticCurveTo(c,b,c,b+r);x.lineTo(c,d-r);x.quadraticCurveTo(c,d,c-r,d);x.lineTo(a+r,d);x.quadraticCurveTo(a,d,a,d-r);x.lineTo(a,b+r);x.quadraticCurveTo(a,b,a+r,b)};o(-.37,-1.13,.37,1.13,.1);for(const y of [-.86,.86]){const h=new T.Path;h.absarc(.08,y,.125,-Math.PI/2,Math.PI/2,false);h.absarc(-.08,y,.125,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}
  k.put(g,k.ext(x,.1,P('#1b1d1f'),.01),s*9.13,0,-.1);f.add(g);k.part('u-ears',g,{at:[s*9.1,.3,.1],n:[0,0,1],zoom:7})}
 /* back: c(crop, x, y) are dots of the photo, cut in three pieces and enlarged 5 times */
 const b=k.put(R,new T.Group,0,0,zb);b.rotation.y=Math.PI;const q=.014706,c=(i,x,y)=>[(50+387*i+x/5-638)*q,(640-510-y/5)*q],sz=v=>v/5*q,
  pr=(id,o,p,z=.01,x={})=>k.part(id,k.put(b,o,p[0],p[1],z),{zoom:3.4,az:-.12,el:.1,...x}),tx=(s,p,h,o={})=>k.put(b,k.text(s,{h,color:o.c||Wt}),p[0],p[1],o.z||.02),
  scr=(p,z=.01)=>k.put(b,k.screw(.1),p[0],p[1],z),rec=(i,x0,y0,j,x1,y1,m,z=.004,t=.012)=>{const a=c(i,x0,y0),d=c(j,x1,y1);k.put(b,k.box(d[0]-a[0],a[1]-d[1],t,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z);return [a,d]},
  edge=(i,x0,y0,j,x1,y1,m,t=.05,z=.004)=>{const a=c(i,x0,y0),d=c(j,x1,y1);k.put(b,k.frame(d[0]-a[0]+.06,a[1]-d[1]+.06,t,.03,.03,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  hexes=(id,rows,r,m,z,at)=>{const pp=[];for(const [i,y,x0,n,s] of rows)for(let j=0;j<n;j++)pp.push([...c(i,x0+j*s,y),0]);const g=new T.Group;g.add(tcMany(k,tcHex(k,r),pp,P(m||'#010101')));k.put(b,g,0,0,z);k.part(id,g,{at:[...at,.02],n:[0,0,1],zoom:7})};
 hexes('u-vents',[[0,145,183,19,85.7],[0,225,227,18,85.7],[0,305,183,19,85.7],[0,380,227,18,85.7],[0,460,183,19,85.7]],.115,0,.008,c(0,950,300));scr(c(0,1870,315));
 /* narrow empty card slot */
 rec(1,20,130,1,415,520,DK);hexes('u-vents',[[1,190,105,2,85],[1,260,145,2,85],[1,335,105,2,85],[1,405,145,2,85],[1,480,105,2,85]],.1,0,.02,c(1,150,330));scr(c(1,355,440),.02);
 /* panel of the computer inside */
 rec(0,240,555,1,350,1130,P('#0d0e0f'));edge(0,240,555,1,350,1130,P('#33373a'));for(const p of [[0,290,715],[0,292,935],[1,295,705],[1,295,920]])scr(c(...p),.02);
 const RED=k.mat('#7a1216'),usb=m=>{const g=new T.Group;g.add(k.frame(.53,.24,.05,.025,.02,MET));g.add(k.box(.48,.19,.02,K));k.put(g,k.box(.42,.08,.035,m),0,.035,.01);return g};
 {const g=new T.Group;for(const [y,h] of [[805,0],[940,1]]){const p=c(0,430,y),o=k.put(g,new T.Group,p[0],p[1],0);o.add(k.box(.36,.36,.04,'#08090a'));k.put(o,k.ring(.12,.1,.01,Wt),0,0,.04);k.put(o,k.text(h?'BIOS':'CMOS',{h:.055,color:Wt}),0,0,.05)}b.add(g);k.part('u-bios',k.put(b,g,0,0,.012),{at:[...c(0,430,870),.05],n:[0,0,1],zoom:3});tx('CLEAR\nCMOS',c(0,425,668),.1);tx('Flash BIOS\nButton',c(0,437,1067),.09)}
 {const g=new T.Group;for(const y of [760,985]){const p=c(0,602,y);k.put(g,k.ring(.2,.17,.02,'#2c2f31'),p[0],p[1],0);k.put(g,k.cyl(.17,.012,'#000000'),p[0],p[1],0)}b.add(g);k.part('u-holes',k.put(b,g,0,0,.012),{at:[...c(0,602,870),.03],n:[0,0,1],zoom:3})}
 {const g=new T.Group;g.add(k.ring(.235,.185,.07,MET));g.add(k.cyl(.185,.03,'#7a1a1e'));k.put(g,k.box(.07,.12,.01,K),0,.04,.03);for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.022,.01,K),Math.cos(a)*.12,Math.sin(a)*.12,.03)}pr('u-ps2',g,c(0,820,765))}
 for(const y of [920,1030])pr('u-usb2',usb('#191b1d'),c(0,820,y));for(const y of [697,810,925,1032])pr('u-usb3',usb(RED),c(0,1100,y));for(const p of [[1420,920],[1710,920],[1715,1025]])pr('u-usb3',usb(RED),c(0,...p));
 tx('Flash BIOS',c(0,945,1020),.08).rotation.z=Math.PI/2;
 {const u=k.usbc();u.scale.setScalar(.95);pr('u-usbc',u,c(0,1425,1040),.014)}
 for(const x of [1420,1712]){const u=k.rj45();u.scale.set(.92,.86,1);pr('u-net',u,c(0,x,770),.014)}
 const mj=m=>{const g=new T.Group;g.add(k.ring(.125,.065,.07,m||GOLD));g.add(k.cyl(.065,.012,'#000000'));return g};for(const [i,x,y,r] of [[0,1945,697],[0,1945,845],[1,165,700],[1,165,845,1],[1,165,990]])pr('u-mbaudio',mj(r?RED:0),c(i,x,y),.012);
 {const g=new T.Group;g.add(k.rbox(.32,.33,.05,.02,'#1b1d1f'));k.put(g,k.box(.2,.2,.02,K),0,0,.045);k.put(g,k.box(.14,.015,.01,'#55595c'),0,0,.06);pr('u-spdif',g,c(0,1945,1010),.012);tx('SPDIF OUT',c(0,1868,1005),.075).rotation.z=Math.PI/2}
 /* graphics card */
 rec(1,440,130,1,1850,640,P('#0c0d0e'));edge(1,440,130,1,1850,640,P('#34383b'));hexes('u-vents',[[1,392,550,15,82.5],[1,460,590,15,82.5],[1,540,550,15,82.5]],.105,0,.02,c(1,1125,465));
 {const g=new T.Group;g.add(k.rbox(.96,.34,.09,.05,MET,.02));k.put(g,k.rbox(.86,.25,.012,.04,K,0),0,0,.09);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(g,k.box(.035,.04,.01,'#3a3e41'),-.14+i*.073,.07-r*.07,.1);k.put(g,k.box(.14,.02,.01,'#3a3e41'),-.31,0,.1);for(const s of [-1,1]){k.put(g,k.cyl(.09,.12,MET,{seg:6}),s*.615,0,0);k.put(g,k.cyl(.045,.01,K),s*.615,0,.12)}pr('u-dvi',g,c(1,858,238),.012)}
 {const o=(p,s)=>p.map(([x,y])=>[x*s,y*s]),h=[[-.29,.12],[.29,.12],[.29,-.02],[.2,-.12],[-.2,-.12],[-.29,-.02]].map(([x,y])=>[x,-y]),d=[[-.32,-.115],[.32,-.115],[.32,.03],[.24,.115],[-.32,.115]];
  for(const [id,s,x,w] of [['u-hdmi',h,1305,.34],['u-dp',d,1600,.4]]){const g=new T.Group;g.add(k.plate(s,.06,MET,.01));k.put(g,k.plate(o(s,.84),.012,K,0),0,0,.06);k.put(g,k.box(w,.03,.012,'#6a6f72'),0,0,.07);pr(id,g,c(1,x,216),.012)}}
 /* TriCaster connectors */
 rec(1,440,690,1,2000,1225,P('#1b1c1e'),.002,.008);for(const p of [[1,520,765],[1,525,1135],[1,1935,205],[1,1935,605]])scr(c(...p),.012);
 const bnc=()=>{const g=k.bnc();g.scale.setScalar(.95);return g},V=[705,950,1198,1440];V.forEach((x,i)=>{pr('u-sdiin',bnc(),c(1,x,815));pr('u-sdiout',bnc(),c(1,x,1095));tx(i+1+'',c(1,x,950),.14)});
 {const p=c(1,1677,832);const s=k.screen(.69,.78,300,(g,a,h)=>{g.fillStyle='#e9eaec';g.fillRect(0,0,a,h);g.strokeStyle='#23243a';g.lineWidth=7;for(let i=-h;i<a;i+=22){g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke()}g.fillStyle='#e9eaec';g.fillRect(45,h-42,a-90,42);g.fillStyle='#111';g.font='600 36px "Barlow Semi Condensed",Arial';g.textAlign='center';g.fillText('GENLOCK',a/2,h-10)});k.put(b,s,p[0],p[1],.014);pr('u-gen',bnc(),c(1,1690,815),.016)}
 tx('VIDEO',c(1,550,950),.14);tx('IN',c(1,590,832),.1);tx('OUT',c(1,578,1078),.1);
 {const g=new T.Group,s=[[-.36,.2],[.36,.2],[.29,-.2],[-.29,-.2]];g.add(k.plate(s,.12,MET,.02));k.put(g,k.plate(s.map(([x,y])=>[x*.85,y*.75]),.012,'#17191b',0),0,0,.12);for(let r=0;r<3;r++)for(let i=0;i<5;i++)k.put(g,k.cyl(.022,.01,'#000000',{seg:8}),(i-2)*.1+(r-1)*-.03,.08-r*.08,.13);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*.5,0,0);pr('u-tally',g,c(1,1800,1098));tx('TALLY',c(1,1800,1207),.11)}
 /* audio */
 const LN=(i,x0,y0,x1,y1)=>{const a=c(i,x0,y0),d=c(i,x1,y1);k.put(b,k.box(Math.max(.02,d[0]-a[0]),Math.max(.02,a[1]-d[1]),.004,Wt),(a[0]+d[0])/2,(a[1]+d[1])/2,.006)};
 LN(2,70,98,1215,98);LN(2,70,98,70,960);LN(2,777,98,777,1220);LN(2,1215,98,1215,1220);LN(2,70,515,777,515);LN(2,70,960,1215,960);LN(2,777,1220,1215,1220);
 for(const [x,l] of [[260,'Ch1'],[600,'Ch2']]){
  {const g=new T.Group;g.add(k.ring(.46,.39,.14,'#0d0e0f'));g.add(k.cyl(.39,.02,'#000000'));g.add(k.cyl(.31,.1,'#26282a'));for(const [a,d] of [[-.165,0],[.165,0],[0,-.16]])k.put(g,k.cyl(.055,.012,'#000000'),a,d,.095);k.put(g,k.rbox(.38,.22,.16,.1,k.mat('#c9c6bd',{metalness:.5,roughness:.4}),.03),.07,.55,0);pr('u-xin',g,c(2,x,335));for(const [a,d] of [[-130,-145],[135,130]])k.put(b,k.screw(.075),...c(2,x+a,335+d),.01);tx(l,c(2,x-150,475),.1)}
  {const g=new T.Group;g.add(k.ring(.46,.34,.14,'#26282a'));g.add(k.cyl(.34,.012,'#000000'));for(const [a,d] of [[-.165,.02],[.165,.02],[0,-.15]])k.put(g,k.cyl(.04,.1,GOLD),a,d,.01);k.put(g,k.box(.08,.05,.05,MET),0,-.3,.02);pr('u-xout',g,c(2,x-5,705));for(const [a,d] of [[-130,-130],[135,135]])k.put(b,k.screw(.075),...c(2,x-5+a,705+d),.01);tx(l,c(2,x-150,858),.1)}}
 const jk=()=>{const g=new T.Group;g.add(k.cyl(.27,.05,MET,{seg:6}));g.add(k.ring(.23,.165,.16,'#c2c0b8'));g.add(k.ring(.165,.1,.17,'#101112'));k.put(g,k.cyl(.1,.012,'#000000'),0,0,.05);return g};
 for(const [y,id,l] of [[260,'u-jin','2'],[540,'u-jin','3'],[815,'u-jin','4'],[1085,'u-jout','']])for(const [x,n] of [[905,'Ch1'],[1120,'Ch2']]){pr(id,jk(),c(2,x,y));tx(n,c(2,x-80,y+118),.1);if(l&&n=='Ch1')tx('– '+l+' –',c(2,1000,y-95),.1)}
 pr('u-phones',jk(),c(2,605,1080));tx('AUDIO IN 1',c(2,432,125),.1);tx('AUDIO OUT 1',c(2,422,935),.1);tx('AUDIO IN',c(2,1000,125),.1);tx('AUDIO OUT 2',c(2,995,990),.095);tx('PHONES',c(2,598,1210),.11);
 /* power supply */
 {const g=new T.Group,pt=[[1330,245],[1680,245],[1755,320],[1755,870],[1325,870],[1325,785],[1250,690],[1250,325]].map(([x,y])=>c(2,x,y));g.add(k.plate(pt.reverse(),.02,k.mat('#b4b6b4',{metalness:.3,roughness:.5}),.004));const pp=[];for(let r=0;r<14;r++){const y=262+r*42;for(let i=0;i<11;i++){const x=1283+i*48.5+(r%2?24:0);if(x>1740||(r==0&&(x<1335||x>1690))||(r==1&&(x<1300||x>1720))||(r>10&&x<1335))continue;pp.push([...c(2,x,y),.022])}}g.add(tcMany(k,tcHex(k,.052,14),pp,P('#010101')));b.add(g);k.part('u-psu',k.put(b,g,0,0,.006),{at:[...c(2,1500,550),.03],n:[0,0,1],zoom:5});for(const p of [[1300,195],[1745,190],[1283,1020]])k.put(b,k.screw(.13),...c(2,...p),.01)}
 {const g=new T.Group;g.add(k.rbox(1.24,.96,.05,.04,'#1b1d1f',.01));const o=[[-.5,-.35],[.5,-.35],[.5,.15],[.32,.35],[-.32,.35],[-.5,.15]];k.put(g,k.plate(o,.03,K,0),0,0,.03);for(const [x,y] of [[-.28,-.06],[.28,-.06],[0,.1]])k.put(g,k.box(.06,.17,.08,MET),x,y,.05);pr('u-ac',g,c(2,1555,1035),.006)}
}
function tcBuild(k,id){id=='unit'?tcUnit(k):id=='lp'?tcPanel(k,TC_LP,.155,1):tcPanel(k,TC_SP,.2,0)}
