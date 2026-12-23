/* HEM-2570W and HEM-1770WR in millimetres, from the outside drawings (PDF pages 80 to 82), the front strip (page 14) and the rear (pages 18 and 19). Colors follow the maker's product photos. */
/* connector field. Positions in points of the drawing on PDF page 19: s = mm per point, (x0,y0) = its upper left corner */
const HEM_FIELD=(t,O,x0,y0,z,s=.5216)=>{const {k,q,R,G,M,RP,phil,part,put,r,mark}=t,PX=p=>x0+(p-220.5)*s,PY=p=>y0+(p-90.5)*s*.99,H=Math.PI/2,
 L=(...p)=>{for(let i=0;i<p.length-1;i++)t.ln(R,z+.05,PX(p[i][0]),PY(p[i][1]),PX(p[i+1][0]),PY(p[i+1][1]),.32)},T=(a,x,y,h=2.4)=>t.tx(R,a,PX(x),PY(y),h,z+.06),sc=(x,y,a,b,rot=0)=>{r(phil(2.8,M.SC,1),PX(x),PY(y),z);mark(PX(a),PY(b),z+.05,1,rot)},
 grp=(id,os,vz=220)=>{const g=G();os.forEach(([o,x,y])=>put(g,o,PX(x)-PX(os[0][1]),PY(os[0][2])-PY(y)));r(g,PX(os[0][1]),PY(os[0][2]),z);part(id,g,vz)},B=(x,y)=>[RP.bnc(),x,y],J=(x,y)=>{const o=RP.rj(16,16);o.rotation.z=-H;return [o,x,y]};
 L([220.5,90.5],[382.5,90.5],[382.5,355],[220.5,355],[220.5,90.5]);L([299.5,90.5],[299.5,286]);L([338.5,90.5],[338.5,355]);L([220.5,178.7],[299.5,178.7]);L([338.5,185],[382.5,185]);L([220.5,286],[338.5,286]);L([262.5,179],[262.5,189],[232,204.5],[220.5,204]);L([252.5,286],[252.5,298.7],[220.5,298.7]);
 L([242.5,206],[236.7,209],[236.7,258]);L([236.7,237.5],[242,237.5]);r(k.plate([[-1.5,1.7],[1.5,1.7],[0,-2]].map(p=>p.map(v=>v*q)),.05*q,M.W,0),PX(236.7),PY(249.5),z+.05);L([278.7,209],[278.7,219]);L([291,301],[306,301]);L([291,336],[306,336]);
 T('DVI',258.5,135.5,2.6);T('PARALLEL',318.8,99.3,2.5);T('REMOTE',316,105.6,2.5);T('TEST',358,104.5,2.5);T('3G/HD/SD',239.8,186);T('SDI',228.8,196.4);T('CH A',254,204.3);T('CH B',254,238.6);T('MONITOR',245.7,263.3);T('OUT',254.5,270);T('RS-485',316,192.6,2.5);T('IN',318,204);T('OUT',318,243.6);T('AUDIO',360,209.3);T('IN',358.8,220.7);T('L',375,237.3);T('R',375,265.8);T('OUT',358.5,289.6);T('L',375,306);T('R',375,332.3);T('VBS',235,292.6);T('CH A',254,306.3);T('CH B',254,340.8);
 sc(256,101.5,243.5,101);sc(256,169,243.5,169);sc(375.5,100.5,376,115,H);sc(339,185.5,350,194,2.6);sc(268,215,255,215.8);sc(268.5,250,255,250);sc(268.5,319.5,255,320.4);sc(308.5,318.5,295,320.4);sc(344,252,341.5,265,1.3);sc(344,319.5,342,333,1.3);r(t.cy(1,.1,M.HOLE),PX(290),PY(250),z);
 O.dvi('dvi',PX(278.5),PY(135),z);O.hd15('premote',PX(318.3),PY(143),z);O.de9('testc',PX(358),PY(143),z);
 grp('sdiab',[B(278.7,197),B(278.7,231.5)]);grp('mout',[B(278.7,266.5)]);grp('vbs',[B(278.7,301),B(318.5,301),B(278.7,336),B(318.5,336)]);grp('rs485',[J(319,223.5),J(319,262)]);const w='#d9dcd9',c='#a01d1d';grp('ain',[[O.rca(w),358,238.5],[O.rca(c),358,265.5]]);grp('aout',[[O.rca(w),358,305.5],[O.rca(c),358,332.5]])};
