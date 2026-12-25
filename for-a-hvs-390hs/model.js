// FOR-A HVS-390HS, HVS-392OU, HVS-392ROU, HVS-392WOU. Scale .018 units per mm. Sizes from the drawings on p. 257 to 259 of the manual,
// places of the buttons read out of the drawings on p. 20 and 21, rears from p. 19 and 22, colors from the photos in the FOR-A brochure.
const HVS_BUILD=(k,id)=>{
 const S=.018,T=k.T,INK='#141617',LT='#dcdedf',HOLE='#070808',ST=k.mat('#c3c8c9',{metalness:.7,roughness:.32}),PLASTIC='#1b1c1e';
 const matte=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m};
 const M=v=>v*S,at=(p,o,x,y,z=0)=>k.put(p,o,M(x),M(y),z),grp=(p,x,y,z=0)=>k.group(p,M(x),M(y),z);
 const tx=(p,s,x,y,h=2.2,o={})=>{const t=k.text(s,{h:M(h),color:LT,...o});if(o.al){t.geometry.computeBoundingBox();x+=o.al*(t.geometry.boundingBox.max.x/S)}return k.put(p,t,M(x),M(y),o.z??.005)};
 const holes=(p,pts,r,col=HOLE,n=8)=>{const v=[];for(const [x,y] of pts)for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;v.push(M(x),M(y),0,M(x+Math.cos(a)*r),M(y+Math.sin(a)*r),0,M(x+Math.cos(b)*r),M(y+Math.sin(b)*r),0)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,k.mat(col));k.put(p,m,0,0,.004);return m};
 const screw=(p,x,y,r=2.4,z=0)=>{const g=grp(p,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a;k.put(g,b,0,0,M(1))}return g};
 const bnc=()=>{const g=new T.Group,b=k.bnc();b.scale.set(.36,.36,.56);g.add(b);return g};
 const dsub=(w,h,n)=>{const g=new T.Group;g.add(k.dsub(M(w),M(h),n));for(const s of [-1,1]){const q=grp(g,s*(w/2+3.6),0);q.add(k.cyl(M(2.7),M(4),ST,{seg:6}));k.put(q,k.cyl(M(1.2),M(.2),HOLE),0,0,M(4))}return g};
 const inlet=v=>{const g=new T.Group,Q=(w,h,c)=>(v?[[-w/2,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2,h/2]]:[[-h/2,-w/2],[h/2,-w/2],[h/2,w/2-c],[h/2-c,w/2],[-h/2+c,w/2],[-h/2,w/2-c]]).map(a=>a.map(M));g.add(k.plate(Q(21,28,5),M(3),PLASTIC,.008));k.put(g,k.plate(Q(16.5,23.5,4.4),M(.2),HOLE,0),0,0,M(3));for(const [a,b] of [[-2.3,6.8],[1.8,0],[-2.3,-6.8]])k.put(g,v?k.box(M(4.6),M(2),M(1.6),ST):k.box(M(2),M(4.6),M(1.6),ST),M(v?a:b),M(v?b:a),M(3.2));return g};
 const rocker=(w,h)=>{const g=new T.Group;g.add(k.frame(M(w),M(h),M(3),M(2.2),M(1),PLASTIC));g.add(k.box(M(w-4),M(h-4),M(.6),HOLE));const r=k.group(g,0,0,M(2.4));r.add(k.rbox(M(w*.64),M(h*.74),M(4),M(.8),'#26282a'));k.put(r,k.box(M(.7),M(3.4),M(.2),LT),0,M(h*.12),M(4.1));k.put(r,k.ring(M(1.7),M(1.1),M(.2),LT),0,-M(h*.2),M(4.1));r.rotation.x=.1;return g};
 const glow=(m,hex,i=.9)=>{m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=i};
 const HX={r:'#ff2a22',o:'#ff8a1c',g:'#38d048',w:'#ffffff'},DK={r:'#2a0c0a',o:'#2a180a',g:'#0b2410',w:'#8d92a6'},lights=[];k.screens.push(s=>{const L=s.lit||{};for(const [m,n,base] of lights){const c=L[n];m.material.color.set(c?DK[c]:base).convertSRGBToLinear();glow(m,HX[c]||base,c=='w'?.22:c?.95:.14)}});
 const lit=(m,n,base)=>{m.material=m.material.clone();lights.push([m,n,base]);return m};
 const led=(p,pid,x,y,on,off,r=1.6,z=4.5,f)=>{const g=grp(p,x,y);g.add(k.ring(M(r+.9),M(r),M(.8),'#55585a'));const m=k.cyl(M(r),M(1),off);g.add(m);m.material=m.material.clone();k.screens.push(s=>glow(m,f(s)?on:0));if(pid)k.part(pid,g,{zoom:z});return g};
 const line=(p,x0,x1,y,s,h=2.2,c=LT)=>{const w=s?String(s).length*h*.24+2:0,m=(x0+x1)/2;for(const [a,b] of s?[[x0,m-w],[m+w,x1]]:[[x0,x1]])if(b>a)at(p,k.box(M(b-a),M(.4),.004,c),(a+b)/2,y,.004);if(s)tx(p,s,m,y,h,{color:c})};

 if(id!='mu'){
 /* ------------------------------------------------ control panels. PDF points of the HVS-392OU drawing are used for all three: q() and r() turn them into mm */
 const W={ou:576,rou:430,wou:800}[id],NB={ou:20,rou:12,wou:28}[id],dr={ou:0,rou:-73,wou:43.2}[id],dh={ou:0,rou:-73,wou:32.4}[id],x0={ou:-263.9,rou:-191.8,wou:-378.6}[id],wou=id=='wou',D0=409,t=5.9*Math.PI/180,cs=Math.cos(t),sn=Math.sin(t),yf=35.7,zf=203;
 const Y=p=>(264.95-p)*1.53,q=p=>(p-288.2)*1.53,r=p=>q(p)+dr,h=p=>q(p)+dh,col=i=>x0+18.14*i;
 const P=k.group(k.scene,0,M(yf+D0/2*sn),M(zf-D0/2*cs));P.rotation.x=-Math.PI/2+t;
 const C=matte('#17171b'),SIDE=matte('#1c1d21');
 // extrude a side profile [mm from the rear edge, height above the panel] along the width
 const prof=(a,b,pts,m,bv=.012)=>{const e=k.ext(k.shape(pts.map(([d,y])=>[M(-d),M(y)])),M(b-a),m,bv);e.applyMatrix4(new T.Matrix4().set(0,0,1,M(a),1,0,0,M(D0/2),0,1,0,0,0,0,0,1));return e};
 const round=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;round.push([D0-17+17*Math.sin(a),-17+17*Math.cos(a)])}
 const slab=prof(-W/2,W/2,[[0,0],...round,[D0,-20],[0,-20]],C);P.add(slab);k.part('case',slab,{zoom:13,at:[0,-M(190),0]});
 // edge line of the control field, as drawn on p. 20
 const e=new T.Shape,E=W/2,y1=198,y2=-186;e.moveTo(-E+33,y1);e.lineTo(E-38,y1);e.quadraticCurveTo(E-6,y1,E-5,y1-35);e.quadraticCurveTo(E-7,-40,E-16,y2+38);e.quadraticCurveTo(E-20,y2+4,E-60,y2);e.quadraticCurveTo(0,y2+16,-E+60,y2);e.quadraticCurveTo(-E+20,y2+4,-E+16,y2+38);e.quadraticCurveTo(-E+7,-40,-E+5,y1-35);e.quadraticCurveTo(-E+6,y1,-E+33,y1);
 const ep=e.getPoints(24),edge=[];for(let i=0;i<ep.length;i++){const a=ep[i],b=ep[(i+1)%ep.length],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;if(l<.01)continue;const m=k.box(M(l+.4),M(.7),M(.25),'#2a2c2f');m.rotation.z=Math.atan2(dy,dx);at(P,m,(a.x+b.x)/2,(a.y+b.y)/2,.002)}
 // lower body: a wedge that is 11.5 mm narrower on both sides
 const BW=W/2-11.5,body=(()=>{const X=d=>zf-d*cs,H=d=>yf+(D0-d)*sn; // d from the rear edge
  const pts=[[zf-22,0],[zf-22,yf+22*sn-19],[-(zf-4)+0,yf+(D0-8)*sn-19],[-(zf-4),0]],m=k.ext(k.shape(pts.map(([z,y])=>[M(-z),M(y)])),M(BW*2),SIDE,.012);m.rotation.y=Math.PI/2;const g=new T.Group;k.scene.add(g);k.put(g,m,-M(BW),0,0);return g})();
 k.part('case',body,{zoom:15,az:-32,el:18,at:[0,M(15),M(181)]});
 for(const sx of [-1,1]){for(const z of [166,-164]){const f=k.face(body,'bottom',M(sx*(BW-40)),0,M(z));f.add(k.cyl(M(8),M(5),'#121314',{top:M(6.3)}))}const f=k.face(body,sx<0?'front':'rear',M(sx*BW),0,0);for(const d of [52,152,252,350]){const z=-(zf-d*.995);screw(f,sx<0?z:-z,yf+(D0-d)*sn-32,2)}}
 // ---- drawing helpers on the panel
 const strip=(a,b,y,s)=>{at(P,k.box(M(b-a),M(3.3),M(.2),'#6f7275'),(a+b)/2,y,.003);if(s)k.put(P,k.text(s,{h:M(2.7),color:INK,w:700}),M((a+b)/2),M(y),.01)};
 const box=(cx,cy,w,h)=>at(P,k.frame(M(w),M(h),.005,M(.4),M(1.6),'#8d9093'),cx,cy,.001);
 const CAP='#5d6078',BIG='#6a6e82',KC='#6d7284';
 // a button cap. name: light in the state of the panel copy
 const cap=(pid,name,x,y,w,h,o={})=>{const g=grp(P,x,y),hi=o.hi||4;g.add(k.rbox(M(w),M(h),M(.9),M(.8),'#141516',.004));const m=k.rbox(M(w-2.2),M(h-2.2),M(hi),M(o.r||1),matte(o.c||CAP),M(.7));k.put(g,m,0,0,M(.3));if(name)lit(m,name,o.c||CAP);if(o.big)k.put(g,k.cyl(M(Math.min(w,h)*.38),M(.12),k.mat('#ffffff',{transparent:true,opacity:.13})),0,0,M(hi+.32));
  if(o.t)k.put(g,k.text(o.t,{h:M(o.h||2.6),color:'#202225',w:700}),0,M(o.ty||0),M(hi+.55));for(const [s,dy] of o.s||[])k.put(g,k.text(s,{h:M(1.75),color:'#202225',w:600}),0,M(dy),M(hi+.55));k.part(pid,g,{press:M(1.6),zoom:o.zoom||4.5});return g};
 const sm=(pid,name,x,y,s,o={})=>{cap(pid,name,x,y,10,10,o);if(s)tx(P,s,x,y-6.8,2.1)};
 // ---- display hood
 const hc=-24.3+dh,hood=k.group(P,0,0,0),hp=[[0,0],[0,15],[3,17.5],[9,21.5],[14,23.2],[18,22.8],[24,20.4],[64.5,0]];hood.add(prof(hc-117.5,hc+117.5,hp,matte('#19191d')));k.part('case',hood,{zoom:12,at:[M(hc),M(180),M(15)]});
 const ga=Math.atan2(20.4,40.5),glass=k.group(P,M(hc),M(D0/2-44.25),M(10.2)+.003);glass.rotation.x=ga;glass.add(k.rbox(M(213),M(42),M(.7),M(3),k.mat('#08090a',{roughness:.12,metalness:.25}),.005));
 const D=k.screen(M(168),M(20),1344,(c,w,h,s)=>{c.fillStyle='#050708';c.fillRect(0,0,w,h);const L=s.disp||[];c.font='52px "DejaVu Sans Mono",Menlo,Consolas,monospace';c.textBaseline='middle';c.textAlign='left';const cw=w/54;L.forEach((l,y)=>{let x=2;for(const g of l){if(g.r){c.fillStyle='#46dcb4';c.fillRect(x*cw,(y+.08)*h/2,g.t.length*cw,h*.42);c.fillStyle='#04110d'}else c.fillStyle='#46dcb4';for(const ch of g.t){c.save();c.translate(x*cw,(y+.5)*h/2);c.scale(cw/32,1);c.fillText(ch,0,0);c.restore();x++}}})});
 k.put(glass,D,M(17),M(2),M(.75));k.part('display',glass,{zoom:8,at:[M(17),0,0]});
 const u=k.group(glass,M(-89.3),M(-2),M(.7));u.add(k.frame(M(17),M(11.5),M(.8),M(1.2),M(1),'#2a2c2e'));const pt=k.port(M(13.5),M(6));k.put(u,pt,0,M(.4),0);k.put(u,k.box(M(10.5),M(1.6),M(.8),'#e9eceb'),0,M(1.4),M(.6));tx(u,'USB MEMORY',0,9,2.2);k.part('usb',u,{zoom:4});
 // ---- under the hood: lights, knobs, page buttons
 [['alarm','ALARM','#ff2a20','#241414',128.7,s=>s.alarm],['pled','POWER 1','#7dff6a','#23401d',120.9,()=>1],['pled','POWER 2','#7dff6a','#23401d',113.1,s=>s.p2]].forEach(([i,n,on,off,y,f])=>{led(P,i,h(230.8),y,on,off,1.7,4.5,f);tx(P,n,h(230.8)+4.4,y,2.1,{al:1})});
 at(P,k.frame(M(121),M(20.7),M(1),M(.7),M(3),'#26282a'),-5.9+dh,120.9,.001);at(P,k.rbox(M(119),M(19),M(.4),M(2.4),matte('#0c0c0e'),0),-5.9+dh,120.9,.001);
 [-52.2,-21.7,8.9,39.9].forEach((x,i)=>{const g=grp(P,x+dh,120.9,M(.4));g.add(k.cyl(M(8),M(.8),'#0c0c0d'));k.put(g,k.knob(M(6.4),M(14),{mark:0,m:matte('#1d1e22')}),0,0,M(.8));k.put(g,k.cyl(M(3.4),M(.3),'#0d0e0f'),0,0,M(14.8));k.part('f',g,{turn:.8,press:M(1.5),zoom:5});tx(P,'F'+(i+1),x+dh,107.6,2.4)});
 for(const [y,s,n] of [[130.1,1,'pg:-1'],[111.3,-1,'pg:1']]){cap('page',null,h(336.2),y,10,10);at(P,k.plate([[-2,-1.6*s],[2,-1.6*s],[0,1.8*s]].map(p=>p.map(M)),M(.1),LT,0),h(329),y,.003)}tx(P,'PAGE',h(336.2),120.8,2.1);
 tx(P,'FOR-A',id=='rou'?x0+4:x0+20.6,id=='rou'?132.7:178.4,id=='rou'?5.6:8,{w:700});
 // ---- bus select and KEY/AUX row
 const SR=['PGM','PREV','CLEAN','PGM','PREV','CLEAN','MV1','MV2'],SN=['M1PGM','M1PREV','M1CLEAN','M2PGM','M2PREV','M2CLEAN','MV1','MV2'],R1=91.6,R2=71.7,R3=50.6;
 const L={ou:{us:[8,120.6],k1:[0,R1],k2:[4,R1],aux:12},rou:{us:[0,120.4],k1:[0,R1],k2:[0,R2],aux:4},wou:{k1:[16,R1],k2:[16,R2],aux:20}}[id];
 if(wou){for(let i=0;i<16;i++)sm('user','us:'+(i+1),col(8+i%8),i<8?R1:R2,i+1,{zoom:6});box((col(6.7)+col(15.5))/2,(R1+R2)/2-1,col(15.5)-col(6.7),40);tx(P,'USER\nBUTTON',col(7.1),(R1+R2)/2,2.3)}
 else{for(let i=0;i<2;i++)sm('user','us:'+(i+1),col(L.us[0]+i),L.us[1],i+1);line(P,col(L.us[0])-5,col(L.us[0]+1)+5,L.us[1]-10.4,'USER BUTTON',1.9)}
 for(const m of [1,2]){const [c0,y]=L['k'+m];for(let i=0;i<4;i++)sm('sel-key',`sel:M${m}K${i+1}`,col(c0+i),y,'KEY'+(i+1),{zoom:6});line(P,col(c0)-5,col(c0+3)+5,y-10.2,'M/E'+m,2.1)}
 for(let i=0;i<8;i++){sm('sel-aux','sel:AUX'+(i+1),col(L.aux+i),R1,i+1,{zoom:6});sm(i>5?'s-MV':'s-'+SR[i],'srcb:'+SN[i],col(L.aux+i),R2,SR[i],{zoom:6})}line(P,col(L.aux)-5,col(L.aux+7)+5,R1-10.2,'AUX',2.1);for(const m of [0,1])line(P,col(L.aux+3*m)-5,col(L.aux+2+3*m)+5,R2-10.2,'M/E'+(m+1),2.1);box(col(L.aux+3.5),R2-1.4,18.14*8-1,20);
 for(let i=0;i<NB;i++)sm('ka','ka:'+i,col(i),R3,i+1,{zoom:7});box(col((NB-1)/2),R3-3.6,18.14*NB-1,20.6);line(P,col(0)-5,col(NB-1)+5,R3-10.6,'KEY/AUX',2.1);
 // ---- source name displays and bus rows
 for(const [m,yd,ya,yb] of [[1,17.4,-12.9,-41.4],[2,-93.1,-122.6,-151.1]]){for(let g=0;g<NB/4;g++){const o=grp(P,col(4*g+1.5),yd);o.add(k.rbox(M(69),M(20.6),M(1),M(1),'#141517',.004));const sc=k.screen(M(66),M(17.6),512,(c,w,h,s)=>{c.fillStyle='#0b0b06';c.fillRect(0,0,w,h);c.fillStyle='#d3dc3e';c.font='600 46px "DejaVu Sans Mono",Menlo,monospace';c.textAlign='center';c.textBaseline='middle';for(let i=0;i<4;i++){const n=(s.nm||[])[g*4+i]??(4*g+i<16?'IN'+String(4*g+i+1).padStart(2,'0'):'');c.save();c.translate(w*(i+.5)/4,h/2);c.scale(.95,1.25);c.fillText(n,0,0);c.restore()}});k.put(o,sc,0,0,M(1.3));k.part('names',o,{zoom:7})}
  tx(P,'M/E'+m,col(0)-4,ya+13.4,2.3);for(let i=0;i<NB+(m==2?1:0);i++){const n=i==NB?'me':i;for(const [b,y] of [['pgm',ya],['pst',yb]])cap(b+m,b+m+':'+n,col(i),y,17.2,15.9,{c:BIG,hi:7,r:1.8,big:1,zoom:7});tx(P,i==NB?'M/E':i+1,col(i),(ya+yb)/2+.2,3)}}
 at(P,k.box(M({ou:445,rou:297,wou:588}[id]),M(.5),M(.2),'#8d9093'),x0-9+{ou:445,rou:297,wou:588}[id]/2,-66,.002);
 // ---- keypad
 const kx=[362,372.2,382.6,392.8].map(r);box(r(374.5),Y(159.1),72.5,13.9);box(r(374.5),Y(169.1),72.5,14.2);box(r(374.5),Y(192.8),72.5,18);box(r(374.5),Y(205.7),72.5,18);
 [['MEMORY',158.2,[['PATT','WIPE'],['MACRO','MACRO'],['EVENT','EVENT'],['SEQ','SEQUENCE']]],['CONTROL',168.4,[['MENU','MENU'],['USER','USER BUTTON'],['COPY','COPY/SWAP'],['SEQED','SEQ EDIT']]]].forEach(([n,y,l])=>{tx(P,n,r(354.6),Y(y),2.2);l.forEach(([a,s],i)=>{cap('m-'+a,'md:'+a,kx[i],Y(y),10,10);tx(P,s,kx[i],Y(y)-6.6,1.7)})});
 tx(P,'M/E1',r(354.8),Y(192.4),2.4);tx(P,'M/E2',r(354.8),Y(205.3),2.4);
 const KP=[[['INC','INC',2.8,'ATTACH',4.2,'SETUP'],['7','7',4.6,'COPY',-4.3,'STILL'],['8','8',4.6,'SWAP',-4.3,'MATT'],['9','9',4.6,'NEW',-4.3,'FILE']],[['DEC','DEC',2.8,'DETACH',4.2,'KEY1'],['4','4',4.6,0,0,'KEY2'],['5','5',4.6,0,0,'KEY3'],['6','6',4.6,'INS',-4.3,'KEY4']],[['±','+/-',3,'PLAY',-4.3,'KEY1'],['1','1',4.6,'CUT',-4.3,'KEY2'],['2','2',4.6,'DEL',-4.3,'KEY3'],['3','3',4.6,'ADD',-4.3,'KEY4']],[['CLEAR','CLEAR',2.4,'STOP',-4.3,''],['0','0',4.6,'COPY',-4.3,'WIPE'],['RECALL','.',4.6,'RECALL',4.2,''],['STORE','ENTER',2.4,'STORE',4.2,'']]];
 KP.forEach((l,j)=>l.forEach(([n,s,hh,s2,dy,b],i)=>{const y=Y([179.9,192.2,205.1,218][j]);cap('k-'+(n=='±'?'pm':n),'kp:'+n,kx[i],y,14.4,14.4,{t:s,h:hh,c:KC,hi:5.5,r:1.4,s:[...(s2?[[s2,dy]]:[]),...(n=='RECALL'?[['PASTE',-4.3]]:n=='STORE'?[['OVWR',-4.3]]:[])]});if(b)tx(P,b,kx[i],y-8.9,2)}));strip(r(356.8),r(397.6),Y(226.5),'SELECT/KEYPAD');
 cap('black','black',r(410.4),Y(163.6),18.7,18.7,{c:BIG,hi:7,r:1.8,big:1,t:'BLACK\nTRANS',h:3});
 // ---- joystick part
 box(r(415.6),Y(195.1),49.3,37);box(r(421),Y(189.2),32.4,18.4);tx(P,'KEYER (2D DVE)',r(420.8),Y(184.4),1.9);strip(r(399.8),r(431.4),Y(206),'JOYSTICK');
 [['WIPE',405.2,189.6,'WIPE POS'],['POS',415.4,189.6,'POS'],['ROT',425.6,189.6,'ROT'],['MENU',405.2,199.3,'MENU'],['FINE',415.4,199.3,'FINE'],['DEF',425.6,199.3,'DEF']].forEach(([n,x,y,s])=>{cap('j-'+n,'js:'+n,r(x),Y(y),10,10);tx(P,s,r(x),Y(y)-6.5,1.8)});
 box(r(419.3),Y(220),60.6,26);strip(r(399.7),r(438.9),Y(226.9),'WIPE CHANNEL');[[1,405.2],[2,433.4]].forEach(([m,x])=>{cap('wc','wc:'+m,r(x),Y(218),10,10);tx(P,'M/E'+m,r(x),Y(218)+7.4,2.1)});
 ['BKGD','KEY1','KEY2'].forEach((n,i)=>{const y=Y(212.7+5.15*i);tx(P,n,r(419.3),y,2.2);for(const [m,x] of [[1,413.5],[2,425.1]]){const g=grp(P,r(x),y);const b=k.box(M(5.4),M(3),M(.8),'#3a2612');g.add(b);lit(b,`wl:${m}-${i}`,'#2c2118');k.part('wled',g,{zoom:4.5})}});
 const jx=wou?334.3:r(450.2),jy=148.6,js=grp(P,jx,jy);js.add(k.cyl(M(25),M(2),matte('#101112')));k.put(js,k.cyl(M(20.5),M(5),matte('#141516'),{top:M(18.5)}),0,0,M(2));k.put(js,k.cyl(M(18),M(4.5),matte('#0f1011'),{top:M(12)}),0,0,M(7));k.put(js,k.cyl(M(14.8),M(5),matte('#17181a'),{top:M(13.5)}),0,0,M(13));k.put(js,k.cyl(M(8),M(16),matte('#101112'),{top:M(7)}),0,0,M(17));k.put(js,k.cyl(M(11.5),M(24),matte('#1d1e22'),{top:M(15.5)}),0,0,M(30));k.put(js,k.cyl(M(15.5),M(2),matte('#1a1b1d'),{top:M(14)}),0,0,M(54));k.part('joy',js,{zoom:6});
 const lx=wou?342.5:r(450);tx(P,'HANABI',lx,wou?77:105,6,{w:700,color:'#8f9296'});tx(P,id=='ou'?'HVS-392OU':'HVS-390HS',(wou?356:r(463.4)),wou?61.5:91.6,4);tx(P,'DIGITAL VIDEO SWITCHER',wou?351:r(458),wou?56.2:86.4,2.2);
 // ---- transition parts
 const tr=(m,o)=>{const X=p=>r(p+o.x),V=p=>Y(p+o.y),N=(n,x,y,s,pid,nm)=>{cap(pid,nm,X(x),V(y),10,10);tx(P,s,X(x),V(y)-6.6,1.9)};
  box(X(367.4),V(241.5),32.5,18);strip(X(357.1),X(377.7),V(246.3),'DIRECTION');N('REV',361.8,239.8,'REV','d-REV',`dir${m}:REV`);N('NOR',372.7,239.8,'NOR/REV','d-NOR',`dir${m}:NOR`);N('PT',383.6,239.8,'PATTERN','patt','pt'+m);
  box(X(372.6),V(260.1),48.8,33.5);strip(X(357),X(388.2),V(269.9),wou?'KEY TRANSITION':'NEXT TRANSITION');[['BKGD',361.8,253.6],['KEY1',372.7,253.6],['KEY2',383.6,253.6],['KEY3',372.7,264],['KEY4',383.6,264]].forEach(([n,x,y])=>N(n,x,y,n,'n-'+(n=='BKGD'?n:'KEY'),`nx${m}:${n}`));
  box(X(372.6),V(279),35,17.9);strip(X(361.4),X(383.8),V(283.7),'TRANSITION TYPE');N('MIX',366.5,277.5,'MIX','t-MIX',`ty${m}:MIX`);N('WIPE',378.9,277.5,'WIPE','t-WIPE',`ty${m}:WIPE`);
  for(const [n,x,l] of [['auto',364.8,'AUTO'],['cut',380.6,'CUT']])cap(n,n+m,X(x),V(292),18.9,18.9,{c:BIG,hi:7,r:1.8,big:1,t:l,h:3.4})};
 tr(1,{x:0,y:0});tr(2,{x:51.3,y:72});
 const fader=(m,fx,fy)=>{const g=grp(P,fx,fy);g.add(k.rbox(M(66.8),M(89.4),M(1.2),M(4),matte('#141418'),M(.4)));k.put(g,k.box(M(.6),M(86),M(.3),'#2a2c2e'),M(-10),0,M(1.2));k.put(g,k.rbox(M(20),M(21),M(2.2),M(5),matte('#212126')),M(-20),0,M(1));k.put(g,k.box(M(4.2),M(62),M(.5),matte('#050505')),M(4),0,M(1.2));k.part('fader',g,{zoom:7,at:[M(4),0,0]});
  const b=grp(g,-23,0,M(3));b.add(k.rbox(M(7.4),M(9.6),M(.6),M(.8),'#0b0c0d',.003));const cp=k.rbox(M(5.6),M(7.8),M(2.2),M(.8),CAP,M(.4));b.add(cp);lit(cp,'fl'+m,CAP);k.part('flim',b,{press:M(1),zoom:4.5});tx(g,'FADER LIMIT',-20,14,2,{z:M(1.3)});
  for(const [d,n] of [[1,29],[-1,-28]]){const a=k.plate([[-2.4,-3.6*d],[2.4,-3.6*d],[0,3.8*d]].map(p=>p.map(M)),M(.3),'#4a4d4f',0);k.put(g,a,M(-19.8),M(n),M(1.3));k.part('arrow',a,{zoom:4.5})}
  const lv=k.group(g,M(4),0,0);const st=k.box(M(2.8),M(7),M(40),'#101112');k.put(lv,st,0,0,M(20));const hd=k.cyl(M(7),M(50),k.mat('#141516',{roughness:.3}));hd.rotation.y=Math.PI/2;k.put(lv,hd,-M(25),0,M(41));for(const x of [-.4]){const ri=k.cyl(M(7.2),M(.8),'#2a2c2e');ri.rotation.y=Math.PI/2;k.put(lv,ri,M(x),0,M(41))}k.part('fader',lv,{zoom:7});
  k.screens.push(s=>{const f=(s['f'+m]??0)/100;lv.position.y=M((f-.5)*52);lv.rotation.x=(.5-f)*.5})};
 fader(1,r(418.2),Y(269));fader(2,r(383.7),Y(341));
 sm('rate','rate',wou?288.7:r(446.5),wou?56.3:Y(228),'TRANSITION\nRATE');
 // ---- keys on air
 for(const m of [1,2])if(wou){const o=m==1?0:-110.6,px=[298,322.5,347,371.5];cap('kpage',null,289,16.9+o,10,10);tx(P,'PAGE',289,10+o,2.1);const d=grp(P,334.7,17+o);d.add(k.rbox(M(70),M(20.6),M(1),M(1),'#141517',.004));
   const sc=k.screen(M(66),M(17.6),512,(c,w,h,s)=>{c.fillStyle='#0b0b06';c.fillRect(0,0,w,h);const i=(s.ki||[])[m-1]||{p:0,n:3,c:[1,2,3,4].map(()=>['LUM','IN01'])};c.fillStyle='#d3dc3e';c.font='600 38px "DejaVu Sans Mono",Menlo,monospace';c.textAlign='center';c.textBaseline='middle';const W2=w-16;i.c.forEach((x,j)=>x.forEach((v,l)=>c.fillText(String(v),W2*(j+.5)/i.c.length,h*(.28+.46*l),W2/i.c.length-10)));if(i.n==3){c.strokeStyle='#d3dc3e';c.strokeRect(w-14,4,10,h-8);c.fillRect(w-14,4+(h-8)*i.p/3,10,(h-8)/3)}});k.put(d,sc,0,0,M(1.3));k.part('kinfo',d,{zoom:6});
   box(334.7,-15.2+o,96,24.5);tx(P,'ON AIR',334.7,-6+o,2.3);px.forEach((x,i)=>{cap('on',`on${m}:${i+1}`,x,-14.2+o,10,10);tx(P,'DVE',x,-21.4+o,2);at(P,k.box(M(.5),M(8),M(.2),'#8d9093'),x,-29+o,.002);dve(m,i+1,x,-27.6+o);cap('tk',`tk${m}:${i+1}`,x,-42.6+o,18.7,18.7,{c:BIG,hi:7,r:1.8,big:1,t:'KEY'+(i+1),h:3.4})})}
  else{const y0=m==1?244.4:316.1;box(r(445.9),Y(y0+24),17,93);tx(P,'ON AIR',r(446.5),Y(y0+48)-9,2.2);for(let i=0;i<4;i++){const y=Y(y0+16*i);cap('on',`on${m}:${i+1}`,r(446.5),y,10,10);at(P,k.box(M(6),M(.5),M(.2),'#8d9093'),r(452.2),y,.002);tx(P,'DVE',r(452.4),y+4.6,2);dve(m,i+1,r(452.2),y);cap('tk',`tk${m}:${i+1}`,r(460.9),y,18.7,18.7,{c:BIG,hi:7,r:1.8,big:1,t:'KEY'+(i+1),h:3.4})}}
 function dve(m,i,x,y){const g=grp(P,x,y);g.add(k.ring(M(2.3),M(1.5),M(.8),'#55585a'));const l=k.cyl(M(1.5),M(1),'#1c2420');g.add(l);lit(l,`dve${m}:${i}`,'#1c2420');k.part('dve',g,{zoom:4.5})}
 /* ---- rear of the panel, p. 22 */
 const R=k.face(null,'right',0,0,-M(zf-4)),rx=p=>(p-757)/1.913-{ou:0,rou:-73,wou:44}[id],ry=p=>(1016-p)/1.913,p=(i,o,x,y,z=5)=>{const g=grp(R,rx(x),ry(y));g.add(o);k.part(i,g,{zoom:z});return g};
 p('service',dsub(19,10.8,9),368,990);tx(R,'CONTROL',rx(368),ry(976),2.1);for(const x of [488,521])p('tomu',bnc(),x,993);tx(R,'TO MU',rx(505),ry(977),2.1);screw(R,rx(505),ry(985),1.7);
 const sw=new T.Group;sw.add(k.box(M(11.5),M(5.4),M(2),'#121314'));for(let i=0;i<4;i++)k.put(sw,k.box(M(1.4),M(2),M(.8),LT),M(-3.9+i*2.6),M(.8),M(1.2));p('dip',sw,579,993,4.5);tx(R,'(SERVICE)',rx(579),ry(981),1.9);
 p('gpio',dsub(27,10.8,15),664,990);tx(R,'GPI/TALLY OUT',rx(664),ry(976),2.1);at(R,k.frame(M(56),M(14),.005,M(.4),M(.5),'#8d9093'),rx(664),ry(959),.001);
 const pw=grp(R,rx(797),ry(975.5));pw.add(k.rbox(M(62),M(40),M(1),M(1),'#17181b',.004));screw(pw,-34,10,2.2);for(const [x,y] of [[35,10],[34,-9]])screw(pw,x,y,2.2);k.part('psu',pw,{zoom:6});p('ac1',inlet(0),780,988).position.z=M(1);const gs=p('gnd',screw(new T.Group,0,0,3.4),805,946,4.5);gs.position.z=M(1);p('power',rocker(17,25),837,968).position.z=M(1);tx(R,'POWER 1',rx(790),ry(932),2.2);tx(R,'POWER',rx(837),ry(942),1.7,{z:M(1.3)});tx(R,'ON',rx(819),ry(942),1.6,{z:M(1.3)});tx(R,'OFF',rx(819),ry(995),1.6,{z:M(1.3)});tx(R,'AC100-240V 50/60Hz IN',rx(772),ry(959),1.6,{z:M(1.3)});
 const p2=grp(R,rx(931),ry(975.5));p2.add(k.rbox(M(77),M(40),M(1),M(1),'#17181b',.004));screw(p2,34,-9,2.2,M(1));k.part('ac2',p2,{zoom:5.5});tx(R,'POWER 2',rx(918),ry(932),2.2);
 const hh=[],sh=rx(757);for(let x=-BW+6;x<BW-6;x+=2.9){for(const y of [44.2,41.6])if(x<-22+sh||x>134+sh)hh.push([x,y]);for(const y of [56.4,53])if(![359,675,863,953,1155].some(q=>Math.abs(rx(q)-x)<5)&&Math.abs(x)<BW-6)hh.push([x,y])}const hf=k.group(R,0,0,0);holes(hf,hh,.75);k.part('vent',hf,{zoom:8,at:[M(rx(560)),M(48),0]});for(const q of [359,675,863,953,1155])if(Math.abs(rx(q))<BW)screw(R,rx(q),54.7,2.1);
 return}
 /* ------------------------------------------------ main unit */
 {const B='#4b5262',F0=matte('#1b181f'),H=132,zF=225,zR=-225,body=new T.Group;k.scene.add(body);k.put(body,k.box(M(430),M(H),M(438),B),0,M(H/2),-M(6));k.part('case',body,{zoom:17,az:-30,el:30,at:[0,M(H),0]});
  const Tp=k.face(body,'top',0,M(H),0);for(const [a,b] of [[582,526],[760,526],[938,526],[652,748],[868,748],[582,953],[760,953],[938,953]]){const x=(a-760)/1.082,d=(b-510)/1.082,g=grp(Tp,x,225-d);g.add(k.cyl(M(6),M(.6),'#454b52'));screw(g,0,0,2.8,M(.6))}
  for(const x of [-175,175])for(const z of [-180,170]){const f=k.face(body,'bottom',M(x),0,M(z));f.add(k.cyl(M(8),M(4),'#121314',{top:M(6)}))}
  // front plate, p. 18
  const X=p=>(p-907.5)/4.095,Y=p=>(565-p)/4.11,Fr=k.face(null,'left',0,0,M(213)),door=k.group(Fr,0,0,0);k.put(door,k.rbox(M(430),M(H),M(12),M(1),F0,M(1)),0,M(H/2),0);k.part('front',door,{zoom:14,az:16,el:10,at:[0,M(H/2),M(12)]});const F=k.group(Fr,0,0,M(12));
  tx(F,'FOR-A',X(178),Y(50),6.4,{w:700});tx(F,'HANABI',X(907),Y(49),8,{w:700});tx(F,'HVS-390HS',X(1667),Y(48),3.4);tx(F,'DIGITAL VIDEO SWITCHER',X(1631),Y(59),2.2);
  const q=k.group(F,0,0,0),hs=[],cells=[];for(let j=0;j<8;j++)for(let i=0;i<26;i++)if(j<4||i<8||i>13&&i<22)cells.push([X(188+57.5*i),Y(95+57.5*j)]);const cg=[];for(const [x,y] of cells){at(q,k.rbox(M(12.4),M(12.4),.004,M(1.6),matte('#262229'),0),x,y,0);for(let a=0;a<4;a++)for(let b=0;b<(a%2?3:4);b++)hs.push([x-4.5+b*3+(a%2?1.5:0),y+4.2-a*2.8])}const hm=holes(q,hs,1.25,HOLE,6);hm.position.z=.007;k.part('vent',q,{zoom:9,at:[0,M(90),0]});
  for(const s of [-1,1]){const g=grp(F,s*206,Y(291));g.add(k.cyl(M(5.4),M(5),ST));k.put(g,k.box(M(9),M(1.6),M(.3),INK),0,0,M(5));k.part('thumb',g,{turn:.6,zoom:5})}
  for(const [i,x] of [[1,738],[2,1580]]){const g=grp(F,X(x),Y(476));g.add(rocker(15.6,22.5));k.part('pw'+i,g,{zoom:4.5});tx(F,'POWER '+i,X(x),Y(419),2.4);tx(F,'ON',X(x-45),Y(447),2.1);tx(F,'OFF',X(x-47),Y(506),2.1);led(F,'pled',X(x-19),Y(388),'#7dff6a','#23401d',1.8,4.5,s=>i==1);led(F,'alarm',X(x+17),Y(388),'#ff2a20','#241414',1.8,4.5,s=>s.alarm);tx(F,'POWER '+i,X(x-20),Y(373),1.7);tx(F,'ALARM',X(x+21),Y(373),1.7)}
  // sides: one fan on each side near the rear
  for(const s of [-1,1]){const L=k.face(body,s<0?'front':'rear',M(s*215),M(H/2),0),g=grp(L,(s<0?-1:1)*159,0);for(const [o,n] of [[57,52],[46,41],[36,31]])for(let i=0;i<4;i++){const c=new T.Shape,a0=i*Math.PI/2+.06,a1=a0+Math.PI/2-.12;c.absarc(0,0,M(o),a0,a1);c.absarc(0,0,M(n),a1,a0,true);g.add(k.ext(c,.006,HOLE,0))}for(let i=0;i<4;i++){const c=new T.Shape,a0=i*Math.PI/2+.1,a1=a0+Math.PI/2-.2;c.absarc(0,0,M(27),a0,a1);c.absarc(0,0,M(23),a1,a0,true);g.add(k.ext(c,.006,HOLE,0))}k.part('fan',g,{zoom:7,az:s*78,el:8});screw(L,(s<0?-1:1)*208,40,2);screw(L,(s<0?-1:1)*30,4,2)}
  // ---- rear, p. 19
  const R=k.face(null,'right',0,0,M(zR)),rx=p=>(p-980.5)/4.379,ry=p=>(668-p)/4.32,p=(i,o,x,y,z=5)=>{const g=grp(R,rx(x),ry(y));g.add(o);k.part(i,g,{zoom:z});return g},K={color:INK},nut=(x,y)=>screw(R,rx(x),ry(y),2);
  for(const y of [102,106])at(R,k.box(M(430),M(.4),.004,'#2b2f34'),0,ry(y),0);for(const y of [235,337])at(R,k.box(M(353),M(.4),.004,'#2b2f34'),0,ry(y),0);
  const IX=[242,314,384,454,533,603,673,743,822,892,963,1033,1112,1183,1252,1323];IX.forEach((x,i)=>{p('in',bnc(),x,194);tx(R,i+1,rx(x+(i%2?1:2)),ry(163),2,K);if(i%2)nut(x-36,177)});line(R,rx(225),rx(1340),ry(151),'SDI INPUT',2.4,INK);
  IX.slice(0,8).forEach((x,i)=>{p(i<2?'out':'aux',bnc(),x,284);tx(R,i<2?i+1:i-1,rx(x+2),ry(254),2,K);if(i%2)nut(x-36,266)});line(R,rx(212),rx(345),ry(322),'SDI OUTPUT',2.2,INK);line(R,rx(352),rx(775),ry(322),'AUX',2.4,INK);
  const rj=new T.Group,b=k.rj45();b.scale.set(.46,.46,.8);rj.add(b);p('lan',rj,1459,185);tx(R,'LAN',rx(1459),ry(141),2.2,K);
  [1585,1656,1726].forEach((x,i)=>p(i<2?'refin':'refout',bnc(),x,194));tx(R,'REF IN',rx(1587),ry(164),1.9,K);tx(R,'REF OUT',rx(1727),ry(164),1.9,K);line(R,rx(1577),rx(1737),ry(151),'GENLOCK',2.3,INK);nut(1621,177);nut(1691,177);
  const hd=new T.Group;hd.add(k.plate([[-7.6,2.8],[7.6,2.8],[7.6,-.6],[5.6,-2.8],[-5.6,-2.8],[-7.6,-.6]].map(a=>a.map(M)),M(1.6),ST,.004));k.put(hd,k.plate([[-6.7,2],[6.7,2],[6.7,-.4],[5,-2],[-5,-2],[-6.7,-.4]].map(a=>a.map(M)),M(.2),HOLE,0),0,0,M(1.5));k.put(hd,k.box(M(10),M(.8),M(.4),'#2a2c2e'),0,M(.6),M(1.8));p('hdmi',hd,895,291);tx(R,'HDMI',rx(895),ry(322),2.3,K);nut(895,250);
  p('gpiin',dsub(27,10.8,15),1108,277);tx(R,'GPI IN',rx(1108),ry(322),2.3,K);p('gpiout',dsub(41,10.8,25),1367,277);tx(R,'GPI/TALLY OUT',rx(1367),ry(322),2.3,K);
  for(const x of [1656,1726])p('tomu',bnc(),x,284);nut(1691,266);line(R,rx(1632),rx(1751),ry(322),'TO OU',2.3,INK);
  p('editor',dsub(19,10.8,9),388,377);tx(R,'EDITOR',rx(388),ry(412),2.3,K);[577,743,910,1077,1244,1411].forEach((x,i)=>{p('rs',dsub(19,10.8,9),x,377);tx(R,i+1,rx(x),ry(348),2,K)});line(R,rx(533),rx(1455),ry(412),'RS-422',2.3,INK);at(R,k.frame(M(57),M(15),.004,M(.4),M(.3),INK),rx(1621),ry(379),.001);
  const slot=(n,x,y)=>{const g=grp(R,rx(x),ry(y));g.add(k.rbox(M(90.6),M(20),M(1),M(.5),'#545b6b',.004));screw(g,-42.5,.4,2.7,M(1));screw(g,42,5.6,2.7,M(1));k.part(n<'C'?'slotin':'slotout',g,{zoom:6.5});tx(R,n,rx(x-207),ry(y),2.6,K)};slot('A',456,506);slot('B',456,597);slot('C',1356,506);slot('D',1356,597);tx(R,'OPTION SLOT',rx(456),ry(452),2.4,K);tx(R,'OPTION SLOT',rx(1356),ry(452),2.4,K);
  for(const [i,x] of [[2,785],[1,1685]]){const g=grp(R,rx(x),ry(552)),s=k.shape([[-6,24.5],[6,24.5],[12,9],[12,-9],[6,-24.5],[-6,-24.5],[-12,-9],[-12,9]].map(a=>a.map(M)));g.add(k.ext(s,M(1.2),'#1b1c1e',.006));k.put(g,inlet(1),0,0,M(1));for(const y of [20.3,-20])screw(g,0,y,2.7,M(1.2));k.part('ac'+i,g,{zoom:5});tx(R,i,rx(x+1),ry(427),2.4,K);tx(R,'AC100-240V 50/60Hz IN',rx(x-1),ry(440),1.7,K);
   const c=grp(R,rx(x-77),ry(552));c.add(k.box(M(6),M(15),M(1.4),'#2a2d30'));k.put(c,k.box(M(2.2),M(5.4),M(2.2),'#0f1011'),0,0,M(.6));k.part('clamp',c,{zoom:4.5});const n=grp(R,rx(x-79),ry(616));n.add(k.rbox(M(8.8),M(13.8),M(.5),M(2.2),'#666e77',.003));n.add(screw(n,0,0,3.7,M(.5)));k.part('gnd',n,{zoom:4.5})}
  const v=k.group(R,0,0,0);for(let j=0;j<10;j++)for(let i=0;i<3;i++)at(v,k.box(M(10.3),M(2.1),.004,HOLE),rx(925+53*i),ry(470+17.6*j),.002);for(let i=0;i<7;i++)at(v,k.box(M(10.3),M(2.1),.004,HOLE),rx(823+52.7*i),ry(127),.002);k.part('vent',v,{zoom:6,at:[M(rx(978)),M(ry(549)),0]});
  for(const [x,y] of [[208,129],[1753,132],[115,166],[1834,164],[122,603],[1834,603],[216,577],[260,432],[918,432],[1550,432],[707,464],[1738,464],[223,647],[1114,647],[1641,647],[1748,641]])nut(x,y);
  for(const x of [122.5,1838]){const c=new T.CatmullRomCurve3([[0,-11,0],[0,-11,17],[0,-8,21.5],[0,8,21.5],[0,11,17],[0,11,0]].map(a=>new T.Vector3(...a.map(M))),false,'catmullrom',.12),g=grp(R,rx(x),ry(491));g.add(new T.Mesh(new T.TubeGeometry(c,40,M(1.9),10),ST));k.part('handle',g,{zoom:7})}
  // rack brackets, 480 mm over both
  for(const s of [-1,1]){const g=new T.Group;k.scene.add(g);const w=25,f=k.shape([[-w/2,0],[w/2,0],[w/2,H],[-w/2,H]].map(a=>a.map(M)));for(const y of [37.5,94.5]){const e=new T.Path;e.absellipse(M(s*(231-227.5)),M(y),M(5.6),M(3.4),0,Math.PI*2);f.holes.push(e)}k.put(g,k.ext(f,M(2.3),B,.004),s*M(227.5),0,M(220));k.put(g,k.box(M(2.3),M(H),M(95),B),s*M(216.3),M(H/2),M(177));const L=k.face(g,s<0?'front':'rear',M(s*217.5),M(H/2),0);for(const [z,y] of [[138,40],[138,-37],[161,40],[161,-37],[186,46],[186,-44]])screw(L,s<0?z:-z,y,2.6);k.extra('ears',g);k.part('ears',g,{az:s*28,el:12,at:[s*M(228),M(H/2),M(222)],n:[0,0,1]})}
 }
};
