/* Ross Furio 3D models. Millimetres. x runs along the track (main FRU at -x), y is up, z is across the track (drive wheels at +z).
   Dolly: Figures 2 to 5, 8 and 16 of the technical manual 5100DR-043-04, the underside in Figures 13, 22 and 25 of the StableTrac guide 5100DR-096-02 (scaled on the wheelbase of 500 mm and the track of 360 mm).
   Rail: the dimensioned section in the site requirements 5100DR-023-09, page 12. Lifts, heads and SkyDolly: the dimensioned end views in 5100DR-066-07, pages 11 to 35. X350: technical manual 5100DR-082. Colours: Ross's Furio SE brochure. */
window.FURIO_DOOR={set(f){for(const g of FURIO_DOOR.l||[])g(f)}};
window.FURIO_BUILD=(k,id)=>{
const T=k.T,PI=Math.PI,S={se:.0078,s2:.0082,dl:.014,fc:.0125,sky:.0066,vr:.026,x3:.048}[id],R=new T.Group;R.scale.setScalar(S);k.scene.add(R);FURIO_DOOR.l=[];
const M={blk:k.mat('#1c1d1f',{roughness:.55,metalness:.25}),dk:k.mat('#0d0e0f',{roughness:.8}),gry:k.mat('#2b2d30',{roughness:.5,metalness:.35}),or:k.mat('#f07a12',{roughness:.45}),met:k.mat('#c3c8c9',{metalness:.85,roughness:.28}),al:k.mat('#9ba0a2',{metalness:.8,roughness:.35}),rail:k.mat('#151617',{roughness:.35,metalness:.4}),red:k.mat('#d3121b',{roughness:.35}),yel:k.mat('#f5c518',{roughness:.5}),cf:k.mat('#232527',{roughness:.35,metalness:.3}),lit:k.mat('#ffd84a',{roughness:.4,emissive:'#6b5000'}),grn:k.mat('#25b34b',{emissive:'#0a4a1c'}),amb:k.mat('#4a1012'),gold:k.mat('#d9b45a',{metalness:.8,roughness:.3})};
const G=(p,x=0,y=0,z=0)=>k.group(p,x,y,z),put=k.put,ink='#dfe3e2';
const txt=(s,h,o={})=>k.text(s,{h,color:ink,...o});
const rp=(q,r)=>{const o=[],n=q.length;q.forEach((p,i)=>{const a=q[(i+n-1)%n],b=q[(i+1)%n],rr=p[2]??r,da=Math.hypot(a[0]-p[0],a[1]-p[1]),db=Math.hypot(b[0]-p[0],b[1]-p[1]),t=Math.min(rr,da/2.05,db/2.05);if(t<.05){o.push([p[0],p[1]]);return}const A=[p[0]+(a[0]-p[0])/da*t,p[1]+(a[1]-p[1])/da*t],B=[p[0]+(b[0]-p[0])/db*t,p[1]+(b[1]-p[1])/db*t];for(let j=0;j<=5;j++){const u=j/5,v=1-u;o.push([v*v*A[0]+2*u*v*p[0]+u*u*B[0],v*v*A[1]+2*u*v*p[1]+u*u*B[1]])}});return o};
/* plate from an outline in x,y; thickness goes to +z. holes are outlines too */
const pl=(q,d,m,r=0,b=1,holes=[])=>{const s=k.shape(r?rp(q,r):q);for(const h of holes)s.holes.push(new T.Path(h.map(p=>new T.Vector2(p[0],p[1]))));return k.ext(s,d,m,b)};
const flat=(q,d,m,r,b,h)=>{const g=new T.Group,o=pl(q.map(([x,z,c])=>[x,-z,c]),d,m,r,b,(h||[]).map(l=>l.map(([x,z])=>[x,-z])));o.rotation.x=-PI/2;g.add(o);return g};/* outline in x,z; thickness goes up */
const rr=(x0,y0,x1,y1,r)=>rp([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],r),slot=(x,y,w,h)=>rr(x-w/2,y-h/2,x+w/2,y+h/2,Math.min(w,h)/2);
const cx=(r,l,m,o)=>{const g=new T.Group,c=k.cyl(r,l,m,o);c.rotation.y=PI/2;g.add(c);return g},cy=(r,h,m,o)=>{const g=new T.Group,c=k.cyl(r,h,m,o);c.rotation.x=-PI/2;g.add(c);return g},cz=(r,l,m,o)=>k.cyl(r,l,m,o);
const lathe=(pr,m,seg=64)=>{const g=new T.LatheGeometry(pr.map(p=>new T.Vector2(p[0],p[1])),seg),o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};/* round y */
const scr=(r=4,m=M.met)=>{const g=new T.Group;g.add(k.cyl(r,1.6,m));g.add(put(new T.Group,k.cyl(r*.5,1.7,'#0c0d0e',{seg:6}),0,0,0).parent);return g};
const tube=(p,r,m)=>k.cable(p,r,m);
/* the FURiO word mark, drawn with strokes as in the manual */
const logo=(h,c='#aeb3b5')=>{const W=600,H=130,e=document.createElement('canvas');e.width=W;e.height=H;const g=e.getContext('2d');g.setTransform(1,0,-.22,1,30,0);g.lineWidth=20;g.lineJoin='round';g.lineCap='butt';g.strokeStyle=c;const P=(a,cl)=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));cl&&g.closePath();g.stroke()};
 P([[14,118],[14,40],[34,20],[112,20]]);P([[14,70],[98,70]]);P([[138,12],[138,90],[156,110],[222,110],[240,92],[240,12]]);P([[270,118],[270,20],[352,20],[370,36],[370,56],[352,72],[300,72],[362,118]]);P([[404,46],[404,118]]);g.fillStyle='#f39a1f';g.fillRect(394,10,20,22);P([[462,20],[538,20],[560,42],[560,88],[538,110],[462,110],[440,88],[440,42]],1);
 const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(h*W/H,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.userData.ink=1;return m};
const ross=(h,c='#aeb3b5')=>{const g=new T.Group;g.add(k.text('ROSS',{h,color:c,w:700}));const l=new T.Mesh(new T.PlaneGeometry(h*2.2,h*.08),new T.MeshBasicMaterial({color:c,toneMapped:false}));l.userData.ink=1;put(g,l,-h*.05,-h*.68,0);return g};
/* round multi-pin connector, front to +z */
const round=(r,n)=>{const g=new T.Group;g.add(k.cyl(r*1.2,2,M.met,{seg:6}));g.add(k.ring(r,r*.78,6,M.al));g.add(k.cyl(r*.78,2.5,M.dk));const i=n<9?0:Math.ceil(n*.28);for(let j=0;j<n;j++){const a=j<i?[r*.22,j/i]:[r*.54,(j-i)/(n-i)];put(g,k.cyl(r*.07,4,M.gold),Math.cos(a[1]*2*PI)*a[0],Math.sin(a[1]*2*PI)*a[0],0)}return g};
/* mains sockets: C14 (pins) and C13 (holes); 27 x 20 opening */
const iec=(male)=>{const g=new T.Group;g.add(pl([[-24,0],[-17,-12],[17,-12],[24,0],[17,12],[-17,12]],2,M.dk,2,.4));g.add(put(G(g),k.frame(29,21.5,3,1.6,3,M.gry),0,0,2).parent);put(g,k.box(26,18,.6,'#030303'),0,0,2.1);for(const [x,y] of [[-7,-2],[0,3],[7,-2]])put(g,k.box(2.2,5,male?5:1,male?M.met:'#3a3d40'),x,y,3);return g};
const c13=()=>{const g=new T.Group;g.add(k.rbox(28,21,3,4,M.dk,.5));g.add(put(G(g),k.frame(25,17,2,1.2,3,M.gry),0,0,2.6).parent);for(const [x,y] of [[-7,-1.5],[0,3],[7,-1.5]])put(g,k.box(2.4,5,.8,'#000000'),x,y,3.4);return g};
/* cord with C13 plug; root points down */
const plug=(p)=>{const g=G(p);put(g,k.box(24,17,24,M.dk),0,0,14);put(g,k.cyl(10,14,M.dk,{top:6}),0,0,26);for(let i=0;i<4;i++)put(g,k.cyl(6.4,2,M.gry),0,0,40+i*4);return g};

