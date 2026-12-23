/* 3D body shared by the URSA Broadcast G2 and the URSA Mini Pro cameras.
   Scale: 1 unit = 27 mm. Measured from the maker's square-on drawings (operator side, right side, top, rear)
   and the dimension sheet (150 x 278 x 252 mm with handle and shoulder kit).
   X runs from lens to battery, Y is up, Z points to the operator. */
{
const BODY='#191b1c',PAN='#111213',DK='#08090a',KEY='#232628',MET='#8f9698';
/* drawing pixels to units: S operator side, R right side (gives face x), Q rear (gives face x) */
const S=(x,y)=>[(x-675.6)/127,(920.7-y)/127],R=(x,y)=>[(x-631.6)/127,(1272-y)/127+.02],Q=(x,y)=>[(x-642)/127,1.37+(1611-y)/127];
const L=(x,y)=>[(x-760)/100,(190-y)/100],H=(x,y)=>L((x-292)*1.763+309,(y-750)*1.763+183);
const rearX=y=>3.47+(2.53-y)*.13;
/* drawing x of the camera's sloping rear edge at drawing height y, on the right side */
const E=y=>[631.6-127*rearX((1272-y)/127+.02),y];

/* what you see through the lens opening: barrel, baffle and sensor */
const well=(k,T,fr,M,DK)=>{const g=k.group(fr,0,0,0),z=-.86,s=M=='12k'||M=='olpf';g.add(k.put(g,k.ring(1.06,1.0,.9,'#070808'),0,0,z));k.put(g,k.cyl(1.0,.02,'#0b0c0d'),0,0,z);k.put(g,k.ring(1.0,.8,.05,'#141617'),0,0,z+.02);
 if(s){k.put(g,k.rbox(1.42,1.0,.03,.1,'#060707'),0,0,z+.03);for(const [x,y] of [[-.36,.55],[.36,.55],[0,-.56]]){k.put(g,k.cyl(.07,.02,'#2b2e31'),x,y,z+.05);k.put(g,k.box(.09,.018,.004,'#050606'),x,y,z+.07);k.put(g,k.box(.018,.09,.004,'#050606'),x,y,z+.07)}}
 k.put(g,k.box(s?1.12:1.0,s?.64:.62,.02,k.mat(s?(M=='olpf'?'#5a2233':'#3c2c40'):'#17605f',{roughness:.12,metalness:.55})),0,0,z+.06);k.put(g,k.frame(s?1.18:1.06,s?.7:.68,.03,.03,.02,'#050606'),0,0,z+.06);for(const v of [1,-1])if(!s)k.put(g,k.box(1.3,.16,.02,'#0f3f40'),0,v*.42,z+.045)};
/* status LCD, laid out as in the manuals (Mini Pro p.69, Broadcast G2 p.64). Values shown there unless the menu gives others. */
window.statusLCD=(g,w,h,s)=>{s={ext:'18:42:10:33',gen:'18:42:10:33',tc:'18:42:10:33',fps:'60.0',sa:'172.8',wb:'5200',k:'ISO',iso:'800',iris:'5.6',lv:null,...s};const z=w/283,F='Barlow Semi Condensed,Arial',ink='#141a17',bg='#b9c6bd';g.setTransform(1,0,0,1,0,0);g.fillStyle=bg;g.fillRect(0,0,w,h);g.save();g.scale(z,z);g.fillStyle=ink;
 const t=(x,y,q,a,al='left',m)=>{g.font='600 '+q+'px '+F;g.textAlign=al;m?g.fillText(a,x,y,m):g.fillText(a,x,y)},bar=(x,y,W,a)=>{g.fillStyle=ink;g.fillRect(x,y,W,10);g.fillStyle=bg;t(x+3,y+8.3,8.5,a);g.fillStyle=ink},card=(x,a)=>{g.strokeStyle=ink;g.lineWidth=1.1;g.strokeRect(x,111,39,10);t(x+19.5,119.4,8.5,a,'center')};
 t(6,11,8,'EXT');t(118,11,8,'GEN');t(12,32,23,s.ext,'left',95);t(126,32,23,s.gen,'left',95);t(22,74,48,s.tc,'left',202);
 bar(6,77,55,'FPS');t(62,107,23,s.fps,'right',48);bar(69,77,55,'SA');t(125,107,23,s.sa,'right',52);bar(132,77,64,'WB');t(196,107,23,s.wb+'K','right',62);bar(6,111,55,s.k);t(59,141,23,s.iso,'right',48);bar(69,111,55,'IRIS');t(74,141,12,'f');t(124,141,23,s.iris,'right');card(132,'CARD1');card(180,'CARD2');if(s.rec){g.beginPath();g.arc(139,133,7,0,7);g.stroke();g.beginPath();g.arc(139,133,4,0,7);g.fill()}
 g.strokeRect(247,5,27,14);g.fillRect(275,9,2.5,6);for(let i=0;i<4;i++)g.fillRect(249+i*6.1,7,4.6,10);['0','-6','-12','-18','-24','-30','-36'].forEach((a,i)=>t(242,26+i*18.2,6.5,a+'-','right'));for(let c=0;c<2;c++){const n=s.lv?Math.round(s.lv[c]/8):c?4:6;for(let i=0;i<n;i++)g.fillRect(246+c*16,125-i*9,13,7)}t(252,141,8,'1','center');t(268,141,8,'2','center');g.restore()};
window.URSA={BODY,PAN,DK,KEY,MET,S,R,Q,H,rearX,
body(k,o={}){
 const T=k.T,M=o.model||'g2',g2=M=='g2',pro=M[0]!='u',k12=M=='12k'||M=='olpf',sc=k.scene,out={};
 const rough=k.mat(BODY,{roughness:.72}),pan=k.mat(PAN,{roughness:.75}),steel=k.mat('#b9bdbd',{metalness:.85,roughness:.32}),brass=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const torx=(r=.09)=>{const g=new T.Group;g.add(k.ring(r*1.35,r,.03,DK));g.add(k.cyl(r,.05,'#1b1d1f'));k.put(g,k.ring(r*.62,r*.34,.012,'#4a4f52'),0,0,.05);return g};
 const threaded=()=>{const g=new T.Group;g.add(k.ring(.2,.13,.04,'#3b3f42'));g.add(k.ring(.13,.09,.03,MET));g.add(k.cyl(.09,.012,'#000000'));return g};
 /* cross-section: right half from top to bottom, mirrored for the left half */
 const sec=(q,x,slant)=>({x,pts:[...q.map(([y,z])=>[y,Math.min(z,2.16)]),...[...q].reverse().map(([y,z])=>[y,-z])].map(([y,z])=>slant?[y,z,rearX(y)-3.38]:[y,z])});
 const front=[[1.72,.6],[1.6,.85],[1.1,1.3],[.55,1.68],[-.62,1.68],[-1.12,1.3],[-1.6,.85],[-1.74,.6]],
  mid=[[2.2,1.0],[2.12,1.5],[1.62,2.0],[1.05,2.18],[-1.1,2.18],[-1.6,2.0],[-2.05,1.5],[-2.12,1.0]],
  full=[[2.5,1.5],[2.3,2.0],[1.87,2.2],[1.42,2.36],[-1.44,2.36],[-1.85,2.2],[-2.25,2.0],[-2.42,1.55]];
 sc.add(k.loft([sec(front,-3.72),sec(mid,-2.85),sec(full,-2.05),sec(full,2.9),sec(full,3.38,1)],rough,!!o.mounts));

 /* ---------- front ---------- */
 const fr=k.face(null,'front',-3.72,0,0);
 fr.add(k.plate([[-1.62,.5],[-1.24,1.08],[-.82,1.55],[-.58,1.66],[.58,1.66],[.82,1.55],[1.24,1.08],[1.62,.5],[1.62,-.58],[1.24,-1.1],[.82,-1.55],[.58,-1.68],[-.58,-1.68],[-.82,-1.55],[-1.24,-1.1],[-1.62,-.58]].reverse(),.05,rough,.015));if(o.mounts){const p=fr.children[0],s=k.shape([[-1.62,.5],[-1.24,1.08],[-.82,1.55],[-.58,1.66],[.58,1.66],[.82,1.55],[1.24,1.08],[1.62,.5],[1.62,-.58],[1.24,-1.1],[.82,-1.55],[.58,-1.68],[-.58,-1.68],[-.82,-1.55],[-1.24,-1.1],[-1.62,-.58]].reverse()),h=new T.Path;h.absarc(0,0,1.04,0,Math.PI*2);s.holes.push(h);fr.remove(p);k.put(fr,k.ext(s,.09,rough,.015),0,0,-.04);well(k,T,fr,M,DK)}
 for(const [x,y,a] of [[-.78,1.42,.18],[.78,1.42,-.18],[-.8,-1.45,-.18],[.8,-1.45,.18]]){const q=k.put(fr,k.box(.018,.3,.01,'#000000'),x,y<0?y-.04:y+.04,.052);q.rotation.z=a}
 const mk=mount=>{const lens=new T.Group;if(o.mounts&&mount!='b4'){URSA.mount(k,lens,mount,{torx,steel,brass,rough});return lens}
 lens.add(k.cyl(1.42,.1,rough));k.put(lens,k.ring(1.42,1.36,.03,'#0a0b0c'),0,0,.1);
 for(const a of [.95,2.2,3.7,5.72]){const s=k.put(lens,torx(.07),Math.cos(a)*1.29,Math.sin(a)*1.29,.09)}
 const silver=(z,r=1.02)=>{const s=new T.Shape,n=120;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=((a*180/Math.PI)+360)%360,cut=(d>62&&d<118)||(d>182&&d<238)||(d>302&&d<358)?0:-.09*r,q=r+cut+.0;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const h=new T.Path;h.absarc(0,0,.66,0,Math.PI*2);s.holes.push(h);const m=k.mesh(new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false,curveSegments:40}),steel);k.put(lens,m,0,0,z);k.put(lens,k.ring(.82,.8,.075,'#6d7376'),0,0,z);k.put(lens,k.rbox(.1,.16,.02,.05,'#777c7e'),0,r-.13,z+.066)};
 const optics=(z,depth)=>{k.put(lens,k.ring(.68,.6,depth,'#070808'),0,0,z-depth+.06);k.put(lens,k.ring(.61,.42,.02,k.mat('#5f7a74',{metalness:.6,roughness:.35})),0,0,z-depth+.05);k.put(lens,k.cyl(.42,.02,k.mat('#0d2b25',{roughness:.08,metalness:.5})),0,0,z-depth+.02);k.put(lens,k.box(.5,.29,.01,k.mat('#3a1c1e',{roughness:.1,metalness:.6})),0,0,z-depth+.045)};
 if(mount=='b4'){
  /* 4K B4 mount: tapered barrel with four flats, knurled lock ring, lever */
  const seg=k.cyl(1.34,.28,rough,{top:1.13});if(o.mounts){lens.remove(lens.children[0]);k.put(lens,k.tube(1.34,1.13,.67,.28,rough),0,0,.1);k.put(lens,k.tube(1.13,1.12,.67,.75,rough),0,0,.38)}else{k.put(lens,seg,0,0,.1);k.put(lens,k.cyl(1.13,.75,rough,{top:1.12}),0,0,.38)}
  for(const a of [.42,Math.PI-.42,Math.PI+.42,-.42]){const q=k.group(lens,Math.cos(a)*1.06,Math.sin(a)*1.06,.42);q.rotation.z=a;k.put(q,k.box(.16,.3,.66,rough),.05,0,.33)}
  k.put(lens,k.ring(1.19,1.1,.02,'#000000'),0,0,1.1);
  k.put(lens,k.ring(1.22,1.02,.45,'#121314'),0,0,1.12);
  for(let i=0;i<110;i++){const a=i/110*Math.PI*2,q=k.box(.022,.03,.4,'#25282a');q.position.set(Math.cos(a)*1.225,Math.sin(a)*1.225,1.345);q.rotation.z=a;lens.add(q)}
  silver(1.44,.98);if(o.mounts){k.put(lens,k.ring(.68,.6,1.3,'#070808'),0,0,.14)}else optics(1.4,.26);k.put(lens,k.cyl(.03,.02,k.mat('#e0101c',{emissive:'#a00000'})),0,1.08,1.565);
  const lv=k.group(lens,Math.cos(-.62)*1.2,Math.sin(-.62)*1.2,1.33);lv.rotation.z=-.62;const st=k.cyl(.065,.2,'#1b1d1f');st.rotation.y=Math.PI/2;lv.add(st);const kn=k.cyl(.115,.36,'#1b1d1f');kn.rotation.y=Math.PI/2;k.put(lv,kn,.18,0,0);for(let i=0;i<14;i++){const a=i/14*Math.PI*2;k.put(lv,k.box(.34,.02,.02,'#3a3e41'),.36,Math.cos(a)*.115,Math.sin(a)*.115)}
  if(g2)for(const s of [1,-1]){const f=k.group(lens,s*1.135,0,.74);f.rotation.y=s*Math.PI/2;k.put(f,k.text('4K',{h:.17,color:'#8fa0a6'}),0,.06,.02);k.put(f,k.frame(.42,.26,.01,.012,.03,'#8fa0a6'),0,.06,.01);k.put(f,k.text('BROADCAST',{h:.045,color:'#8fa0a6'}),0,-.12,.02)}
 }else{
  /* EF or PL: short flange */
  const pl=mount=='pl';k.put(lens,k.cyl(1.3,.1,rough),0,0,.1);k.put(lens,k.ring(1.24,.98,pl?.34:.2,'#121314'),0,0,.18);
  if(pl){for(let i=0;i<4;i++){const a=i*Math.PI/2+.5,q=k.group(lens,Math.cos(a)*1.25,Math.sin(a)*1.25,.36);q.rotation.z=a;k.put(q,k.rbox(.3,.22,.14,.05,'#121314'),.08,0,-.05)}k.put(lens,k.ring(1.0,.74,.06,steel),0,0,.42);for(let i=0;i<4;i++){const a=i*Math.PI/2;k.put(lens,k.cyl(.05,.04,DK),Math.cos(a)*.88,Math.sin(a)*.88,.47)}k.put(lens,k.cyl(.035,.06,steel),.78,.35,.47);}
  else{k.put(lens,k.ring(1.0,.76,.07,steel),0,0,.24);for(let i=0;i<8;i++){const a=Math.PI*1.32+i*.12;k.put(lens,k.cyl(.028,.02,brass,{seg:10}),Math.cos(a)*.7,Math.sin(a)*.7,.22)}k.put(lens,k.cyl(.05,.03,'#e0101c'),0,1.09,.36);k.put(lens,k.box(.07,.07,.03,'#f4f7f6'),-.9,.62,.36);const b=k.group(lens,1.22,-.45,.12);b.rotation.z=-.35;b.add(k.rbox(.26,.44,.24,.09,'#1b1d1f'))}
  k.put(lens,k.ring(.78,.7,.3,'#070808'),0,0,.02);k.put(lens,k.cyl(.7,.02,k.mat('#10181c',{roughness:.1,metalness:.5})),0,0,.06);k.put(lens,k.box(.94,.5,.012,k.mat(M=='12k'?'#23202f':'#3a1c1e',{roughness:.08,metalness:.6})),0,0,.085);
 }
 return lens};
 for(const m of o.mounts||[o.mount||'b4']){const l=k.put(fr,mk(m),0,0,.05);k.part('mount',l,{zoom:14,az:.35});if(o.mounts)k.extra('m_'+m,l)}
 /* right-hand column of the front: ND wheel and auto white balance */
 const nc=k.group(null,-3.42,0,1.95);nc.rotation.y=-Math.PI/2+.28;
 if(pro)k.put(nc,k.plate([[-.36,1.28],[.3,1.02],[.34,-1.2],[-.36,-1.2]].reverse(),.1,rough,.02),0,0,-.06);
 if(pro){k.part('nd',k.put(nc,k.knob(.29,.44,{n:32,m:KEY,mark:0}),-.12,.9,.04),{turn:1,az:.5,zoom:8});k.put(nc,k.ring(.33,.29,.05,DK),-.12,.9,.03);k.put(nc,k.text('ND\nFILTER',{h:.075}),0,.47,.05);
 k.part('awb',k.put(nc,k.btn(.24,.2,'',{m:KEY,d:.07,r:.03}),.04,-.88,.03),{press:1,az:.4,zoom:8});k.put(nc,k.frame(.36,.3,.05,.035,.05,DK),.04,-.88,.03);k.put(nc,k.text('AUTO\nW/B',{h:.075}),.04,-.58,.05)}
 /* stereo microphone under a mesh, on the slope above the lens */
 const mg=k.group(null,-3.02,2.04,0);mg.rotation.order='YXZ';mg.rotation.set(-Math.PI/2+.52,-Math.PI/2,0,'YXZ');
 const mo=[[-1.36,-.1],[-1.05,-.5],[1.05,-.5],[1.36,-.1],[1.2,.36],[.98,.5],[-.98,.5],[-1.2,.36]];mg.add(k.plate(mo,.2,rough,.03));
 const mic=new T.Group,mesh=k.plate(mo.map(([x,y])=>[x*.91,y*.82]),.05,DK,.02);k.put(mic,mesh,0,0,.17);
 {const g=new T.CircleGeometry(.017,6),n=[];for(let y=-.36;y<=.37;y+=.05)for(let x=-1.14;x<=1.15;x+=.05){const w=y<0?1.18-(-.08-y)*.75:1.18-y*.45;if(Math.abs(x)<w-.03)n.push([x+(Math.round(y/.05)%2?.025:0),y])}const im=new T.InstancedMesh(g,k.mat('#4d5356'),n.length),m=new T.Matrix4;n.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x,y,.223)));mic.add(im)}
 k.part('mic',mg.add(mic)&&mic,{zoom:8,az:.1,el:.3});
 /* sensor badge below the microphone */
 if(o.badge){const b=k.group(null,-3.62,1.83,0);b.rotation.order='YXZ';b.rotation.set(-.98,-Math.PI/2,0);const w=o.badge.reduce((a,[t])=>a+t.length*.085,0);let x=-w/2;for(const [t,c] of o.badge){k.put(b,k.text(t,{h:.12,color:c}),x+t.length*.0425,0,.05);x+=t.length*.085}}
 /* 12-pin lens connector on the lower corner */
 const lc=k.group(null,-3.2,-1.27,-1.92);lc.rotation.set(0,-Math.PI/2-.98,0);k.put(lc,k.cyl(.33,.4,rough),0,0,-.32);k.put(lc,k.ring(.3,.24,.04,DK),0,0,.08);k.part('lensconn',k.put(lc,k.round(.24,12),0,0,.06),{az:.5});k.put(lc,k.text('LENS',{h:.075}),.42,-.24,.1);if(!pro)k.extra('m_ef',lc,1);

 /* ---------- both sides: shield with screw notches along the bevels ---------- */
 const trap=(face,x,y,up)=>{const g=k.group(face,x,y,0),t=up?1:-1;g.rotation.x=up?-.6:.6;const a=[[-.4,.2*t],[.4,.2*t],[.2,-.2*t],[-.2,-.2*t]];g.add(k.plate(up?a.slice().reverse():a,.05,pan,.015));k.put(g,torx(.085),0,.02*t,.05);return g};
 const l0=k.face(null,'left',0,0,0),r0=k.face(null,'right',0,0,0);
 for(const px of [437,677,917]){const [x,y]=S(px,638);k.put(l0,trap(l0,x,y,1),x,y,2.03)}
 for(const px of [437,706,973]){const [x,y]=S(px,1186);k.put(l0,trap(l0,x,y,0),x,y,2.06)}
 for(const px of [394,633,875]){const [x,y]=R(px,994);k.put(r0,trap(r0,x,y,1),x,y,2.03)}
 for(const px of [337,605,872]){const [x,y]=R(px,1541);k.put(r0,trap(r0,x,y,0),x,y,2.06)}

 /* ---------- operator side: power switch ---------- */
 if(pro){
 const [ex,ey]=S(554,628),e=k.group(null,ex,ey,2.02);e.rotation.x=-.6;e.add(k.plate([[-.42,.24],[.42,.24],[.24,-.2],[-.24,-.2]].reverse(),.05,DK,.015));
 k.part('power',k.put(e,k.lever({tilt:0}),0,.02,.05),{});k.put(e,k.text('ON   ⏻   OFF',{h:.07}),0,-.27,.05);

 /* ---------- operator side: forward control panel ---------- */
 const f=k.face(null,'left',0,0,2.15);
 f.add(k.plate([[222,775],[232,1060],[430,1148],[545,1148],[560,1130],[560,700],[545,672],[380,672],[300,712]].map(p=>S(...p)),.24,rough,.03));
 f.add(k.put(f,k.plate([[250,795],[252,1050],[395,1122],[445,1125],[470,1100],[470,712],[455,697],[370,697],[308,722]].map(p=>S(...p)),.06,pan,.02),0,0,.24));
 const F=k.group(f,0,0,.3),at=(q,p,z=0)=>k.put(F,q,p[0],p[1],z),tx=(s,p,q)=>at(k.text(s,{h:.066,...q}),p,.008);
 {const nd=(t,y,i)=>{const [x,yy]=S(493,y);at(k.box(.07,.07,.004,'#e9eceb'),[x,yy],-.055);at(k.text(i,{h:.05,color:'#111'}),[x,yy],-.05);at(k.text(t,{h:.05,align:'left'}),[x+.07,yy],-.05)};nd('CLEAR',695,'1');nd('2 STOPS',705,'2');nd('4 STOPS',715,'3');nd('6 STOPS',724,'4');at(k.text('ND',{h:.05}),S(474,695),-.05)}
 /* recess for fingers, and the hinge */
 at(k.plate([[486,745],[486,1082],[500,1090],[535,1090],[553,1070],[553,755],[540,738],[498,738]].map(p=>S(...p)),.02,'#050606',.005),[0,0],-.06);
 tx('H PHONE\nMONITOR\nIRIS',S(354,766),{h:.062,align:'right'});
 at(k.rbox(.66,.36,.02,.06,DK),S(404,767));
 k.part('wheelsel',at(k.slide(.21,.3,{at:0,c:'#f08a24',m:KEY}),S(376,767),.01),{});
 k.part('wheel',at(k.wheel(.31,.19,{m:'#17191a'}),S(431,768),-.13),{});
 const mw=k.knob(.33,.2,{mark:0,n:40,m:'#17191a'});k.put(mw,k.ring(.24,.21,.012,'#3a3e41'),0,0,.2);k.part('menuwheel',at(mw,S(306,828)),{turn:1});tx('MENU',S(303,881));
 k.part('back',at(k.btn(.27,.2,'',{m:KEY,r:.04}),S(376,852)),{press:1});at(k.frame(.36,.29,.03,.03,.06,DK),S(376,852));tx('BACK',S(374,881));
 k.part('fwdlock',at(k.slide(.2,.29,{c:'#e0101c',m:KEY}),S(433,852)),{});tx('LOCK',S(429,881));
 /* stepped shelf that carries the three spring switches */
 at(k.plate([[250,905],[250,970],[465,970],[465,945],[405,945],[395,930],[315,930],[305,945],[262,945],[262,905]].map(p=>S(...p)),.05,rough,.015),[0,0]);
 [['iso',g2?'ISO/GAIN':'ISO',279,956,287],['shutter','SHUTTER',354,951,355],['wbsw','WHITE BAL',429,956,427]].forEach(([i,t,x,y,l])=>{k.part(i,at(k.lever(),S(x,y),.04),{});tx(t,S(l,983),{h:.064});at(k.text('▲\n▼',{h:.05}),S(x-19,y),.055)});
 at(k.plate([[252,995],[254,1050],[395,1120],[440,1120],[463,1098],[463,995]].map(p=>S(...p)),.02,'#141618',.005),[0,0]);
 at(k.rbox(1.3,.32,.02,.07,DK),S(357,1031),.015);
 [['f1','F1',300],['f2','F2',357],['hfr','HFR',414]].forEach(([i,t,x])=>k.part(i,at(k.btn(.29,.23,t,{m:KEY,h:.075}),S(x,1031),.03),{press:1}));
 for(const x of [329,386])at(k.box(.05,.27,.07,'#1f2224'),S(x,1031),.06);
 const rb=new T.Group;rb.add(k.plate([[-.21,.12],[-.21,-.02],[-.12,-.13],[.12,-.13],[.21,-.02],[.21,.12]],.1,'#a80a12',.02));k.put(rb,k.text('REC',{h:.07}),0,0,.104);k.part('recfwd',at(rb,S(405,1081),.03),{press:1});at(k.plate([[-.27,.18],[-.27,-.04],[-.15,-.18],[.15,-.18],[.27,-.04],[.27,.18]],.03,DK,.008),S(405,1081),.015);
 k.part('led',at(k.rbox(.14,.06,.02,.01,k.mat('#f4f7f6',{emissive:'#ffffff'})),S(353,1077),.02),{zoom:5});

 /* ---------- operator side: behind the screen ---------- */
 f.add(k.put(f,k.plate([[-.92,1.9],[-.92,-1.72],[3.42,-1.72],[2.98,1.9]],.03,'#0c0d0e',.005),0,0,.05));
 k.put(f,k.rbox(2.24,3.3,.05,.18,pan),.98,.04,.08);k.put(f,k.rbox(1.22,3.3,.05,.14,pan),2.62,.04,.08);
 const N=k.group(f,0,0,.13),in_=(q,p,z=0)=>k.put(N,q,p[0],p[1],z),nt=(s,p,q)=>in_(k.text(s,{h:.075,...q}),p,.006);
 nt('MIC\nLINE\nAES',H(582,702),{h:.07});nt('OFF\n48V',H(582,739),{h:.07});nt('XLR1',H(541,721));nt('XLR2',H(623,721));
 const ys={x:[702,.42],p:[739,.32]};for(const [n,x] of [[1,556],[2,608]]){k.part('xlr'+n,in_(k.slide(.25,.4,{m:KEY}),H(x,702)),{});k.part('ph'+n,in_(k.slide(.25,.32,{m:KEY,c:'#f08a24'}),H(x,739)),{});for(const y of [697,702,707,736,742])in_(k.cyl(.018,.006,'#e9eceb',{seg:10}),H(x<580?568:597,y))}
 for(const y of [790,811])in_(k.rbox(1.78,.29,.02,.08,DK),H(582.5,y));
 [['infocus','FOCUS',546],['peak','PEAK',570.5],['inpgm','PGM',595],['menubtn','MENU',619]].forEach(([i,t,x])=>k.part(i,in_(k.btn(.36,.21,t,{m:KEY,h:.07}),H(x,790),.02),{press:1}));
 [['inrec','REC',546],['inprev','|◀',570.5],['inplay','▶',595],['innext','▶|',619]].forEach(([i,t,x])=>k.part(i,in_(k.btn(.36,.21,t,{m:KEY,h:.07}),H(x,811),.02),{press:1}));
 nt('POWER',H(582,824),{h:.06});for(const s of [-1,1]){in_(k.box(.55,.01,.004,'#e9eceb'),[H(582,824)[0]+s*.5,H(582,824)[1]]);in_(k.box(.01,.08,.004,'#e9eceb'),[H(582,824)[0]+s*.775,H(582,822)[1]])}
 k.part('media',in_(k.slide(.15,.24,{m:KEY}),H(676,684)),{});nt('SD\nCFAST',H(687.5,684),{h:.055});
 k.part('usbfront',in_((()=>{const g=k.usbc();g.rotation.z=Math.PI/2;return g})(),H(709,683)),{});nt('USB',H(709,699),{h:.06});
 for(const x of [674,709])k.part('cfast',in_((()=>{const g=k.port(.25,1.72,'#3a3e41');for(let y=-.7;y<=.7;y+=.1)k.put(g,k.box(.1,.03,.01,'#26292b'),0,y,.015);return g})(),H(x,759)),{});
 for(const y of [725,804])k.part('sd',in_(k.port(.13,.74,'#3a3e41'),H(691,y)),{});
 for(const x of [672,707])in_(k.rbox(.2,.2,.05,.03,KEY),H(x,818));

 /* ---------- fold-out screen ---------- */
 const hinge=k.group(null,-1.28,0,2.35);out.hinge=hinge;
 const hy=(S(0,985)[1]+S(0,835)[1])/2;k.put(sc,(()=>{const g=k.cyl(.1,1.16,'#1b1d1f');g.rotation.x=Math.PI/2;return g})(),-1.28,hy+.58,2.35);
 const od=k.group(hinge,1.28,0,-.05);
 od.add(k.plate([[565,693],[565,1131],[1076,1131],[1090,1115],[1090,1000],[1074,1012],[1050,1010],[1032,985],[1032,825],[1050,802],[1074,800],[1090,812],[1090,710],[1076,693]].map(p=>S(...p)),.24,rough,.03));
 od.add(k.put(od,k.plate([[482,838],[482,983],[612,983],[636,958],[636,862],[612,838]].map(p=>S(...p)),.1,rough,.03),0,0,.18));
 const d=k.group(od,0,0,.24),O=(q,p,z=0)=>k.put(d,q,p[0],p[1],z),ot=(s,p,x)=>O(k.text(s,{h:.062,...x}),p,.008);
 O(k.frame(3.94,3.34,.012,.012,.1,'#0b0c0d'),S(820,912),-.003);
 if(k12){O(k.text('HDR',{h:.15}),S(612,752),.006);const t=O(k.text('12K',{h:.36}),S(1006,868),.006);t.rotation.z=Math.PI/2;const c=O(k.text('K',{h:.36,color:'#e58a2a'}),S(1006,834),.008);c.rotation.z=Math.PI/2}
 if(g2||M=='m46g2'){O(k.rbox(.36,.18,.005,.02,'#e58a2a'),S(611,752));O(k.text('G2',{h:.12,color:'#111'}),S(611,752),.01)}
 O(k.rbox(1.08,.3,.02,.06,DK),S(738,751));
 const sp=O(k.rbox(.36,.23,.02,.02,'#050606'),S(697,752),.015);for(let i=0;i<9;i++)for(let j=0;j<5;j++)k.put(sp,k.cyl(.013,.004,'#6d7476',{seg:6}),-.14+i*.035,-.07+j*.035,.02);k.part('speaker',sp,{});
 ot('CH1/2\nCH3/4',S(756,752),{h:.055});O(k.text('CH1/2\nCH3/4',{h:.055}),S(756,752),.028);k.part('chsel',O(k.slide(.2,.25,{m:KEY,c:'#f08a24'}),S(790,752),.015),{});
 k.part('ergolock',O(k.slide(.24,.29,{m:KEY,c:'#e0101c'}),S(864,753)),{});ot('LOCK',S(864,780));
 O(k.rbox(2.08,1.12,.02,.05,'#08090a'),S(802,878));
 k.part('status',O(k.screen(1.98,1.02,800,o.status),S(802,878),.024),{});
 O(k.rbox(2.08,.32,.02,.07,DK),S(802,990));
 [['still','STILL',693],['hold','HOLD',741],['reset','RESET',802],['timecode','TIMECODE',862],['bright','BRIGHT',911]].forEach(([i,t,x])=>{k.part(i,O(k.btn(.28,.21,'',{m:KEY,r:.03}),S(x,990),.02),{press:1});ot(t,S(x,962),{h:.054})});
 for(const x of [775,828])O(k.box(.05,.26,.07,'#1f2224'),S(x,990),.05);
 O(k.rbox(1.32,.6,.02,.06,DK),S(752,1064));
 [['iris','IRIS',695],['focus','FOCUS',753],['pgm','PGM',811]].forEach(([i,t,x])=>k.part(i,O(k.btn(.31,.2,t,{m:KEY,h:.065,r:.03}),S(x,1045),.02),{press:1}));
 [['prevb','|◀',695],['play','▶',753],['nextb','▶|',811]].forEach(([i,t,x])=>k.part(i,O(k.btn(.31,.2,t,{m:KEY,h:.065,r:.03}),S(x,1081),.02),{press:1}));
 for(const x of [724,781])O(k.box(.05,.53,.07,'#1f2224'),S(x,1064),.05);
 for(const [i,x] of [['ch1',896],['ch2',995]]){O(k.cyl(.31,.02,DK),S(x,1062));const kb=k.knob(.27,.22,{n:36,m:'#17191a',mark:0});k.put(kb,k.cyl(.17,.012,'#303437'),0,0,.22);k.part(i,O(kb,S(x,1062)),{turn:1})}
 O(k.box(.5,.2,.015,DK),S(946,1062));ot('CH1/3',S(857,1098),{h:.056});ot('CH2/4',S(1034,1098),{h:.056});O(k.plate([[-.09,-.03],[.09,-.03],[.09,.04]],.006,'#e9eceb',0),S(946,1098));
 /* inside of the door: touchscreen */
 const s=k.group(od,1.13,.07,0);s.rotation.y=Math.PI;s.add(k.rbox(3.9,3.2,.03,.1,DK));
 k.part('lcd',k.put(s,k.screen(3.42,1.93,960,o.lcd),0,.1,.034),{zoom:11,az:-.05,el:.05});

 }else URSA.miniSide(k,out,{torx,rough,pan,lcd:o.lcd});

 /* ---------- right side ---------- */
 const r=k.face(null,'right',0,0,-2.36),rp=(p,h,m,z=0,b=.03)=>k.put(r,k.plate(p.map(q=>R(...q)).reverse(),h,m||rough,b),0,0,z),P=(q,x,y,z=0)=>k.put(r,q,...R(x,y),z);
 rp([[380,1128],[620,1128],[655,1165],[640,1370],[600,1403],[395,1403],[362,1370],[375,1165]],.1);rp([[415,1155],[600,1155],[628,1185],[612,1350],[588,1374],[410,1374],[386,1350],[398,1185]],.06,pan,.09);
 const ro=new T.Group;ro.add(k.cyl(.66,.05,'#1f2224'));for(let i=0;i<72;i++){const a=i/72*Math.PI*2,q=k.box(.25,.018,.03,'#3a3e41');q.position.set(Math.cos(a)*.515,Math.sin(a)*.515,.06);q.rotation.z=a;ro.add(q)}k.put(ro,k.cyl(.36,.06,'#1f2224'));for(let i=0;i<3;i++){const a=-Math.PI/2+i*Math.PI*2/3;k.put(ro,torx(.075),Math.cos(a)*.5,Math.sin(a)*.5,.05)}k.put(ro,k.cyl(.04,.075,'#4a4f52'),0,.5,0);k.put(ro,k.ring(.12,.08,.03,MET),0,0,.06);k.put(ro,k.cyl(.08,.065,'#000000'));
 k.part('rosette',P(ro,508,1265,.14),{});
 /* connector bay: a raised panel that faces slightly forward */
 const bx=R(870,0)[0],bay=k.group(r,bx,0,.2);bay.rotation.y=.2;const bpnt=p=>p.map(([x,y])=>{const q=R(x,y);return[(q[0]-bx),q[1]]}).reverse();
 const open=(p,h,m,z,b)=>{const s=k.shape(bpnt(p));s.holes.push(new T.Path(bpnt([[836,1144],[942,1144],[942,1226],[836,1226]]).reverse().map(v=>new T.Vector2(...v))));k.put(bay,k.ext(s,h,m,b),0,0,z)};
 open([[775,1043],[920,1043],[985,1082],[1035,1135],[1035,1380],[925,1488],[715,1488],[698,1455],[750,1075]],.75,rough,-.65,.04);
 open([[800,1072],[915,1072],[988,1160],[988,1365],[915,1450],[800,1450],[782,1435],[782,1390],[800,1370],[800,1310],[782,1290],[782,1230],[800,1210],[800,1140],[782,1120],[782,1090]],.03,'#08090a',.09,.008);
 open([[830,1086],[912,1086],[985,1172],[985,1360],[912,1444],[830,1444]],.03,pan,.11,.008);
 const B=(q,x,y,z=.14)=>{const [a,b]=R(x,y);return k.put(bay,q,a-bx,b,z)};
 B(k.text('SDI OUT',{h:.064}),852,1125,.146);B(k.box(.82,.64,.02,'#050606'),889,1185,-.3);const bn=k.bnc();bn.rotation.y=-.2;k.part('frontsdi',B(bn,880,1184,-.28),{});
 B(k.text('12V OUT',{h:.064}),858,1251,.146);const xo=k.group(null,0,0,0);xo.add(k.xlr(4,{r:.4,a:.4}));k.put(xo,k.rbox(.16,.34,.09,.05,k.mat('#c9cccc',{roughness:.5})),.52,0,0);const pt=k.text('PUSH',{h:.06,color:'#333'});pt.rotation.z=-Math.PI/2;k.put(xo,pt,.52,0,.096);k.part('pwrout',B(xo,906,1312),{});
 B(torx(.075),952,1262);B(torx(.075),858,1359);B(k.text(g2?'LANC':'LANC',{h:.055}),840,1391,.146);k.part('lanc',B(k.jack(.12),858,1415),{});
 /* rear connector housing on this side */
 rp([E(1010),[290,1010],[335,1040],[367,1082],[312,1465],[240,1520],E(1525)],.12);
 rp([E(1052),[290,1052],[325,1088],[282,1420],[240,1470],E(1470)],.36,rough,0);
 rp([[197,1062],[285,1062],[304,1085],[272,1290],[235,1312],[165,1300]],.14,pan,.36);
 P(torx(.085),275,1094,.5);P(torx(.085),247,1279,.5);
 [['SDI OUT',218,1100],['SDI IN',202,1183],['REF IN\nTC IN',193,1264]].forEach(([t,x,y])=>P(k.text(t,{h:.06}),x,y,.506));P(k.text('12V',{h:.06}),243,1392,.366);

 /* headset or headphone sign beside the jack */
 const icon=(q,x,y,m)=>{const g=new T.Group,s=new T.Shape;s.absarc(0,0,.075,0,Math.PI);s.absarc(0,0,.055,Math.PI,0,true);g.add(k.mesh(new T.ExtrudeGeometry(s,{depth:.004,bevelEnabled:false}),'#e9eceb'));for(const v of [-1,1])k.put(g,k.box(.03,.06,.005,'#e9eceb'),v*.065,-.03,0);if(m)k.put(g,k.box(.05,.012,.005,'#e9eceb'),.04,-.075,0);q(g,x,y,.066)};
 /* ---------- rear: tilted like the real camera ---------- */
 const b=k.group(null,rearX(0),0,0);b.rotation.set(0,Math.PI/2,0);const bt=k.group(b,0,0,0);bt.rotation.x=-.129;
 const q=(o_,x,y,z=0)=>k.put(bt,o_,...Q(x,y),z),qp=(p,h,m,z=0,bv=.03)=>k.put(bt,k.plate(p.map(v=>Q(...v)).reverse(),h,m||rough,bv),0,0,z);
 bt.add(k.put(bt,k.rbox(3.36,5.2,.3,.12,rough),0,.08,-.22));
 /* connector column */
 qp([[850,1465],[912,1485],[985,1545],[1005,1985],[1003,2032],[866,2095],[850,2090]],.3,rough,-.24);
 qp([[862,1570],[966,1570],[998,1985],[862,1985]],.02,pan,.06,.006);qp([[968,1572],[1003,1570],[1019,1800],[996,1826],[984,1826]],.34,rough,.04);
 if(g2||k12){if(g2)q(k.text('HEADSET',{h:.045}),946,1557,.066);else icon(q,941,1538,1);k.part('headset',q(k.jack(.13),907,1535,.06),{})}
 else{k.part('lancrear',q(k.jack(.1),907,1535,.06),{});k.part('headset',q(k.jack(.13),907,2006,.06),{});icon(q,941,2008,0)}
 for(const [i,y] of [['sdiout',1611],['sdiin',1694],['refin',1777]]){const n=k.bnc();n.rotation.y=.24;k.part(i,q(n,908,y+4,.07),{})}
 const xi=new T.Group;xi.add(k.ring(.41,.34,.06,'#1f2224'));xi.add(k.cyl(.34,.01,'#000000'));for(const [x,y] of [[-.13,.1],[.16,.1],[-.13,-.1],[.1,-.12]])k.put(xi,k.cyl(.035,.09,brass),x,y,.01);k.put(xi,k.box(.12,.04,.05,'#3a3e41'),0,.33,.01);k.part('pwrin',q(xi,935,1903,.075),{});q(torx(.07),889,1850,.07);q(torx(.07),985,1952,.07);
 for(const [x,y] of [[951,1590],[876,1661],[964,1828],[877,1961]])q(torx(.05),x,y,.07);
 if(g2||k12){k.part('usbrear',q(k.usbc(),922,2006,.06),{});q(torx(.05),887,2006,.06);q(torx(.05),958,2006,.06);q(k.text('SS 10',{h:.05}),924,2030,.066)}
 
 /* bare back of the camera: screws, mounting holes and the cover over the power socket */
 if(!g2){const w=k.group(bt,0,.08,.08),W=(o_,x,y,z=0)=>k.put(w,o_,x,y,z);for(const x of [-1.25,1.25])for(const y of [-1.65,1.65]){W(k.ring(.15,.12,.02,MET),x,y);W(torx(.1),x,y,-.01)}
  for(const [x,y] of [[-.79,1.83],[.79,1.83],[1.18,1.96],[-1.18,.94],[-.79,-.51],[.79,-.51],[-1.18,-1.11],[1.18,-1.94]]){W(k.ring(.06,.04,.012,'#3b3f42'),x,y);W(k.cyl(.04,.014,'#000000'),x,y)}
  const c=new T.Group;if(k12){c.add(k.frame(2.6,1.1,.02,.03,.06,'#24272a'));c.add(k.rbox(2.36,.94,.012,.05,'#050606'));for(const x of [-1.2,1.2])for(const y of [-.45,.45])k.put(c,k.cyl(.035,.03,'#000000'),x,y);
   const m=k.group(c,1.0,0,.01);m.add(k.box(.5,.66,.02,'#1d5c3a'));m.add(k.rbox(.42,.58,.05,.03,'#e9eceb'));for(let i=0;i<2;i++)for(let j=0;j<6;j++){k.put(m,k.box(.07,.055,.01,'#6d7376'),-.07+i*.14,-.215+j*.086,.05)}}
  else{c.add(k.rbox(2.58,1.08,.03,.05,'#1d2022'));k.put(c,k.frame(2.6,1.1,.032,.01,.05,'#050606'),0,0,0);k.put(c,k.rbox(.12,.52,.02,.04,'#1d2022'),-1.33,0,0);for(const x of [-1.18,1.18])for(const y of [-.45,.45]){k.put(c,k.ring(.075,.05,.012,MET),x,y,.03);k.put(c,k.cyl(.05,.034,MET),x,y);k.put(c,k.cyl(.028,.04,'#1b1d1f'),x,y)}}
  k.part('battmount',W(c,.07,.15,0),{zoom:12})}
 /* battery plate */
 const bp=k.group(null,0,0,0);bt.add(bp);const Bq=(o_,x,y,z=0)=>k.put(bp,o_,...Q(x,y),z),Bp=(p,h,m,z,bv=.03)=>k.put(bp,k.plate(p.map(v=>Q(...v)).reverse(),h,m||pan,bv),0,0,z);
 out.battery=g2?bp:k.group(bt,0,0,0);if(!g2)k.extra('vlock',bp);const vb=new T.Group;bp.add(vb);
 vb.add(k.put(vb,k.rbox(3.26,5.62,.36,.16,rough,.06),0,.03,.08));const V=(o_,x,y,z)=>k.put(vb,o_,...Q(x,y),z);
 for(const [x,y0,y1] of [[486,1470,2068],[497,1543,1995],[786,1543,1995],[799,1470,2068]])V(k.box(.03,(y1-y0)/127,.02,'#07080a'),x,(y0+y1)/2,.437);
 for(const [x,y] of [[528,1516],[755,1516],[528,1836],[755,1836]]){V(k.ring(.19,.13,.05,'#101213'),x,y,.43);V(torx(.09),x,y,.43)}
 V(k.frame(1.31,.57,.008,.01,.01,'#3a3e41'),642,1550,.44);V(k.frame(1.17,.57,.008,.01,.01,'#3a3e41'),687,1938,.44);
 k.put(vb,k.plate([[545,1623],[739,1623],[747,1632],[747,1800],[738,1806],[708,1808],[704,1843],[580,1843],[577,1808],[546,1806],[537,1800],[537,1632]].map(v=>Q(...v)).reverse(),.13,DK,.02),0,0,.43);
 k.put(vb,k.plate([[575,1626],[710,1626],[664,1810],[622,1810]].map(v=>Q(...v)).reverse(),.09,'#1f2224',.03),0,0,.55);V(torx(.09),642,1647,.64);V(torx(.08),560,1781,.55);V(torx(.08),724,1781,.55);V(k.cyl(.17,.02,steel),670,1712,.63);
 V(k.rbox(1.94,.5,.2,.05,rough),642,2062,.42);V(k.rbox(1.56,.4,.08,.03,'#07080a'),642,2062,.6);V(k.rbox(1.96,.2,.34,.04,rough),642,2113,.42);for(let i=0;i<5;i++)V(k.box(.05,.2,.12,brass),594+i*24,2058,.66);
 for(const [x,y] of [[553,2006],[730,2006],[518,2075],[765,2075]])V(torx(.08),x,y,.44);
 V(k.rbox(.16,.52,.3,.05,rough),450,1858,.3);V(k.rbox(.16,.52,.3,.05,rough),834,1932,.3);V(k.rbox(.18,.4,.2,.05,DK),763,1447,.32);
 V(k.box(.22,.2,.12,DK),424,1718,.2);V(k.rbox(.12,.62,.18,.03,DK),400,1720,.18);
 k.part('battery',vb,{zoom:13});
 const dt=k.group(bp,-1.64,-1.19,.27);dt.rotation.y=-Math.PI/2;k.part('dtap',k.put(dt,(()=>{const g=new T.Group;g.add(k.rbox(.3,.62,.05,.05,DK));for(const y of [-.17,.17]){k.put(g,k.ring(.09,.055,.03,'#4a4f52'),0,y,.05);k.put(g,k.cyl(.055,.052,'#000000'),0,y,0)}k.put(g,k.text('–\n+',{h:.06}),0,0,.056);return g})()),{az:.45,zoom:8});
 /* what sits behind the plate: the Molex power socket */
 const mx=new T.Group;mx.add(k.rbox(1.0,.5,.06,.05,DK));for(let i=0;i<4;i++)for(let j=0;j<2;j++)k.put(mx,k.frame(.17,.17,.03,.03,.03,'#3a3e41'),-.33+i*.22,-.1+j*.2,.06);if(g2)k.put(bt,mx,0,-1.2,.08);

 /* ---------- top ---------- */
 const t=k.face(null,'top',0,2.5,0),tp=(p,h,m,z=0,bv=.03)=>k.put(t,k.plate(p,h,m||rough,bv),0,0,z);
 for(let i=0;i<5;i++)for(const v of [-1,1]){const x=1.43-i*.63,p=[[x-.3,v*.8],[x+.14,v*.8],[x+.3,v*1.44],[x-.14,v*1.44]];tp(v>0?p:p.slice().reverse(),.012,k.mat('#040505',{roughness:1,metalness:0}),0,.004)}
 const rl=[[-2.35,-.5],[-2.1,-.78],[1.62,-.78],[1.82,-.62],[1.82,.62],[1.62,.78],[-2.1,.78],[-2.35,.5]];tp(rl,.17,rough,-.02,.03);tp([[-1.95,-.47],[1.72,-.47],[1.72,.47],[-1.95,.47]],.02,pan,.15,.006);
 for(const x of [.75,-.33,-1.4])for(const v of [-1,1]){const y=v*.5;const p=[[x-.36,y-.18],[x+.3,y-.18],[x+.36,y+.18],[x-.3,y+.18]];tp(p,.03,'#101112',.145,.01)}
 for(const x of [-1.89,-.82,.25,1.34]){const g=threaded();k.part('topmount',k.put(t,g,x,0,.165),{el:-.25,zoom:12})}
 /* raised XLR housing at the back */
 const hs=[[2.3,1.5],[2.62,1.42],[2.66,1.0],[2.66,-1.0],[2.62,-1.42],[2.3,-1.5]],hb=[[2.3,1.62],[2.7,1.5],[2.82,1.1],[2.82,-1.1],[2.7,-1.5],[2.3,-1.62]];
 const hf=a=>a.map(([y,z])=>[y,z]);sc.add(k.loft([{x:1.84,pts:[[2.3,1.5],[2.5,1.45],[2.52,1.1],[2.52,-1.1],[2.5,-1.45],[2.3,-1.5]]},{x:2.0,pts:hf(hb)},{x:3.32,pts:hf(hb)}],rough));
 for(const v of [1,-1]){const g=k.group(null,1.86,2.56,v*1.02);g.rotation.order='YXZ';g.rotation.set(-.62,-Math.PI/2,0);const x=new T.Group;x.add(k.rbox(.84,.62,.05,.1,DK));const c=k.xlr(3,{r:.33,m:'#232628'});k.put(x,c,0,0,.05);k.part('xlrin',g.add(x)&&x,{az:0,el:-.1,zoom:9});const l=k.text('AUDIO IN '+(v>0?1:2),{h:.08});l.rotation.z=-Math.PI/2;k.put(t,l,2.95,-v*1.05,.33)}
 k.put(t,k.frame(.5,1.1,.03,.05,.12,DK),2.85,0,.31);
 for(const v of [1,-1]){const p=[[2.75,v*1.6],[3.3,v*1.6],[3.3,v*2.0],[2.55,v*1.95]]}

 /* ---------- underside ---------- */
 const u=k.face(null,'bottom',0,-2.42,0),up=(p,h,m,z=0,bv=.03)=>k.put(u,k.plate(p,h,m||rough,bv),0,0,z);
 for(const [x0,x1] of [[-2.75,-1.3],[2.05,3.75]]){const c=.45;up([[x0,-1.05],[x0+c,-1.6],[x1-c,-1.6],[x1,-1.05],[x1,1.05],[x1-c,1.6],[x0+c,1.6],[x0,1.05]],.62,rough,-.36,.06);for(const y of [-.95,.95]){const g=threaded();k.put(u,g,(x0+x1)/2,y,.25)}}
 for(const [x,y] of [[-.45,0],[1.0,0]]){k.put(u,k.cyl(.95,.01,'#050606'),x,y,.0);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,bl=k.box(.62,.2,.012,'#17191b');bl.position.set(x+Math.cos(a)*.52,y+Math.sin(a)*.52,.014);bl.rotation.z=a+.5;u.add(bl)}k.put(u,k.cyl(.24,.03,'#1f2224'),x,y,0)}
 for(let i=0;i<6;i++)for(const v of [-1,1]){const x=-1.15+i*.6,p=[[x-.09,v*.4],[x+.1,v*.4],[x+.3,v*1.5],[x+.11,v*1.5]];up(v>0?p:p.slice().reverse(),.08,rough,0,.01)}
 up([[-2.55,-.42],[3.55,-.42],[3.55,.42],[-2.55,.42]],.28,rough,0,.04);up([[-2.4,-.3],[3.4,-.3],[3.4,.3],[-2.4,.3]],.02,pan,.27,.006);
 k.put(u,k.rbox(.52,.58,.01,.04,'#101112'),2.22,0,.285);k.put(u,k.rbox(.34,.54,.01,.04,'#101112'),3.24,0,.285);
 for(const x of [-1.76,-.65,.49,1.63,2.78]){const g=threaded();k.part('undermount',k.put(u,g,x,0,.29),{el:.25,zoom:12})}

 out.t=t;out.u=u;out.r=r;out.bt=bt;out.b=b;out.torx=torx;out.threaded=threaded;out.rough=rough;out.pan=pan;out.steel=steel;out.brass=brass;return out},

