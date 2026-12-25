// FOR-A HVS-AUX units, all six panels. Scale .018 units per mm.
// Places come from panels.js (drawings on pages 9 to 11 and 21 to 23 of the HVS-AUX manual), colors from FOR-A's product photo.
const AUX_BUILD=(k,id)=>{
 const S=.018,T=k.T,INK='#141617',HOLE='#070808',ST=k.mat('#c3c8c9',{metalness:.7,roughness:.32}),LT='#b9b6bb',p=AUX_P[id];
 const matte=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m};
 const REAR=()=>{const m=matte('#1b1519');m.emissive.set('#1f1a1e').convertSRGBToLinear();return m};
 const M=v=>v*S,at=(q,o,x,y,z=0)=>k.put(q,o,M(x),M(y),z),grp=(q,x,y,z=0)=>k.group(q,M(x),M(y),z);
 const tx=(q,s,x,y,h=2,o={})=>{const {al,z,...r}=o,t=k.text(String(s),{h:M(h),color:LT,...r});if(al){t.geometry.computeBoundingBox();x+=al*(t.geometry.boundingBox.max.x/S)}return k.put(q,t,M(x),M(y),z??.005)};
 const screw=(q,x,y,r=2.4,z=0)=>{const g=grp(q,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a;k.put(g,b,0,0,M(1))}return g};
 const dc=()=>{const g=new T.Group;g.add(k.ring(M(4.6),M(2.8),M(5),ST));g.add(k.cyl(M(2.8),M(.6),HOLE));g.add(k.cyl(M(.8),M(4),ST));return g};
 const rj=()=>{const g=new T.Group,b=k.rj45();b.scale.set(.46,.46,TA?.1:.3);g.add(b);return g};
 const dsub=(w,h,n)=>{const g=new T.Group;g.add(k.dsub(M(w),M(h),n));for(const s of [-1,1]){const q=grp(g,s*(w/2+3.6),0);q.add(k.cyl(M(2.7),M(4),ST,{seg:6}));k.put(q,k.cyl(M(1.2),M(.2),HOLE),0,0,M(4))}return g};
 const logo=(q,x,y,w,c)=>{const [src,pw,ph]=LOGO.fora,t=new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,visible:false}),o=new T.Mesh(new T.PlaneGeometry(M(w),M(w*ph/pw)),t);if(typeof Image!='undefined'){const im=new Image;im.onload=()=>{const e=document.createElement('canvas');e.width=pw;e.height=ph;e.getContext('2d').drawImage(im,0,0);const m=o.material;m.alphaMap=new T.CanvasTexture(e);m.visible=true;m.needsUpdate=true;k.redraw&&k.redraw()};im.src=src}t.color.convertSRGBToLinear();o.userData.ink=1;return k.put(q,o,M(x),M(y),.005)};
 const glow=(m,hex,i=1)=>{m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=i};
 const H=p.H,D=p.D,W=p.W,X=W/2,A=W==480,TA=W==215,H2=H==88,Y=y=>H-y,zf=D/2,CASE=()=>matte('#1b1519'),B=new T.Group;k.scene.add(B);
 const first=AUX(id).view(),V=s=>s?.aux?.p==id?s.aux.v:first;
 // ---- case
 {const L=A?D-2:D;k.put(B,k.rbox(M(A?429:W),M(H-(A?1:0)),M(L),M(.6),CASE(),.01),0,M(H/2),-M(D/2));k.part('case',B,{zoom:TA?8:13,az:-30,el:30,at:[M(-X*.5),M(H),0]});
  if(TA){for(const s of [-1,1]){const f=k.face(B,s<0?'front':'rear',s*M(X),0,0),q=s<0?1:-1;screw(f,q*(zf-37.6),68,2.8);for(const y of [14,74])at(f,k.cyl(M(2),.004,HOLE),q*(zf-23.1),y,.002)}
   const r=k.face(B,'right',0,0,-M(zf));for(const x of [-97.5,97.5])for(const y of [10,78]){const g=grp(r,x,y,.004);g.add(k.cyl(M(6.4),M(3.6),'#101112',{top:M(5)}));k.part('feet',g,{zoom:5})}
   const u=k.face(B,'bottom',0,0,0);for(const x of [-88,88])screw(u,x,zf-37,2.6)}
  else if(!A){const t=k.face(B,'top',0,M(H),0);for(const x of [-110,110])screw(t,x,3,2.4)}}
 // ---- rack brackets (separate) or the wide front plate of the 16A, 32A and 64A
 const slot=(sh,s,y)=>{const e=new T.Path;const w=6.4,h=3.2,x=s*(231);e.moveTo(M(x-w+h),M(y-h));e.lineTo(M(x+w-h),M(y-h));e.absarc(M(x+w-h),M(y),M(h),-Math.PI/2,Math.PI/2);e.lineTo(M(x-w+h),M(y+h));e.absarc(M(x-w+h),M(y),M(h),Math.PI/2,Math.PI*1.5);sh.holes.push(e)};
 const F=k.face(null,'left',0,0,M(zf));
 if(A){const w=240,c=3,s=k.shape([[-w+c,0],[w-c,0],[w,c],[w,H-c],[w-c,H],[-w+c,H],[-w,H-c],[-w,c]].map(a=>a.map(M)));for(const q of [-1,1])for(const y of [6,H-6])slot(s,q,y);const o=k.ext(s,M(2),matte('#1b1519'),.004);k.put(F,o,0,0,-M(2));k.part('plate',o,{zoom:10,at:[M(-225),M(H/2),0]})}
 else if(!TA){const G=new T.Group;k.scene.add(G);for(const s of [-1,1]){const g=k.group(G,0,0,M(zf-2.3)),c=3,a=X,b=240,sh=k.shape([[s*a,0],[s*(b-c),0],[s*b,c],[s*b,H-c],[s*(b-c),H],[s*a,H]].map(q=>q.map(M)));for(const y of [6,H-6])slot(sh,s,y);g.add(k.ext(sh,M(2.3),matte('#1b1519'),.004));at(g,k.box(M(2.3),M(H),M(32),matte('#1b1519')),s*(X+1.2),H/2,-M(16));
   const f=k.face(g,s<0?'front':'rear',s*M(X+2.4),0,0);for(const y of H2?[16,72]:[12,32]){screw(f,(s<0?-1:1)*27,y,3)}
   k.part('ears',g,{zoom:9,az:s*28,el:12,at:[M(s*228),M(H/2),0]})}k.extra('ears',G)}