/* ============================ wheels ============================ */
const wheelG=new T.LatheGeometry([[17,-26],[53.5,-26],[53.5,-22],[50,-19],[46.2,-14],[44.2,-8],[43.5,0],[44.2,8],[46.2,14],[50,19],[53.5,22],[53.5,26],[17,26]].map(p=>new T.Vector2(...p)),56);wheelG.rotateX(PI/2);
const wheel=()=>{const g=new T.Group,w=k.mesh(wheelG,M.or);w.material=w.material.clone();w.material.side=T.DoubleSide;g.add(w);for(const s of [1,-1]){const h=G(g);if(s<0)h.rotation.y=PI;put(h,k.ring(47,31,1.6,M.gry),0,0,25.4);put(h,k.cyl(31,1,M.dk),0,0,24);put(h,k.ring(24,13,5,M.gry),0,0,24.5);put(h,k.cyl(13,8,M.al),0,0,24.5)}return g};
/* one wheel set: post centre at 0,0; y=0 is the axle height; `up` = distance to the underside of the plate */
const cover=[[-90,-36,4],[90,-36,4],[95,14,10],[40,45,10],[-40,45,10],[-95,14,10]],cover2=[[-90,-20,18],[90,-20,18],[96,8,16],[30,42,14],[-30,42,14],[-96,8,16]];
const wset=(p,x,y,z,kind,up)=>{const g=G(p,x,y,z);for(const s of [-75,75])put(g,wheel(),s,0,0);put(g,cy(19,up-30,M.gry),0,30,0);put(g,k.rbox(46,40,46,5,M.gry,2),0,34,-23);
 for(const s of [1,-1]){const h=G(g);if(s<0)h.rotation.y=PI;put(h,k.cyl(11,8,M.al),-75,0,24);put(h,k.cyl(11,8,M.al),75,0,24);
  if(kind=='drive'){put(h,k.rbox(284,38,8,2,M.blk,1),0,0,31);put(h,pl(cover2,22,M.blk,0,3),0,0,39);for(const q of [-75,75])put(h,scr(6),q,-2,61);for(const q of [-134,134])for(const v of [-11,11])put(h,scr(5),q,v,39)}
  else{put(h,pl(cover,27,M.blk,0,3),0,0,31);for(const q of [-75,75])put(h,scr(7),q,0,58);put(h,scr(7),0,30,58);put(h,scr(7),0,-26,58);put(h,logo(15,'#6d7275'),0,5,58.6)}}
 if(kind=='drive')for(const q of [-138,138])put(g,k.box(8,36,62,M.blk),q,0,0);return g};
const arms=(g,pid)=>{const o=G(g);for(const s of [1,-1])for(const q of [-75,75]){const a=G(o,q,-36,s*44.5);if(s<0)a.rotation.y=PI;/* profile in z,y: notch toward the rail */
  const pr=pl([[-13,0],[13,0],[13,-22],[4,-30],[-9,-48],[-20,-48],[-22,-40],[-17,-33],[-13,-22]].map(([u,v])=>[-u,v]),26,M.blk,2,1);pr.rotation.y=-PI/2;put(a,pr,13,0,0);put(a,k.box(20,14,20,M.blk),0,7,0)}k.part('d-arms',o,{n:[0,-.1,1],zoom:3.4*S/.0082});
 const pn=G(g);for(const s of [1,-1])for(const q of [-75,75]){const a=G(pn,q,-25,s*59);if(s<0)a.rotation.y=PI;put(a,cx(2.6,24,M.met),-12,0,2);const r=new T.Mesh(new T.TorusGeometry(10,1.1,8,28),M.met);r.castShadow=true;put(a,r,8,-4,4)}k.part('d-pins',pn,{zoom:3*S/.0082})};
/* ============================ main FRU: x from 0 (front) inward, y up from its bottom, z across ============================ */
const side=[[63,0,8],[26,45,20],[6,82,20],[0,118,20],[6,152,20],[24,185,8],[120,204,30],[190,212,10],[206,190,8],[214,150,6],[214,0,4]];
const front=[[60,3],[25,46],[7,83],[3,118],[8,151],[25,180]];
const fru=(p,x,y,z,o={})=>{const g=G(p,x,y,z),W=217,body=G(g);
 for(const s of [1,-1])put(body,pl(side,12,M.blk,0,2,[rp([[66,168],[176,184],[190,166],[196,152],[80,152]],7)]),0,0,s>0?W/2-12:-W/2);
 const q=[[60,3],[25,46],[7,83],[3,118],[8,151],[25,180],[62,190],[87,194],[87,170],[214,170],[214,3]];
 const core=pl(q,W-24,M.blk,0,.6);put(body,core,0,0,-W/2+12);
 /* recessed cover on the front */
 {const a=Math.atan2(98,30),c=pl([[57,8],[24,50],[5.5,84],[1.6,118],[4,138],[2.4,138],[0,118],[3.6,83],[22,48],[55,6]],W-44,M.gry,0,.4);put(body,c,-.4,0,-W/2+22)}
 for(const s of [1,-1]){const h=G(body,0,0,s*W/2);if(s<0)h.rotation.y=PI;for(const [u,v] of [[34,172],[72,16],[204,128],[204,60]])put(h,scr(5.4),s*u,v,0);put(h,k.cyl(5,9,M.al),s*42,128,0)}
 for(const [v,u] of [[24,42],[124,3]])for(const s of [1,-1])0;
 k.part(o.main||'d-main',body,{n:[-1,.3,.35],at:[4,60,30],zoom:7*S/.0082});
 {const r=G(g,0,0,W/2+.6);put(r,ross(17),o.nologo?0:72,150-8,0)}
 /* light bar */
 const lb=G(g,12.5,163,0);lb.rotation.y=-PI/2;const l2=G(lb);l2.rotation.x=-.52;put(l2,k.rbox(166,12,4,6,M.lit,1.4),0,0,0);if(!o.nolight)k.part(o.light||'d-light',lb,{n:[-1,.3,0],zoom:4.4*S/.0082});
 /* E-stop on its yellow collar, on the sloping strip */
 const st=G(g,43.5,185,0);st.rotation.set(-PI/2,0,0);const s2=G(st);s2.rotation.y=-Math.atan2(10,37);
 if(!o.noestop){const e=G(s2,0,0,0);put(e,k.cyl(14,9,M.yel),0,0,0);put(e,k.cyl(13,3,M.gry),0,0,9);const c=lathe([[0,30],[13,30],[15.6,28],[16.2,24],[14.5,12],[0,12]],M.red,48);c.rotation.x=PI/2;e.add(c);for(let i=0;i<4;i++){const a=i*PI/2+.3,r=new T.Mesh(new T.RingGeometry(9.6,11,12,1,a,1),new T.MeshBasicMaterial({color:'#f2f2f2',toneMapped:false}));r.userData.ink=1;put(e,r,0,0,30.2)}k.part('d-estop',e,{n:[-.35,1,.2],zoom:3.2*S/.0082,press:3});
  /* chevrons: the points face away from the button */
  const ch=G(s2);for(const s of [1,-1])[21,32,44,56,68,80].forEach((v,i)=>{const h=[10,9.5,9,8,7,6][i],m=new T.Mesh(new T.ShapeGeometry(k.shape([[-13,s*v],[0,s*(v-7)],[13,s*v],[13,s*(v+h)],[0,s*(v+h-7)],[-13,s*(v+h)]])),new T.MeshBasicMaterial({color:'#f5c518',toneMapped:false,side:T.DoubleSide}));m.userData.ink=1;put(ch,m,-1,0,.9)})}
 return g};