/* top handle (supplied) */
handle(k,A){const T=k.T,g=k.group(null,0,0,0),m=A.rough,W=[[580,603],[1020,603],[1045,628],[1049,750],[950,883],[920,932],[425,932],[392,830],[550,615]],I=[[608,643],[1000,643],[1004,745],[935,845],[660,845],[632,876],[492,876],[472,815],[590,662]];
 const pt=a=>a.map(p=>{const q=R(...p);return [-q[0],q[1]]});
 for(const v of [1,-1]){const s=k.shape(pt(W));s.holes.push(new T.Path(pt(I).map(p=>new T.Vector2(...p))));const o=k.ext(s,.3,m,.05);const h=k.group(g,0,0,v*.55-.15);h.add(o)}
 const bar=(x0,y0,x1,y1,w,mm,b)=>{const a=R(x0,y0),c=R(x1,y1),o=k.rbox(Math.abs(a[0]-c[0]),Math.abs(a[1]-c[1]),w,.05,mm||m,b);return k.put(g,o,-(a[0]+c[0])/2,(a[1]+c[1])/2,-w/2)};
 bar(585,606,1018,640,.9);bar(600,640,1000,684,.42,A.pan);bar(590,684,835,706,.42,A.pan);bar(430,884,925,930,.92);bar(425,930,945,955,1.3);
 const w=k.plate([[685,882],[945,882],[918,932],[645,932]].map(p=>R(...p)).map(([x,y])=>[-x,y]),.16,m,.04);k.put(g,w,0,0,-.74);const w2=k.plate([[262,570],[690,570],[600,467],[300,467]].map(p=>S(...p)),.12,m,.03);k.put(g,w2,.02,0,.6);
 const tf=k.face(g,'top',0,R(0,603)[1],0);for(const x of [610,700,800,900,990])k.put(tf,A.threaded(),-R(x,0)[0],0,-.02);
 k.extra('handle',g);return g},

