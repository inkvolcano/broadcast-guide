/* Panasonic AK-HVF70, 3D model. Scale: 1 unit = 30 mm. Built in millimetres.
   Shapes and places are measured on the drawings of the operating instructions (VQT4S56-1), pages 7 and 13: 243.5 x 212 x 172 mm with the hood.
   Colours and surfaces come from the maker's photos. x to the right as you look at the screen, y up from the lowest point, z towards you, 0 where the hood meets the housing. */
window.HVF70_BUILD=k=>{
 const N=!!window.HVF75_SIM; /* the AK-HVF75 guide uses this model too: same housing, other lamps, power button and screen */
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,STEEL,GOLD,skin,rc,rb,rect,holed,G,tx,lz}=t,PI=Math.PI;
 const BODY=rough('#0f1012','body',{roughness:.62,metalness:.1,envMapIntensity:.4}),HOOD=rough('#121316','hood',{roughness:.7,metalness:.05,envMapIntensity:.35}),YOKE=rough('#111214','yoke',{roughness:.55,metalness:.15,envMapIntensity:.42}),PANEL=mt('#0a0a0c',{roughness:.5,metalness:.1,envMapIntensity:.4}),KN=mt('#0b0b0d',{roughness:.65,envMapIntensity:.35}),SEAM=mt('#020203',{roughness:1,envMapIntensity:0}),GL=mt('#08080a',{roughness:.22,metalness:.1,envMapIntensity:.55}),W='#e9eceb',WHT=mt('#e9eceb',{roughness:.6}),PL=mt('#8d9092',{roughness:.4,metalness:.75});
 const cap=(c,o)=>{const m=mt(c,{roughness:.4,envMapIntensity:.4,emissive:'#000000',...o});m.name='cap';return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(0,-3.5,.4);k.scene.add(M);
 const lit={},reg=(n,o)=>o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[n]??=[]).push([m.material,m.material.color.clone()])}),glow=(n,c,e,i)=>{for(const [m,b] of lit[n]||[]){if(c){m.color.set(c).convertSRGBToLinear();m.emissive.set(e).convertSRGBToLinear();m.emissiveIntensity=i}else{m.color.copy(b);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const X=u=>(u-709.5)/3.277,Y=v=>(1624-v)/3.222,Zs=u=>(1538-u)/3.27,part=(id,o,p={})=>k.part(id,o,p),put=(o,u,v,z,g=M)=>k.put(g,o,X(u),Y(v),z);
 const P=L=>rc(L.map(([u,v,r])=>[X(u),Y(v),r||0]),8),ccw=p=>T.ShapeUtils.isClockWise(p.map(q=>new T.Vector2(...q)))?p.reverse():p;
 const ext=(L,z0,z1,m,b=.5,holes=[],g=M)=>{const s=k.shape(ccw(P(L)));for(const h of holes)s.holes.push(new T.Path(ccw(P(h)).reverse().map(q=>new T.Vector2(...q))));const o=k.ext(s,z1-z0,m,b);k.put(g,o,0,0,z0);return o};
 const box=(u0,v0,u1,v1,r=0)=>[[u0,v1,r],[u1,v1,r],[u1,v0,r],[u0,v0,r]];
 /* shape drawn in the side view, [depth px, height px], running from x0 to x1 */
 const side=(L,x0,x1,m,b=.3,g=M)=>{const s=k.shape(ccw(rc(L.map(([u,v,r])=>[Zs(u),Y(v),r||0]),6))),o=k.ext(s,x1-x0,m,b);o.rotation.y=-PI/2;k.put(g,o,x1,0,0);return o};

 /* ================= housing ================= */
 const up=box(401,941,1018,1369.5).map((q,i)=>[...q.slice(0,2),i>1?10:.6]),full=box(401,941,1018,1456).map((q,i)=>[...q.slice(0,2),i>1?10:7.5]);
 ext(up,-10,0,BODY,.4,[box(440,995,982,1319,2)]);ext(full,-39.8,-9.6,BODY,.8);
 /* raised frame round the screen: the hood slides over it */
 {const g=new T.Group;ext(box(422,964,999,1344,4),-.5,3.4,BODY,.3,[box(443,998,979,1316,2.2)],g);ext(box(429,971.5,992,1338,3),3.2,4.25,GL,.2,[box(443,998,979,1316,2.2)],g);
  const r=(a,z)=>{const q=P(a).map(([x,y])=>[x,y,z]);return q};g.add(skin([r(box(443,998,979,1316,2.2),4.2),r(box(461,1010,961,1304,.5),1.4)],mt('#0b0b0d',{roughness:.5,envMapIntensity:.4}),{ring:true,lim:.6}));k.put(M,g,0,0,0);part('frame',g,{zoom:9,at:[X(711),Y(1330),4]})}
 const scr=k.screen(152.4,N?90.9:90.6,N?1280:1024,(c,w,h,st)=>(N?HVF75_DRAW:HVF70_DRAW)(c,w,h,st&&'D'in st?st.D:{on:true}));part('screen',put(G([scr]),711,1157,1.5),{zoom:9});
 /* tally and EXT lamps */
 const pod=(u0,v0,u1,v1)=>{const g=G([k.frame((u1-u0)/3.277,(v1-v0)/3.222,.12,.3,1.4,mt('#3a3c40',{roughness:.6}))]);put(g,(u0+u1)/2,(v0+v1)/2,4.35)};if(!N){pod(607,974,811,993);pod(607,1318,812,1336);pod(514,1317,588,1336)}
 const lamp=(u,v,txt)=>{const g=G([rb(8.4,2.9,.5,.15,cap('#b9bfc0'),.1)]);if(txt)k.put(g,tx(txt,2.7,{color:'#1a1b1d'}),0,0,.56);return put(g,u,v,4.3)};
 for(const v of [983.7,1327])for(const [u,id] of [[647,'redtally'],[711,'greentally'],[776,'redtally']]){const o=lamp(u,v);part(id,o,{zoom:7,n:[0,-.3,1]});reg(id,o)}
 if(N){const o=lamp(551,983.7);part('assign',o,{zoom:7,n:[0,-.3,1]});reg('assign',o);for(const v of [983.7,1327]){const o=lamp(866,v);part('yellowtally',o,{zoom:7,n:[0,-.3,1]});reg('yellowtally',o)}}
 {const o=lamp(551,1327,'EXT');part('ext',o,{zoom:4.5});reg('ext',o)}

 /* ================= control strip ================= */
 const Z=-8.75;ext([[411,1445,5.5],[1008,1445,5.5],[1008,1371,.5],[411,1371,.5]],-9.7,Z,PANEL,.1);
 const lab=(s,u,v,h=2.5)=>put(tx(s,h,{color:W}),u,v,Z+.05);
 if(N)lab('ADJ',561.5,1389,2.1);else{lab('OFF',446,1379,2.5);lab('ON',502,1379,2.5)}lab('POWER',474,1439);lab('MENU',540,1439);lab('SELECT',591.5,1439);lab('F1',656.5,1439);lab('F2',709.5,1439);lab('F3',761.5,1439);lab('BRIGHT',825.5,1439);lab('CONTRAST',890,1439);lab('PEAKING',956,1439);
 for(const u of [825.5,891,957])for(const s of [-13,13])put(k.cyl(.75,.06,WHT),u+s,1428,Z);put(rect(4.6,.3,.05,WHT),561,1407,Z);
 if(!N){const st=(w,h)=>{const o=[],q=(w-h)/2;for(let i=0;i<=20;i++){const a=PI/2+PI*i/20;o.push([-q+Math.cos(a)*h/2,Math.sin(a)*h/2])}for(let i=0;i<=20;i++){const a=-PI/2+PI*i/20;o.push([q+Math.cos(a)*h/2,Math.sin(a)*h/2])}return o},ho=(a,b,d)=>holed(st(...a),[st(...b)],d,KN),fl=(a,d,m)=>k.ext(k.shape(st(...a)),d,m,.03);const g=G([ho([22.3,13.8],[20.2,11.7],1.7)],[fl([20.4,11.9],.2,SEAM)],[ho([18,10.2],[8.4,4.4],1.3)],[fl([8.6,4.6],.3,SEAM)]);const kn=G([rb(4.4,3.2,1.9,1.55,KN,.25)],[k.cyl(.75,.08,WHT),-.2,0,1.9]);k.put(g,kn,-1.3,0,.3);k.screens.push(st=>{kn.position.x=st?.on===false?-1.3:1.3});part('power',put(g,473.5,1407,Z),{zoom:5})}
 for(const [id,u,v] of N?[['plamp',472.5,1377],['adj',561.6,1377]]:[['plamp',516,1379.5]]){const o=put(G([k.ring(1.15,.85,.3,SEAM)],[k.cyl(.85,.5,cap('#22402b'))]),u,v,Z);part(id,o,{zoom:4});reg(id,o)}
 for(const [id,u] of [...(N?[['power',472.5]]:[]),['menu',539],['f1',656],['f2',709],['f3',761]])part(id,put(G([k.ring(4.5,3.9,.7,SEAM)],[lz([[3.75,0],[3.75,1.4],[3.3,1.9],[2.6,1.75],[.001,1.35]],KN,.9)]),u,1407,Z),{press:.7,zoom:4.2});
 const knob=(R,r)=>{const g=new T.Group,n=28;g.add(lz([[R,0],[R,1.6],[R-.6,2.4],[r+.2,2.8],[r+.1,3],[r,11],[r-.7,11.55],[.001,11.55]],KN,.85));for(let i=0;i<n;i++){const a=i/n*2*PI,b=k.box(.5,.45,7.2,KN);b.rotation.z=a;k.put(g,b,Math.cos(a)*r,Math.sin(a)*r,6.8)}k.put(g,rect(.5,r*.62,.08,WHT),0,r*.58,11.54);return g};
 part('select',put(knob(7,5.1),592,1407,Z),{press:.8,zoom:4.5});for(const [id,u] of [['bright',825.5],['contrast',891],['peaking',957]])part(id,put(knob(6.1,4.5),u,1407,Z),{zoom:4.5});

 /* ================= grips ================= */
 {const L=[[403,965],[347,965,10],[319,1003,8],[319,1138,4],[325,1157,4],[363,1213,5],[380,1223,3],[403,1223]],H=[[403,1014],[368,1014,1.5],[368,1132,.5],[397,1182,.5],[403,1182]];
  for(const s of [0,1]){const f=q=>s?[2*709.5-q[0],q[1],q[2]]:q,g=new T.Group,pts=[...L,...[...H].reverse()].map(f);ext(pts,-32.6,-21.3,YOKE,.9,[],g);ext(pts,-21.1,-9.6,YOKE,.9,[],g);k.put(M,g,0,0,0);part('grip',g,{zoom:9,at:[(s?1:-1)*108,Y(1094),-21],n:[s?.6:-.6,.1,1]})}}

 /* ================= yoke with tilt lock ================= */
 const zp=-19.6,yp=Y(1290),ax=(p,m,x,d=1)=>{const o=lz(p,m,.88);o.rotation.y=d*PI/2;k.put(M,o,x,yp,zp);return o};
 {const g=new T.Group,L=[[349,1352],[349,1527,11],[1071,1527,11],[1071,1413,3],[1051,1373,3],[1051,1290],[1031,1290],[1031,1455,1],[1015,1468,1],[404,1468,1],[388,1455,1],[388,1352]];ext(L,-29.8,-9.7,YOKE,.9,[],g);
  k.put(g,rect(196,.35,.1,SEAM),0,Y(1487),-9.72);
  k.put(M,g,0,0,0);
  const q=G([k.frame(44.6,3.9,.06,.25,1.2,WHT)],[tx('FRICTION',2.5,{color:W}),-9.4,0,.02],[tx('−',2.6,{color:W}),5,0,.02],[tx('+',2.9,{color:W}),19.7,0,.02]);{const c=[];for(let i=0;i<=16;i++){const a=(i/16-.5)*1.1;c.push([Math.sin(a)*8.6,Math.cos(a)*8.6-8])}for(let i=0;i<16;i++){const [a,b]=[c[i],c[i+1]],l=rect(Math.hypot(b[0]-a[0],b[1]-a[1])+.05,.35,.05,WHT);l.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);k.put(q,l,12.3+(a[0]+b[0])/2,(a[1]+b[1])/2,0)}for(const s of [-1,1]){const h=k.ext(k.shape(s>0?[[0,-.75],[2.1,-.1],[.35,.75]]:[[0,-.75],[-.35,.75],[-2.1,-.1]]),.05,WHT,0);k.put(q,h,12.3+s*4.2,-.75,0)}}
  put(q,744,1478,-9.68);part('yoke',g,{zoom:11,at:[-60,Y(1500),-9]})}
 /* left pivot cap, from the housing to the outside */
 ax([[17.6,0],[17.6,1.5],[19,2],[19,12.2],[16,15.9],[.001,15.9]],YOKE,X(388)-.2,-1);ax([[13.6,0],[13.6,.12],[.001,.12]],mt('#0c0d0f',{roughness:.5}),X(336),-1);
 {const u=X(1018);ax([[17.6,0],[17.6,3.6],[18.6,4],[18.6,8.3],[15,10.1],[15,12]],YOKE,u);const g=new T.Group;g.add(lz([[15.2,0],[18.3,.4],[18.3,15.6],[16.8,17.2],[.001,17.2]],KN,.88));const n=20;for(let i=0;i<n;i++){const a=i/n*2*PI,b=k.rbox(3.4,1.5,12.6,.5,KN,.25);b.rotation.z=a;k.put(g,b,Math.cos(a)*16.85,Math.sin(a)*16.85,3)}
  k.put(g,k.ring(12.9,12.5,.08,SEAM),0,0,17.18);t.arcTx(g,'TILT LOCK',9,195,2.7,17.26,{color:W});for(let i=0;i<14;i++){const a=(128-i*5)*PI/180,b=rect(.95,.4,.06,WHT);b.rotation.z=a-PI/2;k.put(g,b,Math.cos(a)*9.6,Math.sin(a)*9.6,17.2)}{const a=59*PI/180,h=k.ext(k.shape([[-1.4,-.9],[1.4,0],[-1.4,.9]]),.06,WHT,0);h.rotation.z=a-PI/2;k.put(g,h,Math.cos(a)*9.6,Math.sin(a)*9.6,17.2)}
  g.rotation.y=PI/2;part('tilt',k.put(M,g,u+11.6,yp,zp),{n:[1,.12,.45],zoom:7})}

 /* ================= swivel and camera mount ================= */
 {const y0=Y(1536),y1=Y(1481),d=t.lathe([[.001,y1],[28,y1],[30,y1-2],[30,y0+2.6],[28.8,y0+2.5],[28.8,y0]],YOKE,PI/2,PI*1.5);k.put(M,d,0,0,-34);k.put(M,k.box(60,y1-y0-2.6,5,YOKE),0,(y1+y0+2.6)/2-1,-31.6);
  const f=G([lz([[6.1,0],[6.1,12.6],[5.3,13.4],[.001,13.4]],KN,.88)]);for(let i=0;i<24;i++){const a=i/24*2*PI,b=k.box(.5,.55,9.5,KN);b.rotation.z=a;k.put(f,b,Math.cos(a)*6.1,Math.sin(a)*6.1,7.4)}part('friction',put(f,779,1509,-9.7),{zoom:5})}
 const S=new T.Group;M.add(S);
 side([[1571,1528],[1571,1537],[1565,1543],[1558,1607],[1643,1572],[1655,1550],[1794,1550],[1794,1536],[1747,1536],[1747,1528]],-29.9,29.9,YOKE,.4,S);side([[1562,1605],[1562,1622,1],[1644,1622,.5],[1644,1562],[1600,1584]],-22.4,22.4,YOKE,.4,S);
 part('mount',S,{zoom:8,n:[.3,-.35,-1],at:[0,Y(1560),-40]});
 {const sh=k.shape([[-26.3,0],[26.3,0],[22.6,4.6],[-22.6,4.6]]),o=k.ext(sh,(1785-1657)/3.27,YOKE,.3);part('wedge',k.put(M,o,0,Y(1565.5),Zs(1785)),{n:[.3,-.6,-1],zoom:7})}
 {const g=new T.Group;g.rotation.y=PI;const o=[[-12.4,4.1,2.2],[12.4,4.1,2.2],[10.7,-4.1,2],[-10.7,-4.1,2]],i=o.map(([x,y,r])=>[x*.93,y*.84,r]);g.add(rb(39.4,10.6,1.8,1.4,PL,.2));k.put(g,holed(o,[i],4.6,PL),0,0,1.8);k.put(g,k.ext(k.shape(rc(i)),.5,mt('#0c0c0e',{roughness:.7}),.02),0,0,1.8);
  /* pins with a signal in the pin table (AK-HVF70 page 13, AK-HVF75 page 35); pin 1 at the top left as in the drawing there */
  for(const p of [1,2,3,...(N?[4]:[]),5,6,7,9,11,12,13,14,15,17,19,20,...(N?[]:[23]),24,25,26]){const r=p<11?0:p<20?1:2,j=p-[1,11,20][r];k.put(g,k.cyl(.38,3.6,GOLD,{seg:12}),(j-(r==1?4:4.5))*2.15,(1-r)*2,2.2)}
  for(const s of [-1,1])k.put(g,G([k.cyl(2.35,4.7,STEEL,{seg:6})],[k.cyl(1.2,.06,DEEP),0,0,4.7]),s*16.3,0,1.8);part('conn',k.put(M,g,0,Y(1593),Zs(1644)),{n:[.25,-.2,-1],zoom:5})}

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;M.add(R);const rx=u=>(u-645.5)/2.888,ry=v=>Y(941)-(v-131)/2.888,ad=(o,u,v,z)=>k.put(R,o,rx(u),ry(v),z),C=39.8;
 for(const u of [398,891])for(const v of [165,511])ad(G([k.ring(4.4,4.05,.12,BODY)],[k.cyl(4.05,.1,SEAM)],[k.ring(2.6,1.3,.16,mt('#26282c',{metalness:.6,roughness:.4}))]),u,v,C);
 ad(rb(73.8,ry(131)-ry(297),.14,4,SEAM,.02),644.5,214,C+.01);
 {const g=new T.Group,m=cap('#e6e6e1',{roughness:.45}),h=ry(134)-ry(292),L=rc([[-35,-h/2,5],[35,-h/2,5],[35,h/2,1],[-35,h/2,1]]);g.add(k.ext(k.shape(L),3.5,m,.5));k.put(g,k.rbox(70,3.2,19.2,1,m,.5),0,h/2-.15,-15.9);k.put(M,k.box(73.8,.1,17.2,SEAM),X(709.5),Y(941)+.02,-31.4);
  for(const s of [-1,1])k.put(g,rb(3.3,8.3,.2,.2,mt('#d3d3ce'),.05),s*16.2,0,3.5);k.put(g,rb(29.8,29.8,.3,.3,mt('#f1f1ec',{roughness:.35}),.05),0,0,3.5);k.put(g,k.ext(k.shape([[.2,-12.3],[4.9,-12.3],[4.9,12.3],[.3,12.3],[-6.4,8.5],[-6.4,4.1],[.2,7]]),.08,mt('#121316',{roughness:.6}),0),0,0,3.8);part('uptally',ad(g,644.5,213,C),{n:[0,.12,1],zoom:7});reg('up',g)}

 /* ================= hood ================= */
 {const HG=new T.Group,yT=Y(942),yB=Y(1370),w=X(1013)-X(706.5),path=(d,r)=>{const o=[],n=36;for(let i=0;i<=n;i++)o.push([-w+d,yB+(yT-9.5-yB)*i/n]);for(let i=1;i<9;i++){const a=PI-i/9*PI/2;o.push([-w+d+r+Math.cos(a)*r,yT-d-r+Math.sin(a)*r])}for(let i=0;i<=8;i++)o.push([(-w+d+r)*(1-i/4),yT-d]);for(let i=1;i<9;i++){const a=PI/2-i/9*PI/2;o.push([w-d-r+Math.cos(a)*r,yT-d-r+Math.sin(a)*r])}for(let i=0;i<=n;i++)o.push([w-d,yT-9.5-(yT-9.5-yB)*i/n]);return o};
  const E=rc([[Zs(1238),Y(943)],[Zs(1238),Y(1102),14],[Zs(1464),Y(1370),16],[Zs(1538),Y(1370)]],10),ze=y=>{if(y>=E[0][1])return E[0][0];for(let i=1;i<E.length;i++)if(y>=E[i][1]-1e-6){const [a,b]=[E[i-1],E[i]],q=(a[1]-b[1])||1;return b[0]+(a[0]-b[0])*(y-b[1])/q}return E.at(-2)[0]};
  const A=path(0,9.6),B=path(2.2,7.6),fz=([x,y])=>Math.max(y<=yB+.01?Zs(1480):0,ze(y));
  const a0=A.map(([x,y])=>[x,y,.1]),a1=A.map(p=>[...p,fz(p)]),b1=B.map((p,i)=>[...p,fz(A[i])]),b0=B.map(([x,y])=>[x,y,.1]);
  for(const r of [[a0,a1],[a1,b1],[b1,b0],[b0,a0]])HG.add(skin(r,HOOD,{lim:.9}));for(const i of [0,A.length-1])HG.add(skin([[a0[i],a1[i]],[b0[i],b1[i]]],HOOD));
  M.add(HG);part('hood',HG,{zoom:12,n:[-.4,.3,1],at:[0,Y(1000),80]});k.extra('nohood',HG,true)}

 const RED=['#d21d16','#ff1a10',.7],GRN=['#0f9d45','#00d050',.5];
 const show=st=>{const on=st?.on!==false;const f=st?.fb??1,q=a=>[a[0],a[1],a[2]*f];glow('plamp',...((st?.pl??on)?GRN:[]));glow('redtally',...(st?.tr?q(RED):[]));glow('greentally',...(st?.tg?q(GRN):[]));glow('ext',...(st?.ext?q(['#ffffff','#ffffff',.6]):[]));if(N){glow('adj',...(st?.adj?GRN:[]));glow('yellowtally',...(st?.ty?q(['#d9b400','#ffd000',.6]):[]));glow('assign',...(st?.as?q(['#ffffff','#ffffff',.6]):[]))}glow('up',...(st?.up?['#ffffff','#fff6e4',st.up>1?.75:.3]:[]))};
 k.screens.push(show);show({on:true});
};
