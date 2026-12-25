// Shure ULX-D receivers, 3D model. ULXD4: 42 x 197 x 171 mm. ULXD4D/Q: 44 x 482 x 274 mm (guides, Specifications). Positions: front and back drawings of the guides; ULXD4 back, shapes and colours: Shure's product photos.
const build=k=>{
 const s=US?.05:.0245,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,rr=P.rr,INK='#e8ebec',part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const black=P.paint('#121213',.75),panel=P.paint('#151516',.75),gloss=P.dk('#0c0d0e',.35);
 const root=k.group(null,0,0,0),SI=new UlxSim;let F,f;
 // controls of one channel strip and the common ones; X, Y in drawing pixels, m = mm per pixel
 const setup=(F,m,cx,cy_,Z)=>{const X=x=>(x-cx)*m,Y=y=>(cy_-y)*m,o={X,Y,Z,at:(id,g,x,y,q)=>part(id,put(F,g,X(x),Y(y),Z),q),lab:(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:500,...c}),X(x),Y(y),Z+.08),
  lcd:(x0,x1,y0,y1)=>{const w=(x1-x0)*m,h=(y1-y0)*m,x=X((x0+x1)/2),y=Y((y0+y1)/2);put(F,rb(w+1,h+1,.35,1.4,gloss,.12),x,y,Z);const S0=new UlxSim,g=k.screen(u(w-1.4),u(h-1.4),1024,(c,W,H,st)=>{Object.assign(S0,st);const v=document.createElement('canvas');v.width=1024;v.height=512;S0.draw(v.getContext('2d'),1024,512);c.fillStyle=S0.on?'#eceefa':'#8f938f';c.fillRect(0,0,W,H);c.drawImage(v,W*.03,H*.06,W*.94,H*.88);P.setLights(S0.lights())}),q=k.group(F,u(x),u(y),u(Z+.4));q.add(g);part('lcd',q,{zoom:4})},
  icon:(id,g,x,y,led)=>{const G=new T.Group;G.add(g);g.traverse(e=>{if(e.isMesh){const mt=e.material=e.material.clone();P.lit.push(L=>mt.color.copy(P.C(L.led?.[led]?'#ffffff':'#5c6063')))}});part(id,put(F,G,X(x),Y(y),Z+.08),{zoom:3})},
  led:(id,x,y,r,fn)=>o.at(id,P.lamp(r,fn,'#4b4f52'),x,y,{zoom:3})};return o};
 const strip=(o,c,dx,p)=>{const n=c+1,me=L=>!c&&L.on;
  o.led('ant',p.A[0]+dx,p.A[1],p.r,()=>'');o.led('ant',p.B[0]+dx,p.B[1],p.r,L=>me(L)?L.led.ant:'');
  p.rf.forEach((y,i)=>o.led('rfled',p.rx+dx,y,p.r,L=>i&&me(L)?L.led.rf:''));p.au.forEach((y,i)=>o.led('aud',p.ax+dx,y,p.r,L=>L.on&&L.aud>=6-i&&L.ach==n?(i?i<3?'y':'g':'r'):''));
  for(const [id,y,up] of [['gup',p.g[0],1],['gdn',p.g[1],0]]){const b=P.button(p.gs,p.gs,'',{r:.8});put(b,P.flat(pl(up?[[-1.9,-1.2],[1.9,-1.2],[0,1.5]]:[[1.9,1.2],[-1.9,1.2],[0,-1.5]],.02,P.ink('#f4f6f6'))),0,0,1.66);o.at('gain',b,p.gx+dx,y,{press:.03,zoom:3.6})}};
 const sw=(o,x,y,w,h)=>{const g=new T.Group;g.add(rb(w,h,.8,.6,gloss,.2));const r=rb(w*.52,h*.8,2.4,.5,P.dk('#17181a',.5),.4);r.rotation.x=.12;put(g,r,0,0,.4);put(g,P.text('I',{h:2,color:INK}),0,h*.24,3.4);put(g,P.text('O',{h:2,color:INK}),0,-h*.24,2.6);o.at('power',g,x,y,{zoom:3.6})};
 const keys=(o,x,ys,w,h)=>[['enter','ENTER','#35b57c','#7dffc0'],['exit','EXIT','#e0545e','#e0545e'],['scan','SCAN','#f2f4f4','#f2f4f4']].forEach(([id,t,a,b],i)=>o.at(id,P.button(w,h,t,{h:w*.155,r:.8,off:a,c:b,on:L=>L.btn?.[id]}),x,ys[i],{press:.03,zoom:3.4}));
 const label=(o,x,y,w,h)=>{const g=P.outline(w,h,.6,0,0,.2);put(o.F,g,o.X(x),o.Y(y),o.Z+.08)};
 const irw=(o,x,y,w,h)=>{const m=new T.MeshPhysicalMaterial({color:'#2a1210',roughness:.3,metalness:0,reflectivity:.25,envMapIntensity:.4}),on=P.C('#ff2a1a'),off=P.C('#000000');m.color.convertSRGBToLinear();P.lit.push(L=>{m.emissive.copy(L.led?.ir?on:off);m.emissiveIntensity=.55});o.at('irwin',rb(w,h,.4,.4,m,.12),x,y,{zoom:3.4})};
 const hole=(F,x,y,r)=>put(F,cy(r,.1,HOLE),x,y,.05);
 if(US){ // ---------------- half rack
  const W=197,H=42,D=171;put(root,rb(W-6,H-3,D-16,1,black,.3),0,0,-(D-16)/2);
  put(root,rb(W,H,D-10,1.2,black,.4),0,-.6,-D/2+5).scale.set(1,.93,1);
  const tp=k.face(root,'top',0,u(H/2-1.7),u(0));put(tp,rb(W-14,D-14,1.4,1,black,.4),0,0,0);for(const x of [-1,1])for(const y of [-1,1])put(tp,P.screw(2,.6),x*(W/2-4),y*(D/2-10),0);
  for(const q of [1,-1]){const e=k.face(root,q>0?'rear':'front',u(q*(W/2+.05)),0,0);for(const x of [-52,40])hole(e,x,0,4.6)}
  F=k.face(root,'left',0,0,u(D/2-10));put(F,rb(W,H,9,1.4,black,.5),0,0,0);const m=.1116,o=setup(F,m,904.5,338.5,9.1);o.F=F;put(F,bx(1747*m,322*m,.12,panel),0,0,9.02);
  put(F,P.text('SHURE',{h:3.4,color:INK,w:700,align:'left'}),o.X(62),o.Y(234),o.Z+.08);o.lab('ULXD4',62,280,3.5,{align:'left',w:400});o.lab('Digital Wireless Receiver',62,309,1.5,{align:'left',w:400});label(o,141,418,20.3,4.6);
  irw(o,361.5,342,8,20.6);o.at('sync',P.button(7.4,4,'sync',{h:1.9,r:.7,off:'#f2f4f4'}),361.5,466,{press:.03,zoom:3.4});o.lcd(477,887,253,435);o.icon('neticon',P.net(INK,1),515,471,'net');o.icon('keyicon',P.keysign(INK,1.1),588,472,'key');
  keys(o,995,[297.5,379,460],13,5.6);o.lab('control',1185,206,2.4,{w:400});o.at('wheel',P.grip(9.4,13,{n:60,cap:'#1a1b1d'}),1186,340,{turn:1,press:1,zoom:4});o.lab('push',1185,467,2.4,{w:400});
  for(const [t,x] of [['RF',1351],['audio',1427],['gain',1531],['power',1692]])o.lab(t,x,206,2.4,{w:400});o.lab('A',1329,236,1.9,{w:400});o.lab('B',1373,236,1.9,{w:400});o.lab('OL',1316,293,1.6,{w:400});o.lab('OL',1457,261,1.6,{w:400});
  strip(o,0,0,{A:[1329,260],B:[1373,260],r:1.15,rx:1351,rf:[293,326,358,391,423],ax:1427,au:[260,293,326,358,391,423],gx:1531.5,g:[286,397.5],gs:7.6});sw(o,1692.5,338,10,21.4);
  // back: photo, 0.197 mm per pixel
  const R=k.face(root,'right',0,0,u(-D/2+3)),mb=.197,X=x=>(x-500)*mb,Y=y=>(121-y)*mb,Z=1.1,at=(id,g,x,y,q)=>part(id,put(R,g,X(x),Y(y),Z),{zoom:3.6,...q}),tx=(t,x,y,h,c={})=>put(R,P.text(t,{h,color:INK,w:500,...c}),X(x),Y(y),Z+.08);
  put(R,rb(184,H-4.5,1,.6,black,.2),0,-.6,0);for(const q of [-1,1])put(R,rb(5.4,H-1.5,5,1,black,.5),q*(W/2-2.9),0,-1);put(R,rb(W-12,2.4,5,.8,black,.4),0,H/2-1.6,-1);
  put(R,P.flat(bx(184,4.6,.05,P.ink('#d9dcdd'))),0,Y(203),Z);const bl=(t,x)=>put(R,P.text(t,{h:2.5,color:'#17181a',w:700}),X(x),Y(203),Z+.1);bl('antenna . B',104);bl('power',218);bl('mic / line',617);bl('inst / aux',742);bl('antenna . A',890);
  put(R,P.text('SHURE',{h:3.2,color:INK,w:700}),X(187),Y(62),Z+.08);tx('ULXD4',280,62,3.4,{w:400});
  at('antin',P.bnc(16.5),104,127);at('antin',P.bnc(16.5),898,126);for(const x of [104,890])tx('12V ⎓ OUT  150 mA',x,180,1.1);
  {const g=new T.Group;const n=cy(5,2,NI2,{seg:6});g.add(n);put(g,rg(3.9,2.7,7,NI),0,0,1);put(g,cy(2.75,5.6,HOLE),0,0,1);put(g,cy(.8,6,NI),0,0,1);at('dcin',g,219,146);tx('15V 0.6A',190,178,1.1);tx('− ⊙ +',240,178,1.3)}
  {const j=P.rj45(17,15,'#2f8a4a','#a88a2a');j.rotation.z=Math.PI;at('eth',j,311,150)}
  at('mic',P.toggle(1),521,166,{zoom:3});tx('line',492,153,2.1,{w:400});tx('mic',492,176,2.1,{w:400});{const L=(x0,y0,x1,y1)=>put(R,P.flat(bx(Math.max(.25,Math.abs(x1-x0)*mb),Math.max(.25,Math.abs(y1-y0)*mb),.04,P.ink('#c9cccd'))),X((x0+x1)/2),Y((y0+y1)/2),Z+.05);L(532,166,546,166);L(546,118,546,166);L(546,118,558,118)}
  at('xlr',P.xlr3([[-10,10.2],[9.6,-9.8]],{dark:1,R:11.4,pins:[[-4.3,.2],[4,.2],[0,-3.8]]}),621,125);
  {const g=new T.Group;g.add(rg(7,4.4,.6,NI2));put(g,cy(5.6,2.4,NI,{seg:6}),0,0,.4);put(g,rg(4.6,3.3,6,NI),0,0,2);put(g,cy(3.35,.1,HOLE),0,0,2.9);at('trs',g,742,153)}
 }else{ // ---------------- full rack
  const W=428,H=44,D=274,m=.2457;put(root,rb(W-10,H-1.5,D-14,1.2,black,.4),0,0,-(D-14)/2);
  {const t=k.face(root,'top',0,u(H/2-.7),0);for(const x of [-195,-65,65,195])for(const y of [-120,120])put(t,P.screw(2.4,.6),x,y,0)}
  for(const q of [1,-1]){const e=k.face(root,q>0?'rear':'front',u(q*(W/2-5)),0,0);put(e,rb(D-12,H-.6,5,1.2,black,.6),0,0,0);
   const g=k.group(root,0,0,u(D/2-9)),x0=202,x1=241,cx=(x0+x1)/2;if(q<0)g.scale.x=-1;const slot=y=>rr(10.8,8.4,4.1,(1942-995)*m-cx,y),big=[];for(let i=0;i<=36;i++){const a=-Math.PI/2+.55+i/36*(Math.PI*2-1.1);big.push([(1878-995)*m-cx+Math.cos(a)*6.7,-.6+Math.sin(a)*6.7])}
   put(g,P.holed(rr(x1-x0,H,1.4),[slot(14.3),slot(-16.2),big],3.4,black,.4),cx,0,0);const b=rb(5.4,H,14,2.4,black,1.2);put(g,b,204,0,0);part('ears',g,{zoom:5,at:[u(cx),0,u(3)]});
   const c=rb(6,H,13,2.4,black,1.2);const r=k.face(root,'right',0,0,u(-D/2+7));put(r,c,q*(W/2-4),0,0)}
  F=k.face(root,'left',0,0,u(D/2-14));put(F,rb(403,H-.6,8,.8,panel,.3),0,0,0);const o=setup(F,m,995,553,8.1);o.F=F;
  put(F,P.text('SHURE',{h:3.5,color:INK,w:700,align:'left'}),o.X(203),o.Y(495),o.Z+.08);o.lab(UQ?'ULXD4Q':'ULXD4D',203,517,3.6,{align:'left',w:400});o.lab('Digital Wireless Receiver',203,532,1.6,{align:'left',w:400});label(o,243,587,22.6,4.8);
  irw(o,354.5,548,9,22.6);o.lab('IR',354,614,2.3,{w:400});o.lcd(412,620,503,596);o.icon('neticon',P.net(INK,1),432,613,'net');o.icon('keyicon',P.keysign(INK,1.1),469,613,'key');
  keys(o,674,[526,567.5,608.5],14,6.2);o.lab('control',770,481,2.5,{w:400});o.at('wheel',P.grip(10.6,14,{n:64,cap:'#1a1b1d'}),770,547,{turn:1,press:1,zoom:4});o.lab('push',770,611,2.5,{w:400});
  const bar=x=>put(F,P.flat(bx(.35,33,.05,P.ink('#c9cccd'))),o.X(x),o.Y(556),o.Z+.05);[833,1061,1298,...(UQ?[1529,1742]:[])].forEach(bar);
  for(let c=0;c<UN;c++){const d=c*233;o.lab('RX'+(c+1),875+d,495,2.9,{w:700});o.at('sel',P.button(10.4,10.4,'SEL',{h:2.5,r:.9,off:'#f2f4f4'}),875.5+d,539.5,{press:.03,zoom:3.6});o.at('sync',P.button(10.4,3.8,'sync',{h:1.9,r:.7,off:'#f2f4f4'}),876+d,590.5,{press:.03,zoom:3.4});
   o.lab('RF',940+d,494,2.2,{w:400});o.lab('audio',974+d,494,2.2,{w:400});o.lab('gain',1021+d,494,2.2,{w:400});o.lab('A',930+d,507.5,1.7,{w:400});o.lab('B',950+d,507.5,1.7,{w:400});o.lab('OL',926+d,534,1.4,{w:400});o.lab('OL',988+d,519,1.4,{w:400});
   strip(o,c,d,{A:[930,519],B:[950,519],r:1.05,rx:940,rf:[534,549,563.5,578,593],ax:974,au:[519,534,549,563.5,578,593],gx:1021.5,g:[530.5,580.5],gs:7.5})}
  o.lab('power',1780,495,2.4,{w:400});sw(o,1781,563,11.2,23.6);
  // back: drawing, 0.247 mm per pixel
  const R=k.face(root,'right',0,0,u(-D/2+3)),mb=.247,X=x=>(x-1000.5)*mb,Y=y=>(769-y)*mb,Z=1.1,at=(id,g,x,y,q)=>part(id,put(R,g,X(x),Y(y),Z),{zoom:3.6,...q}),tx=(t,x,y,h,c={})=>put(R,P.text(t,{h,color:INK,w:500,...c}),X(x),Y(y),Z+.08),ln=(x0,y0,x1,y1)=>put(R,P.flat(bx(Math.max(.25,Math.abs(x1-x0)*mb),Math.max(.25,Math.abs(y1-y0)*mb),.04,P.ink('#c9cccd'))),X((x0+x1)/2),Y((y0+y1)/2),Z+.05);
  put(R,rb(W-16,H-2,1,.6,black,.2),0,0,0);
  {const g=P.iec1();at('acin',g,309,763)}tx('Input: 100-240 V ~ 50/60 Hz',309,841,1.2);
  const plate=(x0,x1,t)=>{const w=(x1-x0)*mb,x=(x0+x1)/2;put(R,P.outline(w,157*mb,1,0,0,.25),X(x),Y(770.5),Z+.05);const p=P.flat(pl(rr(w,4,1),.03,P.ink('#dfe2e3')));put(R,p,X(x),Y(700),Z+.06);if(t)put(R,P.text(t,{h:2.7,color:'#17181a',w:600}),X(x),Y(700),Z+.12)};
  const flag=(t,x)=>{put(R,P.flat(pl(rr(8,4,.8),.03,P.ink('#dfe2e3'))),X(x),Y(700),Z+.06);put(R,P.text(t,{h:3,color:'#17181a',w:700}),X(x),Y(700),Z+.12)};flag('B',527);flag('A',1645);
  at('antin',P.bnc(16),440,723);at('casc',P.bnc(16),526,797);at('antin',P.bnc(16),1748,723);at('casc',P.bnc(16),1662,797);tx('antenna in',510,722,2,{w:400});tx('antenna in',1668,731,2,{w:400});tx('12V ⎓ OUT  150 mA',505,747,1.1);tx('12V ⎓ OUT  150 mA',1676,752,1.1);tx('cascade out',455,797,2,{w:400});tx('cascade out',1733,797,2,{w:400});
  const outs=[[1410,1580,1,1527,764,1451],[1228,1398,2,1345,762,1272],...(UQ?[[801,971,3,917,761,843],[623,792,4,737,764,666]]:[])];
  for(const [a,b,n,x,y,t] of outs){plate(a,b,'output '+n);at('xlr',P.xlr3([[-10,10.3],[10,-10.3]],{dark:1,R:11.2,pins:[[-4.1,0],[4.1,0],[0,-4]]}),x,y);at('mic',P.toggle(1),t,794,{zoom:3});tx('line',t,772,1.9,{w:400});tx('mic',t,819,1.9,{w:400});ln(t,762,t,752);ln(t,752,x-45,752)}
  plate(990,1209);put(R,P.net('#17181a',.7),X(1100),Y(700),Z+.12);for(const x of [1012,1187])for(const y of [724,833])put(R,P.screw(2.3,1),X(x),Y(y),Z);put(R,P.screw(2.3,1),X(1100),Y(833),Z);
  tx('Dante™',1100,723,2);for(const [t,x,id] of [['secondary',1062,'eth2'],['primary',1138,'eth1']]){tx(t,x,740,2,{w:400});const j=P.rj45(17,14.5,'#a88a2a','#2f8a4a');j.rotation.z=Math.PI;at(id,j,x,783)}
 }
 P.backlight(root);P.setLights(SI.lights())};
