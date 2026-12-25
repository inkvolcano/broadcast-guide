/* 3D models of the Grass Valley Kayenne control panel (4 M/E, 35 buttons) and its menu panel. 1 unit = 30 mm.
   Sources: module drawings on pages 179 to 195 of the user manual 076159301-AC, photo of the panel, colors and sizes in the K-Frame family catalog DS-PUB-3-0572E-EN (pages 10, 11 and 23). */
function KayenneModel(k,id){
const T=k.T,S=k.scene,put=k.put,M=k.mat,U=1/30,CAP=M('#6d7274',{roughness:.45}),BODY=M('#0b0c0d',{roughness:.6}),TOP=M('#0e1011',{roughness:.62}),RIM=M('#060707',{roughness:.5}),KN=M('#0d0e0f',{roughness:.5}),MET=M('#7d8386',{metalness:.6,roughness:.4}),DK=new T.MeshBasicMaterial({color:'#060807'});
const YE='#d8e33a',GN='#86d94a',OR='#f08a2c',WH='#e8eceb';
/* several key caps in one mesh */
const caps=(L,H,W)=>{const P=[],N=[],I=[],cache={};let n=0;for(const [,x,y,w,h] of L){const key=w+'x'+h,g=cache[key]??=(()=>{let r=null;k.rbox(w*U,h*U,.17,.045,CAP,.02).traverse(o=>{if(o.isMesh&&!r)r=o});r.updateMatrix();const q=r.geometry.clone();q.applyMatrix4(r.matrix);return q})();
 const p=g.attributes.position,m=g.attributes.normal,dx=x*U-W/2,dy=H/2-y*U;for(let i=0;i<p.count;i++){P.push(p.getX(i)+dx,p.getY(i)+dy,p.getZ(i));N.push(m.getX(i),m.getY(i),m.getZ(i))}
 if(g.index)for(const i of g.index.array)I.push(i+n);else for(let i=0;i<p.count;i++)I.push(i+n);n+=p.count}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);return new T.Mesh(g,CAP)};
