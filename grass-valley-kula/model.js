/* 3D models of the Grass Valley Kula: control surfaces, mainframes and ancillary panels. 1 unit = 30 mm.
   Sources, pages of the installation manual 13-06503-020 Iss 5 Rev 1: surfaces 35 to 42, their connectors 3, mainframe 10 to 18, 28, 33 and 44, Mav Remote 45, Aux Panel 46. */
function KulaModel(k,id){
const T=k.T,S=k.scene,put=k.put,M=k.mat,U=1/30,BK='#0b0c0d',GR=M('#7f8385',{metalness:.3,roughness:.55}),G2=M('#5e6264',{metalness:.3,roughness:.55}),NAVY=M('#0a1330',{roughness:.5}),WH=M('#a4a7a6',{roughness:.45}),RB=M('#17191b',{roughness:.7}),CH=M('#a3a9ab',{metalness:.7,roughness:.35}),PCB='#1b5730';
const rj=(led,flip)=>{const g=new T.Group;g.add(k.rbox(.56,.5,.06,.02,'#a9aeb0'));put(g,k.box(.42,.2,.02,BK),0,-.06,.06);put(g,k.box(.2,.12,.02,BK),0,.1,.06);for(let i=0;i<8;i++)put(g,k.box(.014,.07,.02,'#caa84a'),(i-3.5)*.045,-.12,.065);if(led)for(const s of [-1,1])put(g,k.box(.07,.05,.02,s<0?'#c9b53a':'#3fa04c'),s*.22,.2,.055);if(flip)g.rotation.z=flip;return g};
const usb=c=>{const g=new T.Group;g.add(k.rbox(.48,.2,.05,.02,CH));put(g,k.box(.4,.13,.02,BK),0,0,.045);put(g,k.box(.34,.05,.03,c||'#2a2d2f'),0,.025,.05);return g};
const usb2=()=>{const g=new T.Group;g.add(k.rbox(.52,.6,.05,.02,CH));for(const s of [-1,1]){put(g,k.box(.42,.18,.02,BK),0,s*.15,.045);put(g,k.box(.36,.05,.03,'#2a2d2f'),0,s*.15,.05)}return g};
const mon=()=>{const g=new T.Group;g.add(k.rbox(.42,.17,.05,.03,CH));put(g,k.box(.34,.1,.02,BK),0,0,.045);return g};
const psu=()=>{const g=new T.Group;g.add(k.ring(.25,.2,.08,'#1a1c1e'));g.add(k.cyl(.2,.03,BK));for(const a of [-1,1])for(const b of [-1,1])put(g,k.cyl(.03,.03,CH),a*.075,b*.075,.03);return g};
const scr=(p,x,y,z=0,r=.09)=>{const s=k.screw(r);put(p,s,x,y,z);return s};
const foot=(p,x,y,z)=>{const f=k.cyl(.33,.24,RB,{top:.28});return put(p,f,x,y,z)};

/* ===== control surfaces ===== */
if(KULA_KEYS[id]){
 const d=KULA_KEYS[id],W=d.W*U,H=d.H*U,big=id=='k5p',pr=id=='kpx'||id=='kpp',G=k.group(S,0,0,0),f=k.face(G,'top',0,0,0),X=x=>x*U-W/2,Y=y=>H/2-y*U,P=(o,x,y,z=0)=>put(f,o,X(x),Y(y),z);
 /* plate, 5.6 mm with its edge */
 k.part('s-plate',put(f,k.rbox(W,H,.187,.03,NAVY,.03),0,0,-.187),{zoom:30});
 (big?[[8.8,37.4],[473.9,37.4],[8.8,183.5],[473.9,183.5]]:[[7,19.1],[d.W-7,19.1],[7,120.7],[d.W-7,120.7]]).forEach(([x,y])=>k.part('s-fix',P(scr(new T.Group,0,0,0,.1),x,y,.0),{zoom:6}));
 /* buttons */
 const Z={l:[13.2,11.4,.1],B:[14.2,14.2,.18],b:[11.6,11.6,.18],q:[9.4,9.2,.15],s:[8.4,6.6,.1]};
 for(const [x,y,c] of d.keys){let [w,h,t]=Z[c];const g=new T.Group,tall=c=='l'&&x>d.x;if(tall)[w,h]=[11.2,13.2];
  if(!big&&c=='s'){w=6;h=4.6}
  g.add(k.rbox((w+3.2)*U,(h+3.2)*U,.025,.02,BK,0));put(g,k.rbox(w*U,h*U,t,.03,c=='l'?M('#4b4d46',{roughness:.5}):c=='q'?M('#dfe2e1',{roughness:.4}):WH,.02),0,0,.02);
  if(c=='b'||c=='B')put(g,k.cyl(w*.44*U,.012,M('#8f9392',{roughness:.35})),0,0,t+.016);
  const i=c=='l'?'b-win':c=='s'?'b-small':x<d.x&&y>(big?110:50)&&(c=='B'||c=='b')?'b-xpt':'b-other';
  k.part(i,P(g,x,y,0),{zoom:8,...(c!='l'&&{press:.06})})}
 /* small pictures */
 for(const [x,y] of d.sc){const g=new T.Group;g.add(k.rbox((big?24:25)*U,20.5*U,.16,.04,'#1c1714'));put(g,k.box(16*U,13*U,.012,'#0a0a0a'),0,0,.166);k.part('b-disp',P(g,x,y),{zoom:6})}
 /* knobs: 13 mm, 17.9 mm high */
 for(const y of d.kn[1]){const g=k.knob(6.5*U,.6,{m:RB});k.part('b-knob',P(g,d.kn[0],y),{zoom:6,turn:1})}
 /* T-bar: 49.5 mm wide, 58.6 mm high, tube 14.5 mm */
 {const [x,y,w,h]=d.tb,cx=x+w/2,cy=y+h/2,g=new T.Group;P(k.rbox(w*U,h*U,.05,.03,M('#4a4636',{roughness:.35}),.01),cx,cy);P(k.box(2.6*U,64*U,.012,BK),cx-4.5,cy,.052);
  for(let i=0;i<16;i++)P(k.cyl(.028,.014,'#8d8a78',{seg:10}),x+6.5,cy+(i-7.5)*4.9,.05);
  put(g,k.box(2.2*U,14.5*U,51*U,M('#343b45',{metalness:.4,roughness:.5})),-4.5*U,0,25.5*U);const t=k.cyl(7.25*U,w*U,WH);t.rotation.y=Math.PI/2;put(g,t,-w/2*U,0,51.3*U);
  for(const s of [-1,1]){const e=k.cyl(4.2*U,.02,'#8b9092');e.rotation.y=s*Math.PI/2;put(g,e,s*w/2*U,0,51.3*U)}
  k.part('b-tbar',P(g,cx,cy,.05),{zoom:9,az:-.5,el:.6})}
 /* joystick: boot 44.5 mm, grip 18.2 mm, 58.6 mm high */
 if(d.joy){const g=new T.Group;[[22.2,0,5],[17,5,3],[20,8,5],[13,13,3],[16.5,16,5],[9,21,4],[12,25,4],[5,29,5]].forEach(([r,z,h])=>put(g,k.tube(r*U*.86,r*U,.001,h*U*.5,RB),0,0,z*U)&&put(g,k.tube(r*U,r*U*.8,.001,h*U*.5,RB),0,0,(z+h*.5)*U));put(g,k.cyl(5.2*U,.9,RB,{top:9.1*U}),0,0,31.6*U);put(g,k.cyl(4*U,.02,G2),0,0,58.6*U);k.part('b-joy',P(g,...d.joy,.0),{zoom:8,az:-.5,el:.6})}
 /* housing */
 const T0=-.187;
 if(!big){
  const L=(d.W-54.8)*U,D=132*U,h1=31*U,h2=28.1*U,a=75*U,b=51.9*U,y1=T0-h1,y2=y1-h2;
  put(G,k.box(L,h1,D,GR),0,T0-h1/2,0);put(G,k.box(L-a-b,h2,D,GR),(a-b)/2,y1-h2/2,0);
  const F=k.face(G,'left',0,0,D/2),Bk=k.face(G,'right',0,0,-D/2);for(let i=0;i<5;i++){const x=-L/2+.8+i*(L-1.6)/4;scr(F,x,T0-.35);scr(Bk,x,T0-.35)}
  for(const [side,x,xs] of [['front',-L/2,-L/2+a],['rear',L/2,L/2-b]]){const up=k.face(G,side,x,0,0),lo=k.face(G,side,xs,0,0),yy=T0-(19)*U,yc=y1-h2/2;/* v = mm from the edge that is at the back */
   for(const s of [-1,1])scr(up,s*(D/2-.27),yy);
   const at=(i,o,v)=>k.part(i,put(lo,o,v*U-D/2,yc+.02,.0),{zoom:7,n:[0,0,1],el:-.15});
   if(side=='front'&&pr){at('c-psu',psu(),15);at('c-psu',psu(),36);at('c-usb',usb2(),52.9);const m=mon();at('c-mon',m,68.4);m.position.y-=.2;at('c-net',rj(1),84);at('c-comms',rj(),102);at('c-comms',rj(),118)}
   else if(side=='front'){k.part('s-blank',put(lo,k.rbox(D-.5,h2-.16,.04,.03,G2),0,yc,0),{zoom:9})}
   else if(pr){[24,51,87,110].forEach(v=>at('c-comms2',rj(),v))}
   else{const p=k.rbox(64*U,24*U,.05,.03,G2);k.part('s-blank',put(lo,p,(36*U-D/2),yc,0),{zoom:9});scr(p,-29*U,0,.05,.06);scr(p,27*U,0,.05,.06);at('c-in',rj(),82);at('c-in',rj(),106.5)}
  }
  /* the underside carries the connector labels */
  const u=k.face(G,'bottom',0,y1-.002,0);if(pr)[['PSU 1',15],['PSU 2',36],['USB',52.9],['MON',68.4],['LINK/ACT',84],['DC OUT x2',110]].forEach(([t,v])=>{const l=k.text(t,{h:.1,color:'#111'});l.rotation.z=Math.PI/2;put(u,l,-L/2+a-.25,v*U-D/2,.01)})
 }else{
  /* profile: x = from back to front, y = depth under the plate; the bottom slopes 10 degrees */
  const L=449.5*U,D=214.5*U,a=75*U,ps=[[0,0],[214.5,0],[214.5,-40.6],[8,-76],[0,-37.4]],sl=Math.atan2(35.4,206.5),n=[Math.sin(sl)*28.1,Math.cos(sl)*28.1],e=[8+129.5*Math.cos(sl),-76+129.5*Math.sin(sl)],pa=[[0,0],[214.5,0],[214.5,-40.6],e,[e[0]-n[0],e[1]+n[1]],[0,-76+n[1]-1.5]];
  const mk=(p,w,x)=>{const o=k.plate(p.map(([z,y])=>[(z*U-D/2),y*U]),w,GR,.01);o.rotation.y=-Math.PI/2;put(G,o,x+w,T0,0);return o};
  mk(ps,L-a,-L/2+a);mk(pa,a,-L/2);
  const c=k.group(G,-L/2+a,T0,-D/2);c.rotation.x=0;const lo=k.face(c,'front',0,0,0),r=k.group(lo,8*U,-76*U,0);r.rotation.z=sl;
  const at=(i,o,v,h=14)=>k.part(i,put(r,o,v*U,h*U,0),{zoom:7,n:[0,0,1],el:-.15});
  at('c-psu',psu(),13);at('c-psu',psu(),34);at('c-usb',usb2(),52);at('c-mon',mon(),67,8);at('c-net',rj(1),82);at('c-comms',rj(),101);at('c-comms',rj(),117);
  const F=k.face(G,'left',0,0,D/2),Bk=k.face(G,'right',0,0,-D/2);for(const x of [41,153,306,412])scr(F,X(x+16.5),T0-.25),scr(Bk,-X(x+16.5),T0-.25);
  for(const s of [-1,1]){const e=k.face(G,s<0?'front':'rear',s*L/2,0,0);for(const [z,y] of [[8,25],[207,34],[86,6]])scr(e,s<0?z*U-D/2:D/2-z*U,T0-y*U)}
  const bt=k.group(G,0,T0,-D/2),ft=(x,z,y)=>{const o=k.cyl(.36,.24,RB,{top:.3});o.rotation.x=Math.PI/2+sl;put(bt,o,X(x),y*U,z*U)};ft(107.6,16,-74.4);ft(450,16,-74.4);ft(32,200,-43);ft(450,200,-43);
  G.rotation.x=sl;
 }
 return}

/* ===== mainframes ===== */
if(id=='sdi'||id=='g12'||id=='ip'){
 const W=482.6*U,B=440*U,H=87*U,D=560*U,ST=M('#8c9194',{metalness:.45,roughness:.45}),IP=id=='ip',Z1=D/2;
 /* front = +Z, rear = -Z */
 for(const s of [-1,1])put(S,k.box(.06,H,D,ST),s*(B/2-.03),0,0);k.part('m-body',put(S,k.box(B,.06,D,ST),0,H/2-.03,0),{zoom:34,az:-.5,el:.6});put(S,k.box(B,.06,D,ST),0,-H/2+.03,0);
 const top=k.face(S,'top',0,H/2,0);
 for(const [x,y] of [[377,323],[657,323],[187,551],[319,551],[451,551],[583,551],[716,551],[847,551],[194,1223],[355,1223],[517,1223],[679,1223],[841,1223]])scr(top,(x-517)*.6025*U,D/2-(y-278)*.565*U,0,.09);
 const fr=k.face(S,'left',0,0,Z1);
 /* ears */
 for(const s of [-1,1]){const w=(W-B)/2+.1,sh=k.shape([[-w/2,-H/2],[w/2,-H/2],[w/2,H/2],[-w/2,H/2]]);for(const y of [-1,1]){const p=new T.Path;p.absellipse(s*.12,y*38.1*U,.18,.12,0,Math.PI*2);sh.holes.push(p)}k.part('m-ear',put(fr,k.ext(sh,.09,ST,.01),s*(W/2-w/2),0,-.1),{zoom:9})}
 /* inside: the one main card, seen when the door is down */
 k.part('m-card',put(S,k.box(B-.5,.06,D-3.4,PCB),0,.25,.9),{zoom:18,el:.7});for(const [x,w] of [[-4.2,3.4],[-.2,2.6],[3.9,3.6]])for(let i=0;i<9;i++)put(S,k.box(.05,.75,3,GR),x+(i-4)*w/9,.68,Z1-2.6);
 put(S,k.box(B-.2,.05,D-.4,G2),0,-.35,0);
 const door=()=>{const g=new T.Group,sh=k.shape([[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]]);for(const cx of [248,401,553,705])[[96,12,902],[130,13,919],[130,8,935],[130,8,946],[130,8,957],[130,8,968],[118,7,980],[108,6,990],[98,6,998],[82,6,1006],[66,5,1015],[48,5,1023]].forEach(([w,h,y])=>{const X=(cx-476.5)*.6566*U,Y=(961-y)*.604*U,a=w*.6566*U/2,b=h*.604*U/2,p=new T.Path;p.moveTo(X-a+b,Y-b);p.lineTo(X+a-b,Y-b);p.absarc(X+a-b,Y,b,-Math.PI/2,Math.PI/2);p.lineTo(X-a+b,Y+b);p.absarc(X-a+b,Y,b,Math.PI/2,Math.PI*1.5);sh.holes.push(p)});
  k.part('m-door',put(g,k.ext(sh,.09,M('#a7acad',{metalness:.4,roughness:.45}),.02),0,0,0),{zoom:20});
  for(const cx of [248,401,553,705]){const q=new T.Group,X=(cx-476.5)*.6566*U;q.add(k.frame(2.6,2.6,.7,.1,.15,RB));q.add(k.ring(1.24,1.16,.7,RB));q.add(k.cyl(.45,.6,RB));for(let i=0;i<7;i++){const b=k.box(.75,.42,.05,'#202326');const h=new T.Group;put(h,b,.75,0,.3);b.rotation.x=.6;h.rotation.z=i/7*Math.PI*2;q.add(h)}k.part('m-fan',put(g,q,X,0,-.75),{zoom:9})}
  for(const s of [-1,1]){const c=new T.Group;c.add(k.cyl(.17,.4,CH));put(c,k.box(.26,.04,.02,BK),0,0,.4);k.part('m-lock',put(g,c,s*(W/2-.52),H/2-.4,.08),{zoom:7})}return g};
 k.extra('closed',put(fr,door(),0,0,.0));
 const o=door(),h=k.group(fr,0,-H/2,.35);put(h,o,0,H/2,0);h.rotation.x=Math.PI/2;k.extra('open',h);
 /* side vents at the back */
 for(const s of ['front','rear']){const e=k.face(S,s,s=='front'?-B/2:B/2,0,0),x0=(s=='front'?-1:1)*(D/2-65*U),g=new T.Group;for(let i=0;i<24;i++)for(let j=0;j<13;j++)put(g,k.cyl(2*U,.012,BK,{seg:6}),(i-11.5+(j%2)*.5)*4.9*U,(j-6)*4.6*U,0);k.part('m-vent',put(e,g,x0,-.05,0),{zoom:10})}
 /* ---- rear, from the drawing on page 15: 0.2477 mm per px, middle x = 977, top y = 796 ---- */
 const r=k.face(S,'right',0,0,-Z1),u=.2477*U,x=p=>(p-977)*u,y=p=>H/2-(p-796)*u,P=(o,a,b,z=0)=>put(r,o,x(a),y(b),z),LB=(s,a,b,h=.1)=>{const t=k.text(s,{h,color:'#f2f3f3'}),q=t.geometry.parameters,g=new T.Group;g.add(k.box(q.width+.06,q.height*.95,.008,BK));put(g,t,0,0,.007);return P(g,a,b,.01)},TX=(s,a,b,h=.1)=>P(k.text(s,{h,color:'#15181a'}),a,b,.006);
 put(r,k.box(B,H,.06,ST),0,0,-.035);P(k.box(560*u,170*u,.02,'#202325'),1575,1058,-.004);
 const hex=(x0,x1,y0,y1,skip=[])=>{const m=new T.Group;for(let j=0,b=y0;b<y1;j++,b+=19)for(let a=x0+(j%2)*11;a<x1;a+=22)if(!skip.some(([c,d,e,f])=>a>c&&a<d&&b>e&&b<f))put(m,k.cyl(9*u,.008,BK,{seg:6}),x(a),y(b),-.001);k.part('m-vent',put(r,m,0,0,0),{zoom:12})};
 const bn=(i,a,b,sil)=>{const o=k.bnc();o.scale.set(.95,.95,.95);o.traverse(m=>{if(m.isMesh&&m!==o.children[0]&&m.material.color.r>.08&&!m.userData.ink)m.material=sil?CH:M('#a87a25',{metalness:.7,roughness:.35})});if(sil)o.add(k.ring(.3,.21,.05,CH));k.part(i,P(o,a,b),{zoom:6})};
 if(!IP){const s12=id=='g12',so=[1,5,9],si=[1,5,9,13,17,21,25,29,33];for(let c=0;c<24;c++){const a=158+c*71.2;for(const j of [0,1]){const n=c<6?c+1+j*6:24-c+j*18,b=849+j*73;bn(c<6?'r-out':'r-in',a,b,s12&&(c<6?so:si).includes(n));TX(String(n),a+37,b-32,.075)}}LB('OUT',120,817,.08);LB('OUT',120,890,.08);hex(822,1262,985,1040);
 }else{for(const [n,b] of [['X4',848],['X5',925]]){k.part('r-net45',P(rj(1),250,b),{zoom:7});LB('NET '+n,250,b+34,.09)}
  for(const [n,a,b] of [['A1',890,838],['A2',1070,838],['B1',890,915],['B2',1070,915]]){const g=new T.Group;g.add(k.rbox(.72,.36,.12,.02,CH));put(g,k.box(.62,.24,.02,BK),0,0,.115);put(g,k.box(.6,.05,.02,'#5a6063'),0,.05,.125);k.part(n[1]=='1'?'r-qsfp':'r-qsfp2',P(g,a,b),{zoom:7});LB('2x50GbE '+n,a,b+46,.075)}
  TX('Net 1',890,981,.09);TX('Net 2',1058,981,.09);hex(155,1765,826,965,[[185,310,800,980],[835,1130,800,980],[925,1030,800,980]]);hex(830,1262,985,1040,[[855,925,900,1000],[1025,1095,900,1000]]);for(const a of [160,975,1790])for(const b of [843,918])scr(r,x(a),y(b),0,.1)}
 [['1-22',248],['23-44',482],['45-66',716]].forEach(([n,a])=>{k.part('r-gpio',P(k.dsub(1.35,.3,25),a,1018),{zoom:8});LB((IP&&n=='45-66'?'AES/GPIO ':'GPIO ')+n,a,985,.09)});
 [164,235,305,376,446,517].forEach((a,i)=>{const two=i<2||!(IP||id=='g12');bn(two?'r-bi':'r-in',a,1092,(IP||id=='g12')&&i==5);if(two)TX(String(13+i),a+35,1058,.075);TX(String(42-i),a+35,1125,.075)});LB('OUT',128,1058,.08);LB('IN',128,1125,.08);
 bn('r-ref',610,1092);bn('r-ref',680,1092);LB('IN',610,1052,.08);LB('REF',645,1052,.08);LB('OUT',680,1052,.08);
 [762,830,897].forEach((a,i)=>{k.part('r-net',P(rj(1),a,1085),{zoom:7});LB('NET X'+(i+1),a,1120,.085)});
 [975,1046].forEach((a,i)=>{k.part('r-usb',P(usb('#234a9c'),a,1080),{zoom:6});LB('USB '+(i+1),a,1108,.085)});TX('5V 0.9A',1010,1124,.075);
 [1124,1190].forEach((a,i)=>k.part('r-ser',P(rj(),a,1064),{zoom:6}));LB('RS422 1+3',1120,1110,.075);LB('RS422 2+4',1196,1110,.075);
 /* two power supplies, page 33 */
 for(const a of [1405,1690]){const g=new T.Group,q=(o,b,c,z=0)=>put(g,o,(b-a)*u,(1058-c)*u,z);g.add(k.rbox(250*u,165*u,.08,.02,ST));
  const e=new T.Group;e.add(k.rbox(122*u,88*u,.1,.07,'#1b1d1f'));put(e,k.rbox(98*u,64*u,.02,.08,BK),0,0,.1);for(const [m,n] of [[-24,-6],[0,10],[24,-6]])put(e,k.box(.045,.13,.1,CH),m*u,n*u,.1);
  for(let i=0;i<4;i++)q(k.box(28*u,11*u,.01,BK),a-55+i*37,985,.08);for(let i=0;i<4;i++)for(const c of [0,1])q(k.box(22*u,13*u,.01,BK),a+72+c*28,1010+i*18,.08);
  k.part('m-psu',put(r,g,x(a),y(1058),0),{zoom:9});k.part('m-iec',put(r,e,x(a-10),y(1050),.08),{zoom:7});
  const s1=new T.Group;s1.add(k.cyl(.17,.22,CH));put(s1,k.box(.2,.03,.02,BK),0,0,.22);const s2=s1.clone(true);k.part('m-psuscr',put(r,s1,x(a-115),y(1012),.06),{zoom:6});k.part('m-psuscr',put(r,s2,x(a+113),y(1117),.06),{zoom:6});
  k.part('m-psuled',put(r,k.cyl(.07,.05,M('#58d13c',{emissive:'#4fd030',emissiveIntensity:.6})),x(a+77),y(1107),.08),{zoom:5});
  put(r,k.box(150*u,.05,.35,CH),x(a),y(1137),.2)}
 return}

/* ===== Aux Panel ===== */
if(id=='aux'){const W=482.6*U,H=43.6*U,f=k.face(S,'left',0,0,0),s=482.6/881*U,x=p=>(p-492.5)*s,y=p=>(654.5-p)*s,KM=M('#101617',{roughness:.6}),sh=k.shape([[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]]);for(const a of [66,918])for(const b of [625,684]){const p=new T.Path;p.absellipse(x(a),y(b),.17,.11,0,Math.PI*2);sh.holes.push(p)}
 k.part('a-plate',put(f,k.ext(sh,.06,KM,.01),0,0,-.06),{zoom:26});put(f,k.box(448*U,H-.1,34.7*U,M('#1a2122',{metalness:.3})),0,0,-.06-34.7*U/2);
 const b=(a,c,i)=>{const g=new T.Group;g.add(k.rbox(32*s,31*s,.12,.05,'#3a3f3c',.015));put(g,k.box(25*s,20*s,.012,M('#6f8412',{emissive:'#5d7008',emissiveIntensity:.35})),0,0,.126);k.part(i,put(f,g,x(a),y(c),0),{zoom:7,press:.04})};
 for(let i=0;i<16;i++)for(const c of [638,672])b(126+i*35.8,c,'a-key');b(803,638,'a-key2');b(840,638,'a-key2');b(840,672,'a-key2');k.part('a-knob',put(f,k.knob(.18,13.5*U,{m:RB}),x(875),y(635),0),{zoom:6,turn:1});
 put(f,k.text('GV',{h:.3,color:'#c9b3c4'}),x(81),y(652),.006);return}

/* ===== Mav Remote ===== */
if(id=='mav'){const W=199.3*U,H=43.6*U,D=329*U,BL=M('#0b5674',{roughness:.45}),g=k.group(S,0,0,0),pts=[[-W/2,-D/2],[W/2,-D/2],[W/2,D/2-.17]];for(let i=1;i<10;i++){const a=i/10;pts.push([W/2-W*a,D/2-.17+.17*4*a*(1-a)])}pts.push([-W/2,D/2-.17]);
 /* y of the plan = towards the connector end; laid flat */
 const o=k.plate(pts,H-.04,BL,.02);o.rotation.x=-Math.PI/2;k.part('v-body',put(g,o,0,-H/2+.02,0),{zoom:20,az:-.5,el:.5});
 const fr=k.face(g,'left',0,0,D/2),re=k.face(g,'right',0,0,-D/2),bt=k.face(g,'bottom',0,-H/2,0);
 put(fr,k.text('Kahuna Maverik',{h:.24,color:'#dfe7ea'}),1.8,.05,.01);put(fr,k.text('REMOTE',{h:.1,color:'#dfe7ea'}),2.4,-.2,.01);put(fr,k.cyl(.25,.01,'#c9cfd0'),-2.55,0,0);put(fr,k.text('sam',{h:.17,color:'#0b4a63'}),-2.55,0,.015);
 for(const s of [-1,1]){const sh=k.shape([[-20.3*U/2,-H/2],[20.3*U/2,-H/2],[20.3*U/2,H/2],[-20.3*U/2,H/2]]);for(const [q,a,b] of [[-1,.17,.1],[1,.17,.1],[0,.06,.06]]){const p=new T.Path;p.absellipse(0,q*.5,a,b,0,Math.PI*2);sh.holes.push(p)}k.part('v-ear',put(fr,k.ext(sh,.08,GR,.01),s*(W/2+20.3*U/2-.01),0,-.35),{zoom:9});put(g,k.box(.06,H,1.3,GR),s*(W/2+.03),0,D/2-.95)}
 /* connector end, page 45: 0.611 mm per px. The drawing has this end on its side: down in the drawing runs along the width */
 const x=p=>(p-289)*.611*U,y=p=>(p-1074)*.611*U,P=(i,o,a,b)=>{k.part(i,put(re,o,x(b),y(a),.02),{zoom:6})};
 put(re,k.box(W-.1,H-.1,.03,G2),0,0,0);
 P('v-comms',rj(),1081,148);P('v-comms',rj(),1081,173);P('v-net',rj(1),1081,204);{const m=mon();P('v-mon',m,1079,229)}P('v-usb',usb2(),1081,252);P('v-psu',psu(),1081,282);P('v-psu',psu(),1081,315);
 for(const [a,b] of [[1059,345],[1090,352],[1059,384],[1090,390],[1059,424],[1090,430]]){const o=rj();o.rotation.z=Math.PI/2;P('v-comms',o,a,b)}
 for(const s of [-1,1])for(const z of [-3.9,3.9])foot(bt,s*(W/2-.7),z,0);return}
}
