/* Panasonic BT-LH1850, 3D model. Scale: 1 unit = 45 mm. Built in millimetres.
   Shapes and places are measured on the drawings of the operating instructions (VQT4F03-1): pages 10 to 14.
   Colours and surfaces come from the maker's press photo. x to the right as you look at the screen, y up from the bottom of the body, z towards you, 0 at the front. */
window.LH18_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,GOLD,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,bnc,rj,lz}=t,PI=Math.PI;
 const BODY=rough('#101112','body',{roughness:.62,metalness:.12,envMapIntensity:.4}),STRIP=rough('#0c0d0e','plate',{roughness:.55,metalness:.1,envMapIntensity:.35}),STAND=rough('#08090a','stand',{roughness:.85,metalness:.05,envMapIntensity:.12}),BLK=mt('#070708',{roughness:.6,metalness:.05,envMapIntensity:.3}),KEY=mt('#17191b',{roughness:.5,metalness:.05,envMapIntensity:.45}),SEAM=mt('#020203',{roughness:1,envMapIntensity:0}),SCR=mt('#2b2d31',{roughness:.4,metalness:.75}),W='#e9eceb',NI2=mt('#8a867a',{metalness:.75,roughness:.35,envMapIntensity:.8}),INS=mt('#a9aaa5',{roughness:.6,envMapIntensity:.3}),WHT=mt('#dfe3e4',{roughness:.6}),RUB=mt('#050506',{roughness:.95,envMapIntensity:.1}),PL=mt('#7c7a74',{roughness:.45,metalness:.7,envMapIntensity:.8});
 const led=c=>{const m=mt(c||'#2a2e31',{roughness:.35,metalness:0,envMapIntensity:.4,emissive:'#000000'});m.name='cap';return m};
 const M=new T.Group;M.scale.setScalar(1/45);M.position.set(0,-3.2,.9);k.scene.add(M);
 const lit={},reg=(n,o)=>o.traverse(m=>{if(m.isMesh&&m.material.name=='cap')(lit[n]??=[]).push([m.material,m.material.color.clone()])}),glow=(n,c,e,i)=>{for(const [m,b] of lit[n]||[]){if(c){m.color.set(c).convertSRGBToLinear();m.emissive.set(e).convertSRGBToLinear();m.emissiveIntensity=i}else{m.color.copy(b);m.emissive.set('#000000');m.emissiveIntensity=1}}};
 const part=(id,o,p={})=>k.part(id,o,p),rr=(a,b,c,d,r)=>[[a,b,r],[c,b,r],[c,d,r],[a,d,r]],at=(L,z)=>L.map(([x,y])=>[x,y,z]),out=(i,r=13)=>rc(rr(-239.5+i,i,239.5-i,339-i,r),10);

 /* ================= front ================= */
 const F=-7.8;
 /* screen frame, 7.8 mm in front of the control strip */
 {const o=[[-237,45,3],[237,45,3],[237,336.6,12],[-237,336.6,12]],win=rr(-214.3,62.7,214.3,306.7,2),act=rr(-205.7,68.7,205.7,300.7,.4),s=k.shape(rc(o,10));s.holes.push(new T.Path(rc(win,6).map(p=>new T.Vector2(...p))));k.put(M,k.ext(s,-F,BODY,1.6),0,0,F);
  M.add(skin([at(rc(win,6),-.3),at(rc(act,6),-5.3)].map(q=>[...q].reverse()),mt('#0a0b0c',{roughness:.45,metalness:.1,envMapIntensity:.5}),{ring:true,lim:.6}));
  /* the plate with eight screws around the window */
  const p=k.shape(rc(rr(-235.4,47.6,235.4,318,3),6));p.holes.push(new T.Path(rc(rr(-215.2,61.8,215.2,307.6,2),6).map(q=>new T.Vector2(...q))));k.put(M,k.ext(p,.7,BODY,.12),0,0,-.05);
  const scs=new T.Group;for(const x of [-226.5,-75.6,74.7,225])for(const y of [309.7,57.6]){k.put(scs,k.cyl(4.1,.06,SEAM),x,y,.63);k.put(scs,screw(3.1,SCR,1.2),x,y,.66)}M.add(scs);part('protect',scs,{zoom:24,n:[0,0,1],at:[0,184,0]})}
 /* control strip and body */
 k.put(M,k.ext(k.shape(out(2.8,12)),1,BODY,.3),0,0,F-1);
 M.add(skin([at(out(2.6,12.4),F-.7),at(out(.2),-30),at(out(0),-30.6),at(out(.2),-31.2),at(out(1.2),-43.6),at(out(2.2),-44.3)],BODY,{ring:true,lim:.9,flip:true}));
 const scr=k.screen(411.4,232,1366,(c,w,h,st)=>LH18_DRAW(c,w,h,st&&'D'in st?st.D:{on:true,inp:'SDI1',fmt:'1080/60i',stat:true}));part('screen',k.put(M,G([scr]),0,184.7,-5.2),{zoom:24});
 {const g=G([k.frame(31.4,4.4,.5,.6,2.1,SEAM)],[rb(30.2,3.3,.9,1.6,led('#9fb0b6'),.3),0,0,-.2]);part('tally',k.put(M,g,0,326.6,0),{zoom:9});reg('tally',g)}
 const cx=u=>(u-798)/2.614,cy=v=>23.1+(261-v)/2.614,Z=F+.35,put=(o,u,v,z=Z)=>k.put(M,o,cx(u),cy(v),z);
 {const o=rc([[-171.3,7.5,2],[170.8,7.5,2],[170.8,44,.5],[-171.3,44,.5]]);k.put(M,k.ext(k.shape(o),.4,STRIP,.1),0,0,F-.05);k.put(M,k.cyl(1.4,.05,SEAM),0,42.6,Z+.01)}
 const lab=(s,u,v,h=1.75,o)=>put(tx(s,h*1.3,{color:W,...o}),u,v,Z+.05),hl=(a,b,v)=>put(rect((b-a)/2.614,.28,.04,WHT),(a+b)/2,v,Z+.01),vl=(u,a,b)=>put(rect(.28,(b-a)/2.614,.04,WHT),u,(a+b)/2,Z+.01),lamp=(n,id,u)=>{const l=G([k.ring(1.35,1.05,.3,SEAM)],[k.cyl(1.05,.4,led())]);part(id,put(l,u,225),{zoom:7});reg(n,l)};
 {const g=new T.Group;for(let i=0;i<7;i++)for(let j=0;j<7;j++)k.put(g,k.cyl(1.05,.05,SEAM,{seg:14}),(i-3)*3.3,(j-3)*3.3,.04);k.put(g,rb(24,24,.03,.5,BODY,0),0,0,0);part('speaker',put(g,280,262,F+.32),{zoom:9})}
 {const g=G([k.ring(3.7,2.9,.5,mt('#33363a',{roughness:.4,metalness:.6}))],[k.ring(2.9,1.75,.3,BLK)],[k.cyl(1.75,.1,DEEP)]);part('phones',put(g,390,261),{zoom:7});lab('HEADPHONES',390,238,1.75)}
 {const g=G([k.frame(14.6,14.2,.6,1,2.2,SEAM)],[rb(11.8,11.2,4.4,1.5,KEY,.5)]);part('power',put(g,477,261),{press:1.4,zoom:8});lamp('power','pled',477);const s=G([k.ring(1.15,.85,.05,WHT)],[rect(.55,.9,.07,STRIP),0,.95],[rect(.26,1.1,.09,WHT),0,.85]);put(s,470.5,236.5,Z+.02);lab('/I',480,236.5,1.9)}
 const key=(id,u,p={})=>part(id,put(G([k.frame(10.7,10.7,.4,.7,1.4,SEAM)],[rb(8.8,8.8,3.4,1,KEY,.35)]),u,261),{press:1.1,zoom:7,...p});
 [['in1',581,'VIDEO'],['in2',625,'SDI 1'],['in3',669,'SDI 2'],['in4',714,'HDMI'],['in5',758,'DVI-I']].forEach(([id,u,s],i)=>{key(id,u);lamp('in'+i,'inled',u);lab(s,u,238)});
 lab('INPUT SELECT',669,287);hl(580,633,287);hl(705,758,287);vl(580,279,287);vl(758,279,287);
 [837,881,925,969,1014].forEach((u,i)=>{key('f'+(i+1),u);lab(i+1,u,238,1.9)});lab('FUNCTION',925,287);hl(837,896,287);hl(954,1014,287);vl(837,279,287);vl(1014,279,287);
 key('menu',1093);lab('MENU',1093,238);key('ret',1197);lab('RETURN',1197,238);lab('VOLUME',1197,287);lab('PICTURE',1145,287);hl(1110,1176,238);vl(1145,238,244);
 {const g=G([k.ring(6.1,5.4,.5,SEAM)],[lz([[5.2,0],[5.2,6.6],[4.8,7.3],[.001,7.3]],KEY,.8)]);for(let q=0;q<30;q++){const a=q/30*2*PI,b=k.box(.35,.45,5.8,KEY);b.rotation.z=a;k.put(g,b,Math.cos(a)*5.25,Math.sin(a)*5.25,3.6)}part('knob',put(g,1145,261),{press:.7,zoom:7})}
 k.put(M,tx('BT-LH1850',2.3,{color:W}),217,14,F+.4);

 /* ================= rear ================= */
 const R=new T.Group;R.rotation.y=PI;M.add(R);const rx=u=>(u-853)/3.266,ry=v=>(1071-v)/3.266,ad=(o,u,v,z)=>k.put(R,o,rx(u),ry(v),z),rp=(id,o,p={})=>k.part(id,o,{n:[0,0,1],zoom:9,...p}),B=76.5,Q=L=>L.map(([u,v,r])=>[rx(u),ry(v),r]).reverse(),box=(a,b,c,d,r)=>rc(rr(rx(a),ry(d),rx(c),ry(b),r),10);
 const f0=out(2.2),f1=rc(rr(-218.6,3.2,218.6,337,9),10),f2=rc(rr(-201.6,46,201.6,331,7),10),f3=rc(rr(-200,47.6,200,329.6,6),10),bay=box(443,544,1264,888,8),bay1=box(478,578,1230,853,6),pw=rc(rr(rx(1300),ry(871),rx(1421),ry(573),1),10);
 k.put(R,k.ext(k.shape(out(2.6)),1,BODY,0),0,0,44);R.add(skin([at(f0,44.3),at(f1,45),at(f2,74.8),at(f3,B)],BODY,{ring:true,lim:.86}));
 {const s=k.shape(f3);for(const h of [bay,pw])s.holes.push(new T.Path(h.map(p=>new T.Vector2(...p))));k.put(R,k.mesh(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),BODY),0,0,B-.05)}
 const P=B-15,C=P+.35;R.add(skin([at(bay,B),at(bay1,B-7),at(bay1,P-.4)],BODY,{ring:true,lim:.7,flip:true}));k.put(R,k.ext(k.shape(box(470,570,1238,861,5)),1,BODY,0),0,0,P-1.5);
 R.add(skin([at(pw,B),at(pw,B-9)],BODY,{ring:true,lim:.7,flip:true}));k.put(R,k.ext(k.shape(pw),1,STRIP,0),0,0,B-9.6);
 /* louvres in the slope at the bottom, and the block in the middle that holds the stand */
 const th=Math.atan2(29.8,42.8);for(const s of [-1,1])for(let i=0;i<7;i++){const v=938+i*18,y=ry(v),z=45+(y-3.2)*29.8/42.8,o=195+i*1.9,a=76.8,w=o-a,g=k.box(w,3.6,1.6,BODY),d=k.box(w,1.9,.2,SEAM);g.rotation.x=th;d.rotation.x=th;k.put(R,g,s*(a+w/2),y,z+.5);k.put(R,d,s*(a+w/2),y-2.3,z-1.45)}
 {const b=rb(142,46.5,32,2.2,BODY,1);k.put(R,b,0,24,B-32);const c=rb(72,35,.7,5,BODY,.3);const g=new T.Group;k.put(g,c,0,0,0);k.put(g,k.frame(64,26,.25,.5,2,SEAM),0,.2,.7);for(const [x,y] of [[-25,6.6],[24.6,6.6],[-13.2,-8.4],[12.8,-8.4]]){k.put(g,k.cyl(4.6,.1,SEAM),x,y,.7);k.put(g,screw(3.9,SCR,1.6),x,y,.8)}for(const s of [-1,1])for(const q of [0,4]){const l=k.box(.5,12-q*.6,.3,SEAM);l.rotation.z=-s*.72;k.put(g,l,s*(26.4-q),-5.5-q*.6,.75)}rp('tilt',k.put(R,g,0,ry(980),B),{zoom:10})}
 for(const u of [112,1594])for(const v of [21,523,1025]){k.put(R,G([k.ring(6.4,4.4,1.6,BODY)],[k.cyl(4.4,.4,SEAM)],[screw(3.9,SCR,1.2),0,0,.3]),rx(u),ry(v),45)}
 for(const u of [559,1147])ad(G([rb(18.6,20.5,.8,3,BODY,.3),0,1.6,0],[k.frame(9.6,9.6,.3,.5,2.4,SEAM),0,0,.8],[screw(4,SCR,1.2),0,0,.8]),u,21,B-.1);
 {const g=new T.Group;const bl=(u0,v0,n)=>{for(let i=0;i<n;i++)for(let j=0;j<5;j++)k.put(g,rb(17,3.8,.06,.8,SEAM,0),rx(u0+j*60.4),ry(v0+i*16.85),0)};bl(323,76,18);bl(323,413,6);bl(732,76,4);R.add(g);g.position.z=B-.02;rp('vents',g,{zoom:14,at:[rx(560),ry(270),0]})}
 ad(rb(95.5,90.5,.35,2.4,mt('#1b1c1e',{roughness:.5,envMapIntensity:.4}),.1),1272.5,220,B-.02);
 for(const u of [690,1016])for(const v of [169,495])rp('vesa',ad(G([k.ring(3.6,2.35,.5,SCR)],[k.cyl(2.35,.08,DEEP)]),u,v,B),{zoom:15});

 /* socket plate */
 k.put(R,k.ext(k.shape(rc([[494,590,2],[858,590,1],[858,622,6],[932,622,6],[932,590,1],[1210,590,2],[1210,777,2],[1172,777,3],[1172,839,2],[531,839,2],[531,777,3],[494,777,2]].map(([u,v,r])=>[rx(u),ry(v),r]).reverse())),.9,mt('#050506',{roughness:.5,metalness:.1,envMapIntensity:.35}),.2),0,0,P-.6);
 for(const [u,v] of [[913,603],[1193,833]])ad(G([k.cyl(4.2,.4,BODY)],[screw(3.6,SCR,1.3),0,0,.3]),u,v,P-.4);
 const lr=(s,u,v,h=2.4)=>ad(tx(s,h*1.3,{color:W}),u,v,C+.06),wl=(s,u,v,w,h=4,q=2.7)=>ad(G([rect(w,h,.05,WHT)],[tx(s,q*1.3,{color:'#0a0b0c'}),0,0,.07]),u,v,C+.02),U=u=>494+(u-113)*.5946,V=v=>590+(v-133)*.5946;
 wl('DVI-I',U(298),V(174),46.4);wl('SDI',U(312),V(314),40.4);wl('VIDEO',U(592),V(316),16);wl('AUDIO',U(803),V(390),29.3);wl('RS-485',U(965),V(197),18.4,4,2.5);wl('GPI',U(1151),V(196),23.8);wl('RS-232C',U(1151),V(499),23.8);
 lr('HDMI',U(517),V(176));lr('1',U(300),V(340));lr('2',U(316),V(340));lr('IN',U(181),V(380));lr('IN',U(523),V(377));lr('OUT',U(511),V(475),2.2);lr('IN',U(702),V(473),2.2);lr('R',U(764),V(417),2.2);lr('L',U(841),V(417),2.2);lr('IN',U(965),V(224),2.2);lr('OUT',U(965),V(363),2.2);
 lr('SWITCHED',U(361),V(484),2.1);lr('OUT',U(361),V(510),2.1);ad(k.frame(43.8,13.8,.05,.3,1,WHT),U(305),V(497),C+.02);
 const lug=(pts,sc)=>{const s=k.shape(rc(pts,12));k.put(R,k.ext(s,.8,PL,.15),0,0,C);for(const [u,v] of sc)ad(screw(2.5,SCR,1.2),U(u),V(v),C+.8)},pill=(u,a,b)=>rr(rx(U(u))-8.9,ry(V(b))-8.6,rx(U(u))+8.9,ry(V(a))+8.6,8.8);
 lug(pill(249,380,479),[[221,430],[276,430]]);lug([[rx(U(370))-8.9,ry(V(451)),3],[rx(U(370))+8.9,ry(V(451)),3],[rx(U(370))+8.9,ry(V(380))+8.6,8.8],[rx(U(370))-8.9,ry(V(380))+8.6,8.8]],[[342,430],[397,430]]);lug(pill(589,380,479),[[561,430],[615,430]]);
 const sock=(id,u,v,d)=>{const o=bnc(d,12.6);o.traverse(m=>{if(m.material===NI)m.material=NI2;if(m.material===WH)m.material=INS});return rp(id,ad(o,U(u),V(v),C+.6),{zoom:7})};
 sock('sdi1',249,380,1);sock('sdi2',370,380,1);sock('sdiout',249,479,1);sock('vin',589,380);sock('vout',589,479);
 {const g=G([plate(rr(-23.2,-9.1,23.2,9.1,2.4),.8,PL,.2)],[k.frame(42,13.6,.2,.4,2,SEAM),0,0,.8],[holed(rc(rr(-12.6,-4.4,12.6,4.4,1.4)),[rr(-11.8,-3.6,11.8,3.6,1.2)],4.4,PL),0,0,.8],[rb(23.2,6.8,3.4,1,mt('#c9c9c4',{roughness:.6}),.1),0,0,.8]);for(let i=0;i<8;i++)for(let j=0;j<3;j++)k.put(g,k.box(1,1,.1,'#0a0a0b'),-3.6+i*1.9,(j-1)*1.9,4.26);k.put(g,k.box(4.4,.5,.1,'#0a0a0b'),-8.6,0,4.26);k.put(g,k.box(.5,3.8,.1,'#0a0a0b'),-8.6,0,4.26);for(const x of [-1,1])for(const y of [-1,1])k.put(g,k.box(.8,.8,.1,'#0a0a0b'),-8.6+x*1.5,y*1.4,4.26);for(const s of [-1,1])k.put(g,G([k.cyl(2.9,3.4,STEEL,{seg:6})],[k.cyl(1.4,.08,DEEP),0,0,3.4]),s*16.2,0,.8);rp('dvi',ad(g,U(298),V(242),C),{zoom:8})}
 {const g=G([plate([[-11.6,-8.3,1],[-5.4,-8.3,1],[-5.4,-15,5.2],[5.4,-15,5.2],[5.4,-8.3,1],[11.6,-8.3,1],[11.6,7.3,1],[-11.6,7.3,1]],.8,PL,.2)],[t.hdmi(16,6.6),0,0,.8],[screw(2.6,SCR,1.2),0,-9.4,.8]);rp('hdmi',ad(g,U(517),V(238),C),{zoom:7})}
 {lug([[rx(U(727)),ry(V(475))-3,8],[rx(U(780)),ry(V(520)),3],[rx(U(801)),ry(V(536)),5],[rx(U(822)),ry(V(520)),3],[rx(U(877)),ry(V(475))-3,8],[rx(U(877)),ry(V(431)),9],[rx(U(727)),ry(V(431)),9]],[[801,514]]);const rca=c=>G([k.ring(6,4.3,1.4,PL)],[k.ring(4.15,3.1,8.4,NI)],[k.cyl(3.1,7,mt(c,{roughness:.5}))],[k.cyl(1.6,.08,DEEP),0,0,7]);rp('audior',ad(rca('#a5231c'),U(765),V(475),C+.8),{zoom:7});rp('audiol',ad(rca('#e6e6e0'),U(839),V(475),C+.8),{zoom:7})}
 for(const [id,v] of [['rs485in',292],['rs485out',429]]){const j=rj(16.6,16.6);j.rotation.z=-PI/2;rp(id,ad(G([k.frame(19,19,.4,.5,1,PL)],[j,0,0,.1]),U(966),V(v),C),{zoom:7})}
 const dsub=()=>{const w=17,g=G([plate([[-16.9,-4.6,5],[-11.8,-4.8,1],[-11.8,-9.9,1],[11.8,-9.9,1],[11.8,-4.8,1],[16.9,-4.6,5],[16.9,4.6,5],[11.8,4.8,1],[11.8,9.9,1],[-11.8,9.9,1],[-11.8,4.8,1],[-16.9,4.6,5]],.8,PL,.2)]),o=[[-w/2,4.3,1.6],[w/2,4.3,1.6],[w/2-1.6,-4.3,1.6],[-w/2+1.6,-4.3,1.6]],i=o.map(([x,y,r])=>[x*.93,y*.86,r]);k.put(g,holed(o,[i],4.6,PL),0,0,.7);k.put(g,k.ext(k.shape(rc(i)),3.9,BLK,.05),0,0,.7);
  [[5,1.4],[4,-1.4]].forEach(([n,y])=>{for(let j=0;j<n;j++)k.put(g,k.cyl(.6,.06,SEAM,{seg:14}),((n-1)/2-j)*2.77,y,4.66)});for(const s of [-1,1])k.put(g,G([k.cyl(2.6,4.4,STEEL,{seg:6})],[k.cyl(1.2,.08,DEEP),0,0,4.4]),s*12.5,0,.8);return g};
 rp('gpi',ad(dsub(),U(1151),V(292),C),{zoom:8});rp('rs232',ad(dsub(),U(1151),V(429),C),{zoom:8});

 /* power: the module, with the sliding cover up or down */
 const D=B-8.6;ad(rb(24.8,67.6,2,1.6,BLK,.4),1355,708.5,D);const mod=D+2,CV=mt('#1b1d1f',{roughness:.5,metalness:.1,envMapIntensity:.6}),cover=()=>{const g=G([rb(20.4,22,2.4,1.6,CV,.4)]);for(const y of [4.9,-4.8])k.put(g,G([k.frame(16.4,7.9,.7,.8,1.2,CV)],[rb(15,6.5,.06,1,BLK,0)]),0,y,2.4);return g};
 const acin=G([k.frame(21.6,29.4,1.8,1.4,2.4,BLK)],[plate([[-7.4,11.6,1],[4.4,11.6,1],[7.6,8.4,1],[7.6,-8.4,1],[4.4,-11.6,1],[-7.4,-11.6,1]],.3,SEAM,.02)]);for(const [x,y] of [[-2.4,7.5],[2.4,0],[-2.4,-7.5]])k.put(acin,k.box(4.8,1.8,5,STEEL),x,y,.6);
 {const g=new T.Group;R.add(g);const c=ad(cover(),1355,641,mod);g.add(c);rp('cover',c,{zoom:8});ad(acin,1355,766,mod);g.add(acin);rp('acin',acin,{zoom:8});k.extra('dc',g,true);
  const h=new T.Group;R.add(h);const x=G([rb(24,24,.9,2,BLK,.2)],[k.ring(9.4,8.4,2.4,SIL),0,0,.6],[k.cyl(8.4,.15,DEEP),0,0,.8]);for(const [a,b] of [[-5.2,-1.4],[-2.7,-4.4],[2.4,-4.4],[5.3,-.9]])k.put(x,k.cyl(1,2,STEEL,{seg:18}),a,b,.8);k.put(x,rect(1.6,1.6,1.2,SIL),5.9,6,.8);k.put(x,screw(1.7,SCR,.8),9.6,9.8,.9);k.put(x,screw(1.7,SCR,.8),-9.6,-9.8,.9);ad(x,1355,640,mod);h.add(x);rp('dcin',x,{zoom:8});const c2=ad(cover(),1355,766,mod);h.add(c2);rp('cover',c2,{zoom:8});k.extra('dc',h)}
 for(const v of [698,827])ad(screw(2.6,SCR,.8),1355,v,mod);
 {const g=G([k.ext(k.shape([[rx(1420)-rx(1355),ry(815)-ry(841)],[rx(1358)-rx(1355),ry(856)-ry(841)],[rx(1420)-rx(1355),ry(856)-ry(841)]].map(([x,y])=>[x,y])),2,BODY,.1)],[k.ring(3.4,1.6,2.6,BLK),rx(1403)-rx(1355),ry(851)-ry(841),0],[k.cyl(1.6,.3,DEEP),rx(1403)-rx(1355),ry(851)-ry(841),2.1]);k.put(R,g,rx(1355),ry(841),D)}

 /* ================= stand ================= */
 const S=new T.Group;M.add(S);
 {const top=z=>-39.2+8.1*(77-z)/240,o=i=>rc([[-133+i,-163+i,8],[133-i,-163+i,8],[133-i,77-i,8],[-133+i,77-i,8]],10),row=(i,f)=>o(i).map(([x,z])=>[x,f(z),z]);
  S.add(skin([row(4,()=>-49.6),row(1,()=>-49.6),row(0,()=>-48.4),row(.4,()=>-46.8),row(2.6,z=>top(z)-1.6),row(4.4,top),row(60,top),row(118,top)],STAND,{ring:true,lim:.86,flip:true}));const b=k.ext(k.shape(o(3).map(([x,z])=>[x,-z]).reverse()),.6,STAND,0);b.rotation.x=-PI/2;k.put(S,b,0,-49.7,0);
  for(const x of [-110.5,110.5])for(const z of [-138.5,52.5]){const r=rb(25,26,2,3,RUB,.3);r.rotation.x=PI/2;k.put(S,r,x,-49.7,z)}
  {const g=G([k.ring(62,60.8,.25,SEAM)]);for(const [x,y] of [[0,48],[-30,26],[30,26],[-22,-30],[22,-30],[0,-48]])k.put(g,k.cyl(2.6,.2,DEEP),x,y,0);for(const x of [-112,112])for(const y of [-88,88])k.put(g,G([k.ring(3.6,2.2,.3,SCR)],[k.cyl(2.2,.15,DEEP)]),x,y,0);g.rotation.x=PI/2;k.put(S,g,0,-49.72,-43)}
  /* neck: a wide plate between two rounded sides */
  const n=(y,q)=>rc([[-69.6-q,-62.6-q,4],[69.6+q,-62.6-q,4],[69.6+q,-25+q,4],[-69.6-q,-25+q,4]],8).map(([x,z])=>[x,y,z]);S.add(skin([n(-42,2.2),n(-38,1.6),n(-34,.8),n(-30,.2),n(1.5,0)],STAND,{ring:true,lim:.8,flip:true}));for(const s of [-1,1])for(const z of [-24.7,-62.9])k.put(S,k.box(.5,33,.3,SEAM),s*64.6,-15,z);
  part('stand',S,{zoom:24,n:[0,.3,1],at:[0,-30,20]});k.extra('nostand',S,true)}
 const RED=['#d21d16','#ff1a10',.6],GRN=['#0f9d45','#00d050',.45],AMB=['#cf7a08','#ff8a00',.55];
 const show=st=>{const on=st?.on!==false;glow('power',...(on?GRN:[]));glow('tally',...(st?.ta?{r:RED,g:GRN,a:AMB}[st.ta]:[]));for(let i=0;i<5;i++)glow('in'+i,...(on&&(st?.inp??1)==i?GRN:[]))};
 k.screens.push(show);show({on:true});
};
