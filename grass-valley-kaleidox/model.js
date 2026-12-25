/* 3D model of the Kaleido-X (7RU) multiviewer, frames KXA-FR7 and KXA-FR7-B, and its cards. 1 unit = 30 mm.
   Sizes: manual page 81. Front: pixels of the drawings on pages 6 and 7, order of the cards also from the photo on page 38.
   Back: drawings on pages 8 and 34. Rear panels: drawings on pages 17, 22, 28, 31 and 40. Cards: pages 15, 20, 22, 26, 27, 28, 29, 32, 38 and 39. */
function KaleidoModel(k,id){
const T=k.T,S=k.scene,put=k.put,M=k.mat,W=448/30,H=309/30,D=527/30,Z=D/2;
const DK=M('#232527',{roughness:.55,metalness:.25}),ST=M('#85898b',{metalness:.45,roughness:.45}),S2=M('#7c8386',{metalness:.5,roughness:.45}),WH='#a9adae',BK='#0b0c0d',CH=M('#c9cfd0',{metalness:.8,roughness:.25}),AU=M('#d9b45a',{metalness:.8,roughness:.3}),PCB='#0b4a18',GN='#0d8a20',YE='#b07f08';
const pill=(p,s,x,y,z,h)=>{const g=new T.Group,t=k.text(s,{h}),q=t.geometry.parameters;g.add(k.rbox(q.width+h*.7,q.height+h*.1,.02,.08,'#2b2f32',0));put(g,t,0,0,.026);return put(p,g,x,y,z)};
/* Many equal objects as a few meshes. */
const many=(tpl,at)=>{const by=new Map;tpl.updateMatrixWorld(true);tpl.traverse(o=>{if(!o.isMesh)return;const s=o.geometry.index?o.geometry.toNonIndexed():o.geometry,L=by.get(o.material)||[];by.set(o.material,L);for(const [x,y] of at){const g=s.clone();g.applyMatrix4(o.matrixWorld);g.translate(x,y,0);L.push(g)}});
 const g=new T.Group;for(const [m,L] of by){const n=L.reduce((a,q)=>a+q.attributes.position.count,0),p=new Float32Array(n*3),v=new Float32Array(n*3);let i=0;for(const q of L){p.set(q.attributes.position.array,i);v.set(q.attributes.normal.array,i);i+=q.attributes.position.array.length}const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(p,3));b.setAttribute('normal',new T.BufferAttribute(v,3));g.add(k.mesh(b,m))}return g};
const bnc=()=>{const g=new T.Group;g.add(k.cyl(.22,.1,CH,{seg:24}));g.add(k.ring(.165,.12,.42,CH));g.add(k.cyl(.12,.05,BK,{seg:16}));put(g,k.cyl(.035,.3,AU,{seg:8}),0,0,.05);for(const s of [-1,1])put(g,k.box(.07,.06,.06,CH),0,s*.185,.3);return g};
const fan=(r,m='#33383a')=>{const g=new T.Group;g.add(k.ring(r,r*.93,.05,CH));g.add(k.cyl(r*.93,.01,BK));put(g,k.cyl(r*.36,.05,m),0,0,.01);for(let i=0;i<11;i++){const a=i/11*Math.PI*2,b=k.box(r*.52,r*.2,.02,'#6a7275');b.position.set(Math.cos(a)*r*.62,Math.sin(a)*r*.62,.03);b.rotation.set(.5,0,a+.35);g.add(b)}return g};

