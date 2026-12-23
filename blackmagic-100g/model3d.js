/* 3D models of the 100G converters. K = 2.7435 parts.js pixels per mm, M = 3D units per mm. */
window.HG_QSFP=(k,b,M)=>{const T=k.T||THREE;const g=new T.Group,ni=b.nickel(),o=k.shape([[-10.15,-5.05],[10.15,-5.05],[10.15,5.05],[-10.15,5.05]].map(p=>p.map(v=>v*M))),p=new T.Path;[[-9.3,-4],[9.3,-4],[9.3,4.3],[-9.3,4.3]].forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*M,y*M));p.closePath();o.holes.push(p);g.add(k.ext(o,1.4*M,ni,.12*M));k.put(g,k.box(18.8*M,8.5*M,.1*M,b.black()),0,.1*M,.12*M);k.put(g,k.box(16.6*M,3.4*M,.5*M,b.body('#15181a')),0,-1.6*M,.35*M);k.put(g,k.box(18.4*M,1*M,.6*M,k.mat('#5a5652',{metalness:.8,roughness:.45,envMapIntensity:.4})),0,3.7*M,.4*M);
  const gd=k.mat('#e3b34a',{metalness:.8,roughness:.3});for(const y of [-.55,-1.5])g.add(b.merge([...Array(19)].map((_,i)=>[new T.BoxGeometry(.42*M,.7*M,.08*M),(i-9)*.8*M,y*M,.66*M]),gd));for(const x of [-7,7])k.put(g,k.box(1.6*M,.5*M,.5*M,ni),x*M,5.2*M,.5*M);return g};
