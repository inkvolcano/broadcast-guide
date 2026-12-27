/* EVS XR-NEO server on a PMX2-6801S or PMX2-6991S, with an SDI or an IP back panel.
   Places: front and rear drawings in the XR-NEO installation and configuration manual 1.9, printed pages 2, 3, 5 and 6, measured over a rack width of 482.6 mm. The depth is not in the manual. All numbers in mm. */
window.XRNEO=(k,md)=>{
 const T=k.T,u=.0325,S=md[0]=='s',big=md.slice(1)=='69',root=k.group(null,0,0,0),H=88,D=600;
 const M=(c,r,m,e)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:e});
 const face=M('#25272a',.8,.1,.12),lid=M('#1d1f22',.75,.2,.15),gray=M('#85898c',.6,.45,.4),brk=M(big?'#b9bcbe':'#d3d5d6',.45,.35,.45),steel=M('#b9bdc0',.3,.75,.75),black=M('#0c0d0e',.6,.05,.15),dark=M('#040405',.95,0,.03),teal=M('#17868a',.5,.05,.3),white=M('#e6e7e4',.5,.03,.3),gold=M('#a98c45',.35,.7,.6),blue=M('#2748b8',.5,.05,.35),mark=M('#7f8da0',.6,.05,.2);
 const box=(w,h,d,q)=>k.box(w*u,h*u,d*u,q),rb=(w,h,d,r,q)=>k.rbox(w*u,h*u,d*u,r*u,q),cyl=(r,h,q,o)=>k.cyl(r*u,h*u,q,o),ring=(a,b,h,q)=>k.ring(a*u,b*u,h*u,q),put=(f,q,x,y,z=0)=>k.put(f,q,x*u,y*u,z*u);
 const pl=(p,q,h=.3)=>k.plate(p.map(([a,b])=>[a*u,b*u]),h*u,q,0),G=(...L)=>{const g=new T.Group;for(const [q,x=0,y=0,z=0] of L)put(g,q,x,y,z);return g};
 const holes=(f,pts,r,n,z,m=dark)=>{const v=[];for(const [x,y] of pts)for(let q=0;q<n;q++){const a=(q+.5)/n*Math.PI*2,b=(q+1.5)/n*Math.PI*2;v.push(x,y,z,x+Math.cos(a)*r,y+Math.sin(a)*r,z,x+Math.cos(b)*r,y+Math.sin(b)*r,z)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(q=>q*u),3));g.computeVertexNormals();const o=k.mesh(g,m);f.add(o);return o};
 const s=.4104,x=a=>(a-588)*s,y=b=>(108.5-b)*s,F=k.group(root,0,0,D/2*u),R=k.face(root,'right',0,0,-D/2*u),c=q=>k.part('chassis',q,{press:0,zoom:20});
 const add=(f,id,q,a,b,o={})=>k.part(id,put(f,q,x(a),y(b),o.z||0),{zoom:7,...o});
 c(put(root,box(434,H-1,D-4,lid),0,0,0));
 /* ---- front ---- */
 c(put(F,box(434,H,3,face),0,0,-1.5));
 for(const e of [-1,1]){const sh=k.shape([[-11,-44],[11,-44],[11,44],[-11,44]].map(([a,b])=>[a*u,b*u]));for(const v of [22.3,-22.1]){const p=new T.Path;p.absellipse(0,v*u,5.4*u,3.9*u,0,Math.PI*2);sh.holes.push(p)}c(put(F,G([k.ext(sh,3*u,steel,.01),0,0,-3],[rb(6,86,30,2.6,steel),-e*14,0,0]),e*229.5,0,0))}
 for(let i=0;i<8;i++){const g=G([rb(16.8,77,1.6,.8,M('#2d3033',.75,.1,.15))],[rb(9,28,1.6,3,black),0,4.5,1.4],[rb(5.4,24,.6,2,M('#34383b',.8,.05,.15)),0,4.5,2.8],[rb(8.4,11.4,1.8,2.6,teal),0,-22.5,1.4],[cyl(2.5,.5,black),0,-22.5,3.2],[rb(16,5,1.8,.6,black),0,-36.6,1.2]);k.part('drive',put(F,g,x(112.5+i*42.7),0,.2),{zoom:9})}
 for(const [t,b] of [[8,106],[111,210]]){const P=[],w=361*s,h=(b-t)*s,cx=x(642),cy=y((t+b)/2);put(F,G([rb(w,h,1.4,.6,M('#2a2d30',.8,.1,.13))]),cx,cy,0);for(let j=0;j<8;j++)for(let i=0;i<27;i++)P.push([cx-w/2+8.4+i*4.95+(j%2?2.4:0),cy-h/2+4.6+j*4.35]);const g=new T.Group;holes(g,P,2,6,1.55);F.add(g);k.part('grille',g,{press:0,n:[0,0,1],at:[cx*u,cy*u,2*u],zoom:12})}
 [883,902,922,941].forEach(a=>add(F,'fled',rb(5,2.3,.7,.4,M('#c7cbc8',.35,.05,.5)),a,123,{z:.1}));[960,976].forEach(a=>add(F,'fred',G([ring(2.3,1.8,.7,black)],[cyl(1.75,1.2,M('#b3202a',.4,.05,.4))]),a,127,{z:.1}));
 const usb=()=>G([k.frame(14.4*u,7*u,2*u,.6*u,.4*u,steel)],[box(13.4,6,.3,dark)],[box(11.4,2.2,1.6,blue),0,1,.3]);
 add(F,'usbf',usb(),1056,130,{z:.1});
 {const g=G([rb(106,24.6,1,.8,M('#2b2e31',.7,.1,.16))],[rb(70,15,.5,.4,M('#050506',.5,.05,.2)),14,0,1],[box(22,6,.3,M('#1463ae',.5,.05,.4)),-10,0,1.5]);put(g,k.text('PM-X',{h:4*u}),-10,0,1.86);k.part('plate',put(F,g,x(971),y(180),.1),{press:0,zoom:9})}
 /* ---- back ---- */
 c(put(R,box(434,H,2,gray),0,0,-1));for(const e of [-1,1]){const sh=k.shape([[-11,-44],[11,-44],[11,44],[-11,44]].map(([a,b])=>[a*u,b*u]));for(const v of [22.3,-22.1]){const p=new T.Path;p.absellipse(0,v*u,5.4*u,3.9*u,0,Math.PI*2);sh.holes.push(p)}put(R,k.ext(sh,2*u,steel,.01),e*229.5,0,-D+1)}
 {const P=[],q=(a0,a1,b0,b1)=>{for(let a=a0;a<=a1;a+=9.3)for(let b=b0;b<=b1;b+=9.3)P.push([x(a),y(b)])};q(362,482,20,102);q(362,435,111,158);q(497,520,125,140);q(561,590,20,104);q(545,755,142,158);q(1070,1106,54,126);q(1070,1106,146,156);const v=holes(R,P,2.15,4,.12);c(v)}
 for(const [a,b] of [[70,20],[340,14],[320,100],[493,20],[504,64],[493,112],[544,129],[649,129],[757,129],[1079,41],[1079,163]])c(put(R,G([cyl(2.7,1,M('#d8d0c8',.35,.5,.6))],[cyl(1.2,.2,dark),0,0,1]),x(a),y(b),0));
 const rj=()=>{const g=G([rb(15,13,3,.4,steel)],[pl([[-5.4,-4.8],[-5.4,2.2],[-3,2.2],[-3,4],[3,4],[3,2.2],[5.4,2.2],[5.4,-4.8]],dark),0,0,3]);for(const e of [-1,1])put(g,box(2.2,1.2,.4,M('#7d8f4a',.4,.05,.4)),e*5.3,5,3);return g};
 [0,1].forEach(i=>{const a=129.5+i*129,g=G([rb(52,40,1.4,.6,brk)]);const P=[];for(let r=0;r<7;r++)for(let e=0;e<5;e++)if(e<4||r<1)P.push([-23+e*5.4+(r%2?2.7:0),16-r*5.2]);const hh=new T.Group;holes(hh,P,2.5,6,1.5,black);g.add(hh);put(g,rb(4,34,12,1.6,black),-3.5,-1,1.4);put(g,rb(5.6,14,7,1.2,black),-23,11,1);k.part('psu',put(R,g,x(a),y(161),0),{zoom:10});
  add(R,'mains',G([rb(24,28,4,1,black)],[pl([[-8,-9.6],[-8,6],[-4.6,9.8],[4.6,9.8],[8,6],[8,-9.6]],dark),0,0,4],[box(1.6,4.4,3,steel),-3.8,-3.4,1.6],[box(1.6,4.4,3,steel),3.8,-3.4,1.6],[box(1.6,4.4,3,steel),0,3.4,1.6]),160+i*129,166,{z:1.2});add(R,'psuled',G([ring(2.4,1.9,.7,black)],[cyl(1.8,1,M('#2fae3a',.3,.05,.6))]),178+i*129,125,{z:1.4})});
 const dsub=(id,a,b,n)=>add(R,id,G([k.dsub(18*u,8.6*u,n)],[cyl(2.1,3,steel,{seg:6}),-12.5,0],[cyl(2.1,3,steel,{seg:6}),12.5,0]),a,b,{z:.2});dsub('com',399,big?185:187,9);dsub('vga',665,186,15);
 add(R,'ipmi',rj(),463,134,{z:.1});for(const a of [463,508])for(const b of (big?[163,185]:[164,185]))add(R,'usb',usb(),a,b,{z:.2});add(R,'lan1',rj(),552,183,{z:.1});add(R,'lan1',rj(),599,183,{z:.1});
 const cage=(w=14.8)=>G([rb(w+1.8,12,5,.4,steel)],[rb(w,10,.4,.3,dark),0,0,5],[box(w-3,1.2,.5,M('#23272b',.5,.1,.2)),0,-3.4,5]);
 const vent=(w,n)=>{const g=G([rb(w,11,.5,5.2,M('#6f7375',.5,.5,.35))],[rb(w-1.2,9.8,.3,4.6,brk),0,0,.4]),P=[];for(let i=0;i<n;i++)P.push([-w/2+6+i*(w-12)/(n-1),i%2?2.4:-2.4]);holes(g,P,2.1,14,.8);return g};
 /* the two slots in the middle and the four on the right */
 c(put(R,rb(166*s,39*s,.8,.5,brk),x(683),y(43),0));c(put(R,rb(166*s,36*s,.8,.5,brk),x(683),y(91),0));(big?[653,713]:[643,698]).forEach(a=>add(R,'sfp',cage(),a,big?41:43,{z:.8}));if(big)c(put(R,vent(62,11),x(683),y(92),.8));
 const B=[36,88,138,big?185:186];B.forEach(b=>c(put(R,rb(254*s,(b==36?37:35)*s,.8,.5,brk),x(929),y(b),0)));
 const dp=()=>G([rb(big?15:17.6,6.6,big?2.6:2.2,1,big?black:steel)],[pl([[-6.6,-2],[-6.6,2],[6.6,2],[6.6,-.6],[5,-2]],dark),0,0,big?2.6:2.2],[box(10.6,1,.6,big?steel:black),0,.4,big?2.7:2.3]);
 if(big)[857,904,951,997].forEach((a,i)=>add(R,i>1?'dp':'dpx',dp(),a,B[0]+1,{z:.8}));else for(const r of [0,2]){[896,950,1003].forEach(a=>add(R,'dp',dp(),a,B[r],{z:.8}));add(R,'usbc',G([k.frame(9.4*u,3.6*u,1.6*u,.4*u,1.7*u,steel)],[rb(8.6,2.8,.3,1.3,dark)],[box(6,.8,1.1,black)]),842,B[r]+1,{z:.8})}
 const bnc=(r=4.8)=>{const g=G([cyl(r*1.35,1.4,steel,{seg:6})],[ring(r,r*.76,9,steel)],[cyl(r*.76,8,dark)],[cyl(r*.42,7,white),0,0,1.6],[cyl(.6,1,gold),0,0,8.4]);for(const e of [-1,1])put(g,box(1.8,1.3,1.3,steel),e*r*1.12,0,6);return g};
 add(R,'ltc',bnc(),big?862:999,B[1]+(big?0:0),{z:.8});(big?[953,997]:[904,948]).forEach((a,i)=>add(R,'aud',G([ring(2.9,1.9,1.6,M(i?'#3c6fd0':'#7ec850',.45,.05,.4))],[cyl(1.9,.4,dark)]),a,B[1],{z:.8}));
 const mb=()=>{const g=G([cyl(3.1,.8,gold,{seg:6})],[ring(2.6,1.8,7,gold)],[cyl(1.8,6,dark)],[cyl(.85,5.4,white),0,0,1.4],[cyl(.35,.8,gold),0,0,6.6]);for(const e of [-1,1])put(g,box(1.4,.9,.9,gold),e*2.95,0,5);return g};
 if(S)(big?[2,3]:[3]).forEach(r=>{const b0=B[r];const xx=big?a=>802+(a-975)*.3125:a=>802+(a-24)*.3125,top=big?[1178,1271,1364,1457,1550,1643]:[219,312,406,499,592,686],bot=big?[1133,1227,1320,1413,1506,1600]:[175,268,362,455,548,642];
   top.forEach((a,i)=>add(R,i>3?'sout':'sin',mb(),xx(a),b0-6,{z:.8}));bot.forEach((a,i)=>add(R,i>3?'sout':'sin',mb(),xx(a),b0+8,{z:.8}));add(R,'ref',mb(),xx(big?1702:745),b0-4.4,{z:.8});
   ['I7','I5','I3','I1','O3','O1'].forEach((t,i)=>{const q=k.text(t,{h:2.2*u,color:'#33383d'});q.rotation.z=-Math.PI/2;c(put(R,q,x(xx(top[i])-9.8),y(b0-8),.9))});['I8','I6','I4','I2','O4','O2'].forEach((t,i)=>{const q=k.text(t,{h:2.2*u,color:'#33383d'});q.rotation.z=-Math.PI/2;c(put(R,q,x(xx(bot[i])-10),y(b0+9),.9))});
   const o=big?975:24;[0,1,2].forEach(i=>add(R,'sled',rb(4.8,1.8,.5,.9,mark),xx(o+(big?49:43)),b0-11+i*7,{z:.8}));for(const a of [81,115])add(R,'sled',cyl(1.35,.5,mark),xx(o+a+(big?8:0)),b0-7,{z:.8});add(R,'rled',cyl(1.35,.5,big?(r==3?M('#2fae3a',.3,.05,.6):M('#d8481f',.3,.05,.6)):mark),xx(o+(big?777:771)),b0-7,{z:.8})});
 else if(big){[858,920].forEach(a=>add(R,'live',cage(20),a,B[2],{z:.8}));c(put(R,vent(92,17),x(929),y(185),.8))}
 else [853,916].forEach((a,i)=>{add(R,'live',cage(),a,184,{z:.8});c(put(R,k.text(i?'1':'2',{h:2.6*u,color:'#33383d'}),x(i?944:824),y(190),.9))});
 return{root}};