const mainPanel=g=>{/* everything on the connection panel; positions from Figure 3 (u from the front, z across) and Figure 5 */
 const U=(u,z,y)=>{const a=G(g,u,y,z);a.rotation.set(-PI/2,0,0);return a};/* a: x = u, y = -z, z = up */
 const sl=Math.atan2(4,25),led=[['d-led-t','TRACK',-88,-69],['d-led-l','LIFT',-47,-28],['d-led-24','24V',6,-13],['d-led-48','48V',47,28],['d-led-96','96V',88,69]];
 for(const [i,t,z,zl] of led){const a=U(74.5,0,192.6),b=G(a);b.rotation.y=-sl;const f=k.frame(10.6,36,.5,.7,5.2,k.mat('#c9cdce'));put(b,f,0,-(z+zl)/2,0);const q=G(b,0,-z,0);q.rotation.z=-PI/2;put(q,txt(t,5),0,0,.8);put(b,k.cyl(1.9,1.6,M.grn),0,-zl,0);k.part(i,b,{n:[0,0,1],at:[0,-(z+zl)/2,1],zoom:2.2*S/.0082,az:0,el:.3})}
 /* connectors on the step that looks to the lift */
 const st=G(g,87,182,0);st.rotation.y=PI/2;/* local x = -z, z = +x */
 for(const [i,z,c] of [['d-can-a',-82,'d'],['d-can-b',-53],['d-can-c',-24],['d-es-conn',78]])k.part(i,put(st,round(7.6,12),-z,-1,.5),{n:[.6,1,0],zoom:2.4*S/.0082,az:0,el:-.15});
 const L=(i,l)=>{const h=G(st);for(const [z,v] of l)put(h,k.cyl(1.9,1.4,M.amb),-z,v,.5);k.part(i,h,{n:[.6,1,0],zoom:2.4*S/.0082,az:0,el:-.15})};
 L('d-canled',[[-70,-1],[-70,-7],[-40,-1],[-40,-7],[-11.7,-1],[-11.7,-7]]);L('d-headled',[[42.5,-1],[42.5,-7]]);L('d-esled',[[87,-7],[65,-1],[65,-7]]);
 /* print on the deck */
 const dk=U(0,0,170.8);for(const [t,z] of [['CAN A',-76],['CAN B',-45],['CAN C',-15],['E-STOP',71]])put(dk,k.text(t,{h:8.4,color:ink,w:700}),122,-z,.2);
 for(const [z] of [[-75],[-44],[-13],[70]]){put(dk,k.frame(20,11,.3,.6,5,k.mat('#c9cdce')),154,-z,0)}
 /* power switch, fuse, power in, power for the head */
 {const a=U(99.5,17.5,170.5);a.add(k.rbox(17,25,2,2,M.dk,.4));const r=G(a);put(r,k.box(9,16,5,M.gry),0,0,3);put(r,txt('I',4),0,-4.5,5.7);put(r,txt('O',4),0,4.5,5.7);k.part('d-switch',a,{n:[0,0,1],zoom:2.2*S/.0082,az:0,el:.2})}
 {const a=U(98,45,170.5);a.add(k.cyl(8,5,M.dk));put(a,k.box(9,2,1,M.gry),0,0,5);const t=G(a,12,0,.4);t.rotation.z=PI/2;put(t,txt('T 12.5A H 250V',3.4),0,0,0);k.part('d-fuse',a,{n:[0,0,1],zoom:2.1*S/.0082,az:0,el:.2})}
 {const a=U(136,17,170.5);a.add(iec(1));k.part('d-in',a,{n:[0,0,1],zoom:2.4*S/.0082,az:0,el:.3})}
 {const a=U(136.5,45,170.5);a.add(k.rbox(26,27,2,3,M.dk,.5));put(a,k.ring(11,9.2,4,M.gry),0,0,2);put(a,k.cyl(9.2,3,'#101112'),0,0,1.4);for(let i=0;i<4;i++){const q=(i*90+20)*PI/180;put(a,k.cyl(1.1,.6,'#000000'),Math.cos(q)*5,Math.sin(q)*5,4.3)}put(a,k.box(6,8,2,M.gry),-13,0,1.5);for(const [x,y] of [[10,11],[-10,-11]])put(a,scr(2),x,y,2);const t=G(a,19,0,.4);t.rotation.z=PI/2;put(t,txt('24/48V',4),0,0,0);k.part('d-hpwr',a,{n:[0,0,1],zoom:2.4*S/.0082,az:0,el:.3})}
 /* blind-mate connector for the lift */
 {const a=U(200,0,170.5);a.add(pl([[-24,-44],[-12,-56],[16,-56],[24,-44],[24,44],[16,56],[-12,56],[-24,44]],5,M.gry,2,.8));for(const s of [1,-1]){put(a,k.rbox(26,14,2,7,M.dk,.4),0,s*46,5);for(const x of [-18,18])put(a,scr(2.6),x,s*45,5)}put(a,k.rbox(21,64,8,10,M.dk,1),0,0,5);for(let i=0;i<11;i++)for(const x of i<3||i>7?[-4.6,0,4.6]:[-5,-1.7,1.7,5])put(a,k.cyl(i<3||i>7?1.6:1,1,M.gold),x,(i-5)*4.6,13);k.part('d-blind',a,{n:[0,0,1],zoom:2.8*S/.0082,az:0,el:.3})}
 /* manual lift control switch: on the side of the drive wheels, low at the front */
 {const a=G(g,92,42,109);put(a,k.frame(13,24,.6,.9,6.4,k.mat('#c9cdce')),-8,0,0);put(a,pl([[-2,-8],[2,-8],[2,-1],[1.2,-1],[1.2,4],[.6,4],[.6,8],[-.6,8],[-.6,4],[-1.2,4],[-1.2,-1],[-2,-1]],.5,k.mat('#c9cdce'),0,.1),-8,0,0);put(a,k.rbox(15,26,3,2,M.dk,.5),9,0,0);const r=G(a,9,0,3);put(r,k.box(11,21,3,M.gry),0,0,1);for(const s of [1,-1])put(r,pl([[-3,s*4],[3,s*4],[0,s*9]],.4,k.mat('#c9cdce'),0,.1),0,0,2.6);put(r,k.ring(2.4,1.7,.4,'#c9cdce'),0,0,2.6);k.part('d-liftsw',a,{n:[-.25,0,1],zoom:2.4*S/.0082})}};
/* ============================ SE dolly ============================ */
const dolly=(p,o={})=>{const g=G(p),Y=238,AX=113.5,FB=88;
 const hx=[[-272,186,18],[-262,204,14],[-160,211,60],[160,211,60],[262,204,14],[272,186,18],[266,158,14],[222,154,10],[214,134,10],[240,122,8],[240,64,8],[226,54,8],[226,-54,8],[240,-64,8],[240,-122,8],[214,-134,10],[222,-154,10],[266,-158,14],[272,-186,18],[262,-204,14],[160,-211,60],[-160,-211,60],[-262,-204,14],[-272,-186,18],[-266,-158,14],[-222,-154,10],[-214,-134,10],[-240,-122,8],[-240,-112,4],[-214,-110,4],[-214,110,4],[-240,112,4],[-240,122,8],[-214,134,10],[-222,154,10],[-266,158,14]];
 {const pt=flat(hx,22,M.blk,0,2.5);put(g,pt,0,Y-22,0);const poc=flat([[-150,-92,40],[150,-92,40],[170,0,60],[150,92,40],[-150,92,40],[-168,0,60]],1.4,M.gry,1,.4);put(pt,poc,0,22,0);const rim=flat([[-156,-98,40],[156,-98,40],[177,0,60],[156,98,40],[-156,98,40],[-174,0,60]],.6,M.dk,1,.2);put(pt,rim,0,22,0);
  for(const x of [-170,-75,0,75,170])for(const z of [-196,196]){const s=scr(3.6);s.rotation.x=-PI/2;put(pt,s,x,22,z)}for(const x of [-190,190])for(const z of [-150,-60,60,150]){const s=scr(4,M.gry);s.rotation.x=-PI/2;put(pt,s,x,22,z)}k.part('d-plate',pt,{n:[0,1,.6],at:[60,24,150],zoom:10*S/.0082})}
 {const ms=G(g);for(const x of [-222,-188])for(const z of [-96,96]){const s=scr(5);s.rotation.x=-PI/2;put(ms,s,x,Y,z)}k.part('d-mscrew',ms,{n:[0,1,.3],zoom:5*S/.0082})}
 const f=fru(g,-445,FB,0);mainPanel(f);
 /* power FRU: a mirrored front, no connection panel but the power bar */
 {const m=G(g,445,FB,0);m.rotation.y=PI;const f2=fru(m,0,0,0,{main:'d-power',light:'d-light',nologo:0});const b=G(f2,88,182,0),pb=G(b);/* bar leans to the plate */
  pb.rotation.y=PI/2;const q=G(pb);q.rotation.x=-.5;put(q,k.rbox(190,30,4,3,M.gry,.8),0,2,-1);[-74,-37,0,37,74].forEach((x,i)=>put(q,i?c13():iec(1),x,2,3));k.part('d-bar',b,{n:[1,1,0],zoom:3.6*S/.0082})}
 /* cord from the power bar to the main FRU */
 {const c=G(g),a=G(c,-445+136,FB+175,17);a.rotation.x=-PI/2;plug(a);const w=tube([[-309,FB+226,17],[-300,FB+250,40],[-262,FB+236,96],[-236,Y-60,140],[-150,Y-50,128],[150,Y-50,128],[244,Y-40,104],[262,Y+30,80],[300,FB+206,50],[330,FB+192,37]],4.2,M.dk);c.add(w);const e=G(c,348,FB+186,37);e.rotation.set(0,-PI/2,0);plug(e);if(!o.sky)k.part('d-cord',c,{n:[0,1,.3],at:[-300,FB+250,40],zoom:4*S/.0082})}
 /* wheel sets */
 const up=Y-22-AX;const sl=(x,z)=>{const w=wset(g,x,AX,z,'pass',up-(z>0?22:0));k.part('d-slide',w,{n:[0,0,z>0?1:-1],zoom:5*S/.0082});arms(w)};
 k.part('d-drive',wset(g,250,AX,180,'drive',up-22),{zoom:5*S/.0082});k.part('d-pass',wset(g,-250,AX,-180,'pass',up),{n:[0,0,-1],zoom:5*S/.0082});sl(-250,180);sl(250,-180);
 {const n=G(g);for(const x of [-250,250])for(const z of [-180,180]){const a=G(n,x,Y,z);a.add(lathe([[0,0],[24,0],[24,5],[17,14],[17,18],[0,18]],M.gry,40));for(let i=0;i<5;i++){const q=i*PI*.4,s=scr(2.4);s.rotation.x=-PI/2;put(a,s,Math.cos(q)*20.5,7,Math.sin(q)*20.5)}const h=cy(14,12,M.met,{seg:6,top:12});put(a,h,0,18,0)}k.part('d-nut',n,{n:[0,1,.5],zoom:4*S/.0082})}
 /* StableTrac arm under the plate, drive side */
 {const a=flat([[-272,-22,20],[-240,-24,16],[-170,-24,30],[-110,-12,30],[110,-12,30],[170,-24,30],[240,-24,16],[272,-22,20],[272,22,20],[170,24,30],[110,20,30],[-110,20,30],[-170,24,30],[-272,22,20]],24,M.gry,0,2);put(g,a,0,Y-47,180);for(const x of [-24,0,24])put(a,scr(3.4),x,12,20.4);k.part('d-stable',a,{at:[-120,12,20],zoom:5*S/.0082})}
 /* track motor behind the drive wheels */
 {const a=G(g,250,AX+6,0);put(a,k.rbox(78,78,60,4,M.gry,2),0,0,70);put(a,k.cyl(39,190,M.blk),0,0,-120);k.part('d-motor',a,{n:[0,-1,0],zoom:6*S/.0082})}
 /* BPS unit and its bracket */
 {const s=G(g,30,0,0);put(s,pl([[-108,214],[108,214],[72,92],[-72,92]],5,M.blk,3,1),0,0,214);put(s,k.box(150,4,44,M.blk),0,90,197);for(const y of [184,142])put(s,scr(9),0,y,219);k.part('d-skirt',s,{zoom:5*S/.0082});
  const b=G(g,-62,132,186);b.add(k.rbox(48,66,34,5,k.mat('#c9cfd0'),2));put(b,k.box(44,30,1,k.mat('#d3121b')),0,2,34.4);put(b,k.box(40,15,1,k.mat('#efe6b6')),0,23,34.4);put(b,k.box(49,14,30,M.gry),0,-32,2);k.part('d-bps',b,{n:[-.8,-.1,1],zoom:3.6*S/.0082})}
 return g};