/* front: o = {S0 top of the strip, beam lines, columns, screen, active picture, place of the parts} */
const HEM_FRONT=(t,o)=>{const {k,q,M,F,G,X,Y,box,part}=t,{W,H}=t,w=[o.col,o.y1,W-o.col,o.y2],Z=-5;
 t.frame(0,0,W,o.S0,w,-10,0);t.frame(0,0,W,H,w,-o.F+.6,-10);box(F,0,W,o.S0,H,-11,Z,M.BLK);box(F,.5,W-.5,.5,H-.5,-o.F,-o.F+.6,M.BK2);
 for(const x of [0,W-3.5])box(F,x,x+3.5,o.S0+.4,H,Z,0,M.BLK,.6);box(F,0,W,o.y0-.25,o.y0+.25,-.05,.03,M.HOLE);
 t.screen(w,o.pic,9);t.tx(F,'Ikegami',o.logo[0],o.logo[1],o.logo[2],.08);t.tally('tally',W/2+.3,o.tally,50.5,6.4);
 HLM_STRIP_24(t,HLM_OLD(t),o.mx,o.sy,Z,'hem');const S=t.strip(Z);S.jack('phones',...o.phones,5);t.phoneSign(F,Z+.05,o.phones[0],o.phones[1]-9.6);S.usb('usb',...o.usb,{flat:1,w:7.6,h:16});t.usbSign(F,Z+.05,o.usb[0],o.usb[1]+7.8,.85);t.tx(F,o.name,...o.np,2.7,Z+.06,{color:'#5aa9d6'});
 {const [a,b]=o.sp,y0=o.S0+2,l=t.grid(a+1,b-1,y0,H-5,2.8,1.4),g=G(),h=t.holes([...l,...l.map(([x,y])=>[W-x,y])],.72,8);h.position.z=.04*q;g.add(h);g.position.z=Z*q;F.add(g);part('speaker',g,380,{at:[X((a+b)/2),Y(o.S0+18),0]})}
 for(const x of [3,W-3])for(const y of [o.S0+7,o.S0+30])t.at(F,t.phil(1.4,M.SCB,.4),x,y,.02)};
/* cover of the option slot: center, size, screws, screw and mark beside it */
const HEM_OPT=(t,D,x0,x1,y0,y1,scr,side)=>{const {q,G,M,put,phil,part}=t,x=(x0+x1)/2,y=(y0+y1)/2,g=G();g.add(t.rb(x1-x0,y1-y0,1.5,2,'#15171a',.006));for(const [a,b] of scr)put(g,phil(2.8,M.SC,1),a-x,y-b,1.5);t.r(g,x,y,D);part('option',g,330,{at:[0,0,1.6*q]});t.r(phil(2.8,M.SC,1),side[0],side[1],D);t.mark(side[0],side[1]-8,D+.05,-1,Math.PI/2);t.mark(side[0],side[1]+8,D+.05,1,Math.PI/2)};
/* sides of housing and case. xl, xr = distance from the center to the case on the viewer's left and right; dots = [depth from, to, y from, to] */
const HEM_SIDE=(t,[xl,xr],front,cas,dots,top)=>{const {k,q,M,X,Y,phil,cy,G,part}=t,{W}=t;
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*W/2*q,0,0),c=k.face(null,s,g<0?-xl*q:xr*q,0,0);let one=1;for(const [d,y,m] of front){const o=G();if(m=='t'){o.add(t.ring(2.6,1.9,.12,'#2b2e31'));o.add(cy(1.9,.08,M.HOLE))}else o.add(m=='h'?cy(1.2,.08,M.HOLE):phil(3,M.SCB,1));k.put(f,o,g*d*q,Y(y));if(m=='t'&&y>100&&one){one=0;part('side',o,300)}}for(const [d,y] of cas)k.put(c,phil(3,M.SCB,1),g*d*q,Y(y));
  for(const [a,b,y0,y1] of dots)for(let j=0,y=y0;y<=y1;y+=3.05,j++)for(let d=a+(j%2?1.7:0);d<=b;d+=3.4)k.put(c,cy(1.15,.05,M.HOLE,{seg:8}),g*d*q,Y(y),.02*q)}
 for(const [s,yy,pts] of top){const f=k.face(null,s,0,Y(yy),0),v=s=='top'?1:-1;for(const [x,d,m] of pts)k.put(f,m?cy(m,.06,M.HOLE):phil(3,M.SCB,1),X(x),v*d*q,0)}};
