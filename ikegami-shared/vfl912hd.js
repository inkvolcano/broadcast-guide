/* Ikegami VFL912HD viewfinder (9 inch) on its stand, as drawn on pages 115 to 117 of the HDK-790GX manual (PDF pages).
   VFL912HD(k, B, H): B = BodyKit(...) in the HDK-790GX coordinates (x 0 = front plate, y 0 = underside of the camera, z towards the operator's left hand), H = { X, plateHole, toggle }.
   The front and side drawings differ by 3.5 mm in the height of the viewfinder; the heights here follow the side view.
   Registers: vf, vfscreen, vfhandle, tiltlock, heightlock, slidelock, panlock, vftally, vfkeys, vfknobs, vfmenu, vflights. */
window.VFL912HD=(k,B,H)=>{
 const {T,q,add,v3,sh,hole,ex,slab,rod,F,Rr,L,R,at,poly,tx,cy,bx,rb,ring,screw,hex,push,kn,S}=B,{X}=H;
 const C=k.mat('#0e1011',{roughness:.6}),C2=k.mat('#0a0b0c',{roughness:.7}),M=k.mat('#16191b',{roughness:.5,metalness:.25}),INK='#e6eaea',G=()=>new T.Group;
 const part=(id,l,o)=>l.forEach(x=>k.part(id,x,o));
 // housing
 {const l=[],r=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
  l.push(X(r(-116,116,306.5,453),339,356,C,7,2),X(r(-116,116,306.5,449),312,339,C,7,2.5));
  for(const s of [1,-1])l.push(slab([[318,310],[358,310],[358,443],[336,443],[321,440]],s>0?114:-130,s>0?130:-114,C,3,2));
  l.push(X(r(-32,32,324,453),307.5,312,C2,2,.8),X(r(-81,-32,396.5,424),309,312.5,C2,2,.6),X(r(-81,-33,324,396),310,312.5,C2,1,.5));
  const f=F(312);
  for(const s of [1,-1])for(const y of [438,430])for(let i=0;i<14;i++)at(f,bx(3,3.4,.5,'#030404'),[s*(45+i*4.4),y],0);
  for(const [z,y] of [[-80,449.5],[80,449.5]])at(F(339),screw(3),[z,y],0);at(F(309),screw(3),[-40,418],0);
  const cap=(z,y,rr)=>{const g=G();g.add(cy(rr,3,C2,{top:rr*q*.95}));at(f,g,[z,y],0);l.push(g)};cap(-97.5,375.5,10);cap(-97,328,14);{const g=rb(17,14,3,2,C2);at(f,g,[-107,353.5],0);l.push(g)}
  tx(f,'HD/SD\nSDI',[-109,385],3.2,.3,{c:INK});at(f,screw(2.6),[-92,356],0);
  for(let i=-6;i<7;i++)at(F(307.5),bx(2.4,9,.8,'#050606'),[i*4,394.5],0);
  part('vf',l,{zoom:14,n:[0,0,1]});
  const t=[X(r(-31,31,400.5,451.5),303.5,307.5,M,3,1)];part('vf',t);const w=G();at(F(303.5),w,[0,428],0);w.add(at(w,ex([[-25,-21],[25,-21],[25,21],[-25,21]],1.4,k.mat('#d9dcda',{roughness:.35}),3,.4),[0,0]));for(const z of [-27.5,27.5])at(F(303.5),screw(2.2),[z,426],0);k.part('vftally',w,{zoom:6})}
 // screen side
 {const f=Rr(356),bez=H.plateHole([[-116,306.5],[116,306.5],[116,453],[-116,453]],[[-100.5,314.5],[100.5,314.5],[100.5,435.5],[-100.5,435.5]],3,C,7,1.5);at(f,bez,[0,0],0);k.part('vf',bez);
  const sc=k.screen(200*q,120*q,900,(c,w,h)=>{c.fillStyle='#0a1013';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#16242b');g.addColorStop(1,'#0a1013');c.fillStyle=g;c.fillRect(0,0,w,h)});at(f,sc,[0,375],1);k.part('vfscreen',sc,{zoom:9});
  const st=G();at(f,st,[0,443.4],3);st.add(rb(100,6.4,.6,1,C2));for(const [s,z,d] of [['AWB OFF',37.5,-8.2],['GAIN',12.5,-5],['S/EXT',-12.5,5.6],['EFF',-37.5,4]]){at(st,cy(.8,.5,'#cfd4d2'),[-z,0],.6);tx(st,s,[-z-d,0],2.4,.8,{c:INK})}k.part('vflights',st,{zoom:5});
  for(const z of [92,57,-57,-92])at(f,screw(2.6),[z,445],3);
  const e=Rr(358);for(const [n,y] of [['MON',417],['MRK',398],['F1',379.5],['F2',361],['POWER',334]]){const b=push(3.6);at(e,b,[122,y],0);k.part('vfkeys',b,{press:.03,zoom:7});if(n=='POWER'){for(const z of [124,119])at(e,cy(.8,.4,'#cfd4d2'),[z,341.5],.1);tx(e,n,[122.5,324.6],2.3,.2,{c:INK})}else{at(e,cy(.8,.4,'#cfd4d2'),[122.4,y+9.2],.1);tx(e,n,[121.5,y+6.4],2.3,.2,{c:INK})}}
  tx(e,'VFL912HD',[-122,435],2.3,.2,{c:INK});
  for(const [n,y] of [['PEAK',412.5],['CONT',387.5],['BRIGHT',362.5]]){const g=G();g.add(push(3.3));const w=cy(5,8,M);w.rotation.x=0;at(e,g,[-121.5,y],0);const wh=rod(v3(350.5,y,-124),v3(350.5,y,-131.5),6.4,M);add(wh);k.part('vfknobs',g,{press:.03,zoom:7});k.part('vfknobs',wh,{turn:0});at(e,cy(.8,.4,'#cfd4d2'),[-118.5,y+11.3],.1);tx(e,n,[-123.4,y+10],2.3,.2,{c:INK})}
  {const w=rod(v3(350,333,-126),v3(350,333,-131.5),4.4,M);add(w);add(rod(v3(350,333,-131.5),v3(350,333,-133),2.6,S));k.part('vfmenu',w,{zoom:6,n:[0,0,1]});tx(e,'MENU',[-120.6,335.5],2.3,.2,{c:INK})}}
 // brackets, arms and pivots
 const arm=[[312.5,390,8],[342.5,390,8],[342.5,312,16],[320,264,14],[296,264,12],[295,288,8],[312.5,316,12]],brk=[[321.5,396,5],[321.5,430,6],[333.5,430,6],[333.5,396,5],[345,386,5],[347.5,372,4],[350,358,6],[342,349,2],[341,364,2],[314,364,2],[313,349,2],[305,358,6],[308,372,4],[311,386,5]],
  low=[[244.5,290,5],[333.5,290,3],[334,246,18],[300,244,14],[293,257,8],[270,272,8],[258,279.5,6],[244.5,279.5,5]],hd=[[330,334,2],[342,330,1],[380,320,1],[442,304,6],[441,291,6],[400,300,8],[386,307.5,6],[376,304.5,3],[342,312,1],[330,314,2]];
 for(const s of [1,-1]){const Z=(a,b)=>s>0?[a,b]:[-b,-a],f=s>0?L:R,l=[slab(brk,...Z(139,147),M,3,1),slab(arm,...Z(154,160),C,4,1.4),slab(low,...Z(147.5,153.5),C,5,1),slab([[300,262],[324,262],[324,290],[300,290]],...Z(122,147.5),M,2,1)];
  const g1=cy(13.4,7,M);at(f(160),g1,[307.5,275],0);l.push(g1);const g0=cy(14,7,M);at(f(147),g0,[327.5,375],0);const g2=cy(8,4,M);at(f(153.5),g2,[307.5,251.5],0);l.push(g2,g0);
  for(const [x,y] of [[307.5,278.5],[307.5,271.5]])at(f(167),hex(2.4),[x,y],0);for(const [x,y] of [[249,285],[269,285]])at(f(153.5),hex(3),[x,y],0);for(const y of [256.4,251.4])at(f(153.5),hex(1.9),[327.5,y],0);at(f(147),screw(3),[327.5,424],0);at(f(147),cy(1.3,.8,S),[327.5,415],0);
  const th=G();th.add(cy(5,6,M));at(th,bx(8.4,1.2,.4,'#050606'),[0,0],6);th.children[1].rotation.z=.4;at(f(147),th,[327.5,399],0);
  part('vf',l);
  const h=slab(hd,...Z(120.5,125.5),M,3,1);k.part('vfhandle',h);const c=slab([[322,308],[344,308],[344,322],[322,322]],...Z(125.5,139),M,3,1);part('vf',[c]);
  const cl=G();at(f(147.5),cl,[0,0],0);
  if(s>0){const d=cy(16.6,4,M);at(f(161.5),d,[327.5,375],0);const d2=cy(14,1.5,C);at(f(160),d2,[327.5,375],0);part('vf',[d,d2]);for(const x of [323,332])at(f(165.5),hex(2.6),[x,375],0);
   const kb=G();kb.add(cy(7,20,M));at(kb,cy(13.3,1.6,C),[0,0],19);at(kb,cy(12.6,2.6,M),[0,0],20.4);at(kb,cy(13.3,1.4,C),[0,0],22.8);const t=k.text('PULL\nUP DOWN\nFREE',{h:3*q,c:INK});at(kb,t,[0,0],24.4);t.rotation.z=.12;at(f(161),kb,[288.5,264],0);k.part('heightlock',kb,{press:-.3,zoom:6,n:[.2,.1,1]})}
  else{const kb=G();kb.add(cy(16.6,11,M));at(kb,ring(15,14.4,.3,'#3c4245'),[0,0],11);at(kb,cy(7.4,3,C),[0,0],11);const a=ex([[-5,-2,3],[5,-2,3],[3.4,38,3],[-3.4,38,3]],5,C,3,1);a.rotation.z=-.24;at(kb,a,[0,0],12.5);at(kb,hex(3),[0,0],17.6);const t1=tx(kb,'DRAG',[-9,8],3,11.2,{c:INK}),t2=tx(kb,'LOCK',[11,-1.4],3,11.2,{c:INK});t1.rotation.z=.75;t2.rotation.z=-1.35;at(f(161),kb,[327.5,375],0);k.part('tiltlock',kb,{zoom:7,n:[-.3,.1,1]})}}
 // handle across the rear
 {const l=[add(rod(v3(436,299,-121),v3(436,299,121),6,M))];for(const z of [-33,33])l.push(add(rod(v3(436,299,z-1.3),v3(436,299,z+1.3),6.8,C)));for(const s of [1,-1])for(const y of [302,296])at((s>0?L:R)(125.5),hex(1.8),[436,y],0);part('vfhandle',l,{zoom:12});}
 // cross members, cable clips
 {const l=[slab([[246,283.5],[334,283.5],[334,289.5],[246,289.5]],-147,147,C,1,.8),slab([[330,262],[334,262],[334,284],[330,284]],-122,122,M,1,.5),add(rod(v3(327,254,-147),v3(327,254,147),3.6,M)),add(rod(v3(327,254,-109),v3(327,254,109),4.8,C))];
  for(const z of [-21,21])l.push(add(rod(v3(327,254,z-15),v3(327,254,z+15),6,k.mat('#050606',{roughness:.9}))));
  for(const x of [255.5,270.5])for(const z of [-110,-40,40,110]){const g=k.mesh(new T.TorusGeometry(4.6*q,.8*q,8,20,Math.PI*1.45),M);g.rotation.z=Math.PI*.775+Math.PI;add(g).position.copy(v3(x+2,294,z))}
  l.push(add(rod(v3(296,294,-147),v3(296,294,-139),4,M)),add(rod(v3(296,294,139),v3(296,294,147),4,M)));part('vf',l)}
 // pan table and slide base
 {const l=[slab([[199.5,229,1],[305,229,1],[305,248,3],[199.5,248,3]],-70,66,C,3,1.4),slab([[200,248],[304,248],[304,251],[200,251]],-69,65,C2,1,.8)];const d=add(rod(v3(252.5,251,0),v3(252.5,262,0),34.5,C));l.push(d);l.push(add(rod(v3(300,251,0),v3(300,258,0),22,C)),slab([[288,256],[330,256],[330,263],[288,263]],-36,36,C,1,.6));part('vf',l);
  const p=[slab([[201,265,2],[212,263.6,1],[267,263.6,2],[267,274,2],[236,274,4],[201,267.6,3]],-16,16,M,2,1.2),slab([[201,254],[210,254],[210,266],[201,266]],-16,16,M,2,1.2),add(rod(v3(252,262,0),v3(252,264,0),9,S))];part('panlock',p,{zoom:8,az:-.4,el:.5});
  const s=G();at(L(66),s,[252.5,235.5],0);s.add(cy(4.2,16,M));at(s,ex([[-3.8,-3.5,3],[3.8,-3.5,3],[2.6,12,2.4],[-2.6,12,2.4]],7,M,2,.8),[0,0],8);at(s,screw(2.8),[0,0],15);k.part('slidelock',s,{zoom:5,n:[0,.1,1]});
  part('vf',[slab([[227,227.5],[277.5,227.5],[277.5,232],[227,232]],64,68.5,M,.5,.4)])}
};
