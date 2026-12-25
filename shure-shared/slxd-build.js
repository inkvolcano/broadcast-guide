// Shure SLX-D receivers, 3D model. Sizes: guides, Specifications. Front: drawings of the guides and Shure's product photos; back: product photos (SLXD4: drawing).
const build=k=>{
 const s=SQ?.0245:.05,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,rr=P.rr,INK='#e8ebec',DK='#17181a',part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const lid=P.paint('#17181a',.8),matt=P.paint('#141516',.8),gloss=P.dk('#070809',.22),grey=P.paint('#a4a8aa',.7),chr=k.mat('#a5a29b',{metalness:.9,roughness:.36});
 const W=SQ?393:197,H=42,D=152,root=k.group(null,0,0,0),SI=new SlxSim,m=.1483;
 // case: side rails, raised lid, light back panel
 put(root,rb(W-4,H-3,D-16,.8,lid,.3),0,-1,-(D-16)/2);
 const LW=W-(SQ?22:20);{const t=k.face(root,'top',0,u(H/2-3),0);put(t,rb(LW,D-3,3,1,lid,.5),0,-1,0);for(const x of [-1,1])for(const y of [-1,1])put(t,cy(1.7,.1,HOLE),x*(W/2-5.4),y*(D/2-12),.62);for(const x of SQ?[-107,-22,65]:[11])put(t,P.screw(2.6,.6),x,-D/2+6,3)}
 for(const q of [1,-1]){const e=k.face(root,q>0?'rear':'front',u(q*(W/2-2.4)),0,0);put(e,rb(D-4,H-3,2.4,.8,lid,.4),0,-1,0)}
 // front
 const F=k.face(root,'left',0,0,u(D/2-7)),Z=7.1;const X=SQ?x=>(x-1325)*m:x=>(x-709)*m,Y=SQ?y=>(143-y)*m:y=>(324.5-y)*m;
 const at=(id,g,x,y,q)=>part(id,put(F,g,X(x),Y(y),Z),q),lab=(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:400,...c}),X(x),Y(y),Z+.08);
 put(F,rb(W-1,H-1,6,1.6,matt,.4),0,0,.4);const seg=(x0,x1,mt,l,r)=>{const w=(x1-x0)*m-.25,g=pl(rr(w,H,1,0,0),6.8,mt,.3);put(F,g,X((x0+x1)/2),0,0)};
 if(SQ){seg(0,661,gloss);seg(661,1322,matt);seg(1322,1983,gloss);seg(1983,2650,matt)}else{seg(45,708,gloss);seg(708,1373.4,matt)}
 const lcd=(x0,x1,y0,y1,pr)=>{const w=(x1-x0)*m,h=(y1-y0)*m,x=X((x0+x1)/2),y=Y((y0+y1)/2);put(F,rb(w+1.6,h+1.6,.3,.6,P.dk('#050507',.3),.1),x,y,Z);const S0=new SlxSim,g=k.screen(u(w),u(h),1024,(c,CW,CH,st)=>{Object.assign(S0,st);const v=document.createElement('canvas');v.width=1024;v.height=289;S0.draw(v.getContext('2d'),1024,289,pr);c.fillStyle=!S0.on?(SL?'#8f938f':'#0b0b1c'):SL?'#ffffff':'#2a27a8';c.fillRect(0,0,CW,CH);c.drawImage(v,CW*.015,CH*.04,CW*.97,CH*.92);P.setLights(S0.lights())}),q=k.group(F,u(x),u(y),u(Z+.36));q.add(g);part('lcd',q,{zoom:4})};
 const irled=(x,y)=>at('sled',P.lamp(1.05,L=>L.led?.sync||'','#4b4f52'),x,y,{zoom:3}),irwin=(x,y,w,h)=>{const mt=new T.MeshPhysicalMaterial({color:'#4a0d10',roughness:.25,metalness:0,envMapIntensity:.5});mt.color.convertSRGBToLinear();at('irwin',rb(w,h,.4,.4,mt,.12),x,y,{zoom:3.4})};
 const knob=(id,x,y,r)=>{const g=new T.Group;g.add(cy(r+.7,.3,HOLE));put(g,cy(r,14.5,P.dk('#1b1c1d',.7),{top:r*.95,seg:56}),0,0,.2);put(g,rg(r*.95,r*.78,.7,P.dk('#37393b',.55)),0,0,14.6);put(g,cy(r*.79,.35,P.dk('#1d1e20',.6),{seg:48}),0,0,14.6);at(id,g,x,y,{turn:1,press:1,zoom:4})};
 const pwr=(x,y,r)=>{const g=new T.Group;g.add(cy(r+.9,.2,HOLE));put(g,cy(r,1.5,P.dk('#121314',.35),{top:r-.3,seg:40}),0,0,.1);const i=P.ink('#f4f6f6'),a=P.flat(k.mesh(new T.RingGeometry(u(r*.36),u(r*.45),32,1,2.2,5.02),i));put(g,a,0,0,1.68);put(g,P.flat(bx(r*.09,r*.42,.03,i)),0,r*.33,1.68);at('power',g,x,y,{press:.03,zoom:3.4})};
 const key=(id,t,x,y,w,h)=>at(id,P.button(w,h,t,{h:h*.4,r:.6,off:'#f2f4f4'}),x,y,{press:.03,zoom:3.4});
 const N='SLXD4'+(SQ?'Q+':SL?'':SN>1?'D+':'+');
 if(SQ){put(F,P.text('SHURE',{h:3.1,color:INK,w:700,align:'left'}),X(52),Y(36),Z+.08);lab(N,165,34,3.7,{align:'left'});
  irled(90,144);lab('IR',90,178,2.1);irwin(90.5,213.5,8.2,4.3);lab('receivers 1 & 2',394,86,2.3);lab('receivers 3 & 4',1713,88,2.3);lcd(179,617,114,235,0);lcd(1497,1935,113,234,1);
  key('exit','exit',768,133,12.2,4.7);key('sync','sync',768,217,12.2,4.7);key('exitb','exit',2090,133,12.2,4.7);key('syncb','sync',2090,217,12.2,4.7);lab('push –',880,174,2.6);lab('push –',2200,174,2.6);knob('wheel',985,173,9.4);knob('wheelb',2307,173,9.4);pwr(2536,176,6.2);if(!SL)lab('G57 470-608 MHz',2596,30,2.3,{align:'right',color:'#9da1a3'})
 }else{put(F,P.text('SHURE',{h:SL?2.9:3.5,color:INK,w:700,align:'left'}),X(66),Y(SL?217:212),Z+.08);if(!SL)lab(N,218,210,4.2,{align:'left'});
  irled(132,326);lab('IR',132,364,2.4);irwin(135,399,8,4.4);lcd(204,673,290,421,0);key('exit','exit',813.5,290,12.4,5);key('sync','sync',813.5,369.5,12.4,5);lab('push –',920,326,2.8);knob('wheel',1033,340,9.6);pwr(1273,331,6.5);if(!SL)lab('G57 470-608 MHz',1350,212,2.3,{align:'right',color:'#b4b8ba'})}
 // back
 const R=k.face(root,'right',0,0,u(-D/2+5)),mb=SQ?.1483:.0988,BX=SQ?x=>(x-1325)*mb:x=>(x-999.5)*mb,BY=SQ?y=>(141.5-y)*mb:y=>(850-y)*mb,z=1,bt=(id,g,x,y,q)=>part(id,put(R,g,BX(x),BY(y),z),{zoom:3.4,...q}),tx=(t,x,y,h,c={})=>put(R,P.text(t,{h,color:DK,w:500,...c}),BX(x),BY(y),z+.07),ln=(x0,y0,x1,y1)=>put(R,P.flat(bx(Math.max(.22,Math.abs(x1-x0)*mb),Math.max(.22,Math.abs(y1-y0)*mb),.03,P.ink(DK))),BX((x0+x1)/2),BY((y0+y1)/2),z+.04);
 put(R,rb(W-14,H-4,1,.4,grey,.15),0,-1.4,0);put(R,rb(LW,5.9,5,.8,lid,.4),0,H/2-2.95,-.4);for(const q of [-1,1]){put(R,rb(7,H-2.6,5,.8,lid,.4),q*(W/2-3.6),-1.2,-.4);put(R,rb(SQ?14:13.5,1.6,5,.5,lid,.3),q*(W/2-7),-H/2+.8,-.4)}
 for(const [x,y] of SQ?[[310,81],[1321,77],[2334,78]]:[[505,765],[1487,763]]){const cx=BX(x),cy_=BY(y),r=4.7,top=H/2-3,p=[[cx-r,top],...Array.from({length:17},(_,i)=>{const a=Math.PI+i/16*Math.PI;return[cx+Math.cos(a)*r,cy_+Math.sin(a)*r]}),[cx+r,top]];put(R,pl(p,1.1,lid,.2),0,0,z-.02);const c=P.screw(2.9,1.1);c.traverse(e=>{if(e.isMesh&&e.material==NI2)e.material=P.dk('#2b2c2e',.4)});put(R,c,cx,cy_,z+1.1)}
 const ring=(x,y,r,fill)=>put(R,fill?cy(r,.05,P.dk('#0c0c0d',.6),{seg:48}):rg(r,r-.35,.05,P.ink(DK)),BX(x),BY(y),z),nut=(r,o)=>{const g=new T.Group;const n=cy(r,1.8,chr,{seg:6});n.rotation.z=o||.3;g.add(n);return g};
 const dc=(x,y)=>{const g=nut(5.6);put(g,rg(4.5,2.9,3.4,chr),0,0,1.6);put(g,cy(2.95,.1,HOLE),0,0,2.6);put(g,cy(.75,2.4,GOLD),0,0,2.6);bt('dcin',g,x,y)},
  jack=(x,y)=>{const g=nut(6.6);put(g,rg(5.4,3.3,1.6,chr),0,0,1.7);put(g,cy(3.35,.1,HOLE),0,0,2.2);bt('trs',g,x,y)},
  xlr=(x,y)=>bt('xlr',P.xlr3([[-9.6,9.6],[10,-9.6]],{dark:1,screw:'#c6c9ca',R:11.5,pins:[[-4.1,.1],[4,.1],[0,-3.8]]}),x,y);
 const antn=(x,y)=>{const g=P.bnc(SQ?16:14);if(!SQ){const b=cy(5.9,9,P.dk('#1a1b1c',.5),{seg:40});put(g,b,0,0,8);put(g,rg(6.8,5.4,8,chr),0,0,7);const e=k.sphere?null:0;const c=cy(4.1,8.5,chr,{seg:24});c.rotation.x=-Math.PI/2;put(g,c,0,2,13);const r=cy(2.6,86,P.dk('#141516',.6),{top:2.2,seg:20});r.rotation.x=-Math.PI/2;put(g,r,0,9,13);const t=cy(2.45,2.2,P.dk('#141516',.6),{seg:20});t.rotation.x=-Math.PI/2;put(g,t,0,94,13)}bt('antin',g,x,y,{zoom:SQ?3.4:7})};
 if(SQ){ring(111,176,9.6);ring(2527,175,9.6,1);antn(111,176);antn(2527,175);bt('casc',P.bnc(16),325,176);bt('casc',P.bnc(16),2319,175);tx('antenna B in',143,93,2.7);tx('antenna A in',2499,91,2.7);for(const x of [222,2422]){tx('15V ⎓ 150mA',x,211,1.25);tx('out',x,222,1.25)}tx('cascade out',327,245,2.2);tx('cascade out',2314,244,2.2);
  dc(512,154);tx('15V ⎓ 600mA',509,212,1.25);tx('− ⊙ +',509,225,1.5);tx('power',509,245,2.3);
  for(const [n,x,j] of [[4,691,859],[3,1026,1193],[2,1637,1807],[1,1975,2145]]){xlr(x,130);jack(j,167);tx('output '+n,x,235,3);tx('inst / aux',j,237,2);tx('mic / line - menu',x+140,80,1.9);ln(x+107,97,x+107,133);ln(x+88,133,x+107,133)}
  put(R,rb(33,14.4,.6,.4,P.dk('#101112',.5)),BX(1396.5),BY(167.5),z);for(const [id,x] of [['eth2',1349],['eth1',1443]]){const j=P.rj45(15.6,13,'#2f9a4a','#c9a21a');j.rotation.z=Math.PI;bt(id,j,x,169)}put(R,P.net(DK,.8),BX(1397),BY(236),z+.05)
 }else{ring(184,919,9.9);ring(1813,916,9.9,1);antn(183,919);antn(1813,916);tx('antenna B',197,782,2.8);tx('antenna A',1800,778,2.8);dc(413,887);tx('15V ⎓ 600mA',410,967,1.25);tx('− ⊙ +',410,985,1.5);tx('power',410,1012,2.3);
  {const j=P.rj45(16.4,14.6,'#c9a21a','#2f9a4a');bt('eth',j,613,901)}put(R,P.net(DK,.8),BX(613),BY(1002),z+.05);xlr(1327,845);jack(1565,903);tx('inst / aux',1561,1000,2);
  if(SN>1){xlr(860,845);jack(1098,902);tx('inst / aux',1094,1000,2);tx('output 2',862,995,3.2);tx('output 1',1330,995,3.2);for(const x of [718,1184]){tx('mic / line',x,760,1.8,{align:'right'});tx('menu',x,788,1.8,{align:'right'});ln(x-4,812,x-4,845);ln(x-4,845,x+13,845)}}else tx('mic / line - menu',1330,995,2)}
 P.backlight(root);P.setLights(SI.lights())};