/* ============================ track ============================ */
const railQ=()=>{const s=new T.Shape,p=[];/* section from the site requirements: 35 wide tube, 70 high */for(let i=0;i<=30;i++){const a=(-48+276*i/30)*PI/180;p.push([Math.cos(a)*17.5,52.5+Math.sin(a)*17.5])}p.push([-12,34],[-15,28],[-17.5,20],[-17.5,5],[-16,3],[-17.5,1],[-17.5,0],[17.5,0],[17.5,1],[16,3],[17.5,5],[17.5,20],[15,28],[12,34]);return p};
const rail=(p,L,z,m=M.rail)=>{const s=k.shape(railQ()),c=(x,y,r)=>{const h=new T.Path;h.absarc(x,y,r,0,PI*2);s.holes.push(h)};c(0,52.5,13.3);s.holes.push(new T.Path(rr(-10,5,10,28,3).map(q=>new T.Vector2(...q))));const o=k.ext(s,L,m,.2),g=G(p,-L/2,0,z);o.rotation.y=PI/2;g.add(o);return g};
const track=(p,L,o={})=>{const t=G(p);for(const z of [-180,180])rail(t,L,z);k.part('t-rail',t,{at:[-L/2+150,70,180],n:[0,1,1],zoom:7*S/.0082});
 const v=G(p);for(const x of [-L/2+65,0,L/2-65]){const a=G(v,x,7,0);put(a,k.box(44,14,326,M.rail),0,7,0);for(const z of [-140,-105,0,105,140]){const s=scr(z?4:6);s.rotation.x=-PI/2;put(a,s,0,14,z)}}k.part('t-trav',v,{n:[0,1,.4],at:[L/2-65,20,0],zoom:6*S/.0082});
 {const b=k.box(L-6,14,.6,k.mat('#f0f0ee')),g=G(p,0,42,180-18);g.add(b);g.children[0].position.z=0;const c=document.createElement('canvas');c.width=2048;c.height=16;const x=c.getContext('2d');x.fillStyle='#f4f4f2';x.fillRect(0,0,2048,16);x.fillStyle='#111';let s=7;for(let i=0;i<2048;){s=(s*16807)%2147483647;const w=2+s%5;x.fillRect(i,0,w,16);i+=w+2+(s>>5)%5}const tx=new T.CanvasTexture(c);const m=new T.Mesh(new T.PlaneGeometry(L-6,13),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));put(g,m,0,0,-.6);k.part('t-tape',g,{n:[0,.5,-1],at:[-L/2+200,0,0],zoom:4*S/.0082})}
 const bm=G(p);for(const s of [1,-1]){const a=G(bm,s*(L/2-10),0,0);if(s>0)a.rotation.y=PI;put(a,k.box(34,40,326,M.rail),0,22,0);for(const z of [-95,95]){put(a,cx(16,30,M.gry),10,48,z);for(let i=0;i<7;i++){const r=new T.Mesh(new T.TorusGeometry(11,2,8,24),M.met);r.rotation.y=PI/2;r.castShadow=true;put(a,r,44+i*8,48,z)}put(a,cx(6,70,M.al),38,48,z);put(a,cx(15,14,M.dk),104,48,z)}}k.part('t-bump',bm,{n:[0,1,.5],at:[-L/2+40,60,0],zoom:6*S/.0082});
 {const a=G(p,-L/2+190,14,0);const q=flat([[-24,-158,3],[24,-158,3],[24,158,3],[-24,158,3]],12,M.gry,0,1);a.add(q);for(const z of [-162,162])put(a,cx(5,48,M.met),-24,6,z);const rf=k.box(36,2,44,k.mat('#d9dee0',{metalness:.5,roughness:.2}));put(a,rf,0,13,-50);for(let i=-3;i<4;i++)put(a,k.box(36,.4,.8,'#7c8486'),0,14.2,-50+i*6);const lk=flat(rr(-12,-34,12,34,12),1.4,M.dk,0,.3);put(a,lk,0,12,80);put(a,cy(8,3,M.gry),0,12.6,68);const t=G(a,0,13,20);t.rotation.set(-PI/2,0,PI/2);t.add(logo(12,'#6d7275'));k.part('t-refl',a,{n:[0,1,.2],zoom:4*S/.0082})}};
/* ============================ lifts: y=0 is the top of the plate; returns the flange group that rises ============================ */
const flange=(p,y)=>{const g=G(p,0,y,0);put(g,cy(34,24,M.gry),0,-24,0);g.add(lathe([[30,0],[65,0],[65,9],[60,11],[60,14],[65,16],[65,25],[30,25],[30,0]],M.gry,56));for(let i=0;i<6;i++){const a=i*PI/3,s=scr(4);s.rotation.x=-PI/2;put(g,s,Math.cos(a)*50,25,Math.sin(a)*50)}return g};
const seLift=(p,y0)=>{const g=G(p,0,y0,0),H=730,c=G(g);
 {const b=G(g);b.add(flat([[-150,-190,20],[150,-190,20],[160,0,60],[150,190,20],[-150,190,20],[-160,0,60]],14,M.blk,0,2));put(b,lathe([[132,14],[158,14],[154,24],[140,30],[132,42]],M.blk),0,0,0);
  for(const s of [1,-1]){const f=pl([[-175,-2,6],[175,-2,6],[172,34,14],[120,62,24],[-120,62,24],[-172,34,14]],14,M.blk,0,3,[rp([[-88,42],[88,42],[80,52],[-80,52]],4)]);put(b,f,0,0,s>0?186:-200);const e=G(b,0,0,s*200.8);if(s<0)e.rotation.y=PI;put(e,logo(13,'#6d7275'),0,18,0);for(const x of [-140,140])put(e,scr(6),x,22,0)}
  const bl=G(b);for(const x of [-110,110])for(const z of [-150,150]){const q=scr(8);q.rotation.x=-PI/2;put(bl,q,x,14,z)}k.part('l-bolt',bl,{n:[0,1,.4],zoom:5*S/.0078});k.part('l-base',b,{at:[60,50,200],zoom:7*S/.0078})}
 /* outer column: round front and back, flat screw strips */
 const oc=(r,h,m)=>{const q=[];for(let i=0;i<72;i++){const a=i/72*2*PI;let x=Math.cos(a)*r,z=Math.sin(a)*r;const d=(x*.82+z*.57)/r,l=.965;if(Math.abs(d)>l){const e=(Math.abs(d)-l)*r*Math.sign(d);x-=.82*e;z-=.57*e}q.push([x,z])}return flat(q,h,m,0,2)};
 const o1=oc(132,624,M.cf);put(c,o1,0,26,0);for(const s of [1,-1]){const v=G(c,s*.82*127.6,0,s*.57*127.6);v.rotation.y=Math.atan2(s*.82,s*.57);put(v,k.box(30,600,2,M.blk),0,338,0);for(const x of [-26,26])put(v,k.box(14,600,2,M.al),x,338,-2);for(let i=0;i<9;i++)put(v,scr(4),0,66+i*68,1)}
 {const l=G(c,-.42*131,330,.91*131);l.rotation.y=Math.atan2(-.42,.91);l.rotation.z=0;const a=G(l,0,0,2);a.rotation.z=PI/2;put(a,logo(62,'#b9bdbf'),0,0,0);const l2=G(c,.42*131,330,-.91*131);l2.rotation.y=Math.atan2(.42,-.91);const b=G(l2,0,0,2);b.rotation.z=PI/2;put(b,logo(62,'#b9bdbf'),0,0,0)}
 put(c,lathe([[60,650],[126,650],[132,644],[132,636]],M.gry),0,0,0);k.part('l-col',c,{at:[60,380,118],zoom:12*S/.0078});
 {const h=G(g);for(const s of [1,-1]){const a=G(h,s*62,0,s*118);if(s<0)a.rotation.y=PI;for(const x of [-52,52]){const f=pl([[0,560,8],[14,640,10],[64,640,12],[66,610,14],[10,470,10],[0,470,8]],12,M.blk,0,2.5,[rp([[14,560],[22,624],[50,624],[16,520]],6)]);f.rotation.y=-PI/2;put(a,f,x+6,-20,0)}put(a,cx(9,104,M.al),-52,604,54)}k.part('l-hand',h,{at:[62,585,170],zoom:5*S/.0078})}
 /* lift motor box with the connector that drops into the main FRU */
 {const b=G(g,-196,0,0);const q=pl([[-40,4],[70,4],[70,430],[-28,430,20],[-44,408,16],[-40,380]],118,M.blk,4,2);put(b,q,0,0,-59);for(const y of [60,380])for(const s of [-1,1]){const t=scr(4);put(b,t,-20,y,59)}k.part('l-box',b,{n:[-1,.2,.5],zoom:6*S/.0078});const la=G(g,-214,416,0);la.add(k.rbox(46,30,40,4,M.gry,1.5));la.children[0].position.z=-20;put(la,k.box(30,10,26,M.al),0,18,0);k.part('l-latch',la,{n:[-.6,1,.4],zoom:3.4*S/.0078});const bm=G(g,-246,-12,0);put(bm,k.box(40,34,104,M.gry),0,12,0);put(bm,k.box(22,10,64,M.dk),0,-8,0);k.part('l-bm',bm,{n:[-1,.3,.4],zoom:3.4*S/.0078})}
 const s2=G(g),s3=G(g);{const q=oc(98,590,M.blk);put(s2,q,0,56,0);put(s2,lathe([[46,0],[94,0],[98,-6]],M.gry),0,648,0);const sc=G(s2,.42*98,0,.91*98);sc.rotation.y=Math.atan2(.42,.91);for(let i=0;i<6;i++){put(sc,k.box(8,26,.4,'#c9cdce'),14,600-i*66,.8);put(sc,k.text('+ '+(100*(i+1)),{h:11,color:'#c9cdce'}),-16,600-i*66,.8)}k.part('l-st2',s2,{at:[40,560,90],zoom:7*S/.0078})}
 {put(s3,cy(45,600,M.cf),0,70,0);const f=flange(s3,705);k.part('l-st3',s3.children[0],{zoom:7*S/.0078,at:[0,560,45]});k.part('l-fl',f,{n:[0,1,.6],zoom:4*S/.0078})}
 {const a=G(g,58,651,88);a.add(cy(12,8,M.met));put(a,k.box(24,5,6,M.met),0,10,0);k.part('l-lock',a,{n:[0,1,.6],zoom:3*S/.0078})}
 FURIO_DOOR.l.push(f=>{s2.position.y=432.5*f;s3.position.y=865*f});return s3;};
