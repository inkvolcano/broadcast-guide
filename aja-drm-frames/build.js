/* AJA DRM2-Plus, DRM2 and DRM-R1 frames, 3D models in mm (1 unit = 45 mm). Front plates: every slot measured in the straight pictures (DRM2-Plus manual p. 6, DRM2 manual p. 6, AJA's photo of the DRM).
   Inside: DRM2-Plus manual p. 4, 13, 18 and 21, DRM2 manual p. 4, 5 and 16, DRM-R1 manual p. 6 and 8. Total sizes from the specifications. */
window.DRM_BUILD=id=>k=>{
 const T=k.T,s=1/45,P=AJAParts(k,s),{put,rb,cy,bx,rg,HOLE,NI,NI2,rr,flat}=P,u=P.u,R=id=='r1',PL=id=='plus',H=R?88.1:132.6,DP=R?228.6:PL?439.4:381,F=DP/2,B=-F,BW=433,root=k.group(null,0,0,0),G=()=>new T.Group;
 const ALU=k.mat('#7d8184',{metalness:.65,roughness:.42}),AL2=k.mat('#878b8e',{metalness:.6,roughness:.45}),GRY=P.paint(R?'#4a4a49':'#4a4742',.55),BLK=P.dk('#141517',.6),part=(i,o,q={})=>k.part(i,o,q);
 const oval=(x,y,w=10.4,h=6.6)=>rr(w,h,h/2-.05,x,y),rot=(o,ax,a)=>{o.rotation[ax]=a;const g=G();g.add(o);return g};
 const holes=(pts,r)=>{const g=G();g.add(P.holes(pts,r));return g};
 // ---- chassis: floor, sides, ears, lips
 const cs=G();root.add(cs);const fl=-H/2;
 put(cs,rb(BW-3,DP-2,1.5,1,ALU,0),0,0,0);{const f=cs.children[0];f.rotation.x=-Math.PI/2;f.position.set(0,u(fl),0)}
 for(const q of [-1,1]){const w=bx(1.5,H,DP-1,ALU);put(cs,w,q*(BW/2-.75),0,0);
  const ys=R?[H/2-6.5,-H/2+6.5]:[H/2-6,H/2-21.5,-H/2+23,-H/2+7],e=P.holed(rr(25.5,H,1.5),ys.map(y=>oval(q*-1.5,y)),2,ALU,.2);put(cs,e,q*(241.3-12.7),0,F-2);
  if(PL)for(const y of [29.8,-16.5])put(cs,rg(2.4,1.4,.1,NI2),q*(241.3-17),y,F+.02)}
 put(cs,bx(BW-3,R?8:11,1.5,ALU),0,fl+(R?4:5.5),F-3);put(cs,bx(BW-3,R?8:13,1.5,ALU),0,fl+(R?4:6.5),B+1);
 // ---- power supply at the left
 const pw=R?43:PL?36:31,ph=R?H-3:PL?H-4:84,pd=R?DP-12:PL?DP-8:DP-30,px=R?-193.5:PL?-196.5:-189.3,pz=F-(PL||R?6:9)-pd,ps=G();root.add(ps);const py=fl+1+ph/2;
 put(ps,rb(pw,ph,pd,1,AL2,.3),px,py,pz);
 {const pit=R?6.6:PL?6.2:6.6,n=Math.floor((pd-34)/pit),m=Math.floor((ph-14)/pit),t=Math.floor((pw-7)/pit),S=[],U=[],X=[];for(let i=0;i<n;i++){for(let j=0;j<m;j++)S.push([(i-(n-1)/2)*pit,(j-(m-1)/2)*pit]);for(let j=0;j<t;j++)U.push([(j-(t-1)/2)*pit,(i-(n-1)/2)*pit])}
  const a=holes(S,1.9);a.rotation.y=Math.PI/2;put(ps,a,px+pw/2+.06,py,pz+pd/2-(R?0:10));const b=holes(U,1.9);b.rotation.x=-Math.PI/2;put(ps,b,px,py+ph/2+.06,pz+pd/2);
  if(R){for(let i=0;i<10;i++)for(let j=0;j<5;j++)X.push([(j-2)*6.6,-i*5.9+19]);put(ps,holes(X,1.9),px,py,pz+pd+.06)}
  if(id=='drm2'){for(let i=0;i<7;i++)for(let j=0;j<3;j++)X.push([(j-1)*7.1,14-i*7]);put(ps,holes(X,2.3),px,py,pz+pd+.06);const Y=[];for(let i=0;i<4;i++)for(let j=0;j<3;j++)Y.push([(j-1)*7.1,-9.5-i*7]);const c=holes(Y,2.3);c.rotation.y=Math.PI;put(ps,c,px,py,pz-.06)}}
 part('ps',ps,{zoom:9});
 // mains sockets at the back
 const iec=()=>{const g=G(),o=[[-13.5,-10],[13.5,-10],[13.5,10],[-13.5,10]];g.add(P.holed(rr(30,22.6,1.5),[rr(24.6,17,3)],2,BLK,.3));put(g,rb(24.8,17.2,.2,3,HOLE),0,0,.1);for(const [x,y] of [[-7,-2],[0,3],[7,-2]])put(g,bx(1.6,4.6,1.6,NI),x,y,.3);const w=G();g.rotation.z=Math.PI/2;w.add(g);w.rotation.y=Math.PI;return w};
 const ac2=G();if(!R){const y1=py+ph/2-(PL?25:29);part('ac',put(ps,iec(),px,y1,pz),{zoom:5});if(PL){put(ac2,iec(),0,0,0);part('ac2',put(root,ac2,px,y1-40,pz),{zoom:5});const c=rb(24,32,.3,.6,ALU,0);c.name='';const w=G();w.add(c);w.rotation.y=Math.PI;put(root,w,px,y1-40,pz-.02);const l=P.outline(24,32,.6,0,0,.3);l.material=P.ink('#55585a');put(w,l,0,0,.34)}}
 // lights
 const lamps=[],lamp=(i,q,y,r,c)=>{const g=G(),m=P.ink(c);lamps.push([m,q]);g.add(rg(r+2.2,r-.6,2.4,NI));g.add(flat(cy(r,2.2,m)));const b=new T.Mesh(new T.SphereGeometry(u(r),24,12),m);b.scale.z=.55;flat(b);put(g,b,0,0,2.1);part(i,put(root,g,R?-199:-191.5,y,pz+pd),{zoom:4})};
 if(R)lamp('led','p1',35.5,4.6,'#0f7a55');else if(PL){lamp('led','p1',29.8,3.1,'#bfe4ff');lamp('led2','p2',-34.4,3.1,'#bfe4ff')}else lamp('led','p1',6.9,3.1,'#bfe4ff');
 // ---- slots
 const N=12,pit=R?31.4:PL?29.6:29.8,x0=R?-152.7:PL?-142:-151,X=i=>x0+i*pit,base=fl+1.5;
 if(R){const f=G(),L=[],V=[];for(let i=0;i<12;i++){L.push([X(i),75],[X(i),i%2?-30:-9]);}for(let i=0;i<6;i++)for(const q of [-1,1])for(const z of [48,14])V.push([X(i*2)+pit/2+q*7.6,z]);
  // raised guides on the floor, as drawn on p. 8
  for(const [x,z] of L){const b=rb(20,7,2.4,3.4,AL2,.6);b.rotation.x=-Math.PI/2;put(f,b,x,base,-z)}for(const [x,z] of V){const b=rb(6,19,2.4,2.9,AL2,.6);b.rotation.x=-Math.PI/2;put(f,b,x,base,-z)}for(let i=0;i<6;i++){const h=cy(2,.2,HOLE);h.rotation.x=-Math.PI/2;put(f,h,X(i*2)+pit/2,base,-31)}root.add(f);part('car',f,{zoom:9})}
 else{const c=G(),bl=PL?330:285,zf=F-24,hp=PL?112:100,pwid=74,ST=k.mat('#94989b',{metalness:.7,roughness:.36});root.add(c);
  for(let i=0;i<N;i++){const g=G(),b=rb(27.6,bl,1.5,2.5,ST,.2);b.rotation.x=-Math.PI/2;put(g,b,0,0,-bl/2);
   const v=P.holed(rr(pwid,hp,1.5),[rr(3.2,hp-22,1.55,-pwid/2+12,2),rr(3.2,hp-22,1.55,pwid/2-12,2)],1.5,ST,.15);v.rotation.y=Math.PI/2;put(g,v,-14.6,hp/2+1,-120);
   const n=G();n.add(cy(4.6,5,NI));put(n,cy(6.2,7,NI),0,0,4.6);for(let a=0;a<18;a++){const e=bx(.5,.8,6.4,NI2);const h=G();put(h,e,6.1,0,8.1);h.rotation.z=a*Math.PI/9;n.add(h)}n.rotation.x=-Math.PI/2;put(g,n,0,1.5,-13);const q=cy(3,.2,HOLE);q.rotation.x=-Math.PI/2;put(g,q,0,1.5,-bl+14);put(c,g,X(i),base,zf);
   const h=cy(2.6,.2,HOLE);h.rotation.x=-Math.PI/2;put(cs,h,X(i),fl+1.5,B+16)}
  part('car',c,{zoom:11})}
 part('case',cs,{zoom:14});
 // ---- cables: bundle from the white plug on the supply, along the front
 {const h=G();root.add(h);const cab=(pts,r,c)=>{const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p.map(u)))),30,u(r),7);return k.mesh(g,P.dk(c,.5))},A=R?['#7a4a35','#1f5d96']:PL?['#b0533a','#14305e']:['#5a3a30','#1e4a8c'],sx=px+pw/2,wy=R?fl+14:PL?fl+48:fl+38,wz=F-34;
  if(!R)put(h,rb(22,30,20,1,k.mat('#e6e4d8',{roughness:.5}),.4),sx+10,wy,wz-10);
  const con=(x,z,a)=>{const g=G();g.add(cy(4.2,9,BLK));put(g,cy(6.4,15,BLK,{seg:12}),0,0,9);put(g,cy(5.6,9,BLK),0,0,24);g.rotation.y=a;put(h,g,x,fl+(R?10:12),z)};
  for(let i=0;i<N+(R?0:1);i++){const e=i>11?-118:X(i)+(R?6:9),j=i%4*1.5,z=R?F-20-j:F-19-j;for(const q of [0,1])h.add(cab([[sx+(R?1:20),wy-8+i*1.3,wz-3-q*3],[sx+(R?14:44),fl+(R?8:26)+j,z-4],...(e>sx+90?[[(sx+e)/2,fl+9+j,z],[e-22,fl+9+j,z]]:[]),[e,fl+13,z-(R?16:8)-q*2]],1,A[q]));con(e,R?F-46-(i%2?0:12):F-42-(i%3)*3,(i%2?.35:-.35))}
  part('harn',h,{zoom:9,...(R?{}:{at:[u(sx+14),u(wy),u(wz+1)]})})}
 // ---- faceplate with every slot measured
 const door=G(),hx=PL?-224:0,inn=G();put(root,door,hx,0,F+(PL?1:.4));put(door,inn,-hx,0,0);
 const shape=()=>{if(R){const a=241,b=42.5,c=-42.7;return [[-a+15.5,c],[a-15.5,c],[a-15.5,c+12.5],[a,c+12.5],[a,b],[-a,b],[-a,c+12.5],[-a+15.5,c+12.5]]}
  if(PL){const l=-223.9,r=217.8,t=66.4,e=22;return [[l,-t],[r,-t],[r,-t+8],[r+6,-t+14],[e+217.3,-t+14],[241,-t+16],[241,t-14.5],[e+217.3,t-12.5],[r+6,t-12.5],[r,t-6],[r,t],[l,t],[l,36],[l-13,36],[l-13,-36],[l,-36]]}
  const a=241.3,b=224.8,t=64.3;return [[-b,-t],[b,-t],[b,-t+7],[b+5,-t+12],[a,-t+12],[a,t-12],[b+5,t-12],[b,t-7],[b,t],[-b,t],[-b,t-7],[-b-5,t-12],[-a,t-12],[-a,-t+12],[-b-5,-t+12],[-b,-t+7]]};
 const slots=DRM_PLATES[R?'r1':PL?'p2':'d2'].flatMap(([y,L])=>Array.from({length:L.length/2},(_,i)=>{const a=L[2*i],b=L[2*i+1],h=R?3.4:3;return rr(b-a,h,R?.8:.3,(a+b)/2,y)})),circ=(x,y,r)=>rr(2*r,2*r,r-.02,x,y);
 const fx=PL?[[236,43.8],[236,-45]].map(([x,y])=>circ(x,y,3.2)):R?[oval(-232,37.6,9.4,5.8),oval(232,37.6,9.4,5.8)]:[[-231.6,44.2],[231.4,44.7],[-231.3,-43],[231.4,-42.7]].map(([x,y])=>oval(x,y,9.4,5.8));
 const lh=R?[circ(-199,35.5,5.4)]:PL?[circ(-191.5,32.2,7),circ(-191.5,-32.1,7)]:[circ(-191.5,6.2,6.6)];
 const scr=R?[]:PL?[[-159.4,42.4],[-88.7,42.4]].concat([[-65.6,42.4],[5.1,42.4],[28.5,42.4],[99.5,42.4],[122.9,42.4],[193.6,42.4]]):[[-158.4,41],[-86.7,41],[-63.3,41],[7.4,41],[30.5,41],[101.4,41],[124.7,41],[196,41]],sy=PL?-28.8:-28.7;
 inn.add(P.holed(shape(),[...slots,...fx,...lh],PL?1.6:2,GRY,.25));
 if(PL){put(inn,rot(bx(441.7,14,1.5,GRY),'x',0),-3,65.7,-7.4);inn.children[1].children[0].rotation.x=Math.PI/2;const b=bx(441.7,14,1.5,GRY);b.rotation.x=Math.PI/2;put(inn,b,-3,-65.7,-7.4);for(const y of [35.8,-20.5])put(inn,P.screw(3.6,.8,'#8d8a84'),-228.6,y>0?28.5:-28.5,1.6);const p=cy(2,70,NI2);p.rotation.x=Math.PI/2;put(door,p,-1,35,-1)}
 for(const [x,y] of scr)for(const yy of [y,sy]){const g=G();g.add(cy(4.6,.5,k.mat('#8b8780',{metalness:.6,roughness:.4})));put(g,cy(1.5,.1,HOLE,{seg:6}),0,0,.5);put(inn,g,x,yy,PL?1.6:2)}
 const pr=(t,x,y,h)=>{const o=P.text(t,h,{color:'#eceae4',w:700}),g=G();g.add(o);put(inn,flat(g),x,y,PL?1.72:2.12)};
 if(R)pr('POWER',-186,35.4,2.9);else if(PL){pr('PWR 1',-209.8,31.4,4.1);pr('PWR 2',-209.2,-31.8,4.1)}else pr('POWER',-209,6.4,3.5);
 part('plate',inn,{zoom:R?9:12,press:0,at:R?[u(150),u(-34),u(2)]:[u(-hx*0+100),u(PL?-7:-6),u(2)]});
 // four 80 mm fans on the back of the active faceplate
 const fans=G(),spin=[];if(!R){inn.add(fans);for(const i of [0,2,4,6]){const x=(scr[i][0]+scr[i+1][0])/2,y=(scr[0][1]+sy)/2,g=G();const c=P.holed(rr(80,80,4),[rr(75,75,37.4)],25,BLK,.5);g.add(c);put(g,cy(18,20,P.dk('#1c1d1f',.5)),0,0,3);const w=G();for(let a=0;a<7;a++){const b=rb(19,15,1.4,3,P.dk('#202124',.5),.2);b.rotation.x=.55;const h=G();put(h,b,27,0,12);h.rotation.z=a*Math.PI*2/7;w.add(h)}g.add(w);
   const wire=k.mat('#c9c6b8',{metalness:.85,roughness:.3});for(const r of [12,19,26,33,39]){const t=k.mesh(new T.TorusGeometry(u(r),u(.8),6,40),wire);put(g,t,0,0,-2)}for(const a of [Math.PI/4,-Math.PI/4]){const b=cy(.9,101,wire,{seg:8});b.rotation.x=Math.PI/2;const h=G();put(h,b,0,50.5,-3);h.rotation.z=a;g.add(h)}for(const a of [-1,1])for(const b of [-1,1])put(g,cy(3,5,NI),a*35.7,b*35.7,-5);put(fans,g,x,y,-25.4)}
  part('fans',fans,{zoom:9})}
 // ---- the chosen converters: plain blocks of the size in AJA's chart
 const cv=G();root.add(cv);const DARK=P.paint('#4b4a48',.6),lab=(o,g,x,y,z)=>{const t=P.text(o.n,5.6,{color:'#f0f0ec',w:700}),w=G();w.add(t);w.rotation.z=Math.PI/2;const b=new T.Box3().setFromObject(t),L=(b.max.x-b.min.x)/s;if(L>o.h-8)t.scale.multiplyScalar((o.h-8)/L);put(g,flat(w),x,y,z)};
 part('conv',cv,{zoom:8,at:[0,u(fl+50),u(R?28:F-60)]});if(R){const e=G();root.add(e);part('brk',e,{zoom:6,at:[u(X(0)+pit/2),u(fl+56),u(-31)]})}
 const draw=L=>{while(cv.children.length){const o=cv.children.pop();o.parent=null;o.traverse(m=>m.geometry?.dispose())}for(const o of L){const g=G(),zc=R?-31:F-144,x=o.sp==2&&!R?X(o.s)+(o.t-25)/2:X(o.s)+(R?0:.3),y=base+(R?3:2)+o.y+o.h/2;put(g,rb(o.t,o.h-.6,o.l,1.4,DARK,.3),0,0,-o.l/2);lab(o,g,0,0,o.l/2+.1);put(cv,g,x,y,zc);
   if(R&&o.br){const m=o.br==2,xs=m?X(o.s)+pit/2:X(o.s)-pit/2,top=o.h+4,so=cy(3.4,top,NI,{seg:6}),w=G();so.rotation.x=-Math.PI/2;put(w,so,xs,base,-31);const b=rb(m?62:44,30,1.6,2,AL2,.2);b.rotation.x=-Math.PI/2;put(w,b,m?xs:xs+13,base+top,-31);for(const q of m?[-1,1]:[1]){const e=bx(1.6,9,30,AL2);put(w,e,(m?xs:xs+13)+q*(m?30.2:21.2),base+top-4,-31)}if(m)for(const q of [-1,1]){const f=rb(9,7,1.6,3,NI,.3);f.rotation.z=q*.6;put(w,f,xs+q*5,base+top+8,-32)}else{const c=cy(3.4,2,NI);c.rotation.x=-Math.PI/2;put(w,c,xs,base+top+1.6,-31)}cv.add(w);w.traverse(m=>m.userData.part='brk');continue}}
  cv.traverse(m=>{if(!m.userData.part)m.userData.part='conv';if(m.isMesh&&!m.userData.ink){m.castShadow=true;m.receiveShadow=true}})};
 let was='';root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const C=(c,m)=>m.color.set(c).convertSRGBToLinear();for(const [m,q] of lamps)C(R?'#23b07c':q=='p2'&&!st.red?'#5c656c':'#bfe4ff',m);
  if(PL){door.rotation.y=st.door?-1.95:0;ac2.visible=!!st.red}else{const o=!!st.door;door.rotation.x=o?-Math.PI/2:0;door.position.set(0,u(o?fl+(R?3:st.act===false?3:33):0),u(o?F+(R?70:95):F+.4))}fans.visible=st.act!==false;
  const j=JSON.stringify(st.c||[]);if(j!=was){was=j;draw(st.c||[])}}));
};
