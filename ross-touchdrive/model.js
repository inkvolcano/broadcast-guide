/* Ross TouchDrive 3D model. All sizes are inches, read from Ross's own DXF drawings (TD Modular, Sep 2023+).
   Deck: X from the left edge, s along the slope from the front (or lower) edge of each section, z out of the panel.
   1 inch = TD_S units. */
const TD_S=.25,TD_BW=21.94;
const TD_U={
 15:['SELF|LUMA','AUTO|LINEAR','CHR','DVE','SHOW|ALPHA','ME|1','ME|2','ME|P/P','MME|1','MME|2','AUX','MEM|BNK 0','MEM|BNK 1','CC|BNK 1','CC|BNK 2'],
 25:['SELF|LUMA','AUTO|LINEAR','CHR','DVE','SHOW|ALPHA','ME|1','ME|2','ME|P/P','MME|1','MME|2','MME|3','MME|4','AUX|1','AUX|2','AUX|3','MEM|BNK 0','MEM|BNK 2','MEM|BNK 4','MEM|BNK 6','MEM|BNK 8','CC|BNK 1','CC|BNK 2','CC|BNK 3','CC|BNK 4','CC|BNK 5'],
 35:['SELF|LUMA','AUTO|LINEAR','CHR','DVE','SHOW|ALPHA','ME|1','ME|2','ME|P/P','MME|1','MME|2','MME|3','MME|4','CNV|1','CNV|2','ULTR|SCN','','KEY|PV','CK|1','CK|2','CK|3','AUX|1','AUX|2','AUX|3','AUX|4','AUX|5','MEM|BNK 0','MEM|BNK 2','MEM|BNK 4','MEM|BNK 6','MEM|BNK 8','CC|BNK 1','CC|BNK 2','CC|BNK 3','CC|BNK 4','CC|BNK 5']};
const TD_UID=l=>({SELF:'u-self',AUTO:'u-auto',CHR:'u-chr',DVE:'u-dve',SHOW:'u-alpha',ME:'u-me',MME:'u-mme',CNV:'u-cnv',ULTR:'u-ultr',KEY:'u-keypv',CK:'u-ck',AUX:'u-aux',MEM:'u-mem',CC:'u-cc'}[l.split('|')[0]]||'u-blank');
/* [rows]: f = frames [x,w]; bus = first column of each group of five; v = row displays; K/T = first button of the keyer and transition blocks; fd = fader */
const TD_P={
 td1c:{w:17.95,rx:0,sec:[[0,6.6],[10,6.23]],glow:['blue'],rows:[
   {f:[[.52,16.9]],n:15,bus:[.84,5.13,9.41],disp:[.84,5.12,9.41],v:[13.64],th:[13.6],fd:15.22,cut:[15.35,16.29],title:[['TRANSITION',13.64,3.3]]},
   {f:[[.52,16.9]],K:.9,T:5.18,S:9.47,j:[15.51,1.9],usb:14.26,title:[['KEYERS',.9,3.7],['TRANSITION',5.18,3.7],['SYSTEM CONTROL',9.47,7.5]]}]},
 td1:{w:27.94,rx:15.27,box:[2.91,1,9.5],usb3:[7.92,-1.07],sec:[[0,6.54],[20,3.5]],glow:['blue'],rows:[
   {f:[[.52,14.72],[15.8,11.62]],n:15,bus:[.82,5.15,9.48],disp:[.82,5.15,9.48],v:[13.72],th:[13.67],K:16.19,T:20.45}],top:'sys',tx:15.79},
 td2:{w:27.94,rx:15.27,box:[2.85,.93,12.9],usb3:[14.22,.22],sec:[[0,6.6],[10,6.13],[30,3.5]],glow:['purple','blue'],rows:[
   {f:[[.52,14.72],[15.8,11.62]],n:15,bus:[.82,5.15,9.48],disp:[.82,5.15,9.48],v:[13.72],th:[13.67],K:16.19,T:20.45},
   {f:[[.52,14.72],[15.8,11.62]],n:15,bus:[.82,5.15,9.48],disp:[.82,5.15,9.48],v:[13.72],th:[13.67],T:16.16,K:23.17}],top:'sys',tx:15.79},
 td2s:{w:41.04,rx:23.95,box:[11.17,1.5,13],usb3:[14.22,.27],sec:[[0,6.6],[10,6.13],[30,3.5]],glow:['purple','blue'],rows:[
   {f:[[.52,8.6],[9.27,14.6],[24.49,4.31],[28.96,11.51]],n:25,bus:[.82,5.13,9.52,13.85,18.18],disp:[.81,5.12,9.52,13.85,18.18],v:[22.41],th:[22.37],M:24.93,K:29.29,T:33.55},
   {f:[[.52,8.6],[9.27,14.6],[24.49,4.31],[28.96,11.51]],n:25,bus:[.82,5.13,9.52,13.85,18.18],disp:[.81,5.12,9.52,13.85,18.18],v:[22.41],th:[22.37],M:24.93,T:29.26,K:36.27}],top:'sys',tx:24.49},
 td3s:{w:41.04,rx:23.95,box:[13.68,1.5,18],usb3:[20.15,2.62],sec:[[0,6.6],[10,6.2],[20,6.1],[40,3.5]],glow:['purple','green','blue'],rows:[
   {f:[[.52,8.6],[9.27,14.6],[24.49,4.31],[28.96,11.51]],n:25,bus:[.82,5.13,9.52,13.85,18.18],disp:[.81,5.12,9.52,13.85,18.18],v:[22.41],th:[22.37],M:24.93,K:29.29,T:33.55},
   {f:[[.52,8.6],[9.27,14.6],[24.49,4.31],[28.96,11.51]],n:25,bus:[.82,5.13,9.52,13.85,18.18],disp:[.81,5.12,9.52,13.85,18.18],v:[22.41],th:[22.37],M:24.93,T:29.26,K:36.27},
   {f:[[.52,8.6],[9.27,14.6],[24.49,4.31],[28.96,11.51]],n:25,bus:[.82,5.13,9.52,13.85,18.18],disp:[.81,5.12,9.52,13.85,18.18],v:[22.41],th:[22.37],M:24.93,K:29.29,T:33.55}],top:'sys',tx:24.49}};
{const F=[[.73,10.28],[11.08,8.63],[19.78,14.63],[35.05,4.34],[39.45,11.54],[51.6,6.06]],
 b=(o)=>({f:F,n:35,bus:[2.65,6.96,11.34,15.65,20.05,24.38,28.71],disp:[2.64,6.95,11.34,15.65,20.04,24.37,28.7],v:[1.15,32.94],th:[1.12,32.89],M:35.45,...o}),KT={K:39.82,T:44.08},TK={T:39.79,K:46.8};
 TD_P.td3={w:58.36,rx:34.45,box:[24.18,1.53,18],usb3:[19.98,3.04],sec:[[0,6.6],[10,6.2],[20,6.5],[40,1.78]],glow:['purple','green','blue'],top:'strip',rows:[b({...KT,P:51.6}),b({...TK,N:51.6}),b({...KT,X:51.6})]};
 TD_P.td4={w:58.36,rx:34.45,box:[24.18,1.6,18],usb3:[25.44,6.41],sec:[[0,6.6],[10,6.2],[20,6.24],[30,6.47],[50,1.78]],glow:['green','blue','yellow','purple'],top:'strip',rows:[b({...KT,P:51.6}),b({...TK,N:51.6}),b({...KT,X:51.6}),b({...TK,X:51.6})]}}