/* ================= rear panels, lying on their side as in the manual: right = top of the frame ================= */
const RL=246/30,u=RL/1967;
function rear(type){const g=new T.Group,[a,b]={out:[8,282],gpi:[304,552],in:[586,833],rt:[863,1134],exp:[1160,1431]}[type],ym=(a+b)/2,X=p=>(p-991)*u,Y=p=>(ym-p)*u,P=(o,x,y,z=.05)=>put(g,o,X(x),Y(y),z),dark=type=='exp';
 g.add(k.rbox(RL-.02,(b-a)*u-.02,.05,.06,dark?S2:WH,.01));
 const ink='#15181a',tx=(s,x,y,h=.095,r=0)=>{const t=k.text(s,{h,color:ink});t.rotation.z=r;return P(t,x,y,.056)},vt=(s,x,y,h=.1)=>tx(s,x,y,h,-Math.PI/2),hex=(...q)=>{for(const [x,y] of q)P(k.cyl(.085,.13,CH,{seg:6}),x,y)};
 const scr=(x,y)=>{const s=P(k.cyl(.11,.05,CH,{seg:24}),x,y);for(const r of [0,1])put(s,k.box(r?.13:.03,r?.03:.13,.012,BK),0,0,.05)};
 const nm={out:'KXO-Dual-DVI-R',gpi:'KXA-GPI-GEN-R',in:'KXI-16-R',rt:'KXO-24 Router-R',exp:'KXO-EXP-R'}[type],[n0,n1]={out:[8,152],gpi:[410,552],in:[728,833],rt:[1048,1134],exp:[1160,1304]}[type];
 P(k.box(40*u,(n1-n0)*u,.006,type=='in'?'#55595b':BK),30,(n0+n1)/2,.05);{const t=k.text(nm,{h:Math.min(.09,(n1-n0)*u/nm.length*1.9)});t.rotation.z=-Math.PI/2;P(t,30,(n0+n1)/2,.062)}
 const part=(id,o,x,y,z,opt)=>{P(o,x,y,z);k.part(id,o,{zoom:7,n:[0,0,1],...opt});return o};
 if(type=='out'){
  scr(50,194);scr(1940,57);
  const rj=()=>k.rj45(),weco=n=>{const q=new T.Group;for(let i=0;i<n;i++){put(q,k.frame(86*u,78*u,.3,.02,.01,'#9aa3a0'),(i-(n-1)/2)*87*u,0);put(q,k.box(80*u,72*u,.02,'#2c3a33'),(i-(n-1)/2)*87*u,0);for(let j=-1;j<2;j++)put(q,k.cyl(.03,.24,CH,{seg:8}),(i-(n-1)/2)*87*u+j*28*u,0,.01)}return q};
  const dvi=()=>{const q=new T.Group;q.add(k.rbox(220*u,78*u,.18,.05,CH));q.add(put(q,k.rbox(200*u,60*u,.02,.03,BK,0),0,0,.175));const h=[];for(let i=0;i<8;i++)for(let j=0;j<3;j++)h.push([(-82+i*17)*u,(18-j*18)*u]);const t=new T.Group;t.add(k.box(.035,.035,.012,WH));put(q,many(t,h),0,0,.2);put(q,k.box(46*u,.012,.012,WH),74*u,0,.2);for(const s of [-1,1])put(q,k.box(.012,42*u,.012,WH),(74+s*0)*u,0,.2);return q};
  const vga=()=>{const q=new T.Group,w=165*u,h=80*u,o=[[-w/2,h/2],[-w/2+.1,-h/2],[w/2-.1,-h/2],[w/2,h/2]];q.add(k.plate(o,.18,CH,.02));put(q,k.plate(o.map(([x,y])=>[x*.88,y*.8]),.02,'#1b2a5c',.003),0,0,.175);const t=new T.Group;t.add(k.cyl(.018,.01,BK,{seg:8}));const at=[];for(let r=0;r<3;r++)for(let i=0;i<5;i++)at.push([(-46+i*21+(r==1?10:0))*u,(17-r*17)*u]);put(q,many(t,at),0,0,.196);return q};
  const pair=(id,mk,x,y,opt)=>{for(const q of x)part(id,mk(),q,y,.05,opt)};
  pair('r-opt',rj,[154,1307],62);pair('r-rgb',vga,[357,1518],72);pair('r-ana',()=>weco(2),[578,1735.5],68);pair('r-aes',()=>weco(1),[708,1866],68);
  part('r-eth',rj(),838,62);part('r-ltc',bnc(),969,70);part('r-ltc',weco(2),1132,68);
  pair('r-sdi',bnc,[143,1199],194);pair('r-dvio',dvi,[374,1430],193);pair('r-dvii',dvi,[707,1762],193);
  {const q=new T.Group;q.add(k.frame(118*u,62*u,.1,.025,.02,CH));q.add(k.box(110*u,56*u,.02,BK));put(q,k.box(88*u,20*u,.07,'#e4e6e6'),0,-6*u,0);part('r-usb',q,946,200)}part('r-422',rj(),1076,190);
  hex([257,72],[458,72],[1415,72],[1616,72],[243,193],[505,193],[577,193],[838,193],[1299,193],[1560,193],[1631,193],[1893,193]);
  for(const [s,x,y] of [['OPTION 2',154,130],['RGBHV OUT 2',353,130],['L ANALOG OUT 2 R',573,130],['AES OUT 2',705,130],['ETHERNET',838,130],['LTC IN 1',965,125],['LTC IN 2',1082,125],['LTC IN 3',1183,125],['OPTION 1',1305,130],['RGBHV OUT 1',1511,130],['L ANALOG OUT 1 R',1731,130],['AES OUT 1',1861,130],['HD/SD SDI OUT 2',143,249],['DVI-D OUT 2',369,249],['DVI-D IN 2',703,249],['USB',943,249],['RS-422',1068,249],['HD/SD SDI OUT 1',1213,249],['DVI-D OUT 1',1425,249],['DVI-D IN 1',1757,249]])tx(s,x,y,.062);
  for(const [x,y,w,h] of [[759,83,4,124],[814,145,112,4],[870,200,4,112],[1148,200,4,112],[1188,145,80,4],[1228,83,4,124]])P(k.box(w*u,h*u,.004,ink),x,y,.052);
 }else if(type=='gpi'){
  scr(50,387);scr(1929,387);
  for(const [x,l] of [[362,'C'],[924,'B'],[1485,'A']]){const q=new T.Group,w=430*u,h=98*u,o=[[-w/2,h/2],[-w/2+.1,-h/2],[w/2-.1,-h/2],[w/2,h/2]];q.add(k.plate(o,.2,CH,.02));put(q,k.plate(o.map(([x,y])=>[x*.95,y*.82]),.02,'#565b5d',.003),0,0,.19);const t=new T.Group;t.add(k.cyl(.02,.012,BK,{seg:8}));const at=[];for(let r=0;r<3;r++)for(let i=0;i<(r==1?16:17);i++)at.push([(-176+i*22+(r==1?11:0))*u,(23-r*23)*u]);put(q,many(t,at),0,0,.21);part('r-gpi',q,x,367,.05,{zoom:9});hex([x-242,367],[x+242,367]);vt('GPI '+l+'\n1-24',x,452,.1)}
  part('r-ref',bnc(),1828,411);vt('REF\nINPUT',1757,444,.09);P(k.box(1160*u,70*u,.006,BK),1383,517,.05);const t=k.text('CAUTION: This equipment has more than one electrical cord. To reduce\nthe risk of electrical shock, disconnect both cords before servicing.',{h:.075});P(t,1383,512,.062);P(k.text('90-250 V~, 15A\n50/60Hz',{h:.075}),1828,512,.062)
 }else if(type=='in'){
  scr(52,662);scr(1934,662);const at=[];for(let n=1;n<17;n++){const o=n%2,x=o?1879-(n-1)/2*218.9:1769-(n/2-1)*218.9,y=o?776:719;at.push([X(x),Y(y)]);vt('IN '+n,x-46,y-(o?74:67),.075)}
  const q=many(bnc(),at);put(g,q,0,0,.05);k.part('r-in',q,{zoom:12,n:[0,0,1],at:[X(1000),0,.4]});part('r-sdti',bnc(),127,776);vt('SDTI IN',124,680,.075)
 }else if(type=='rt'){
  scr(50,1026);scr(1940,1026);const at=[];for(let n=1;n<25;n++){const e=n<17&&n%2==0,x=e?1850-(n/2-1)*121.6:n<17?1909-(n-1)/2*120.9:942-(n-17)*120.7,y=e?1069:928;at.push([X(x),Y(y)]);vt('OUT '+n,x-58,y+(e?-28:44),.065)}
  const q=many(bnc(),at);put(g,q,0,0,.05);k.part('r-out',q,{zoom:12,n:[0,0,1],at:[X(1000),0,.4]});
  for(const [x,s,lx] of [[723,'OUT',514],[292,'IN',84]]){const q=new T.Group;q.add(k.rbox(350*u,74*u,.16,.02,CH));put(q,k.rbox(318*u,50*u,.02,.02,BK,0),0,0,.155);put(q,k.box(300*u,18*u,.05,'#7d8386'),0,0,.15);for(const s of [-1,1])put(q,k.box(18*u,62*u,.2,CH),s*188*u,0,.08);part('r-link',q,x,1055,.05,{zoom:9});vt(s,lx,1055,.08)}
 }else{
  scr(57,1344);scr(1928,1208);
  for(const [x,n] of [[792,2],[1246,1]]){const q=new T.Group;q.add(k.frame(310*u,112*u,.3,.05,.06,ST));q.add(k.box(290*u,96*u,.05,BK));for(const s of [-1,1]){put(q,k.box(240*u,22*u,.2,'#4d5356'),0,s*20*u,.05);put(q,k.box(232*u,.02,.01,AU),0,s*20*u,.155)}part('r-exp',q,x,1335,.05,{zoom:8});vt('EXP LINK '+n,x+174,1330,.09)}
  const q=new T.Group;q.add(k.frame(76*u,38*u,.04,.012,.01,WH));q.add(k.box(72*u,34*u,.02,BK));put(q,k.box(36*u,30*u,.1,'#d9dcdc'),-17*u,0,.05);part('r-ab',q,1843,1358,.05,{zoom:5});vt('FRAME B',1786,1358,.085);vt('FRAME A',1902,1358,.085)}
 return g}

