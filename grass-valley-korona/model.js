/* 3D models of the GV Korona control panels: 3 M/E 25, 2 M/E 20 and 1 M/E 15. 1 unit = 30 mm. Button places: panels.js. Slope of the front part: from the difference in height and depth between the three sizes in the catalog. Slope of the back part: chosen so that the total height fits. */
function KoronaModel(k,id){
const n={p1:1,p2:2}[id]||3,D=KOR_PANEL(n),T=k.T,S=k.scene,M=k.mat,u=1/30,put=k.put,W=D.W*u;
const CAP=M('#6d7274',{roughness:.45}),BODY=M('#060707',{roughness:.62}),UP=M('#040505',{roughness:.6}),RIM=M('#040505',{roughness:.5}),KN=M('#0a0b0c',{roughness:.5}),MET=M('#7d8386',{metalness:.6,roughness:.4}),DK=new T.MeshBasicMaterial({color:'#030402'});
const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',a1=9*Math.PI/180,a2=35*Math.PI/180,Ld=D.low*u,Ud=D.up*u,lip=1.45,h0=lip+Ld*Math.sin(a1),zf=(Ld*Math.cos(a1)+Ud*Math.cos(a2))/2,zs=zf-Ld*Math.cos(a1),y0=-3;
const LO=new T.Group,HI=new T.Group;LO.position.set(0,y0+h0,zs);LO.rotation.x=a1;HI.position.set(0,y0+h0+.22,zs);HI.rotation.x=a2;S.add(LO,HI);
const lf=k.face(LO,'top',0,0,0),uf=k.face(HI,'top',0,0,0);
const LP=(o,x,y,z=0)=>put(lf,o,x*u-W/2,-y*u,z),HP=(o,x,y,z=0)=>put(uf,o,x*u-W/2,(D.up-y)*u,z);
/* body */
{const zb=zs-Ud*Math.cos(a2),yt=h0+.2+Ud*Math.sin(a2),s=new T.Shape;[[zf-.35,.3],[zf-.12,lip-.42],[zs,h0-.42],[zb+.15,yt-.5],[zb+.05,.9],[zb+.5,.3]].forEach(([z,y],i)=>i?s.lineTo(-z,y):s.moveTo(-z,y));s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:W-.5,bevelEnabled:false});g.rotateY(Math.PI/2);const b=new T.Mesh(g,RIM);b.position.set(-W/2+.25,y0,0);const h=new T.Group;h.add(b);S.add(h);k.part('w-frame',h,{zoom:36});
 for(const x of [-1,1])for(const z of [zf-1.6,zb+1.8]){const c=new T.Mesh(new T.CylinderGeometry(.35,.35,.32,24),RIM);c.position.set(x*(W/2-1.6),y0+.16,z);S.add(c)}}
const plate=k.rbox(W,Ld,.45,.45,BODY,.08);put(lf,plate,0,-Ld/2,-.45);k.part('w-frame',plate,{zoom:36});
const mw=D.mw*u,rw=W-.24-mw-.24,r=k.rbox(rw+.2,Ud,.42,.35,UP,.08);put(uf,r,W/2-.24-rw/2,Ud/2,-.42);k.part('w-frame',r,{zoom:36});
const mh=k.rbox(mw,Ud+.1,.62,.35,UP,.1);put(uf,mh,-W/2+.24+mw/2,Ud/2-.03,-.42);k.part('w-frame',mh,{zoom:36});const mz=.2;
/* caps */
const caps=(L,O)=>{const P=[],N=[],I=[],ca={};let c=0;for(const [,x,y,w,h] of L){const g=ca[w]??=(()=>{let q=null;k.rbox(w*u,h*u,.18,.045,CAP,.03).traverse(o=>{if(o.isMesh&&!q)q=o});q.updateMatrix();const z=q.geometry.clone();z.applyMatrix4(q.matrix);return z})();const p=g.attributes.position,m=g.attributes.normal,[dx,dy]=O(x,y);for(let i=0;i<p.count;i++){P.push(p.getX(i)+dx,p.getY(i)+dy,p.getZ(i));N.push(m.getX(i),m.getY(i),m.getZ(i))}
 if(g.index)for(const i of g.index.array)I.push(i+c);else for(let i=0;i<p.count;i++)I.push(i+c);c+=p.count}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);return new T.Mesh(g,CAP)};
