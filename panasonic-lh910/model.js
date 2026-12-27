/* Panasonic BT-LH910, 3D model. Scale: 1 unit = 30 mm. Built in millimetres.
   Shapes and places are measured on the drawings of the operating instructions (VQT3N15-2): pages 9, 10 and 13.
   Colours and surfaces come from the front and rear photos in the maker's brochure. x to the right as you look at the screen, y up from the bottom of the body, z towards you, 0 at the front. */
window.LH910_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,GOLD,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,hdmi,bnc,lz,tube}=t,PI=Math.PI;
 const BODY=rough('#0b0b0d','body',{roughness:.6,metalness:.15,envMapIntensity:.4}),PLATE=rough('#08080a','plate',{roughness:.55,metalness:.1,envMapIntensity:.35}),STAND=rough('#131316','stand',{roughness:.6,metalness:.15,envMapIntensity:.35}),BLK=mt('#070708',{roughness:.6,metalness:.05,envMapIntensity:.3}),KN=mt('#0a0a0b',{roughness:.7,metalness:0,envMapIntensity:.3}),SEAM=mt('#020203',{roughness:1,envMapIntensity:0}),SCR=mt('#33353a',{roughness:.4,metalness:.75}),W='#e9eceb',WHT=mt('#e9eceb',{roughness:.6}),RUB=mt('#050506',{roughness:.95,envMapIntensity:.1});
 const PL=mt('#77756f',{roughness:.45,metalness:.7,envMapIntensity:.8}),ST2=mt('#6d7073',{roughness:.45,metalness:.75,envMapIntensity:.7}),RIB=mt('#1d1e22',{roughness:.5,metalness:.1,envMapIntensity:.5});
 const led=c=>{const m=mt(c||'#16181a',{roughness:.35,metalness:0,envMapIntensity:.4,emissive:'#000000'});m.name='cap';return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(0,-2.4,1.1);k.scene.add(M);
 const lit={},reg=(name,o)=>o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[name]??=[]).push([m.material,m.material.color.clone()])}),glow=(n,c,e,i)=>{for(const [m,b] of lit[n]||[]){if(c){m.color.set(c).convertSRGBToLinear();m.emissive.set(e).convertSRGBToLinear();m.emissiveIntensity=i}else{m.color.copy(b);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const ext=(pts,z0,z1,m,b=.5)=>{const g=k.ext(k.shape(rc(pts,8)),z1-z0,m,b);k.put(M,g,0,0,z0);return g};
 const X=u=>(u-475)/3.92,Y=v=>(742-v)/3.92,part=(id,o,p={})=>k.part(id,o,p),put=(o,u,v,z,g=M)=>k.put(g,o,X(u),Y(v),z);

 /* ================= body ================= */
 const A=[[-115,25.5,1],[115,25.5,1],[115,183,8],[-115,183,8]],B=[[-114.6,0,7],[114.6,0,7],[115,26],[115,183,8],[-115,183,8],[-115,26]],rcI=(u0,v0,u1,v1,r)=>[[X(u0),Y(v1),r],[X(u1),Y(v1),r],[X(u1),Y(v0),r],[X(u0),Y(v0),r]];
 /* front frame, with the window for the screen */
 {const s=k.shape(rc(A,8));s.holes.push(new T.Path(rc(rcI(37,80,911,630,1),4).map(p=>new T.Vector2(...p))));const g=k.ext(s,6,BODY,.9);k.put(M,g,0,0,-6);ext(A,-10,-6,BODY,.1);ext(B,-27.3,-10,BODY,.9);ext(B.map(([x,y,r])=>[x*.997,y?y-.4:.4,r]),-27.9,-27.1,SEAM,.1);ext(B,-38.4,-27.7,BODY,.8)}
 /* protection panel with its bevelled window */
 {const g=new T.Group,o=rcI(37.8,80.8,910.2,629.2,1),i=rcI(74,110,874,592,1.2);g.add(holed(o,[i],5.2,PLATE));const r=(L,z)=>rc(L,4).map(([x,y])=>[x,y,z]);g.add(skin([r(i,5.2),r(rcI(91,124,858,586,.4),1.2)].map(q=>[...q].reverse()),mt('#0e0e11',{roughness:.5,metalness:.1,envMapIntensity:.45}),{ring:true,lim:.6}));
  for(const u of [61,886])for(const v of [105,605])k.put(g,screw(2.3,SCR,1.3),X(u),Y(v),5.1);part('panel',k.put(M,g,0,0,-5.6),{zoom:12,at:[0,102,5]})}
 const scr=k.screen(195.7,118.2,1280,(c,w,h,st)=>LH910_DRAW(c,w,h,st&&'D'in st?st.D:{on:true,inp:'INT SG',stat:true}));part('screen',put(G([scr]),474.5,355,-4.3),{zoom:11});
 /* tally window */
 {const g=G([k.frame(31,4,.5,.3,1.6,SEAM)],[rb(30.2,3.2,1,1.2,led('#b9bfc0'),.3),0,0,-.2]);part('tally',put(g,474,55,.05),{zoom:6});reg('tally',g)}

 /* ================= control strip ================= */
 const Z=-9.05,lab=(s,u,v,h=2)=>put(tx(s,h*1.3,{color:W}),u,v,Z+.05),hl=(u0,u1,v)=>put(rect((u1-u0)/3.92,.28,.04,WHT),(u0+u1)/2,v,Z+.02);
 lab('HEADPHONES',117,716,1.95);lab('POWER',299,668,1.95);lab('INPUT',331,714,1.95);lab('MENU',374,714,1.95);lab('∨',417,714,2);lab('∧',460,714,2);lab('ENTER',503,714,1.95);['1','2','3'].forEach((s,i)=>lab(s,417+43*i,668,1.9));lab('FUNCTION',460,655,1.95);lab('F-IN-R',668,653,1.95);
 lab('PEAK/',591,714,1.85);lab('PHASE',593,724,1.85);lab('CHROMA',667,723,1.95);lab('VOLUME/',743,714,1.85);lab('BRIGHT',744,724,1.85);lab('CONT./',820,714,1.85);lab('B.LIGHT',821,724,1.85);lab('BT-LH910',879,722,1.95);
 {const g=G([k.ring(4.1,2.1,1.6,PL)],[k.ring(2.3,1.8,2,GOLD)],[k.cyl(1.8,.1,DEEP)]);part('phones',put(g,117,686,Z),{zoom:5})}
 {const g=G([k.frame(28,18.4,1.6,1.2,2,BLK)],[rb(24.6,15,.4,.8,SEAM,.05)]),r=new T.Group;for(const [s,x] of [[-1,0],[1,0]]){const q=k.ext(k.shape([[0,0],[10.4,0],[10.4,s<0?1.4:3.4],[0,2.2]]),13.6,KN,.15);q.rotation.x=PI/2;const h=new T.Group;h.add(q);h.scale.x=s;k.put(r,h,0,6.8,0)}
  r.children[0].children[0].scale.x=1;const a=tx('O',5.2,{color:W});a.rotation.y=-.077;k.put(r,a,-6,0,2.05);const b=tx('I',5.2,{color:W});b.rotation.y=-.115;k.put(r,b,4.3,0,2.9);g.add(r);part('power',put(g,222,686,Z),{zoom:6})}
 {const g=G([k.ring(1.25,.95,.35,SEAM)],[k.cyl(.95,.45,led())]);part('pled',put(g,292,686,Z),{zoom:4});reg('power',g)}
 ['input','menu','f1','f2','f3'].forEach((id,i)=>{const g=G([k.frame(6.9,6.9,.4,.4,.8,SEAM)],[rb(5.7,5.7,2,.6,KN,.3)]);part(id,put(g,331+43*i,686,Z),{press:.8,zoom:4.5})});
 [592,668,745,821].forEach((u,i)=>{const g=new T.Group,n=30;g.add(lz([[5.7,0],[5.7,.5],[4.6,.6],[4.6,5.4],[4.2,6.1],[.001,6.1]],KN,.8));for(let q=0;q<n;q++){const b=k.box(.35,.42,4.3,KN),a=q/n*2*PI;b.rotation.z=a;k.put(g,b,Math.cos(a)*4.65,Math.sin(a)*4.65,3)}k.put(g,rect(.55,2.6,.08,WHT),0,2.7,6.08);part('k'+(i+1),put(g,u,686,Z),{press:.6,zoom:4.5});
  const l=G([k.ring(1.25,.95,.35,SEAM)],[k.cyl(.95,.45,led())]);part('kled',put(l,[555,631,707,784][i],686,Z),{zoom:4.5});reg('l'+i,l);hl([555,631,707,784][i]+6,u-23,686)});
 /* sides: M3 holes and top and bottom tripod holes */
 for(const s of [-1,1])for(const y of [48.5,148.5]){const g=G([k.ring(2.2,1.45,.25,SCR)],[k.cyl(1.45,.1,DEEP)]);g.rotation.y=s*PI/2;part('m3side',k.put(M,g,s*114.95,y,-11.5),{n:[s,0,0],zoom:6})}
 for(const s of [-1,1])for(const [i,x] of [[0,0],[1,20.2]]){const g=G([k.ring(6.3,4.6,.5,ST2)],[k.cyl(4.6,.08,DEEP)]);if(s>0&&!i){g.add(k.ring(4.6,3.1,.4,GOLD));k.put(g,rect(9,.9,.06,DEEP),0,0,.4)}g.rotation.x=-s*PI/2;part(s>0?'tripodtop':'tripodbot',k.put(M,g,x,s>0?182.9:.1,-46),{n:[0,s,0],zoom:7})}

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;M.add(R);const rx=u=>(u-413)/3.16,ry=v=>(620-v)/3.16,ad=(o,u,v,z)=>k.put(R,o,rx(u),ry(v),z),rp=(id,o,p={})=>k.part(id,o,{n:[0,0,1],zoom:6,...p}),C=47.6,D=65.5;
 const rext=(L,z0,z1,m,b=.6)=>{const g=k.ext(k.shape(rc(L.map(([u,v,r])=>[rx(u),ry(v),r]).reverse(),6)),z1-z0,m,b);k.put(R,g,0,0,z0);return g};
 rext([[58,51,8],[768,51,8],[768,613,8],[58,613,8]],38,C,BODY,1);
 rext([[134,48,2],[692,48,2],[692,76,1],[487,76],[487,490],[585,490,1],[585,586,1],[722,586,1],[722,619,3],[114,619,3],[114,78,3]],C-1,D,BODY,.9);
 /* cooling ribs */
 const rib=(x,y,w,h,z0,z1)=>k.put(R,k.rbox(w,h,z1-z0,.6,BODY,.25),x,y,z0);for(let v=134;v<572;v+=18.6)for(const s of [-1,1])rib(s*112.6,ry(v),4.4,2.7,38.5,C);
 for(let u=150;u<308;u+=17.4)rib(rx(u),181.4,2.6,2.8,C,D-.6);for(let u=470;u<692;u+=17.8)rib(rx(u),181.4,2.6,2.8,C,D-.6);
 for(const [u,v] of [[114,70],[711,70],[89,595],[736,595]])ad(G([k.ring(4.6,3.6,.3,SEAM)],[screw(2.7,SCR,1.2)]),u,v,C);
 for(const [u,v] of [[656,93],[502,244],[595,380],[502,477],[733,477]])ad(screw(2.4,SCR,1.1),u,v,C);
 for(const u of [81,745]){const g=G([k.ring(4.4,3.6,1,mt('#3a3c40',{metalness:.5}))],[lz([[3.6,0],[3.6,.9],[2.6,1.7],[.001,2]],led('#a9a3a4'),.7)]);rp('reartally',ad(g,u,88,C));reg('rear',g)}
 for(const u of [84,741])for(const v of [153,430])rp('m3rear',ad(G([k.ring(2,1.4,.25,SCR)],[k.cyl(1.4,.1,DEEP)]),u,v,C));
 {const g=G([k.ring(7.2,5.6,.3,SEAM)],[k.cyl(5.6,.12,SEAM)],[k.ring(3.2,1.7,.5,SCR)],[k.cyl(1.7,.2,DEEP)]);ad(g,453,293,D)}
 /* recess at the left of the holder, for the release lever */
 ad(rb(10.2,44,.16,2.5,SEAM,.03),131,225,D+.01);{const g=rb(6.4,40,3,1.8,KN,.6);rp('lever',ad(g,131,225,D-1.4))}
 const lr=(s,u,v,h=2.2,o)=>ad(tx(s,h*1.3,{color:W,...o}),u,v,C+.06);

 /* BNC, two on a silver plate */
 const pair=(u1,u2,v)=>{const w=(u2-u1)/3.16,s=[];for(let i=0;i<=24;i++){const a=PI/2+PI*i/24;s.push([-w/2+Math.cos(a)*8,Math.sin(a)*8])}for(let i=0;i<=24;i++){const a=-PI/2+PI*i/24;s.push([w/2+Math.cos(a)*8,Math.sin(a)*8])}ad(k.ext(k.shape(s),.8,PL,.2),(u1+u2)/2,v,C)};
 pair(629,684,128);pair(629,684,194);pair(629,684,260);for(const v of [144,209,276])ad(screw(2.1,STEEL,1),656,v,C+.8);
 {const s=[];for(let i=0;i<=30;i++){const a=PI*1.52-PI*1.3*i/30*-1;s.push([Math.cos(a)*8,Math.sin(a)*8])}const g=G([k.cyl(8,.8,PL)],[k.cyl(4.2,.8,PL),-7.6,-6.6]);ad(g,628,325,C);const q=rect(10,7,.8,PL);q.rotation.z=.72;ad(q,615,337,C);ad(screw(2.1,STEEL,1),604,346,C+.8)}
 const B1=(id,u,v,dark=id[0]=='s')=>rp(id,ad(bnc(dark,11.8),u,v,C+.4),{zoom:5});B1('sdi1in',629,128);B1('sdi1out',684,128);B1('sdi2in',629,194);B1('sdi2out',684,194);B1('videoy',629,260);B1('pb',684,260);B1('pr',628,325);
 lr('SDI 1',583,128);lr('SDI 2',583,194);for(const v of [102,168]){lr('IN',601,v);lr('OUT',716,v)}lr('VIDEO/Y',593,232);lr('P',708,232);lr('B',713.5,234,1.6);lr('P',598,298);lr('R',603.5,300,1.6);lr('VF',524,293);lr('GPI',716,365);lr('SERIAL',702,431);
 for(const [v,u] of [[365,700],[431,676]]){ad(rect((u-656)/3.16,.28,.04,WHT),(656+u)/2,v,C+.03);ad(rect(.28,2.8,.04,WHT),656,v+4.5,C+.03)}

 /* D-sub sockets */
 const dsub=(rows,w,male)=>{const g=G([plate([[-w/2-7.6,-5.8,2],[w/2+7.6,-5.8,2],[w/2+7.6,5.8,2],[-w/2-7.6,5.8,2]],.8,PL,.2)]),o=[[-w/2,4.3,1.6],[w/2,4.3,1.6],[w/2-1.6,-4.3,1.6],[-w/2+1.6,-4.3,1.6]],i=o.map(([x,y,r])=>[x*.93,y*.86,r]);k.put(g,holed(o,[i],4.6,PL),0,0,.7);k.put(g,k.ext(k.shape(rc(i)),male?1.2:3.9,BLK,.05),0,0,.7);
  const dy=rows.length==3?2.1:2.6;rows.forEach(([n,sh],r)=>{for(let j=0;j<n;j++){const x=((n-1)/2-j)*(rows.length==3?2.3:2.77)+sh,y=((rows.length-1)/2-r)*dy;k.put(g,male?k.cyl(.5,4.2,GOLD,{seg:14}):k.cyl(.55,.06,SEAM,{seg:14}),x,y,male?1.4:4.6)}});
  for(const s of [-1,1])k.put(g,G([k.cyl(2.6,4.4,STEEL,{seg:6})],[k.cyl(1.2,.08,DEEP),0,0,4.4]),s*(w/2+4),0,.8);return g};
 rp('gpi',ad(dsub([[5,0],[4,0]],17,true),656,395,C));rp('serial',ad(dsub([[5,0],[4,0]],17,true),656,461,C));
 {const g=dsub([[5,0],[5,.6],[5,0]],17,false),h=new T.Group;g.rotation.z=-PI/2;h.add(g);rp('vf',ad(h,555,292,C))}
 {const g=G([rb(15.4,35.5,.6,1.5,mt('#111214',{roughness:.6}),.15)],[k.cyl(7.6,.6,mt('#111214',{roughness:.6})),-8,0]),h=hdmi(15,5.8);h.rotation.z=-PI/2;k.put(g,h,.6,0,.6);for(const y of [-13.6,13.6])k.put(g,G([k.ring(4,2.5,.6,PL)],[screw(2.4,STEEL,1.2)]),0,y,.6);k.put(g,G([k.ring(4,2.5,.6,PL)],[screw(2.4,STEEL,1.2)]),-10,0,.6);rp('hdmi',ad(g,555,428,C));lr('HDMI',534,363,2.6)}
 /* DC IN, XLR 4 pins */
 {const g=G([plate([[-12.9,-12.2,1.5],[12.9,-12.2,1.5],[12.9,12.2,1.5],[-12.9,12.2,1.5]],1.4,PL,.3)],[k.ring(9.4,8.5,1.2,SIL),0,0,1.4],[k.cyl(8.5,.12,DEEP),0,0,1.42]);for(const [x,y] of [[-4.1,-.6],[-2.1,-3.8],[2.1,-3.8],[4.1,-.6]])k.put(g,k.cyl(.95,1.3,STEEL,{seg:18}),x,y,1.4);k.put(g,rect(3.8,1,1,BLK),0,7.4,1.45);for(const s of [-1,1])k.put(g,screw(2.2,STEEL,.8),s*9.4,s*8.6,1.4);
  rp('dcin',ad(g,506,548,D));for(const u of [452,559])ad(screw(2.7,SCR,1.1),u,548,D);const l=tx('DC IN',2.9,{color:W});ad(l,517,596,D+.06);ad(rect(4,.35,.04,WHT),489,593.5,D+.03);for(const q of [-1,0,1])ad(rect(1,.35,.04,WHT),489+q*4.4,598,D+.03)}

 /* battery holder (Anton/Bauer), without the name of the maker */
 {const g=new T.Group,w=75.3,h=118.4,HM=mt('#0c0c0e',{roughness:.6,metalness:.05,envMapIntensity:.35}),px=u=>(u-284)/3.16,py=v=>(349-v)/3.16;
  const key=(u,v,f)=>rc([[px(u),py(v)-7.4,1.5],[px(u+f*54),py(v)-7.4,1.5],[px(u+f*54),py(v)+7.4,1.5],[px(u),py(v)+7.4,1.5]]);
  g.add(rb(w,h,13,3,HM,1));const F=13;
  for(const [u,v,f] of [[165,220,1],[165,499,1],[386,359,-1]]){const c=k.ext(k.shape(f>0?key(u,v,f):key(u,v,f).reverse()),.12,BLK,.02);k.put(g,c,0,0,F);const x0=px(u+f*(f>0?31:58)),x1=px(u+f*(f>0?4:22)),y=py(v);k.put(g,k.cyl(f>0?4.9:5.8,.1,SEAM),x0,y,F+.13);const q=rect(Math.abs(x1-x0)+3,5.2,.1,SEAM);k.put(g,q,(x0+x1)/2,y,F+.13)}
  k.put(g,rb(18.2,44.8,.12,.8,BLK,.02),px(195),py(356),F);k.put(g,rect(1,44,.5,HM),px(224),py(356),F);
  for(const v of [311,401]){const p=k.cyl(1.25,9.5,GOLD,{top:1});p.rotation.y=PI/2;k.put(g,p,px(188),py(v),F+1.4);k.put(g,rb(3,4,2.6,.6,KN,.2),px(218),py(v),F)}
  for(const v of [330,356,382])k.put(g,rect(4.6,.5,1,STEEL),px(216),py(v),F);
  /* ridged half: slanted ribs; a clear band where the maker's name stands */
  const x0=px(259),x1=px(400),y0=-h/2+2,y1=h/2-2,s=.36,hole=(x,y)=>x>px(306)&&y>py(385)&&y<py(334);
  for(let c=y0-22;c<y1+2;c+=3.05){let a=null;const pts=[];for(let i=0;i<=44;i++){const x=x0+(x1-x0)*i/44,y=c+(x-x0)*s,ok=y>y0&&y<y1&&!hole(x,y)&&!(y>py(286)+(x-x0)*s&&y<py(244)+(x-x0)*s)&&!(x>px(371)&&(y>py(196)||y<py(503)));if(ok){a??=[x,y];pts[0]=[x,y]}if((!ok||i==44)&&a){const b=pts[0],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>1.5){const r=k.box(L,1.1,1.2,RIB);r.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);k.put(g,r,(a[0]+b[0])/2,(a[1]+b[1])/2,F+.2)}a=null}}}
  k.put(g,rect(.5,h-4,.4,SEAM),px(258),0,F-.2);for(const [u,v] of [[385,180],[385,518],[182,267],[182,446]])k.put(g,screw(2.6,SCR,1),px(u),py(v),F);
  rp('battery',ad(g,284,349,D),{zoom:9})}

 /* ================= tilt stand ================= */
 const S=new T.Group;M.add(S);
 {const bp=k.ext(k.shape(rc([[-102,-85,11],[102,-85,11],[102,85,11],[-102,85,11]],8)),2.2,STAND,.5);bp.rotation.x=-PI/2;k.put(S,bp,0,-30.7,-46.1);
  for(const x of [-92,92])for(const z of [28.8,-121]){const c=k.cyl(2.1,.1,DEEP);c.rotation.x=-PI/2;k.put(S,c,x,-28.45,z)}
  for(const x of [-60.5,60.5])for(const z of [28.5,-120.5])k.put(S,k.box(79,1,18,RUB),x,-31.1,z);
  const r=37.7,cy=-6-37.7,o=[],i=[],a0=Math.acos(15.2/37.7);for(let q=0;q<=40;q++){const a=-a0+2*a0*q/40;o.push([Math.sin(a)*r,Math.cos(a)*r]);i.unshift([Math.sin(a)*(r-1.9),Math.cos(a)*(r-1.9)])}const a=k.ext(k.shape([...o,...i]),204,STAND,.2);a.rotation.y=PI/2;k.put(S,a,-102,cy,-34.5);
  for(const s of [-1,1]){const x=s*86;k.put(S,k.box(44,2.2,54,STAND),x,-1.35,-39.5);k.put(S,k.box(29,13.5,1.8,STAND),s*82,4.6,-67.2);k.put(S,k.box(3,7.6,35,STAND),s*83.5,-5,-34);k.put(S,k.box(4.2,4.2,33,SCR),s*81,-6.2,-34);
   for(const [z,q] of [[-16,s*106.4]]){const f=screw(3,SCR,2);f.rotation.x=PI/2;k.put(S,f,q,-2.4,z)}
   for(const [q,m] of [[s*83,1],[s*91,0]]){const f=m?screw(3,SCR,1.6):k.cyl(2.3,.4,DEEP);f.rotation.y=PI;k.put(S,f,q,5.8,-68.1)}}
  k.part('stand',S,{zoom:12,n:[0,.3,1],at:[0,-15,5]});k.extra('nostand',S,true)}
 /* lamps follow the practice monitor */
 const RED=['#d21d16','#ff1a10',.6],GRN=['#0f9d45','#00d050',.45],AMB=['#cf7a08','#ff8a00',.55];
 const show=st=>{const on=st?.on!==false;glow('power',...(on?GRN:[]));glow('tally',...(st?.ta?{r:RED,g:GRN,a:AMB}[st.ta]:[]));glow('rear',...(st?.rear?RED:[]));for(let i=0;i<4;i++)glow('l'+i,...(on&&st?.L?.[i]?AMB:[]))};
 k.screens.push(show);show({on:true});
};