const TD_FH=5.4,TD_FS=i=>i?.39:.86;                       /* height of a module; its distance from the lower edge of the section */
const TD_LED={blue:'#1f63b8',purple:'#5f2fb4',green:'#1f8a48',yellow:'#a3a71c',white:'#c9cbcc',flex:'#79b87f'};

/* Small touch displays, drawn after the pictures in the manual (page in brackets). */
const TD_DRAW={
 wipe(c,w,h){const u=h/140;c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#0d2b57';c.fillRect(0,0,w,32*u);c.fillStyle='#fff';c.font=`600 ${20*u}px Arial`;c.textBaseline='middle';c.textAlign='left';c.fillText('Wipe',12*u,17*u);c.textAlign='center';c.strokeStyle='#4d74a8';c.lineWidth=2*u;c.strokeRect(w-92*u,5*u,84*u,22*u);c.font=`600 ${14*u}px Arial`;c.fillText('Rate:015',w-50*u,17*u);
  const a=(w-16*u)/3;for(let i=0;i<3;i++){c.strokeStyle='#cfd6de';c.strokeRect(6*u+i*(a+2*u),40*u,a-2*u,92*u)}const x=6*u+a/2;c.fillStyle='#fff';c.fillRect(x-40*u,66*u,44*u,40*u);c.strokeStyle='#fff';c.strokeRect(x-40*u,66*u,76*u,40*u);c.font=`${26*u}px Arial`;c.fillText('→',x+20*u,86*u);c.font=`${17*u}px Arial`;c.fillText('Forward',6*u+a*1.5+2*u,86*u);c.fillText('X:50.0%',6*u+a*2.5+4*u,76*u);c.fillText('Y:50.0%',6*u+a*2.5+4*u,98*u)},
 keys(c,w,h){const u=h/140,L=[['#b9481f','M1','','Auto','8'],['#9c1b22','15','','DVE','8'],['#1487c4','CAM 1','','Auto','5'],['#0f8f4d','8','7','Split','5'],['#b9481f','M3','','Auto','8'],['#0f8f4d','3','','CK1','8']],a=w/6;c.fillStyle='#0d2b57';c.fillRect(0,0,w,h);c.textBaseline='middle';L.forEach((q,i)=>{c.fillStyle=q[0];c.fillRect(i*a+1,34*u,a-2,h);c.textAlign='center';c.fillStyle='#fff';c.font=`700 ${20*u}px Arial`;c.fillText(i+1,i*a+a/2,18*u);c.textAlign='left';c.font=`${15*u}px Arial`;c.fillText(q[1],i*a+5*u,48*u);c.fillText(q[2],i*a+5*u,64*u);c.fillText(q[3],i*a+5*u,92*u);c.fillText('Rate:'+q[4],i*a+5*u,112*u)})},
 mem(c,w,h){const u=h/140;c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#0d2b57';c.fillRect(0,0,w,32*u);c.fillStyle='#fff';c.textBaseline='middle';c.textAlign='left';c.font=`600 ${17*u}px Arial`;c.fillText('Memory • 00 • Mem',8*u,17*u);c.textAlign='right';c.fillText('EFF Rate:015',w-8*u,17*u);c.textAlign='left';c.font=`${15*u}px Arial`;c.fillText('Inclusions:',8*u,48*u);[['ME P/P',.22,48],['ME 2',.6,48],['MiniME 1',.22,68],['MiniME 2',.42,68],['Canvas 1',.22,88],['CK 2',.42,110],['CK 4',.8,110]].forEach(([t,x,y])=>c.fillText(t,w*x,y*u));c.strokeStyle='#cfd6de';c.lineWidth=2*u;c.strokeRect(14*u,68*u,54*u,58*u);c.textAlign='center';c.font=`600 ${28*u}px Arial`;c.fillText('5',41*u,90*u);c.font=`${13*u}px Arial`;c.fillText('Bank',41*u,115*u)},
 cc(c,w,h){const u=h/140;c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#0ea65a';c.fillRect(0,0,w,32*u);c.fillStyle='#fff';c.textBaseline='middle';c.textAlign='left';c.font=`600 ${17*u}px Arial`;c.fillText('CC-CC201',34*u,17*u);c.textAlign='right';c.fillText('1/3',w-10*u,17*u);const a=w/6;c.textAlign='center';['Start|Record','Edit','Delete','Append','Copy','Paste'].forEach((t,i)=>{c.strokeStyle='#cfd6de';c.lineWidth=2*u;c.strokeRect(i*a+3*u,38*u,a-6*u,42*u);c.font=`${14*u}px Arial`;t.split('|').forEach((s,j,l)=>c.fillText(s,i*a+a/2,(l.length>1?51+j*17:59)*u))});c.font=`600 ${20*u}px Arial`;c.fillText('Bank 2',w*.2,104*u);c.fillText('CC 1*',w*.52,104*u);c.fillStyle='#cfd6de';c.fillRect(w*.08,122*u,w*.24,2*u);c.fillRect(w*.4,122*u,w*.24,2*u)},
 row(c,w,h){const u=w/140,B=(y,t,s,k)=>{c.fillStyle='#14305f';c.fillRect(4*u,y*u,132*u,k*u);c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.font=`600 ${23*u}px Arial`;c.fillText(t,24*u,(y+k/2-(s?6:0))*u);if(s){c.font=`${12*u}px Arial`;c.fillText(s,24*u,(y+k/2+15)*u)}if(k<80){c.beginPath();c.moveTo(16*u,(y+k/2-9)*u);c.lineTo(6*u,(y+k/2)*u);c.lineTo(16*u,(y+k/2+9)*u);c.fill()}};c.fillStyle='#000';c.fillRect(0,0,w,h);B(4,'Key 1','M1',62);B(146,'ME P/PA','',126);B(276,'','',34);c.font=`600 ${15*u}px Arial`;c.fillText('HyperMax01',14*u,293*u);B(352,'BKGD A','MiniME1',62);B(430,'PST A','ME 1',62)},
 mnem(c,w,h){c.fillStyle='#07090b';c.fillRect(0,0,w,h);c.fillStyle='#20262c';for(let i=0;i<5;i++)c.fillRect(i*w/5+3,3,w/5-6,h-6)},
 blank(c,w,h){c.fillStyle='#07090b';c.fillRect(0,0,w,h)}};

function tdBuild(k,id){
 const F={n:[0,-.55,1],az:0,el:.16};                       /* where the camera goes for a part on the sloped top: from the operator's side */
 const T=k.T,D=TD_P[id],R=new T.Group;R.scale.setScalar(TD_S);k.scene.add(R);
 /* matte colours without shine, so that black stays black under the kit's lights */
 const mats={},L=(c,o={})=>mats[c+JSON.stringify(o)]??=(()=>{const m=new T.MeshPhongMaterial({color:c,specular:0,shininess:1,...o});m.color.convertSRGBToLinear();return m})();
 const BLK=L('#0c0d0f'),DECK=L('#2e3134'),BODY=L('#3a3e43'),RUB=L('#0c0d0e'),MET=k.mat('#b9bfc2',{metalness:.8,roughness:.3});
 /* fold points: a = along the desk, h = height, both from the front edge of the deck */
 const P=[[0,0]];D.sec.forEach(([a,l])=>{const r=a*Math.PI/180,q=P.at(-1);P.push([q[0]+l*Math.cos(r),q[1]+l*Math.sin(r)])});
 const nS=D.sec.length,dep=P[nS][0],base=id=='td1c'?2.32:3.46,W=D.w;
 const O=k.put(R,new T.Group,-W/2,base,dep/2);           /* origin: front left corner of the deck; along = -z */
 const sec=D.sec.map(([a],i)=>{const g=k.put(O,new T.Group,0,P[i][1],-P[i][0]);g.rotation.x=-(90-a)*Math.PI/180;return g});
 const rad=a=>a*Math.PI/180;
 /* points at depth d below the deck, mitred at the folds */
 const off=(i,d)=>{const a0=D.sec[Math.max(0,i-1)][0],a1=D.sec[Math.min(nS-1,i)][0],m=rad((a0+a1)/2),c=Math.cos(rad((a1-a0)/2));return [P[i][0]+d*Math.sin(m)/c,P[i][1]-d*Math.cos(m)/c]};
 const prof=(i0,i1,d,e0=0,e1=0)=>{const r=[];for(let i=i0;i<=i1;i++){let q=off(i,d);if(i==i0&&e0){const a=rad(D.sec[i][0]);q=[P[i][0]+e0*Math.cos(a)+d*Math.sin(a),P[i][1]+e0*Math.sin(a)-d*Math.cos(a)]}if(i==i1&&(e1||i1==nS)){const a=rad(D.sec[i-1][0]);q=[P[i][0]-e1*Math.cos(a)+d*Math.sin(a),P[i][1]-e1*Math.sin(a)-d*Math.cos(a)]}r.push(q)}return r};
 const slab=(pts,w,m,b=.05)=>{const o=k.plate(pts,w,m,b);o.rotation.y=Math.PI/2;return o};
 const nl=D.rx?nS-1:nS;                                   /* the left side ends one section earlier */
 /* deck plate, .18 inch */
 const dk=new T.Group;O.add(dk);
 D.sec.forEach(([a,l],i)=>{const x0=i<nl?0:D.rx,w=W-x0,r=.45,first=!i,last=i==nS-1,lt=i==nl-1&&nl<nS,s=new T.Shape;
  const bl=first?r:0,br=first?r:0,tr=last?r:0,tl=last||lt?r:0;
  s.moveTo(bl,0);s.lineTo(w-br,0);if(br)s.absarc(w-br,br,br,-Math.PI/2,0);s.lineTo(w,l-tr);if(tr)s.absarc(w-tr,l-tr,tr,0,Math.PI/2);s.lineTo(tl,l);if(tl)s.absarc(tl,l-tl,tl,Math.PI/2,Math.PI);s.lineTo(0,bl);if(bl)s.absarc(bl,bl,bl,Math.PI,Math.PI*1.5);
  const o=k.ext(s,.18,DECK,.02);k.put(sec[i],o,x0,0,-.18);dk.attach(o)});
 k.part('deck',dk,{at:[W*.3,.02,-.4],n:[0,.6,1]});
 /* body under the deck */
 const B=new T.Group;O.add(B);
 if(id=='td1c'){const t=prof(0,2,.18,.53,.1);k.put(B,slab([[.53,-2.04],[12.67,-2.04],[12.67,t[2][1]],[t[2][0],t[2][1]],t[1],t[0]],W-.98,BODY),.49,0,0)}
 else{const mk=(n,x0,x1)=>{const t=prof(0,n,.18,.64,n==nS?.45:0),u=prof(0,n,1.74,.64,n==nS?.45:0).reverse();k.put(B,slab([...t,...u],x1-x0,BODY),x0,0,0)};mk(nl,.39,D.rx+.5);mk(nS,D.rx+.3,W-.39)}
 k.part('body',B,{at:[W*.25,-.9,-.6]});
 /* computer box under it, ports at the back */
 let rear;const RW=id=='td1c'?16.95:TD_BW;
 if(D.box){const [x,b0,b1]=D.box,H=-3.06,lo=prof(0,nl,1.7,.64),hAt=y=>{for(let i=1;i<lo.length;i++)if(y<=lo[i][0])return lo[i-1][1]+(y-lo[i-1][0])/(lo[i][0]-lo[i-1][0])*(lo[i][1]-lo[i-1][1]);return lo.at(-1)[1]};
  const top=[[b0,hAt(b0)],...lo.filter(q=>q[0]>b0&&q[0]<b1),[b1,hAt(b1)]];const bx=k.put(O,new T.Group,x,0,0);bx.add(slab([[b0,H],[b1,H],...top.reverse()],RW,BODY));if(id=='td1')k.put(bx,slab([[6.5,-1.8],[9.45,-1.8],[9.45,-.75],[7.2,-1.6]],12,BODY),W-.39-12-x,0,0);k.part('cpu',bx,{at:[RW/2,-2.5,-b0],zoom:8});
  rear=k.put(O,new T.Group,x+RW,H,-b1)}
 else rear=k.put(O,new T.Group,W-.49,-2.04,-12.67);
 rear.rotation.y=Math.PI;                                  /* u to the right and v up when you look at the back */
 tdRear(k,rear,id,RW);
 /* supports: feet on the TD1C, legs on the others */
 {const g=new T.Group;O.add(g);
  if(id=='td1c')for(const [x,y] of [[1.6,1.6],[W-1.6,1.6],[1.6,11.6],[W-1.6,11.6]]){const f=k.cyl(.32,.28,RUB);f.rotation.x=-Math.PI/2;k.put(g,f,x,-2.32,-y)}
  else{const near=D.w<30,Y={td1:[2.2,6],td2:[2.2,11.5],td2s:[3.9,11.5]}[id]||[3.9,16.7],fx=near?2.6:4.4,tx=near?1.25:1.3;
   for(const s of [0,1])for(const y of Y){const lo=prof(0,nl,1.74,.64);let h=0;for(let i=1;i<lo.length;i++)if(y>=lo[i-1][0]&&y<=lo[i][0]+.01)h=lo[i-1][1]+(y-lo[i-1][0])/(lo[i][0]-lo[i-1][0])*(lo[i][1]-lo[i-1][1]);
    const X=v=>s?W-v:v,H=-3.18,e=fx-.45,p=k.plate([[tx,h],[tx+.12,h],[e+.05,H+.1],[fx+.35,H+.1],[fx+.35,H],[e,H]].map(q=>[X(q[0]),q[1]]),.8,BODY,.02);k.put(g,p,0,0,-y-.4);const f=k.cyl(.34,.28,RUB);f.rotation.x=-Math.PI/2;k.put(g,f,X(fx),-3.46,-y)}}
  k.part('legs',g,{at:[id=='td1c'?1.6:3,id=='td1c'?-2.2:-2.2,id=='td1c'?-1.3:-3.4],zoom:6})}
 /* air holes at the back of the raised part (TD1, TD2 and TD2S) */
 {const v={td1:3.1,td2:5.3,td2s:5.3}[id];if(v){const i=nS-1,q=k.put(sec[i],new T.Group,W-v-3.42,D.sec[i][1]-.45,-1);q.rotation.x=-Math.PI/2;tdHex(k,q,26,4,.3,.25)}}
 if(D.usb3){const i=nS-1,g=k.put(O,new T.Group,D.rx+.3,D.usb3[1],-D.usb3[0]);g.rotation.y=-Math.PI/2;const q=new T.Group;g.add(q);q.rotation.z=-rad(D.sec[i][0]);q.add(k.frame(.62,.3,.03,.04,.02,MET));q.add(k.box(.52,.2,.02,'#050606'));k.put(q,k.box(.42,.07,.05,'#1b63c9'),0,.03,0);k.part('usb3',q,{n:[0,0,1],zoom:3,az:id=='td1'?-.7:.2,el:.12})}

 /* ---- modules ---- */
 const merge=(geo,pos,m)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position.array,n=g.attributes.normal.array,v=new Float32Array(p.length*pos.length),q=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}q.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(q,3));return k.mesh(G,m)};
 const geo=(w,h,d,r,b)=>k.rbox(w,h,d,r,BLK,b).geometry,G={s:geo(.47,.47,.15,.06,.045),b:geo(.59,.59,.15,.07,.05),f:geo(.62,.62,.16,.13,.05),hs:geo(.55,.55,.05,.05,.01),hb:geo(.67,.67,.05,.06,.01),hf:geo(.72,.72,.05,.15,.01)},SZ={s:.53,b:.65,f:.69};
 const glow=c=>L(TD_LED[c]);
 const inks=[];
 /* one row of modules */
 const row=(r,i)=>{const g=k.put(sec[i],new T.Group,0,TD_FS(i),0),col=D.glow[i%D.glow.length]||'blue',bag={},lab=[],titles=[];
  const add=(id,t,x,y,l,c)=>{((bag[id]??={})[t+'|'+(c||col)]??=[]).push([x+SZ[t]/2,y+SZ[t]/2,.03]);if(l)lab.push([l,x+SZ[t]/2,y+SZ[t]/2,t])};
  const disp=(id,x,y,d,w=3.82,h=1.08)=>{const q=new T.Group;q.add(k.rbox(w+.06,h+.06,.03,.03,'#050607',.005));k.put(q,k.screen(w,h,w>h?496:Math.round(w*130),TD_DRAW[d]),0,0,.034);k.part(id,k.put(g,q,x+w/2,y+h/2,.05),F)};
  const frame=(x,w)=>{const s=k.rbox(w,TD_FH,.05,.06,BLK,.01);k.put(g,s,x+w/2,TD_FH/2,0);for(const a of [.17,w-.17])for(const b of [.17,TD_FH-.17]){const c=k.put(g,k.cyl(.12,.03,MET,{seg:20}),x+a,b,.04);c.add(k.put(new T.Group,k.cyl(.055,.032,'#050606',{seg:6}),0,0,0))}};
  r.f.forEach(q=>frame(...q));
  if(r.n){const L=TD_U[r.n];for(let n=0;n<r.n;n++){const x=r.bus[Math.floor(n/5)]+.79*(n%5);add('bus-pst','b',x,.34);add('bus-bg','b',x,1.13);add('bus-key','b',x,3.61);add(TD_UID(L[n]),'s',x+.06,4.51,L[n])}
   r.disp.forEach(x=>disp('mnem',x,2.21,'mnem'));r.v.forEach(x=>disp('row-disp',x,.38,'row',1.08,3.82));r.th.forEach(x=>{add('touch-home','s',x,4.51,'TOUCH|HOME');add('touch-lock','s',x+.62,4.51,'TOUCH|LOCK')})}
  if(r.M){const m=[['ALL','m-all'],['LOCAL|ROW','m-local'],['STORE','m-store'],['7','m-num'],['8','m-num'],['9','m-num'],['ME','m-me'],['ATTRIB','m-attrib'],['MENU','m-menu'],['4','m-num'],['5','m-num'],['6','m-num'],['MME','m-mme'],['ME|RATE','m-merate'],['PGM','m-pgm'],['1','m-num'],['2','m-num'],['3','m-num'],['CNVS','m-cnvs'],['KEY|RATE','m-keyrate'],['MEM|AI','m-ai'],['+/-|UNDO','m-undo'],['0|P/P','m-num'],['.','m-dot'],['CHR','m-chr'],['EFF|RATE','m-effrate'],['EFF|DISS','m-effdiss'],['BANK','m-bank'],['CLEAR','m-clear'],['ENTER','m-enter']];
   m.forEach(([l,d],n)=>add(d,'s',r.M+.62*(n%6),2.87-.62*Math.floor(n/6),l));disp('m-disp',r.M-.09,3.84,'mem');titles.push(['MEMORY',r.M,3.7])}
  if(r.K!=null){for(let n=0;n<6;n++){add('k-sel','s',r.K+.62*n,2.87,'SEL');add('k-cut','s',r.K+.62*n,1.98,'CUT');add('k-auto','s',r.K+.62*n,1.36,'AUTO')}disp('k-disp',r.K-.09,3.84,'keys');titles.push(['KEYERS',r.K,3.7])}
  if(r.T!=null){const x=r.T;for(let n=0;n<6;n++)add('t-key','s',x+.64*n,2.87,'KEY|'+(n+1));add('t-bkgd','s',x,2.25,'BKGD');
   [['TRANS|1','t-user'],['TRANS|2','t-user'],['TRANS|3','t-user'],['ROLL|CLIP','t-roll']].forEach(([l,d],n)=>add(d,'s',x+1.27+.64*n,1.98,l));[['DISS','t-diss'],['WIPE','t-wipe'],['DVE','t-dve'],['MEDIA|WIPE','t-media']].forEach(([l,d],n)=>add(d,'s',x+1.27+.64*n,1.36,l));
   add('t-cut','b',x+(id=='td1c'?1.95:1.84),.39,'CUT');add('t-auto','b',x+(id=='td1c'?3.05:3.06),.39,'AUTO');disp('t-disp',x-.06,3.84,'wipe');titles.push(['TRANSITION',x,id=='td1c'?3.7:6.5])}
  if(r.cut){add('t-cut','b',r.cut[0],.35,'CUT');add('t-auto','b',r.cut[1],.35,'AUTO')}
  const fx=r.fd??(r.T!=null&&id!='td1c'?r.T+4.72:null);if(fx!=null)fader(g,fx,r.fd?1.35:.85);
  if(r.S){[['LOCK|HOME','b-lockhome',0,2],['CC|UP','b-ccup',.63,2],['MENU|BACK','b-menuback',0,1.36],['NEXT|(SHIFT)','b-nextshift',.63,1.36]].forEach(([l,d,x,y])=>add(d,'s',r.S+x,y,'~'+l));add('pos-hold','s',12.63,2,'HOLD');add('pos-reset','s',12.63,1.36,'RESET');disp('menu-disp',9.4,3.84,'cc');for(let n=0;n<3;n++)knob(g,9.81+1.5*n,3.28);joy(g,r.j[0],r.j[1])}
  if(r.usb){const q=new T.Group;q.add(k.rbox(.52,1.5,.05,.2,'#2a2d30',.01));k.put(q,k.frame(.3,.6,.04,.04,.02,MET),0,0,.04);k.put(q,k.box(.2,.5,.02,'#050606'),0,0,.05);for(const y of [-.57,.57])k.put(q,k.cyl(.1,.03,MET,{seg:18}),0,y,.05);k.part('usb3',k.put(g,q,r.usb,4.17,.04),F)}
  if(r.N){disp('menu-disp',r.N+.42,3.75,'cc');disp('menu-disp',r.N+.42,1.25,'blank');[['LOCK','b-lock',0,4.32],['CC','b-cc',.62,4.32],['MENU','b-menu',0,3.7],['','b-blank',.62,3.7],['HOME','b-home',0,1.82],['UP|ONE','b-up',.62,1.82],['PREV','b-prev',0,1.2],['NEXT','b-next',.62,1.2]].forEach(([l,d,x,y])=>add(d,'s',r.N+4.6+x,y,l));for(const y of [3.16,.65])for(let n=0;n<3;n++)knob(g,r.N+.87+1.5*n,y);titles.push(['MENU',r.N+.42,5.2])}
  if(r.X){for(let n=0;n<30;n++){const c=n%6;add('flex','f',r.X+(c<3?.41+.76*c:3.2+.76*(c-3)),3.88-.76*Math.floor(n/6),'','flex')}titles.push(['FLEX CONTROL',r.X+.42,5.2])}
  if(r.P){for(let n=0;n<15;n++)add('pos-user','f',r.P+.59+.76*(n%3),3.84-.76*Math.floor(n/3),'','flex');add('pos-hold','s',r.P+3.42,4,'HOLD');add('pos-reset','s',r.P+3.42,3.24,'RESET');joy(g,r.P+4.61,1.55);titles.push(['POSITIONER',r.P+.6,5])}
  flush(g,bag);ink(g,W,TD_FH,lab,r.title||titles)};
 const flush=(g,bag)=>{for(const id in bag){const q=new T.Group;for(const t in bag[id]){const [s,c]=t.split('|'),p=bag[id][t];q.add(merge(G['h'+s],p.map(a=>[a[0],a[1],.04]),L('#050607')));q.add(merge(G[s],p.map(a=>[a[0],a[1],.05]),glow(c)))}const all=Object.values(bag[id]).flat(),f=all[Math.floor((all.length-1)/2)];g.add(q);k.part(id,q,{...F,at:[f[0],f[1],.2]})}};
 /* button texts and section names: one sheet per row, just above the caps */
 const ink=(g,w,h,lab,titles)=>{const N=Math.min(100,4096/w),xs=[...lab.map(l=>l[1]),...titles.map(t=>t[1])],x0=Math.min(...xs)-.5,x1=Math.max(...lab.map(l=>l[1]+.5),...titles.map(t=>t[1]+t[2]+.1)),px=Math.min(130,4096/(x1-x0));
  const sheet=(z,fn)=>{const c=document.createElement('canvas');c.width=Math.round((x1-x0)*px);c.height=Math.round(h*px);const d=c.getContext('2d');d.textAlign='center';d.textBaseline='middle';fn(d,x=>(x-x0)*px,y=>(h-y)*px,px);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(x1-x0,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.raycast=()=>{};m.userData.ink=1;k.put(g,m,(x0+x1)/2,h/2,z)};
  sheet(.206,(d,X,Y,p)=>lab.forEach(([l,x,y,t])=>{const two=l[0]=='~',a=(two?l.slice(1):l).split('|'),big=/^\d/.test(a[0])||a[0]=='+/-'||a[0]=='.',W=(t=='b'?.52:.42)*p;if(two){d.fillStyle='#0b0c0d';d.fillRect(X(x)-.225*p,Y(y),.45*p,.225*p)}
   a.forEach((s,i)=>{let f=big&&!i?(a[0]=='+/-'?.24:.3):t=='b'?.17:big?.11:a.length>1?.145:.15;d.font=`700 ${f*p}px "Barlow Semi Condensed",Arial Narrow,Arial,sans-serif`;d.fillStyle=two&&i?'#f4f6f7':'#0b0c0d';d.fillText(s,X(x),Y(y)+(a.length>1?(big?(i?.16:-.05):(i?.08:-.08)):0)*p,W)})}));
  sheet(.056,(d,X,Y,p)=>titles.forEach(([s,x,w])=>{d.fillStyle='#e8eaeb';d.textAlign='left';d.font=`700 ${.155*p}px Barlow,Arial,sans-serif`;d.fillText(s,X(x),Y(.17));const m=d.measureText(s).width+.08*p;d.fillRect(X(x)+m,Y(.185),w*p-m,.03*p)}))};
 const knob=(g,x,y)=>{const q=new T.Group;q.add(k.cyl(.3,.06,'#0c0d0e'));q.add(k.knob(.27,.6,{n:12,mark:0,m:L('#141618')}));k.put(q,k.cyl(.2,.03,L('#25282b')),0,0,.6);k.part('menu-knobs',k.put(g,q,x,y,.05),{...F,turn:1})};
 const joy=(g,x,y)=>{const pts=[[0,0],[1.05,0],[1.0,.2],[.93,.55],[.93,.85],[.99,1.18],[.9,1.36],[.5,1.44],[0,1.46]].map(p=>new T.Vector2(...p)),l=new T.LatheGeometry(pts,56);l.rotateX(Math.PI/2);k.part('pos',k.put(g,k.mesh(l,L('#141618')),x,y,.04),{...F,at:[0,0,1.4]})};
 /* fader: a curved cradle, two arms and a grip; strip of lights beside it */
 const fader=(g,x,y)=>{const c=k.put(g,new T.Group,x,y,.05);c.add(k.put(new T.Group,k.box(1.85,3.4,.02,L('#050607')),.925,1.7,.01));const s=[],n=22,R=2.83,z0=-2.24;for(let i=0;i<=n;i++){const v=-1.68+3.36*i/n;s.push([v+1.7,z0+Math.sqrt(R*R-v*v)])}
  const hr=v=>.42+.42*Math.pow(Math.abs(v-1.7)/1.7,1.6);                      /* narrow in the middle, wide at the ends */
  const V=[],I=[];s.forEach(([v,z])=>{const h=hr(v);V.push(.96-h+.0,v,z,.96+h,v,z,.96-h,v,0,.96+h,v,0)});for(let i=0;i<n;i++){const a=i*4,b=a+4;I.push(a,a+1,b,b,a+1,b+1,a+2,a,b+2,b+2,a,b,a+1,a+3,b+1,b+1,a+3,b+3)}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(V,3));q.setIndex(I);const w=q.toNonIndexed();w.computeVertexNormals();const m=k.mesh(w,L('#17191b',{side:T.DoubleSide}));m.material.shadowSide=T.BackSide;c.add(m);
  const H=new T.Group,py=3.62+(y>1?-.1:0),pz=1.5;c.add(H);
  for(const X of [.1]){const a=k.cable([[X+.06,2.72,.16],[X+.02,3.1,.75],[X-.02,py,pz]],.07,MET);H.add(a)}
  const gr=new T.LatheGeometry([[0,-1.3],[.34,-1.3],[.38,-1.2],[.38,-1.04],[.36,-1],[.44,0],[.36,1],[.38,1.04],[.38,1.2],[.34,1.3],[0,1.3]].map(p=>new T.Vector2(...p)),36);gr.rotateZ(Math.PI/2);k.put(H,k.mesh(gr,L('#15171a')),.9,py,pz);for(const X of [-.12,1.92]){const e=k.ring(.42,.36,.05,MET);e.rotation.y=Math.PI/2;k.put(H,e,X,py,pz)}
  k.part('fader',c,{...F,at:[.95,1.7,.7]});
  const b=new T.Group;b.add(k.put(new T.Group,k.box(.15,3.25,.02,'#050607'),0,0,0));for(let i=0;i<32;i++)k.put(b,k.box(.13,.075,.02,L('#1f8f2c')),0,-1.57+i*.101,.012);k.part('t-bar',k.put(g,b,x-.32,y+1.75,.05),F)};
 D.rows.forEach(row);
 /* top section */
 {const i=nS-1,g=sec[i];
  if(D.top=='strip'){for(const [x,w] of [[35.02,16.03],[51.6,6.06]]){const q=k.put(g,k.rbox(w,1.02,.05,.06,BLK,.01),x+w/2,1.01,0);for(const a of [.17,w-.17])for(const b of [.67,1.35])k.put(g,k.cyl(.12,.03,MET,{seg:20}),x+a,b,.04)}}
  if(D.top=='sys'){const m=k.put(g,new T.Group,D.tx,.48,0),w=D.tx<20?11.63:16.03;k.put(m,k.rbox(w,2.56,.05,.06,BLK,.01),w/2,1.28,0);for(const a of [.17,w-.17])for(const b of [.17,2.39])k.put(m,k.cyl(.12,.03,MET,{seg:20}),a,b,.04);
   const ex=D.tx<20?0:4.35,bag={},lab=[],col=D.glow.at(-1),add=(id,x,y,l)=>{((bag[id]??={})['s|'+col]??=[]).push([x+.265,y+.265,.03]);lab.push([l,x+.265,y+.265,'s'])};
   add('b-lockhome',4.53,1.52,'~LOCK|HOME');add('b-ccup',5.15,1.52,'~CC|UP');add('b-menuback',4.53,.9,'~MENU|BACK');add('b-nextshift',5.15,.9,'~NEXT|(SHIFT)');add('pos-hold',6.88+ex,1.52,'HOLD');add('pos-reset',6.88+ex,.9,'RESET');
   const q=new T.Group;q.add(k.rbox(3.88,1.14,.03,.03,'#050607',.005));k.put(q,k.screen(3.82,1.08,496,TD_DRAW.cc),0,0,.034);k.part('menu-disp',k.put(m,q,.35+1.91,.91+.54,.05),F);
   for(let n=0;n<3;n++)knob(m,.8+1.5*n,.31);joy(m,9.32+ex,1.28);flush(m,bag);ink(m,w,2.56,lab,[['POSITIONER',6.88+ex,D.tx<20?1.6:1.6]])}}
}

