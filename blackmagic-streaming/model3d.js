/* 3D models. K = 2.7435 parts.js pixels per mm. The unit with a display is 9 units wide. The ATEM Streaming Bridge uses converter.js. */
window.ST_BUILD=m=>m.f=='br'?CONV(m):k=>{
 const T=THREE,K=2.7435,W=m.W*K,H=121,s=9/W,b=BM(k,s),C=b.io(K),root=k.group(null,0,0,0),keys={},DP=m.DP*K,zF=DP/2*s,grey='#212528',cs='#202427',blk='#141719',cw=W-2;
 const P=(x,y)=>[(x*K-W/2)*s,(H/2-y*K)*s],F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF);
 const at=(f,o,x,y,i,z,p={})=>{b.put(f,o,P(x,y),z||0);if(i)k.part(i,o,{zoom:3.6,...p})};
 /* case: the front plate is a little lower at the bottom than the case (size drawing, side view) */
 k.put(root,k.box(cw*s,(H-4)*s,(DP-23)*s,b.body(cs)),0,1.7*s,-11.5*s);k.put(root,k.box((cw-16)*s,2*s,(DP-30)*s,b.body('#111415')),0,(-H/2+1.6)*s,-11.5*s);
 const f=k.group(F,0,0,0);f.add(b.skin({W,H,bulge:8.5,d:23,out:b.rr(0,0,W,H,5),c:grey}));
 for(const x of [27,113.6])for(const d of [41.7,129.3]){const g=k.mesh(b.lathe([[27,0],[27,1.6],[20,8.6],[0,9.4]],40),b.body('#0a0c0d'));g.rotation.x=Math.PI/2;k.put(root,g,(x*K-W/2)*s,(-H/2+1)*s,(DP/2-d*K)*s)}
 /* keys. ON AIR has red letters on air */
 const Y=[10,22.2,34.3],names=[...(m.f=='dec'?['1','2','3']:['ON AIR','OFF','CALL']).map((t,i)=>[t,34.2,Y[i]]),...['MENU','SET','LOCK'].map((t,i)=>[t,49.5,Y[i]])],ID={'ON AIR':'onair',OFF:'off',CALL:'call',MENU:'menu',SET:'set',LOCK:'lock'};
 for(const [t,x,y] of names){const g=b.tile(35.6,26,t,{c:blk,tc:'#eef1f1',h:t.length==1?8.6:7.7,d:5});keys[t]=g;at(f,g,x,y,ID[t]||'nums',-2,{press:1})}
 k.screens.push(st=>{const S=st?.sp;if(keys['ON AIR'])keys['ON AIR'].userData.ink(S?S.on&&!S.fail||S.fail&&!S.blink?'#ff2a2a':null:'#ff2a2a');keys.LOCK.userData.ink(m.f=='wp'&&S?.lock?'#ff2a2a':null)});
 at(f,b.display(129.5,98,(c,a,z,st)=>ST_LCD(c,a,z,st?.sp||{...ST_START(m),on:true,t:251},m)),88.6,22.05,'lcd',-1);
 {const g=new T.Group,tr=new T.Group;g.add(k.mesh(b.lathe([[26,0],[26,2],[25,3],[22,3]],56),b.body('#0a0b0c')));tr.add(k.mesh(b.lathe([[23.4,1],[23.4,19],[22.8,21],[21.4,22],[19.8,21.6],[18.6,21],[0,20.6]],64),b.body('#1e2225',{roughness:.5})));g.add(tr);at(f,g,125.9,22.2,'knob',-1.5,{turn:1})}
 /* rubber door over the front USB-C port */
 {const w=19.4*K,h=20.4*K,g=new T.Group;g.add(k.rbox(w*s,h*s,.8*s,4*s,b.black(),0));k.put(g,k.rbox((w-3)*s,(h-7)*s,2*s,4*s,b.body('#1a1e20'),.6*s),0,-2.4*s,.4*s);
  const L=k.mat('#050607',{roughness:.8}),bar=(x,y,w,h,a=0)=>{const q=k.box(w*s,h*s,.3*s,L);q.rotation.z=a;k.put(g,q,x*s,(y-2)*s,2.6*s)};bar(0,0,22,1.3);bar(-3,3,7,1.2,.8);bar(3,5.6,5,1.2);bar(1,-3,7,1.2,-.8);bar(6,-5.6,5,1.2);k.put(g,k.mesh(new T.CircleGeometry(3*s,20),L),-11*s,-2*s,2.8*s);k.put(g,k.mesh(new T.CircleGeometry(1.9*s,16),L),6*s,3.6*s,2.8*s);bar(9,-5.6,3.4,3.4);k.put(g,k.mesh(new T.CircleGeometry(3*s,3),L),12*s,-2*s,2.8*s);at(f,g,13.5,30.3,'usb',-1.5)}
 if(m.badge){const w=(t,x,x2,c)=>{const q=k.text(t,{h:8.6*s,color:c,align:'left',w:700});q.scale.x=(x2-x)*K*s/q.geometry.parameters.width;b.put(f,q,P(x,7.6),.4)};w('ULTRA',3.5,15.6,'#f4f6f6');w('HD',16.4,24,'#f29a1c')}
 /* rear plate, seen from behind */
 k.put(R,k.box((cw-6)*s,(H-10)*s,1*s,b.body('#1b1e20')),0,0,0);const r=k.group(R,0,0,1*s),lab=(t,x,y,h=5.4)=>b.text(r,t,P(x,y),h),B={};b.line(r,P,[[1.2,1.3],[138.8,1.3]],'#0b0c0d',1.6);
 for(const [t,x,y,id,l,ly,o={}] of m.rear){if(l)lab(l,x,ly);if(t=='bnc'){(B[id]??=[]).push(P(x,y));continue}
  const u=t=='iec'?b.iec(o.w*K,o.h*K):t=='rj'?b.rj45(o.w*K,o.h*K):t=='hdmi'?C.hdmi():t=='usbc'?C.usbc():C.xlrm(4);if(o.flip)u.rotation.z=Math.PI;at(r,u,x,y,id)}
 for(const id in B){const g=b.bncs(B[id]);r.add(g);k.part(id,g,{zoom:4})}
 /* sides: x = mm behind the middle of the front */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,cw/2*s),A=(o,x,y,z=.4)=>b.put(g,o,[(DP/2-x*K)*s*n,(H/2-y*K)*s],z),v=b.vent(78.4*K,28.6*K,3.69*K,{full:1});if(n>0)v.rotation.z=Math.PI;A(v,81.9,22.1);
  for(const [x,y] of [[13.9,13.4],[13.9,30.7],[35.8,21.3],[127.3,21.3]])A(b.screw(8.2,1,'#1d2123'),x,y)}
 return b};