/* one see-through sheet with all legends of a module */
const sheet=(w,h,draw,z)=>{const s=w>600?2.6:5,c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
 const r=()=>{g.setTransform(s,0,0,s,0,0);g.clearRect(0,0,w,h);draw(g);t.needsUpdate=true};r();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(r);
 const m=new T.Mesh(new T.PlaneGeometry(w*U,h*U),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.raycast=()=>{};m.userData.ink=1;m.position.z=z;return m};
const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',LED='"Courier New",Courier,monospace';
const legend=(g,x,y,w,t)=>{const L=t.split('\n');g.fillStyle='#101213';g.textAlign='center';g.textBaseline='middle';const mx=Math.max(...L.map(s=>s.length)),f=Math.min(4.1,(w-1.6)/mx*1.95);g.font='600 '+f+'px '+F;L.forEach((s,i)=>g.fillText(s,x,y+(i-(L.length-1)/2)*f*1.02))};
const led=(g,t,x,y,h,c,al,mono=1)=>{g.fillStyle=c||YE;g.textAlign=al||'center';g.textBaseline='middle';g.font='700 '+h+'px '+(mono?LED:F);g.fillText(t,x,y)};
/* displays of each module: [control, x0, y0, x1, y1] in mm; draw = what the manual's drawing shows in them */
const px=(x0,y0,s,sy=s)=>(a,b,c,d)=>[(a-x0)*s,(b-y0)*sy,(c-x0)*s,(d-y0)*sy];
const pT=px(243.5,180,.3559),pL=px(354,346,.2844),pM=px(148,178.7,.3323),pF=px(190,205,.3551),pD=px(201.7,802.5,.355);
const g35=[0,1,2,3,4,5,6];
const DISP={
trm:[['t-disp',...pT(253,189,652,366)],['t-ratedisp',...pT(369,541,436,562)]],
lem:[['e-disp',...pL(374,376,705,478)],...[529,632,735].map(y=>['e-disp',...pL(374,y,705,y+52)])],
mem:[['m-disp',...pM(582,203,1000,240)],...[250,337,425,513].flatMap(y=>[['m-endisp',...pM(277,y,571,y+42)],['m-disp',...pM(591,y,885,y+42)]])],
mfm:[...[273,355,437,519].map(y=>['f-disp',...pF(204,y,658,y+39)]),...[252.5,330,411.5,488.5,567].map(y=>['f-kdisp',...pF(706,y-29,817,y+29)]),['f-joyd',...pF(823,393,987,471)]],
src:[...g35.flatMap(q=>[['s-snd',16+q*98.6,22.5,103.5+q*98.6,55.5],['s-snd',16+q*98.6,75.5,103.5+q*98.6,107.5]]),['s-medisp',(935-149)*.44+394.4-3,(734-505)*.382-5.7,(955-149)*.44+394.4+4,(734-505)*.382+5.7]],
aux:[...g35.flatMap(q=>[['a-snd',15.5+q*98.6,21.5,103+q*98.6,55],['a-snd',15.5+q*98.6,88.5,103+q*98.6,122]]),...[0,154.7].map(d=>['a-ratedisp',(932-145)*.433+394.4-1,(469+d-319)*.433-5.7,(959-145)*.433+394.4+1.5,(469+d-319)*.433+5.7])],
bar:g35.slice(0,6).map(g=>['b-disp',17+g*155.6+26,3.6,17+g*155.6+103,14.9]),
dcm:[['d-disp',...pD(549,813,944,958)],...[868,952,1033,1117].map(y=>['d-paddisp',...pD(216,y,494,y+40)])]};
const row=(g,t,xs,y,h,c)=>t.forEach((s,i)=>s&&led(g,s,xs[i],y,h,c));
const DRAW={
trm:g=>{const X=[287.5,342.5,398,453,508.5,564,619].map(x=>(x-243.5)*.3559),y=i=>8.6+i*11;/* page 182 */
 row(g,['7','BLK','12','15','17','ME1','Bkgd'],X,y(0),7,YE);led(g,'7',X[0],y(0),7,GN);row(g,['2','','','23'],X,y(1),7,YE);row(g,['BLK','MIX','MIX','MIX','MIX','MIX','MIX'],X,y(2),7,YE);row(g,['BLK','30','30','10','10','10','10'],X,y(3),7,YE);row(g,['2','','','','','',''],X,y(1),7,GN);row(g,['BLK'],X,y(2),7,GN);row(g,['BLK'],X,y(3),7,GN);row(g,['MIX'],X,y(4),7,GN);
 for(let i=1;i<7;i++){const on=i==4,ko=i==2||i==4;g.globalAlpha=on?1:.28;led(g,'iDPM',X[i]-2.5,y(4)-1.5,4.4,WH);g.fillStyle=WH;g.fillRect(X[i]+4,y(4)-3.6,1.8,4);g.fillStyle=GN;g.fillRect(X[i]+6.6,y(4)-3.6,1.8,4);g.globalAlpha=ko?1:.28;g.fillStyle=OR;g.fillRect(X[i]-7,y(4)+2,14,2.6);g.globalAlpha=1}
 led(g,'1.00',(401.5-243.5)*.3559,(551.5-180)*.3559,8,YE)},
lem:g=>{const X=[407.5,471.5,534.5,598.5,662].map(x=>(x-354)*.2844);led(g,'10 102  KF04 E102',9,17,7.4,YE,'left');row(g,['LRN','7','8','9','BNK3'],X,33.5,7.4);row(g,['SEQ','4','5','6','BNK2'],X,60,7.4);row(g,['DIS','1','2','3','BNK1'],X,89,7.4);row(g,['BNK','.','\u00d8','','BNK0'],X,118.5,7.4)},
mem:g=>{const A=[305.5,364.5,423.5,482.5,541.5].map(x=>(x-148)*.3323),B=[619.5,678.5,737.5,796.5,855.5].map(x=>(x-148)*.3323);led(g,'10 102 KF04 E102',147,14.6,7,YE,'left');led(g,'\u00d82:\u00d8\u00d8:',281,14.6,7,YE,'right');
 [['MSC1','MSC5','PART','IS-1','IS-2'],['MSC2','MSC6','AUX','IS-3','IS-4'],['MSC3','MSC7','GPI','IS-5','IS-6'],['MSC4','MSC8','PBUS','EXT','PAGE']].forEach((r,i)=>row(g,r,A,31+i*29.15,6.4));[['LRN','7','8','9','BNK3'],['SEQ','4','5','6','BNK2'],['DIS','1','2','3','BNK1'],['BNK','.','0','','BNK0']].forEach((r,i)=>row(g,r,B,31+i*29.15,6.4))},
mfm:g=>{const C=[232.5,288,343,398.5,460.5,516,571,627].map(x=>(x-190)*.3551);[['ME1','','','','','','Adel','Last'],['ME2','','Keys','Mask','Matt','iDPM','eDPM','Wipe'],['ME3','','Devs','Copy','Swap','SSel','Cams'],['PGM','','Panl']].forEach((r,i)=>row(g,r,C,31+i*29.1,6.6))},
src:g=>{const N=['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','Bkgd2','Bkgd1','ME1 A','ME2 A','ME3 A','3RD','2ND'];
 for(const r of [0,1])for(let q=0;q<7;q++)for(let i=0;i<5;i++){const n=q*5+i,x=18+i*18.65+q*98.6,y=r?91.5:39,w=17;g.strokeStyle=YE;g.lineWidth=.5;if(n==34){const L=r?['UTIL1','UTIL2']:['KEY1','KEY2'];L.forEach((t,j)=>{g.fillStyle=YE;g.fillRect(x-w/2,y-13+j*13.6,w,12.4);g.fillStyle='#0a0b08';g.font='700 5.6px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y-6.6+j*13.6)});continue}
 g.strokeRect(x-w/2,y-13,w,26);const t=N[n];led(g,t,x,y,t.length<3?11:t.length<4?8:5.4,YE,'center',0)}
 led(g,'PGM',(945-149)*.44+394.6,(734-505)*.382,6.6,YE)},
aux:g=>{for(const r of [0,1])for(let q=0;q<7;q++)for(let i=0;i<5;i++){const n=q*5+i,x=18+i*18.3+q*98.6,y=r?105:38,w=17;g.strokeStyle=YE;g.lineWidth=.5;g.strokeRect(x-w/2,y-14,w,28);led(g,String(n+1),x,y-7,8,YE,'center',0);const B=[['Bkgd2','Bkgd1'],['Black','ME1 A'],['Black','ME2 A'],['Black','ME3 A']][n-28];if(n==34){g.fillStyle=YE;g.fillRect(x-w/2,y+1,w,12);led(g,r?'AUX2':'AUX1',x,y+7.3,6.4,'#0a0b08','center',0)}else if(n==32||n==33)led(g,n==32?'3RD':'2ND',x,y+7,7,YE,'center',0);else if(n>27){B;led(g,B[0],x,y+3.5,5,YE,'center',0);led(g,B[1],x,y+10,5,YE,'center',0)}else led(g,String(n+1),x,y+7,8,YE,'center',0)}
 for(const d of [0,154.7])led(g,'3\u00d8',(945.5-145)*.433+394.6,(469+d-319)*.433,8,YE)},
bar:g=>{led(g,'\u00d8\u00d8:\u00d81:59:1\u00d8',17+64,9.4,7,YE);led(g,'Omni_525',17+155.6+30,9.4,7,YE,'left');g.strokeStyle='#c9cdcc';g.lineWidth=.35;g.fillStyle='#d5d9d8';g.font='600 3.1px '+F;g.textAlign='center';g.textBaseline='middle';g.fillText('Switched',961,8);g.fillText('Preview',961,11.4);g.fillText('Macro',1120.5,9.4)},
dcm:g=>{const x=(684*1.25/1.5-201.7)*.355,o={};led(g,'CS-1',129,11.5,6.6,YE,'left');led(g,'12',198,11.5,6.6,YE,'left');led(g,'345',211,11.5,6.6,YE,'left');led(g,'MISC4',232,11.5,6.6,YE,'left');led(g,'I \u00d8\u00d8:\u00d8\u00d8:\u00d8\u00d8:22 OU \u00d8\u00d8:\u00d8\u00d8:\u00d87:24',128,23,6,YE,'left');led(g,'D \u00d8\u00d8:\u00d8\u00d8:\u00d87:\u00d82 TC \u00d8\u00d8:\u00d8\u00d8:\u00d8\u00d8:\u00d8\u00d8',128,34,6,YE,'left');led(g,'GV/BrightStar',129,46,6.6,YE,'left');
 const C=[244.5,300,355,410.5,466].map(x=>(x-201.7)*.355);[['LRN','7','8','9'],['SDEL','4','5','6'],['PAGE','1','2','3'],['BANK','','0','']].forEach((r,i)=>row(g,r,C,31+i*29,6.6))}};
const NAMES={trm:'KAYN-PNL-TRM',lem:'KAYN-PNL-LEM',mem:'KAYN-PNL-MEM',mfm:'KAYN-PNL-MFM',src:'KAYN-PNL-SRC-35',dcm:'KAYN-PNL-DCM'};
const knob=(r,h,o={})=>{const g=new T.Group;g.add(k.cyl(r,h*.75,KN,{top:r*.92}));const c=k.cyl(r*.9,h*.3,o.cap||KN,{top:r*.8});c.position.z+=h*.7;g.add(c);if(o.dot){const d=k.cyl(.02,.01,'#cfd3d2');d.position.set(0,r*.6,h);g.add(d)}return g};
/* one module; f = face group (x right, y to the back, z up), cx, cy = middle in units */
const mod=(m,f,cx,cy,mid)=>{const D=KAY_MODS[m],W=D.w*U,H=D.h*U,P=(o,x,y,z=0)=>put(f,o,cx+x*U-W/2,cy+H/2-y*U,z),G=new T.Group;f.add(G);G.position.set(cx,cy,0);
 const plate=k.rbox(W-.025,H-.025,.2,.03,TOP,.012);plate.position.z=-.2;G.add(plate);if(mid)k.part(mid,plate,{zoom:14});
 const by={};for(const q of D.k)(by[q[0]]??=[]).push(q);for(const c in by){const o=caps(by[c],H,W);G.add(o);k.part(c,o,{press:.05,zoom:by[c].length>20?16:6})}
 const dy={};for(const d of DISP[m]||[]){const [c,a,b,e,h]=d,g=dy[c]??=new T.Group;put(g,k.rbox((e-a)*U,(h-b)*U,.05,.03,RIM,.01),((a+e)/2)*U-W/2,H/2-((b+h)/2)*U,.0);put(g,new T.Mesh(new T.PlaneGeometry((e-a)*U-.05,(h-b)*U-.05),DK),((a+e)/2)*U-W/2,H/2-((b+h)/2)*U,.054)}
 for(const c in dy){G.add(dy[c]);k.part(c,dy[c],{zoom:7})}
 G.add(sheet(D.w,D.h,g=>{for(const q of D.k)if(q[5])legend(g,q[1],q[2],q[3],q[5])},.176));if(DRAW[m])G.add(sheet(D.w,D.h,DRAW[m],.062));
 if(m=='trm'){const L=new T.Group,q=k.rbox(207*.3559*U,295*.3559*U,.03,.1,M('#2c3033',{metalness:.3,roughness:.5}),.01);P(q,(792.5-243.5)*.3559,(393.5-180)*.3559);k.part('t-lever',q,{zoom:7});
  P(k.box(32*.3559*U,170*.3559*U,.02,'#020202'),(793-243.5)*.3559,(387-180)*.3559,.03);
  for(const s of [-1,1]){const g=new T.Group;for(let i=0;i<34;i++)put(g,k.box(.13,.035,.02,i<17?'#c9d63a':'#3a3f2a'),0,(i-16.5)*.0795,0);P(g,(792.5+s*84-243.5)*.3559,(387-180)*.3559,.035);k.part('t-bar',g,{zoom:7})}
  for(const s of [-1,1]){const a=k.shape?k.box(.09,.34,1.05,MET):0;put(L,a,s*.2,0,.5);const h=k.cyl(.235,.86,M('#5a4a3c',{metalness:.55,roughness:.35}),{top:.29});h.rotation.y=s*Math.PI/2;put(L,h,s*.05,0,1.12);const e=k.cyl(.22,.06,M('#2c2825',{metalness:.4}));e.rotation.y=s*Math.PI/2;put(L,e,s*.93,0,1.12)}
  P(L,(792.5-243.5)*.3559,(387-180)*.3559,.03);L.rotation.x=.0;k.part('t-lever',L,{zoom:7})}
 if(m=='mem'){const n=knob(.27,.5,{});P(n,(940.7-148)*.3323,(281.5-178.7)*.3323);k.part('m-knob',n,{turn:1,zoom:5});const r=k.ring(.31,.27,.04,'#3b4043');P(r,(940.7-148)*.3323,(281.5-178.7)*.3323);
  const side=new T.Group;put(side,k.rbox(90*.3323*U,.03,.04,.01,RIM,.005),0,0);const b=new T.Group;b.add(k.rbox(.22,30*U+.1,.04,.03,RIM,.01));for(let i=0;i<24;i++)put(b,k.box(.15,.026,.02,i<10?'#c9d63a':'#3a3f2a'),0,(i-11.5)*.0405,.04);P(b,(964.5-148)*.3323,(369-178.7)*.3323);k.part('m-barg',b,{zoom:5})}
 if(m=='mfm'){[252.5,330,411.5,488.5,567].forEach(y=>{const n=knob(.23,.5);P(n,(683.5-190)*.3551,(y-205)*.3551);k.part('f-knob',n,{turn:1,press:.04,zoom:6})});
  const j=new T.Group;j.add(k.cyl(28*U,.05,RIM));const sk=k.cyl(.52,.3,M('#141516',{roughness:.8}),{top:.3});put(j,sk,0,0,.05);put(j,k.cyl(.16,.5,KN),0,0,.3);const t=k.wheel?k.cyl(.4,.75,KN,{top:.46}):0;put(j,t,0,0,.7);put(j,k.cyl(.5,.14,KN),0,0,1.42);put(j,k.cyl(.33,.16,KN,{top:.27}),0,0,1.54);for(let i=0;i<24;i++){const a=i*Math.PI/12,z=k.box(.05,.05,.13,'#26292b');z.position.set(Math.cos(a)*.5,Math.sin(a)*.5,1.5);z.rotation.z=a;j.add(z)}P(j,(904.7-190)*.3551,(303-205)*.3551);k.part('f-joy',j,{turn:1,zoom:7})}
 if(m=='dcm'){[851.5,925.5].forEach((y,i)=>{const n=knob(.25,.5);P(n,(970-201.7)*.355,(y-802.5)*.355);k.part(i?'d-kn2':'d-kn1',n,{turn:1,zoom:5})});const w=new T.Group;w.add(k.cyl(.84,.05,RIM));put(w,k.cyl(.76,.22,KN,{top:.7}),0,0,.05);put(w,k.cyl(.4,.02,'#1d2022'),0,0,.27);put(w,k.cyl(.12,.03,'#050505'),0,.5,.26);P(w,(749.5-201.7)*.355,(1089.5-802.5)*.355);k.part('d-wheel',w,{turn:1,zoom:6})}
 if(m=='bar'){/* brackets around the two groups on the right */for(const [a,s] of [[962,1],[1121.5,1]])for(const y of [3.4,15.1])P(k.box(3.5*U,.015,.006,'#9da2a3'),a+2,y,.002)}
 return G};

if(id=='menu'){/* 417.85 x 270.1 x 91.7 mm */
 const G=k.group(S,0,0,0),W=417.85*U,H=270.1*U;const b=k.rbox(W,H,.9,.12,BODY,.03);put(G,b,0,0,-.45);k.part('p-body',b,{zoom:22});put(G,k.rbox(W-1.2,H-1.4,1.5,.15,M('#26292b',{roughness:.6}),.05),0,0,-1.95);
 const sw=332*U,sh=sw*.6035,cx=-.55,s=k.screen(sw,sh,1400,(g,w,h)=>KAY_CANVAS(g,w,h,'keyer'));put(G,k.box(sw+.16,sh+.16,.03,'#020303'),cx,-.12,.45);put(G,s,cx,-.12,.482);k.part('p-screen',s,{zoom:18});
 [0,1,2,3,4].forEach(i=>{const n=knob(.23,.55,{cap:M('#8b9092',{metalness:.5,roughness:.35})});put(G,n,W/2-.62,sh/2-.12-1.35-i*((sh-2.1)/4.6),.45);k.part('p-knob',n,{turn:1,press:.05,zoom:7})});
 const lg=k.cyl(.24,.02,'#0f8d99');put(G,lg,-W/2+.65,H/2-.55,.45);put(G,k.text('GV',{h:.2,color:'#f2f6f6'}),-W/2+.65,H/2-.55,.475);
 const usb=()=>{const g=new T.Group;g.add(k.rbox(.52,.24,.05,.02,'#a5abad'));put(g,k.box(.42,.15,.02,'#0b0c0d'),0,0,.045);put(g,k.box(.36,.05,.03,'#e9edec'),0,.03,.05);return g};
 const R=new T.Group;R.position.set(W/2,0,0);R.rotation.y=Math.PI/2;G.add(R);[-.45,.45].forEach(y=>{const u=usb();u.rotation.z=Math.PI/2;put(R,u,0,-2.6+y,0);k.part('p-usbs',u,{zoom:5,az:-.5})});
 const B=new T.Group;B.position.set(0,0,-1.95);B.rotation.y=Math.PI;G.add(B);[-.45,.45].forEach(x=>{const u=usb();put(B,u,3.4+x,-2.4,0);k.part('p-usbr',u,{zoom:5})});
 const v=new T.Group;v.add(k.rbox(3.2,3.2,.08,.12,MET,.02));for(const a of [-1,1])for(const c of [-1,1])put(v,k.cyl(.085,.03,'#0b0c0d'),a*1.25,c*1.25,.08);put(B,v,0,.3,0);k.part('p-vesa',v,{zoom:8});
 return}

/* ===== the control panel, flat support, aux module at 45 degrees ===== */
const IW=1517,ST=145,BH=18.5,DEP=ST*4+BH,W=(IW+17)*U,Q=(DEP+34.6)*U,g=k.group(S,0,0,0),f=k.face(g,'top',0,0,0),X=x=>(x-IW/2)*U,Y=y=>(DEP/2-y)*U;
const base=k.rbox(W,Q,(84.3-6)*U,.2,BODY,.03);put(f,base,0,0,-(84.3)*U);k.part('w-frame',base,{zoom:46});
const frame=k.rbox(W,Q,.12,.16,RIM,.02);put(f,frame,0,0,-.14);
const src=(y,n)=>mod('src',f,X(797/2),Y(y+ST/2),n?'w-src':'w-src');
const y=[0,ST,2*ST,3*ST+BH],xa=797,TR=289,LE=143,RI=288;
y.forEach((v,i)=>{src(v,!i);const tl=i%2==1;mod('trm',f,X(xa+(tl?TR/2:LE+TR/2)),Y(v+ST/2),'w-trm');mod('lem',f,X(xa+(tl?TR+LE/2:LE/2)),Y(v+ST/2),'w-lem')});
const rx=X(xa+TR+LE+RI/2);const blank=k.rbox(RI*U-.02,ST*U-.02,.2,.03,TOP,.012);put(f,blank,rx,Y(ST/2),-.2);k.part('w-blank',blank,{zoom:12});
mod('dcm',f,rx,Y(y[1]+ST/2),'w-dcm');mod('mfm',f,rx,Y(y[2]+ST/2),'w-mfm');mod('mem',f,rx,Y(y[3]+ST/2),'w-mem');mod('bar',f,0,Y(3*ST+BH/2),'w-bar');
/* local aux, tilted */
const A=new T.Group;A.position.set(X(-8.5),0,-Q/2);g.add(A);A.rotation.x=Math.PI/4;const af=k.face(A,'top',0,0,0),AW=813.7*U,AD=185.7*U;const ab=k.rbox(AW,AD,1.1,.14,BODY,.03);put(af,ab,AW/2,AD/2+.05,-1.22);put(af,k.rbox(AW,AD,.12,.14,RIM,.02),AW/2,AD/2+.05,-.14);k.part('w-aux',ab,{zoom:26});
mod('aux',af,AW/2,AD/2+.02,'w-aux');put(af,k.box(3.1,.28,.01,'#0f8d99'),AW-1.9,AD-.18,-.015);put(af,k.text('GRASS VALLEY',{h:.17,color:'#eef4f4'}),AW-1.9,AD-.18,-.004);
for(const s of [.12,.5,.88]){const b=k.box(.35,2.6,.5,MET);b.rotation.x=0;put(g,b,X(-8.5)+AW*s,-1.35,-Q/2-1.5)}
for(const s of [-1,1])for(const t of [-1,1])put(g,k.box(1.6,.3,.7,MET),s*(W/2-2.2),-(84.3*U)-.12,t*(Q/2-1.4));
}
