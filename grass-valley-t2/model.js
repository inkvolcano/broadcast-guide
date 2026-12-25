/* 3D model of the Grass Valley T2 Elite/Pro/Express. 1 unit = 30 mm.
   Sizes: data sheet PRV-6170D-4 page 5 (550 x 430 x 140 mm, feet included). Positions: pixels of the front and back drawings in the manual, pages 34 to 38
   (3.93 px per mm across, 4.036 px per mm up). Colours: photos in the same data sheet, pages 2 and 3. */
function T2Model(k){
const S=k.scene,put=k.put,BL='#15171a',B2='#0b0c0e',SI=k.mat('#cfd3d5',{metalness:.55,roughness:.38}),PL=k.mat('#b9bdb8',{metalness:.45,roughness:.45}),CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),W='#eef1f0',KY=k.mat('#dfe2e1',{metalness:.2,roughness:.4}),AU=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const D=550/30,DZ=D/2-.55,X=p=>(p-892)/3.93/30,Y=p=>(291-p)/4.036/30,PX=1/3.93/30,PY=1/4.036/30;
/* body: straight top corners, round bottom corners */
const sh=(l,r,t,b,R)=>{const s=new k.T.Shape;s.moveTo(X(l),Y(t));s.lineTo(X(l),Y(b)+R);s.absarc(X(l)+R,Y(b)+R,R,Math.PI,Math.PI*1.5,false);s.lineTo(X(r)-R,Y(b));s.absarc(X(r)-R,Y(b)+R,R,Math.PI*1.5,Math.PI*2,false);s.lineTo(X(r),Y(t));s.closePath();return s};
put(S,k.ext(sh(47,1737,40,552,.55),2*DZ-.1,SI,.03),0,0,-DZ+.05);
put(S,k.box(X(1737)-X(47)-.04,.1,2*DZ-.1,BL),0,Y(30)-.05,0);
for(const z of [DZ-1.6,-DZ+1.6])for(const x of [256.5,1527.5]){const f=k.cyl(.36,.36,'#26292b',{top:.42,seg:32});f.rotation.x=-Math.PI/2;put(S,f,X(x),Y(595),z)}
/* ===== front ===== */
{const F=k.face(null,'left',0,0,DZ),P=(o,x,y,z=.1)=>put(F,o,X(x),Y(y),z),R=(a,b,c,d,z,t,m,r=.02)=>P(k.rbox((b-a)*PX,(d-c)*PY,t,r,m),(a+b)/2,(c+d)/2,z),T=(s,x,y,h=.1,o={})=>P(k.text(s,{h,...o}),x,y,o.z||.115);
 put(F,k.ext(sh(62,1722,36,548,.5),.1,BL,.02),0,0,-.05);
 for(let i=0;i<31;i++)R(85+i*20.2,92+i*20.2,38,52,.045,.012,'#000000',.005);
 for(let i=0;i<10;i++)R(1510+i*20,1517+i*20,38,52,.045,.012,'#000000',.005);
 for(let i=0;i<29;i++)if(i<10||i>12)R(125+i*19.8,132+i*19.8,506,525,.045,.012,'#000000',.005);
 for(let i=0;i<7;i++)R(1580+i*16,1587+i*16,500,520,.045,.012,'#000000',.005);
 /* silver centre panel */
 {const q=[[697,38],[1485,38],[1485,474],[1470,486],[1385,486],[1366,500],[1366,545],[912,545],[912,512],[893,494],[712,494],[697,480]].map(([x,y])=>[X(x),Y(y)]);put(F,k.plate(q,.16,SI,.03),0,0,.04)}
 const z1=.2;
 /* left part: drive bay, grille, switches */
 R(70,690,58,496,.04,.03,BL,.05);
 {const g=new k.T.Group;put(F,g,X(479),Y(180),.07);const r=(a,b,c,d,z,t,m,q=.01)=>put(g,k.rbox((b-a)*PX,(d-c)*PY,t,q,m),((a+b)/2-479)*PX,(180-(c+d)/2)*PY,z);r(276,682,126,234,0,.03,'#000000');for(const s of [-1,1]){r(280,676,s<0?131:182,s<0?178:229,.03,.03,'#101214');r(582,654,s<0?133:203,s<0?157:227,.05,.03,'#1d2023');r(620,652,s<0?160:182,s<0?178:200,.05,.035,'#24282b');put(g,k.text('PUSH',{h:.045}),(636-479)*PX,(180-(s<0?169:191))*PY,.092);r(628,655,s<0?136:208,s<0?152:224,.08,.012,'#050606');put(g,k.cyl(.025,.012,s<0?'#d23b32':W,{seg:12}),(641-479)*PX,(180-(s<0?144:216))*PY,.09)}k.part('f-ssd',g,{zoom:8})}
 R(93,680,232,400,.05,.02,B2,.02);for(let i=0;i<8;i++)R(99,674,239+i*19.8,251+i*19.8,.06,.06,'#1a1c1f',.01);
 {const g=new k.T.Group;g.add(k.rbox(62*PX,40*PY,.03,.05,'#000000'));put(g,k.rbox(46*PX,27*PY,.06,.02,'#1b1e21'),0,0,.02);k.part('f-pow',P(g,136,439,.07),{press:1,zoom:6});P(k.cyl(.045,.04,'#c9e34a'),191,438,.07);const r=new k.T.Mesh(new k.T.TorusGeometry(.045,.008,6,24,Math.PI*1.6),k.mat(W));r.rotation.z=Math.PI*.7;P(r,137,471,.08);P(k.box(.012,.06,.006,W),137,466,.08)}
 const usb=()=>{const g=new k.T.Group;g.add(k.frame(68*PX,34*PY,.07,.02,.02,CH));put(g,k.rbox(62*PX,28*PY,.02,.01,'#000000'),0,0,0);put(g,k.box(44*PX,9*PY,.05,W),0,5*PY,.01);return g},tri=(x,y,f=F,xx=X,yy=Y,z=.08)=>{const g=new k.T.Group;g.add(k.box(.18,.01,.005,W));put(g,k.cyl(.018,.006,W,{seg:10}),-.09,0,0);const a=k.box(.08,.008,.005,W);a.rotation.z=.8;put(g,a,-.01,.025,0);const b=k.box(.08,.008,.005,W);b.rotation.z=-.8;put(g,b,.02,-.025,0);put(f,g,xx(x),yy(y),z)};
 for(const x of [259,357]){k.part('f-usb',P(usb(),x,448,.07),{zoom:6});tri(x,477)}
 {const g=new k.T.Group;g.add(k.cyl(.25,.03,'#000000'));put(g,k.cyl(.22,.3,'#1b1d1f'),0,0,.02);const m=k.box(.12,.02,.01,W);put(g,m,-.13,-.02,.32);k.part('f-vol',P(g,538,438,.07),{turn:1,zoom:6});put(F,k.plate([[X(521),Y(482)],[X(554),Y(482)],[X(554),Y(474)]],.006,W,0),0,0,.075)}
 {const g=new k.T.Group;g.add(k.ring(.19,.12,.06,CH));g.add(k.cyl(.12,.02,'#000000'));k.part('f-hp',P(g,632,438,.07),{zoom:6});const a=new k.T.Mesh(new k.T.TorusGeometry(.055,.008,6,20,Math.PI),k.mat(W));P(a,632,475,.08);for(const s of [-1,1])P(k.box(.02,.04,.006,W),632+s*6.5,479,.08)}
 /* screen: the 3ch view of page 53, without clips */
 R(826,1449,78,454,z1,.04,B2,.03);
 {const w=608*PX,h=364*PY,s=k.screen(w,h,1000,(c,cw,ch,st)=>{const q=cw/800;c.save();c.scale(q,q);c.fillStyle='#000';c.fillRect(0,0,800,480);const act=(st&&st.ch)||'P1',tx=(s,x,y,z,col='#fff',b)=>{c.fillStyle=col;c.font=(b?'700 ':'')+z+'px Verdana,"DejaVu Sans",sans-serif';c.fillText(s,x,y)},rr=(x,y,w,h,f,s)=>{c.fillStyle=f;c.fillRect(x,y,w,h);if(s){c.strokeStyle=s;c.lineWidth=3;c.strokeRect(x,y,w,h)}};
   ['R1','P1','P2'].forEach((n,i)=>{const y=2+i*159,o=n==act;rr(3,y,57,156,o?'#5aa81f':'#262626');rr(60,y,643,156,'#222',o?'#5ea422':'#444');tx(n,8,y+22,12,'#fff',1);c.fillStyle='#aaa';c.beginPath();c.arc(42,y+18,13,0,7);c.fill();rr(7,y+118,48,34,'#333','#777');rr(25,y+134,13,11,'#fff');if(i){tx('E to E',12,y+58,12,o?'#2c5a10':'#777');tx('Loop',14,y+76,12,o?'#2c5a10':'#777');if(i==2)tx('Sync.',13,y+94,12,'#777')}rr(66,y+6,299,146,'#4a4a4a');rr(70,y+10,233,135,'#000');for(let j=0;j<16;j++)rr(312,y+12+j*8.3,48,6,j<1?'#8e1212':j<5?'#8c8412':'#1a7a1c');tx('Clip:',395,y+25,14);tx('Cur:',400,y+90,14);tx('--:--:--;--',454,y+90,24);tx(i?'Rem:':'Elap:',392,y+113,14)});
   [['Bin'],['1ch','View'],['3ch','View'],['Config.'],['Transfer']].forEach((l,i)=>{rr(712,8+i*60,80,50,i==2?'#8fabe0':'#3c3c3c','#777');c.textAlign='center';l.forEach((s,j)=>tx(s,752,38+i*60-(l.length-1)*9+j*17,14,'#fff',1));c.textAlign='left'});tx('Remaining:',712,346,12);rr(711,386,80,50,'#a75a10','#d98b35');c.restore()});k.part('f-lcd',P(s,1138,266,z1+.045),{zoom:12})}
 const key=(id,s,x,y,w,h,m=KY,ic)=>{const g=new k.T.Group;g.add(k.rbox((w+4)*PX,(h+4)*PY,.03,.03,'#6d7274'));const b=put(g,k.rbox(w*PX,h*PY,.12,.04,m),0,0,.02);if(s)s.split('/').forEach((t,i,a)=>put(g,k.text(t,{h:a.length>1?.1:.15,color:'#33383a'}),0,a.length>1?.085-.17*i:0,.146));if(ic)ic(g);k.part(id,P(g,x,y,x>1500?.05:z1-.01),{press:1,zoom:7})};
 key('f-r1','R1',753,157,52,50);key('f-p1','P1',753,265,52,50);key('f-p2','P2',753,373,52,50);
 const tr=(g,x,d,c='#2b2f31')=>put(g,k.plate([[-.055*d,.07],[-.055*d,-.07],[.055*d,0]],.006,c,0),x,0,.145),br=(g,x)=>put(g,k.box(.02,.14,.006,'#2b2f31'),x,0,.145);
 key('f-rew','',980,496,55,34,KY,g=>{br(g,-.13);tr(g,-.045,-1);tr(g,.07,-1)});key('f-play','',1058,496,55,34,KY,g=>tr(g,0,1));key('f-ff','',1137,496,55,34,KY,g=>{tr(g,-.07,1);tr(g,.045,1);br(g,.13)});
 key('f-stop','',1215,496,55,34,'#4a9bd0',g=>put(g,k.frame(.15,.15,.008,.02,.005,W),0,0,.142));key('f-rec','',1294,496,55,34,'#d3332d',g=>{put(g,k.frame(.15,.15,.008,.02,.005,W),0,0,.142);put(g,k.cyl(.025,.008,W,{seg:14}),0,0,.142)});
 key('f-shtl','SHTL/JOG',1548,109,56,55);key('f-var','VAR',1646,109,56,55);
 P(k.box(.3,.01,.006,'#33383a'),1548,109,.196);
 {const g=new k.T.Group,r=102*PX;const ring=k.cyl(r,.3,'#17191b',{top:r*.97,seg:72});g.add(ring);for(let i=0;i<72;i++){const a=i/72*Math.PI*2,q=k.box(.03,.03,.24,'#222529');q.position.set(Math.cos(a)*r,Math.sin(a)*r,.13);q.rotation.z=a;g.add(q)}put(g,k.ring(r*.96,r*.7,.12,'#1f2224'),0,0,.28);put(g,k.cyl(r*.72,.06,'#101113',{top:r*.6,seg:60}),0,0,.28);put(g,k.cyl(54*PX,.08,'#1b1d20',{seg:48}),0,0,.28);k.part('f-jog',P(g,1597,279,.05),{turn:1,zoom:8})}
 T('iDDR',1554,446,.13,{z:.07});T('T2',1637,441,.26,{z:.07});
 for(const [x,y] of [[354,520],[1427,518]])P(k.screw(.06),x,y,.05)}
