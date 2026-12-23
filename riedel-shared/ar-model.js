/* Older Riedel Artist panels and interface boxes in millimeters, 1 unit = 40 mm (S). AR_MODEL('1012') returns the build function.
   Positions, sizes and colors were read from the vector drawings in Riedel's "Artist Installation Guide" 4.04, chapters 6 and 7. A position is [x, y] from the top left corner of the drawing: 483 x 43 mm for a rack front, 437.7 x 43 mm for a rack rear, 255 mm wide for a desktop panel, 40 x 190 mm for a console module.
   The state comes from the working copy (ar-sim.js): s.m = 'rest' | 'out' | 'in' | 'hs'. */
window.AR_MODEL=dev=>k=>{
 const R=RIEDEL(k),{T,S,b,put,body,steel,gold,rb,cyl,ring,flat,lathe,ext,poly,rrs,holeR}=R,ink=o=>{o.userData.ink=1;return o},ns=o=>{o.traverse(q=>{q.receiveShadow=false});return o};
 for(const [x,y,z,q] of [[2,4,-9,.3],[1,-9,2,.2]]){const l=new T.DirectionalLight('#ffffff',q);l.position.set(x,y,z);k.scene.add(l)}
 const GREY=body('#54575a'),EDGE=body('#44474a'),SHEET=body('#8f9293'),BLACK=body('#0b0c0d'),HOLE=body('#040506'),DARK=body('#17191b'),INK='#0c0d0e';
 /* rounded box with its middle at z = 0, like k.box; thin sheets keep their back at z = 0 */
 const cbox=(w,h,d,r,m,v)=>{const o=k.rbox(w,h,d,r,m,v);if(d>.35*S)o.geometry.translate(0,0,-d/2);return o};
 const basic=c=>{const m=new T.MeshBasicMaterial({color:c,toneMapped:false});m.color.convertSRGBToLinear();return m},OFF='#2b2d2f',LIT={green:'#2ee65c',red:'#ff3b30',amber:'#ffab1f',yellow:'#ffd92e',blue:'#4d8dff'},set=(m,c)=>m.color.set(LIT[c]||c||OFF).convertSRGBToLinear();
 const label=(f,P,t,x,y,h=2,o={})=>R.text(f,t,P(x,y),h,{c:o.c||INK,z:o.z??.08,w:o.w||600,a:o.a});

 /* ---------- connectors ---------- */
 const rj=(w=16.9,h=16.9,to='up')=>{const g=R.rj(w,h,1);g.rotation.z={up:0,left:Math.PI/2,right:-Math.PI/2,down:Math.PI}[to];const q=new T.Group;q.add(g);return q};
 /* D-sub with n contacts (9 or 37). w = width of the flange. male: pins, drawn white in the manual */
 const dsub=(n,male,w)=>{const g=new T.Group,L=n>9?27.4:8.6,H=4.2,tr=(q,e=0)=>poly([[-(L-1.4)*q,-H*q],[(L-1.4)*q,-H*q],[L*q,H*q],[-L*q,H*q]]);g.add(rb(w,10,1.1,1.6,steel,.2));k.put(g,ext(tr(1.03),4.6,steel,.3),0,0,1*S);k.put(g,flat(ext(tr(.93),.1,male?body('#c9cccd'):HOLE,0)),0,0,5.72*S);const top=(n+1)/2,l=[],px=2.76;for(let i=0;i<n;i++){const u=i<top,x=(u?i-(top-1)/2:i-top-(n-top-1)/2)*px*(male?1:-1),q=new T.CylinderGeometry(.5*S,.5*S,(male?1.8:.1)*S,10);q.rotateX(Math.PI/2);l.push([q,x*S,(u?1.42:-1.42)*S,(5.85+(male?.9:.05))*S])}g.add(b.merge(l,male?gold:body('#6d6a60')));for(const x of [-1,1]){const X=x*(w/2-3);k.put(g,cyl(2.4,2.6,steel,{seg:6}),X*S,0,1*S);k.put(g,flat(cyl(1.2,.1,BLACK)),X*S,0,3.6*S)}return g};
 const iec=turn=>{const g=new T.Group,i=R.iec(27.7,20.5);i.rotation.z=turn||0;g.add(i);return g};
 const bnc=()=>{const g=new T.Group;g.add(b.bncs([[0,0]],.86));return g};
 const xlr=(n,male,r)=>{const g=new T.Group,al=k.mat('#a5a8aa',{metalness:.6,roughness:.4,envMapIntensity:.6});g.add(lathe([[r,0],[r,1.6],[r-.5,2.1],[r-1.6,2.1],[r-1.9,.3]],al,44));const P4=[[-5,-1.2],[-3.1,3.6],[1.9,4],[4.6,0]].map(q=>[q[0]*.95,q[1]*.95]),P3=[[-4.4,1.6],[4.4,1.6],[0,-4.2]],pts=n==4?P4:P3;if(male){g.add(flat(cyl(r-1.8,.2,HOLE)));for(const [x,y] of pts)k.put(g,cyl(1.15,2.6,gold,{seg:14}),x*S,y*S,.1*S)}else{g.add(cyl(r-2.6,2,body('#5c5f61')));k.put(g,flat(ring(r-1.8,r-2.6,.15,HOLE)),0,0,.2*S);for(const [x,y] of pts)k.put(g,flat(cyl(1.3,.12,HOLE)),x*S,y*S,2*S)}return g};
 /* ID switch: ten positions, 0 on the right and then clockwise, as drawn */
 const idsw=()=>{const g=new T.Group;g.add(k.box(13*S,13*S,1.6*S,BLACK));k.put(g,flat(k.box(11.6*S,11.6*S,.2*S,body('#1d5c3c'))),0,0,.9*S);for(let i=0;i<10;i++){const a=-i*Math.PI/5;k.put(g,k.text(String(i),{h:1.9*S,color:'#0a0d0b',w:600}),Math.cos(a)*4.5*S,Math.sin(a)*4.5*S,1.06*S)}k.put(g,cyl(2.7,1,body('#c01812')),0,0,.9*S);k.put(g,k.box(4*S,.7*S,.3*S,BLACK),0,0,2*S);return g};
 const REAR={iec:()=>iec(),rjx:()=>rj(16.9,16.9,'right'),rjm:()=>rj(16.9,16.9,'left'),bnc,df:()=>{const g=new T.Group,d=dsub(9,0,28);d.rotation.z=Math.PI/2;g.add(d);return g},dm:()=>{const g=new T.Group,d=dsub(9,1,28);d.rotation.z=Math.PI/2;g.add(d);return g},id:idsw,scr:()=>R.scw(2.9)};

 /* ---------- rack boxes ---------- */
 const rack=(D,H,front,rear,o={})=>{const h=H==2?88.1:43.7,W=483,w=437.7,Hd=H==2?86.7:42.9,f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S),P=(x,y)=>[x-W/2,Hd/2-y],Q=(x,y)=>[x-w/2,(H==2?85.1:43)/2-y],box=new T.Group;k.scene.add(box);
  const pl=rrs(W,h,.6);for(const x of [-231.7,231])for(const y of H==2?[-38.6,38.6]:[-16.7,16.7])holeR(pl,x,y,12.8,6,3);k.put(box,ext(pl,2.5,GREY,.2),0,0,-2.5*S);
  k.put(box,cbox(w*S,(h-1)*S,(D-3)*S,.8*S,o.sheet||SHEET,.3*S),0,0,(-D+(D-3)/2)*S);ns(box);
  k.part('body',box,{zoom:17,at:[.0,h/2*S,-D/2*S],n:[0,1,.4]});front(f,P);rear(r,Q);ns(r);return box};
 const items=(f,Q,L)=>{for(const [id,t,x,y,zoom] of L){const g=new T.Group,q=REAR[t]();g.add(q);if(id)k.part(id,put(f,g,Q(x,y),0),{zoom:zoom||4});else put(f,g,Q(x,y),0)}};

 /* ---------- parts of the fronts ---------- */
 const dotG=new T.CircleGeometry(1.5*S,18),dots=(g,pts,m)=>{const o=flat(b.merge(pts.map(([x,y])=>[dotG,x*S,y*S,0]),m));o.material=m;ink(o);o.castShadow=false;g.add(o);return o};
 /* 8 lights. state(s) gives [color of the bar, color of the volume light] */
 const bar=(f,id,pts,vol,state)=>{const g=new T.Group,A=basic(OFF),B=basic(OFF);dots(g,pts.filter((_,i)=>i!=vol),A);dots(g,[pts[vol]],B);put(f,g,[0,0],.1);k.part(id,g,{zoom:3.4});const d=s=>{const [a,c]=state(s||{});set(A,a);set(B,c)};k.screens.push(d);d({})};
 const bars=[],cap=body('#401d1c',{roughness:.35}),well=BLACK;
 /* 1000 series key: the cap is the display */
 const key=(f,x,y,w=39.7,h=13.6)=>{const g=new T.Group;g.add(flat(cbox((w+.9)*S,(h+.9)*S,.3*S,3.2*S,well,0)));k.put(g,cbox(w*S,h*S,3*S,3*S,cap,.5*S),0,0,1.6*S);const v=w>h;k.put(g,flat(cbox((v?w-5:h>w?w-4:w)*S,(v?h-4:h-5)*S,.1*S,1*S,body('#2a1110',{roughness:.3}),0)),0,0,3.12*S);k.part('key',put(f,g,[x,y],0),{zoom:3.4,press:1})};
 const knob=(f,id,x,y,r=4.4)=>{const g=new T.Group,m=body('#101113');g.add(flat(cyl(r+.5,.2,HOLE)));g.add(lathe([[r,0],[r,10.6],[r-.5,11.4],[r-1.2,11.6],[0,11.4]],m,36));const l=[];for(let i=0;i<20;i++){const q=b.bx(.45/.3645,.5/.3645,8/.3645);q.rotateZ(i/20*Math.PI*2);const a=i/20*Math.PI*2;l.push([q,Math.cos(a)*(r+.02)*S,Math.sin(a)*(r+.02)*S,2*S])}g.add(b.merge(l,body('#1e2022')));k.part(id,put(f,g,[x,y],0),{zoom:3,press:1,el:.35})};
 const state1=s=>s.m=='out'?['green','red']:s.m=='in'?['amber','red']:[0,0],stateV=s=>s.m=='hs'?['green','green']:s.m?['amber','amber']:[0,0];
 const ledX=[-16.9,-12.1,-7.5,-2.6,2,6.6,11.1,15.6];
 const keys1000=(f,P,rows,ex=0)=>{let n=0;for(const [y,c] of rows)for(let i=0;i<c;i++){const x=61.9+52.42*i,[X,Y]=P(x,y);key(f,X,Y);knob(f,'enc',X+25.8+ex,Y+.4);const me=n++;bar(f,'mark',ledX.map(d=>[X+d,Y+9.1]),5,s=>me?[0,0]:state1(s))}};
 const master=(f,P,x,ys,vx,vy)=>{bar(f,'vled',ys.map(y=>P(x,y)),3,stateV);knob(f,'vol',...P(vx,vy))};
 const fkeys=(f,P,x,y,sy=12,sx=15)=>{[['SHIFT',0,0,'shift'],['HS',1,0,'hs'],['OPT',0,1,'opt'],['BEEP',1,1,'beep'],['NORM',0,2,'norm']].forEach(([t,i,j,id])=>{const g=new T.Group;g.add(flat(cbox(10.4*S,10.4*S,.3*S,.6*S,HOLE,0)));k.put(g,cbox(9.6*S,9.6*S,2.6*S,1.2*S,body('#1b1c1e'),.5*S),0,0,1.4*S);k.put(g,flat(cyl(3.9,.12,body('#2a2c2e'))),0,0,2.66*S);k.put(g,k.text(t,{h:1.75*S,color:'#f2f3f3',w:600}),0,0,2.85*S);k.part('f-'+id,put(f,g,P(x+i*sx,y+j*sy),0),{zoom:3,press:1})})};
 const mic=(f,P,x,y)=>{const g=new T.Group;g.add(lathe([[5.6,0],[5.6,.8],[5.1,1.1],[4.3,1.1],[4.2,.2]],body('#1f2123'),36));g.add(flat(cyl(4.3,.1,HOLE)));k.part('mic',put(f,g,P(x,y),0),{zoom:3})};
 const hset=(f,P,x,y)=>k.part('headset',put(f,xlr(4,1,9.2),P(x,y),0),{zoom:3.4});
 /* loudspeaker field: a dark rectangle with an arc cut out of its lower edge */
 const speaker=(f,P,x,y,w=53,h=30)=>{const s=new T.Shape,a=w/2*S,c=h/2*S,ap=(h*.5-h*.6)*S;s.moveTo(-a,c);s.lineTo(-a,-c);const N=24;for(let i=0;i<=N;i++){const t=-1+2*i/N;s.lineTo(t*a,-c+(ap+c)*Math.sqrt(Math.max(0,1-t*t*.98)))}s.lineTo(a,-c);s.lineTo(a,c);s.closePath();const g=new T.Group;g.add(ink(flat(ext(s,.12,body('#303335'),0))));k.part('spk',put(f,g,P(x,y),0),{zoom:4.6})};
 const names=(f,P,l,x,y,h=2.9,a='left')=>l.forEach((t,i)=>label(f,P,t,x,y+i*(h*1.72),h,{a}));

 /* 2000, 2100 and 3000 series. X0,Y0: first display center; keys at dx from it */
 const KX=[-60.2,-42.7,-24.3,-6.4,10.9,29.2,47,65.3];
 const lcd=(f,P,cx,cy,w,h,kx,ky,stripe,first)=>{const g=new T.Group,m=stripe?body('#d5d8d8'):body('#3c5a05',{roughness:.3});g.add(flat(cbox((w+1)*S,(h+1)*S,.3*S,.6*S,BLACK,0)));k.put(g,flat(k.box(w*S,h*S,.3*S,m)),0,0,.25*S);if(!stripe)for(const x of kx)k.put(g,ink(flat(k.box(9*S,1.4*S,.06*S,basic('#0a0f02')))),(x-cx)*S,(h/2-2.3)*S,.45*S);k.part(stripe?'stripe':'lcd',put(f,g,P(cx,cy),0),{zoom:7});
  kx.forEach((x,i)=>{const q=new T.Group,cm=basic('#cfd4d6'),c=cbox(14.4*S,8.9*S,3.4*S,2.2*S,cm,.5*S);q.add(flat(cbox(15.4*S,9.9*S,.3*S,2.6*S,HOLE,0)));c.material=cm;ink(c);k.put(q,c,0,0,1.8*S);k.put(q,flat(cbox(12.6*S,7.1*S,.08*S,1.6*S,body('#c2c7ca'),0)),0,0,3.52*S);const face=q.children[2];const fm=basic('#e3e7e9');face.material=fm;ink(face);const d=s=>{const on=first&&i==0&&(s?.m=='out'?'blue':s?.m=='in'?'yellow':0);set(cm,on||'#aab0b3');set(fm,on||'#e3e7e9')};k.screens.push(d);d({});const pick=new T.Mesh(new T.PlaneGeometry(14.4*S,8.9*S),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));k.put(q,pick,0,0,3.7*S);k.part('key',put(f,q,P(x,ky),0),{zoom:3.4,press:1})})};
 const wkeys=(f,P,x,y)=>{const dy=[0,10.2,19.8,29.5];[['MUTE',0,0,'mute'],['BEEP',1,0,'beep'],['SHIFT',2,0,'shift'],['XP',0,1,'xp'],['SCR',1,1,'scr'],['OPT',2,1,'opt'],['NORM',2,2,'norm'],['HS',2,3,'hs']].forEach(([t,i,j,id])=>{const g=new T.Group;g.add(flat(cbox(8.9*S,6.6*S,.25*S,.9*S,HOLE,0)));k.put(g,cbox(8.1*S,5.8*S,2.4*S,.8*S,body('#b4b9bb'),.3*S),0,0,1.3*S);k.put(g,k.text(t,{h:1.65*S,color:'#0c0d0e',w:600}),0,0,2.6*S);k.part('f-'+id,put(f,g,P(x+i*9.75,y+dy[j]),0),{zoom:3,press:1})})};
 const dial=(f,P,x,y,mx)=>{const rows=[['1','2','3','C'],['4','5','6','P'],['7','8','9','redial'],['*','0','#','spk']],ys=[0,8.7,17.4,26.2],pad=(t,X,Y,id)=>{const g=new T.Group;g.add(flat(cbox(10.2*S,7.4*S,.2*S,.6*S,HOLE,0)));k.put(g,cbox(9.5*S,6.6*S,2.2*S,.6*S,body('#232527'),.3*S),0,0,1.2*S);const w='#eef0f0';if(t=='redial'||t=='spk'){const c=document.createElement('canvas');c.width=c.height=96;const q=c.getContext('2d');q.strokeStyle=w;q.lineWidth=6;if(t=='spk'){q.strokeRect(14,28,24,40);q.beginPath();q.moveTo(38,28);q.lineTo(76,10);q.lineTo(76,86);q.lineTo(38,68);q.stroke()}else{q.beginPath();q.arc(36,48,26,0,7);q.stroke();q.beginPath();q.arc(58,48,26,0,7);q.stroke();q.beginPath();q.arc(58,48,11,0,7);q.stroke()}const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const m=ink(new T.Mesh(new T.PlaneGeometry(5*S,5*S),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false})));k.put(g,m,0,0,2.4*S)}else k.put(g,k.text(t,{h:(t[0]=='M'?2.9:3.9)*S,color:w,w:600}),0,t=='*'?-.8*S:0,2.4*S);k.part(id,put(f,g,P(X,Y),0),{zoom:3,press:1})};
  rows.forEach((r,j)=>r.forEach((t,i)=>pad(t,x+13*i,y+ys[j],t=='redial'?'d-redial':t=='spk'?'d-spk':t=='P'?'d-p':t=='C'?'d-c':'dial')));for(let i=0;i<8;i++)pad('M'+(i+1),mx+13*(i>3?1:0),y+ys[i%4],'mem')};

 /* ---------- rear panels ---------- */
 const SC1=[[null,'scr',8.4,6.5],[null,'scr',111.3,23.3],[null,'scr',262.8,22.6],[null,'scr',9.4,38.3]],SC5=[...SC1,[null,'scr',414.3,22.5]];
 const full=(uni,dy=0)=>[['mains','iec',20.7,20+dy],['gpo','dm',139.7,20.7+dy],['gpi','df',155.3,20.7+dy],['coax','bnc',187.9,13.1+dy],['exp','rjx',188,30.8+dy],['matrix','rjm',239.4,30.8+dy],...(uni?[['unicom','rjm',239.4,11.2+dy]]:[]),['ain','df',329.8,20.7+dy],['aout','dm',347.3,20.7+dy],['hsb','df',382.1,20.7+dy],['hsa','df',402.2,20.7+dy]];
 const lean=[['mains','iec',20.7,20],['coax','bnc',187.9,13.1],['exp','rjx',188,30.9],['matrix','rjm',239.4,30.9],...SC5],ecp1=[['mains','iec',20.7,20],['id','id',172.6,27.1],['from','rjm',296.5,30.8],['to','rjx',333.9,30.1],...SC1],ecp2=[['id','id',172.7,26.1],['from','rjm',296.5,29.8],['to','rjx',333.9,29.1],...SC1.map(q=>[null,'scr',q[2],q[3]-.9])];
 const rr=L=>(r,Q)=>items(r,Q,L);

 /* ---------- desktop panels: flat plate on a closed case ---------- */
 const desk=(HD,top,rear,line)=>{const D=235,H=77,W=255,pt=4,py=D/HD,f=k.face(null,'top',0,(H/2)*S,0),r=k.face(null,'right',0,0,(-D/2+4)*S),P=(x,y)=>[x-W/2,D/2-y*py],Q=(x,y)=>[x-W/2,H/2-y*H/68.9],box=new T.Group;k.scene.add(box);
  k.put(box,cbox(W*S,D*S,pt*S,1*S,GREY,.4*S),0,(H/2-pt/2)*S,0).rotation.x=-Math.PI/2;k.put(box,k.box(233*S,(H-pt)*S,(D-8)*S,EDGE),1.8*-S,-pt/2*S,0);ns(box);
  if(line){const y=D/2-200.8*py;const l=flat(k.box(W*S,.6*S,.06*S,body('#2f3234')));l.userData.ink=1;put(f,l,[0,y],.05)}
  k.part('body',box,{zoom:12,at:[1.6,H/2*S,2],n:[0,1,.6]});top(f,P);rear(r,Q);ns(r)};
 const deskRear=(o)=>(r,Q)=>{const add=(id,g,x,y,z=4)=>k.part(id,put(r,g,Q(x,y),0),{zoom:z});if(o.mains)add('mains',iec(),43,43.5);if(o.link)add('link',rj(16,14,'up'),97.9,33.6);if(o.coax)add('coax',bnc(),78.2,33);if(o.matrix){add('matrix',rj(16,14.6,'up'),97.9,33.4);add('exp',rj(16,14.6,'down'),97.9,47.3)}if(o.hsa)add('hsa',xlr(4,1,12.4),156.3,42);if(o.hsb)add('hsb',xlr(4,1,12.4),197.6,42);if(o.io){add('gpi',dsub(9,0,28),125.8,31.8);add('gpo',dsub(9,1,28),125.8,49);add('ain',dsub(9,0,28),229,31.8);add('aout',dsub(9,1,28),229,49)}};
 const deskKeys1000=(f,P)=>{let n=0;for(const y of [100.8,124.5,148,171.7])for(let i=0;i<4;i++){const [X,Y]=P(36.5+57.37*i,y);key(f,X,Y);knob(f,'enc',X+25.9,Y+.4);const me=n++;bar(f,'mark',ledX.map(d=>[X+d,Y+9]),5,s=>me?[0,0]:state1(s))}};
 const DX=[68.1,86,104.8,123.1,140.7,159.5,177.6,196.4],deskKeys=(f,P,st)=>{lcd(f,P,131.6,103.6,147,15,DX,122.1,st,1);lcd(f,P,131.6,154.6,147,15,DX,173.2,st,0)};
 const deskTop=(o)=>(f,P)=>{deskKeys(f,P,o.st);if(!o.x){mic(f,P,27,51.4);speaker(f,P,208.2,56.8,66,39.5);master(f,P,102.8,[42.1,46.7,51.4,55.9,60.4,65.1,69.2,73.8],123.3,69.6);const [X,Y]=P(82.6,40.3);const g=new T.Group;dots(g,[[0,0]],basic(OFF));k.part('dot',put(f,g,[X,Y],.1),{zoom:3});if(!o.st)wkeys(f,P,121.6,43)}names(f,P,o.n,o.x?33:30,o.x?81.5:81.5,3.2,'center')};

 const F16=(st,n,o={})=>(f,P)=>{const d=o.dx||0;lcd(f,P,116.3+d,13,144,15,KX.map(x=>x+116.3+d),31.2,st,1);lcd(f,P,273.4+d,13,144,15,[-62.1,-44.5,-26.2,-8.2,9,27.4,45.1,63.5].map(x=>x+273.4+d),31.2,st,0);names(f,P,n,4,16,3.7);if(o.x)return;mic(f,P,29.4,11.1);hset(f,P,28.8,32.2);speaker(f,P,426.4,22);master(f,P,357.7,[3.4,8.1,12.7,17.6,22.2,27.1,31.4,35.9],368.2,33);if(!st)wkeys(f,P,367.7,6.1)};
 const F10=(n,rows,o={})=>(f,P)=>{const y2=o.two?43.8:0;keys1000(f,P,rows);names(f,P,n,4,o.two?17.8:16.6,2.9);if(o.x)return;mic(f,P,29,11.2);hset(f,P,28.7,o.two?75.7:32.2);speaker(f,P,426.4,21.9+y2);fkeys(f,P,365.6,9.4+y2);master(f,P,390.6,[4.7,9.5,14.1,18.9,23.5,28.4,32.6,37.1].map(y=>y+y2),380.3,33.7+y2)};

 /* ---------- console modules ---------- */
 const module=(o)=>{const f=k.face(null,'left',0,0,0),D=34,r=k.face(null,'right',0,0,-D*S),P=(x,y)=>[x-20,95-y],box=new T.Group;k.scene.add(box);k.put(box,cbox(40*S,190*S,3*S,.5*S,GREY,.2*S),0,0,-1.5*S);
  const pcb=body('#086314'),al=body('#8f9293');k.put(box,k.box(39.6*S,131*S,1.6*S,pcb),0,(95-124.5)*S,(-D+12)*S);k.put(box,k.box(36*S,150*S,(D-14)*S,DARK),0,-8*S,(-(D-14)/2-2)*S);
  k.put(box,k.box(39.6*S,20*S,(D-3)*S,al),0,-85*S,(-(D-3)/2-3)*S);k.put(box,k.box(39.6*S,(o.id?71.5:57)*S,1.6*S,o.id?body('#a87400'):al),0,(95-(o.id?35.7:28.5))*S,(-D+.8)*S);k.put(box,k.box(39.6*S,1.6*S,(D-3)*S,al),0,94.2*S,(-(D-3)/2-3)*S);ns(box);k.part('body',box,{zoom:9,at:[.5,1.6,-.4],n:[.6,0,1]});
  for(const y of [4.3,185.8])k.put(f,R.scw(2.6),...P(20,y).map(v=>v*S),0);
  const jack=(id,x,y)=>{const g=new T.Group;g.add(k.box(14.6*S,15.6*S,11*S,steel));k.put(g,flat(k.box(11.6*S,.2*S,7*S,HOLE)),0,-7.85*S,0);k.part(id,put(r,g,P(x,y),-6),{zoom:3.4,az:180,el:-14})};
  jack('mexp',10.3,72.1);jack('mto',30.9,66.1);
  if(o.id){const g=new T.Group;g.add(ring(10,9.4,.5,BLACK));g.add(flat(cyl(9.5,.4,body('#c9cccd'))));for(let i=0;i<10;i++){const a=-i*Math.PI/5-.02;k.put(g,k.text(String(i),{h:2.6*S,color:INK,w:600}),Math.cos(a)*7*S,Math.sin(a)*7*S,.5*S)}k.put(g,cyl(3.7,1,body('#c01812')),0,0,.3*S);const p=flat(ext(poly([[-2.2,-2.6],[1.6,3],[2.6,1.6],[-1,-2.8]].reverse()),.2,BLACK,0));k.put(g,p,0,0,1.3*S);k.part('id',put(r,g,P(20,35.7),0),{zoom:3})}
  let n=0;for(const y of o.rows)for(const x of [14.3,30.9]){const [X,Y]=P(x-(y<50?.8:0),y);key(f,X,Y,12.2,41.8);knob(f,'enc',X-.4,Y+27.6,4.1);const me=n++;bar(f,'mark',[16.7,11.9,7.2,2.3,-2.9,-7.8,-12.7,-18].map(d=>[X-8.2,Y+d]),2,s=>me?[0,0]:state1(s))}
  if(!o.id){const g=new T.Group,m=basic(OFF);dots(g,[[0,0]],m);k.part('micled',put(f,g,P(25.2,12.2),.1),{zoom:3});[['SHIFT',10.7,29.4,'shift'],['HS',26.3,29.4,'hs'],['OPT',10.6,41.6,'opt'],['BEEP',26.3,41.6,'beep'],['NORM',10.5,53.7,'norm']].forEach(([t,x,y,id])=>{const g=new T.Group;g.add(cbox(8.6*S,10*S,2.6*S,1*S,body('#1b1c1e'),.4*S));k.put(g,k.text(t,{h:1.7*S,color:'#f2f3f3',w:600}),0,0,1.42*S);k.part('f-'+id,put(f,g,P(x,y),1.3),{zoom:3,press:1})});bar(f,'vled',[24.7,29.5,34.2,39.1,43.7,48.7,52.9,57.5].map(y=>P(34.8,y)),3,stateV);knob(f,'vol',...P(26,54.1),4)};ns(r)};

 /* ---------- interface boxes ---------- */
 const lamp=(f,id,x,y,c,r=1.6)=>{const g=new T.Group;g.add(ring(r+.35,r,.4,BLACK));const m=basic(c),o=ink(flat(cyl(r,.5,body('#fff'))));o.material=m;g.add(o);k.part(id,put(f,g,[x,y],0),{zoom:3})};
 const plain=(n,L=[])=>(f,P)=>{names(f,P,n,4.4,18,3.4);for(const [id,x,y,c,t,r] of L){lamp(f,id,...P(x,y),c,r);if(t){const q=k.text(t,{h:2.1*S,color:INK,w:600,align:'left'});q.rotation.z=1.05;k.put(f,q,(P(x,y)[0]+1.8)*S,(P(x,y)[1]+2.8)*S,.1*S)}}};
 const adapter=fbi=>{const L=110,W=55,H=30,box=new T.Group,al=body('#8f9293'),fl=body('#7b7e80');k.scene.add(box);
  const s=rrs(L,W,6);for(const x of [-1,1])for(const y of [-1,1])holeR(s,x*(fbi?50.6:50.8),y*(W/2-4.5),3.4,3.4,1.69);const base=ext(s,2.5,fl,.2);base.rotation.x=-Math.PI/2;k.put(box,base,0,(-H/2)*S,0);k.put(box,k.box(85.2*S,(H-2.5)*S,W*S,al),fbi?-.1*S:.1*S,1.25*S,0);ns(box);k.part('body',box,{zoom:7,at:[0,H/2*S,0],n:[0,1,.5]});
  const t=k.face(null,'top',0,H/2*S,0),l=k.face(null,'front',-42.6*S,0,0),r=k.face(null,'rear',42.6*S,0,0),tx=(q,x,y,h,rot)=>{const m=k.text(q,{h:h*S,color:INK,w:700});m.rotation.z=rot?Math.PI/2:0;k.put(t,m,x*S,y*S,.08*S)};
  tx(fbi?'FBI':'CIA',-14,2.5,9.5);tx('Power',-33.5,-14.6,3.6);if(fbi){tx('Signal',-32,17.5,3.8);tx('Fiber',-38.2,.6,2.4,1)}else tx('COAX 75 OHM',-38.2,.6,2.3,1);tx('Power',32,2.3,3.6,1);tx('CLIENT',38.5,10.8,3.6,1);tx('Panel',38.5,-10.5,3.6,1);
  /* on the left end, x runs along the 55 mm side */
  const e=y=>(27.5-y)*1;if(fbi){const g=new T.Group;g.add(k.box(27.4*S,11*S,3*S,body('#26282a')));for(const d of [-1,1]){k.put(g,k.box(10.8*S,8.6*S,.4*S,HOLE),d*6.8*S,0,1.5*S);k.put(g,cyl(1.6,.6,steel),d*6.8*S,0,1.6*S)}k.part('fiber',put(l,g,[0,1],1.4),{zoom:4});lamp(l,'link',-19.5,1,'#ffe01f',1.5);lamp(l,'pled',17,1,'#25e05a',1.5)}else{k.part('coax',put(l,bnc(),[0,1],0),{zoom:3.6});lamp(l,'pled',16.8,1,'#25e05a',1.5)}
  /* on the right end the Client socket is on the upper half of the drawing, which is the far side */
  k.part('client',put(r,rj(15.6,14,'up'),[13.7,1],0),{zoom:3.6});k.part('panel',put(r,rj(15.6,14,'up'),[-13.9,1],0),{zoom:3.6});ns(l);ns(r)};
 const rot=(g,a)=>{const q=new T.Group;g.rotation.z=a;q.add(g);return q};
 const rif2064=(r,Q0)=>{const Q=(x,y)=>[x-218.85,19.9-y],add=(id,g,x,y,z=4)=>k.part(id,put(r,g,Q(x,y),0),{zoom:z});const m=new T.Group;m.add(cbox(36*S,36*S,3*S,3*S,DARK,.5*S));k.put(m,rot(R.iec(24,18.4),-Math.PI/2),-8*S,0,1.2*S);const sw=new T.Group;sw.add(flat(k.box(10*S,30*S,.6*S,body('#3a3c3e'))));k.put(sw,cbox(7*S,26*S,3*S,1.5*S,BLACK,.6*S),0,0,1.4*S);k.put(sw,k.text('0',{h:3.4*S,color:'#e6e8e8',w:600}),0,9*S,3*S);k.put(sw,k.text('1',{h:3.4*S,color:'#e6e8e8',w:600}),0,-9*S,3*S);k.part('switch',sw,{zoom:3.4,press:1});add('mains',m,20.6,19.9);put(r,sw,Q(29.3,19.9),1.6);
  for(const [x,y] of [[166.5,10.9],[238.1,10.9],[166.5,30],[238.5,30]])add('keys',dsub(37,0,69),x,y,6);add('gpi',dsub(9,0,28),289,10.9);add('gpo',dsub(9,1,28),289,30);add('matrix',rj(16.9,13.6,'down'),315.2,29.5);add('aoutb',xlr(3,1,11),349.7,19.8);add('aouta',xlr(3,1,11),374.1,19.6);add('ainb',xlr(3,0,11.3),398.6,19.5);add('aina',xlr(3,0,11),424.6,19.6)};
 const rif1032=(r,Q)=>{const add=(id,g,x,y,z=4)=>k.part(id,put(r,g,Q(x,y),0),{zoom:z});add('mains',iec(Math.PI),18.9,20.3);add('id',idsw(),63.6,23.6);add('kin1',dsub(37,0,69),145,11.8,6);add('kin2',dsub(37,0,69),238.1,11.8,6);add('kout2',dsub(37,1,69),238.5,30.5,6);add('kout1',dsub(37,1,69),145,33.1,6);add('expin',rj(16.6,14,'left'),427.8,12.2);add('expout',rj(16.6,14,'left'),427.8,29.9)};
 const pmxRear=two=>(r,Q)=>{const add=(id,g,x,y,z=4)=>k.part(id,put(r,g,Q(x,y),0),{zoom:z}),set1=(o,n,dy)=>{[[296.5,31.8],[315.1,30.9],[332.9,31.8],[350.7,30.9]].forEach(([x,y],i)=>add('ch'+(n+i),bnc(),x-o,y+dy));const s=new T.Group;s.add(k.box(10.4*S,5.4*S,1.2*S,body('#b9bcbd')));k.put(s,flat(k.box(8.6*S,3.8*S,.2*S,HOLE)),0,0,.6*S);k.put(s,k.box(3.6*S,3.6*S,2.6*S,BLACK),2.3*S,0,1.3*S);add('sw'+n,s,375.5-o,34.5+dy,3);const f=R.sfpSlot?R.sfpSlot():(()=>{const g=new T.Group;g.add(k.frame(15*S,11.2*S,.8*S,.5*S,.4*S,steel));g.add(flat(k.box(14.2*S,10.4*S,.1*S,HOLE)));const m=rb(13.4,8.8,2.4,.4,steel,.2);k.put(g,m,0,.2*S,0);for(const x of [-3.2,3.2]){k.put(g,flat(k.box(4.8*S,5*S,.1*S,HOLE)),x*S,.4*S,2.6*S);k.put(g,cyl(.7,.5,body('#c9c2b4')),x*S,.4*S,2.6*S)}return g})();add('fib'+n,f,405.9-o,30.9+dy,3.4)};
  add('mains',rot(R.iec(27.7,20.5),-Math.PI/2),20.7,24.5);set1(0,1,0);if(two)set1(198.3,5,1.9)};

 const M={
  '1012':()=>rack(56,1,F10(['RCP','1012'],[[14.9,6],[33.4,6]]),rr([...full(1),...SC5])),
  '1028':()=>rack(56,2,F10(['RCP','1028E'],[[14.5,8],[33,8],[58.5,6],[77.3,6]],{two:1}),rr([...full(1,42.1),...[[8.4,17],[110.4,17],[263.8,17],[414.3,17],[8.4,48.6],[111.3,65.5],[262.8,64.7],[414.3,64.5],[9.4,80.4]].map(q=>[null,'scr',...q])])),
  '1016':()=>rack(56,1,F10(['ECP','1016E'],[[14.7,8],[33.4,8]],{x:1}),rr(ecp1)),
  '1016t':()=>rack(56,1,(f,P)=>{F10(['ECP','1016PT'],[[14.8,6],[33.6,6]],{x:1})(f,P);dial(f,P,374.9,9.2,436.4)},rr(ecp1)),
  'dcp1016':()=>desk(232,(f,P)=>{deskKeys1000(f,P);mic(f,P,24.9,50.6);speaker(f,P,206,58.4);fkeys(f,P,120.5,44.4);master(f,P,145.5,[39.5,44.3,49.1,53.8,58.4,63.2,67.5,72.3],135.3,68.6);names(f,P,['RCP1016E'],16.4,73.4,4)},deskRear({mains:1,coax:1,matrix:1,hsa:1,hsb:1,io:1}),1),
  'dcp1016s':()=>desk(232,(f,P)=>{deskKeys1000(f,P);names(f,P,['RCP1016E/S'],16.4,73.4,4)},deskRear({mains:1,link:1}),1),
  'dif':()=>rack(56,1,(f,P)=>{names(f,P,['DIF','1000'],4.4,18,3.4);mic(f,P,29.4,11.1);hset(f,P,28.7,32.2);speaker(f,P,426.4,22);lamp(f,'pled',...P(84.2,21.2),'#25e05a',2.6)},rr([...full(1),...SC5])),
  'dbm':()=>module({rows:[102.5,158]}),'dem':()=>module({rows:[46.3,102.5,158],id:1}),
  '2016':()=>rack(56,1,F16(0,['RCP','2016']),rr(lean)),'ecp2016':()=>rack(56,1,F16(0,['ECP','2016'],{x:1}),rr(ecp2)),
  'ecp2016t':()=>rack(56,1,(f,P)=>{F16(0,['ECP','2016'],{x:1,dx:2.6})(f,P);dial(f,P,370.7,7.5,432.2)},rr(ecp2)),
  '2116':()=>rack(56,1,F16(0,['RCP','2116']),rr([...full(0),...SC5])),'3016':()=>rack(56,1,F16(1,['RCP','3016']),rr(lean)),'ecp3016':()=>rack(56,1,F16(1,['ECP','3016'],{x:1}),rr(ecp2)),
  'dcp2016':()=>desk(220.2,deskTop({n:['DCP-','2016P']}),deskRear({mains:1,coax:1,matrix:1,hsa:1})),'dcp2016s':()=>desk(220.2,deskTop({x:1,n:['DCP-','2016PS']}),deskRear({link:1})),
  'dcp2116':()=>desk(220.2,deskTop({n:['DCP-','2116P']}),deskRear({mains:1,coax:1,matrix:1,hsa:1,hsb:1,io:1})),
  'dcp3016':()=>desk(220.2,deskTop({st:1,n:['DCP-','3016P']}),deskRear({mains:1,coax:1,matrix:1,hsa:1})),'dcp3016s':()=>desk(220.2,deskTop({st:1,x:1,n:['DCP-','3016PS']}),deskRear({link:1})),
  'rif2064':()=>rack(170,1,plain(['RIF','2064'],[['pled',84.2,21.2,'#ffe01f','',2.6]]),rif2064),'rif1032':()=>rack(170,1,plain(['RIF','1032'],[['pled',84.2,21.2,'#25e05a','',2.6]]),rif1032),
  'cia':()=>adapter(0),'fbi':()=>adapter(1),
  'pmx2004':()=>rack(170,1,plain(['PMX','2004'],[['l-main',138.5,21.1,'#ffe01f','Mainframe'],['l-panel',146.2,21.1,'#ffe01f','Panel'],['l-sig',153.8,21.1,'#3a5bff','Sig Det'],['l-err',161.1,21.1,'#ff2f26','ERR']]),pmxRear(0),{sheet:body('#7c7f81')}),
  'pmx2008':()=>rack(170,1,()=>{},pmxRear(1),{sheet:body('#7c7f81')})};
 M[dev]()};
