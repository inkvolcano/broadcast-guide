/* 3D models of the Grass Valley Kahuna: Maverik panel modules, the 9600 and 6400 mainframes, their optional fins, Mav Remote and Aux Panel. 1 unit = 30 mm.
   Sources, pages of the installation manual 13-06514-040: module photos 8 to 11, example panel 16, undersides 29 to 33, sizes 75 to 88, mainframe fronts 14, 37 and 38, backs 39 and 43, fins 48 to 61, sizes 89 to 92. */
function KahunaModel(k,id){
const T=k.T,S=k.scene,put=k.put,M=k.mat,U=1/30,BK='#0b0c0d',GR=M('#7f8385',{metalness:.3,roughness:.55}),G2=M('#5e6264',{metalness:.3,roughness:.55}),NAVY=M('#141c2b',{roughness:.55}),RB=M('#17191b',{roughness:.7}),CH=M('#a3a9ab',{metalness:.7,roughness:.35}),GO=M('#a87a25',{metalness:.7,roughness:.35}),PCB='#1b5730';
const rj=(led,flip)=>{const g=new T.Group;g.add(k.rbox(.56,.5,.06,.02,'#a9aeb0'));put(g,k.box(.42,.2,.02,BK),0,-.06,.06);put(g,k.box(.2,.12,.02,BK),0,.1,.06);for(let i=0;i<8;i++)put(g,k.box(.014,.07,.02,'#caa84a'),(i-3.5)*.045,-.12,.065);if(led)for(const s of [-1,1])put(g,k.box(.07,.05,.02,s<0?'#c9b53a':'#3fa04c'),s*.22,.2,.055);if(flip)g.rotation.z=flip;return g};
const usb=()=>{const g=new T.Group;g.add(k.rbox(.48,.2,.05,.02,CH));put(g,k.box(.4,.13,.02,BK),0,0,.045);put(g,k.box(.34,.05,.03,'#2a2d2f'),0,.025,.05);return g};
const usb2=()=>{const g=new T.Group;g.add(k.rbox(.52,.6,.05,.02,CH));for(const s of [-1,1]){put(g,k.box(.42,.18,.02,BK),0,s*.15,.045);put(g,k.box(.36,.05,.03,'#2a2d2f'),0,s*.15,.05)}return g};
const mon=()=>{const g=new T.Group;g.add(k.rbox(.42,.17,.05,.03,CH));put(g,k.box(.34,.1,.02,BK),0,0,.045);return g};
const psu=()=>{const g=new T.Group;g.add(k.ring(.25,.2,.08,'#1a1c1e'));g.add(k.cyl(.2,.03,BK));for(const a of [-1,1])for(const b of [-1,1])put(g,k.cyl(.03,.03,CH),a*.075,b*.075,.03);return g};
const scr=(p,x,y,z=0,r=.09)=>{const s=k.screw(r);put(p,s,x,y,z);return s};
const foot=(p,x,y,z)=>{const f=k.cyl(.33,.24,RB,{top:.28});return put(p,f,x,y,z)};
const bnc=(m,s=.95)=>{const o=k.bnc();o.scale.set(s,s,s);o.traverse(q=>{if(q.isMesh&&q!==o.children[0]&&q.material.color.r>.08&&!q.userData.ink)q.material=m});return o};
const LBL=(p,s,x,y,h=.1,z=.01)=>{const t=k.text(s,{h,color:'#f2f3f3'}),q=t.geometry.parameters,g=new T.Group;g.add(k.box(q.width+.06,q.height*.95,.008,BK));put(g,t,0,0,.007);return put(p,g,x,y,z)};

const tx=(t,o)=>{const m=k.text(t,{...o,h:o.h/String(t).split('\n').length}),w=m.geometry.parameters.width;if(o.fit&&w>o.fit)m.scale.setScalar(o.fit/w);return m};
const DK=new T.MeshBasicMaterial({color:'#0a0c0f'});
/* ===== Maverik modules ===== */
const WI={gui:220,trans:160,delob:200,delfs:200,ob:160,fs:160,dsk:100,joy:100,keypad:100,ufb:100,keyer:160,auto:160,aux:160,fader:160};
/* colors as on the maker's photos */
const Y='#7f8f12',WT='#9aa3aa',GRN='#1f8f3a',TE='#2a9c86',BL='#12429c',OR='#b5651a',CY='#1c78a8',VI='#4a4fa8',PU='#6a3fb0';
const XC={delob:[OR,OR,OR,CY,CY,'#2f52b0',VI,'#9a9a14'],delfs:[GRN,GRN,GRN,GRN,GRN,GRN,GRN,GRN].map(()=>'#17915a'),ob:[GRN,GRN,GRN,GRN,GRN,TE,TE,BL],fs:[GRN,GRN,GRN,GRN,GRN,TE,TE,BL]};
const XD={delob:['1','2','3','STR\n1','CLIP\nTRNS','ME1\nOpt','ME2\nOpt','\u2191'],delfs:[17,18,19,20,21,22,23,24].map(n=>'CAM\n'+n),ob:['CAM\n1','CAM\n2','CAM\n3','CAM\n4','CAM\n5','VTR\n1','SERV\n1','CSO'],fs:['CAM\n1','CAM\n2','CAM\n3','CAM\n4','CAM\n5','VTR\n1','SERV\n1','CSO'],trans:['CAM\n2','CAM\n3','CSO','CAM\n4','VTR\n1'],dsk:['SD\nTEST','SD\nTEST','SD\nTEST','SD\nTEST'],auto:['ME2\nDMEM','DVE1\nMEM','STOR\n1','GMEM','USER\n5','USER\n6','USER\n7','USER\n8'],aux:['AUX\n1','AUX\n2','AUX\n3','AUX\n4','AUX\n5','AUX\n6','AUX\n7','AUX\n8','CAM\n1','CAM\n1','EVS\n1','CAM\n4','CAM\n1','CAM\n1','CAM\n1','CAM\n1','CAM\n1','CAM\n2','CAM\n3','CAM\n4','CAM\n5','CAM\n6','EVS\n1','\u2191']};
const XO={delob:['','','','','Key 1','Key 2','ME 3\nA/B'],delfs:['Aux 1','Aux 2','ME 2\nA/B'],trans:['','','Time (P)\nA/B\n01:00'],joy:['','Off'],ufb:['1','2','3','4','5','6','7','8','9','/','0','ME 3\nDMEM'],auto:['TITLES','2 BOX','3 BOX','4 BOX','SPORT','','OB','GO TO\nBREAK','','','GFX','CREDITS']};
/* which explanation belongs to a button */
const ID=(m,x,y,t)=>({trans:()=>t=='o'?'t-oled':t=='d'?'t-disp':y<20?'t-on':y<65?'t-next':y<85?'t-type':'t-go',
 delob:()=>t=='d'?'x-disp':x>150?(t=='b'?'x-hold':'x-del'):t=='o'?'x-oled':'x-bus',delfs:()=>t=='d'?'x-disp':x>150?(t=='b'?'x-hold':'x-del'):'x-bus',
 ob:()=>t=='d'?'x-disp':t=='o'?'x-oled':'x-bus',fs:()=>t=='d'?'x-disp':'x-bus',
 dsk:()=>t=='d'?'d-disp':y<50?'d-key':y<90?'d-cut':'d-auto',
 joy:()=>t=='o'||(t=='s'&&y<30)||(t=='s'&&x>75&&y>80)?'j-oled':t=='s'?'j-small':y<70?'j-mem':y<110?'j-ftb':'j-play',
 keypad:()=>t=='o'?'k-oled':y<20?'k-mode':x<20?'k-type':y<40?(x>80?'k-save':'k-en'):'k-num',
 ufb:()=>t=='o'?'u-oled':'u-mode',
 keyer:()=>t=='s'?(y<30?'y-layer':'y-page'):t=='d'?(x>120?'y-par':'y-disp'):y>118?'y-key':'y-func',
 auto:()=>t=='o'?'a-oled':t=='d'?'a-disp':'a-key',aux:()=>t=='d'?'b-disp':y<50?'b-key':'b-src',fader:()=>'f-key'})[m]();
const OLED=M('#0c0a09',{roughness:.6}),bodyM=M('#7c8484',{metalness:.35,roughness:.5});
const RJD=()=>{/* the pair of Comms ports on the underside, opening along +y */const g=new T.Group;g.add(k.box(32.4*U,21.5*U,14*U,'#8f9593'));for(const s of [-1,1]){put(g,k.box(15.4*U,20.6*U,.02,'#a9adab'),s*8*U,-.2*U,7*U);put(g,k.box(6.5*U,4.6*U,.02,'#3d4143'),s*8*U,8*U,7*U+.012);const r=rj();r.rotation.x=-Math.PI/2;r.scale.set(.86,.86,.86);put(g,r,s*8*U,10.8*U,0)}return g};
/* mod: one module. p = parent, cx and cz = middle in units, top surface at y = 0 */
const mod=(m,p,cx,cz)=>{const W=WI[m]*U,H=140*U,G=k.group(p,cx,0,cz),f=k.face(G,'top',0,0,0),P=(o,x,y,z=0)=>put(f,o,x*U-W/2,H/2-y*U,z),bk=m=='gui';
 k.part('m-'+m,put(f,k.rbox(W-.02,H-.02,.187,.03,bk?M('#090a0c',{roughness:.25}):NAVY,.02),0,0,-.187),{zoom:12});
 /* black foam strip on the right side */
 put(f,k.box(.03,H-.1,.12,'#050505'),W/2-.005,0,-.1);
 const u=k.face(G,'bottom',0,0,0);/* x = to the right, y = to the front */
 if(!bk){put(G,k.box(W-1.2*U,40.4*U,128.2*U,bodyM),0,-(5.6+20.2)*U,0);const b=k.face(G,'bottom',0,-46*U,0);
  for(const s of [-1,1])for(const t of [-1,1]){const q=new T.Group;q.add(k.cyl(3.4*U,12.9*U,CH));put(q,k.cyl(4.6*U,2.4*U,CH),0,0,10.5*U);k.part('u-peg',put(b,q,s*(W/2-20*U),t*58*U,0),{zoom:6})}
  const up=['trans','joy','keypad','keyer'].includes(m),px={trans:43,delob:20,delfs:20,ob:0,fs:0,dsk:0,joy:16.5,keypad:4.7,ufb:-7.2,keyer:5.6,auto:0,aux:0,fader:0}[m],py=(up?{trans:14,joy:-11,keypad:13.3,keyer:19.7}[m]:{delob:-23,delfs:-23,ob:-23,fs:-23,dsk:-12,ufb:-15,auto:-17,aux:-27,fader:13.5}[m]);
  const r=RJD();if(up)r.rotation.z=Math.PI;k.part(m=='fader'?'u-in':'u-in',put(b,r,px*U,py*U,0),{zoom:7});
  for(const s of [-1,1])put(b,k.rbox(10*U,17*U,.12,.12,M('#6d7474',{metalness:.4})),(px+s*21.5)*U,(py+(up?-6:6))*U,0),scr(b,(px+s*21.5)*U,(py+(up?7:-7))*U,0,.09);
  /* label */const l=new T.Group,yy=py+(up?-17:17);l.add(k.box(58*U,11*U,.02,'#d5d8d8'));put(l,tx('DC INPUT\n+12V 0.83A',{h:.24,color:'#111',fit:17*U}),-20*U,0,.022);put(l,tx('DC OUTPUT\n+12V 0.42A',{h:.24,color:'#111',fit:17*U}),20*U,0,.022);if(m!='fader')put(l,tx((up?'\u2191':'\u2193')+'   '+(up?'\u2193':'\u2191'),{h:.26,color:'#111'}),0,0,.02);k.part('u-label',put(b,l,px*U,yy*U,0),{zoom:6});
  for(const [a,c] of (m=='trans'?[[-54,42],[0,42],[54,42],[10,-38]]:WI[m]>=160?[[-W*15+42,50],[W*15-42,50],[-W*15+24,-41],[W*15-24,-41]]:[[-26,14],[-24,-42],[24,-42]]))if(Math.hypot(a-px,c-py)>30)put(b,k.ring(8.6*U,5.5*U,.03,M('#69706f',{metalness:.4})),a*U,c*U,0),scr(b,a*U,c*U,0,.1)}
 /* buttons */
 const ks=m=='gui'?[]:MAV_KEYS[{delob:'del',delfs:'del',ob:'xpt',fs:'xpt'}[m]||m],no={d:0,o:0,b:0};
 const list=ks.filter(q=>!(m=='delfs'&&q[4]=='o'&&q[0]<150)).slice().sort((a,b)=>Math.abs(a[1]-b[1])<4?a[0]-b[0]:a[1]-b[1]);
 if(m=='ob'||m=='delob'){}/* the OB versions have four display buttons on top */
 if(m=='ob')for(const x of [23.6,62.4,101,139.6])list.unshift([x,18.6,24.6,22.1,'o','']);
 if(m=='delob'||m=='delfs'){list.sort((a,b)=>(a[4]=='o')-(b[4]=='o')||(a[0]>150)-(b[0]>150)||(Math.abs(a[1]-b[1])<4?a[0]-b[0]:a[1]-b[1]))}
 for(const [x,y,w,h,t,s] of list){const g=new T.Group,i=ID(m,x,y,t);
  if(t=='o'){g.add(k.rbox(w*U,h*U,.16,.05,OLED,.02));put(g,k.box(17.5*U,13.5*U,.012,DK),0,0,.166);const c=(XO[m]||[])[no.o++];if(c){put(g,tx(c,{h:c.length<3?.3:c.includes('\n')?.32:.17,color:m=='ufb'?'#e8efc0':'#e6ecef',fit:15.5*U}),0,0,.18);if(m=='ufb'&&c.length<3){const e=k.frame(14*U,10*U,.012,.02,.05,M('#97a51c'));put(g,e,0,0,.17)}}}
  else if(t=='d'){g.add(k.rbox(w*U,h*U,.05,.02,'#101214',.006));put(g,k.box((w-1.6)*U,(h-1.6)*U,.012,DK),0,0,.052);const c=(XD[m]||[])[no.d++];if(c)put(g,tx(c,{h:c.includes('\n')?.34:.2,color:'#31c4e6',fit:(w-3.5)*U}),0,0,.066)}
  else{const j=no.b++,small=t=='s',col=small?'#a5abb0':XC[m]&&x<150?XC[m][Math.round((x-14)/(m[0]=='d'?18.8:19.4))]:m=='trans'?(['MENU','DVE','RUN\nTIMELINE'].includes(s)?WT:Y):m=='dsk'?Y:m=='joy'?(y>115?WT:Y):m=='keypad'?(x<20||(y>30&&y<40)?Y:WT):m=='ufb'?Y:m=='aux'?(y<50?WT:x<115?PU:x<135?OR:'#1473c4'):WT;
   g.add(k.rbox((w+1)*U,(h+1)*U,.03,.02,BK,0));put(g,k.rbox((w-1)*U,(h-1)*U,small?.1:.15,.04,M(col,{roughness:.4}),.015),0,0,.02);
   if(s){const n=s.split('\n'),z=(small?.1:.15)+.05,o={color:'#101214',fit:(w-3.4)*U};if(/^\d/.test(s)){put(g,tx(n[0],{...o,h:.22}),0,n[1]?.05:0,z);if(n[1])put(g,tx(n[1],{...o,h:.09}),0,-.13,z)}else put(g,tx(s,{...o,h:.1*n.length*(m=='joy'&&y>115?1.25:1)}),0,0,z)}}
  k.part(i,P(g,x,y),{zoom:7,...(t!='d'&&{press:.05})})}
 if(m=='trans'){/* T-bar: strip 49.5 mm wide, bar 14.9 mm, top 46.8 mm above the surface */
  P(k.rbox(49.5*U,138*U,.03,.02,M('#08090a',{roughness:.25}),.005),133,70,.0);P(k.box(2.6*U,72*U,.01,'#000'),126.7,70,.032);
  P(k.box(4*U,58*U,.01,'#1a1f5c'),115.5,66,.032);for(const [y,r] of [[34,0],[101,Math.PI]]){const s=k.shape([[-.1,-.07],[.1,-.07],[0,.09]]),e=k.ext(s,.008,M('#9fa6cf'),0);e.rotation.z=r;P(e,115.5,y,.032)}
  for(const [s,x,y] of [['Key   1  3\n         2  4',141,38],['Util   1  3\n         2  4',142,91],['Bgnd  A  B   C  D',136,133]])P(tx(s,{h:s.includes('\n')?.3:.14,color:'#dfe4e6'}),x,y,.034);
  const g=new T.Group;put(g,k.box(2.4*U,14*U,34*U,M('#343b45',{metalness:.4,roughness:.5})),0,0,17*U);const t=k.cyl(7.45*U,48*U,M('#a9adad',{metalness:.65,roughness:.3}));t.rotation.y=Math.PI/2;put(g,t,-19*U,0,39.3*U);k.part('t-bar',P(g,126.7,48,.03),{zoom:9,az:-.5,el:.6})}
 if(m=='joy'){const g=new T.Group;[[22.2,0,5],[17,5,3],[20,8,5],[13,13,3],[16.5,16,5],[9,21,4],[12,25,4],[5,29,5]].forEach(([r,z,h])=>put(g,k.tube(r*U*.86,r*U,.001,h*U*.5,RB),0,0,z*U)&&put(g,k.tube(r*U,r*U*.8,.001,h*U*.5,RB),0,0,(z+h*.5)*U));put(g,k.cyl(5.2*U,.9,RB,{top:9.1*U}),0,0,31.6*U);put(g,k.cyl(4*U,.02,G2),0,0,58.6*U);k.part('j-joy',P(g,72,29),{zoom:8,az:-.5,el:.6})}
 if(m=='dsk')for(const x of [21.7,40.6,59.2,78])P(k.box(1*U,22*U,.008,'#c9cdd0'),x,61.2,.003);
 if(m=='ufb'){['DMEM','DVE','STORE','GMEM'].forEach((s,i)=>P(tx(s,{h:.1,color:'#e6e9ea'}),[15,38.5,61.4,84.6][i],6,.004));P(tx('MACRO',{h:.09,color:'#e6e9ea'}),50,26.5,.004);for(const x of [26.8,50,73])P(k.box(9.5*U,.9*U,.008,'#c9cdd0'),x,31,.003)}
 if(m=='keyer'){['Layer','Key 1','Key 2','Key 3','Key 4'].forEach((s,i)=>P(tx(s,{h:.11,color:'#e6e9ea'}),[26,43,62,81,99.7][i],6,.004));for(const y of [46.2,83.7,121.2])k.part('y-knob',P(k.knob(7*U,17.9*U,{m:RB}),147,y),{zoom:6,turn:1})}
 if(m=='fader')for(let i=0;i<8;i++){const x=14+i*18.85;P(k.box(2.6*U,70*U,.01,'#000'),x,84,.002);['10','5','0','5','10','20','30','40','60','\u221e'].forEach((s,j)=>{const y=[50,56.5,66,75,80,89,97,103,107,112][j];P(k.box(3*U,.5*U,.006,'#cfd3d5'),x-4.5,y,.003);P(tx(s,{h:.075,color:'#cfd3d5'}),x-8.6,y,.004)});
  const y=[66,76,56,54,72,72,89,88][i],g=new T.Group;for(const s of [-1,1])put(g,k.rbox(11*U,11.6*U,9*U,.04,M('#8f8a80',{metalness:.6,roughness:.35}),.03),0,s*6*U,.04);put(g,k.box(10*U,.6*U,.02,BK),0,0,11.7*U);k.part('f-fad',P(g,x,y),{zoom:8})}
 if(bk){/* screen: the picture on page 8 */
  const s=k.screen(149*U,90*U,1000,(c,w,h)=>{c.fillStyle='#17191c';c.fillRect(0,0,w,h);const F=(t,x,y,z,col,b)=>{c.font=(b?600:400)+' '+z+'px "Barlow Semi Condensed",Barlow,Arial';c.fillStyle=col||'#c9ced2';c.textAlign='left';c.textBaseline='middle';c.fillText(t,x,y)},B=(x,y,a,b,f,e)=>{c.fillStyle=f;c.fillRect(x,y,a,b);if(e){c.strokeStyle=e;c.lineWidth=3;c.strokeRect(x,y,a,b)}};
   F('ME 2',18,46,52,'#d84f9c',1);F('Primary',142,46,48,'#5fc79a',1);F('Key 1',345,50,30,'#3f9f7a');F('Transition Control',700,52,32);F('Next Priority',4,122,24);B(8,144,92,46,'#101214','#8a9095');F('1',72,168,34);F('2',130,206,34);F('3',186,246,34);F('4',240,286,34);
   B(296,112,140,66,'#3a3350');F('Transition',306,130,24);F('Setup',306,158,24);[['Mix\nUser 1',516],['Mix\nUser 2',634],['Mix',752],['Wipe',878]].forEach(([t,x])=>{B(x,112,108,66,'#2b2f33',t=='Wipe'?'#c9a53a':0);t.split('\n').forEach((q,i)=>F(q,x+10,130+i*28,24))});
   ['Key1','Key2','Key3','Key4'].forEach((t,i)=>{F(t,298+i*88,232,24);B(294+i*88,254,76,60,i<2?'#8a2346':'#22303a',i<2?0:'#4aa3c9');F('On',310+i*88,276,24);for(const y of [334,406])B(294+i*88,y,76,62,'#26292c')});F('eKey3 eKey4',830,232,24);for(const x of [836,920]){B(x,254,72,60,'#2b2f33');F('On',x+14,276,24);for(const y of [334,406])B(x,y,72,62,'#26292c')}
   F('Local',224,364,24);F('In',4,410,24);F('Trans',4,440,24);B(74,406,100,62,'#2b2f33');F('Priority',82,436,24);B(192,406,86,62,'#22303a','#4aa3c9');F('Bgnd',202,436,24);F('Time',4,560,26);B(74,532,184,58,'#101214','#8a9095');F('01:00',88,562,32);
   B(400,532,120,64,'#2b2f33');F('Reverse',412,564,24);B(536,532,124,64,'#22303a','#4aa3c9');F('Flip Flop',548,564,24);B(728,502,118,94,'#2b2f33');F('Cut',742,524,24);B(870,502,118,94,'#2b2f33');F('Auto',884,524,24)});
  const a=new T.Group;a.add(s);k.part('g-scr',P(a,109.5,69,.004),{zoom:9});
  const q=new T.Group;q.add(k.box(66*U,12*U,.006,'#4a1540'));put(q,tx('KAHUNA MAVERIK',{h:.2,color:'#eef0f0'}),0,0,.01);P(q,180,7,.001);P(tx('GV',{h:.3,color:'#c9a9c4'}),22,11,.004);P(tx('A BELDEN BRAND',{h:.09,color:'#c9ced2'}),58,12.5,.004);
  const ic=new T.Group,I=M('#b9a640'),hs=k.ext(k.shape([[-.12,-.12],[.12,-.12],[.12,.04],[.17,.04],[0,.2],[-.17,.04],[-.12,.04]]),.006,I,0),st=k.ext(k.shape([...Array(10)].map((_,i)=>{const r=i%2?.07:.17,b=Math.PI/2+i*Math.PI/5;return [Math.cos(b)*r,Math.sin(b)*r]})),.006,I,0),y0=70;put(ic,hs,0,(y0-30)*U,0);for(const y of [61,80]){put(ic,k.box(.16,.22,.006,y<70?I:M('#33362a')),-.02,(y0-y)*U,0);put(ic,k.box(.1,.04,.012,y<70?I:M('#33362a')),.1,(y0-y)*U+.06,0)}put(ic,st,0,(y0-111)*U,0);k.part('g-icon',P(ic,15.8,70,.004),{zoom:7});
  for(const y of [39.3,70.3,101.3]){const g=k.knob(5*U,21.7*U,{m:RB});g.add(k.ring(7.5*U,6.6*U,.006,M('#5b2a66')));k.part('g-knob',P(g,203,y),{zoom:6,turn:1})}
  {const t=k.ext(k.shape([[-.13,-.1],[.13,-.1],[0,.13]]),.004,M('#2a2d30'),0);P(t,203,127,.003)}
  /* housing and connectors underneath, pages 29, 30 and 77 */
  put(G,k.box(219*U,40.4*U,128.4*U,bodyM),0,-(5.6+20.2)*U,0);put(G,k.box(75*U,17.8*U,94*U,bodyM),(-110+38)*U,-(46+8.9)*U,0);put(G,k.box(93.4*U,40.4*U,97*U,bodyM),(-110+72.6+46.7)*U,-(46+20.2)*U,0);
  const b=k.face(G,'bottom',0,-46*U,0),L=k.face(G,'front',(-110+72.6)*U,0,0),R=k.face(G,'rear',(-110+166)*U,0,0),N=k.face(G,'bottom',(-110+119.3)*U,-86.4*U,0);
  for(const s of [-1,1])for(const t of [-1,1])scr(b,s*98*U,t*57*U,0,.16);for(let i=0;i<7;i++)for(const t of [-1,1])scr(b,(-94+i*31)*U,t*59*U,0,.07);
  const at=(i,o,v,y)=>k.part(i,put(L,o,v*U,-y*U,.0),{zoom:7,az:.55,el:.1});at('g-psu',psu(),32.6,75.4);at('g-psu',psu(),8.4,75.4);at('g-mon',mon(),-16.4,69.6);at('g-usb',usb2(),-33.4,76.5);
  {const p=k.rbox(.27,.3,.05,.03,'#cfd2d2');for(const s of [-1,1])put(p,k.cyl(.035,.02,'#8b9092'),s*.06,.05,.05);k.part('g-pol',put(L,p,-4.4*U,-72.2*U,0),{zoom:5,az:.55,el:.1})}
  const at2=(i,o,v,y)=>k.part(i,put(R,o,v*U,-y*U,.0),{zoom:7,az:-.5,el:.1});/* face looks to the right: its x runs to the back */
  at2('g-net',rj(1),-36.2,65);at2('g-net',rj(1,Math.PI),-36.2,78.8);for(let i=0;i<4;i++){at2('g-comms',rj(1),-13.8+i*16.8,65);at2('g-comms',rj(1,Math.PI),-13.8+i*16.8,78.8)}
  const lb=new T.Group;lb.add(k.box(88*U,92*U,.015,'#d9dcdc'));const Q=(s,x,y,h=.12)=>put(lb,tx(s,{h,color:'#111'}),x*U,y*U,.014);Q('PSU 1\n12V DC 8.33A',-30,34,.26);Q('PSU 2\n12V DC 8.33A',-30,9,.26);Q('MON\n5V DC 0.05A',-30,-17,.26);Q('USB\nx2 5V DC 0.5A',-30,-36,.26);Q('LINK/ACT\n2     1\n100/1000',30,35,.4);Q('DC OUT x8\n12V 0.83A',30,-6,.28);k.part('g-label',put(N,lb,0,0,0),{zoom:8})}
 return G};

if(id=='panel'){/* the example on page 16: 834 x 420 mm. Rows from back to front */
 const rows=[[160,200,'keypad','gui','joy'],['fs','fs','delfs','ufb','trans'],['ob','ob','delob','trans','ufb']];
 rows.forEach((r,j)=>{let x=-390;const z=(j-1)*140*U;for(const m of r){const w=WI[m]||m,cx=(x+w/2)*U;if(WI[m])mod(m,S,cx,z);else{const o=k.rbox(w*U-.02,140*U-.02,.187,.03,NAVY,.02);o.rotation.x=-Math.PI/2;k.part('p-blank',put(S,o,cx,-.187,z),{zoom:12});put(S,k.box(w*U-.05,1.35,128*U,bodyM),cx,-.86,z)}x+=w}
  for(const s of [-1,1]){const o=k.rbox(27*U-.02,140*U-.02,.187,.04,NAVY,.02);o.rotation.x=-Math.PI/2;k.part('p-ear',put(S,o,s*403.5*U,-.187,z),{zoom:9});put(S,k.box(13*U,1.9,132*U,GR),s*397*U,-1.14,z)}
  for(const s of [-1,1]){const o=k.box(806*U,24*U,6*U,GR);k.part('p-row',put(S,o,0,-58*U,z+s*66*U),{zoom:16})}});
 return}

if(id=='mods'){[['dsk',-9.5,-2.8],['keyer',-4.6,-2.8],['auto',1.3,-2.8],['aux',-4.6,2.8],['fader',1.3,2.8]].forEach(([m,x,z])=>mod(m,S,x,z));
 [['DSK',-9.5,-2.8],['KEYER',-4.6,-2.8],['AUTO',1.3,-2.8],['AUX',-4.6,2.8],['AUD-FADER',1.3,2.8]].forEach(([s,x,z])=>{const t=tx('MAV-'+s,{h:.22,color:'#e9eceb'});t.rotation.x=-Math.PI/2;put(S,t,x,-1.9,z+2.65)});return}

if(id=='under'){/* turned over: the front edge is up */
 const a=k.group(S,-4.4,0,0),b=k.group(S,4,0,0);a.rotation.x=b.rotation.x=-Math.PI/2;mod('gui',a,0,0);mod('fs',b,0,0);return}

/* ===== mainframes ===== */
/* fins: strips of the back. All are drawn standing, 0 = middle, top end up. px = 0.3212 mm */
const e=.3212*U,sheet=M('#8c9194',{metalness:.45,roughness:.45}),ST=M('#868e8b',{metalness:.3,roughness:.5});
const dl=n=>{const g=k.dsub(1.0,.3,n);return g};
const led=()=>k.cyl(.05,.03,M('#3aa06a',{emissive:'#1c7a44',emissiveIntensity:.4}));
const fin=(kind,wide)=>{/* length 1005 px, from 580 to 1585 in the picture on page 39 */const g=new T.Group,w=(wide?112:62)*e,Y=y=>(1082-y)*e,L=1004*e;g.add(k.box(w,L-1.1,.06,sheet));for(const s of [-1,1])put(g,k.rbox(w-.02,.58,.05,.08,sheet),0,s*(L/2-.3),.0);for(const y of [602,1555]){const s=new T.Group;s.add(k.cyl(.21,.18,CH));put(s,k.box(.36,.045,.02,'#4c5254'),0,0,.18);put(g,s,0,Y(y),.05)}
 const p=(i,o,x,y,z=.03)=>{k.part(i,put(g,o,x*e,Y(y),z),{zoom:6})},V=o=>{o.rotation.z=Math.PI/2;return o};
 if(kind=='out')for(let i=0;i<16;i++)p('r-out',bnc(GO),-3,660+i*56);
 if(kind=='in'){p('r-tally',V(dl(25)),6,755);for(let i=0;i<12;i++)p('r-in',bnc(GO),-3,884+i*56);put(g,led(),12*e,Y(647),.03)}
 if(kind=='ref'){for(let i=0;i<6;i++)p(i<1?'r-s1':i<2?'r-s1':'r-ref',bnc(GO),-3,660+i*56);p('r-gpi',V(dl(25)),6,1078);p('r-gpi',V(dl(25)),6,1252);p('r-gpo',V(dl(25)),6,1427)}
 if(kind=='net'){for(let i=0;i<8;i++){const q=new T.Group;q.add(k.cyl(.36,.05,M('#aeb6b8',{metalness:.4,roughness:.4})));const r=rj();r.scale.set(.8,.8,.8);put(q,r,0,0,.03);for(const s of [-1,1])scr(q,s*.3,s*.32,.0,.08);p('r-net',q,0,690+i*75)}for(const x of [-26,2])p('r-usb',V(usb()),x,1280);p('r-esata',V(mon()),-28,1362);const o=V(mon());o.scale.set(1.2,1.2,1);p('r-x',o,-25,1450);put(g,led(),-18*e,Y(647),.03);put(g,led(),-18*e,Y(1317),.03)}
 return g};
const iec=()=>{const e=new T.Group;e.add(k.rbox(1.15,.88,.1,.1,'#24272a'));put(e,k.rbox(.92,.62,.02,.06,BK),0,0,.1);for(const [x,y] of [[-.25,-.08],[0,.12],[.25,-.08]])put(e,k.box(.14,.05,.12,CH),x,y,.1);return e};
const fan=(r,grid)=>{const q=new T.Group;q.add(k.cyl(r,.02,BK));q.add(k.cyl(r*.42,.4,'#2a2d30'));for(let i=0;i<7;i++){const b=k.box(r*.6,r*.42,.05,'#3a3e41'),h=new T.Group;put(h,b,r*.68,0,.25);b.rotation.x=.6;h.rotation.z=i/7*Math.PI*2;q.add(h)}if(grid)for(let i=-7;i<8;i++){const l=2*Math.sqrt(Math.max(0,r*r-(i*r/8)**2));put(q,k.box(.02,l,.02,CH),i*r/8,0,.6);put(q,k.box(l,.02,.02,CH),0,i*r/8,.6)}else{for(let i=1;i<6;i++)put(q,k.ring(r*i/5.2+.02,r*i/5.2-.02,.03,CH),0,0,.6);for(const a of [.785,-.785]){const b=k.box(2.1*r,.04,.04,CH);b.rotation.z=a;put(q,b,0,0,.61)}}return q};
const card=(w,h)=>{/* board edge seen from the front, standing: w = depth into the frame */const g=new T.Group;g.add(k.box(.06,h,w,PCB));put(g,k.box(.05,h*.92,w,PCB),.42,0,-.1);for(let i=0;i<20;i++){const y=h*.42-(i+(i>6)*1.6+(i>12)*1.6)*h*.038;put(g,k.box(.62,.05,w*.4,'#202325'),.85,y,w*.25)}for(const s of [-1,1])put(g,k.box(.22,h*.19,.14,'#33373a'),0,s*h*.4,w/2+.05);return g};
if(id=='f96'){
 const W=484.5*U,B=444.5*U,H=488*U,D=580*U,Zf=D/2,g=k.group(S,0,0,0);
 for(const s of [-1,1])put(g,k.box(.06,H,D,ST),s*(B/2-.03),0,0);k.part('q-body',put(g,k.box(B,.06,D,ST),0,H/2-.03,0),{zoom:40,az:-.5,el:.5});put(g,k.box(B,.06,D,ST),0,-H/2+.03,0);
 for(const s of ['front','rear']){const f=k.face(g,s,s=='front'?-B/2:B/2,0,0);for(const z of [-135,175])put(f,k.box(75*U,22*U,.012,BK),(s=='front'?1:-1)*-z*U,-H/2+.75,0)}
 const fr=k.face(g,'left',0,0,Zf);
 /* front, page 37 */const c=.2842*U,X=x=>-B/2+(x-216)*c,Yy=y=>H/2-(y-26)*c;
 for(const s of [-1,1]){const w=(W-B)/2+.1,h=447*U,sh=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]);for(const y of [160,520,1106,1385]){const p=new T.Path;p.absellipse(0,h/2-(y-26)*c,.2,.13,0,Math.PI*2);sh.holes.push(p)}k.part('q-ear',put(fr,k.ext(sh,.09,ST,.01),s*(W/2-w/2),H/2-h/2,-.1),{zoom:10})}
 const flap=k.box(B-.3,48*U,.06,ST);k.part('q-flap',put(fr,flap,0,H/2-1.1,-.5),{zoom:12});for(const s of [-1,1])scr(fr,s*(B/2-.75),H/2-1.05,-.46,.18);put(fr,k.box(B-.2,2.1,.06,M('#7a827f',{metalness:.3})),0,H/2-2.95,-1.4);
 for(const s of [-1,1]){const q=new T.Group;q.add(k.box(2.6,.24,.3,CH));put(q,k.box(2,.05,.32,BK),0,0,.02);k.part('q-psu',put(fr,q,s*3.48,H/2-2.05,-1.0),{zoom:9})}
 put(fr,k.box(B-.1,H-4,.04,'#59605e'),0,-1.7,-9);
 for(let i=0;i<10;i++){const o=card(8,10.2),t=i==0||i==9?'q-out':i==1||i==8?'q-rtr':'q-me';if(t=='q-rtr')for(const s of [-1,1])put(o,k.box(.55,2.6,.5,'#17191b'),.45,s*1.45+.6,3.8);k.part(t,put(g,o,X(262+i*153),-1.28,Zf-4.6),{zoom:11})}
 /* grille below the door */const gr=k.part('q-air',new T.Group,{zoom:12});put(fr,gr,0,-H/2+.68,0);gr.add(k.box(B-.2,1.25,.04,BK));for(let i=0;i<37;i++)put(gr,k.box(.035,1.25,.05,G2),-B/2+.4+i*(B-.8)/36,0,.03);for(let i=0;i<4;i++)put(gr,k.box(B-.3,.04,.05,G2),0,(i-1.5)*.38,.035);
 /* door, page 90 */
 const door=()=>{const o=new T.Group,h=446*U,z=.5432*U,XX=x=>(x-466)*z,YY=y=>h/2-(y-35)*z,sh=k.shape([[-W/2,-h/2],[W/2,-h/2],[W/2,h/2],[-W/2,h/2]]);for(const [a,b] of [[78,334],[341,596],[602,858]])for(const [m,n] of [[68,130],[136,184],[478,506],[511,556],[563,626],[633,712],[722,822]]){const p=new T.Path,q=.12;p.moveTo(XX(a)+q,YY(n));p.lineTo(XX(b)-q,YY(n));p.lineTo(XX(b),YY(n)+q);p.lineTo(XX(b),YY(m)-q);p.lineTo(XX(b)-q,YY(m));p.lineTo(XX(a)+q,YY(m));p.lineTo(XX(a),YY(m)-q);p.lineTo(XX(a),YY(n)+q);sh.holes.push(p)}
  k.part('q-door',put(o,k.ext(sh,.12,M('#8d9099',{metalness:.25,roughness:.5}),.02),0,0,0),{zoom:30});const mesh=M('#3c4143',{roughness:.7,transparent:true,opacity:.72});for(const [y,n] of [[126,130],[650,356]])k.part('q-mesh',put(o,k.box(785*z,n*z,.02,mesh),XX(468),YY(y),-.04),{zoom:16});
  const hd=new T.Group;put(hd,k.rbox(25*U,65*U,.08,.03,RB),0,0,.66);put(hd,k.box(.12,65*U,.7,RB),-.36,0,.35);k.part('q-handle',put(o,hd,XX(838),YY(337),.1),{zoom:9});const s=new T.Group;s.add(k.cyl(.16,.12,BK));put(s,k.box(.2,.03,.01,CH),0,0,.12);k.part('q-lock',put(o,s,XX(853),YY(446),.12),{zoom:6});LBL(o,'Format Fusion4',XX(775),YY(446),.13,.13);return o};
 const y0=(488-446)/2*U;const a=k.group(fr,0,y0,.55);a.add(door());k.extra('closed',a);const b=k.group(fr,-W/2,y0,.45),o=door();put(b,o,W/2,0,0);b.rotation.y=-1.75;k.extra('open',b);
 /* back, page 39 */
 const r=k.face(g,'right',0,0,-Zf),x=p=>(p-940)*e,y=p=>H/2-(p-65)*e,P=(o,a,b,z=0)=>put(r,o,x(a),y(b),z);put(r,k.box(B,H,.06,sheet),0,0,-.035);
 const hex=(x0,x1,y0,y1)=>{const m=new T.Group;for(let j=0,b=y0;b<y1;j++,b+=14)for(let a=x0+(j%2)*8;a<x1;a+=16)put(m,k.cyl(6.4*e,.01,BK,{seg:6}),x(a),y(b),.001);k.part('q-vent',put(r,m,0,0,0),{zoom:12})};
 [388,708,1028,1350].forEach((a,i)=>{k.part('r-iec',P(iec(),a,157),{zoom:7});hex(a+70+(a>1300?0:0),Math.min(a+245,1580),112,200)});
 for(const a of [334,536,738,941,1143,1345,1547])scr(r,x(a),y(88),0,.1);
 const fb=new T.Group;P(k.box(1300*e,308*e,1.2,M('#767d7e',{metalness:.4,roughness:.5})),940,360,.6);
 [465,783,1100,1418].forEach(a=>{const q=new T.Group;q.add(k.rbox(300*e,296*e,.12,.05,M('#8b9294',{metalness:.5,roughness:.4})));const f=fan(136*e);put(q,f,0,0,.1);for(const s of [-1,1])for(const t of [-1,1])scr(q,s*128*e,t*128*e,.12,.1);k.part('r-fan',P(q,a,362,1.2),{zoom:10})});
 for(let i=0;i<12;i++){const a=357+i*106;const d=k.dsub(.42,.24,9);k.part('r-422',P(d,a,548,.02),{zoom:6});}
 const row=[['out',316],['out',381],['net',472],['ref',565],...[...Array(10)].map((_,i)=>['in',633+i*68.6]),['ref',1319],['net',1411],['out',1502],['out',1567]];
 row.forEach(([t,a])=>P(fin(t,t=='net'),a,1082,.0));
 return}