/* back of the panel. u and v in inches from the lower left corner of the box, seen from behind */
function tdRear(k,g,id,W){
 const c1=id=='td1c',MET=k.mat('#b9bfc2',{metalness:.8,roughness:.3}),IVO='#d9d7cc',P=(i,o,u,v,x={})=>k.part(i,k.put(g,o,u,v,.02),{az:-.12,el:.12,zoom:3.2,...x});
 const tx=(s,u,v,h=.1)=>k.put(g,k.text(s,{h,color:'#e6e9ea'}),u,v,.015);
 const rock=(w,h,mark)=>{const o=k.T.Group&&new k.T.Group;o.add(k.rbox(w,h,.06,.04,'#0a0b0c',.01));const r=k.put(o,k.rbox(w*.72,h*.72,.12,.03,'#1a1c1e',.02),0,0,.04);r.rotation.y=.1;if(mark){k.put(o,k.text('ON',{h:.11,color:'#e6e9ea'}),mark*-.15,0,.19).rotation.z=mark*Math.PI/2;k.put(o,k.text('OFF',{h:.11,color:'#e6e9ea'}),mark*.15,0,.19).rotation.z=mark*Math.PI/2}return o};
 const molex=()=>{const o=new k.T.Group;o.add(k.rbox(.42,.44,.3,.02,IVO,.01));k.put(o,k.box(.18,.16,.2,IVO),0,.3,.1);for(const x of [-.1,.1])for(const y of [-.1,.1]){k.put(o,k.box(.15,.15,.02,'#050606'),x,y,.3);k.put(o,k.box(.05,.05,.02,'#d9b45a'),x,y,.31)}return o};
 const usb=()=>{const o=new k.T.Group;o.add(k.frame(.53,.57,.16,.03,.02,MET));for(const y of [-.15,.15]){k.put(o,k.box(.46,.22,.02,'#050606'),0,y,.05);k.put(o,k.box(.38,.07,.08,'#e8e8e4'),0,y+.03,.05)}return o};
 const rj=()=>{const o=new k.T.Group;o.add(k.frame(.72,.46,.14,.05,.02,MET));o.add(k.box(.6,.36,.02,'#050606'));for(let i=0;i<8;i++)k.put(o,k.box(.03,.14,.02,'#d9b45a'),-.18+i*.05,-.08,.04);return o};
 const p=c1?{pw:[1.01,1.07],mo:[2.28,.58],ps:[[3.02,'PS1'],[3.53,'PS2']],pv:.47,cb:[4.23,.42],le:[[4.9,'CPU'],[5.09,'12V'],[5.29,'FPGA']],lv:.28,di:[6.69,.46],mi:[7.52,.32],re:[5.43,.89],us:[[8.36,.58],[9.08,.58]],dp:[9.83,.39],ne:[10.83,.48],rm:-1}
  :{pw:[3.35,.71],mo:[4.52,.68],ps:[[5.06,'PS4'],[5.56,'PS3'],[6.47,'PS2'],[6.96,'PS1']],pv:.56,cb:[7.47,.5],le:[[8.34,'FPGA'],[8.54,'5V'],[8.74,'CPU']],lv:.36,di:[10.11,.52],mi:[10.98,.39],re:[11.7,.77],us:[[12.83,.67],[13.53,.67]],dp:[14.3,.47],ne:[15.28,.56],rm:1};
 P('power',rock(.8,.62,p.rm),...p.pw);
 {const o=new k.T.Group;o.add(k.cyl(.21,.08,MET,{seg:6}));o.add(k.cyl(.17,.32,MET));k.put(o,k.cyl(.1,.02,'#050606'),0,0,.31);k.put(o,k.cyl(.035,.06,'#d9b45a'),0,0,.3);P('monitor-pwr',o,...p.mo);tx('MONITOR\n12V OUT',p.mo[0],p.mo[1]+.4)}
 for(const [u,n] of p.ps){P(/[34]/.test(n)?'psu34':'psu',molex(),u,p.pv);tx(n,u,p.pv+.52)}
 P('cpu-btn',k.cyl(.08,.06,'#2a2d30'),...p.cb);tx('CPU\nPOWER',p.cb[0],p.cb[1]+.27);
 {const o=new k.T.Group;for(const [u,n] of p.le){k.put(o,k.cyl(.04,.02,k.mat('#37c05a',{emissive:'#37c05a',emissiveIntensity:.5})),u-p.le[1][0],0,0);tx(n,u+(n=='FPGA'?(c1?.08:-.1):n=='CPU'?(c1?-.06:.08):0),p.lv+.14,.075)}P('leds',o,p.le[1][0],p.lv)}
 {const o=new k.T.Group;o.add(k.rbox(.46,.18,.1,.01,'#0c0d0e',.01));for(let i=0;i<4;i++)k.put(o,k.box(.05,.05,.04,'#f1f3f4'),-.16+i*.107,-.03,.1);P('dip',o,...p.di);tx(c1?'1234':'4321',p.di[0],p.di[1]+.18,.11)}
 {const o=new k.T.Group;o.add(k.frame(.28,.1,.05,.02,.02,MET));o.add(k.box(.22,.06,.02,'#050606'));P('mini',o,...p.mi)}
 P('reset',rock(.82,.6),...p.re);tx('RESET',p.re[0],p.re[1]+.42);
 for(const [u,v] of p.us)P('usb',usb(),u,v);
 {const o=new k.T.Group;o.add(k.plate([[-.33,-.1],[.27,-.1],[.33,-.04],[.33,.1],[-.33,.1]],.1,MET,.01));k.put(o,k.box(.54,.12,.02,'#050606'),0,0,.1);P('dp',o,...p.dp);tx('DISPLAY\nPORT',p.dp[0],p.dp[1]+.27)}
 P('net',rj(),...p.ne);
 const hex=(u,v,...o)=>tdHex(k,k.put(g,new k.T.Group,u,v,.01),...o);
 if(c1)hex(13.2,1.05,17,4,.28,.28);else{hex(1.7,.65,6,4,.26,.28);hex(20.4,.65,6,4,.26,.28);
  const o=new k.T.Group;o.add(k.rbox(1.5,.76,.01,.05,'#c9cdcf',0));P('label',o,18.37,1.15)}
}
/* a field of six-sided air holes */
function tdHex(k,g,cols,rows,px,py){for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const h=k.cyl(px*.42,.012,'#000000',{seg:6});h.castShadow=false;k.put(g,h,(i-(cols-1)/2)*px*.88,(j-(rows-1)/2)*py+(i%2?py/2:0),0)}k.part('vents',g,{az:-.12,el:.12})}