/* ===== back: pixels of the drawing on page 36 ===== */
{const F=k.face(null,'right',0,0,-DZ),P=(o,x,y,z=.06)=>put(F,o,X(x),Y(y),z),R=(a,b,c,d,z,t,m,r=.02)=>P(k.rbox((b-a)*PX,(d-c)*PY,t,r,m),(a+b)/2,(c+d)/2,z),pt=(id,o,x,y,z,q)=>k.part(id,P(o,x,y,z),q||{zoom:6});
 const lab=(s,x,y,h=.062,z=.075)=>{const w=s.length*h*.6+.09;P(k.rbox(w,h+.05,.006,.03,B2,0),x,y,z-.004);P(k.text(s,{h}),x,y,z+.004)};
 put(F,k.ext(sh(62,1722,64,540,.5),.05,PL,.01),0,0,-.02);R(47,1737,33,66,-.02,.06,BL,.01);
 R(108,424,66,466,.03,.03,k.mat('#c4c8d4',{metalness:.3,roughness:.5}));
 /* power unit */
 {const g=new k.T.Group;g.add(k.rbox(120*PX,92*PY,.05,.06,B2));put(g,k.rbox(94*PX,58*PY,.03,.08,'#000000'),0,0,.04);put(g,k.rbox(94*PX,62*PY,.02,.08,'#1d2022'),0,0,.045);put(g,k.rbox(78*PX,44*PY,.02,.06,'#000000'),0,0,.055);for(const [a,b] of [[-27,-6],[0,8],[27,-6]])put(g,k.box(.04,.13,.1,CH),a*PX,b*PY,.06);pt('r-ac',g,195,118,.06)}
 {const g=new k.T.Group;g.add(k.rbox(74*PX,66*PY,.04,.03,CH));put(g,k.rbox(58*PX,46*PY,.05,.02,B2),0,0,.03);const s=put(g,k.rbox(50*PX,32*PY,.05,.02,'#202326'),0,0,.06);s.rotation.y=.12;put(g,k.text('O',{h:.09}),-.12,0,.122);put(g,k.box(.012,.09,.006,W),.12,0,.115);pt('r-main',g,333,117,.06)}
 {P(k.cyl(1.24,.02,B2,{seg:64}),262,318,.055);for(const [a,b] of [[1.18,1.04],[.94,.8],[.7,.56],[.46,.32]])P(k.ring(a,b,.05,CH),262,318,.06);P(k.cyl(.2,.05,'#2b8f84'),262,318,.06);for(const a of [0,Math.PI/2]){const b=k.box(2.36,.1,.05,CH);b.rotation.z=a;P(b,262,318,.085)}for(const [x,y] of [[118,82],[401,82],[118,460],[401,460]])P(k.screw(.09),x,y,.06)}
 /* analog audio */
 R(470,802,78,356,.03,.03,B2);R(474,798,98,338,.055,.012,PL);for(const x of [583,690])R(x-1,x+1,98,338,.066,.006,B2,0);lab('R1',530,86);lab('P1',637,86);lab('P2',743,86);P(k.text('ANALOG AUDIO',{h:.07}),637,347,.068);
 const xlr=m=>{const g=new k.T.Group,r=44*PX;g.add(k.ring(r,r*.86,.09,'#2a2d2f'));put(g,k.cyl(r*.86,.02,B2),0,0,0);if(!m)put(g,k.cyl(r*.8,.07,'#1b1d1f'),0,0,0);for(const [a,b] of [[-.13,.05],[.13,.05],[0,-.13]])put(g,k.cyl(m?.028:.04,m?.09:.004,m?AU:'#000000',{seg:14}),a,b,m?.02:.071);if(!m)put(g,k.rbox(.2,.12,.09,.03,CH),0,r+.0,0);return g};
 [[530,'r-a1',0],[637,'r-ap1',1],[743,'r-ap2',1]].forEach(([x,id,m])=>[157,284].forEach((y,i)=>{pt(id,xlr(m),x,y,.068);lab('CH '+(i+1),x+36,y-49,.048);for(const s of [-1,1])P(k.screw(.05),x+s*39,y+s*39,.066)}));
 for(const [x,y] of [[578,55],[1030,55],[84,50],[1688,55],[450,85],[445,185],[455,360],[1113,408],[1642,454],[1658,95],[1658,370],[392,503],[333,503],[214,507]])P(k.screw(.075),x,y,.04);
 /* fan openings */
 for(let r=0;r<7;r++)for(let i=0;i<(r%2?6:5);i++)R(935+(i-(r%2?2.5:2))*33.6-14,935+(i-(r%2?2.5:2))*33.6+14,83+r*33.4,109+r*33.4,.03,.012,'#050606',.005);
 for(const x of [837,1033])for(const y of [96,292])P(k.screw(.07),x,y,.04);
 for(let r=0;r<10;r++)for(let i=0;i<2;i++)if(!(i==0&&r>7))R(1646+i*34,1672+i*34,87+r*33,113+r*33,.03,.012,'#050606',.005);
 /* video cards */
 const bnc=(id,x,y)=>{const g=k.bnc();g.scale.setScalar(.72);pt(id,g,x,y,.06,{zoom:7})},hx=(x,y)=>P(k.cyl(.05,.08,CH,{seg:6}),x,y,.06);
 const dvi=(id,x,y,w=96,h=32,full=1)=>{const g=new k.T.Group;g.add(k.rbox((w+12)*PX,(h+10)*PY,.02,.03,CH));put(g,k.rbox(w*PX,h*PY,.09,.04,k.mat('#e4e6e4')),0,0,.01);for(let r=0;r<3;r++)for(let i=0;i<8;i++)put(g,k.box(.03,.03,.004,'#000000'),(-37+i*7.6)*PX,(8.5-r*8.5)*PY,.101);put(g,k.box(.12,.02,.004,'#000000'),34*PX,0,.101);if(full)for(const [a,b] of [[-6,7],[6,7],[-6,-7],[6,-7]])put(g,k.box(.025,.025,.004,'#000000'),(34+a)*PX,b*PY,.101);pt(id,g,x,y,.055);hx(x-64,y);hx(x+64,y)};
 [['R1','INPUT','RECORDER',102],['P1','OUTPUT','PLAYER',173],['P2','OUTPUT','PLAYER',243]].forEach(([c,a,b,y],i)=>{R(1064,1141,y-40,y+28,.03,.02,B2,.01);R(1143,1624,y-41,y+29,.03,.015,PL,.01);P(k.text(c,{h:.1}),1072,y-6,.056);P(k.text(a,{h:.075}),1110,y-28,.056);P(k.text('HD/SD',{h:.055}),1106,y-13,.056);P(k.text(b,{h:.055}),1111,y-3,.056);
  const q='r-'+c.toLowerCase(),L=y-33;lab('LTC',1177,L,.05);lab('AES/EBU',1240,L,.05);lab('CMPST',1303,L,.05);lab('DVI-I',1417,L,.05);bnc(q+'-ltc',1177,y);bnc(q+'-aes',1240,y);bnc(q+'-cv',1303,y);dvi(q+'-dvi',1417,y);
  if(i){lab('SDI',1531,L,.05);lab('MONITOR',1594,L,.05);bnc(q+'-sdi',1531,y);bnc(q+'-mon',1594,y)}else{lab('SDI',1569,L,.05);bnc('r-r1-sdi',1531,y);bnc('r-r1-thru',1594,y);P(k.plate([[-.04,.04],[-.04,-.04],[.05,0]],.006,B2,0),1563,y-10,.05)}
  for(const x of [1209,1271,1563])P(k.screw(.045),x,y+15,.045)});
 R(1163,1624,290,346,.03,.015,PL,.01);lab('REF IN',1245,280,.05);bnc('r-ref',1205,327);bnc('r-ref',1275,327);R(1226,1254,325,328,.05,.006,B2,0);
 const ds=(id,x,y,w,n)=>{const g=new k.T.Group,h=32*PY,a=w*PX,t=k.plate([[-a/2,h/2],[-a/2+.06,-h/2],[a/2-.06,-h/2],[a/2,h/2]],.1,CH,.02);g.add(t);put(g,k.plate([[-a/2+.05,h/2-.04],[-a/2+.1,-h/2+.04],[a/2-.1,-h/2+.04],[a/2-.05,h/2-.04]],.01,B2,0),0,0,.1);const u=(n+1)/2;for(let i=0;i<n;i++){const l=i<u,c=l?u:n-u;put(g,k.cyl(.02,.004,'#8f7a45',{seg:10}),((c-1)/2-(l?i:i-u))*(a-.3)/(u-1),l?.045:-.045,.112)}pt(id,g,x,y,.055);hx(x-w/2-20,y);hx(x+w/2+20,y)};
 lab('GPI I/O',1417,280,.05);ds('r-gpi',1417,320,96,15);lab('MONITOR',1594,280,.05);{const g=new k.T.Group;g.add(k.cyl(.17,.05,CH,{seg:6}));put(g,k.ring(.13,.07,.09,CH),0,0,.04);put(g,k.cyl(.07,.05,'#000000'),0,0,.045);pt('r-amon',g,1594,320,.055)}
 R(1188,1610,367,424,.03,.015,PL,.01);P(k.rbox(256*PX,.1,.006,.01,B2,0),1481,360,.05);P(k.text('REMOTE RS422',{h:.06}),1481,360,.058);[['r-c1','R1',1264,1211],['r-c2','P1',1401,1348],['r-c3','P2',1538,1485]].forEach(([id,t,x,l])=>{ds(id,x,393,70,9);lab(t,l,412,.045)});
 /* computer connectors */
 {const g=new k.T.Group;g.add(k.plate([[-.38,.17],[-.32,-.17],[.32,-.17],[.38,.17]],.09,CH,.03));put(g,k.plate([[-.33,.13],[-.28,-.13],[.28,-.13],[.33,.13]],.02,'#2a57b0',0),0,0,.09);for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,k.cyl(.02,.004,'#000000',{seg:10}),(i-2)*.105+(r==1?.05:0),.075-r*.075,.111);pt('r-vga',g,541,417,.05);hx(493,417);hx(591,417)}
 dvi('r-dvid',541,480,96,30);P(k.frame(24*PX,18*PY,.008,.02,.01,B2),451,417,.035);
 const ub=()=>{const g=new k.T.Group;g.add(k.frame(56*PX,34*PY,.08,.02,.01,CH));put(g,k.rbox(50*PX,28*PY,.02,.005,'#000000'),0,0,0);put(g,k.box(40*PX,9*PY,.05,'#1b1d1f'),0,-3*PY,.01);return g};
 for(const x of [665,753])for(const y of [458,489])pt('r-usb',ub(),x,y,.045);for(const x of [842,930])for(const y of [457,489])pt('r-usb',ub(),x,y,.045);tri2(665,425);tri2(753,425);
 function tri2(x,y){const g=new k.T.Group;g.add(k.box(.18,.012,.005,B2));put(g,k.cyl(.02,.006,B2,{seg:10}),-.09,0,0);for(const s of [-1,1]){const a=k.box(.08,.01,.005,B2);a.rotation.z=.8*s;put(g,a,.005,.025*s,0)}P(g,x,y,.04)}
 [[842,'LAN1'],[930,'LAN2']].forEach(([x,t])=>{const g=new k.T.Group;g.add(k.frame(66*PX,50*PY,.08,.03,.01,CH));put(g,k.rbox(56*PX,40*PY,.02,.005,'#000000'),0,0,0);put(g,k.box(24*PX,9*PY,.03,'#000000'),0,-22*PY,.055);for(let i=0;i<8;i++)put(g,k.box(.012,.08,.02,AU),(i-3.5)*.04,.09,.02);pt('r-lan',g,x,406,.045);P(k.text(t,{h:.065,color:'#15171a'}),x,372,.04)});
 [['#6f9fe0',380],['#79c96b',428],['#e58aa0',478]].forEach(([c,y])=>{const g=new k.T.Group;g.add(k.ring(.15,.075,.05,c));put(g,k.cyl(.075,.01,'#000000'),0,0,0);pt('r-snd',g,1011,y,.045)})}
}
