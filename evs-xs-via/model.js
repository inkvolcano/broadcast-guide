/* EVS XS-VIA, 6U server. Scale: u = 0.02 units per mm.
   Sizes: dimension drawings in the XS-VIA technical reference 21.3, pages 4 and 5 (482.6 wide over the ears, 445 body, 265.9 high, 675 deep, 691.75 with the power supply handles).
   Rear panel: measured from the square-on drawing on page 37 (kept here as px of that drawing, see P). Front: proportions of the XT-VIA (same dimension drawings), look from the photo on EVS's XS-VIA product page.
   Connector shapes and finish: EVS's rear panel photos. */
window.XSmodel=(k,model)=>{
 const T=k.T,u=.02,ip=model!='sdi',HH=132.95,ZF=336,ZE=282,ZR=-339;   // mm: half height, front edge, ears, rear edge
 const root=k.group(null,0,0,0);
 const grey=k.mat('#85878a',{roughness:.62,metalness:.15,envMapIntensity:.4}),sheet=k.mat('#7c8080',{roughness:.5,metalness:.3,envMapIntensity:.4}),blue=k.mat('#151617',{roughness:.6,metalness:.15,envMapIntensity:.2}),blk=k.mat('#0b0c0d',{roughness:.6,metalness:.1,envMapIntensity:.2}),zinc=k.mat('#6b6962',{roughness:.45,metalness:.55,envMapIntensity:.5}),steel=k.mat('#9da2a4',{roughness:.3,metalness:.8,envMapIntensity:.8}),gold=k.mat('#a87719',{roughness:.3,metalness:.75}),dark=k.mat('#050506',{roughness:.7,metalness:0,envMapIntensity:.1});
 const rb=(w,h,d,r,m,b)=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=6;i++){const t=(a+i*15)*Math.PI/180;p.push([x*(w/2-r)+Math.cos(t)*r,y*(h/2-r)+Math.sin(t)*r])}});return k.plate(p,d,m,b)};
 const box=(w,h,d,m,x,y,z,p=root)=>k.put(p,k.box(w*u,h*u,d*u,m),x*u,y*u,z*u);
 /* one mesh per finish, so that 60 connectors stay light */
 const merge=g=>{const out=new T.Group,by={};g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),keep=[];
  g.traverse(o=>{if(!o.isMesh)return;if(o.userData.ink){keep.push(o);return}const met=o.material.metalness>.5?1:0,b=by[met]??={p:[],n:[],c:[],m:o.material};const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)),P=q.attributes.position.array,N=q.attributes.normal.array,c=o.material.color;for(let i=0;i<P.length;i++){b.p.push(P[i]);b.n.push(N[i])}for(let i=0;i<P.length/3;i++)b.c.push(c.r,c.g,c.b)});
  for(const met in by){const b=by[met],q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(b.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));q.setAttribute('color',new T.Float32BufferAttribute(b.c,3));const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:met==1?.32:.6,metalness:met==1?.75:.1,envMapIntensity:met==1?.9:.3}));m.castShadow=m.receiveShadow=true;out.add(m)}
  for(const o of keep){const m=inv.clone().multiply(o.matrixWorld);out.add(o);m.decompose(o.position,o.quaternion,o.scale)}return out};
 const art=(w,h,px,draw,m={})=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.1,envMapIntensity:.35,...m}));o.receiveShadow=true;return o};

 /* ---- chassis: open at the back ---- */
 const L=ZE-ZR,zc=(ZE+ZR)/2,B=445/2;
 {const s=1.6;k.part('case',box(445,s,L,sheet,0,HH-s/2,zc));k.part('case',box(445,s,L,sheet,0,-HH+s/2,zc));
  /* perforated sides: 203 to 584 mm from the rear edge, 20 mm from the top */
  const side=art(L,265.9,1552,(g,W,H)=>{const q=W/L;g.fillStyle='#84888a';g.fillRect(0,0,W,H);g.fillStyle='#17191a';const r=2.3*q,st=6.1*q;let j=0;for(let y=20*q+r;y<246*q;y+=st*.866,j++)for(let x=203*q+r+(j%2?st/2:0);x<584*q;x+=st){g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
  const lp=box(1.6,265.9,L,sheet,-B+.8,0,zc),rp=box(1.6,265.9,L,sheet,B-.8,0,zc);k.part('vents',lp);k.part('vents',rp);
  const F=k.face(root,'front',(-B-.15)*u,0,zc*u),R=k.face(root,'rear',(B+.15)*u,0,zc*u);k.part('vents',k.put(F,side,0,0,0),{zoom:17});const s2=side.clone();s2.material=side.material.clone();s2.geometry=side.geometry.clone();const uv=s2.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));k.part('vents',k.put(R,s2,0,0,0),{zoom:17})}

 /* ---- front ---- */
 {const F=k.group(root,0,0,0);
  /* rack ears with four holes each: 465 apart, 5.95 / 31.75 / 190.5 / 31.75 */
  for(const s of [-1,1]){const w=17.8,sh=k.shape([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]].map(p=>p.map(v=>v*u)));for(const y of [-127,-95.25,95.25,127]){const h=new T.Path;const a=3.3,b=1.7;h.absarc((s*(232.5-232.4)-b)*u,y*u,a*u,Math.PI/2,Math.PI*1.5);h.absarc((s*.1+b)*u,y*u,a*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}k.part('ears',k.put(F,k.ext(sh,2.5*u,sheet,0),s*232.4*u,0,(ZE-2.5)*u),{zoom:12})}
  /* side handles: 54 deep, slot 26 x 209 mm */
  for(const s of [-1,1]){const D=54,p=[];const r=8;p.push([0,-HH],[D-r,-HH]);for(let i=1;i<=6;i++){const a=-90+i*15;p.push([D-r+Math.cos(a*Math.PI/180)*r,-HH+r+Math.sin(a*Math.PI/180)*r])}for(let i=0;i<=6;i++){const a=i*15;p.push([D-r+Math.cos(a*Math.PI/180)*r,HH-r+Math.sin(a*Math.PI/180)*r])}p.push([0,HH]);
   const sh=k.shape(p.map(q=>q.map(v=>v*u))),h=new T.Path,cx=(D-6.8-13)*u,R=13*u;h.absarc(cx,(HH-28-13)*u,R,0,Math.PI);h.absarc(cx,(-HH+30+13)*u,R,Math.PI,Math.PI*2);sh.holes.push(h);
   const m=k.ext(sh,7.5*u,grey,.012);m.rotation.y=-Math.PI/2;const g=new T.Group;g.add(m);k.part('handles',k.put(F,g,(s<0?-216:223.5)*u,0,ZE*u),{zoom:12,az:s*.5})}
  /* door */
  const door=art(420,184,1680,(g,W,H)=>{const q=W/420;g.fillStyle='#1f2021';g.fillRect(0,0,W,H);const X=mm=>(mm+210)*q,Y=mm=>(77.6-mm)*q;g.fillStyle='#b9bbbd';g.fillRect(X(-210),Y(-74),q*28,q*15);g.beginPath();g.arc(X(-172),Y(-81.5),q*11.5,0,7);g.fillStyle='#1f2021';g.fill();g.lineWidth=q*.8;g.strokeStyle='#b9bbbd';g.stroke();for(let i=0;i<4;i++){g.fillStyle='#b9bbbd';g.beginPath();const x=-156+i*6;g.moveTo(X(x+5),Y(-74));g.lineTo(X(x+8.4),Y(-74));g.lineTo(X(x+2.4),Y(-89));g.lineTo(X(x-1),Y(-89));g.fill()}g.font=`700 ${q*11}px "Barlow Semi Condensed",Arial`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1f2021';g.fillText('XS',X(-197),Y(-82));g.fillStyle='#b9bbbd';g.font=`600 ${q*8}px "Barlow Semi Condensed",Arial`;g.fillText('VIA',X(-172),Y(-82))},{roughness:.5,metalness:.2});
  const dg=new T.Group;k.put(dg,k.box(430*u,232*u,6*u,blue),0,10*u,-3.2*u);k.put(dg,door,0,(-14.4)*u,.02);k.part('door',k.put(F,dg,0,0,300*u),{zoom:15});
  /* vent row in the shadow of the top cover */
  for(let i=0;i<46;i++)box(4,2.6,.6,dark,-155+i*6.9,99,300.2,F);
  /* top cover, cut away in the middle */
  const tc=k.plate([[-215.8,HH-.5],[215.8,HH-.5],[215.8,77.6],[168.5,77.6],[153.5,101.6],[-154.7,101.6],[-169,77.6],[-215.8,77.6]].map(p=>p.map(v=>v*u)),24*u,grey,.03);k.part('door',k.put(F,tc,0,0,305*u));box(431.6,2,24,grey,0,HH-1.2,294,F);
  /* bar along the bottom */
  const br=k.cyl(11.5*u,431*u,blue,{seg:40});br.rotation.y=Math.PI/2;br.position.x=-215.5*u;const bg=new T.Group;bg.add(br);k.put(bg,k.box(431*u,21*u,20*u,k.mat('#0c0c0d',{roughness:.9,metalness:0,envMapIntensity:.05})),0,-1.5*u,-10*u);k.part('door',k.put(F,bg,0,-119*u,318*u));
  /* power switch */
  const pw=new T.Group;pw.add(rb(22*u,30*u,2.5*u,2*u,blk,.006));const rk=rb(16*u,24*u,6*u,1.5*u,k.mat('#141517',{roughness:.4}),.012);const rg=new T.Group;rg.add(rk);k.put(rg,k.ring(2.2*u,1.5*u,.004,'#e9ebeb'),0,6.5*u,6*u);k.put(rg,k.box(1*u,4.6*u,.004,'#e9ebeb'),0,-6.5*u,6*u);rg.rotation.x=.12;k.put(pw,rg,0,0,2*u);k.part('power',k.put(F,pw,192.5*u,-74.5*u,300*u+.022),{zoom:7})}

 box(441,262,2,sheet,0,0,ZR+32);
 /* ---- rear: px of the drawing on page 37 ---- */
 const RZ=-(ZR+24),R=k.face(root,'right',0,0,-RZ*u),P=(x,y)=>[(x-896.5)*.2858,(617.5-y)*.2919];   // panel sits 24 mm inside the edge
 const at=(o,x,y,z=0)=>{const [a,b]=P(x,y);return k.put(R,o,a*u,b*u,z*u)};
 const rect=(x0,y0,x1,y1)=>[(x1-x0)*.2858,(y1-y0)*.2919,(x0+x1)/2,(y0+y1)/2];
 const BL='#16307f',OR='#c24c0e',GR='#0a5c33',PL='#a4a8a8';
 const pen=(g,x0,y0,q)=>{const X=x=>(x-x0)*q,Y=y=>(y-y0)*q*1.0213;return {r:(a,b,c,d,f)=>{g.fillStyle=f;g.fillRect(X(a),Y(b),(c-a)*q,(d-b)*q*1.0213)},b:(a,b,c,d,w=1.6)=>{g.strokeStyle='#0a0a0a';g.lineWidth=w*q;g.strokeRect(X(a),Y(b),(c-a)*q,(d-b)*q*1.0213)},t:(s,x,y,h=13,f='#0a0a0a',al='center',w=600)=>{g.font=`${w} ${h*q*1.18}px "Barlow Semi Condensed","Arial Narrow",Arial`;g.fillStyle=f;g.textAlign=al;g.textBaseline='middle';g.fillText(s,X(x),Y(y)+q,String(s).length*h*q*.54+4)},v:(s,x,y,d)=>{g.save();g.translate(X(x),Y(y));g.rotate(d*Math.PI/2);g.font=`600 ${12*q}px "Barlow Semi Condensed",Arial`;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0);g.restore()},c:(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(X(x),Y(y),r*q,0,7);g.fill()}}};
 {/* printed connector panel, 118 to 1053 */
  const [w,h,cx,cy]=rect(118,162,1053,1073);
  const pl=art(w,h,2300,(g,W,H)=>{const q=W/935,d=pen(g,118,162,q);g.fillStyle=PL;g.fillRect(0,0,W,H);
   for(const y of [558,784])d.r(118,y,1053,y+1.4,'#8b8f90');
   d.r(137,177,731,193,'#c9cbcb');d.b(137,177,731,193);d.t('MONITORING',434,185);d.r(137,193,731,279,GR);
   for(let i=0;i<8;i++){const x=145+73.3*i;d.t('MODULE '+(i+1),181.5+73.3*i,207,12.5);if(i)d.r(x-1,193,x+1,279,'#063')}d.b(137,193,731,279);
   d.r(737,178,1034,193,BL);d.t('XNet-Via',884,185.5,13,'#fff');d.b(737,178,1034,279);['A1','A2','B1','B2'].forEach((n,i)=>{d.t(n,768+73*i,201);if(i)d.r(731.5+73.3*i,193,733+73.3*i,279,'#0a0a0a');d.c(743+73.3*i,258,4,'#8fd12c')});
   const mod=(x,y,b,n,right)=>{d.r(x,y,x+435,y+14,'#c9cbcb');d.b(x,y,x+435,y+14,1);const Y0=y+14;for(const [i,l] of [[0,'A'],[1,'B']]){const a=x+i*146.6;d.r(a,Y0,a+73.3,b,'#060606');d.r(a+73.3,Y0,a+146.6,b,BL);d.t('IN',a+36,y+7,12.5);d.t(l,a+73,y+7,13,OR);d.t('OUT',a+110,y+7,12.5)}
    for(const [i,l] of [[0,'C'],[1,'D']]){const a=x+293.2+i*73.3;d.r(a,Y0,a+36,b,'#060606');d.r(a+36,Y0,a+73,b,BL);d.t('IN',a+13,y+7,12.5);d.t(l,a+33,y+7,13,OR);d.t('OUT',a+57,y+7,12.5);d.r(a-1,y,a+1,b,'#0a0a0a');if(ip)d.c(a+11,y+63,4,'#8fd12c')}
    d.r(x+146,y,x+148,b,'#0a0a0a');const o=right?x+435:x-13;d.r(o,y,o+13,b,OR);d.v('MODULE '+n,o+6.5,(y+b)/2,-1)};
   [[285,372,1],[374.5,461,3],[464,556,5]].forEach(([y,b,n])=>{mod(150,y,b,n,0);mod(585,y,b,n+1,1)});mod(585,565,654,8,1);
   d.r(137,565,438,579,BL);d.t('MADI [A3X]',287,572,13,'#fff');d.b(137,565,438,653);['I1','O1','I2','O2'].forEach((n,i)=>{d.t(n,157+73.3*i,590);if(i)d.r(144.5+73.3*i,579,146+73.3*i,653,'#0a0a0a')});
   d.r(137,666,1033,681,BL);d.t('DIGITAL AUDIO INPUTS',361,673.5,13,'#fff');d.t('DIGITAL AUDIO OUTPUTS',809,673.5,13,'#fff');d.b(137,666,1033,765);d.r(584,666,586,765,'#0a0a0a');[[261,'1/2 3/4 5/6 7/8'],[480,'9/10 11/12 13/14 15/16'],[693,'1/2 3/4 5/6 7/8'],[907,'9/10 11/12 13/14 15/16']].forEach(([x,t])=>d.t(t,x,695,12.5));
   [[139,396,'RS422 (CONTROL)',238,'#0a0a0a'],[399,641,'GPI',519,'#0a0a0a'],[643,816,'RS232',729,'#0a0a0a'],[819,1033,'XNet[2]',925,BL]].forEach(([a,b,t,x,f])=>{d.r(a,786,b,800,f);d.t(t,x,793,13,'#fff')});d.b(139,786,1033,950);d.r(396,786,398,862,'#0a0a0a');d.r(396,860,1033,862,'#0a0a0a');d.r(641,786,643,950,'#0a0a0a');d.r(816,786,818,950,'#0a0a0a');d.r(137,918,440,952,PL);d.r(139,917,440,919,'#0a0a0a');
   [[440,641,'RS422 (CONTROL)',540],[643,752,'PC LAN',697],[754,816,'EVS LNK',785],[819,1033,'CONSOLE',925]].forEach(([a,b,t,x])=>{d.r(a,936,b,950,'#0a0a0a');d.t(t,x,943,12.5,'#fff')});
   [[157,806.5,1],[283,806.5,2],[157,868,3],[283,868,4],[409,869,5],[535,869,6]].forEach(([x,y,n])=>d.t(n,x,y));d.t('IN',841,849);d.t('OUT',928,849);d.t('1',674,927);d.t('2',729,927);d.t('VGA',879,927);d.t('KEYBOARD',985,927);
   d.r(139,926,343,940,'#0a0a0a');d.t('TIMECODE',240,933,13,'#fff');d.b(139,926,343,1058);d.r(348,926,432,940,'#0a0a0a');d.t('REF VIDEO',390,933,13,'#fff');d.b(348,926,432,1058);d.t('IN',226,951);d.t('OUT',326,951);d.t('IN',417,953);d.t('OUT',362,1043)});
  k.put(R,k.box(w*u,h*u,2*u,sheet),(cx-896.5)*.2858*u,(617.5-cy)*.2919*u,-1.1*u);at(pl,cx,cy,.05);}
 for(const [x,ys] of [[128,[217,365,510,600,766,820,972]],[1042,[217,365,510,600,766,820,930]]])for(const y of ys)at(merge((()=>{const g=new T.Group;g.add(k.cyl(3.2*u,2.4*u,steel,{seg:20}));k.put(g,k.cyl(1.6*u,.1*u,dark,{seg:6}),0,0,2.4*u);return g})()),x,y);

 /* connectors */
 const bnc=m=>{const g=new T.Group;g.add(k.cyl(9.2*u,1.6*u,m,{seg:6}));g.add(k.cyl(7.4*u,3*u,m));g.add(k.tube(5.6*u,5.6*u,4.4*u,14.5*u,m));k.put(g,k.cyl(4.4*u,.2*u,'#e6dcc4'),0,0,7*u);k.put(g,k.cyl(2.2*u,4*u,'#efe9da'),0,0,7*u);k.put(g,k.cyl(.8*u,5*u,dark),0,0,7*u);for(const s of [-1,1])k.put(g,k.cyl(1*u,2.2*u,m,{seg:12}),s*5.4*u,0,9.6*u).rotation.y=s*Math.PI/2;return merge(g)};
 const sfp=scr=>{const g=new T.Group;g.add(k.frame(15.6*u,11.2*u,3*u,1.1*u,.4*u,steel));g.add(k.box(13.6*u,9.4*u,.2*u,dark));if(scr){k.put(g,k.ring(3.6*u,2*u,2*u,steel),0,-10.6*u,0);k.put(g,k.cyl(2*u,.3*u,dark),0,-10.6*u,0)}return merge(g)};
 const ds=(n,W,male,rows=2)=>{const g=new T.Group,h=10,s=1.5,q=(w,hh)=>[[-w/2,hh/2],[-w/2+s,-hh/2],[w/2-s,-hh/2],[w/2,hh/2]].map(p=>p.map(v=>v*u));g.add(rb((W+13)*u,11*u,1*u,2*u,steel,.004));g.add(k.plate(q(W,h),5*u,steel,.012));k.put(g,k.plate(q(W-1.8,h-1.8),.4*u,male?'#3a3d40':'#101113',0),0,0,4.8*u);let i=0;const c=rows==3?[5,5,5]:[Math.ceil(n/2),Math.floor(n/2)];c.forEach((m,r)=>{for(let j=0;j<m;j++)k.put(g,k.cyl(.62*u,(male?1.6:.15)*u,male?gold:dark,{seg:8}),((j-(m-1)/2)*(rows==3?2.3:2.77)+(rows==3&&r==1?.8:0))*u,(rows==3?(1-r)*2.3:(r?-1.5:1.5))*u,5.15*u)});for(const x of [-1,1])k.put(g,k.cyl(2.6*u,4.6*u,steel,{seg:6}),x*(W/2+4.6)*u,0,0);return merge(g)};
 const rj=()=>{const g=new T.Group;g.add(k.frame(15.6*u,14*u,2.5*u,1.6*u,.6*u,steel));g.add(k.box(12.6*u,11*u,.2*u,dark));for(let i=0;i<8;i++)k.put(g,k.box(.5*u,2.6*u,.2*u,gold),(i-3.5)*1.1*u,3.4*u,.25*u);return merge(g)};
 const xlr=(male,r=12.6)=>{const g=new T.Group;g.add(k.ring(r*u,(r-1.7)*u,2.4*u,steel));g.add(k.cyl((r-1.6)*u,.3*u,'#121314'));if(male){k.put(g,k.ring((r-1.7)*u,(r-3)*u,1.4*u,'#0a0a0b'),0,0,0)}else{k.put(g,k.cyl((r-3.2)*u,2*u,'#1d1f21'),0,0,.2*u);k.put(g,rb(9*u,6*u,3*u,1*u,steel,.006),0,(r+.6)*u,0)}for(const a of male?[150,30,270]:[150,30,270]){const t=a*Math.PI/180;k.put(g,k.cyl(1.2*u,(male?4:.2)*u,male?gold:dark,{seg:14}),Math.cos(t)*5*u,(Math.sin(t)*5+.6)*u,(male?.3:2.2)*u)}for(const s of [-1,1])k.put(g,k.cyl(2.6*u,.9*u,steel,{seg:18}),s*r*.8*u,-s*r*.95*u,0);return merge(g)};
 for(let i=0;i<8;i++)k.part('mon',at(bnc(gold),181.5+73.3*i,247),{zoom:8});
 [['xa1',768],['xa2',841],['xb1',914],['xb2',987]].forEach(([id,x])=>k.part(id=='xa1'?'xnetvia':id=='xb1'?'proxy':'xspare',at(sfp(1),x,231),{zoom:7}));
 const row=(id,y,x0)=>{[['ina',31],['outa',105],['inb',178],['outb',251]].forEach(([c,x])=>k.part(id=='mv'?(c[0]=='i'?'mvin':'mvout'):c,at(bnc(gold),x0+x,y),{zoom:9}));for(const x of [324,398])k.part(id=='mv'?'mvcd':ip?'sfpcd':'sdicd',at(ip?sfp(1):bnc(gold),x0+x,ip?y-15:y),{zoom:9})};
 for(const y of [336,427,516]){row('m',y,150);row('m',y,590)}row('mv',616,590);
 for(let i=0;i<4;i++)k.part(i%2?'madiout':'madiin',at(bnc(steel),181.5+73.3*i,616),{zoom:7});
 [[261,0,'aesin'],[480,0,'aesin'],[693,1,'aesout'],[907,1,'aesout']].forEach(([x,m,id])=>k.part(id,at(ds(15,26,m),x,726),{zoom:8}));
 [[205,832,'rs1'],[331,832,'rs'],[205,893,'rs'],[331,893,'rs'],[456,893,'rs'],[582,893,'rs']].forEach(([x,y,id])=>k.part(id,at(ds(9,18.5,0),x,y),{zoom:7}));
 k.part('gpi',at(ds(25,40,1),519,832),{zoom:7});k.part('rs232',at(ds(9,18.5,1),729,832),{zoom:7});
 k.part('xnetin',at(bnc(steel),878,828),{zoom:7});k.part('xnetout',at(bnc(steel),971,828),{zoom:7});
 k.part('pclan',at(rj(),678,893),{zoom:7});k.part('pclan',at(rj(),729,893),{zoom:7});k.part('evslnk',at(rj(),780,893),{zoom:7});
 k.part('vga',at(ds(15,18.5,0,3),877,893),{zoom:7});
 {const g=new T.Group;g.add(k.frame(15*u,7.4*u,2.4*u,1*u,.4*u,steel));g.add(k.box(13*u,5.6*u,.2*u,dark));k.put(g,k.box(11*u,1.8*u,1.4*u,'#e6e8e8'),0,1.2*u,.2*u);k.part('usb',at(merge(g),985,904),{zoom:7})}
 k.part('tcin',at(xlr(0),194,1000),{zoom:7});k.part('tcout',at(xlr(1),292,1000),{zoom:7});k.part('refin',at(bnc(steel),376,968),{zoom:7});k.part('refout',at(bnc(steel),405,1028),{zoom:7});
 {/* GbE module, slightly in front of the panel */
  const [w,h,cx,cy]=rect(463,968,1033,1065),pl=art(w,h,1700,(g,W,H)=>{const q=W/570,d=pen(g,463,968,q);g.fillStyle='#9da1a1';g.fillRect(0,0,W,H);for(const [x0,x1] of [[468,628],[766,1028]])for(let j=0;j<4;j++)for(let i=0;i<20;i++){const x=x0+8+i*14.6+(j%2?7.3:0),y=977+j*13;if(x>x1-6)continue;if(Math.hypot(x-540,y-991)<20||(x>505&&x<575&&j>1)||(x>640&&x<766)||(x>828&&x<985&&j>0)||(x>985&&j>1))continue;d.c(x,y,5.6,'#141516')}
   d.r(463,1050,1033,1065,'#141516');d.t('SD Card',567,1057.5,12.5,'#fff');d.t('1GbE',698,1057.5,12.5,'#fff');d.t('10GbE',922,1057.5,12.5,'#fff');d.r(628,968,630,1050,'#0a0a0a');d.r(801,968,803,1050,'#0a0a0a');d.t('1GbE-1',668,983);d.t('1GbE-2',730,983);d.r(832,990,888,1004,'#9da1a1');d.r(916,990,972,1004,'#9da1a1');d.t('SFP+ 1',859,997);d.t('SFP+ 2',943,997);d.b(464,969,1032,1064)});
  at(k.box((587)*.2858*u,h*u,2*u,sheet),748,cy,1);at(pl,cx,cy,2.05);
  for(const x of [453,1040]){const g=new T.Group;g.add(k.cyl(4.4*u,8*u,steel,{seg:28}));at(merge(g),x,1002,1)}
  {const g=new T.Group;g.add(k.box(31*u,3.4*u,.6*u,dark));k.put(g,k.box(27*u,1.2*u,1.6*u,'#33373a'),0,-.4*u,0);k.part('sd',at(merge(g),567,1037,2.1),{zoom:7})}
  at(merge((()=>{const g=new T.Group;g.add(k.ring(4.6*u,3*u,1.4*u,steel));g.add(k.cyl(3*u,.2*u,dark));return g})()),540,991,2.1);
  for(const x of [668,730])k.part('gbe1',at(rj(),x,1019,2.1),{zoom:7});for(const x of [859,943])k.part('gbe10',at(sfp(0),x,1025,2.1),{zoom:7})}

 /* right side: label plate, audio, disk array */
 {const [w,h,cx,cy]=rect(1077,162,1675,432);k.put(R,k.box(w*u,h*u,2*u,sheet),(cx-896.5)*.2858*u,(617.5-cy)*.2919*u,3*u);
  const q0=rect(1101,177,1652,423),pl=art(q0[0],q0[1],1500,(g,W,H)=>{const q=W/551,d=pen(g,1101,177,q);g.fillStyle='#a8acac';g.fillRect(0,0,W,H);d.b(1102,178,1651,297);d.r(1320,178,1322,297,'#0a0a0a');d.r(1549,178,1551,297,'#0a0a0a');d.t('PN:',1198,237);d.t('SN:',1198,264);d.b(1210,226,1312,250,1.2);d.b(1210,253,1312,277,1.2);d.t('XS-Via',1261,238,14);d.t('CAUTION',1329,190,14,'#0a0a0a','left');d.t('This apparatus must be earthed.',1545,193,8.6,'#0a0a0a','right');['Do not block ventilation slots. To prevent electric shocks,','do not remove the back panel. Turn power off before','connecting peripheral equipment or circuit boards.'].forEach((t,i)=>d.t(t,1436,204.5+i*10.8,6.9));d.r(1322,238,1549,249,'#0a0a0a');d.t('SAS-HDX',1435,243.5,11,'#fff');d.t('SPECIFICATIONS',1600,205,12);['VAC 115-240V +/-10%','F= 47-60Hz','T= 10-40\u00b0C'].forEach((t,i)=>d.t(t,1556,226+i*16,9,'#0a0a0a','left'));d.r(1101,298,1652,312,'#0a0a0a');d.t('AUDIO MONITORING OUTPUTS',1430,305,13,'#fff');d.b(1102,298,1651,422);d.r(1209,312,1211,422,'#0a0a0a');[1,2,3,4].forEach((n,i)=>d.t(n,1309+110*i,326))});at(pl,q0[2],q0[3],5.1);
  [1265,1374,1484,1596].forEach(x=>k.part('audmon',at(xlr(1),x,365,5.1),{zoom:8}));
  const g=new T.Group;g.add(k.frame(22*u,9.4*u,2.4*u,1*u,.5*u,steel));g.add(k.box(20*u,7.4*u,.2*u,dark));k.put(g,k.box(16*u,1.6*u,1.4*u,'#26292b'),0,0,.2*u);for(const s of [-1,1])k.put(g,k.cyl(2.6*u,3*u,steel,{seg:20}),s*18.6*u,1.2*u,0);k.part('sas',at(merge(g),1434,269,5.1),{zoom:7})}
 /* two power supplies: drawn 304 px apart */
 at(k.box(618*.2858*u,640*.2919*u,2*u,sheet),1366,753,-2);
 for(const dy of [0,304]){const y0=463+dy,y1=768+dy-3,[w,h,cx,cy]=rect(1098,y0,1638,y1),g=new T.Group,o=(m,x,y,z=0)=>{const [a,b]=P(x,y+dy),[c,e]=P(cx,cy);return k.put(g,m,(a-c)*u,(b-e)*u,z*u)};
  /* plate with a round opening for the fan */
  const sh=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*u))),ho=new T.Path,[fx,fy]=P(1292,617+dy),[c0,c1]=P(cx,cy);ho.absarc((fx-c0)*u,(fy-c1)*u,39.5*u,0,Math.PI*2);sh.holes.push(ho);const plate=k.ext(sh,1.6*u,zinc,0);g.add(plate);
  o(k.cyl(39.5*u,.4*u,'#0a0b0c'),1292,617,-9);const hub=o(k.cyl(15*u,7*u,'#c9ccc9'),1292,617,-8.6);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,bl=k.box(23*u,11*u,1*u,'#17191a');bl.position.set((fx-c0+Math.cos(a)*26)*u,(fy-c1+Math.sin(a)*26)*u,-5*u);bl.rotation.set(.35,0,a);g.add(bl)}
  /* guard: rings and spokes as in the drawing */
  for(const [ro,ri] of [[32.2,28],[20,17.6]])o(k.ring(ro*u,ri*u,1.6*u,zinc),1292,617);const cg=o(k.ring(13*u,10*u,1.6*u,zinc),1292,617);for(let i=0;i<4;i++){const a=(45+i*90)*Math.PI/180,b=k.box(28*u,3*u,1.6*u,zinc);b.position.set((fx-c0+Math.cos(a)*26)*u,(fy-c1+Math.sin(a)*26)*u,.8*u);b.rotation.z=a;g.add(b)}for(let i=0;i<8;i++){const a=i*45*Math.PI/180+.39,b=k.box(9*u,2.6*u,1.6*u,zinc);b.position.set((fx-c0+Math.cos(a)*35.6)*u,(fy-c1+Math.sin(a)*35.6)*u,.8*u);b.rotation.z=a;g.add(b)}
  for(const [x,y] of [[1163,489],[1420,489],[1163,745],[1420,745]])o(k.cyl(3.4*u,1.2*u,steel,{seg:20}),x,y,1.6);
  const G=merge(g);k.part('psu',at(G,cx,cy,9.1),{zoom:10});
  /* handle: reaches 17 mm past the edge */
  const hd=new T.Group,a0=P(1130,630+dy),a1=P(1454,730+dy),z1=36.5,pts=[[a0[0],a0[1],0],[a0[0],a0[1],z1-6],[a0[0],a0[1]-6,z1],[a0[0],a1[1]+9,z1],[a0[0]+9,a1[1],z1],[a1[0]-9,a1[1],z1],[a1[0],a1[1]+9,z1],[a1[0],a0[1]-6,z1],[a1[0],a0[1],z1-6],[a1[0],a0[1],0]].map(p=>new T.Vector3(...p.map(v=>v*u)));
  hd.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',.12),120,3.6*u,12),k.mat('#a5a9aa',{metalness:.8,roughness:.22})));for(const a of [a0,a1])k.put(hd,k.cyl(5*u,2*u,steel),(a===a0?a0[0]:a1[0])*u,a0[1]*u,0);k.put(R,hd,0,0,10.7*u);k.part('psuhandle',hd,{zoom:10,at:[(a0[0]+a1[0])/2*u,a1[1]*u,z1*u]});
  /* mains inlet and lamp */
  const ie=new T.Group;ie.add(k.plate([[-26.5,0],[-14.5,12.6],[14.5,12.6],[26.5,0],[14.5,-12.6],[-14.5,-12.6]].map(p=>p.map(v=>v*u)),4*u,blk,.02));k.put(ie,k.plate([[-12,8],[12,8],[12,-3],[7,-8],[-7,-8],[-12,-3]].map(p=>p.map(v=>v*u)),.3*u,'#000000',0),0,0,4*u);for(const [x,y] of [[-7,2.4],[7,2.4],[0,-2]])k.put(ie,k.box(2*u,5.5*u,2*u,k.mat('#c9c2a6',{metalness:.8,roughness:.3})),x*u,y*u,4*u);for(const s of [-1,1])k.put(ie,k.cyl(2.8*u,.6*u,steel,{seg:20}),s*20*u,0,4*u);k.part('mains',at(merge(ie),1529,557+dy,10.7),{zoom:7});
  const ld=new T.Group;ld.add(k.ring(4.2*u,3*u,1*u,'#6b6f6e'));const lm=k.cyl(3*u,1.4*u,k.mat('#0c5a1c',{emissive:'#0a6a1c',emissiveIntensity:.5}));ld.add(lm);k.part('psuled',at(ld,1529,646+dy,10.7),{zoom:7})}
 /* rivets on the power supply frame */
 for(const x of [1078,1656])for(const y of [496,745,845,1012])at(k.cyl(2.4*u,1*u,steel,{seg:16}),x,y,9);
};