/* ================= cards: front edge at z=0, parts on the +x side ================= */
const CH1=7.87,PH=7.6,CD=400/30;
function card(type,lite){const g=new T.Group,t=f=>(.5-f)*CH1,h=f=>(.5-f)*PH,part=(id,o,x,y,z,opt)=>{put(g,o,x,y,z);k.part(id,o,{zoom:6,n:[0,0,1],...opt});return o};
 const cid={out:'c-out',in:'c-in',rt:'c-rt',gpi:'c-gpi',exp:'c-exp'}[type],B=new T.Group,side=(pts,d,m,b)=>{const o=k.plate(pts.map(([a,c])=>[a*CD,h(c)]),d,m,b);o.rotation.y=Math.PI/2;return o};
 /* board, with the notch at the back */
 const bd=side([[0,0],[1,0],[1,.22],[.93,.22],[.93,.78],[1,.78],[1,1],[0,1]],.07,type=='gpi'?S2:PCB,.005);B.add(bd);
 if(type=='gpi'){put(B,side([[.02,.13],[.98,.13],[.98,.95],[.02,.95]],.06,PCB,.005),.12,0,0)}
 for(const c of [.12,.88])put(B,k.box(.2,1.2,.16,'#24282a'),.16,h(c),-CD*.995);put(B,k.box(.4,.42,.8,'#a9b0b2'),.24,h(.34),-CD*.98);put(B,k.box(.5,1.5,.8,'#8f9699'),.29,h(.54),-CD*.98);
 const cov=(pts,d,F,m=ST)=>{put(B,side(pts,d,m,.03),.1,0,0);for(const [a,c] of F){const f=fan(.66);f.rotation.y=Math.PI/2;put(B,f,.1+d,h(c),-a*CD)}};
 if(type=='out'){cov([[.05,.23],[.42,.23],[.42,.55],[.05,.55]],.4,[[.12,.4]]);cov([[.29,.08],[.41,.08],[.41,.3],[.29,.3]],.6,[[.35,.19]]);cov([[.41,.05],[.86,.05],[.89,.12],[.89,1],[.41,1]],.62,[[.495,.55],[.48,.79]]);
  put(B,k.box(.12,.9,CD*.2,'#0f5a1e'),.24,h(.18),-CD*.2);for(let i=0;i<4;i++)put(B,k.box(.05,.5,.5,BK),.32,h(.18),-CD*(.125+i*.05));const c=k.cyl(.42,.12,CH);c.rotation.y=Math.PI/2;put(B,c,.09,h(.91),-CD*.074);put(B,k.box(.2,.12,CD*.11,'#3a3f42'),.16,h(.92),-CD*.19)}
 if(type=='in')cov([[.085,.26],[.33,.26],[.33,.05],[.89,.05],[.89,.86],[.75,.86],[.75,.98],[.085,.98]],.55,[[.163,.42],[.163,.64],[.163,.86],[.43,.17]]);
 if(type=='rt')cov([[.107,.47],[.27,.48],[.307,.42],[.307,.23],[.778,.27],[.778,.52],[.543,.52],[.543,.78],[.107,.78]],.5,[[.184,.64],[.383,.4]]);
 if(type=='exp')cov([[.06,.02],[.82,.02],[.82,.99],[.06,.99]],.55,[[.138,.17],[.138,.42],[.138,.66],[.138,.9]]);
 g.add(B);
 /* ejector handles, the top one with the label */
 const E=new T.Group,lc={out:'#c09a00',in:'#0f5c33',rt:'#3a2a80',gpi:'#5d6365',exp:'#c09a00'}[type];put(E,k.rbox(.3,1.45,.62,.06,'#d9dcdb'),.05,CH1/2-.72,-.45);put(E,k.rbox(.3,1.35,.62,.06,'#d9dcdb'),.05,-CH1/2+.67,-.45);put(E,k.box(.2,.95,.01,lc),.05,CH1/2-.75,.18);{const l=k.text({out:'KXO-DUAL',in:'KXI-16',rt:'KXO-24',gpi:'GPI-GEN',exp:'KXO-EXP'}[type],{h:.115,color:type=='out'||type=='exp'?'#111':'#fff'});l.rotation.z=-Math.PI/2;put(E,l,.05,CH1/2-.75,.19)}g.add(E);
 k.part(cid,B,{zoom:18,n:[0,0,1],at:[.3,0,0]});k.part('c-lever',E,{zoom:10,n:[0,0,1],at:[0,CH1/2-.7,.2]});
 /* lamps, buttons and sockets on the front edge */
 const L={out:[.234,.255,.298,.319,.357,.38,.4],in:[.237,.259,.283,.305,.334,.358,.388,.412,.436,.46,.489,.511,.535,.559,.588,.611,.635,.659],gpi:[.342,.365],rt:[.245],exp:[.237]}[type],lg=new T.Group,tp=new T.Group,lamp=M(GN,{emissive:'#0d8a20',emissiveIntensity:.35});tp.add(k.box(.12,.1,.12,BK));put(tp,k.cyl(.036,.05,lamp,{seg:10}),0,0,.05);lg.add(many(tp,L.map(f=>[0,t(f)])));part({out:'o-led',in:'i-led',gpi:'g-led',rt:'t-led',exp:'e-led'}[type],lg,.14,0,-.08,{zoom:L.length>2?10:5,at:[0,t(L[L.length>>1]),.1]});
 const btn=(id,f)=>{const q=new T.Group;q.add(k.box(.2,.2,.2,'#d9dcdb'));put(q,k.cyl(.05,.14,'#eef0ef',{seg:14}),0,0,.09);return part(id,q,.17,t(f),-.12,{press:.05,zoom:4})};
 const R={out:.687,in:.686,gpi:.59,rt:.686,exp:.692}[type],I={out:.75,in:.75,gpi:.665,rt:.747,exp:.74}[type];btn({out:'o-rst',in:'i-rst',gpi:'g-rst',rt:'t-rst',exp:'e-rst'}[type],R);
 {const q=new T.Group;q.add(k.box(.24,.56,.3,'#2c3032'));for(let i=0;i<10;i++)put(q,k.box(.16,.02,.02,AU),0,(i-4.5)*.05,.15);part('c-icat',q,.19,t(I),-.1,{zoom:4})}
 if(type=='out'){btn('o-byp',.638);const ub=m=>{const q=new T.Group;for(const s of [-1,1]){put(q,k.frame(.22,.46,.45,.03,.02,m),0,s*.26,-.4);put(q,k.box(.18,.42,.02,BK),0,s*.26,-.2);put(q,k.box(.06,.34,.3,'#e4e6e6'),-.02,s*.26,-.15)}return q};part('o-usb',ub(M(YE,{metalness:.5})),.2,t(.507),.0,{zoom:5});part('o-usb',ub(CH),.52,t(.52),-.55,{zoom:5})}
 if(type=='exp')for(const f of [.207,.405,.461,.64]){const q=new T.Group;q.add(k.box(.2,.34,.24,'#3a3f42'));for(const s of [-1,0,1])put(q,k.cyl(.02,.06,CH,{seg:8}),0,s*.09,.11);part('e-pwr',q,.17,t(f),-.1,{zoom:6})}
 return g}

