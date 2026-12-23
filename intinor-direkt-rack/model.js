/* 3D model of the Intinor Direkt 1RU rack units.
   Scale: 11 units = 482.6 mm, so 1 mm = 0.0228 units. Chassis 425 x 380 x 45 mm without brackets (data sheet).
   Positions are measured in the maker's square-on photos (data sheets and product pages), named in the page sources. */
window.ID_LOOK={link:{body:'#141517',lcd:'#c9d6ef',ink:'#2c3aa6'},router:{body:'#0b66c8',lcd:'#0a32f5',ink:'#cfdcff'},receiver:{body:'#58ae1e',lcd:'#667004',ink:'#1c2002'}};
/* 4 x 20 character display */
window.ID_LCD=(c,w,h,st,id)=>{const L=ID_LOOK[id];c.fillStyle=L.lcd;c.fillRect(0,0,w,h);const l=st.lcd||[' www.intinor.com',' BROADCAST',' LIVE VIA',' INTERNET'].map(t=>{const p=20-t.length>>1;return ' '.repeat(p)+t}),cw=w*.93/20,ch=h*.9/4,x0=w*.035,y0=h*.05;
 c.fillStyle=L.ink;c.textAlign='center';c.textBaseline='middle';c.font='400 '+ch*.86+'px "DejaVu Sans Mono",Menlo,Consolas,monospace';
 l.forEach((t,r)=>[...t].slice(0,20).forEach((q,i)=>{const x=x0+cw*(i+.5),y=y0+ch*(r+.54);if(q==' ')return;if(q=='\u2191'||q=='\u2193'){const d=q=='\u2191'?-1:1;for(const o of [-.2,.16]){c.beginPath();c.moveTo(x-cw*.36,y+(o-d*.13)*ch);c.lineTo(x+cw*.36,y+(o-d*.13)*ch);c.lineTo(x,y+(o+d*.15)*ch);c.fill()}return}if(q=='\u25ac'){c.fillRect(x-cw*.5,y-ch*.16,cw*.96,ch*.34);return}if(q=='\u2588'||q=='\u258c'){c.fillRect(x-cw/2,y-ch*.36,q=='\u2588'?cw+1:cw/2,ch*.72);return}if(q=='_'){c.fillRect(x-cw/2,y+ch*.2,cw*.86,Math.max(1,ch*.07));return}c.fillText(q,x,y,cw*1.02)}));
 if(st.cur){const [r,i]=st.cur;c.fillRect(x0+cw*i,y0+ch*(r+.97),cw*.9,Math.max(2,ch*.09))}};