// ---- front
 const f=k.group(F,0,0,.003),lab=(s,x,y,h=1.9,o)=>tx(f,s,x,Y(y),h,o);
 if(A){const y=id=='a64'?5.8:5.8;logo(f,-191,Y(y),28,'#8c878c');tx(f,p.n,182.6,Y(4.7),2.8,{w:700});tx(f,'AUXILIARY UNIT',156.5,Y(4.9),2)}
 else if(TA){logo(f,-89.5,Y(6),28,'#8c878c');tx(f,p.n,85.6,Y(4.6),2.8,{w:700});tx(f,'AUXILIARY UNIT',59.5,Y(4.9),2)}
 else{logo(f,-191,Y(7),28.5,'#8c878c');tx(f,p.n,182.7,Y(4.5),2.8,{w:700});tx(f,'AUXILIARY UNIT',154.4,Y(4.8),2)}
 const LEDC={g:'#9ae812',r:'#ff2a1c',o:'#ff8a10'};
 ['POWER','BUSY','LOCK'].forEach((s,i)=>{const [x,y]=p.led[i],g=grp(f,x,Y(y)),m=k.cyl(M(1.9),M(.9),'#2a2522');g.add(k.ring(M(2.3),M(1.9),M(.5),matte('#0d0b0c')));g.add(m);k.part(['l-pwr','l-busy','l-lock'][i],g,{zoom:4});lab(s,x+(id=='c16'&&i==0?1:0),y-3.7);k.screens.push(st=>{const c=V(st).led[i],off=c[1]=='*'&&st?.aux?.t%2;glow(m,off?0:LEDC[c[0]]||0,1.1)})});
 // SETUP has a light label on the A and B panels
 [['setup','SETUP',p.set],['reset','RESET',p.rst]].forEach(([i,s,[x,y]])=>{const g=grp(f,x,Y(y));g.add(k.ring(M(2.3),M(1.7),M(.3),matte('#2a2428')));g.add(k.cyl(M(1.7),.003,HOLE));k.part(i,g,{zoom:4});if(!p.lcd&&i=='setup'){at(f,k.box(M(10.8),M(3),.003,'#66656d'),x,Y(y-3.7),.001);lab(s,x,y-3.7,1.9,{color:INK,z:.008})}else lab(s,x+(id=='c16'?1:0),y-3.7)});
 // button caps: gray-green on the 16A, 32A and 64A, white on the others; the color shows from inside
 const cap=(q,w,h,d,white,get)=>{const c0=white?'#969c9c':'#4c6059',c1=white?'#a6acac':'#5b7169',m=new T.MeshPhongMaterial({color:c0,shininess:60,specular:'#444444',emissive:'#000000'});m.color.convertSRGBToLinear();const o=k.rbox(M(w),M(h),M(d),M(Math.min(1.4,w*.12)),'#9aa0a0',.02);o.material=m;q.add(o);const i=k.rbox(M(w*.74),M(h*.74),M(.5),M(w*.2),'#a9b0b0',.008);i.material=m.clone();k.put(q,i,0,0,M(d-.3));
  k.screens.push(s=>{const v=V(s),[on,bl,dim]=get(v),e=on&&!(bl&&s?.aux?.t%2),b=.55+v.hi/18;for(const z of [o,i]){const a=z==i;z.material.emissive.set(e?(A?'#a0e020':'#58d83a'):A?'#7da394':'#cfe0d0').convertSRGBToLinear();z.material.emissiveIntensity=e?(a?1.1:.68)*b:dim?(a?.05:.03)*v.lo:0;z.material.color.set(e?(A?'#3a4a14':'#3a4040'):a?c1:c0).convertSRGBToLinear()}});return q};
 const disp=(q,w,h,z,get,px=128)=>{const o=k.screen(M(w),M(h),px,(c,a,b,s)=>get(c,a,b,V(s),s?.aux?.t||0));k.put(q,o,0,0,z);return o};
 for(const [x,y,w,h] of p.glass||[]){const g=grp(f,x,Y(y));g.add(k.frame(M(w),M(h),M(1),M(.8),M(.6),matte('#0c0a0b')));g.add(k.box(M(w-1.4),M(h-1.4),.004,matte('#090809')))}
 // light strips with the names of the SETUP menu, and the numbers under the buttons
 if(p.strip){const x0=TA?-59.4:-151,dx=TA?18.5:16.95,bw=TA?16:12.9,st=(x,y,w)=>at(f,k.box(M(w),M(3.9),.003,'#66656d'),x,Y(y),.001),st2=(s,x,y,h=2.1)=>lab(s,x,y,h,{color:INK,z:.008}),y1=p.strip[0],y2=p.strip[1]??y1,x2=TA?x0:1;
  ['AUX IP','NET MASK','SW IP','AUX ID'].forEach((s,i)=>{st(x0+dx*i,y1,bw);st2(s,x0+dx*i,y1,s=='NET MASK'?(TA?2.1:1.8):2.1)});st(x0+dx*5.5,y1,dx*3+bw);st2('OCTET',x0+dx*5.5,y1);st(x2+dx*3.5,y2,dx*7+bw);[128,64,32,16,8,4,2,1].forEach((n,i)=>st2(n,x2+dx*i,y2,2.3));
  p.keys.forEach((q,i)=>lab(i+1,q.x,q.ny,2.2))}
 p.keys.forEach((q,i)=>{const pid=id=='c16'&&i>15?(i==16?'take':'lockbtn'):'btn',g=grp(f,q.x,Y(q.y));g.add(k.box(M(q.w+1.2),M(q.h+1.2),.004,matte('#080708')));const b=k.group(g,0,0,0);cap(b,q.w,q.h,5,!A,v=>[v.k[i].on,v.k[i].bl,v.k[i].dim]);k.part(pid,g,{press:.03,zoom:4.5});
  if(q.dy){const n=grp(f,q.x,Y(q.dy),M(.5));disp(n,12.6,9.6,.004,(c,w,h,v)=>{const o=v.k[i];AUX_TXT(c,w,h,o.t,{c:o.dc,top:o.top,x:o.x})});k.part('name',n,{zoom:4.5})}});
 const small=(pid,[x,y],key,s)=>{const w=A?7.4:9.2,g=grp(f,x,Y(y));g.add(k.box(M(w+1),M(w+1),.004,matte('#080708')));cap(k.group(g,0,0,0),w,w,A?3.4:4.4,1,v=>[v.x[key]>0,v.x[key]==2,0]);k.part(pid,g,{press:.03,zoom:4});lab(s,x,y-(A?5.5:TA?7.9:7),1.9)};
 if(p.lk){small('lockbtn',p.lk,'lk','LOCK');small('take',p.tk,'tk',p.tn)}if(p.inh)small('inhibit',p.inh,'inh','INHIBIT');
 if(p.knob){const [x,y,r]=p.knob,g=grp(f,x,Y(y));g.add(k.cyl(M(r+.9),.004,matte('#080708')));const b=k.knob(M(r),M(13),{n:36,m:'#101012',mark:0});g.add(b);k.put(b,k.cyl(M(r*.8),M(.2),k.mat('#1a1a1c',{metalness:.5,roughness:.35})),0,0,M(13));k.part('encoder',g,{turn:.6,zoom:4.5})}
 // ---- connectors
 if(!TA)k.put(B,k.box(M(A?428:W-1),M(H-1.4),M(.6),REAR()),0,M(H/2),-M(zf+.1));else k.put(B,k.box(M(W-1),M(H-1),M(.4),REAR()),0,M(H/2),-M(zf+.05));
 const R=TA?k.face(null,'top',0,M(H),0):k.face(null,'right',0,0,-M(zf)),sx=TA?1:-1,K={color:'#d4d1d6'},pp=(i,o,x,y,z=4)=>{const g=grp(R,sx*x,y,M(.5));g.add(o);k.part(i,g,TA?{zoom:z,az:180,el:55}:{zoom:z});return g},rl=(s,x,y,h=2)=>{const t=tx(R,s,sx*x,y,h,{...K,z:.016});if(TA)t.rotation.z=Math.PI;return t},plate=(x,y,w,h)=>at(R,k.box(M(w),M(h),.004,'#c9ccce'),sx*x,y,.014);
 if(TA){pp('dcin',(()=>{const g=dc();g.add(k.cyl(M(6.4),M(2),ST,{seg:6}));g.scale.z=1;return g})(),-80.4,zf-34.4,4);const j=rj();j.rotation.z=Math.PI;pp('lan',j,72,zf-32.6,4);for(const x of [85.3,59])screw(R,x,zf-32,2.4);for(const x of [-88,88])screw(R,x,zf-5.4,3);rl('LAN',72,zf-22.2,2);rl('DC12V IN',-80.4,zf-19,1.9);rl('⊖⊙⊕',-80.4,zf-23,2);plate(-36.4,zf-29.7,57,15)}
 else if(A){const y=H2?60.9:23.2,L=H2?63.5:25.6;pp('dcin',dc(),-170.8,y);rl('DC12V IN',-170.8,y-10.8);rl('⊖⊙⊕',-170.8,y-16.3,2.2);at(R,k.cyl(M(1.4),.004,HOLE),188.9,y,.012);pp('lan',rj(),178.7,L);rl('LAN',178.7,L+11.4,1.9);for(const x of [-201,-15.8,200.4])for(const q of H2?[6.9,74.8]:[7.1,37.2])screw(R,-x,q,2.8,.012);plate(-107,H2?13:12.7,57,15)}
 else{for(const [n,x] of [[1,-188.1],[2,-167]]){pp('dcin',dc(),x,20.8);rl(n,x,36.6,2)}rl('DC12V IN',-177,40,1.9);rl('⊖⊙⊕',-177,35,2);pp('lan',rj(),133.2,23.4);rl('LAN',133.2,35,1.9);pp('service',dsub(16.5,9,9),173,21.8);rl('SERVICE',173,30.3,1.9);plate(-106.9,12.3,56,14)}
};