/* ================= cards on their own ================= */
if(id=='cards'){const lay=[['out','KXO-DUAL OUTPUT CARD',-7.4,9.7],['in','KXI-16 INPUT CARD',7.4,9.7],['rt','KXO-24ROUTER CARD',-7.4,0],['gpi','GPI / GENLOCK CARD',7.4,0],['exp','KXO-EXP EXPANSION CARD',-7.4,-9.7]];
 for(const [t,n,x,y] of lay){const c=card(t);c.rotation.y=-Math.PI/2;put(S,c,x-CD/2,y,0);pill(S,n,x,y+4.4,.3,.34)}
 const r=rear('exp');put(S,r,7.4,-9.7,0);pill(S,'KXO-EXP-R, ITS REAR PANEL (LYING DOWN)',7.4,-8.6,.1,.3);return}

/* ================= frame ================= */
const B2=id=='fr7b',w=.08;
put(S,k.box(W,w,D,DK),0,H/2-w/2,0);put(S,k.box(W,w,D,DK),0,-H/2+w/2,0);for(const s of [-1,1])put(S,k.box(w,H-2*w,D,DK),s*(W/2-w/2),0,0);
const X=p=>(p-1449.5)/871*482.6/30,Y=p=>(288.5-p)/557*H,F=k.group(S,0,0,Z);
{const g=new T.Group;for(const s of [-1,1]){const e=k.shape([[-.6,-H/2],[.6,-H/2],[.6,H/2],[-.6,H/2]].map(([x,y])=>[x*.96,y]));for(const p of [78,180,398,501]){const q=new T.Path;q.absellipse(s*.3,Y(p),.17,.11,0,Math.PI*2);e.holes.push(q)}put(g,k.ext(e,.08,DK,.01),s*(482.6/60-.57),0,-.02)}put(F,g);k.part('f-ear',g,{zoom:26,n:[0,0,1],at:[-482.6/60+.5,Y(130),0]})}
for(const p of [150,450]){const g=new T.Group;g.add(k.rbox(.34,.8,.3,.05,BK));put(g,k.cyl(.07,.05,CH),0,.22,.3);put(F,g,X(1027),Y(p),.05);k.part('f-hinge',g,{zoom:8,n:[0,0,1]})}
/* inside: midplane, shelf under the power supplies, card guides, two upright plates */
const cy=Y(335);put(S,k.box(W-.3,8.3,.1,PCB),0,cy,Z-CD-.75);put(F,k.box(W-.2,.1,D-3,S2),0,Y(118),-(D-3)/2);put(F,k.box(W-.2,.1,14,S2),0,Y(550),-7);
const cx=[-201,-171,-139,-106,-75,-44,-13,18,48,77,112,144,179].map(v=>v/30);
for(const x of cx)for(const y of [Y(121)-.08,Y(550)+.1])put(F,k.box(.16,.08,12,WH),x,y,-6.4);for(const p of [1245,1566])put(F,k.box(.05,8,2.2,S2),X(p),cy,-1.3);
['gpi','rt','rt','in','in','in','in','in','in','out','out','out','out'].forEach((t,i)=>{put(F,card(t),cx[i]-.1,cy,-.45)});
/* slot names */
{const g=new T.Group,V=[1053,1107,1168,1232,1290,1347,1403,1460,1517,1574,1637,1700,1762,1845],N=['GPI-GEN','OPTION A','OPTION B',...'ABCDEF'.split('').map(c=>'INPUT '+c),'OUTPUT A','OUTPUT B','OUTPUT C','OUTPUT D / EXP.'];N.forEach((n,i)=>{const c=i==0?'#5a6062':i<3?'#38165e':i<9?'#17561f':'#c0a800',a=X(V[i]),b=X(V[i+1]);put(g,k.box(b-a-.015,.22,.06,c),(a+b)/2,0,0);put(g,k.text(n,{h:i==12?.1:.115,color:i>8?'#111':'#fff'}),(a+b)/2,0,.032)});put(F,g,0,Y(110),-.05);k.part('f-slots',g,{zoom:20,n:[0,0,1]})}
/* power supplies */
put(F,k.box(.35,Y(20)-Y(98),6,ST),X(1448),Y(59),-3.05);
for(const [q,pid] of [[0,'p-a'],[1,'p-b']]){const g=new T.Group,x0=q?1460:1062,x1=q?1843:1435,cxp=(x0+x1)/2,L=(p,o,y,z)=>put(g,o,X(p)-X(cxp),Y(y)-Y(59),z),wd=X(x1)-X(x0),hh=Y(24)-Y(94);
 put(g,k.box(wd,hh,9,ST),0,0,-4.7);const o=(q?1460:1062)-1062;
 if(B2){L(1093+o,k.box(X(1123)-X(1063),hh-.05,.06,WH),59,-.2);L(1212+o,k.box(X(1300)-X(1126),hh-.05,.05,'#b4babb'),59,-.2);for(const f of (q?[1580,1652]:[1177,1249])){L(f,k.cyl(.6,.04,BK),57,-.17);const w=fan(.58,'#c9cdcd');L(f,w,57,-.16);for(const r of [.58,.4,.22])L(f,k.ring(r,r-.04,.04,CH),57,-.09)}
  const hb=q?[1710,1840]:[1308,1432],m=(hb[0]+hb[1])/2;L(m,k.box(X(hb[1])-X(hb[0]),hh-.05,.12,WH),59,-.22);
  const l=new T.Group;[39,48,57].forEach((y,i)=>{const c=i<2?GN:'#5a0d0a';put(l,k.cyl(.075,.05,M(c,i<2?{emissive:'#0d8a20',emissiveIntensity:.35}:{}),{seg:16}),0,Y(y)-Y(48),0)});put(F,l,X(q?1695:1290),Y(48),-.12);k.part('p-led',l,{zoom:5,n:[0,0,1]});
  const hd=new T.Group,hw=X(1427)-X(1318);const t=k.cable([[-hw/2,0,0],[-hw/2+.05,0,.3],[-hw/2+.2,0,.42],[hw/2-.2,0,.42],[hw/2-.05,0,.3],[hw/2,0,0]],.09,CH);hd.add(t);L(m,hd,67,-.1)}
 else{L(cxp,k.box(wd,hh-.05,.05,WH),59,-.2);const f0=q?[1568,1643,1724]:[1178,1254,1331];put(g,k.box(X(1385)-X(1140),hh-.1,.3,'#b4babb'),X((f0[0]+f0[2])/2)-X(cxp),0,-.1);for(const f of f0){L(f,k.cyl(.56,.03,BK),57,.18);const w=fan(.54);L(f,w,57,.19);for(let i=0;i<4;i++){const b=k.box(1.1,.07,.03,WH);b.rotation.z=i*Math.PI/4;L(f,b,57,.24)}L(f,k.cyl(.16,.03,WH),57,.25)}
  const a=X(q?1512:1120)-X(cxp),b=X(q?1775:1385)-X(cxp),hd=k.cable([[a,0,-.1],[a+.03,0,.4],[a+.25,0,.62],[b-.25,0,.62],[b-.03,0,.4],[b,0,-.1]],.09,CH);put(g,hd,0,Y(61)-Y(59),0);
  const s=new T.Group;s.add(k.cyl(.12,.35,CH));put(s,k.cyl(.2,.12,CH),0,0,.3);L(q?1480:1090,s,70,-.15)}
 put(F,g,X(cxp),Y(59),0);k.part(pid,g,{zoom:16,n:[0,0,1]})}