const sets=(A,f,O)=>{const by={};for(const q of A)(by[q[0]]??=[]).push(q);for(const c in by){const o=caps(by[c],O);f.add(o);k.part(c,o,{press:.05,zoom:by[c].length>30?16:8})}};
const lo=(x,y)=>[x*u-W/2,-y*u],hi=(x,y)=>[x*u-W/2,(D.up-y)*u];sets(D.L,lf,lo);sets(D.U,uf,hi);
/* legends */
{const s=6,w=D.W,h=D.low,c=document.createElement('canvas');c.width=w*s*.42;c.height=h*s;const x0=w*.58,g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const dr=()=>{g.setTransform(s,0,0,s,-x0*s,0);g.clearRect(x0,0,w,h);g.fillStyle='#101213';g.textAlign='center';g.textBaseline='middle';for(const [,x,y,b,,l] of D.L){if(!l)continue;const Z=l.split('\n'),m=Math.max(...Z.map(q=>q.length)),z=Math.min(4.2,(b-2)/m*1.9);g.font='600 '+z+'px '+F;Z.forEach((q,i)=>g.fillText(q,x,y+(i-(Z.length-1)/2)*z*1.02))}t.needsUpdate=true};dr();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(dr);
 const m=new T.Mesh(new T.PlaneGeometry(w*.42*u,h*u),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.raycast=()=>{};LP(m,x0+w*.21,h/2,.186)}
/* displays */
const bez=(g,P,[ ,x0,y0,x1,y1],m)=>{P(g,k.rbox((x1-x0)*u,(y1-y0)*u,.07,.03,RIM,.01),0);return[(x1-x0-2*m)*u,(y1-y0-2*m)*u]};
const dg={};const dis=(A,PT,f,yy)=>{for(const d of A){const [c,x0,y0,x1,y1,last]=d,g=dg[c]??=new T.Group,cx=((x0+x1)/2)*u-W/2,cy=yy((y0+y1)/2),m=c=='t-disp'?4.5:4;put(g,k.rbox((x1-x0)*u,(y1-y0)*u,.07,.03,RIM,.01),cx,cy,0);const w=(x1-x0-2*m)*u,h=(y1-y0-2*m)*u;
 const o=c=='t-disp'?k.screen(w,h,900,(q,a,b)=>KORONA_STATUS(q,a,b,'mac')):c=='s-disp'&&last?k.screen(w,h,520,KORONA_OLED):new T.Mesh(new T.PlaneGeometry(w,h),DK);put(g,o,cx,cy,.078);f.add(g)}};
dis(D.LD,0,lf,y=>-y*u);dis(D.UD,0,uf,y=>(D.up-y)*u);for(const c in dg)k.part(c,dg[c],{zoom:c=='s-disp'?14:8});
/* levers */
for(const [x,y] of D.LV){const g=new T.Group;g.add(k.rbox(66*u,96*u,.05,.12,M('#1b1d1f'),.02));put(g,k.box(47*u,78*u,.02,'#5c6061'),0,0,.05);put(g,k.box(7*u,52*u,.012,'#020202'),0,-2*u,.07);LP(g,x,y);k.part('t-lever',g,{zoom:7});
 const l=new T.Group;put(l,k.box(.12,.3,1.25,MET),0,0,.55);for(let i=0;i<12;i++){const R=t=>(.5-Math.abs(t)**2.4*.9)*.62,t=i/12-.5,e=t+1/12,c=k.cyl(R(t)/1.35,60*u/12+.002,M('#8d9394',{metalness:.35,roughness:.3}),{top:R(e)/1.35});c.rotation.y=Math.PI/2;put(l,c,t*60*u,0,1.3)}LP(l,x,y-16,.03);k.part('t-lever',l,{zoom:7})}
/* two round screws at the front */
{const g=new T.Group;for(const x of [53,D.W-53]){const c=k.cyl(.23,.03,RIM);put(g,c,x*u-W/2,-(D.low-32)*u,.0);put(g,k.cyl(.12,.05,MET),x*u-W/2,-(D.low-32)*u,0)}lf.add(g);k.part('w-screw',g,{zoom:12})}
/* menu screen, knobs */
{const q=.914,sw=293*q*u,sh=sw*.604,cx=(511.5-302)*q,cy=(785.5-657)*q;const s=k.screen(sw,sh,1300,(g,w,h)=>KAY_CANVAS(g,w,h,'keyer'));HP(k.box(sw+.16,sh+.16,.03,'#020303'),cx,cy,mz);HP(s,cx,cy,mz+.032);k.part('p-screen',s,{zoom:15});
 [729,754,779,804,830].forEach(y=>{const g=new T.Group;put(g,k.box(38*q*u,.03,.012,'#020202'),-20*q*u,0,0);put(g,k.cyl(9.5*q*u,.4,KN,{top:8.5*q*u}),0,0,0);HP(g,(698-302)*q,(y-657)*q,mz);k.part('p-knob',g,{turn:1,zoom:8})});
 const lg=k.cyl(12*q*u,.015,'#0f7d8c');HP(lg,(386-302)*q,(677-657)*q,mz);HP(k.text('GV',{h:.3,color:'#f2f6f6'}),(386-302)*q,(677-657)*q,mz+.02);
 if(n>1){HP(k.box(102*q*u,27*q*u,.012,'#0f7d8c'),D.logo,(684.5-657)*q,.002);HP(k.text('GV KORONA',{h:.25,color:'#f2f6f6'}),D.logo+10,(683-657)*q,.018);HP(k.text('VIDEO PRODUCTION CENTER',{h:.13,color:'#f2f6f6'}),D.logo+4,(692-657)*q,.018)}}
/* USB, joystick */
{const g=new T.Group;g.add(k.rbox(76*.914*u,20*.914*u,.04,.06,RIM,.01));for(const x of [-22,22]){put(g,k.box(16*.914*u,7*.914*u,.02,'#5d666a'),x*.914*u,0,.04);put(g,k.box(13*.914*u,4.6*.914*u,.012,'#020202'),x*.914*u,0,.055);put(g,k.box(11*.914*u,2*.914*u,.01,'#123a63'),x*.914*u,.02,.064)}HP(g,...D.usb);k.part('w-usb',g,{zoom:6})}
{const j=new T.Group;put(j,k.cyl(.85,.1,KN,{top:.78}),0,0,0);put(j,k.cyl(.62,.55,KN,{top:.4}),0,0,.08);put(j,k.cyl(.24,.5,KN),0,0,.6);put(j,k.cyl(.42,.95,KN,{top:.5}),0,0,1);put(j,k.cyl(.54,.3,KN),0,0,1.95);put(j,k.cyl(.44,.08,KN,{top:.38}),0,0,2.25);HP(j,...D.joy);k.part('w-joy',j,{turn:1,zoom:9})}
}
/* The last source display, as in the photo on page 166 */
function KORONA_OLED(g,w,h){const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',Y='#d8c400',B='#050500';g.fillStyle=B;g.fillRect(0,0,w,h);const c=w/5,t=h*.27;g.textAlign='center';g.textBaseline='middle';g.lineWidth=w/170;g.strokeStyle=Y;
const tx=(s,x,y,z,k=Y)=>{g.fillStyle=k;g.font='700 '+z+'px '+F;g.fillText(s,x,y)};[['M3 A','M3','A'],['M4 A','M4','A'],['3RD','3RD'],['2ND','2ND']].forEach((q,i)=>{const x=i*c;g.strokeRect(x+3,3,c-6,t-5);g.strokeRect(x+3,t+2,c-6,h-t-6);tx(q[0],x+c/2,t/2+1,t*.72);q[2]?(tx(q[1],x+c/2,t+(h-t)*.3,h*.27),tx(q[2],x+c/2,t+(h-t)*.7,h*.27)):tx(q[1],x+c/2,t+(h-t)/2,h*.34)});
['Key 1','PGM','BGD C','BGD D'].forEach((s,i)=>{g.fillStyle=Y;g.fillRect(4*c+3,i*h/4+2,c-6,h/4-4);tx(s,4.5*c,(i+.5)*h/4+1,h*.2,B)})}