window.HG_BUILD=m=>k=>{
 const T=k.T||THREE,K=2.7435,W=1324,H=m.H*K,s=11/W,M=K*s,b=BM(k,s),C=b.io(K),root=k.group(null,0,0,0),keys={},zF=m.DP/2*M,grey='#202427',blk='#121516',two=m.u==2;
 const XC=241.25,YM=m.H/2,P=(x,y)=>[(x-241.3)*M,(YM-y)*M],F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF);
 const EDGE=two?4:4.5,MID=two?9.2:8,TIP=two?19.5:15.5,face=h=>MID-(MID-EDGE)*Math.abs(h)/YM;
 const at=(f,o,x,y,i,z,p={})=>{b.put(f,o,P(x,y),(z||0)*K);if(i)k.part(i,o,{zoom:3.6,...p})};
 const bd=(w,h,d,c)=>k.box(w*M,h*M,d*M,b.body(c));
 k.put(root,bd(426,m.H-1.4,m.DP-1,'#1f2325'),0,0,0);
 /* ears, with the front lip of the case around the grille */
 b.rack(F,(x,y)=>[(x-W/2)*s,(H/2-y)*s],W,H,two?[16.5,226]:[16.5,104.5],'#1e2224',{d:7,z:-7});
 for(const h of [1,-1])k.put(F,bd(432.3,.8,EDGE-1,grey),0,h*(YM-.4)*M,(EDGE-1)/2*M);for(const x of [25.8,456.8])k.put(F,bd(1.2,m.H,EDGE,grey),P(x,0)[0],0,EDGE/2*M);k.put(F,bd(430,m.H-2,.3,'#050607'),0,0,.15*M);
 /* folded solid: a polygon in mm (x from left, h = height above the middle) that follows the angled face */
 const fold=(pts,d,up)=>{const g=k.ext(k.shape(pts.map(([x,h])=>[(x-241.3)*M,h*M])),d*M,b.body(grey),0).geometry,q=g.index?g.toNonIndexed():g,p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+(face(p.getY(i)/M)-d+(up||0))*M);q.computeVertexNormals();return q};
 const clip=(poly,ax,lim,sg)=>{const o=[];poly.forEach((a,i)=>{const c=poly[(i+1)%poly.length],ia=sg*(a[ax]-lim)<=1e-6,ic=sg*(c[ax]-lim)<=1e-6;if(ia)o.push(a);if(ia!=ic){const t=(lim-a[ax])/(c[ax]-a[ax]);o.push([0,1].map(j=>a[j]+(c[j]-a[j])*t))}});return o};
 /* chevron bars: 7.8 mm wide, 17.8 mm apart, meeting in an X at the middle. 1U bars lean a little more than 2U bars */
 const lean=two?.97:1.17,bars=[];for(const sx of [-1,1])for(const sy of [-1,1])for(let n=-3;n<13;n++){let q=[[-3.9,0],[3.9,0],[3.9+lean*YM,YM],[-3.9+lean*YM,YM]].map(([u,h])=>[u+n*17.8,h]);q=clip(clip(q,0,0,-1),0,sx<0?214.7:214.9,1);if(q.length>2)bars.push([fold(q.map(([u,h])=>[XC+sx*u,sy*h]),4.4)])}
 F.add(b.merge(bars,b.body(grey)));
 /* hexagon mesh behind the bars */
 {const w=430,h=m.H-2,cv=document.createElement('canvas'),z=4096/w;cv.width=4096;cv.height=Math.round(h*z);const g=cv.getContext('2d');g.fillStyle='#24292c';g.fillRect(0,0,cv.width,cv.height);const r=2.55,dx=5.45,dy=4.72,nr=Math.floor((YM-4)/dy);for(let i=-nr;i<=nr;i++)for(let j=-40;j<=40;j++){const x=(XC-26.3+(j+((i&1)?.5:0))*dx)*z,y=(h/2+i*dy)*z;if(x<0||x>cv.width)continue;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;g.lineTo(x+r*z*Math.cos(t),y+r*z*Math.sin(t))}g.closePath();g.fillStyle='#030404';g.fill();g.strokeStyle='#3a4145';g.lineWidth=z*.28;g.stroke()}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;const pg=new T.PlaneGeometry(w*M,h*M,1,2),p=pg.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.max(.5,face(p.getY(i)/M)-4)*M);F.add(new T.Mesh(pg,new T.MeshBasicMaterial({map:t,toneMapped:false})))}
 /* control panel on the right, with its arrow-shaped left end */
 {const h=22,x0=two?350.2:350.7,tip=two?328:327.5;F.add(b.merge([1,-1].map(q=>[fold([[tip,0],[457.4,0],[457.4,q*h],[x0,q*h]],5,1)]),b.body(grey)));if(two)for(const q of [1,-1])b.put(F,bd(107,.7,3,'#2a2f32'),P(404,YM-q*22.2),(face(22)-1)*K)}
 const on=h=>face(h)+1;
 at(F,k.rbox(49.5*M,38.8*M,2.4*M,3.2*M,b.body('#0c0e0f'),.4*M),375.4,YM,null,MID-.6);at(F,b.display(44.9*K,34.6*K,(c,a,z,st)=>IPC_LCD(c,a,z,st?.lcd||(m.lcd||HG_HOME(m)))),375.4,YM,'lcd',MID+1.75);
 for(const [t,dy,id] of m.keys||[['MENU',-12.7,'menu'],['SET',0,'set'],['IN\nOUT',12.9,'inout']]){const g=b.tile(25,25,t,{c:blk,tc:'#eef1f1',h:7.4,d:5});keys[t.replace('\n','/')]=g;g.rotation.x=0;at(F,g,442.7,YM+dy,id,on(dy)-.7,{press:1})}
 k.screens.push(st=>{const l=st?.lit||{};for(const t in keys)if(t!='SPK')keys[t].userData.lit(l[t]?'#4b5558':null)});
 {const g=new T.Group,tr=new T.Group,z=(TIP-on(0))*K;g.add(k.mesh(b.lathe([[27,0],[27,2],[26,3],[21.4,3]],56),b.body('#0a0b0c')));tr.add(k.mesh(b.lathe([[21,1],[21,z-4],[20.2,z-1.2],[18.6,z],[17,z-.6],[16,z-1.2],[0,z-1.6]],64),b.body('#23282b',{roughness:.5})));g.add(tr);at(F,g,419.6,YM,'knob',on(0),{turn:1})}
 const name=(t,x,x2,y,h,c,z)=>{const q=k.text(t,{h:h*s,color:c,align:'left',w:600});q.scale.x=(x2-x)*M/q.geometry.parameters.width;b.put(F,q,P(x,y),z)};
 /* name bar */
 {const bar=k.shape([[32.4,14.7],[167,14.7],[174.2,22],[167,29.3],[32.4,29.3]].reverse().map(([x,y])=>[(x-241.3)*M,(22-y)*M])),z=MID+1;k.put(F,k.ext(bar,(z-1.5)*M,b.body('#1b1f22'),.5*M),0,0,1.5*M);const Y=y=>YM-22+y;
  {const g=new T.Group;g.add(k.rbox(9.6*M,4*M,.3*M,1.8*M,b.black(),0));g.add(C.usbc());at(F,g,41.7,Y(22),'usb',z)}
  if(!m.plain){
  {const j=new T.Group,n=b.nickel();n.side=T.DoubleSide;j.add(k.mesh(b.lathe([[13,0],[13,2.4],[12,3.4],[9.6,3.4],[8.8,2.4],[8.8,.5]],44),n));k.put(j,k.mesh(new T.CircleGeometry(8.9*s,32),b.black()),0,0,.6*s);at(F,j,57.6,Y(22),'phones',z)}
  {const g=b.tile(25,25,' ',{c:blk,d:5}),L=k.mat('#f2f5f5',{roughness:.6}),i=new T.Group;k.put(i,k.ext(k.shape([[-6,-2],[-3.4,-2],[0,-5],[0,5],[-3.4,2],[-6,2]].map(p=>p.map(v=>v*s))),.2*s,L,0),0,0,6.4*s);for(const r of [2.6,4.6,6.6]){const a=k.mesh(new T.RingGeometry((r-.6)*s,(r+.4)*s,20,1,-.75,1.5),L);k.put(i,a,.2*s,0,6.6*s)}i.scale.setScalar(.95);g.add(i);keys.SPK=g;at(F,g,73.8,Y(22),'spkbtn',z-.7,{press:1})}
  {const g=new T.Group;for(const x of [-2.75,0,2.75])k.put(g,k.rbox(1.5*M,7.2*M,.3*M,.7*M,b.black(),0),x*M,0,0);at(F,g,88.4,Y(22),'speaker',z)}
  }
  for(const [t,x,x2,c] of [['Blackmagic',95.2,118.9,'#f29a1c'],[m.bar||m.n,119.8,m.tx,'#f4f6f6']]){name(t,x,x2,Y(22),13,c,z*K+.3)}}
 if(!m.noip)name('2110',459.5,471.4,YM,11,'#f29a1c',.4);if(!m.noip)name('IP',472.4,480,YM,11,'#f4f6f6',.4);if(m.id=='expander'){name('12G',3,11.8,22,11,'#f29a1c',.4);name('SDI',12.8,21.8,22,10,'#f4f6f6',.4)}
 /* rear plate, seen from behind */
 k.put(R,bd(424,m.H-2.6,.4,'#191c1e'),0,0,-.2*M);const r=k.group(R,0,0,0);b.line(r,P,[[30.5,1.4],[452,1.4]],'#0b0c0d',1.6);
 {const w=424,cv=document.createElement('canvas'),z=4096/w;cv.width=4096;cv.height=Math.round(m.H*z);const g=cv.getContext('2d');for(const [y,x0,x1,n] of m.vents)for(let i=0;i<n;i++){const x=(x0+(x1-x0)*i/(n-1)-241.3+w/2)*z,yy=y*z;g.beginPath();for(const [a,c] of [[0,-2.1],[1.9,-1.1],[1.9,1.1],[0,2.1],[-1.9,1.1],[-1.9,-1.1]])g.lineTo(x+a*z,yy+c*z);g.closePath();g.fillStyle='#010202';g.fill();g.strokeStyle='#33383b';g.lineWidth=z*.18;g.stroke()}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;k.put(r,new T.Mesh(new T.PlaneGeometry(w*M,m.H*M),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false})),0,0,.05*M)}
 const qsfp=()=>HG_QSFP(k,b,M);
 const lab=(t,x,y,h=6.2)=>t&&b.text(r,t,P(x,y),h),B={};
 for(const [t,x,y,id,l,ly,h2] of m.rear){
  if(t=='bnc'){(B[id]??=[]).push(P(x,y));lab(''+l,x-8.1,y-5.9,6);if(id=='sdiin')b.put(r,k.mesh(new T.ShapeGeometry(k.shape([[1.4,1.6],[1.4,-1.4],[-1.6,-1.4]].map(p=>p.map(v=>v*M)))),b.body('#0d0f10')),P(x+7.3,y+7),.3)}
  else if(t=='br')b.bracket(r,P,x,y,id,l,{h:6.4,tw:(l.length*3.9+9)/K,end:3,up:true});else if(t=='tx')lab(id,x,y,l);else if(t=='led')b.put(r,C.led(),P(x,y),.4);
  else if(t=='iecf'){at(r,b.iecf(l*K,ly*K),x,y,id)}else if(t=='rj'){at(r,b.rj45((m.rj?.[0]||16.8)*K,(m.rj?.[1]||14.5)*K),x,y,id);lab(l,x,ly,h2)}else if(t=='qsfp'){at(r,qsfp(),x,y,id);lab(l,x,ly,h2)}else if(t=='hdmi')at(r,C.hdmi(),x,y,id)}
 for(const id in B){const g=b.bncs(B[id]);r.add(g);k.part(id,g,{zoom:5.5})}
 /* sides, as in the size drawing: x = mm behind the front of the ears */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,213*M),A=(o,x,y,z)=>b.put(g,o,[(m.DP/2-x)*M*n,(YM-y)*M],z*K);
  k.put(g,k.box(44*M,(m.H-.4)*M,2.6*M,b.body('#1e2224')),(m.DP/2-21.8)*M*n,0,1.3*M);const y2=two?[11.6,76.8]:[10,34.2];for(const y of y2)A(b.screw(12,0,'#25292b'),36.5,y,2.6);A(b.screw(12,0,'#25292b'),20.4,YM,2.6);
  for(const [x,y] of two?[[179.8,11.8],[185.6,44.2],[179.8,76.8]]:[[180.5,10],[180.5,34.2]])A(b.screw(5.6,0,'#17191b'),x,y,.1)}
 return b};