const s2Lift=(p,y0)=>{const g=G(p,0,y0,0),c=G(g);{const b=flat([[-140,-120,16],[140,-120,16],[190,-60,16],[190,60,16],[140,120,16],[-140,120,16]],14,M.blk,0,2);g.add(b);const q=G(b);for(const x of [-110,120])for(const z of [-98,98]){const s=scr(7);s.rotation.x=-PI/2;put(q,s,x,14,z)}k.part('l-bolt',q,{n:[0,1,.4],zoom:5*S/.0082});k.part('l-base',b,{n:[.3,1,.5],zoom:7*S/.0082})}
 put(c,k.rbox(190,644,175,4,M.blk,1.5),0,336,-87.5);for(const s of [1,-1]){const f=G(c,0,0,s*88.4);if(s<0)f.rotation.y=PI;const a=G(f,-14*s*0,300,0);a.rotation.z=PI/2;put(a,logo(80,'#b9bdbf'),0,0,0);for(const x of [-86,86])for(let i=0;i<6;i++)put(f,scr(3.4),x,60+i*112,-.6);const e=G(c,s*95.6,0,0);e.rotation.y=s*PI/2;for(const x of [-62,62]){put(e,k.box(2,640,1,M.gry),x,336,0)}if(s>0)put(e,logo(26,'#b9bdbf'),0,520,.4)}
 {const t=G(c,0,658,0);for(const [x,z] of [[-86,-78],[-40,-78],[0,-78],[40,-78],[86,-78],[-86,78],[-40,78],[0,78],[40,78],[86,78],[-86,0],[86,0]]){const s=scr(3.6);s.rotation.x=-PI/2;put(t,s,x,0,z)}}k.part('l-col',c,{at:[30,480,88],zoom:11*S/.0082});
 {const h=G(g);for(const s of [1,-1]){const a=G(h,14,540,s*88);if(s<0)a.rotation.y=PI;for(const x of [-52,52])put(a,k.box(16,24,26,M.blk),x,0,13);put(a,k.rbox(122,24,12,5,M.blk,2),0,0,26);for(const x of [-52,52])put(a,scr(4),x,0,38)}k.part('l-hand',h,{at:[14,540,126],zoom:4*S/.0082})}
 {const b=G(g,-138,0,0);put(b,pl([[-52,6],[43,6],[43,236],[-10,236],[-52,226]],126,M.blk,3,2),0,0,-63);k.part('l-box',b,{n:[-1,.2,.5],zoom:6*S/.0082});const la=G(g,-196,214,0);put(la,k.rbox(38,30,44,4,M.gry,1.5),0,0,-22);put(la,k.box(26,10,28,M.al),0,18,0);k.part('l-latch',la,{n:[-.6,1,.4],zoom:3.4*S/.0082});const bm=G(g,-226,-12,0);put(bm,k.box(60,34,104,M.gry),0,12,0);put(bm,k.box(22,10,64,M.dk),-20,-8,0);k.part('l-bm',bm,{n:[-1,.3,.4],zoom:3.4*S/.0082})}
 const s=G(g);put(s,k.rbox(100,560,80,4,M.cf,1.5),0,386,-40);const f=flange(s,670);k.part('l-st2',s.children[0],{zoom:6*S/.0082,at:[0,270,82]});k.part('l-fl',f,{n:[0,1,.6],zoom:4*S/.0082});FURIO_DOOR.l.push(v=>{s.position.y=483*v});return s};