window.HEM_BODY=(k,id)=>({
'1770':()=>{const t=HLM_KIT(k,{W:428,H:301,q:1/31}),O=HLM_OLD(t),{M,R,box,phil,G,q,cy}=t,D=98,r=(x,y)=>t.r(phil(2.6,M.SC,1),x,y,D);
 HEM_FRONT(t,{F:49.6,S0:260,y0:15.5,y1:28,y2:242.4,col:5.5,pic:[31.1,32,396.9,237.7],logo:[34,9,6.2],tally:8.2,mx:81.3,sy:264.2,phones:[341,281],usb:[367.3,271],np:[370,293],name:'HEM-1770WR',sp:[6,42]});
 box(R,3,425,3.5,298,49.6,D,M.CH,2);
 t.fan('fan',50.5,60,D,[82,82],{s:33});r(41,115);t.mark(33,115,D+.05);O.mainsw(39,131,D,18,22,0);t.tx(R,'POWER',57,131.5,2.4,D+.06);
 t.acin(33,172,D,[24,-2],[22,27,20]);r(24,198);t.mark(16.5,198,D+.05);t.xlr4('dcin',33,214,D);t.tx(R,'DC IN 12V',57,211,2.3,D+.06);r(33,258);t.mark(25,258,D+.05);
 {const z=D+.05,cx=52.5,c=230.5;t.r(t.ring(6.6,6.3,.05,M.W),cx,c,z);for(const [a,b,s] of [[0,-4.3,'4'],[3.7,-1.9,'3'],[3.7,2.2,'2'],[0,4.4,'1']]){t.r(t.ring(1.8,1.55,.05,M.W),cx+a,c+b,z);t.tx(R,s,cx+a,c+b,2,z)}for(let i=0;i<=4;i++)t.ln(R,z,61,222+i*4,74,222+i*4,.22);for(const x of [61,65,74])t.ln(R,z,x,222,x,238,.22);['GND','NC','NC','12V'].forEach((s,i)=>{t.tx(R,String(i+1),63,224+i*4,2,z);t.tx(R,s,69.5,224+i*4,2,z)})}
 for(const [x,s] of [[62,1],[138,-1]]){t.ln(R,D+.05,x,200,x+6*s,200,.6);t.ln(R,D+.05,x,200,x,204,.6)}
 HEM_OPT(t,D,285,409.5,44,148,[[289,48],[347,47],[405,48],[289,83],[405.5,96],[289,144],[405,144]],[281.5,81]);{const h=t.grid(285.5,402.5,19,41,6,3.6);t.hrow(R,h,1.6,D+.03)}
 HEM_FIELD(t,O,317,151,D);for(const [x,a,b] of [[11,130,206],[420,42,118],[420,207,283]])t.bar(x,a,b,D-1,D+18,2.5);
 const xs=[165.5,265.5],at=(...y)=>y.flatMap(v=>xs.map(x=>[x,v]));t.thread(at(125,225),D+.03,1.9,'vesa',360);t.thread(at(25,37),D+.03,1.9,'gr',300);t.thread([...at(62,162),[165.5,257],[222,273]],D+.03);t.thread(at(50,245),D+.03,.9);
 HEM_SIDE(t,[211,211],[[40,15],[40,51,'t'],[40,150.5,'t'],[40,250,'t'],[40,285],[24,150.5]],[[56.5,40],[56.5,70],[56.5,220],[56.5,260]],[[74,91,112,284]],[['top',0,[[39,39,2],[214,39,2],[389,39,2],[19,45.5],[411,45.5],[214,30]]],['top',3.5,[60,160,270,370].map(x=>[x,58])],['bottom',301,[94,214,334].map(x=>[x,30,1.5])]]);
},
'2570':()=>{const t=HLM_KIT(k,{W:585,H:398,q:1/42}),O=HLM_OLD(t),{M,R,box,phil,part,G,q,X,Y,cy,put}=t,D=102.8,B=61,r=(x,y,z=D)=>t.r(phil(z==D?2.6:4,z==D?M.SC:M.SCB,z==D?1:2),x,y,z);
 HEM_FRONT(t,{F:B,S0:358,y0:16.5,y1:27.5,y2:342,col:7,pic:[20.8,31.7,564.2,337.4],logo:[38,9,7.4],tally:8.8,mx:169.5,sy:362.5,phones:[431,382],usb:[457,371],np:[459,391],name:'HEM-2570W',sp:[6,41]});
 for(const s of [-1,1])box(R,s<0?-.05:584.7,s<0?.3:585.05,.5,397.5,40.8,41.2,M.HOLE);
 {const p=[[69,39],[73,35],[516,35],[520,39],[520,387],[516,391],[73,391],[69,387]],o=k.ext(t.path(new t.T.Shape,p),1.2*q,M.CH,.004);o.position.z=B*q;R.add(o)}box(R,81,509,47,379,B,D,M.CH,2);
 for(const [x,y] of [[25,22],[215,22],[375,22],[565,22],[55,172],[535,172],[25,330],[565,330]])r(x,y,B);for(const x of [102,502])r(x,386,B+1.2);for(const x of [32,44,546,558])for(const y of [110,210])t.r(cy(1.1,.06,M.HOLE),x,y,B);
 t.fan('fan',124,90,D,[82,81],{s:33});t.acin(134.5,308,D,[0,-20.5],[24,30,22],-Math.PI/2);r(111,297);t.mark(103,297,D+.05);O.mainsw(175,314,D,22,16);r(192,316);t.mark(199.5,316,D+.05,-1);
 for(const [x,s] of [[121,1],[196,-1]]){t.ln(R,D+.05,x,220,x+6*s,220,.7);t.ln(R,D+.05,x,220,x,225,.7)}
 HEM_OPT(t,D,363,488,86,190,[[368,90],[426,90],[484,90],[368,126],[485,138],[368,187],[484,187]],[360.5,123]);
 {const g=(...a)=>t.grid(...a,6,3.6);t.hrow(R,[...g(358.5,483,53,81),...g(90,153,351,373),...g(437,499,351,373)],1.6,D+.03)}
 HEM_FIELD(t,O,396,194,D);for(const [x,a,b] of [[95,262,338],[495,92,168],[495,262,338]])t.bar(x,a,b,D-1,D+16,2.5);t.thread([[245,151],[345,151],[245,251],[345,251]],D+.03,1.9,'vesa',420);
 /* handle: plate on the housing, two arms and the ribbed grip */
 {const g=G(),RU=k.mat('#122650',{roughness:.9,metalness:0}),x=295.5,at=(o,a,y,z)=>put(g,o,a-x,-y,z);at(t.rb(137,28,3,1.5,M.CH,.004),x,30,0);for(const a of [245,345])for(const y of [27,38])at(phil(3,M.SC,1),a,y,3);
  for(const a of [227,360]){const s=k.shape([[0,16],[0,44],[4,44],[46,15],[46.5,8],[43,3.5],[37,3],[32,6]].map(([d,y])=>[d*q,-y*q])),o=k.ext(s,4*q,M.CH,.01),m=G();o.rotation.y=-Math.PI/2;m.add(o);at(m,a+4,0,0)}
  const gr=G();gr.add(cy(7.6,129,RU));for(let i=0;i<32;i++){const b=t.ring(8.3,7.4,2,RU);b.position.z=(1+i*4)*q;gr.add(b)}gr.rotation.y=Math.PI/2;at(gr,231,11,39);t.r(g,x,0,B+1.2);part('handle',g,420,{at:[0,-11*q,47*q]})}
 HEM_SIDE(t,[216.5,211.5],[[30.5,20],[30.5,200],[30.5,385],[48.5,50,'h'],[48.5,200,'h'],[48.5,350,'h']],[[73.8,136],[73.8,335]],[[66,95,68,92],[66,88,150,222],[66,88,242,302],[66,95,350,368]],[['top',0,[[43.5,30],[293,30],[543,30],...[68,218,368,518].map(x=>[x,48,1.2])]]]);
 HLM_STAND24(t,D-86,{dx:13.2,dy:3.5,ax:4});
}})[id]();