if(id=='f64'){
 const W=484.5*U,B=444.5*U,H=266*U,D=570*U,Zf=D/2,g=k.group(S,0,0,0),q=.2633*U;
 for(const s of [-1,1])put(g,k.box(.06,H,D,ST),s*(B/2-.03),0,0);k.part('q-body',put(g,k.box(B,.06,D,ST),0,H/2-.03,0),{zoom:36,az:-.5,el:.5});put(g,k.box(B,.06,D,ST),0,-H/2+.03,0);
 for(const s of ['front','rear']){const f=k.face(g,s,s=='front'?-B/2:B/2,0,0);for(const z of [-155,145])put(f,k.box(100*U,22*U,.012,BK),(s=='front'?1:-1)*-z*U,H/2-1.25,0)}
 const fr=k.face(g,'left',0,0,Zf),c=.293*U,X=x=>-B/2+(x-243)*c,Yy=y=>H/2-(y-243)*c;
 for(const s of [-1,1]){const w=(W-B)/2+.1,sh=k.shape([[-w/2,-H/2],[w/2,-H/2],[w/2,H/2],[-w/2,H/2]]);for(const t of [-1,1]){const p=new T.Path;p.absellipse(0,t*95*U,.18,.13,0,Math.PI*2);sh.holes.push(p)}k.part('q-ear',put(fr,k.ext(sh,.09,ST,.01),s*(W/2-w/2),0,-.1),{zoom:10})}
 /* inside, page 38 */
 put(fr,k.box(265*c,735*c,.06,ST),X(378),Yy(782),-.2);put(fr,k.box(B-.1,.05,8,ST),0,Yy(411),-4.1);put(fr,k.box(.05,H-1.8,8,ST),X(512),-.8,-4.1);put(fr,k.box(.05,H-1.8,8,ST),X(1583),-.8,-4.1);
 for(const a of [622,1380]){const p=new T.Group;p.add(k.box(355*c,140*c,6,M('#7d8088',{metalness:.3})));p.children[0].position.z=-3;for(const s of [-1,1])put(p,k.box(215*c,20*c,.2,'#33373a'),s*135*c,-68*c,.15);k.part('q-psu',put(fr,p,X(a),Yy(330),-.6),{zoom:10})}
 [[540,'q-out'],[695,'q-rtr'],[838,'q-me'],[980,'q-me'],[1120,'q-me']].forEach(([y,i])=>{const o=card(9,1050*c);o.rotation.z=Math.PI/2;if(i=='q-rtr')for(const s of [-1,1])put(o,k.box(.45,2.3,.5,'#17191b'),.4,s*1.35+.8,4.3);const h=new T.Group;h.add(o);k.part(i,put(g,h,X(1050),Yy(y),Zf-5),{zoom:12})});
 {const v=new T.Group;v.add(k.box(138*c,710*c,.03,'#24282a'));for(let i=0;i<5;i++)put(v,k.box(.03,710*c,.05,CH),(i-2)*33*c,0,.03);for(let i=0;i<19;i++)put(v,k.box(138*c,.03,.05,CH),0,(i-9)*38.5*c,.03);k.part('q-vent',put(fr,v,X(1677),Yy(785),-.3),{zoom:9})}
 const door=()=>{const o=new T.Group,z=.5531*U,zy=.6486*U,XX=x=>(x-1442)*z,YY=y=>H/2-(y-272)*zy,sh=k.shape([[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]]),hole=(a,b,m,n)=>{const p=new T.Path,q=.1;p.moveTo(XX(a)+q,YY(n));p.lineTo(XX(b)-q,YY(n));p.lineTo(XX(b),YY(n)+q);p.lineTo(XX(b),YY(m)-q);p.lineTo(XX(b)-q,YY(m));p.lineTo(XX(a)+q,YY(m));p.lineTo(XX(a),YY(m)-q);p.lineTo(XX(a),YY(n)+q);sh.holes.push(p)};
  for(const [a,b] of [[1139,1251],[1254,1348],[1535,1628],[1632,1745]])hole(a,b,281,343);for(const [a,b] of [[1481,1509],[1514,1560],[1565,1629],[1634,1715],[1721,1822]]){if(a<1721)hole(a,b,358,509);hole(a,b,516,666)}hole(1721,1800,358,509);
  for(const y of [329,621]){const p=new T.Path;p.absellipse(XX(1021),YY(y),.18,.13,0,Math.PI*2);sh.holes.push(p)}
  k.part('q-door',put(o,k.ext(sh,.12,M('#8d9099',{metalness:.25,roughness:.5}),.02),0,0,0),{zoom:28});const mesh=M('#3c4143',{roughness:.7,transparent:true,opacity:.72});for(const [a,b,m,n] of [[1130,1355,278,346],[1528,1752,278,346],[1476,1828,354,670]])k.part('q-mesh',put(o,k.box((b-a)*z,(n-m)*zy,.02,mesh),XX((a+b)/2),YY((m+n)/2),-.04),{zoom:14});
  const hd=new T.Group;put(hd,k.rbox(25*U,65*U,.08,.03,RB),0,0,.66);put(hd,k.box(.12,65*U,.7,RB),-.36,0,.35);k.part('q-handle',put(o,hd,XX(1845),YY(414),.1),{zoom:9});const s=new T.Group;s.add(k.cyl(.16,.12,BK));put(s,k.box(.2,.03,.01,CH),0,0,.12);k.part('q-lock',put(o,s,XX(1828),YY(483),.12),{zoom:6});return o};
 const a=k.group(fr,0,0,.6);a.add(door());k.extra('closed',a);const b=k.group(fr,-W/2,0,.5),o=door();put(b,o,W/2,0,0);b.rotation.y=-1.75;k.extra('open',b);
 /* back, page 43 */
 const r=k.face(g,'right',0,0,-Zf),x=p=>(p-902)*q,y=p=>H/2-(p-212)*q,P=(o,a,b,z=0)=>put(r,o,x(a),y(b),z);put(r,k.box(B,H,.06,sheet),0,0,-.035);
 const hex=(x0,x1,y0,y1)=>{const m=new T.Group;for(let j=0,b=y0;b<y1;j++,b+=18)for(let a=x0+(j%2)*10;a<x1;a+=20)put(m,k.cyl(8*q,.01,BK,{seg:6}),x(a),y(b),.001);k.part('q-vent',put(r,m,0,0,0),{zoom:12})};
 hex(334,690,240,380);hex(1172,1215,240,380);hex(1256,1580,240,312);for(const a of [222,1058]){k.part('r-iec',P(iec(),a,301),{zoom:7});for(const s of [-1,1])scr(r,x(a+s*80),y(301),.1,.1)}for(const [a,b] of [[88,260],[88,356],[748,250],[940,250],[1262,333],[1454,333],[1646,333],[1716,287]])scr(r,x(a),y(b),0,.11);
 /* laid on their side, the top end of the standing fin is at the left. Page 43 shows the outputs from left to right */
 const L=(t,b)=>{const w=new T.Group,wd=t=='net'?125:70;w.add(k.box(1170*q,wd*q,.06,sheet));for(const s of [-1,1]){const c=new T.Group;c.add(k.cyl(.21,.18,CH));put(c,k.box(.05,.36,.02,'#4c5254'),0,0,.18);put(w,k.rbox(.55,wd*q,.05,.08,sheet),s*(1170*q/2+.1),0,0);put(w,c,(s<0?86-672:1262-672)*q,0,.05)}P(w,672,b);const p=(i,o,a,d=0,z=.03)=>k.part(i,P(o,a,b+d,z),{zoom:6});
  if(t=='out')for(let i=0;i<16;i++)p('r-out',bnc(GO,.9),155+i*69.1);
  if(t=='in'){for(let i=0;i<12;i++)p('r-in',bnc(GO,.9),155+i*69.1);p('r-tally',dl(25),1075,8);P(led(),1208,b+18,.03)}
  if(t=='ref'){for(const a of [246,461])p('r-gpx',dl(25),a,8);p('r-gpx',dl(25),675,8);for(let i=0;i<6;i++)p(i>3?'r-s1x':'r-refx',bnc(GO,.9),846+i*69.1)}
  if(t=='net'){for(let i=0;i<8;i++){const s=new T.Group;s.add(k.cyl(.36,.05,M('#aeb6b8',{metalness:.4,roughness:.4})));const j=rj();j.scale.set(.8,.8,.8);put(s,j,0,0,.03);for(const n of [-1,1])scr(s,n*.32,n*.3,0,.08);p('r-net',s,508+i*92,0)}for(const d of [-31,2])p('r-usb',usb(),426,d);p('r-esata',mon(),324,-38);{const o=mon();o.scale.set(1.15,1.15,1);p('r-x',o,216,-32)}P(led(),381,b-24,.03);P(led(),1208,b-24,.03)}};
 L('out',437);L('out',518);L('net',630);L('ref',743);[828,912,996,1080,1164].forEach(b=>L('in',b));
 for(let i=0;i<6;i++){const o=k.dsub(.42,.24,9);o.rotation.z=Math.PI/2;k.part('r-422',P(o,1324,440+i*130,.02),{zoom:6})}
 P(k.box(388*q,800*q,1.2,M('#767d7e',{metalness:.4,roughness:.5})),1555,770,.6);for(const b of [566,956]){const s=new T.Group;s.add(k.rbox(385*q,382*q,.12,.05,M('#8b9294',{metalness:.5,roughness:.4})));const f=fan(158*q,1);put(s,f,0,0,.1);for(const a of [-1,1])for(const t of [-1,1])scr(s,a*160*q,t*176*q,.12,.1);k.part('r-fan',P(s,1555,b,1.2),{zoom:10})}
 return}