/* ---------- back ---------- */
const R=k.face(null,'right',0,0,-Z),mm=v=>v/30,Ry=v=>H/2-v/30;/* millimetres from the left and from the top */
const Rx=v=>-W/2+v/30;put(R,k.box(W-.16,H-.16,.06,S2),0,0,-.35);
/* rear panels, from the left: output D, C, B, A, inputs F to A, routers B, A, GPI */
{let x=(448-(4*34.3+6*30.9+2*33.9+31))/2;for(const t of ['out','out','out','out','in','in','in','in','in','in','rt','rt','gpi']){const w={out:34.3,in:30.9,rt:33.9,gpi:31}[t],p=rear(t);p.rotation.z=Math.PI/2;put(R,p,Rx(x+w/2),-H/2+.06+RL/2,-.06);x+=w}}
/* cooling fans */
{const g=new T.Group,hh=mm(60),yy=Ry(33);
 const sc=(x,y)=>{const s=new T.Group;s.add(k.cyl(.13,.06,CH));put(s,k.box(.16,.035,.01,BK),0,0,.06);put(s,k.box(.035,.16,.01,BK),0,0,.06);put(g,s,Rx(x),y,.02)};
 put(g,k.box(mm(372),hh,.06,WH),Rx(190),yy,0);put(g,k.box(mm(68),hh,.05,WH),Rx(411),yy,0);for(const x of [8,366])for(const y of [Ry(10),Ry(56)])sc(x,y);
 if(!B2){const tp=new T.Group;tp.add(k.rbox(.13,1.25,.012,.065,BK,0));const at=[];for(const [a,b] of [[28,174],[186,344]])for(let i=0;i<22;i++)at.push([Rx(a+(b-a)*(i+.5)/22),yy]);put(g,many(tp,at),0,0,.032)}
 else{put(g,k.box(mm(322),1.45,.42,WH),Rx(179),yy-.05,.2);for(const [a,b] of [[56,94],[134,172],[213,253],[296,336]]){const n=5,m=4,s=(b-a)/n,tp=new T.Group;tp.add(k.box(mm(s)*.74,.24,.012,BK));const at=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++)at.push([Rx(a+s*(i+.5)),yy-.05+(j-1.5)*.32]);put(g,many(tp,at),0,0,.412)}}
 put(R,g,0,0,.02);k.part('f-fans',g,{zoom:20,n:[0,0,1],at:[Rx(190),yy,.1]})}