window.ID_BUILD=(k,id)=>{
 const T=THREE,mm=11/482.6,b=BM(k,11/1324),px=1324/482.6,L=ID_LOOK[id],H=44.5,W=425,D=380,zF=D/2,zR=-D/2;
 /* the stage is brightly lit, so paint and plate get a darker base colour to come out as in the photos */
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString(),paper=()=>k.mat(dim('#f3f4f3',.42),{roughness:.8,envMapIntensity:.12});
 const steel=k.mat(dim('#b4babd',.36),{metalness:.6,roughness:.5,envMapIntensity:.4}),lid=k.mat(dim('#cfd3d4',.24),{metalness:.2,roughness:.6,envMapIntensity:.25}),paint=id=='link'?b.body(L.body,{roughness:.55}):k.mat(dim(L.body,.36),{metalness:0,roughness:.42,envMapIntensity:.1}),blk=b.body('#121315',{roughness:.6}),dark=b.black(),chrome=k.mat('#c2c8ca',{metalness:.9,roughness:.25,envMapIntensity:.8});
 const put=(f,o,p,z=0)=>k.put(f,o,p[0]*mm,p[1]*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm);
 const plate=(w,h,d,m,holes,r=.6,v=.25)=>{const s=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*mm)));for(const [x,y,a,c,q=r] of holes){const p=new T.Path,A=a/2*mm,C=c/2*mm,R=Math.min(q*mm,A*.98,C*.98),X=x*mm,Y=y*mm;p.moveTo(X-A+R,Y-C);p.lineTo(X+A-R,Y-C);p.absarc(X+A-R,Y-C+R,R,-Math.PI/2,0);p.lineTo(X+A,Y+C-R);p.absarc(X+A-R,Y+C-R,R,0,Math.PI/2);p.lineTo(X-A+R,Y+C);p.absarc(X-A+R,Y+C-R,R,Math.PI/2,Math.PI);p.lineTo(X-A,Y-C+R);p.absarc(X-A+R,Y-C+R,R,Math.PI,Math.PI*1.5);s.holes.push(p)}
  v*=mm;const g=new T.ExtrudeGeometry(s,{depth:d*mm-2*v,bevelEnabled:v>0,bevelSize:v,bevelThickness:v,bevelOffset:-v,bevelSegments:1,curveSegments:2});g.translate(0,0,v);return k.mesh(g,m)};
 const root=k.group(null,0,0,0);
 /* ---------- chassis: folded steel, open behind the two perforated faces ---------- */
 const F=k.face(root,'left',0,0,zF*mm),R=k.face(root,'right',0,0,zR*mm),Tp=k.face(root,'top',0,H/2*mm,0);
 for(const x of [-1,1])k.put(root,box(1.2,H-1,D-4,steel),x*(W/2-.6)*mm,0,0);
 k.put(root,box(W-1,1.2,D-4,steel),0,(-H/2+.6)*mm,0);k.put(root,box(W-2,H-3,D-26,dark),0,0,0);for(const y of [-1,1])k.put(root,box(W-2.6,.3,D-4.5,dark),0,y*(H/2-1.4)*mm,0);
 /* lid with a lip over the rear, seams, screws and the two groups of seven slots */
 {const slots=[];for(const g of [-1,1])for(let i=0;i<7;i++)slots.push([g*144.5+(i-3)*6.9,-D/2+31,2.9,10.5,.3]);const l=plate(W+.6,D-3,1.4,lid,slots,.3,.2);put(Tp,l,[0,0],-1);
  put(Tp,box(W-30,14,.3,dark),[0,-D/2+31],-1.6);
  for(const x of [-47,47]){const s=k.mesh(new T.RingGeometry(6.4*mm,7*mm,28,1,0,Math.PI),k.mat('#7d8386',{roughness:.6}));put(Tp,s,[x,-D/2+12],.5)}
  for(const [x,y] of [[-60,-158],[60,-158]])put(Tp,b.screw(6.4,1),[x,y],.4);
  k.part('chassis',l,{zoom:16})}
 /* ---------- front ---------- */
 const fx=(X,Y)=>[(X/2-976.5)/4.047*(W/420),(95-Y/2)/4.047];
 const cells=[];for(let c=0;c<31;c++)for(let r=0;r<6;r++)cells.push([...fx(920+49.1*c,66+49.8*r),4.35,4.35]);
 const ledY=[117,161,206,251],lx=1952+530,LC=fx(1952+957,187);
 const usbF=[fx(410,220),fx(410,289)];
 {const p=plate(W,H,1.6,paint,[...cells,[...LC,80.6,25.6],...usbF.map(u=>[...u,13.4,5.9]),[...fx(720,125),25,8.6]],.45);put(F,p,[0,0]);
  const g=plate((31*49.1+20)/2/4.047,H*.86,.5,dark,[],.4,0);put(F,g,fx(920+49.1*15,190.5),-17);k.part('grille',p,{zoom:8});
  /* folded top and bottom edge of the front, with the thin seam above it */
  for(const y of [-1,1])put(F,box(W,1.1,13,paint),[0,y*(H/2-.55)],-12.6+6.5)}
 b.text(F,{link:'DIREKT\nLINK',router:'DIREKT\nROUTER',receiver:'DIREKT\nRECEIVER'}[id],fx(343,99).map(v=>v*mm),3.45*px,{align:'left',w:700,z:1.8*px,c:'#dfe3e4'});
 const usb=(w,h,blue)=>{const g=new T.Group;g.add(k.frame(w*mm,h*mm,4*mm,.55*mm,.5*mm,chrome));put(g,box(w-1,h-1,.4,dark),[0,0],.3);put(g,box(w*.8,h*.3,3,k.mat(blue?dim('#1553d6',.45):'#0c0d0e',{roughness:.6,envMapIntensity:.15})),[0,blue?h*.17:h*.14],.6);const l=[];for(let i=-1.5;i<2;i++)l.push([b.bx(1.1*px,.5*px,.4*px),i*2.2*mm,(blue?-.02:-.06)*h*mm,3.4*mm]);g.add(b.merge(l,k.mat('#d9b45a',{metalness:.8,roughness:.3})));return g};
 for(const u of usbF){const g=usb(13,5.6);put(F,g,u,-1.8);k.part('usb',g,{zoom:5})}
 /* rocker switch in its bezel */
 {const g=new T.Group;g.add(k.frame(29.4*mm,12.9*mm,2.6*mm,2.3*mm,1*mm,blk));put(g,box(25,9,.4,dark),[0,0],-1);const r=k.mesh((()=>{const s=k.shape([[-11.2,0],[11.2,0],[11.2,2.2],[6.5,3.1],[-6.5,4],[-11.2,4.6]].map(p=>p.map(v=>v*mm))),e=new T.ExtrudeGeometry(s,{depth:8.2*mm,bevelEnabled:true,bevelSize:.25*mm,bevelThickness:.25*mm,bevelSegments:2});e.translate(0,0,-4.1*mm);e.rotateX(Math.PI/2);return e})(),b.body('#25282b',{roughness:.5}));put(g,r,[0,0],0);put(F,g,fx(720,125),1.5);k.part('power',g,{zoom:6})}
 /* the three lights behind the perforation */
 for(const [X,Y,c] of [[1117,265,'#35ff45'],[1611,116,'#25c8ff'],[2152,265,'#ff2b36']]){const g=new T.Group,m=new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}),d=new T.Mesh(new T.PlaneGeometry(3.6*mm,3.6*mm),m);d.userData.ink=1;put(g,d,[0,0],.9);const h=k.text('\u25cf',{h:1,color:c});g.add(k.frame(4.5*mm,4.5*mm,1.3*mm,.3*mm,.3*mm,k.mat(c,{roughness:.4})));put(F,g,fx(X,Y),.2);k.part('logolights',g,{zoom:6})}
 /* audio level lights */
 const lamps=ledY.map((y,i)=>{const g=new T.Group;g.add(k.ring(2.1*mm,1.7*mm,.4*mm,'#5c6366'));const m=k.mesh(new T.SphereGeometry(1.72*mm,20,10,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:'#55656f',toneMapped:false}));m.rotation.x=Math.PI/2;m.scale.y=.6;m.userData.ink=1;g.add(m);put(F,g,fx(lx,y),1.55);k.part('ppm',g,{zoom:5});return m});
 const C={off:'#4c5a63',g:'#c8ec3a',o:'#ff9c1a',r:'#ff2a22'};k.screens.push(st=>lamps.forEach((m,i)=>m.material.color.set(C[(st.ppm||['off','off','g','g'])[i]]).convertSRGBToLinear()));k.screens.at(-1)({});
 const pan=p=>{const g=new T.Group;g.add(k.mesh(b.lathe([[2.9*px,0],[2.9*px,.4*px],[2.3*px,1.1*px],[1.2*px,1.5*px],[0,1.6*px]],24),chrome));for(const a of [0,1])put(g,box(a?.55:2.9,a?2.9:.55,.3,dark),[0,0],1.45);return g};
 for(const p of [[lx,64],[lx,306],[1952+1384,62],[1952+1617,62],[1952+1617,306]])put(F,pan(),fx(...p),1.6);
 {const g=new T.Group;put(g,box(82,27,.6,dark),[0,0],-1.6);put(g,k.screen(80.4*mm,25.4*mm,1200,(c,w,h,st)=>ID_LCD(c,w,h,st,id)),[0,0],1.1);const gl=k.frame(81*mm,26*mm,.5*mm,.35*mm,.4*mm,blk);put(g,gl,[0,0],1.2);put(F,g,LC);k.part('lcd',g,{zoom:6.5})}
 /* rubber keys */
 const cap=dim('#c6cbdd',.45),rim=k.mat(dim('#8a93b4',.45),{roughness:.5,envMapIntensity:.2}),capM=k.mat(cap,{roughness:.5,envMapIntensity:.15});
 const key=(pts,i,x,y,icon)=>{const g=new T.Group,P=q=>pts.map(([a,c])=>[a*q*mm,c*q*mm]);g.add(k.ext(k.shape(P(1)),1.6*mm,rim,.25*mm));put(g,k.ext(k.shape(P(.93)),2*mm,capM,.6*mm),[0,0],1);const z=3.05;for(const [q,c,s=0] of icon){const m=k.mesh(new T.ShapeGeometry(k.shape(q.map(p=>p.map(v=>v*mm)))),k.mat(c,{roughness:.6,envMapIntensity:.2}));m.castShadow=false;put(g,m,[0,0],z+s)}put(F,g,fx(1952+x,y),1.5);k.part(i,g,{zoom:4.6,press:1})};
 const f=8.09,arrow=[[0,46],[41,13],[41,-43],[0,-13],[-41,-43],[-41,13]].map(p=>p.map(v=>v/f)),tip=[[0,25],[17,-17],[0,-8],[-17,-17]].map(p=>p.map(v=>v/f)),rot=(p,a)=>p.map(([x,y])=>a==0?[x,y]:a==1?[-y,x]:a==2?[-x,-y]:[y,-x]);
 [['up',1502,92,0],['left',1408,186,1],['down',1502,279,2],['right',1596,186,3]].forEach(([i,x,y,a])=>{const q=rot(arrow,a),t=rot(tip,a);key(q.slice().reverse(),i,x,y,[[t.slice().reverse(),'#0b0c10']])});
 key([[0,49],[-49,0],[0,-49],[49,0]].map(p=>p.map(v=>v/f)),'ok',1502,186,[[[[-20,-1],[-14,5],[-5,-6],[16,17],[22,11],[-5,-19]].map(p=>p.map(v=>v/f)).reverse(),'#0b7a28']]);
 {const o=[...Array(8)].map((_,i)=>{const a=Math.PI/8+i*Math.PI/4;return[42*Math.cos(a)/f,42*Math.sin(a)/f]}),u=2.7,w=.62;key(o,'back',1407,281,[1,-1].map(d=>[[[-u-w,-(u-w)*1],[-u+w,-u-w],[u+w,u-w],[u-w,u+w]].map(([x,y])=>[x*d,y]).sort(()=>0),'#b01320',d>0?0:.01]).map(([p,c,s])=>[p[0][0]*p[1][1]-p[1][0]*p[0][1]>0?p:p.slice().reverse(),c,s]))}
 /* rack brackets: angle iron on the sides, three oval holes, and a handle on each */
 for(const s of [-1,1]){const g=new T.Group,w=28.8,x=s*(W/2+w/2);const p=plate(w,H-1.2,2,blk,[62,192,322].map(y=>[s*(w/2-6.6),(95-y/2)/4.047,9.4,6.9,3.4]),3,.3);put(g,p,[x,0],-1.6);
  put(g,box(2,H-1.2,52,blk),[s*(W/2+1),0],-26);for(const [y,z] of [[13,-14],[-13,-14],[13,-40],[-13,-40]]){const q=k.group(g,s*(W/2+2)*mm,y*mm,z*mm);q.rotation.y=s*Math.PI/2;q.add(pan())}
  const h=X=>s*(W/2+X),bar=new T.CatmullRomCurve3([[h(11.8),18.2,0],[h(11.8),18.2,18],[h(11.8),15,29],[h(11.8),7,33.5],[h(11.8),-7,33.5],[h(11.8),-15,29],[h(11.8),-18.2,18],[h(11.8),-18.2,0]].map(p=>new T.Vector3(...p.map(v=>v*mm))),false,'catmullrom',.35);
  const sh=new T.Shape;{const a=7*mm,c=2.9*mm,r=2.2*mm;sh.moveTo(-a+r,-c);sh.lineTo(a-r,-c);sh.absarc(a-r,-c+r,r,-Math.PI/2,0);sh.lineTo(a,c-r);sh.absarc(a-r,c-r,r,0,Math.PI/2);sh.lineTo(-a+r,c);sh.absarc(-a+r,c-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-c+r);sh.absarc(-a+r,-c+r,r,Math.PI,Math.PI*1.5)}
  g.add(k.mesh(new T.ExtrudeGeometry(sh,{steps:70,extrudePath:bar,curveSegments:5}),blk));for(const y of [-18.2,18.2])put(g,k.cyl(5.4*mm,1.2*mm,blk),[h(11.8),y],.3);F.add(g);k.part('ears',g,{zoom:7})}
 /* ---------- rear ---------- */
 const N=(X,Y)=>[(X/2-964)/4.536,(101-Y/2)/4.536],O=(u,v)=>N(1928+(380+u/2-949)*2.0425,202+(150+v/2-245)*2.0425),U=X=>X+1928,old=id!='receiver',G=9.072;
 const hole=(x,y,w,h,r)=>[...N(x,y),w/G,h/G,r],hs=[];
 for(let c=0;c<3;c++)for(let r=0;r<4;r++)if(c<2||r)hs.push(hole(848+76*c,[85,153,234,314][r],56,[40,60,60,60][r]));
 if(old){for(let c=0;c<9;c++)for(let r=0;r<6;r++)hs.push([...O(320+30.8*c,54+29*r),2.65,r?2.5:1.9]);for(let c=0;c<10;c++)for(let r=0;r<6;r++)hs.push([...O(1311+31*c,54+29*r),2.65,r?2.5:1.9])}
 else{for(let i=0;i<17;i++)hs.push(hole(1478+53.3*i,72,42,42));for(const y of [72,125,179,235,289])hs.push(hole(U(448),y,30,42));for(const y of [125,178,230]){hs.push(hole(1785,y,16,42));hs.push(hole(U(201),y,16,42))}}
 [[578,86,60,58],[555,164,104,60],[555,245,104,60],[545,322,88,52],[642,84,26,56],[640,168,25,62],[642,245,30,58],[652,320,40,64],...[762,923,1085,1248,1410].map(x=>[x,255,142,42]),...[...Array(old?7:12)].map((_,i)=>[722+81.3*i,328,60,56]),...(old?[[1365,328,165,46],[1556,328,180,46]]:[]),[1818,282,112,54],[1772,353,52,52],[1846,353,52,52]].forEach(([x,y,w,h])=>hs.push(hole(U(x),y,w,h)));
 for(const [x,y] of old?[688,848].flatMap(u=>[208,283].map(v=>O(u,v))):[1168,1336].flatMap(x=>[228,304].map(y=>N(x,y))))hs.push([x,y,13.6,6.5,.4]);
 const fanC=N(328,205);{const p=plate(W,H,1.4,steel,[...hs,[...fanC,37.6,37.6,16.6]],.35,.12);put(R,p,[0,0]);k.part('vents',p,{zoom:12})}
 put(R,box(W-6,H-4,.5,dark),[0,0],-24);
 /* lid lip */
 {const pts=[[10,4],[3848,4],[3848,34],[3600,34],[3590,52],[2020,52],[2010,28],[1355,28],[1345,48],[905,48],[880,28],[750,28],[735,42],[500,42],[470,20],[440,42],[215,42],[205,18],[10,18]].map(q=>N(...q).map(v=>v*mm)).reverse();put(R,k.ext(k.shape(pts),1*mm,steel,.15*mm),[0,0],1.3)}
 const rj=(w=16.6,h=12.6,flip)=>{const g=new T.Group,q=b.rj45(w*px,h*px);if(flip)q.rotation.z=Math.PI;g.add(q);return g};
 const tag=(t,p,w,h,sz,ic)=>{const g=new T.Group;put(g,rb(w,h,.25,.7,paper(),0),[0,0]);t.forEach(([s,x,y])=>{const q=k.text(s,{h:sz*mm,color:'#111416',w:700});put(g,q,[x,y],.45)});put(R,g,p,1.5);return g};
 const con=(i,o,p,zoom=5,z=1.3)=>{put(R,o,p,z);k.part(i,o,{zoom})};
 /* fan, plate and hub */
 {const g=new T.Group;const bl=[];for(let i=0;i<7;i++){const s=k.shape([[9.5,-3],[17.6,-7.5],[18.4,0],[17.4,6.2],[9.5,3.6]].map(p=>p.map(v=>v*mm))),e=new T.ExtrudeGeometry(s,{depth:.8*mm,bevelEnabled:false});e.rotateX(.35);e.rotateZ(i/7*Math.PI*2);bl.push([e,0,0,-6*mm])}g.add(b.merge(bl,b.body('#0e0f10',{roughness:.5})));put(g,k.cyl(11.4*mm,5*mm,dark),[0,0],-5);put(g,k.cyl(11.3*mm,.4*mm,paper()),[0,0],.4);
  for(const a of [0,1,2,3]){const s=box(9,1.5,1,steel);s.rotation.z=Math.PI/2*a+ (a%2?.12:-.12);const r=14.6;put(g,s,[Math.cos(s.rotation.z)*r,Math.sin(s.rotation.z)*r],0)}
  g.add(k.ring(19.2*mm,18.4*mm,1.7*mm,steel));put(R,g,fanC,0);k.part('fan',g,{zoom:7,el:.05});for(const p of [[182,60],[470,60],[182,348],[476,346],[107,208],[785,204]])put(R,pan(),N(...p),1.2);for(const p of [[103,70],[103,342]])put(R,b.hole(1.9*px),N(...p),1.5)}
 con('mains',b.iec(24.2*px,30.8*px),N(634,206),6);
 const post=()=>{const g=new T.Group;const n=new T.CylinderGeometry(2.7*mm,2.7*mm,4*mm,6);n.rotateX(Math.PI/2);put(g,k.mesh(n,chrome),[0,0],2);g.add(k.put(g,k.cyl(1.4*mm,4.1*mm,dark),0,0,0));return g};
 const dee=(w,h,n,rows,c,male)=>{const g=new T.Group,q=[[-w/2,h*.5],[w/2,h*.5],[w*.44,-h*.5],[-w*.44,-h*.5]].reverse(),S=z=>k.shape(q.map(p=>p.map(v=>v*z*mm)));put(g,rb(w+15,h+3.4,1,1,chrome),[0,0]);g.add(k.ext(S(1),6*mm,chrome,.5*mm));put(g,k.ext(S(.9),.6*mm,k.mat(dim(c,.4),{roughness:.6,envMapIntensity:.15}),0),[0,0],male?5.6:5.8);const l=[];rows.forEach((m,r)=>{for(let i=0;i<m;i++)l.push([(()=>{const e=new T.CylinderGeometry(.5*mm,.5*mm,(male?2:.3)*mm,10);e.rotateX(Math.PI/2);return e})(),(i-(m-1)/2+(rows.length==3&&r==1?-.35:0))*w*.155*(rows.length==3?1:.98)*mm,((rows.length-1)/2-r)*h*.26*mm,(male?6.6:6.45)*mm])});g.add(b.merge(l,male?k.mat('#d9b45a',{metalness:.8,roughness:.3}):dark));for(const x of [-1,1])put(g,post(),[x*(w/2+4.1),0],.8);return g};
 const vga=()=>dee(16.6,8.3,15,[5,5,5],'#1a4fd0');
 if(old){
  con('ipmi',rj(16,12),O(685,107));tag([['IPMI',0,0]],O(850,102),16.2,11.6,3.4);
  for(const u of [688,848])for(const v of [208,283])con('usb',usb(13.4,6.1),O(u,v),4.6,-2.4);
  con('ip1',rj(15.6,11.8),O(1010,265));con('ip2',rj(15.6,11.8),O(1175,265));tag([['IP1',-10.7,-.2],['IP2',8,-.2]],O(1095,148),35,11.6,3.5);
  con('serial',dee(18.4,8.6,9,[5,4],'#15171a',1),O(455,283));con('screen',vga(),O(1420,283));put(R,b.hole(2.3*px),O(1595,318),1.5);
 }else{
  con('ipmi',rj(16.4,12.2),N(1166,128));tag([['IPMI',0,-3.6]],N(1336,130),16.6,12,2.9);
  for(const [x,c] of [[1168,0],[1336,1]])for(const y of [228,304])con('usb',usb(13.2,6.4,c),N(x,y),4.6,-2.4);
  con('ip1',rj(14.2,11.8),N(1500,162));con('ip2',rj(14.2,11.8,1),N(1500,292));tag([['IP1',0,-2.6]],N(1684,165),13.8,11,3);tag([['IP2',0,-2.6]],N(1684,293),13.8,11,3);
  for(const [x,y,w] of [[1336,115,6],[1684,147,5.4],[1684,277,5.4]])put(R,k.frame(w*mm,4.6*mm,.15*mm,.28*mm,.5*mm,'#2b2f31'),N(x,y),1.8);
  con('screen',vga(),N(1960,152));
  {const g=new T.Group;put(g,rb(38,9.6,1,1,chrome),[0,0]);put(g,rb(24.4,8.8,6,2,chrome,.4),[0,0]);put(g,rb(23.2,7.6,.4,1.6,k.mat(dim('#efe9d6',.4),{roughness:.7,envMapIntensity:.15}),0),[0,0],5.8);const l=[];for(let i=0;i<8;i++)for(let j=0;j<3;j++)l.push([b.bx(1.15*px,1.15*px,.2*px),(i*1.95-10.2)*mm,(j-1)*2*mm,6.2*mm]);for(const [x,y] of [[-1.3,1.3],[1.3,1.3],[-1.3,-1.3],[1.3,-1.3]])l.push([b.bx(.9*px,.9*px,.2*px),(8.4+x)*mm,y*mm,6.2*mm]);l.push([b.bx(4.6*px,.5*px,.2*px),8.4*mm,0,6.2*mm]);g.add(b.merge(l,dark));for(const x of [-1,1])put(g,post(),[x*16.2,0],.8);con('screen',g,N(1958,296))}
  for(const y of [174,310]){const g=new T.Group,q=(z)=>k.shape([[-8.4,3.4],[8.4,3.4],[8.4,-1.4],[6.2,-3.4],[-6.2,-3.4],[-8.4,-1.4]].reverse().map(p=>p.map(v=>v*z*mm)));g.add(k.ext(q(1.06),4*mm,chrome,.3*mm));put(g,k.ext(q(.95),.4*mm,dark,0),[0,0],3.8);put(g,box(11.6,1.5,.8,'#2b2e30'),[0,.2],4);con('screen',g,N(U(318),y))}
  put(R,b.hole(2.3*px),N(U(455),335),1.5);
 }
 /* card slot: bracket plate, sockets, label */
 put(R,pan(),N(U(510),76),1.2);put(R,rb(2.6,13,.8,.3,k.mat(dim('#dfe2e3',.5),{metalness:.4,roughness:.5,envMapIntensity:.4})),N(U(685),152),1.3);
 {const card=rb(98,14.2,1,.4,k.mat(dim('#c4c0b8',.55),{metalness:.6,roughness:.45,envMapIntensity:.6}));put(R,card,N(U(1245),151),1.35);
  const y=id=='link'?148:150,xs=[945,1097,1252],nm={link:[null,'sdi','sdi'],router:['bbin','sdi','sdi'],receiver:['bbin','sdi','sdi']}[id];
  xs.forEach((x,i)=>{if(!nm[i]){put(R,k.ring(4.6*mm,4.35*mm,.2*mm,'#6a6f70'),N(U(x),y),2.35);return}const g=b.bncs([[0,0]],.8);con(nm[i],g,N(U(x),y),4.6,2.3)});
  if(id=='receiver'){tag([['BBin',-9.6,2.2],['SDI1',0,2.2],['SDI2',9.4,2.2]],N(U(1460),155),29.8,12,2.5).position.z=2.4*mm;for(const x of [-9.6,0,9])put(R,k.ring(2*mm,1.8*mm,.1*mm,'#55595b'),[N(U(1460),155)[0]+x,N(1,180)[1]],2.75)}
  else{const t=id=='router'?[['BBin',U(945)],['SDI1',U(1097)],['SDI2',U(1252)]]:[['SDI1',U(1097)],['SDI2',U(1252)]];t.forEach(([s,x])=>{tag([[s,0,0]],N(x,236),13.6,4.7,3.1).position.z=1.7*mm})
   put(R,k.frame(15*mm,5.6*mm,.15*mm,.25*mm,.8*mm,'#6a6f70'),N(U(1430),158),2.35);for(const x of [1330,1535])put(R,b.hole(1.4*px),N(U(x),158),2.4)}
  if(id=='receiver')put(R,b.hole(1.7*px),N(U(1614),178),2.4)}
 put(R,k.frame(7*mm,3.2*mm,.4*mm,.35*mm,.4*mm,steel),N(U(1590),256),1.3);
 /* black clip that holds the card */
 {const g=new T.Group;g.add(rb(18.6,17,7,2.4,blk,.6));put(g,rb(8,13,3,1,b.body('#1c1e20',{roughness:.45})),[-6,1.4],6.4);put(g,box(6.4,7,2.4,b.body('#25282b',{roughness:.5})),[4,-2.4],7);put(g,rb(9,6,5,1,blk),[3,-10.6],0);put(R,g,N(U(1805),130),1.3)}
};
