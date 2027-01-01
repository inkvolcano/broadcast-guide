/* 3D model of the Kaleido-Modular-X multiviewer: Densité 3 frame, Densité 3+ FR1 frame, and the loose cards and rear panels. 1 unit = 30 mm.
   Doors: drawings on page 5. Inside: pages 21 and 22. Backs: pages 9, 23, 29 and 30. Rear panels: pages 11, 13, 15, 16, 17 and 18.
   Cards: pages 6, 10, 14, 32 and 35. Control panel: page 38. The scale comes from the 19-inch front and the 17.6 mm between two slots. */
function KmxModel(k,id,mx){/* mx: card list [type, slot] of a Kaleido-MX, whose manual does not picture the card panels at the back */
const T=k.T,S=k.scene,put=k.put,M=k.mat,mm=v=>v/30;
const PU=M('#4a1552',{roughness:.45,metalness:.2}),PD='#2c0c33',BD=M('#3a3440',{roughness:.5,metalness:.3}),ST=M('#85898b',{metalness:.45,roughness:.45}),CH=M('#b9bfc1',{metalness:.8,roughness:.25}),BK='#0b0c0d',WH='#a9adae',PCB='#0b4a18',PK='#a987ab',GR='#24582b',YL='#9a955a',AU=M('#d9b45a',{metalness:.8,roughness:.3}),IC='#232526',MG='#6d0f78',GN='#0d8a20',RD='#a01712',OR='#b06406';
const pill=(p,s,x,y,z,h)=>{const g=new T.Group,t=k.text(s,{h}),q=t.geometry.parameters;g.add(k.rbox(q.width+h*.7,q.height+h*.1,.02,.08,'#2b2f32',0));put(g,t,0,0,.026);return put(p,g,x,y,z)};
const led=(c,r=.04)=>k.cyl(r,.04,M(c,{emissive:c,emissiveIntensity:.35}),{seg:14});
const fan=(r,m='#4b4f51')=>{const g=new T.Group;g.add(k.ring(r,r*.94,.05,CH));g.add(k.cyl(r*.94,.01,BK));put(g,k.cyl(r*.4,.05,m),0,0,.01);for(let i=0;i<9;i++){const a=i/9*Math.PI*2,b=k.box(r*.5,r*.24,.02,'#595f62');b.position.set(Math.cos(a)*r*.65,Math.sin(a)*r*.65,.03);b.rotation.set(.5,0,a+.35);g.add(b)}return g};
const cross=(r,m=CH)=>{const g=new T.Group;g.add(k.cyl(r,.05,m,{seg:24}));for(const a of [0,1])put(g,k.box(a?r*1.1:r*.25,a?r*.25:r*1.1,.01,BK),0,0,.05);return g};
const iec=()=>{const g=new T.Group;g.add(k.frame(1.06,.82,.12,.07,.12,'#17191b'));g.add(k.rbox(.94,.7,.02,.08,BK));for(const [x,y] of [[-.24,.08],[.24,.08],[0,-.12]])put(g,k.box(.06,.17,.1,CH),x,y,.02);return g};
/* wire clip that holds the mains plug */
const clip=()=>{const g=new T.Group;g.add(k.cable([[-.5,0,0],[-.5,-.12,.5],[-.45,-.15,.9],[-.15,-.18,1.05],[-.1,-.19,1.25],[.1,-.19,1.25],[.15,-.18,1.05],[.45,-.15,.9],[.5,-.12,.5],[.5,0,0]],.025,CH));put(g,k.box(.98,.02,.5,ST),0,-.05,.3);return g};

/* ================= rear panels as the manual draws them: left = top of the 3U frame ================= */
const u=17.57/224/30,PLn=1622*u;
function rear(type){const g=new T.Group,D={out2:[50,70,440],srp:[46,698,216],in8:[54,70,663],in16:[53,120,887],inq:[52,70,1112],m3d:[48,128,892],m3q:[45,84,1112]}[type],[x0,y0,H]=D;
 const X=p=>(p-x0-811)*u,Y=p=>(y0+H/2-p)*u,P=(o,x,y,z=.05)=>put(g,o,X(x),Y(y),z),part=(id,o,x,y,opt)=>{P(o,x,y,opt?.z);k.part(id,o,{zoom:4,n:[0,0,1],...opt});return o};
 const tx=(s,x,y,h=.07,r=0)=>{const t=k.text(s,{h:h*.98,color:'#0b0c0d'}),m=s.length*15.6*u*h/.075/t.geometry.parameters.width;if(s.length>2&&m<1)t.scale.set(m,Math.max(m,.86),1);t.rotation.z=r;return P(t,x,y,.062)},vt=(s,x,y,h)=>tx(s,x,y,h,Math.PI/2),bar=(x,y,w,h)=>P(k.box(w*u,h*u,.004,BK),x,y,.056);
 const o=k.shape([[-PLn/2,-H*u/2],[PLn/2,-H*u/2],[PLn/2,H*u/2],[-PLn/2,H*u/2]]);const n=Math.round((H+8)/224);
 const hole=(x,y,r)=>{const q=new T.Path;q.absarc(x,y,r,0,Math.PI*2);o.holes.push(q)};if(type=='m3q')for(const y of [377,829])hole(X(1636),Y(y),33*u);
 g.add(k.ext(o,.05,GR,.004));P(k.box(39*u,H*u-.01,.006,YL),x0+20,y0+H/2,.05);
 for(let i=0;i<n;i++){const a=(type=='srp'?i*224+98:i*224+97)+y0,b=(type=='srp'?142:n==1?140:i*224+141)+y0;if(a<y0+H)P(k.cyl(20*u,.012,BK),x0+6,a,.046);if(b<y0+H)P(k.cyl(20*u,.012,BK),x0+1616,b,.046)}
 const pink=(a,b,c,d)=>P(k.rbox((c-a)*u,(d-b)*u,.006,.02,PK,0),(a+c)/2,(b+d)/2,.05),rgt=x0+1530;
 const din=(id,x,y,pad=1)=>{const q=new T.Group;if(pad)q.add(k.box(90*u,90*u,.006,GR));put(q,k.rbox(78*u,78*u,.07,.01,WH),0,0,.004);put(q,k.ring(27*u,18*u,.3,CH),0,0,.07);put(q,k.cyl(18*u,.05,BK),0,0,.07);put(q,k.cyl(4*u,.2,AU,{seg:8}),0,0,.07);if(id)k.part(id,q,{zoom:4,n:[0,0,1]});P(q,x,y,.05);return q};
 const row=(id,L)=>{const q=new T.Group;for(const [x,y] of L){const d=din(0,x,y);g.remove(d);put(q,d,X(x)-X(L[0][0]),Y(y)-Y(L[0][1]),0)}P(q,L[0][0],L[0][1],.05);k.part(id,q,{zoom:7,n:[0,0,1]})};
 const thumb=(x,y)=>{const q=new T.Group;q.add(k.knob(41*u,.18,{m:'#3b3e41',n:22,mark:0}));put(q,k.box(60*u,12*u,.012,BK),0,0,.18).rotation.z=1.1;P(q,x,y,.05);k.part('b-scr',q,{zoom:5,n:[0,0,1]})};
 const lamp=(id,x,y,c='#5d6365')=>part(id,k.cyl(11*u,.02,c,{seg:16}),x,y,{z:.056,zoom:3});
 const sfp=(x,y,w=190,dn=0)=>{const q=new T.Group;q.add(k.frame(w*u,130*u,.12,.02,.02,WH));q.add(k.box(w*u-.04,124*u,.03,'#4d5356'));put(q,k.rbox(140*u,62*u,.05,.02,'#1c1c5a'),0,26*u,.03);put(q,k.box(104*u,30*u,.02,BK),0,24*u,.08);for(let i=0;i<9;i++)put(q,k.box(5*u,18*u,.01,AU),(i-4)*11*u,24*u,.1);for(const s of [-1,1])put(q,k.box(44*u,34*u,.05,WH),s*w*.33*u,-40*u,.05);return P(q,x,y,.05)};
 const sfps=(id,x,y)=>{P(k.rbox(316*u,148*u,.008,.03,GR,0),x-1,y-3,.05);for(const a of [-124,124])for(const b of [-36,38])P(cross(24*u),x+a,y+b,.05);const q=sfp(x,y);k.part(id,q,{zoom:4,n:[0,0,1]})};
 const rj=(id,x,y,w,m)=>{const q=new T.Group;q.add(k.box(w*u,206*u,.5,WH));put(q,k.box(120*u,160*u,.012,BK),(w>212?24:30)*u,0,.5);put(q,k.box(60*u,152*u,.02,m),5*u,0,.505);for(let i=0;i<8;i++)put(q,k.box(34*u,5*u,.012,AU),-12*u,(i-3.5)*13*u,.525);put(q,k.box(40*u,80*u,.02,m=='#111314'?'#111314':'#1d5a2a'),58*u,0,.505);for(const s of [-1,1])put(q,k.box(24*u,40*u,.03,CH),66*u,s*62*u,.5);P(q,x,y,.0);k.part(id,q,{zoom:5,n:[0,0,1]})};
 const hdmi=(x,y)=>{const q=new T.Group,W=194*u,h=84*u,s=[[-W/2,h/2],[-W/2,-h*.1],[-W*.36,-h/2],[W*.36,-h/2],[W/2,-h*.1],[W/2,h/2]];q.add(k.plate(s,.1,CH,.006));put(q,k.plate(s.map(([a,b])=>[a*.9,b*.8]),.012,BK,.001),0,0,.098);put(q,k.box(120*u,14*u,.02,'#d9dcdb'),0,4*u,.108);put(q,k.box(110*u,5*u,.01,AU),0,4*u,.126);return P(q,x,y,.05)};
 const two=(id,mk)=>{const q=mk();for(const a of q)k.part(id,a,{zoom:5,n:[0,0,1]})};
 if(type=='out2'){pink(98,80,rgt,266);pink(560,266,rgt,366);pink(545,280,670,505);pink(975,300,rgt,505);
  for(const [x,s] of [[137,'1'],[251,'2']]){din('q-fbi',x,222);vt(s,x+3,160,.08);lamp('q-fbl',x,122,GN)}tx('FLEXBRIDGE IN',208,96);
  for(const [x,s] of [[431,'1'],[542,'2']]){din('q-sdi',x,231);vt(s,x-9,166,.08)}tx('SDI OUT',478,119,.075);vt('ETH',197,214,.06);vt('RS-422',487,206,.06);
  rj('q-eth',204,386,212,'#c9cdce');rj('q-422',430,387,216,'#111314');
  P(k.rbox(444*u,150*u,.008,.04,'#7fa889',0),838,215,.05);for(const y of [177,251])P(cross(25*u),652,y);const a=sfp(772,215,186),b=sfp(960,215,186);k.part('q-sfp',a,{zoom:5,n:[0,0,1]});k.part('q-sfp',b,{zoom:5,n:[0,0,1]});tx('SFP 1',768,99);tx('SFP 2',949,99);for(const [x,s] of [[735,'1'],[816,'2'],[917,'1'],[998,'2']]){lamp('q-sfl',x,121);vt(s,x-42,122,.07)}
  for(const [x,s] of [[748,'1'],[895,'2']]){const q=new T.Group;q.add(k.box(134*u,72*u,.35,'#3c3f41'));put(q,k.box(134*u,40*u,.2,'#3c3f41'),0,54*u,0);for(let i=-1;i<2;i++)put(q,k.cyl(7*u,.012,AU),i*45*u,8*u,.35);P(q,x,446,.05);k.part('q-aud',q,{zoom:4,n:[0,0,1]});vt(s,x-74,351,.07);['L','G','R'].forEach((c,i)=>tx(c,x-46+i*38,351,.06))}tx('ANALOG AUDIO OUT',811,320,.078);
  P(k.rbox(484*u,108*u,.008,.05,'#7fa889',0),1321,195,.05);two('q-mv',()=>[hdmi(1186,193),hdmi(1453,193)]);for(const y of [177,252])P(cross(28*u),1321,y);tx('MV OUT 1',1189,123,.075);tx('MV OUT 2',1449,123,.075);tx('KMX-3901-OUT-D-3DRP',1416,96,.065);
  for(const x of [1186,1454]){P(k.cyl(46*u,.01,'#7fa889'),x,321);P(k.cyl(37*u,.25,CH,{seg:6}),x,321);P(k.cyl(19*u,.02,BK),x,321,.295)}thumb(1630,360)}
 if(type=='srp'){pink(94,708,596,805);pink(176,805,380,910);pink(576,805,596,910);pink(818,704,1046,766);for(const [x,s] of [[134,'1'],[247,'2']]){din('q-fbi',x,850);vt(s,x+4,793,.075);lamp('q-fbl',x,749,GN)}tx('FLEXBRIDGE IN',201,774);for(const [x,s] of [[421,'1'],[531,'2']]){din('q-sdi',x,860);vt(s,x+4,799,.075)}tx('SDI OUT',479,768,.075);tx('KMX-3901-OUT-D-3+SRP',432,722,.063);vt('ETH',581,778,.066);
  rj('q-eth',707,809,214,'#c9cdce');const a=sfp(922,834,186);k.part('q-sfp',a,{zoom:4,n:[0,0,1]});tx('SFP',923,721);for(const [x,s] of [[881,'1'],[962,'2']]){lamp('q-sfl',x,750);vt(s,x-38,752,.07)}{const t=k.plate([[-23*u,-22*u],[23*u,-22*u],[0,26*u]],.006,'#c9a100',.001);P(t,1003,737,.056);tx('✶',1003,741,.05)}
  two('q-mv',()=>[hdmi(1181,818),hdmi(1447,818)]);{const q=new T.Group,s=k.shape([[1046,914],[1046,780],[1076,701],[1250,701],[1250,686],[1376,686],[1376,701],[1550,701],[1572,730],[1572,775],[1607,800],[1607,914]].reverse().map(([x,y])=>[X(x),Y(y)]));for(const x of [1181,1447]){const p=new T.Path;p.moveTo(X(x-70),Y(778));p.lineTo(X(x+70),Y(778));p.absarc(X(x),Y(814),70*u,0,-Math.PI,true);p.lineTo(X(x-70),Y(778));s.holes.push(p)}q.add(k.ext(s,.04,ST,.006));put(q,cross(28*u),X(1313),Y(720),.04);put(q,k.box(560*u,20*u,.3,ST),X(1326),Y(906),-.12);put(g,q,0,0,.17);tx('MV OUT 1',1157,736,.08).position.z=.225;tx('MV OUT 2',1476,736,.08).position.z=.225;k.part('q-hold',q,{zoom:6,n:[0,0,1],at:[X(1313),Y(720),.06]})}thumb(1622,765)}
 const IN={in8:{fb:[[332,'A2',259],[656,'A1',582]],r1:573,e:[997,452],x8:[997,452],s1:[1201,434],abt:[1471,250],ref:[1471,573],ltc:[1190,656],scr:[135,582]},in16:{fb:[[712,'A2',637],[931,'A1',855]],r1:848,x8:[998,683],r2:524,x16:[998,357],s1:[1202,708],abt:[1473,524],ref:[1473,848],ltc:[1191,930],scr:[409,857]},inq:{fb:[[215,'B2',142],[434,'B1',361],[662,'A2',588],[881,'A1',806]],r1:798,x8:[1000,632],r2:474,x16:[1000,308],s1:[1203,660],s2:[1203,436],abt:[1476,474],ref:[1476,798],ltc:[1192,881],scr:[134,583,1031]},m3d:{fb:[[723,'A2',650],[943,'A1',868]],s1:[1200,722],abt:[1473,496],ref:[1473,723],ltc:[1473,943],scr:[420,869],m3:897},m3q:{fb:[[231,'B2',158],[452,'B1',380],[682,'A2',608],[902,'A1',828]],s1:[1202,680],s2:[1202,453],abt:[1477,452],ref:[1477,682],ltc:[1477,902],scr:[150,603,1055],m3:856}}[type];
 if(IN){pink(x0+40,y0+6,rgt,y0+H-6);const a=type[0]=='m'?-6:0;bar(115+a,(IN.fb[0][2]+IN.fb[IN.fb.length-1][2])/2-10,9,IN.fb[IN.fb.length-1][2]-IN.fb[0][2]+30);
  for(const [y,n,l] of IN.fb){din('q-fbi',143+a,y);din('q-fbo',250+a,y);tx('IN '+n,168+a,l+3,.07);tx('OUT '+n,252+a,y+62,.07);lamp('q-fbl',115+a,l,GN)}
  const fy=IN.fb[0][2];if(type=='in8')tx('FLEXBRIDGE',187,167);else if(type=='in16')vt('FLEXBRIDGE',117,432,.07);else{const y=type=='m3d'?577:118;bar(212+a,y,200,8);tx('FLEXBRIDGE',410+a,y+1)}
  const nums=(y,s,l)=>{const L=[0,1,2,3,4,5,6].map(i=>[356+i*107,y]);L.push(l);row('q-in',L);for(let i=0;i<7;i++)vt(''+(s+i),363+i*106,y-68,.08);vt(''+(s+7),l[0]+2,l[1]-70,.08);const by=y-(type=='in8'?99:103);bar(465,by,275,8);bar(865,by,150,8);bar(938,by-43,8,86);tx('3G/HD/SD IN',693,by,.052)};
  if(IN.r1)nums(IN.r1,1,IN.x8);if(IN.r2)nums(IN.r2,9,IN.x16);
  if(IN.s2){sfps('q-sfp',...IN.s2);tx('SFP 2',IN.s2[0]-4,IN.s2[1]-120)}sfps('q-sfp',...IN.s1);tx(type=='in8'||type=='in16'?'SFP':'SFP 1',IN.s1[0]-14,IN.s1[1]-120);for(const s of [IN.s1,IN.s2])if(s){vt('1',s[0]-50,s[1]-93,.07);vt('2',s[0]+38,s[1]-93,.07)}
  din('q-abt',...IN.abt);vt('ABT / MADI IN',IN.abt[0]-66,IN.abt[1],.068);din('q-ref',...IN.ref);vt('REF IN',IN.ref[0]-66,IN.ref[1],.068);din('q-ltc',...IN.ltc);vt('LTC IN',IN.ltc[0]-64,IN.ltc[1],.068);
  if(IN.m3){const q=new T.Group,U=IN.m3;q.add(k.rbox(1040*u,98*u,.35,.01,'#4c5052'));for(let i=0;i<16;i++){const c=put(q,k.ring(25*u,17*u,.05,BK),(-420+i*56)*u,(i%2?11:-13)*u,.35);put(q,k.cyl(17*u,.012,CH),(-420+i*56)*u,(i%2?11:-13)*u,.35);put(q,k.cyl(4*u,.02,AU,{seg:8}),(-420+i*56)*u,(i%2?11:-13)*u,.36)}for(const s of [-1,1])put(q,k.cyl(15*u,.012,GR),s*487*u,0,.35);P(q,837,U,.05);k.part('q-m3',q,{zoom:7,n:[0,0,1]});tx('M3 IN',844,U-79,.085)}
  tx({in8:'KMX-3901-IN-8-D-3TRP',in16:'KMX-3901-IN-16-D-3QRP',inq:'KMX-3901-IN-16-Q-3PRP',m3d:'KMX-3901-IN-M3-D-3QRP',m3q:'KMX-3901-IN-M3-Q-3PRP'}[type],1410,y0+30,.062);for(const y of IN.scr)thumb(1631,y)}
 return g}

/* ================= cards: front edge at z=0, top edge at y=0, main side on +x ================= */
const C=v=>-v*.2/30;/* drawing pixels on the front edge to units */
function card(type,fr){const g=new T.Group,B=new T.Group,side=(p,d,m)=>{const o=k.plate(p.map(([a,b])=>[mm(a),-mm(b)]),d,m,.004);o.rotation.y=Math.PI/2;return o},at=(o,x,y,z)=>put(B,o,x,-mm(y),-mm(z)),chip=(z,y,w,h,d=.12)=>at(k.box(d,mm(h),mm(w),IC),.055+d/2,y,z+w/2);
 const inp=type=='in',part=(id,o,x,y,z,opt)=>{put(g,o,x,y,-mm(z));k.part(id,o,{zoom:3.4,az:0,el:.06,n:[.8,0,.6],...opt,...(fr&&{az:fr*(opt?.n?.[0]<0?-1:1),el:.1,n:[0,0,1]})});return o};
 B.add(side(inp?[[0,6],[8,3],[8,0],[310,0],[310,22],[304,22],[304,52],[242,60],[242,118],[0,118]]:[[0,6],[8,3],[8,0],[240,0],[240,8],[313,8],[313,30],[256,36],[245,36],[245,118],[0,118]],.05,PCB));
 const lp=(z,y,c)=>{const q=new T.Group;q.add(k.box(.05,.1,.07,'#c9cdce'));put(q,led(c,.032),0,0,.035);return [q,z,y]};
 const lamp=(id,z,y,c,s=1)=>{const [q]=lp(0,0,c);return part(id,q,s>0?.075:-.025,C(y),z,s>0?{}:{n:[-.8,0,.6]})};
 const blow=(z,y,out,ang)=>{const q=new T.Group;put(q,k.cyl(mm(25),.28,'#6e7577'),0,0,0);put(q,k.cyl(mm(25),.03,WH),0,0,.28);put(q,k.box(mm(out),mm(42),.28,'#6e7577'),mm(out/2),mm(4),.14);put(q,k.box(mm(out),mm(46),.03,WH),mm(out/2),mm(2),.295);put(q,k.cyl(mm(19),.012,BK),0,0,.31);const f=fan(mm(18));put(q,f,0,0,.31);const r=new T.Group;q.rotation.z=ang;r.add(q);r.rotation.y=Math.PI/2;at(r,.06,y,z)};
 /* swivel handle */
 {const q=new T.Group,h=k.plate([[0,0],[0,mm(28.5)],[-.1,mm(28.5)],[-mm(9),mm(18)],[-mm(9),mm(12)],[-mm(3),0]],.12,MG,.01);h.rotation.y=Math.PI/2;h.rotation.order='YXZ';h.scale.x=-1;const r=new T.Group;r.add(h);put(q,r,-.03,-mm(28.5),0);put(q,k.box(.2,mm(28),.04,MG),.03,-mm(14.2),.02);const t=k.text(inp?'KMX-3901-IN':'KMX-3901-OUT',{h:.085,w:600});t.rotation.z=-Math.PI/2;put(q,t,.03,-mm(14.2),.045);put(g,q,0,-mm(5),.02);k.part('k-han',q,{zoom:5,az:fr||0,n:fr?[0,0,1]:[.6,0,.8],at:[.05,-mm(14),.1]})}
 const sel=(y)=>{const q=new T.Group;q.add(k.box(.16,.26,.22,'#c9cdce'));put(q,k.cyl(.05,.2,'#d9dcdb',{seg:16}),0,0,.1);part('k-sel',q,.13,C(y),5,{press:.05})};
 const lab=(s,z,y,x=.06,h=.05)=>{const t=k.text(s,{h});t.rotation.y=x>0?Math.PI/2:-Math.PI/2;put(g,t,x,C(y),-mm(z))};
 if(inp){for(const sd of [1,-1]){const q=new T.Group;for(let i=0;i<8;i++){const [l]=lp(0,0,GN);put(q,l,0,C(i*26.3),0);lab(''+(i+1+(sd<0?8:0)),6,163+i*26.3,sd>0?.056:-.006,.055)}part(sd>0?'i-sdi':'i-sdi2',q,sd>0?.075:-.025,C(163),2.5,{zoom:5,...(sd<0?{n:[-.8,0,.6]}:{}),at:[0,C(92),.05]});lab('SDI IN',6,142,sd>0?.056:-.006)}
  lamp('i-st',2.5,380,GN);lab('STATUS',5,364);sel(442);lab('SELECT',5,404);lamp('i-pw',2.5,470,GN);lab('POWER',5,457);lamp('i-abt',2.5,505,GN);lab('ABT',4,491);lamp('i-ref',2.5,542,GN);lab('REF',4,528);lamp('i-b1',44,430,GN);lamp('i-b2',44,465,RD);
  for(const [z,y,w,h,d] of [[24,8,30,9,.2],[58,8,30,9,.2],[13,30,16,28,.25],[13,62,16,28,.25],[34,28,18,30,.1],[36,66,20,18,.12],[62,66,18,11,.05],[62,78,18,11,.05],[62,90,18,11,.05],[92,98,22,14,.2],[20,100,14,10],[36,104,20,8],[130,10,18,14,.18],[162,14,16,14,.1],[196,12,16,14,.12],[150,30,12,12],[214,20,8,34,.1],[222,16,8,30,.1],[236,20,8,34,.1],[180,36,34,10,.12],[250,64,1,1]])chip(z,y+h/2,w,h,d);for(let i=0;i<5;i++)chip(294,8+i*9,5,5);
  blow(95,45,62,0);blow(172,84,62,0);{const t=k.text('INSTALLED OPTIONS:\nOPT-3GBPS\nOPT-CSX\nOPT-DOLBY\nOPT-LOUDNESS',{h:.075,color:'#111'});t.rotation.y=Math.PI/2;at(t,.385,42,140)}}
 else{const q=new T.Group;q.add(put(q,k.box(.3,.6,.55,CH),0,0,-.28));put(q,k.box(.22,.5,.02,BK),0,0,0);put(q,k.box(.07,.42,.05,'#d9dcdb'),-.04,0,0);part('o-usb',q,.22,C(300),0,{zoom:4});
  lamp('o-st',2.5,380,GN);lab('STATUS',5,364);sel(440);lab('SELECT',5,402);lamp('o-pw',2.5,516,GN);lab('POWER',5,500);{const b=new T.Group;b.add(k.box(.12,.2,.2,'#c9cdce'));const c=k.cyl(.05,.04,BK);c.rotation.y=Math.PI/2;put(b,c,.06,0,0);put(g,b,.11,C(545),-mm(12))}
  /* small upper board with its cover plate */
  const z=v=>-mm(v);{const m=side([[25,15],[71,15],[71,62],[25,62]],.05,PCB);put(B,m,.28,0,0);const pl=side([[30,56],[36,48],[40,33],[62,20],[67,14],[73,17],[74,24],[70,34],[62,44],[46,52],[38,64],[32,64]],.05,ST);put(B,pl,.44,0,0);for(const [a,b] of [[69,20],[35,58]]){const c=cross(mm(3.4));c.rotation.y=Math.PI/2;at(c,.49,b,a)}at(k.box(.03,mm(9),mm(9),IC),.35,22,31);at(k.box(.03,mm(16),mm(16),IC),.35,52,58);at(k.box(.12,mm(44),mm(3),'#3a3f42'),.16,36,24)}
  const l1=lp(0,0,GN)[0],l2=lp(0,0,RD)[0];part('o-sd',l1,.36,C(165),30);part('o-hb',l2,.36,C(190),30);
  for(const [a,y,w,h,d] of [[80,10,30,34,.12],[112,12,12,20,.12],[125,10,12,20,.12],[138,9,12,20,.12],[151,8,12,20,.12],[118,44,28,9,.2],[14,68,16,12,.1],[36,66,14,8],[40,84,26,20,.18],[70,80,22,14],[96,92,20,16],[20,92,10,14,.2],[214,8,6,9,.12],[222,8,6,9,.12],[230,8,6,9,.12],[238,10,14,14,.05],[190,58,10,9],[204,56,10,9],[180,80,22,8]])chip(a,y+h/2,w,h,d);blow(148,72,62,.62);
  }
 k.part(inp?'k-in':'k-out',B,fr?{zoom:10,az:.25,el:.1,n:[0,0,1],at:[0,-mm(60),.1]}:{zoom:15,az:.1,el:.08,n:[1,0,0],at:[.3,-mm(60),-mm(120)]});g.add(B);return g}

/* ================= local control panel (page 38) ================= */
function local(){const s=.1335/30,g=new T.Group,X=p=>(p-650)*s,Y=p=>(388-p)*s,m='#2b2e31',sh=k.shape([[367,307],[661,307],[661,245],[934,245],[934,504],[910,504],[910,532],[775,532],[735,504],[367,504]].reverse().map(([x,y])=>[X(x),Y(y)]));g.add(k.ext(sh,.18,m,.02));
 put(g,k.frame(424*s,180*s,.08,.02,.03,'#3a3e41'),X(588),Y(406),.18);put(g,k.frame(326*s,117*s,.06,17*s,.01,'#15171a'),X(596),Y(405),.18);
 for(const q of [-1,1])put(g,k.rbox(36*s,60*s,.12,.02,'#3a3e41'),X(596+q*188),Y(405),.18);
 const c=k.screen(291*s,82*s,512,(c,w,h,st)=>{c.fillStyle='#4a5a1e';c.fillRect(0,0,w,h);c.fillStyle='#10180a';c.font=`600 ${h*.3}px "DejaVu Sans Mono",Menlo,Consolas,monospace`;c.textBaseline='middle';(st.lcd||['','']).forEach((t,i)=>c.fillText(t.slice(0,16),w*.03,h*(.29+i*.42),w*.94))});const L=new T.Group;L.add(k.box(291*s,82*s,.02,BK));put(L,c,0,0,.022);put(g,L,X(596),Y(405),.19);k.part('l-lcd',L,{zoom:4,n:[0,0,1]});
 for(const [id,x,y] of [['l-ctl',857,287],['l-pl',857,347],['l-esc',834,405],['l-sel',893,405],['l-mi',857,463]]){put(g,k.ring(24*s,16*s,.03,'#3a3e41'),X(x),Y(y),.18);const b=k.cyl(13*s,.1,BK);put(g,b,X(x),Y(y),.18);k.part(id,b,{press:.04,zoom:3.5,n:[0,0,1]})}
 for(const [t,x,y,h] of [['CONTROLLER',775,285,.055],['+',897,347,.09],['–',897,467,.09],['ESC',829,373,.05],['SEL',910,373,.05]])put(g,k.text(t,{h}),X(x),Y(y),.205);put(g,k.box(18*s,14*s,.01,'#5d6365'),X(891),Y(511),.18);return g}

/* ================= loose parts ================= */
if(id=='parts'){
 const A=card('in'),O=card('out');A.rotation.y=O.rotation.y=-Math.PI/2;put(S,A,-15,9.4,0);pill(S,'KMX-3901-IN INPUT CARD',-9.8,10.1,.2,.3);put(S,O,-15,3.6,0);pill(S,'KMX-3901-OUT OUTPUT CARD',-9.8,4.3,.2,.3);
 put(S,local(),-9.8,-2.6,0);pill(S,'CONTROL PANEL OF THE FRAME',-9.8,-1.35,.2,.26);
 for(const [t,x,y] of [['out2',0,8.7],['srp',0,6.55],['in8',0,4.35],['in16',0,1.5],['m3d',5.4,8.1],['inq',5.4,4.3],['m3q',5.4,.5]]){put(S,rear(t),x,y,0)}
 pill(S,'REAR PANELS, ON THEIR SIDE',2.7,10.3,.2,.3);return}

/* ================= doors, traced from page 5 ================= */
const W19=482.6/30;
function door(one){const g=new T.Group,q=482.6/(one?1091:1088)/30,cx=one?864.5:865,cy=one?644:305,X=p=>(p-cx)*q,Y=p=>(cy-p)*q,P=(o,x,y,z)=>put(g,o,X(x),Y(y),z),poly=(L,d,m,z,b=.03)=>{const o=k.plate(L.map(([x,y])=>[X(x),Y(y)]).reverse(),d,m,b);put(g,o,0,0,z);return o};
 const rib=(x,a,b,w=17)=>{P(k.box(w*q,(b-a)*q,.3,PU),x,(a+b)/2,.3)};
 const F=new T.Group,gg=g;g.add(put(g,k.box(W19-.04,(one?96:297)*q,.3,PD),0,Y(one?644:304.5),.15));
 const scr=(x,y,r)=>{const s=new T.Group;s.add(k.cyl(r*1.35*q,.06,PD));put(s,k.knob(r*q,.42,{m:'#141518',n:18,mark:0}),0,0,.05);put(s,k.cyl(r*.42*q,.02,'#3a3e41'),0,0,.47);P(s,x,y,.5);k.part('f-scr',s,{zoom:8,n:[0,0,1]})};
 const pipe=(id,x,y,c)=>{const s=new T.Group;s.add(k.cyl(8*q,.03,BK));put(s,k.cyl(5*q,.05,M(c,{emissive:c,emissiveIntensity:.4})),0,0,0);P(s,x,y,.53);return s};
 const leds=(id,L,c=GN)=>{const s=new T.Group;for(const [x,y] of L){const a=pipe(0,x,y,c);g.remove(a);put(s,a,X(x)-X(L[0][0]),Y(y)-Y(L[0][1]),0)}P(s,L[0][0],L[0][1],.535);k.part(id,s,{zoom:L.length>2?12:7,n:[0,0,1],at:[(X(L[L.length-1][0])-X(L[0][0]))/2,0,.1]})};
 const mir=(x,y,w,h)=>{const e=k.cyl(1,.02,BK);e.scale.set(w/2*q,h/2*q,1);P(e,x,y,.53);P(k.text('Miranda',{h:h*.55*q}),x,y,.56)};
 if(!one){const tL=x=>x<340?212:x>780?160:160+52*Math.pow((780-x)/440,.62),tR=x=>x<955?162:212-50*Math.pow((1405-x)/450,2.2),bL=x=>x<335?366:366+82*Math.pow((x-335)/455,1.9),bR=x=>x>1400?368:368+68*Math.pow((1400-x)/485,2);
  const L=[],R=[];for(let x=323;x<=785;x+=22)L.push([x,tL(x)]);L.push([805,162],[812,226],[912,226],[918,162],[940,162],[946,205],[944,260],[936,330],[922,390],[907,447],[790,447]);for(let x=785;x>=323;x-=22)L.push([x,bL(x)]);poly(L,.36,PU,.15);
  R.push([946,166]);for(let x=960;x<=1405;x+=22)R.push([x,tR(x)]);R.push([1405,212],[1405,368]);for(let x=1400;x>=925;x-=22)R.push([x,bR(x)]);R.push([914,436],[928,390],[941,330],[950,260],[951,205]);poly(R,.36,PU,.17);
  for(let x=377;x<780;x+=23)rib(x,157,tL(x)+6);for(let x=817;x<915;x+=23.5)rib(x,157,230);for(let x=965;x<1360;x+=23.2)rib(x,157,tR(x)+6);for(let x=377;x<785;x+=23.2)rib(x,bL(x)-6,452);for(let x=932;x<1360;x+=23.2)rib(x,bR(x)-6,452);for(const x of [336,355,1375,1395]){rib(x,157,212,10);rib(x,364,452,10)}
  for(const [a,b] of [[366,769],[946,1363]])P(k.box((b-a)*q,24*q,.01,'#c9cdce'),(a+b)/2,304,.52+(a>900?.02:0));
  for(let i=0;i<20;i++)P(k.text(''+(i+1),{h:.075}),i<10?388+39.6*i:968+39.65*(i-10),324,.545);
  leds('f-led',Array.from({length:10},(_,i)=>[388+39.6*i,342]));leds('f-led',Array.from({length:10},(_,i)=>[968+39.65*i,342]));leds('f-cpu',[[923,342]]);
  P(k.text('(DENSITÉ)³',{h:.26}),867,250,.525);mir(1271,244,152,33);scr(345,303,22);scr(1383,303,22)}
 else{poly([[320,597],[372,597],[372,622],[526,622],[526,597],[580,597],[580,672],[500,663],[384,654],[372,672],[345,690],[320,690]],.36,PU,.15);poly([[1150,597],[1203,597],[1203,622],[1356,622],[1356,597],[1409,597],[1409,690],[1385,690],[1350,656],[1220,660],[1150,672]],.36,PU,.15);
  P(k.box(566*q,40*q,.1,PU),865,645,.4);for(let x=587;x<1150;x+=19.7)rib(x,598,691,11);for(let x=380;x<530;x+=24)rib(x,598,623,15);for(let x=1210;x<1360;x+=23.5)rib(x,598,623,15);for(let x=402;x<580;x+=19.7)rib(x,660,691,11);for(let x=1155;x<1350;x+=19.7)rib(x,665,691,11);
  P(k.rbox(130*q,24*q,.05,.04,BK),865,645,.6);P(k.text('DENSITÉ 3+',{h:.22}),865,645,.655);mir(1271,641,152,30);
  for(const [x,y] of [[448,611],[679,621],[679,661],[956,621],[956,661],[1279,611]])P(k.rbox(15*q,17*q,.16,.02,BK),x,y,.48);
  const hi=(id,L)=>{const s=new T.Group;for(const [x,y,n] of L){put(s,k.cyl(5*q,.03,M(GN,{emissive:GN,emissiveIntensity:.4})),X(x)-X(L[0][0]),Y(y)-Y(L[0][1]),0);if(n)P(k.text(n,{h:.085}),x-12,y,.66)}P(s,L[0][0],L[0][1],.64);k.part(id,s,{zoom:6,n:[0,0,1]})};hi('f-cpu',[[448,611]]);hi('f-led',[[679,621,'1'],[679,661,'2']]);hi('f-led',[[956,621,'3'],[956,661,'4']]);hi('f-gpi',[[1279,611]]);scr(338,645,20);scr(1390,645,20)}
 const base=g.children;const D=new T.Group;D.add(g);return D}

const one=id=='fr1'||!!mx,H=mm(one?43.6:132),D=mm(one?300:320),Z=D/2,W=mm(446),t=.05,F=k.group(S,0,0,Z);
put(S,k.box(W,t,D,BD),0,H/2-t/2,0);put(S,k.box(W,t,D,BD),0,-H/2+t/2,0);for(const s of [-1,1])put(S,k.box(t,H-2*t,D,BD),s*(W/2-t/2),0,0);
if(!one)for(const s of [-1,1]){put(S,k.box(.08,H*.5,D*.6,BD),s*(W/2+.03),-H*.02,-D*.12);put(S,k.box(.05,H*.94,.08,PD),s*(W/2+.03),0,-D*.1)}
/* door, with its two guides */
{const d=door(one),q=new T.Group;q.add(d);put(F,q,0,0,.04);k.extra('door',q);k.part('f-door',d,{zoom:22,n:[0,0,1],at:[0,H*.3,.5]})}
/* rack flanges */
{const g=new T.Group;for(const s of [-1,1]){const w=mm(20),o=k.shape([[-w/2,-H/2+.02],[w/2,-H/2+.02],[w/2,H/2-.02],[-w/2,H/2-.02]]);for(const y of [1,-1]){const p=new T.Path;p.absellipse(s*.06,y*(H/2-(one?.22:.24)),.17,.1,0,Math.PI*2);o.holes.push(p)}put(g,k.ext(o,.06,BD,.008),s*(W19/2-w/2),0,-.03);const n=k.ring(.13,.06,.12,CH);put(g,n,s*(W19/2-w/2),one?0:-.1,.0);if(!one)put(g,k.cyl(.15,.06,PD),s*(W19/2-w/2),.42,.02)}put(F,g,0,0,-.03);k.part('f-ear',g,{zoom:14,n:[0,0,1],at:[W19/2-.3,H*.3,0]})}
const R=k.face(null,'right',0,0,-Z),RY=v=>H/2-mm(v);
const gpi=()=>{const g=new T.Group;g.add(k.box(.56,PLn,.05,ST));{const q=new T.Group,w=.4,h=1.75;q.add(k.plate([[-w/2,h/2],[w/2,h/2-.06],[w/2,-h/2+.06],[-w/2,-h/2]],.2,CH,.02));put(q,k.plate([[-w/2+.05,h/2-.06],[w/2-.05,h/2-.11],[w/2-.05,-h/2+.11],[-w/2+.05,-h/2+.06]],.02,BK,.003),0,0,.19);for(let c=0;c<3;c++)for(let i=0;i<15-(c==2?1:0);i++)put(q,k.cyl(.018,.012,AU,{seg:8}),(c-1)*.1,(i-7+(c==1?.5:0))*.1,.21);put(g,q,-.02,-1.05,.05);k.part('g-db',q,{zoom:5,n:[0,0,1]})}put(g,cross(.12),0,1.95,.05);put(g,cross(.12),.12,-1.98,.05);return g};

if(!one){
 const LX=n=>mm(n<11?-211.6+(n-1)*17.57:45.7+(n-11)*17.58),top=H/2-mm(7);
 /* card guides, backplane */
 for(let n=1;n<21;n++){put(F,k.box(.16,.07,D-1.5,PD),LX(n),-H/2+.09,-D/2);put(F,k.box(.07,.05,D-1.5,PD),LX(n),H/2-.08,-D/2)}
 put(S,k.box(W-.2,1.1,.06,PCB),0,H/2-1.1,-Z+2.6);for(let n=1;n<21;n++)put(S,k.box(.18,.62,.25,BK),LX(n),H/2-1.1,-Z+2.75);
 for(const [n,ty] of [[7,'out'],[9,'out'],[13,'in'],[18,'in']])put(F,card(ty,.42),LX(n)-.03,top,-.25);
 /* GPI card in slot 1: only the edge */
 {const g=new T.Group;put(g,k.box(.05,mm(118),6,PCB),0,-mm(59),-3);put(g,k.box(.2,mm(28),.1,MG),.03,-mm(19),0);put(F,g,LX(1),top,-.25);k.part('g-card',g,{zoom:9,n:[0,0,1],at:[0,-mm(30),.1]})}
 /* power supplies */
 for(const [x,pid] of [[-24.3,'p-1'],[16.4,'p-2']]){const g=new T.Group;put(g,k.box(mm(39),H-.24,7,ST),0,0,-3.55);for(const y of [26,56])put(g,fan(mm(14)),0,H/2-mm(y),0);for(const y of [26,56])for(const s of [[-1,1],[1,-1]])put(g,cross(.07),s[0]*mm(16),H/2-mm(y)+s[1]*mm(14),0);
  const br=new T.Group;put(br,k.box(mm(38),.05,.7,ST),0,-H/2+.5,.35);put(br,k.box(.05,1.1,.7,ST),mm(-18),-H/2+1,.35);put(br,k.cyl(.12,.25,CH),0,-H/2+.7,.1);for(const s of [-1,1])put(br,cross(.09),s*mm(11),-H/2+1.35,0);g.add(br);put(F,g,mm(x),0,-1);k.part(pid,g,{zoom:12,n:[0,0,1]})}
 /* back: input panels, fan, output panels, blanks, GPI */
 const pan=(ty,a,b)=>{const p=rear(ty);p.rotation.z=-Math.PI/2;put(R,p,-(LX(a)+LX(b))/2,0,0)};pan('inq',16,20);pan('inq',11,15);pan('out2',9,10);pan('out2',7,8);
 for(let n=2;n<7;n++){const g=new T.Group;g.add(k.box(mm(17.2),PLn,.05,ST));put(g,cross(.11),.05,-1.98,.05);put(R,g,-LX(n),0,0);k.part('b-blk',g,{zoom:9,n:[0,0,1]})}put(R,gpi(),-LX(1),0,0);
 const cx=-mm(-3.8);put(R,k.box(mm(81),H-.12,.05,ST),cx,0,0);
 {const g=new T.Group,s=mm(84);put(g,k.rbox(s,s,.6,.12,'#1d1f21'),0,0,0);put(g,k.cyl(s*.45,.02,BK),0,0,.6);put(g,k.cyl(s*.2,.03,'#33383a'),0,0,.61);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,b=k.box(s*.26,s*.12,.02,'#2b2f32');b.position.set(Math.cos(a)*s*.32,Math.sin(a)*s*.32,.62);b.rotation.set(.4,0,a);g.add(b)}for(const r of [.44,.36,.28,.2,.11])put(g,k.ring(s*r,s*r-.035,.035,CH),0,0,.7);for(const a of [1,3,5,7]){const b=k.box(s*.6,.035,.035,CH);b.position.set(Math.cos(a*Math.PI/4)*s*.36,Math.sin(a*Math.PI/4)*s*.36,.69);b.rotation.z=a*Math.PI/4;g.add(b)}for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]])put(g,cross(.1),a*s*.43,b*s*.43,.66);put(R,g,cx,RY(45),.05);k.part('b-fan',g,{zoom:12,n:[0,0,1]})}
 for(const s of [-1,1]){const g=iec();g.scale.setScalar(.88);g.rotation.z=Math.PI/2;const q=new T.Group;q.add(g);put(q,clip(),0,-.55,0).scale.setScalar(.8);put(R,q,cx+s*mm(28.5),RY(107),.05);k.part(s<0?'b-ac1':'b-ac2',q,{zoom:7,n:[0,0,1]})}
 {const q=new T.Group;for(const y of [.27,-.27]){const j=k.rj45();j.scale.setScalar(.85);put(q,j,0,y,0)}put(R,q,cx+mm(4),RY(105),.05);k.part('b-eth',q,{zoom:6,n:[0,0,1]});const w=new T.Group;w.add(k.box(.32,.3,.25,GR));for(let i=-1;i<2;i++)put(w,k.cyl(.03,.012,BK),i*.09,.02,.25);put(R,w,cx-mm(9),RY(114),.05)}
}else{
 /* inside, from the left: controller with its panel, slots 1 and 2, slots 3 and 4, second power supply */
 const lp=local();put(F,lp,mm(-182),.02,-.45);
 for(const x of [-134,-5,119])put(F,k.box(.05,H-.12,D*.55,ST),mm(x),0,-D*.3);
 const lay=(ty,right,y)=>{const c=card(ty,.12),q=new T.Group;c.rotation.z=-Math.PI/2;q.add(c);if(mx)q.scale.z=.9;put(F,q,mm(right),y,-.35)};for(const [ty,n] of mx||[['out',2],['out',3]])lay(ty,n<3?-9:115,n%2?.52:-.18);
 for(const [a,b] of [[-132,-7],[-3,117]])for(const y of [.46,-.24])for(const x of [a,b])put(F,k.box(.1,.05,D-2,PD),mm(x),y,-D/2);
 {const g=new T.Group;put(g,k.box(mm(96),mm(30),6,ST),0,-.12,-3.2);put(g,k.frame(mm(32),mm(32),.06,.03,.05,ST),mm(26),-.1,-.2);put(g,fan(mm(15)),mm(26),-.1,-.2);const h=k.cable([[-.62,0,-.2],[-.6,0,.5],[-.4,0,.7],[.4,0,.7],[.6,0,.5],[.62,0,-.2]],.07,CH);put(g,h,mm(-20),-.12,0);put(F,g,mm(171),0,-.7);k.part('p-2',g,{zoom:10,n:[0,0,1]})}
 {const g=new T.Group;put(g,k.box(mm(88),.05,5,PCB),0,0,-2.5);put(g,k.box(mm(28),.2,.1,MG),mm(28),.05,0);put(F,g,mm(171),H/2-.16,-.6);k.part('g-card',g,{zoom:9,n:[0,0,1]})}
 /* back */
 const px=.0938/30,CXr=v=>-(-W19/2)-(985-v)*px,CY=v=>(332.5-v)*px;/* page 9; the controller is at the right, seen from the back */
 const N=(o,x,y,z=.05)=>put(R,o,CXr(x),CY(y),z);put(R,k.box(mm(82),H-.1,.05,ST),mm(181),0,0);put(R,k.box(mm(112),H-.1,.05,ST),mm(-166),0,0);
 for(const [x,n] of [[372,1],[546,2]]){const q=new T.Group;q.add(k.frame(172*px,140*px,.06,.02,.01,CH));q.add(k.box(130*px,100*px,.012,BK));for(let i=0;i<10;i++)put(q,k.box(4*px,38*px,.012,AU),(i-4.5)*9*px,-26*px,.012);for(const s of [-1,1])put(q,k.box(40*px,18*px,.02,'#5d6365'),s*56*px,48*px,.03);N(q,x,207);k.part('b-eth',q,{zoom:5,n:[0,0,1]});N(k.text('ETH '+n,{h:.06,color:'#111'}),x+10,291,.056)}
 {const q=new T.Group;q.add(k.box(112*px,64*px,.25,GR));put(q,k.box(80*px,26*px,.2,GR),0,-46*px,0);for(let i=-1;i<2;i++){put(q,k.ring(15*px,8*px,.02,BK),i*37*px,-5*px,.25);put(q,k.cyl(6*px,.03,AU),i*37*px,-5*px,.25)}N(q,694,216);k.part('b-gpi',q,{zoom:4,n:[0,0,1]});N(k.text('GPI',{h:.075,color:'#111'}),694,150,.056);N(k.text('NC G NO',{h:.05,color:'#111'}),694,170,.056)}
 {const q=new T.Group;q.add(k.box(76*px,24*px,.012,BK));put(q,k.box(20*px,14*px,.08,'#d9dcdb'),20*px,0,.01);N(q,720,306);k.part('b-spd',q,{zoom:4,n:[0,0,1]});for(const [s,x,y,h] of [['FULL',716,366,.055],['VAR',740,366,.055],['FAN SPEED',774,352,.055],['100-240V~',716,464,.04],['50/60Hz',738,472,.04],['3.0-1.0A',758,472,.04]]){const e=k.text(s,{h,color:'#111'});e.rotation.z=Math.PI/2;N(e,x,y,.056)}}
 const ac=(id,x,y)=>{const q=new T.Group,i=iec();i.rotation.z=0;q.add(i);put(q,clip(),0,-.36,0);put(R,q,x,y,.05);k.part(id,q,{zoom:6,n:[0,0,1]})};ac('b-ac1',CXr(508),CY(428));ac('b-ac2',-mm(200),-.25);
 for(const [x] of [[139],[-150]]){const g=new T.Group,s=mm(38);g.add(k.rbox(s,s,.35,.06,'#1d1f21'));put(g,k.cyl(s*.45,.012,BK),0,0,.35);const f=fan(s*.44);put(g,f,0,0,.35);for(const [a,b] of [[-1,1],[1,-1]])put(g,cross(.09),a*s*.42,b*s*.42,.35);put(R,g,mm(x),0,.03);k.part('b-fan',g,{zoom:7,n:[0,0,1]})}
 put(R,k.box(mm(34),mm(12),.02,'#5d6365'),-mm(200),mm(14),.05);
 /* rear panels lie flat here: double at slots 1 and 2, single at slot 3, blank at slot 4 */
 if(mx){const g=new T.Group;for(const x of [56.5,-70.5])put(g,k.box(PLn,H-.12,.5,'#6d7275'),mm(x),0,.2);put(g,k.text('CARD CONNECTORS: LAYOUT NOT IN THE MANUAL',{h:.2,color:'#fff'}),mm(-7),0,.46);put(R,g,0,0,0);k.part('q-all',g,{zoom:10,n:[0,0,1]});return}
 const a=rear('out2');put(R,a,mm(56.5),0,0);const b=rear('srp');put(R,b,mm(-70.5),mm(8.7),0);const c=new T.Group;c.add(k.box(PLn,mm(17),.05,ST));put(c,cross(.11),PLn/2-.2,0,.05);put(R,c,mm(-70.5),mm(-9),0);k.part('b-blk',c,{zoom:9,n:[0,0,1]});
}
}