/* ============================ VR600: y=0 underside of its coupler, pan axis at x=z=0, the connection panel looks to +x ============================ */
const vr600=(p,y,ry=0)=>{const Z=S/.0082,g=G(p,0,y,0);g.rotation.y=ry;const P=(id,o,q)=>k.part(id,o,q);
 {const c=G(g);c.add(lathe([[0,0],[82,0],[86,3],[86,24],[80,28],[0,28]],M.gry));put(c,cy(70,16,M.blk),0,28,0);for(let i=0;i<3;i++){const a=i*2*PI/3+.5,s=scr(5);s.rotation.y=PI/2-a+PI*0;put(c,s,Math.cos(a)*86,14,Math.sin(a)*86)}P('v-coup',c,{at:[0,14,86],zoom:4*Z})}
 const W=182,B=G(g,0,44,0);
 /* base arm and upright: outline seen from the panel side (z across, y up) */
 const base=flat([[238,-91,6],[238,91,6],[-40,91,8],[-88,46,8],[-88,-46,8],[-40,-91,8]],86,M.blk,0,3);B.add(base);
 const upr=pl([[-91,4,6],[91,4,6],[91,364,8],[36,415,8],[-36,415,8],[-91,364,8]],91,M.blk,0,3);upr.rotation.y=PI/2;put(B,upr,147,0,0);
 for(const s of [1,-1]){const h=G(B,0,0,s*91);if(s<0)h.rotation.y=PI;for(const [x,y0] of [[10,76],[70,76],[130,76],[158,120],[158,190],[158,280],[228,60],[228,180],[228,300],[228,350]])put(h,scr(4.6),s*x,y0,0)}
 for(const z of [-26,26]){const q=G(B,-88.6,43,z*0);}
 {const w=G(B,-89,43,0);w.rotation.y=-PI/2;put(w,k.rbox(74,64,1,3,M.gry,.3),0,0,0);for(const y0 of [-37,37])put(w,scr(2.6),0,y0,0);for(const s of [1,-1]){const a=G(B,-65,43,s*70);a.rotation.y=-PI/2+s*-(PI/4)*0-(s>0?-1:1)*.82;put(a,k.rbox(48,60,1,3,M.gry,.3),0,0,0)}}
 P('v-head',B,{n:[-.3,.3,1],at:[60,60,91],zoom:9*Z});
 /* connection cover: raised strip on the outside of the upright. local x = -z, y up, z = out */
 const F=G(g,238,44,0);F.rotation.y=PI/2;const X=v=>(v-1069)*.374,Yy=v=>(1318-v)*.374;
 const ch=pl([[X(953),Yy(1244),3],[X(1185),Yy(1244),3],...Array.from({length:19},(_,i)=>{const a=i*PI/18;return [X(1069)+Math.cos(a)*43.4,Yy(412)+Math.sin(a)*43.4]})],28,M.blk,0,2);F.add(ch);const cv=pl([[X(975),Yy(1170),5],[X(1165),Yy(1170),5],...Array.from({length:19},(_,i)=>{const a=i*PI/18;return [X(1069)+Math.cos(a)*35.6,Yy(412)+Math.sin(a)*35.6]})],2,M.gry,0,.6);put(F,cv,0,0,28);const cg=G(F);cg.add(ch,cv);P('v-cover',cg,{zoom:6*Z});
 for(const [px,py] of [[844,492],[1294,492],[844,650],[1294,650],[844,798],[1294,798],[1294,1035],[1294,1217]])put(F,scr(4.6),X(px),Yy(py),0);put(F,scr(6),0,Yy(236),0);put(F,scr(6),X(915),Yy(1292),0);
 const lab=(t,x,y0,l,d)=>{const a=G(F,X(x),Yy(y0),30.4);put(a,k.frame(27,7,.3,.5,3.4,k.mat('#c9cdce')),0,0,0);put(a,txt(t,Math.min(3.4,(23-4*d)/(.68*t.length))),(l?1:-1)*2.1*d,0,.3);for(let i=0;i<d;i++)put(a,k.cyl(1.7,.8,M.dk),l?-10.4+i*4:10.4-i*4,0,0)};
 lab('VIDEO SYNC',1113,636,0,1);lab('NETWORK A',1020,723,1,1);lab('LENS DRIVE',1118,723,0,1);lab('NETWORK B',1020,832,1,1);lab('FOCUS ENC',1121,832,0,0);lab('ETHERNET',1020,941,1,2);lab('ZOOM ENC',1121,939,0,0);lab('POWER',1020,1050,1,1);lab('RS232 / RS422',1113,1048,0,1);
 /* sockets sit in the two long edges of the strip */
 const ed=(id,l,y0,o)=>{const a=G(F,l?X(953):X(1185),Yy(y0),14);a.rotation.y=l?-PI/2:PI/2;a.add(o);P(id,a,{n:[0,0,1],zoom:2.4*Z,az:l?.35:-.35})};
 {const b=new T.Group;b.add(k.cyl(7.6,2,M.met,{seg:6}));b.add(k.cyl(4.9,11,M.met));put(b,k.cyl(3.6,.4,M.dk),0,0,11);put(b,k.cyl(.9,.6,M.gold),0,0,11.2);ed('v-sync',0,618,b)}
 ed('v-neta',1,727,round(9,12));ed('v-netb',1,836,round(9,12));{const e=k.rj45();e.scale.setScalar(25);const h=new T.Group;h.add(k.rbox(26,28,1.4,2,M.gry,.4));put(h,e,0,0,1.2);ed('v-eth',1,945,h)}
 {const h=new T.Group;h.add(k.rbox(26,31,1.6,3,M.gry,.4));put(h,k.ring(11.2,9.4,4,M.dk),0,0,1.4);put(h,k.cyl(9.4,1,'#050505'),0,0,1.4);for(let i=0;i<4;i++){const a=(45+i*90)*PI/180;put(h,k.cyl(1.2,3,M.gold),Math.cos(a)*5,Math.sin(a)*5,1.6)}ed('v-pwr',1,1054,h)}
 ed('v-lens',0,727,round(8.5,12));ed('v-focus',0,836,round(6.5,8));ed('v-zoom',0,945,round(6.5,8));{const d=k.dsub(.66,.32,9);d.scale.setScalar(25);const h=new T.Group;h.add(k.rbox(13,31,1,1,M.met,.3));const e=G(h,0,0,1);e.rotation.z=PI/2;e.add(d);ed('v-ser',0,1054,h)}
 {const q=[[803,857,3],[912,857,8],[921,880,8],[896,912,6],[896,1010,6],[880,1030,5],[880,1100,5],[896,1125,6],[896,1215,6],[921,1246,8],[905,1273,8],[752,1273,6],[681,1205,8],[686,1180,6],[700,1170,4],[795,895,4],[793,885,4]].map(([a,b,r])=>[X(a),Yy(b),r]),h1=rp([[822,909],[860,909],[860,1050],[774,1050]].map(([a,b])=>[X(a),Yy(b)]),3),h2=rp([[798,1079],[860,1079],[860,1238],[776,1238],[750,1212]].map(([a,b])=>[X(a),Yy(b)]),3);
  const a=G(F,0,0,1);a.add(pl(rp(q,3),5,M.blk,0,1,[h1,h2]));for(const [u,v] of [[878,878],[878,1252]])put(a,scr(5),X(u),Yy(v),5);for(const [u,v] of [[762,1100],[736,1172]])put(a,k.rbox(5,14,.4,2.4,'#020202',0),X(u),Yy(v),5.4);P('v-brk',a,{zoom:4*Z})}
 /* tilt hub and cradle on the inside of the upright */
 const tl=G(g,147,370,0);{const h=G(tl);const d=cx(66,14,M.gry);put(h,d,-22,0,0);put(h,cx(72,8,M.blk),-8,0,0);P('v-tilt',h,{n:[-1,.2,.4],zoom:5*Z})}
 {const c=G(tl,-36,0,0),bz=-66,q=[[-68,-118,4],[68,-118,4],[68,40,14],[28,84,10],[-28,84,10],[-50,40,14]].map(([z,y0,r])=>[z,y0-36+0,r]);const v=pl([[-68,-148,4],[68,-148,4],[68,-60,20],[36,70,12],[-36,70,12],[-68,-60,20]],13,M.blk,0,2,[slot(-24,14,8,92),slot(24,14,8,92)]);v.rotation.y=PI/2;put(c,v,0,0,0);
  for(const z of [-24,24])for(const y0 of [-14,38]){const s=G(c,-.6,y0,z);s.rotation.y=-PI/2;s.add(scr(6))}
  const b=flat([[-160,-68,5],[0,-68,3],[0,68,3],[-160,68,5]],13,M.blk,0,2,[-30,0,30].map(z=>slot(-84,z,96,9)));put(c,b,0,-148,0);put(c,k.rbox(90,18,120,4,M.gry,1.5),-50,-157,-60);P('v-crad',c,{n:[-.4,.8,.6],at:[-80,-134,30],zoom:5*Z})}
 return g};