/* ===== optional fins, pages 48 to 61 ===== */
if(id=='fins'){const f=k.face(S,'left',0,0,0),sfp=()=>{const g=new T.Group;g.add(k.rbox(.34,.5,.1,.02,CH));put(g,k.box(.22,.38,.02,BK),-.03,0,.095);return g},qs=()=>{const g=new T.Group;g.add(k.rbox(.34,.78,.12,.02,CH));put(g,k.box(.24,.66,.02,BK),0,0,.115);return g},Lh=325*U;
 const mk=(n,cx,ls)=>{const g=k.group(f,cx,0,0),w=22*U*1.0;g.add(k.box(w,Lh-1.1,.06,sheet));put(g,k.box(.03,Lh-1.3,.5,M('#8a5b3c',{metalness:.4})),w/2+.02,0,-.2);for(const s of [-1,1]){put(g,k.rbox(w-.02,.58,.05,.08,sheet),0,s*(Lh/2-.3),0);const c=new T.Group;c.add(k.cyl(.21,.18,CH));put(c,k.box(.36,.045,.02,'#4c5254'),0,0,.18);put(g,c,0,s*(Lh/2-.27),.05)}LBL(g,n,0,Lh/2-.68,.1,.035);
  for(const [i,o,y,x=0] of ls)k.part(i,put(g,o,x,Lh/2-y*Lh,.03),{zoom:6});const t=k.text(n,{h:.34,color:'#e9eceb'});put(f,t,cx,-Lh/2-.55,0);return g},V=o=>{o.rotation.z=Math.PI/2;return o},T_=(g,s,x,y,r)=>{const t=LBL(g,s,x,Lh/2-y*Lh,.075,.035);if(r)t.rotation.z=Math.PI/2};
 const F1=mk('FDO',-9,[...[0,1,2,3,4].map(i=>['n-fdo',bnc(GO),.082+i*.056]),...[0,1,2].map(i=>['n-fdos',sfp(),.42+i*.066,.13]),...[0,1,2,3,4].map(i=>['n-fdo',bnc(GO),.68+i*.056])]);
 [1,2,3,4,5].forEach((n,i)=>T_(F1,n,-.27,.056+i*.056));[12,13,14,15,16].forEach((n,i)=>T_(F1,n,-.27,.654+i*.056));
 const ip=(n,c,o)=>{const g=mk(n,c,[...(o?[0,1,2,3].map(i=>['n-ipsdi',bnc(GO),.13+i*.053]):[]),[o?'n-ipo':'n-ipi',qs(),.6,.1],[o?'n-ipo':'n-ipi',qs(),.665,.1],['n-ipnet',V(rj()),.745,.05],['n-ipusb',V(usb()),.815,.05]]);T_(g,n.endsWith('50')?'50GbE':'40GbE',-.24,.632,1);T_(g,'NETWORK',-.28,.745,1);T_(g,'USB',-.26,.815,1);if(o)[16,15,14,13].forEach((s,i)=>T_(g,s,-.25,.104+i*.053));return g};
 ip('IPO40',-6.4,1);ip('IPO50',-3.8,1);
 const U1=mk('UHDO',-1.2,[...[.135,.255,.5,.62].flatMap(y=>[['n-uhdo',bnc(CH),y,-.03],['n-uhdos',sfp(),y+.062,.12]])]);[1,2,3,4].forEach((n,i)=>T_(U1,'BNC'+n,-.08,[.105,.225,.47,.59][i]));
 mk('FDI',1.4,[['r-tally',V(dl(25)),.16,.06],...[.31,.415,.52,.625,.73,.835].map(y=>['n-fdi',sfp(),y,.1])]);
 ip('IPI40',4,0);ip('IPI50',6.6,0);
 const U2=mk('UHDI',9.2,[['r-tally',V(dl(25)),.15,.08],...[.36,.475,.59].flatMap(y=>[['n-uhdi',bnc(CH),y,-.03],['n-uhdis',sfp(),y+.06,.12]])]);[1,2,3].forEach((n,i)=>T_(U2,'BNC'+n,-.08,[.33,.445,.56][i]));
 return}