/* mains inlets */
for(const [y,pid,n] of [[20,'m-a','PSU A'],[48,'m-b','PSU B']]){const g=new T.Group;g.add(k.plate([[-.85,0],[-.62,.44],[.62,.44],[.85,0],[.62,-.44],[-.62,-.44]],.12,BK,.02));put(g,k.frame(1,.72,.1,.05,.08,'#1d2022'),0,0,.12);put(g,k.rbox(.9,.62,.01,.06,'#000000',0),0,0,.115);for(const [x,yy] of [[-.24,-.08],[.24,-.08],[0,.12]])put(g,k.box(.07,.2,.12,CH),x,yy,.11);for(const s of [-1,1])put(g,k.cyl(.07,.03,CH,{seg:16}),s*.72,0,.12);put(R,g,Rx(412),Ry(y),.05);k.part(pid,g,{zoom:7,n:[0,0,1]})}
if(B2){const g=new T.Group;g.add(k.cyl(.1,.22,CH,{seg:6}));put(R,g,Rx(379),Ry(34),.05);k.part('m-gnd',g,{zoom:6,n:[0,0,1]})}
/* holes in the side */
{const g=new T.Group,tp=new T.Group;tp.add(k.cyl(.1,.012,BK,{seg:8}));const at=[];for(let i=0;i<13;i++)for(let j=0;j<8;j++)at.push([(i-6)*.27+(j%2?.13:0),(j-3.5)*.235]);g.add(many(tp,at));g.rotation.y=-Math.PI/2;put(S,g,-W/2-.005,H/2-1.5,-Z+D*.235);k.part('f-vent',g,{az:-90,el:4,zoom:14,n:[-1,0,0]})}
}