/* URSA Mini shoulder kit */
shoulder(k,A){const T=k.T,g=k.group(null,0,0,0),m=A.rough,pt=a=>a.map(p=>{const q=R(...p);return [-q[0],q[1]]});
 const side=pt([[205,1636],[560,1636],[650,1668],[830,1668],[850,1625],[1100,1622],[1165,1722],[1165,1770],[1140,1790],[815,1790],[780,1765],[620,1765],[520,1725],[340,1722],[200,1784],[75,1784],[3,1784],[3,1755],[110,1688]]);
 k.put(g,k.plate(side,2.7,m,.06),0,0,-1.35);
 for(const v of [1,-1]){const f=k.group(g,0,0,0);const pad=k.plate(pt([[80,1756],[210,1690],[340,1652],[560,1652],[735,1745],[720,1765],[640,1765],[515,1712],[350,1708],[200,1778],[95,1778]]),.2,'#121314',.05);k.put(f,pad,0,0,v>0?1.3:-1.5);
  const c=k.face(f,v>0?'left':'right',-R(925,0)[0],R(0,1716)[1],v*1.35);c.add(k.rbox(1.35,1.18,.5,.12,m));const ro=k.group(c,0,0,.5);ro.add(k.cyl(.63,.1,'#1f2224'));for(let i=0;i<72;i++){const a=i/72*Math.PI*2,q=k.box(.24,.018,.03,'#3a3e41');q.position.set(Math.cos(a)*.49,Math.sin(a)*.49,.11);q.rotation.z=a;ro.add(q)}k.put(ro,k.cyl(.36,.11,'#1f2224'));for(let i=0;i<3;i++){const a=Math.PI/2+i*Math.PI*2/3;k.put(ro,A.torx(.075),Math.cos(a)*.49,Math.sin(a)*.49,.1)}k.put(ro,k.ring(.12,.08,.03,'#8f9698'),0,0,.11)}
 /* 15 mm rods holders at the front, with the clamp lever */
 const f=k.face(g,'front',-R(1165,0)[0],0,0);for(const v of [1,-1]){k.put(f,k.ring(.36,.29,.1,m),v*1.15,R(0,1716)[1]+.34,-.02);k.put(f,k.cyl(.29,.02,'#000000'),v*1.15,R(0,1716)[1]+.34,.0)}
 const lv=k.face(g,'right',-R(1105,0)[0],R(0,1741)[1],-1.35);lv.add(k.cyl(.17,.3,'#8f9698'));const arm=k.rbox(.62,.17,.1,.08,'#1f2224');arm.rotation.z=-.25;k.put(lv,arm,.3,-.07,.24);
 k.extra('shoulder',g);return g}
};
}