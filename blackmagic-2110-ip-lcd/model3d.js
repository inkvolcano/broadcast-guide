/* 3D models of the 2110 IP converters with a display. K = 2.7435 parts.js pixels per mm. The rack models are 11 units wide, the small ones 9. */
window.IPC_BUILD=m=>k=>{
 const T=k.T||THREE,K=2.7435,W=m.W*K,H=121,s=(m.rack?11:9)/W,b=BM(k,s),C=b.io(K),root=k.group(null,0,0,0),keys={},DP=m.DP*K,zF=DP/2*s,grey='#202427',cs='#1f2325',blk='#121516',cw=m.rack?1168:W-2;
 const P=(x,y)=>[(x*K-W/2)*s,(H/2-y*K)*s],F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF);
 const at=(f,o,x,y,i,z,p={})=>{b.put(f,o,P(x,y),z||0);if(i)k.part(i,o,{zoom:3.6,...p})};
 k.put(root,k.box(cw*s,(H-4)*s,DP*s,b.body(cs)),0,0,0);
 /* front plate */
 const f=k.group(F,0,0,23*s);
 if(m.rack){const r=k.group(F,0,0,16*s);b.rack(r,(x,y)=>[(x-W/2)*s,(H/2-y)*s],W,H,[17,105],'#1e2224',{d:11,z:-12});b.dome(f,P,25.1,457.5,H-.5,7,18,grey);b.text(f,'12G SDI',P(12.8,21.4),10.5,{w:700,c:'#e0a030',z:-6})}
 else{f.add(b.skin({W,H,bulge:8,d:22,out:b.rr(0,0,W,H,7),c:grey}));for(const [x,z] of [[m.W==140?26:36.7,1],[m.W==140?113:174,1]])for(const d of [33,172]){const g=k.mesh(b.lathe([[27,0],[27,3],[19,10],[0,10]],40),b.body('#0c0e0f'));g.rotation.x=Math.PI/2;k.put(root,g,(x*K-W/2)*s,(-H/2+2)*s,(DP/2-d*K)*s)}}
 /* keys, with their names lit red (LOCK) or the key itself lit */
 for(const [t,x,y] of m.keys){const g=b.tile(34.5,25.5,t,{c:blk,tc:'#eef1f1',h:t.length>4?7.6:8.6,d:5}),id=/^(MENU|SET|LOCK|CALL)$/.test(t)?t.toLowerCase():t=='IN/OUT'?'inout':m.id=='4x12g'?(t[0]=='I'?'ins':'outs'):'nums';keys[t]=g;at(f,g,x,y,id,-2,{press:1})}
 k.screens.push(st=>{const l=st?.lit||{};for(const t in keys){keys[t].userData.lit(l[t]?'#4b5558':null);keys[t].userData.ink(t=='LOCK'&&st?.locked?'#ff3a30':null)}});
 at(f,b.display(129.6,98.2,(c,a,z,st)=>IPC_LCD(c,a,z,st?.lcd||IPC_HOME(m))),m.lcd,22,'lcd',-1);
 {const g=new T.Group,tr=new T.Group;g.add(k.mesh(b.lathe([[26,0],[26,2],[25,3],[20,3]],56),b.body('#0a0b0c')));tr.add(k.mesh(b.lathe([[23.4,1],[23.4,19],[22.8,21],[21,22],[19.6,21.4],[18,20.6],[0,20]],64),b.body('#1b1f21',{roughness:.5})));g.add(tr);at(f,g,m.knob,22,'knob',-1.5,{turn:1})}
 if(m.spk){for(const d of [-2.8,0,2.8])at(f,k.rbox(4.2*s,18.6*s,.8*s,2*s,b.black(),0),m.spk+d,7.9,null,.2);const z=new T.Group;z.add(k.box(24*s,20*s,.2*s,b.body(grey)));at(f,z,m.spk,7.9,'speaker',-.4);
  const g=b.tile(19,19,' ',{c:blk,d:5}),w='#f2f5f5',L=k.mat(w,{roughness:.6});k.put(g,k.ext(k.shape([[-6,-2],[-3.4,-2],[0,-5],[0,5],[-3.4,2],[-6,2]].map(p=>p.map(v=>v*s))),.2*s,L,0),0,0,6.4*s);for(const r of [2.6,4.6,6.6]){const a=k.mesh(new T.RingGeometry((r-.6)*s,(r+.4)*s,20,1,-.75,1.5),L);k.put(g,a,.2*s,0,6.6*s)}keys.SPK=g;at(f,g,m.spk,18.4,'spkbtn',-2,{press:1});
  const j=new T.Group,n=b.nickel();n.side=T.DoubleSide;j.add(k.mesh(b.lathe([[13,0],[13,2.4],[12,3.4],[9.6,3.4],[8.8,2.4],[8.8,.5]],44),n));k.put(j,k.mesh(new T.CircleGeometry(8.9*s,32),b.black()),0,0,.6*s);at(f,j,m.spk,32.5,'phones')}
 {const [x1,y1,x2,y2]=m.door,w=(x2-x1)*K,h=(y2-y1)*K,g=new T.Group;g.add(k.rbox(w*s,h*s,.8*s,4*s,b.black(),0));k.put(g,k.rbox((w-3)*s,(h-6)*s,2*s,4*s,b.body('#15181a'),.6*s),0,-1.8*s,.4*s);
  if(m.usb){const L=k.mat('#050607',{roughness:.8}),bar=(x,y,w,h,a=0)=>{const q=k.box(w*s,h*s,.3*s,L);q.rotation.z=a;k.put(g,q,x*s,(y-2)*s,2.6*s)};bar(0,0,22,1.3);bar(-3,3,7,1.2,.8);bar(3,5.6,5,1.2);bar(1,-3,7,1.2,-.8);bar(6,-5.6,5,1.2);const c=k.mesh(new T.CircleGeometry(3*s,20),L);k.put(g,c,-11*s,-2*s,2.8*s);const c2=k.mesh(new T.CircleGeometry(1.9*s,16),L);k.put(g,c2,6*s,3.6*s,2.8*s);bar(9,-5.6,3.4,3.4);const t=k.mesh(new T.CircleGeometry(3*s,3),L);k.put(g,t,12*s,-2*s,2.8*s)}
  at(f,g,(x1+x2)/2,(y1+y2)/2,'usb',-1.5)}
 for(const [t,x,y,x2,o] of m.names||[]){const q=k.text(t,{h:(o?11:13)*s,color:o?'#f29a1c':'#f4f6f6',align:'left',w:600});q.scale.x=(x2-x)*K*s/q.geometry.parameters.width;b.put(f,q,P(x,y),.2)}
 /* rear plate, seen from behind */
 k.put(R,k.box((cw-6)*s,(H-10)*s,1*s,b.body('#191c1e')),0,0,0);const r=k.group(R,0,0,1*s);b.line(r,P,[[(W-cw)/2/K+1,1.2],[(W+cw)/2/K-1,1.2]],'#0b0c0d',1.6);
 const lab=(t,x,y,h=7)=>t&&b.text(r,t,P(x,y),h),B={};
 for(const e of m.rear){const [t,x,y,id,l,ly,o={}]=e;
  if(t=='bnc'){(B[id]??=[]).push(P(x,y));if(typeof l=='string')lab(l,x,ly,m.rack?6.2:5.1);else lab(''+l.n,x+l.nx,y+(l.ny??-5.4))}
  else if(t=='br'){const [,x1,x2,yy,tx,top]=e,Y=yy;b.bracket(r,P,x1,x2,Y,tx,{h:7,tw:(tx.length*4.1+9)/K,end:3,up:top?false:true})}
  else if(t=='pot'){const Z=[[-5.7,0],[-3.6,0],[-3,1],[-1.9,-1],[-.8,1],[.3,-1],[1.4,1],[2.5,-1],[3.3,0],[5.7,0]],M=new T.MeshBasicMaterial({color:'#dfe3e3'});for(let i=0;i<Z.length-1;i++){const [a,c]=[Z[i],Z[i+1]],d=Math.hypot(c[0]-a[0],c[1]-a[1]),q=k.mesh(new T.PlaneGeometry(d*K*s,.9*s),M);q.rotation.z=-Math.atan2(c[1]-a[1],c[0]-a[0]);b.put(r,q,P(x+(a[0]+c[0])/2,y+(a[1]+c[1])/2),.6)}for(const d of [-5.7,5.7]){const q=k.mesh(new T.RingGeometry(.8*s,1.7*s,16),M);b.put(r,q,P(x+d,y),.6)}b.line(r,P,[[x,y+1.6],[x,y+4.2],[x+1.6,y+4.2]],'#dfe3e3',.8);lab('1KΩ',x,y-2.4,5.4);lab('R',x-5.7,y-1.9,5);lab('S',x+5.7,y-1.9,5);lab('T',x+3.6,y+4.2,5);{const q=k.mesh(new T.CircleGeometry(1.8*s,3,Math.PI/2),M);b.put(r,q,P(x,y+1.6),.7)}}
  else if(t=='led'){const g=C.led();b.put(r,g,P(x,y),.4)}
  else{let u;
   if(t=='iec')u=b.iec(l.w*K,l.h*K);else if(t=='iecf')u=b.iecf(l.w*K,l.h*K);else if(t=='dc'){u=new T.Group;u.add(k.mesh(b.lathe([[14.4,0],[14.4,1.6],[13.6,2.4],[10.4,2.4]],44),b.body('#0d0f10')));const d=b.dc(9.8);u.add(d)}
   else if(t=='rj')u=b.rj45(o.w*K,o.h*K);else if(t=='hdmi')u=C.hdmi();else if(t=='usbc')u=C.usbc();else if(t=='sfp')u=C.sfp();else if(t=='xm')u=C.xlrm();else if(t=='x4')u=C.xlrm(4);
   else if(t=='jack'){u=new T.Group;const n=b.nickel();n.side=T.DoubleSide;u.add(k.mesh(b.lathe([[13,0],[13,2.4],[12,3.4],[9.6,3.4],[8.8,2.4],[8.8,.5]],44),n));k.put(u,k.mesh(new T.CircleGeometry(8.9*s,32),b.black()),0,0,.6*s)}
   else if(t=='combo'){u=C.xlrf();k.put(u,k.mesh(new T.CircleGeometry(8*K*s,40),b.body('#1c2023')),0,0,1.62*K*s);k.put(u,k.mesh(new T.CircleGeometry(3.7*K*s,32),b.black()),0,0,1.7*K*s);for(const [a,c,w,h] of [[-4.6,0,3,2],[4.6,0,3,2],[0,-4.6,2,3]]){k.put(u,k.rbox(w*K*s,h*K*s,.05*K*s,.8*K*s,b.black(),0),a*K*s,c*K*s,1.68*K*s);k.put(u,k.box((w>h?1.4:.8)*K*s,(w>h?.8:1.4)*K*s,.05*K*s,k.mat('#e3b34a',{metalness:.8,roughness:.3})),a*1.06*K*s,c*1.06*K*s,1.76*K*s)}}
   at(r,u,x,y,id);if(typeof l=='string'){const q=l.split('\n');if(q[1]){lab(q[0],x,ly-1.1,5);lab(q[1],x,ly+1.1,5)}else lab(l,x,ly,o.h2||(m.rack?6.2:5.1))}if(o.t)lab(o.t,x,m.rack?8:7.4,m.rack?10:14)}}
 for(const id in B){const g=b.bncs(B[id]);r.add(g);k.part(id,g,{zoom:B[id].length>4?5.5:4})}
 /* sides, as in the size drawing: x = mm behind the front of the case */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,cw/2*s),A=(o,x,y,z=.4)=>b.put(g,o,[(DP/2-x*K)*s*n,(H/2-y*K)*s],z);
  if(m.rack){k.put(g,k.box(43*K*s,(H-2)*s,8*s,b.body('#1e2224')),(DP/2-21*K)*s*n,0,4*s);for(const y of [9.7,34])A(b.screw(12,0,'#25292b'),31,y,8);const w=m.id=='8x12g'?110:120;A(b.vent(w*K,33*K,5.46*K,{full:1}),45+w/2+(m.id=='8x12g'?2.5:0),22.2);for(const y of [10.3,21.6,32.9])if(m.id!='8x12g'||y!=21.6)A(b.screw(y==21.6?7:4.6,y==21.6,'#202426'),182.7,y);if(m.id=='8x12g')A(b.screw(7,1,'#202426'),163,36.7)}
  else{const pr=m.id=='presentation',w=pr?138:124.6,h=m.id=='3x3g'?29:pr?32.2:35;A(b.vent(w*K,h*K,3.6*K,{full:1}),34.4+w/2,m.id=='3x3g'?21.5:21.4);for(const x of [27.5,pr?179.4:178.7])A(b.screw(8.4,1,'#202426'),x,21.7);if(m.id=='3x3g')for(const y of [13.1,30.5])A(b.screw(8.4,1,'#202426'),4.4,y)}}
 return b};