/* ============================ X350: y=0 underside of the pan hub, pan axis at x=z=0, the connection panel looks to -z ============================ */
const x350=(p,y,ry=0)=>{const Z=S/.0082,g=G(p,0,y,0);g.rotation.y=ry;const P=(i,o,q)=>k.part(i,o,q),u=.155,DX=-16;/* body centre next to the pan axis (Figure 10) */
 {const h=G(g);h.add(lathe([[0,0],[43,0],[46,3],[46,20],[0,20]],M.gry));for(let i=0;i<4;i++){const a=PI/4+i*PI/2,s=scr(3.2);s.rotation.x=PI/2;put(h,s,Math.cos(a)*38,0,Math.sin(a)*38)}P('x-pan',h,{n:[0,-1,.3],zoom:4*Z})}
 const B=G(g,-DX*0+16,21.5,0),b=G(B);/* from the front: x to the right is the tilt side of Figure 10 mirrored */
 const D0=-122,D1=90;/* rear with handles, front */
 for(const s of [1,-1]){const q=pl([[D0,2,14],[D1,2,14],[D1,175,14],[D0,175,14]],10,M.blk,0,1.6,[rp([[D0+9,26],[D0+25,26],[D0+25,150],[D0+9,150]],7.5)]);q.rotation.y=-PI/2;put(b,q,s>0?69.5:-59.5,0,0);const e=G(b,s*69.9,0,0);e.rotation.y=s*PI/2;for(const z of [-72,-36,0,36,72])put(e,scr(3),z,10,0);for(const [z,v] of [[74,110],[-30,62]])if(s<0)put(e,scr(3),z,v,0)}
 put(b,k.box(119,173,186,M.gry),0,88.5,-2);const top=k.box(119,2,184,M.blk);put(b,top,0,176,-2);for(const [x,z] of [[-52,-84],[52,-84],[-52,82],[52,82]]){const s=scr(3);s.rotation.x=-PI/2;put(b,s,x,177,z)}P('x-body',b,{n:[-.3,.4,1],at:[0,60,D1],zoom:6*Z});
 /* touchscreen at the front */
 {const a=G(B,0,88,91.5);a.add(k.rbox(96,150,2,5,M.dk,.6));const s=k.screen(64,105.8,590,(c,w)=>{const X=w/590;c.setTransform(X,0,0,X,0,0);const r=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},t=(x,y,f,s,a='center',col='#dcdcdc')=>{c.font=f;c.textAlign=a;c.fillStyle=col;c.fillText(s,x,y)},ln=(p,w)=>{c.strokeStyle='#fff';c.lineWidth=w;c.stroke(new Path2D(p))};
 /* main menu, Figure 23 of the X350 manual */
 r(0,0,590,975,'#b1b1b3');r(0,0,590,126,'#262626');r(0,0,201,126,'#f1b434');t(116,82,'italic 500 50px Arial','350','center','#f4f4f4');c.strokeStyle='#17181a';c.lineWidth=6;c.stroke(new Path2D('M14 48L54 68M10 70L84 42M64 90L180 88'));
 t(318,76,'italic 900 62px Arial','ROSS','center','#fff');t(570,76,'italic 700 30px Arial','Robotics','right','#fff');ln('M214 92Q300 82 424 88',5);
 r(24,150,543,179,'#414141');r(23,355,543,180,'#414141');r(30,690,172,159,'#414141');r(0,909,590,66,'#262626');
 const F='300 48px Rubik,Barlow,Arial';t(417,220,F,'Network');t(417,284,F,'Settings');t(402,432,F,'Jog');t(402,496,F,'Head & Lens');
 c.fillStyle='#fff';[[0,0,28],[-63,-36,16],[47,-49,16],[-60,54,16],[2,60,16],[49,34,16]].forEach(([x,y,q])=>{ln(`M133 237l${x} ${y}`,10);c.beginPath();c.arc(133+x,237+y,q,0,7);c.fill()});
 c.lineWidth=8;for(let i=0;i<4;i++){const a=i*Math.PI/2;c.beginPath();c.arc(126,445,50,a+.35,a+1.22);c.stroke();c.save();c.translate(126,445);c.rotate(a);c.fill(new Path2D('M0 -72L20 -50H7V-38H-7V-50H-20Z'));c.restore()}
 r(97,424,40,42,'#fff');c.fill(new Path2D('M137 445L156 427V463Z'));
 c.lineWidth=7;c.strokeRect(51,709,131,112);ln('M100 742a34 34 0 1 0 34 0M117 727V762M85 835H148',8);t(21,952,'400 33px Rubik,Barlow,Arial','V: 5.2.400.7674','left','#fff');t(565,952,'400 33px Rubik,Barlow,Arial','IP:192.168.3.11','right','#fff')});put(a,s,0,0,2.3);P('x-touch',a,{n:[0,0,1],zoom:4.2*Z,az:0,el:.05})}
 /* badge on the far side */
 {const a=G(B,-71,88,-4);a.rotation.y=-PI/2;a.add(k.rbox(62,62,4,6,M.gry,1));put(a,ross(15,'#d8dcdd'),0,2,4.3);P('x-badge',a,{n:[0,0,1],zoom:3.6*Z,turn:0})}
 /* tilt hub, marks, cradle */
 {const a=G(B,69.6,133,0);a.rotation.y=PI/2;a.add(k.cyl(37,16,M.gry));for(let i=0;i<6;i++){const q=i*PI/3;put(a,scr(3.4),Math.cos(q)*13,Math.sin(q)*13,16)}for(const x of [-27,27])for(let i=-2;i<3;i++)put(a,k.cyl(1.6,.4,'#050505'),x,i*11,16);put(a,k.box(8,1.2,.5,'#e8ebec'),-32,0,16);P('x-tilt',a,{zoom:3.4*Z});const m=G(B,70,133,42);m.rotation.y=PI/2;m.add(k.box(8,1.4,.8,'#e8ebec'));P('x-mark',m,{zoom:2.4*Z})}
 {const c=G(B,86.4,133,0);const v=pl([[-22,28,18],[22,28,18],[40,-10,14],[40,-96,3],[-62,-96,3],[-62,-74,6]].map(([z,y0,r])=>[-z,y0,r]).reverse(),9,M.blk,0,1.6,[slot(-15,-2,6,46),slot(15,-2,6,46)]);v.rotation.y=PI/2;put(c,v,0,0,0);for(const z of [-15,15])for(const y0 of [-16,12]){const s=G(c,9,y0,z);s.rotation.y=PI/2;put(s,k.cyl(5.4,1,M.al),0,0,0);put(s,k.cyl(4,4,M.met,{seg:6}),0,0,1)}
  const f=flat([[0,-44,3],[74,-44,8],[74,44,8],[0,44,3]],11,M.blk,0,1.6,[-20,-7,7,20].map(z=>slot(38,z,50,6)));put(c,f,9,-96,0);const w=G(c);for(const z of [-30,0,30]){const s=G(c,-.4,-89,z);s.rotation.y=-PI/2;s.add(scr(4))}P('x-crad',c,{n:[1,.7,.4],at:[40,-84,10],zoom:4.4*Z})}
 /* connection panel (Figure 10; px of a 2000 px wide picture, 0.155 mm each) */
 const F=G(B,0,0,-95.5);F.rotation.y=PI;const X=v=>(v-1021)*u,Y=v=>(1172-v)*u;F.add(k.box(118,170,.8,M.gry));F.children[0].position.y=88;
 const at=(id,x,y0,o,z=2.2)=>{const a=G(F,X(x),Y(y0),1);a.add(o);P(id,a,{n:[0,0,1],zoom:z*Z,az:0,el:.05});return a};
 const ln=(x,y0,w,h,r)=>put(F,k.frame(w*u,h*u,.3,.4,r,k.mat('#8f9597')),X(x),Y(y0),1);ln(1021,130,488,136,3);ln(785,330,240,270,3);ln(1021,532,200,686,4);ln(1258,330,240,270,3);ln(788,550,256,136,3);ln(1258,684,250,392,3);ln(780,756,250,250,3);ln(1021,1000,738,206,4);
 const bnc=()=>{const b=new T.Group;b.add(k.cyl(7,1.4,M.met,{seg:6}));b.add(k.cyl(5,13,M.met));put(b,k.box(13,2,2.4,M.met),0,0,9);put(b,k.cyl(3.8,.4,M.dk),0,0,13);put(b,k.cyl(1,.8,M.gold),0,0,13.2);return b};
 at('x-sin',840,140,bnc());at('x-sout',1203,140,bnc());put(F,txt('SYNC',4.4),0,Y(116),1.4);
 {const a=G(F);for(const y0 of [276,408]){const h=G(a,X(722),Y(y0),1);h.add(k.rbox(15,15,1,1.4,M.dk,.2));const q=k.port(.52,.22,'#a4abad');q.scale.setScalar(25);const t=G(h,-3.4,0,1);t.rotation.z=PI/2;t.add(q);put(t,k.box(10.5,1.8,3,'#e8ebec'),0,1,.4);const c=k.usbc();c.scale.setScalar(24);const t2=G(h,4,0,1);t2.rotation.z=PI/2;t2.add(c)}P('x-usb',a,{n:[0,0,1],zoom:2.4*Z,az:0,el:.05})}
 at('x-can',738,551,round(7.6,10));
 {const a=G(F);for(const y0 of [713,809]){const e=k.rj45();e.scale.setScalar(23);const h=G(a,X(722),Y(y0),1);h.rotation.z=PI/2;h.add(e)}P('x-eth',a,{n:[0,0,1],zoom:2.4*Z,az:0,el:.05})}
 const ds=(n)=>{const h=new T.Group;h.add(k.rbox(13,33,1,1,M.met,.2));const e=k.dsub(.66,.32,n);e.scale.setScalar(25);const q=G(h,0,0,1);q.rotation.z=PI/2;q.add(e);for(const y0 of [-13.4,13.4])put(h,k.cyl(2.6,4,M.al,{seg:6}),0,y0,1);return h};at('x-ser',1325,342,ds(9));at('x-ana',1325,762,ds(15));at('x-dig',1325,550,round(6,10));
 {const h=new T.Group;h.add(k.ring(11.8,9.6,5,M.al));h.add(k.cyl(9.6,1.4,M.dk));for(const [x,y0] of [[0,4],[-4,0],[0,-4]])put(h,k.cyl(1.2,5,M.gold),x,y0,1);at('x-pin',762,990,h)}
 {const h=new T.Group;h.add(k.cyl(11,1.4,M.al));put(h,k.cyl(8.6,2.4,M.dk),0,0,1);for(const [x,y0] of [[0,4.4],[3.8,2],[3,-2.2],[-1,-4.4]])put(h,k.cyl(1.2,.4,'#6d7274'),x,y0,3.4);put(h,k.rbox(5.4,10,2.4,2.4,M.al,.6),-14,0,.4);at('x-pout',1282,990,h)}
 {const a=G(F);for(const [x,y0] of [[1021,178],[890,921],[1152,921]])put(a,k.cyl(2.1,1.6,M.grn),X(x),Y(y0),1);P('x-led',a,{n:[0,0,1],at:[X(890),Y(921),2],zoom:2.4*Z,az:0,el:.05})}
 put(F,txt('48 V',4),X(952),Y(918),1.4);put(F,txt('12 V 5A (MAX)',3.6),X(1050),Y(950),1.4);put(F,txt('USB',4.4),X(847),Y(345),1.4);put(F,txt('CAMERA',3.4),X(1206),Y(342),1.4);put(F,txt('CAN',4.4),X(864),Y(551),1.4);put(F,txt('LAN',4.4),X(847),Y(705),1.4);put(F,txt('LENS',4),X(1192),Y(640),1.4);
 for(const [x,y0] of [[720,120],[1324,120],[694,1134],[1350,1134],[763,187],[1281,187],[849,787],[1194,683],[1021,1058]])put(F,scr(2.8),X(x),Y(y0),.8);
 return g};
