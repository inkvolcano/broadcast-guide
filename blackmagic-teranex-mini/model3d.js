/* Teranex Mini 3D model. Small models: s = 10/819 units per drawing pixel, 5.85 px per mm (140 x 44.5 x 170 mm with connectors). 8K models: s = 12/1202, 5.72 px per mm (210 x 44 x 176 mm). */
window.TERA_BUILD=(m,flaps)=>k=>{
 const T=THREE,K=m.k8,W=K?1202:819,s=(K?12:10)/W,u=K?5.724:5.85,b=BM(k,s),io=b.io(u),D=K?{H:251,B:240,L:810,th:31,bulge:19,foot:261,top:0}:{H:256,B:248,L:837,th:32,bulge:19,foot:263,top:0};
 const root=k.group(null,0,0,0),yc=D.foot/2,Y=y=>(yc-y)*s,c='#24272a',zf=D.L/2+D.th+D.bulge;flaps.length=0;
 /* powder coat grain */
 const cv=document.createElement('canvas');cv.width=cv.height=256;{const x=cv.getContext('2d'),d=x.createImageData(256,256);let r=11;for(let i=0;i<65536;i++){r=r*16807%2147483647;const a=214+r%42;d.data.set([a,a,a,255],i*4)}x.putImageData(d,0,0)}
 const coat=n=>{const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n,n);t.encoding=T.sRGBEncoding;const q=b.body(c).clone();q.map=t;return q},paint=coat(1/(110*s));
 const F={front:k.face(root,'left',0,Y(D.H/2),zf*s),rear:k.face(root,'right',0,Y(D.B/2),-D.L/2*s),L:k.face(root,'front',-W/2*s,Y(D.B/2),0),R:k.face(root,'rear',W/2*s,Y(D.B/2),0),top:k.face(root,'top',0,Y(0),0),base:k.face(root,'bottom',0,Y(D.B),0)};
 /* sleeve, open at the back with the rear plate set in */
 const sl=k.frame(W*s,D.B*s,(D.L-6)*s,7*s,8*s,paint);k.put(F.rear,sl,0,0,-D.L*s);
 {/* the last few millimetres are open at the bottom, as on the real cover */const a=W/2,h=D.B/2,q=8,w=7,g=new T.Shape,A=(x,y)=>[x*s,y*s];g.moveTo(...A(-a,-h));g.lineTo(...A(-a+w,-h));g.lineTo(...A(-a+w,h-w));g.lineTo(...A(a-w,h-w));g.lineTo(...A(a-w,-h));g.lineTo(...A(a,-h));g.lineTo(...A(a,h-q));g.absarc((a-q)*s,(h-q)*s,q*s,0,Math.PI/2);g.lineTo(...A(-a+q,h));g.absarc((-a+q)*s,(h-q)*s,q*s,Math.PI/2,Math.PI);g.closePath();k.put(F.rear,k.ext(g,6.02*s,paint,0),0,0,-6*s)}
 const PR=K?b.map(0,0,W,D.B):b.map(8,10,W,D.B),pl=k.box((W-15)*s,(D.B-8)*s,5*s,coat(1/(90*s)));k.put(F.rear,pl,0,-4*s,-5.5*s);const inb=k.box((W-16)*s,(D.B-16)*s,.5*s,b.black());inb.castShadow=false;k.put(F.rear,inb,0,0,-(D.L-4)*s);
 const zr=-3; /* surface of the rear plate */
 /* sides: vents and screws */
 for(const [f,g] of [[F.L,1],[F.R,-1]]){/* x runs from the front edge of the sleeve; on the left side the front is at the left of the face */
  const P=(x,y)=>[(-g*(x-D.L/2))*s,(D.B/2-y)*s],vt=K?b.vent(456,180,17.5,{full:1,r:.46}):b.vent(418,166,21.8,{full:1,r:.41});if(g>0)vt.scale.x=1;else vt.scale.x=-1;vt.material.side=T.DoubleSide;const vx=K?(261+717)/2-98:(556+1377)/2*.5095-51,vy=K?122:(305+632)/2*.5095-111;k.put(f,vt,...P(vx,vy),.4*s);k.part('vent',vt,{zoom:9});
  const sc=K?[[116,124],[662,124]]:[[(161-100)*.5095,(371-218)*.5095],[(161-100)*.5095,(571-218)*.5095],[(497-100)*.5095,(457-218)*.5095],[(1444-100)*.5095,(457-218)*.5095]];
  for(const [i,[x,y]] of sc.entries()){const q=b.screw(17,1,'#1d2022');q.rotation.z=i<2&&!K?.12:0;k.put(f,q,...P(x,y),-.3*s);if(!K&&i<2)k.part('screws',q,{zoom:4})}}
 if(K)for(const [x,y] of [[.06,60],[.5,60],[.94,60],[.19,770],[.83,770]]){const q=b.screw(9);k.put(F.top,q,(x-.5)*W*s,(y-D.L/2)*s*-1*-1,-.4*s)}
 /* 8K: the sleeve is cut away behind the front panel, with the dark inner frame showing */
 if(K)for(const [f,g] of [[F.L,1],[F.R,-1]]){const e=k.mesh(new T.ShapeGeometry(k.shape([[0,62],[11,71],[17,82],[17,166],[11,176],[0,185]].map(([x,y])=>[-g*(x-D.L/2)*s,(D.B/2-y)*s]))),b.body('#0c0e0f'));e.material.side=T.DoubleSide;k.put(f,e,0,0,.3*s)}
 /* rubber feet */
 const ft=b.body('#0c0d0e'),fy=K?[287-98,784-98]:[246-51,761-51],fx=K?[127,1077]:[155,664],fr=K?53:58;for(const x of fx)for(const y of fy){const g=k.mesh(b.lathe([[fr,-1],[fr,2],[fr*.95,5],[fr*.76,D.foot-D.B],[0,D.foot-D.B]],44),ft);k.put(F.base,g,(x-W/2)*s,(D.L/2-y)*-s,0);k.part('feet',g,{zoom:9})}
 /* names and lines */
 const G='#aeb4b7',ink='#e4e7e7',lab=(x,y,t,o={})=>{const n=t.split('\n');n.forEach((l,i)=>b.text(F.rear,l,PR(x,y+(i-(n.length-1)/2)*13),K?13:11.4,{c:K?ink:'#a9afb2',z:zr+.35}))};
 const part=(id,o,p={})=>id&&k.part(id,o,{zoom:5,...p}),put=(o,x,y,z=zr)=>k.put(F.rear,o,...PR(x,y),z*s);
 /* rear connectors */
 for(const [t,x,y,id,l,o={}] of m.R){
  if(t=='b'){const g=put(b.bncs([[0,0]],K?1.98:2.06),x,y);part(id,g);if(l)lab(x,o.ly??(y>150?246:140),l)}
  if(t=='j'){const g=put(b.rj45(o.w||90,o.h||70,{led:false}),x,y);if(!K)g.rotation.z=Math.PI;part(id,g);lab(x,o.ly??246,l)}
  if(t=='h'){part(id,put(io.hdmi(),x,y));lab(x,o.ly,l)}
  if(t=='d'){part(id,put(io.dp(),x,y));lab(x,o.ly,l)}
  if(t=='c')part(id,put(io.usbc(),x,y));
  if(t=='s'){part(id,put(io.sfp(),x,y));lab(x,o.ly??242,l)}
  if(t=='m'||t=='f'){part(id,put(t=='m'?io.xlrm():io.xlrf(),x,y));lab(x,240,l)}
  if(t=='r'){part(id,put(io.rca(o.c),x,y));if(l)lab(x,o.ly,l)}
  if(t=='t'){part(id,put(io.toslink(),x,y));lab(x,o.ly,l)}
  if(t=='o')part(id,put(io.led(),x,y,zr+.3));
  if(t=='p')lab(x,y,l);
  if(t=='i')b.line(F.rear,PR,[[x,y-5],[x,y+5]],'#8f9598',1);
  if(t=='k'){/* bracket: x, x2, line y, text */const x2=y,yy=id,tx=l,n=tx.length*(K?7.4:7.6)+24,mx=(x+x2)/2,e=o.down?yy+18:yy-(K?18:23),g=k.group(F.rear,0,0,(zr+.1)*s);b.line(g,PR,[[x,e],[x,yy],[mx-n/2,yy]],'#8f9598',1.1);b.line(g,PR,[[mx+n/2,yy],[x2,yy],[x2,e]],'#8f9598',1.1);for(const q of [x,x2])k.put(g,k.mesh(new T.CircleGeometry(2.6*s,12),k.mat('#8f9598')),...PR(q,e),.6*s);lab(mx,yy,tx)}
  if(t=='q'){/* monitor symbol above the USB-C output */const g=k.group(F.rear,0,0,(zr+.1)*s);b.line(g,PR,[[x-7,y-6],[x+7,y-6],[x+7,y+6],[x-7,y+6],[x-7,y-6]],ink,1.6);for(const q of [-12,12])b.line(g,PR,[[x+q,y-7],[x+q,y+7]],ink,1.6)}
  if(t=='w'){const g=k.group(F.rear,...PR(x,y),zr*s);g.add(k.mesh(b.lathe([[15,0],[15,2.5],[13,4],[0,4]],24),b.body('#22262a')));const st=k.shape([...Array(12)].map((_,i)=>{const a=i*Math.PI/6,r=(i%2?6:8.6)*s;return[Math.cos(a)*r,Math.sin(a)*r]}));k.put(g,k.ext(st,.3*s,b.black(),0),0,0,4.1*s)}
  if(t=='e'){const g=b.iec(137,175,1);k.put(F.rear,g,...PR(x,y),zr*s);part('power',g)}}
 if(!K){const g=b.iecf(174,197,1);put(g,117,118);part('power',g)}
 /* ---- fronts ---- */
 const PF=b.map(0,0,W,D.H),Zd=b.domeZ(D.H,D.bulge),d=D.th+D.bulge,tilt=y=>-Math.atan((Zd(y+1)-Zd(y-1))/2),on=(g,o,x,y,z=0)=>{k.put(g,o,...PF(x,y),(Zd(y)+z)*s);o.rotation.x=tilt(y);return o};
 const usbIcon=(g,x,y,q=1)=>{const col='#0b0c0d',a=k.group(g,0,0,0);on(g,a,x,y,1.2);const ln=(X,Y,w,h,r=0)=>{const e=k.box(w*q*s,h*q*s,.3*s,b.body(col));e.rotation.z=r;e.castShadow=false;k.put(a,e,X*q*s,Y*q*s,0)},dot=(X,Y,r)=>k.put(a,k.mesh(new T.CircleGeometry(r*q*s,18),b.body(col)),X*q*s,Y*q*s,.2*s);ln(0,0,46,2.4);dot(-26,0,5);const tr=k.mesh(k.shape?new T.ShapeGeometry(k.shape([[24*q*s,4*q*s],[24*q*s,-4*q*s],[31*q*s,0]].reverse())):0,b.body(col));k.put(a,tr,0,0,.2*s);ln(-10,5,14,2.2,.9);ln(3,9.5,14,2.2);dot(11,9.5,3.4);ln(-2,-5,14,2.2,-.9);ln(9,-9.5,12,2.2);ln(16,-9.5,7,7)};
 const flap=(g,x1,x2,y1,y2,dep,icons,inside)=>{/* recess with what is behind the cover, and the hinged cover itself */
  const back=k.box((x2-x1+4)*s,(y2-y1+26)*s,1*s,b.body('#101213'));k.put(g,back,...PF((x1+x2)/2,(y1+y2)/2-6),-dep*s);inside();
  const h=k.group(g,...PF((x1+x2)/2,y2-2),Zd(y2)*s),q=k.group(h,-PF((x1+x2)/2,0)[0],-PF(0,y2-2)[1],-Zd(y2)*s);const sk=b.skin({W,H:D.H,bulge:D.bulge,d:dep*.45,out:b.rr(x1+1.6,y1+1.6,x2-1.6,y2-1.6,9),off:-1.2,m:b.body('#1b1e20')});q.add(sk);const bk=k.box((x2-x1-8)*s,(y2-y1-8)*s,2*s,b.body('#131516'));k.put(q,bk,...PF((x1+x2)/2,(y1+y2)/2),-dep*.45*s);icons(q);flaps.push(v=>h.rotation.x=v*1.62);k.part('flap',h,{zoom:5})};
 const small=(g,usb)=>{const x1=K?22:22,x2=K?133:136,y1=K?128:132,y2=K?232:238;flap(g,x1,x2,y1,y2,42,q=>usbIcon(q,(x1+x2)/2,K?180:187,.85),()=>{const o=usb=='c'?io.usbc():io.usbm();k.put(g,o,...PF((x1+x2)/2,(y1+y2)/2),-38*s);k.part('usb',o,{zoom:3})});return{y1:y1-(K?14:17),y2,x1,x2}};
 const smart=(g)=>{const h=small(g,K?'c':'m'),X=K?[598,686]:[199.5,289.5],Yk=K?[57,126.5,195]:[57.5,127.5,199.5],kw=K?77:79,kh=K?57:58,ho=[b.rr(h.x1,h.y1,h.x2,h.y2,10)];
  const keys=[['1','2','SET'],['MENU','VIDEO','AUDIO']];for(const i of [0,1])for(const j of [0,1,2])ho.push(b.rr(X[i]-kw/2-2,Yk[j]-kh/2-2,X[i]+kw/2+2,Yk[j]+kh/2+2,9));
  const L=K?[776,1042,25,228]:[380,654,24,232];ho.push({...b.rr(L[0],L[2],L[1],L[3],9),n:12});
  g.add(b.skin({W,H:D.H,bulge:D.bulge,d,out:b.rr(0,0,W,D.H,8),holes:ho,c}));k.put(g,k.box((W-20)*s,(D.H-20)*s,1*s,b.black()),0,0,-(d-1)*s);
  for(const i of [0,1])for(const j of [0,1,2]){const t=keys[i][j],o=k.group(g,0,0,0);on(g,o,X[i],Yk[j],K?2:1);o.add(k.rbox(kw*s,kh*s,9*s,8*s,b.body('#191c1e',{roughness:.6}),2.2*s));k.put(o,k.text(t,{h:17.5*s,w:700,color:'#f0f2f2'}),0,0,11.6*s);k.part({1:'b1',2:'b2',SET:'set',MENU:'menu',VIDEO:'vid',AUDIO:'aud'}[t],o,{press:1,zoom:5})}
  const lw=L[1]-L[0],lh=L[3]-L[2],q=k.group(g,...PF((L[0]+L[1])/2,(L[2]+L[3])/2),-10*s);q.add(k.rbox(lw*s,lh*s,11*s,9*s,b.black(),.8*s));k.put(q,k.screen((lw-9)*s,(lh-9)*s,900,(x,a,z,st)=>TERA_LCD(x,a,z,st?.lcd||{k8:K,name:K?'Studio 1':m.n})),0,0,12.4*s);k.part('lcd',q,{zoom:5});
  const kn=b.spin(K?48:49,52);k.put(g,kn,...PF(K?1123:738,K?126:129),0);k.part('knob',kn,{turn:1,zoom:5})};
 /* printed names: one scale for all models, set by the measured width of a known name */
 const title=(g)=>{const fit=(r,h,w)=>{let t=0;for(const [q] of r)t+=k.text(q,{h:h*s}).geometry.parameters.width;return w*s/t},row=(R0,x,y,h,f)=>{let at=0;const a=k.group(g,0,0,0);on(g,a,x,y,.5);for(const [t,col,w] of R0){const q=k.text(t+' ',{h:h*s,color:col,align:'left',w});q.position.x=at;a.add(q);at+=q.geometry.parameters.width-10/50*h*s*.6}a.scale.x=f};
  const h1=30,h2=K?39:36;row([['Teranex','#f0a020',600],['Mini','#a3a9ac',500]],K?24:24,K?28:45.5,h1,fit([['Teranex Mini']],h1,K?153:155));
  const words=(m.t||m.n).split(' ').map(w=>/^(12G|8K)$/.test(w)?[w,'#8f979c',700]:w=='to'?[w,'#f4f6f6',400]:[w,'#ffffff',700]);const mg=words;row(mg,K?24:24,K?61:79,h2,fit([['SDI to HDMI 12G']],h2,K?268:268))};
 if(K){smart(F.front);title(F.front)}
 else{
  const g=k.group(F.front,0,0,0),x1=22,x2=263,y1=132,y2=238,base=b.rr(x1,y1,x2,y2,10),tab=y=>{const t=(y-119)/(132-119);return t>=1?null:t};
  /* opening: the cover plus the finger notch above it */
  const ho={y1:119,y2,r:10,n:3,L:y=>{const t=tab(y);return t==null?base.L(y):100-28*(t*t*(3-2*t))-(t>.97?12:0)},R:y=>{const t=tab(y);return t==null?base.R(y):188+28*(t*t*(3-2*t))+(t>.97?12:0)}};
  g.add(b.skin({W,H:D.H,bulge:D.bulge,d,out:b.rr(0,0,W,D.H,8),holes:[ho],c}));k.put(g,k.box((W-20)*s,(D.H-20)*s,1*s,b.black()),0,0,-(d-1)*s);
  flap(g,x1,x2,y1,y2,44,q=>{usbIcon(q,78,185,.95);[0,0,1,1,0,1].forEach((dn,i)=>{const o=k.rbox(9.6*s,26*s,.4*s,4.6*s,b.body('#0b0c0d'),0);on(q,o,164+13.2*i,185,-.7);const n=k.rbox(5.4*s,10*s,.4*s,2.6*s,b.body('#1b1e20'),0);on(q,n,164+13.2*i,185+(dn?6:-6),-.2)})},()=>{
   /* raised rim with the window, then USB and switches */
   const fr=k.shape([[x1+2,y1+2],[x2-2,y1+2],[x2-2,y2-2],[x1+2,y2-2]].map(p=>PF(...p)).reverse()),p=new T.Path;[[40,141],[245,141],[245,219],[40,219]].map(q=>PF(...q)).forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();fr.holes.push(p);k.put(g,k.ext(fr,18*s,b.body('#1e2124'),.4*s),0,0,-42*s);
   const o=io.usbm();k.put(g,o,...PF(77,194),-42*s);k.part('usb',o,{zoom:3});const dp=io.dip();k.put(g,dp.g,...PF(173,175),-52*s);dp.set(m.sw0);k.screens.push(st=>dp.set(st?.sw));k.part('dip',dp.g,{zoom:3})});
  title(g);const bd=k.group(g,0,0,0);on(g,bd,697,217,.5);const t1=k.text('12G',{h:24*s,color:'#e8961c',w:700}),t2=k.text('SDI',{h:21*s,color:'#8f979c',w:700});t1.scale.x=1.45;t2.scale.x=1.3;k.put(bd,t1,-29*s,0,0);k.put(bd,t2,30*s,0,0);
  const ld=k.group(g,0,0,0);on(g,ld,775,217,.4);ld.add(k.mesh(new T.CircleGeometry(8*s,24),b.black()));k.put(ld,k.mesh(new T.SphereGeometry(5.6*s,18,10),k.mat('#ffffff',{emissive:'#ffffff',emissiveIntensity:.9})),0,0,.2*s);k.part('led',ld,{zoom:4});
  /* optional Smart Panel instead of the basic panel */
  const sm=k.group(F.front,0,0,0);smart(sm);k.extra('smart',g,true);k.extra('smart',sm);
}
};
