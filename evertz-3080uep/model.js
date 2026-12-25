/* 3080UEP. Frames: ../evertz-shared/emx.js. Back plates after the drawings on p. 11, card edge after the photo on p. 14. */
function UEPModel(k,id){
 const s=.0235,P=AJAParts(k,s),BN=()=>{const g=P.bnc(14);g.scale.set(.78,.78,1);return g},{u,put,rb,cy,rg,NI,NI2,HOLE,BLK}=P,T=k.T,bx=(w,h,d,m)=>{const b=P.bx(w,h,d,m);b.geometry.translate(0,0,u(d)/2);return b},G=()=>new T.Group,z=mm=>({zoom:u(mm)*2.2}),SL=k.mat('#b9c3c8',{metalness:.35,roughness:.5});
 if(id=='e'){
  const q=.09,X=p=>(p-850)*q,Z=p=>(930-p)*.19,PC=P.dk('#04362a',.55),GO=k.mat('#d6a24a',{metalness:.6,roughness:.4}),IN=P.dk('#141517',.6),YL=P.dk('#7a4c06',.6),root=k.group(null,0,0,0),top=G();root.add(top);top.rotation.x=-Math.PI/2;top.position.set(0,0,u(28));
  const on=(g,p,r,y=1.6)=>put(top,g,X(p),Z(r),y),part=(i,g,p,r,w,y)=>{on(g,p,r,y);k.part(i,g,z(w));return g};
  const board=(a,b,y0,y,d)=>{const g=G(),w=(b-a)*q;g.add(rb(w,d,1.6,.6,PC,.1));put(top,g,X((a+b)/2),y0+d/2,y);k.part('board',g,z(170))};board(0,875,0,0,58);board(1165,1700,0,0,58);board(870,1170,2,-2.2,56);
  const ind=(p,r,w=9.5,h=8,mark=1)=>{const g=G();g.add(rb(w+1.4,w+1.4,1.2,.4,BLK,.1));put(g,rb(w,w,h,1,IN,.5),0,0,1.2);if(mark)for(let i=0;i<3;i++)for(let j=0;j<4;j++)if((i*5+j*3)%4)put(g,bx(.7,1.7,.05,P.paint('#a9adb0',.6)),(j-1.5)*1.2,(i-1)*2.1,h+1.22);on(g,p,r)};
  ind(130,790);ind(250,790);ind(95,905);ind(205,868,7.4,4,0);ind(1240,790);ind(1355,790);ind(1296,850,6.5,7);ind(1396,868,6.4,4.6,0);
  for(const p of[262,1312])on(rb(6,8,6,.6,YL,.4),p,712);
  const sm=(p,r,w,h,d,m)=>on(bx(w,h,d,m),p,r);sm(308,858,5.4,9,9,IN);sm(466,904,6,3.4,1.6,BLK);for(let i=0;i<4;i++)sm(446+i*13,904,.7,1.8,2,P.paint('#e9e7dc',.5));for(const p of[540,630]){sm(p,908,6.4,3.6,1.2,P.paint('#6b4a2c',.6));sm(p,908,5,2.6,1.4,NI)}for(const r of[772,848]){sm(795,r,11,8,1.2,BLK)}for(const[p,r]of[[60,890],[165,890],[262,885],[690,890],[1210,905],[1470,890],[1500,905],[1555,850]])sm(p,r,3,2.4,1.4,P.paint('#a58d6a',.6));sm(262,860,3,3,1,BLK);sm(1475,868,4,4,1,BLK);sm(1330,880,4.4,4,3.4,IN);
  const vias=[];for(let i=0;i<9;i++)vias.push([X(862),Z(740+i*18),1.62]);for(const v of vias)put(top,cy(.5,.05,GO),...v);
  const fan=(p,full)=>{const g=G(),w=29;const hs=P.dk('#1a1c1e',.55);g.add(rb(w,w,2,.6,hs,.2));for(let i=0;i<10;i++)put(g,bx(1.1,w,6,hs),-w/2+1.4+i*2.9,0,2);put(g,rb(w,w,3,2,P.dk('#101113',.6),.4),0,0,8);put(g,cy(13,.2,HOLE,{seg:40}),0,0,11);for(let i=0;i<7;i++){const h=G(),b=bx(3.4,7,.5,P.dk('#1c1e20',.55));h.add(b);b.position.y=u(8.6);b.rotation.y=.4;h.rotation.z=i*Math.PI*2/7;put(g,h,0,0,11.2)}put(g,cy(6,.8,P.dk('#26282b',.5),{seg:36}),0,0,11.2);for(const a of[-1,1])for(const b of[-1,1]){put(g,cy(2.4,1.2,P.dk('#1b1d20',.5)),a*12,b*12,11);put(g,cy(1.2,.1,HOLE),a*12,b*12,12.2)}part('cfan',g,p,765,80);return g};
  fan(545);fan(1720);
  const cable=(L,r,m)=>{const c=new T.CatmullRomCurve3(L.map(([p,q2,y])=>new T.Vector3(u(X(p)),u(Z(q2)),u(y))));top.add(new T.Mesh(new T.TubeGeometry(c,50,u(r),10),m))},RB=P.dk('#191a1c',.8),RD=P.dk('#5a0a0a',.6);
  cable([[372,690,9],[345,740,10],[350,830,9],[395,882,5],[500,890,4],[600,892,3.6]],1.3,RB);cable([[600,892,3.6],[628,880,5],[640,840,10]],.55,RD);cable([[1462,762,9],[1470,725,13],[1500,700,13],[1530,740,11],[1560,820,8],[1610,885,4],[1690,895,4]],1.3,RB);cable([[1460,768,7],[1461,752,11],[1468,728,13]],.5,RD);
  {const g=G();g.add(bx(5,4,9,P.paint('#e4e1d6',.6)));part('plug',g,1462,775,40)}
  const hdr=()=>{const g=G();for(let r=0;r<2;r++)for(let i=0;i<3;i++){put(g,bx(2.45,2.45,6.4,BLK),(i-1)*2.54,(r-.5)*2.54,0);const p=bx(.6,.6,7.5,P.GOLD);p.rotation.x=Math.PI/2;put(g,p,(i-1)*2.54,-1.2,2+r*2.54)}return g};
  part('j3',hdr(),377,895,36);{const h=hdr();part('hdr2',h,1635,895,36)}
  {const g=G();g.add(bx(4.4,9,9.4,BLK));for(const[y,c]of[[6.8,'#58d43a'],[2.7,'#e02a22']]){const l=cy(1.6,1.5,P.paint(c,.3));l.rotation.x=Math.PI/2;put(g,l,0,-4.5,y)}part('leds',g,1256,893,36)}
  {const g=G();put(g,rb(17,5,1.6,.2,PC,.1),0,0,0);for(let i=0;i<20;i++)put(g,bx(.45,3.6,.06,GO),(i-9.5)*.76,-.4,1.6);for(const e of[-1,1])put(g,rb(1.8,6.5,2.2,.6,P.paint('#d8cfae',.6),.2),e*9.4,.4,0);put(top,g,X(1020),1,-2.2);k.part('edge',g,z(60))}
  for(let i=0;i<5;i++)put(top,bx(1.6,1.6,.8,P.paint('#d9d8cd',.5)),X(1000+i*28),9.5,-.6);
  for(let i=0;i<12;i++)put(top,bx(3,.4,.06,GO),X(1182),Z(890-i*7),1.62);
  {const g=G(),R=P.dk('#6e0b0b',.6);for(const[a,b]of[[0,1035],[1340,1700]])put(g,bx((b-a)*q,3.4,2,R),X((a+b)/2),51,15);for(const[p]of[[40],[700],[860],[1400]])put(g,cy(2,13.4,NI2),X(p),51,1.6);top.add(g);k.part('bar',g,z(170))}
  return}
 const F=EMXFrame(k,P,{ru:{a:3,b:1,c:6}[id]});
 const pl=(n,v)=>{const g=F.slot(n,2),q=v==2?268.4/1679:268.4/1642,x=p=>(p-(v==2?845.5:839))*q,y=p=>((v==2?484:159)-p)*q,part=(i,o,p,r,w)=>{put(g,o,x(p),y(r),1.6);k.part(i,o,z(w))},bnc=(i,p,r)=>part(i,BN(),p,r,44),scr=(p,r,a=3)=>put(g,P.screw(a,1,'#c4c9cc'),x(p),y(r),1.6);
  const base=G();base.add(rb(268.4,41.5,1.6,.4,SL,.1));g.add(base);k.part('plate',base,z(280));
  const V=[];
  if(v==2){for(let r=0;r<7;r++)for(let c=0;c<22;c++){const p=76.5+c*30.76;if(r<5||c<14)V.push([x(p),y(385+r*30.9)])}
   const ho=P.holes(V,1.75);put(g,ho,0,0,1.68);k.part('vents',ho,{...z(130),at:[u(x(400)),u(y(470)),0]});
   {const h=P.holes([[0,16.5*q],[0,-16.5*q]],1.75);put(g,h,x(722),y(555),1.68);k.part('resv',h,{...z(40),at:[0,0,0]})}
   for(const p of[20,1672])for(const r of[449,517])scr(p,r,2.2);for(const[p,r]of[[907,390],[978,553],[763,553],[1617,439],[1617,553]])scr(p,r,2.8);
   for(const[i,p]of[['loop2',979],['in2',1084],['loop1',1189],['in1',1294]])bnc(i,p,407);for(const[i,p]of[['out4',927],['out3',1032],['out2',1136],['out1',1241]])bnc(i,p,510);
   {const o=G();const d=P.dsub(15,18.4,12.7,1);o.add(rb(32.5,13.4,.8,.4,NI2,.1));put(o,d,0,0,.8);part('gpio',o,1475,430,70)}
   for(const[i,p]of[['data2',1337],['data1',1431]]){part(i,P.sfp(15,11),p,558.5,44);const l=G();l.add(rg(1.2,.9,.3,BLK));l.add(cy(.9,.4,P.paint('#3b4a3f',.5)));part(i+'l',l,p+(p<1400?1:-1),506.5,24)}
   part('ctl',P.rj45(16.4,14.4),1541,545.5,48);
   const t=F.print(268,41,8,(c,tx)=>{const w=(s,p,r,h=2.2,o={})=>tx(s,x(p),y(r),h,'#15181a',o.f||'700',o.r||0),R=Math.PI/2;w('evertz',819,480,4.6,{f:'italic 800',r:R});w('3080UEP',795,482,2.7,{r:R});w('RESERVED',750,480,2,{r:R});for(const[a,b]of[[1028,'2'],[1238,'1']])w(b,a,377,2.2,{r:R});for(const p of[1034,1248])w('LOOP',p,448,2,{r:R});for(const p of[1018,1232])w('OUT',p,447,2,{r:R});for(const p of[1119,1329])w('IN',p,451,2,{r:R});['4','3','2','1'].forEach((n,i)=>w(n,[945,1060,1161,1260][i],550,2.2,{r:R}));w('OUTPUTS',1087,578,2.4);w('AES/GPIO',1486,375,2);w('DATA 2',1337,488,2);w('DATA 1',1425,488,2);w('CONTROL',1544,484,1.9);c.strokeStyle='#15181a';c.lineWidth=.35;for(const[a,b]of[[1015,1050],[1225,1258]]){c.beginPath();c.moveTo(x(a),-y(407));c.lineTo(x(b),-y(407));c.stroke()}});put(g,t,0,0,1.75)}
  else{for(let r=0;r<5;r++)for(let c=0;c<22;c++)if(r<4||c>12)V.push([x(86+c*30.1),y(64+r*30.1)]);const ho=P.holes(V,1.75);put(g,ho,0,0,1.68);k.part('vents',ho,{...z(130),at:[u(x(400)),u(y(110)),0]});
   for(const p of[125,225,325,425])bnc('rbnc',p,222);for(const p of[558,650])part('rsfp',P.sfp(14.6,10.4),p,236,44);for(const p of[489,718]){put(g,rg(1.9,1.4,.4,NI2),x(p),y(214),1.6);scr(p,246,2.5)}
   for(const[i,p]of[['vout2',952],['vout1',1051],['in2',1152],['in1',1252]])bnc(i,p,222);for(const[i,p]of[['data2',1385],['data1',1478]])part(i,P.sfp(14.6,10.4),p,236,44);
   for(const[p,i]of[[1316,'2'],[1545,'1']])for(const[r,n]of[[214,'pres'],[246,'act']]){const l=G();l.add(rg(1.9,1.4,.4,NI2));l.add(cy(1.4,.4,P.paint('#3b4a3f',.5)));part(n+i,l,p,r,24)}
   {const o=G();o.add(rb(272*q,33*q,.1,2.6,HOLE));part('open',o,1322,129,70)}scr(758,229,2.9);scr(1585,229,2.9);for(const p of[38,1640])for(const r of[95,223])scr(p,r,1.6);
   const t=F.print(268,41,8,(c,tx)=>{const w=(s,p,r,h=2,o={})=>tx(s,x(p),y(r),h,'#15181a',o.f||'700',o.r||0),R=Math.PI/2;w('evertz',808,158,4.3,{f:'italic 800',r:R});w('3080UEP',790,158,2.4,{r:R});for(const[n,p]of[['OUT 2',899],['OUT 1',999],['IN 2',1102],['IN 1',1202]])w(n,p,256,1.8,{r:R});for(const p of[1298,1562]){w('PRES',p,p<1400?184:199,1.7,{r:R});w('ACT',p,261,1.7,{r:R})}w('SFP2',1385,194,1.6);w('SFP1',1473,194,1.6)});put(g,t,0,0,1.75)}};
 if(id=='a'){pl(1,2);for(const n of[3,4,5])F.plate(n,1,'blank','')}
 if(id=='b')pl(1,1);
 if(id=='c'){for(let i=0;i<7;i++)pl(1+2*i,2);F.plate(15,1,'blank','')}
}