/* ============================ column ============================ */
const column=(p,y,H=305)=>{const g=G(p,0,y,0);g.add(lathe([[0,0],[118,0],[118,8],[104,14],[100,16],[84,20],[84,H-30],[100,H-26],[100,H-18],[97,H-16],[100,H-14],[100,H],[46,H],[46,H-8],[0,H-8]],M.blk,72));for(let i=0;i<8;i++){const a=i*PI/4,s=scr(4.6);s.rotation.x=-PI/2;put(g,s,Math.cos(a)*86,H,Math.sin(a)*86)}for(let i=0;i<4;i++){const a=i*PI/2+.4,s=scr(4,M.dk);s.rotation.x=-PI/2;put(g,s,Math.cos(a)*62,H,Math.sin(a)*62)}k.part('c-col',g,{at:[0,H*.55,84],zoom:7*S/.0125});return g};
/* ============================ SkyDolly: y=0 is the top of the truss, z=0 the lift axis ============================ */
const sky=p=>{const L=2100,C=-53,Fy=-320,Z=S/.0066;
 {const g=G(p);for(const y of [-22,-272])for(const z of [C-203,C+203])put(g,cx(25,L,M.al),-L/2,y,z);for(const z of [C-203,C+203])for(let i=0;i<6;i++){const x=-L/2+60+i*350;for(const s of [1,-1]){const a=s>0?x:x+300,q=tube([[a,-262,z],[a+s*150,-34,z]],9,M.al);g.add(q)}}for(let i=0;i<4;i++)for(const y of [-22,-272])put(g,cz(9,406,M.al),-L/2+60+i*660,y,C-203);
  for(const s of [-1,1]){const e=G(g,s*(L/2-8),0,C);for(const z of [-203,203])put(e,k.box(12,240,40,M.al),0,-147,z);for(const y of [-22,-272])put(e,k.box(12,34,400,M.al),0,y,0)}k.part('k-truss',g,{at:[-300,-22,C+203],n:[0,.4,1],zoom:9*Z})}
 {const g=G(p),cl=G(p);for(const x of [-500,500]){const a=G(g,x,Fy,C);/* outline in z,y */const o=[[-515,-60],[-460,0],[460,0],[515,-60],[515,-555],[-515,-555]],h=[[-335,-104],[335,-104],[370,-140],[370,-555.1],[-370,-555.1],[-370,-140]];
   const q=[[-515,-60,8],[-460,0,8],[460,0,8],[515,-60,8],[515,-555,6],[372,-555,4],[372,-140,8],[336,-104,8],[-336,-104,8],[-372,-140,8],[-372,-555,4],[-515,-555,6]];
   for(const s of [-1,1]){const e=pl(q.map(([z,y,r])=>[-z,y,r]).reverse(),3,M.al,1,.6,[-255,-125,125,255].map(z=>slot(z,-48,104,48)));e.rotation.y=PI/2;put(a,e,s>0?33:-36,0,0);for(const z of [-490,-398,398,490])for(const y of [-80,-180,-290,-410,-470,-530]){const c=G(a,s*36.4,y,z);c.rotation.y=s*PI/2;c.add(scr(6))}}
   put(a,k.box(66,3,920,M.al),0,-2,0);for(const s of [-1,1]){put(a,k.box(66,494,3,M.al),0,-308,s*513);put(a,k.box(66,3,142,M.al),0,-553,s*443);/* foot that carries the rail */
    const f=pl([[372,-440],[372,-548],[320,-548],[232,-472],[232,-440]].map(([z,y])=>[-s*z,y]),60,M.al,0,1,[[[356,-452],[356,-534],[324,-534],[250,-470],[250,-452]].map(([z,y])=>[-s*z,y])]);f.rotation.y=PI/2;put(a,f,-30,0,0)}
   for(const s of [-1,1]){const b=G(cl,x,Fy,C+s*203);put(b,k.box(50,8,110,M.gry),0,6,0);for(const z of [-40,40]){put(b,cy(7,70,M.met),0,6,z);put(b,cy(12,10,M.met,{seg:6}),0,64,z)}put(b,k.box(40,10,100,M.gry),0,62,0)}}
  k.part('k-frame',g,{n:[.6,.1,1],at:[500,-560,C+480],zoom:9*Z});k.part('k-clamp',cl,{n:[.3,.4,1],zoom:4*Z})}
 {const g=G(p);for(const z of [C-250,C+250]){put(g,cx(17.5,L,M.rail),-L/2,-730,z);put(g,k.box(L,26,14,M.rail),0,-758,z);put(g,k.box(L,8,40,M.rail),0,-772,z)}k.part('k-rail',g,{at:[-420,-730,C+250],n:[0,.3,1],zoom:7*Z})}
 {const g=G(p);for(const z of [C-179,C+179]){put(g,cx(15,L,M.rail),-L/2,-489,z);put(g,k.box(L,30,10,M.rail),0,-466,z);for(const x of [-500,500])put(g,k.box(60,22,90,M.gry),x,-440,z)}k.part('k-safe',g,{at:[-420,-489,C+179],n:[0,-.2,1],zoom:7*Z})}
 /* the dolly itself */
 const d=G(p),AY=-730+17.5+43.5;
 {const t=G(d);put(t,flat([[-430,232,24],[-400,238,20],[400,238,20],[430,232,24],[430,168,24],[330,160,10],[300,96,16],[-300,96,16],[-330,160,10],[-430,168,24]],24,M.blk,0,2,[slot(-260,198,170,26),slot(0,198,230,26),slot(230,198,120,26)]),0,-566,0);put(t,flat([[-150,96,10],[150,96,10],[90,-120,30],[70,-330,24],[-70,-330,24],[-90,-120,30]],24,M.blk,0,2),0,-566,0);k.part('k-top',t,{n:[0,.6,1],at:[-120,-550,236],zoom:8*Z})}
 {const b=flat([[-215,-108,10],[-215,108,10],[-160,140,16],[160,140,16],[215,108,10],[215,-108,10],[160,-124,16],[-160,-124,16]],18,M.blk,0,2);put(d,b,0,-734,0);for(const x of [-150,150])for(const z of [-90,90])put(d,cy(14,152,M.gry),x,-716,z);k.part('d-plate',b,{n:[0,-1,.5],at:[0,-2,128],zoom:8*Z})}
 {const w=(x,z,kd)=>{const g=wset(d,x,AY,z,kd,-566-AY);k.part(kd=='drive'?'d-drive':'d-pass',g,{n:[0,0,z>0?1:-1],zoom:5*Z})};w(-330,197,'pass');w(330,197,'drive');w(0,-303,'pass')}
 {const g=G(d,330,AY+6,0);put(g,k.rbox(78,78,60,4,M.gry,2),0,0,90);put(g,k.cyl(39,150,M.blk),0,0,-60);k.part('d-motor',g,{n:[0,-1,.3],zoom:6*Z})}
 {const g=G(d);for(const [x,z] of [[-400,126],[400,126],[0,-232]]){const s=z>0?1:-1;put(g,k.box(24,96,14,M.gry),x,-500,z+s*34);put(g,k.box(24,14,60,M.gry),x,-546,z+s*28);put(g,k.box(24,14,30,M.gry),x,-456,z+s*22)}k.part('k-post',g,{n:[0,.2,1],zoom:5*Z})}
 {const g=G(d,-150,-640,214);g.add(k.rbox(120,120,56,5,M.gry,3));put(g,k.box(60,10,40,M.blk),0,64,26);for(const [x,y] of [[-40,44],[40,44],[-24,20],[24,20]])put(g,scr(3.4),x,y,56);k.part('d-bps',g,{zoom:4.6*Z})}
 /* FRUs hang upside down: panel and E-stop look down */
 {const f=G(d,-518,-515,0);f.rotation.x=PI;const q=fru(f,0,0,0);mainPanel(q)}
 {const g=G(d);const b=pl([[0,-560],[210,-560],[262,-590],[272,-640],[250,-712],[232,-724],[0,-724]],217,M.blk,3,2);put(g,b,246,0,-108);for(const s of [1,-1]){const h=G(g,0,0,s*109.4);if(s<0)h.rotation.y=PI;for(const x of [290,390,490])put(h,scr(4),s*x,-712,0)}k.part('d-power',g,{n:[.4,-.6,1],zoom:6*Z});const c=G(d,245,-690,0);c.rotation.y=-PI/2;put(c,k.box(200,34,4,M.gry),0,0,0);[-74,-37,0,37,74].forEach((x,i)=>put(c,i?c13():iec(1),x,0,3));k.part('d-bar',c,{n:[0,-.6,1],zoom:4*Z})}
 {const c=G(d),a=G(c,-518+136,-515-175,-17);a.rotation.x=PI/2;plug(a);c.add(tube([[-382,-741,-17],[-372,-764,-50],[-300,-770,-118],[0,-756,-146],[160,-756,-140],[214,-722,-90],[218,-694,-72]],4.2,M.dk));const e=G(c,238,-690,-74);e.rotation.y=-PI/2;plug(e);k.part('d-cord',c,{n:[0,-1,.3],zoom:5*Z})}
 /* lift and head, upside down */
 const f=G(p,0,-736,0);f.rotation.x=PI;return f};

/* ============================ the models ============================ */
const on=(b,h,x)=>put(b,h,x.x,x.y,x.z);
if(id=='se'){track(R,2000);dolly(R);const s=seLift(R,238);vr600(s,730)}
if(id=='s2'){track(R,2000);dolly(R);const s=s2Lift(R,238);x350(s,695,PI/2)}
if(id=='dl'){track(R,1240);dolly(R)}
if(id=='fc'){track(R,1240);dolly(R);column(R,238);x350(R,543)}
if(id=='sky'){const f=sky(R),s=s2Lift(f,0);vr600(s,695,PI)}
if(id=='vr'){vr600(R,0)}
if(id=='x3'){x350(R,0)}
};