/* ===== Aux Panel ===== */
if(id=='aux'){const W=482.6*U,H=43.6*U,f=k.face(S,'left',0,0,0),s=482.6/881*U,x=p=>(p-492.5)*s,y=p=>(654.5-p)*s,KM=M('#101617',{roughness:.6}),sh=k.shape([[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]]);for(const a of [66,918])for(const b of [625,684]){const p=new T.Path;p.absellipse(x(a),y(b),.17,.11,0,Math.PI*2);sh.holes.push(p)}
 k.part('l-plate',put(f,k.ext(sh,.06,KM,.01),0,0,-.06),{zoom:26});put(f,k.box(448*U,H-.1,34.7*U,M('#1a2122',{metalness:.3})),0,0,-.06-34.7*U/2);
 const b=(a,c,i)=>{const g=new T.Group;g.add(k.rbox(32*s,31*s,.12,.05,'#3a3f3c',.015));put(g,k.box(25*s,20*s,.012,M('#6f8412',{emissive:'#5d7008',emissiveIntensity:.35})),0,0,.126);k.part(i,put(f,g,x(a),y(c),0),{zoom:7,press:.04})};
 for(let i=0;i<16;i++)for(const c of [638,672])b(126+i*35.8,c,'l-key');b(803,638,'l-key2');b(840,638,'l-key2');b(840,672,'l-key2');k.part('l-knob',put(f,k.knob(.18,13.5*U,{m:RB}),x(875),y(635),0),{zoom:6,turn:1});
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
