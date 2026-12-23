/* HLM-2460W, HLM-1760WR and HLM-960WR in millimetres, from the operation manual: outside drawings on PDF pages 78, 81 and 84, front strip on page 14, rear on pages 18 and 19.
   The proportions of the 2460W's strip and its colors follow the maker's product photos. */
window.HLM60=(k,id)=>({
'2460':()=>{const t=HLM_KIT(k,{W:562,H:398,q:1/40}),{M,F,R,box,phil,part,put,G,q,X,Y,cy,rb,bx}=t,S0=359.7;
 t.frame(0,0,562,S0,[16,17,546,351],-8,0);t.frame(0,0,562,398,[16,17,546,351],-30.7,-8);box(F,1,561,1,397,-31.3,-30.7,M.BK2);box(F,0,562,0,398,-48,-31.3,M.BLK,1);
 t.screen([16,17,546,351],[20.8,22,541.2,348],6);t.tx(F,'Ikegami',38,9,6.4,.08);t.tally('tally',281,7.4,49,6.4);t.irw('ir',334,7.4,5);t.tx(F,'HLM-2460W',531,354.6,3.4,.08);
 HLM_STRIP_L(t,172.7,S0,-8);
 {const l=t.grid(17,71,S0+8,S0+29.3,4,3.02,(x,y)=>x<56+(y-S0-8)*.68),g=G();const a=t.holes([...l,...l.map(([x,y])=>[562-x,y])],1.15);a.position.z=.04*q;g.add(a);g.position.z=-8*q;F.add(g);part('speaker',g,420,{at:[X(38),Y(S0+18),0]})}
 /* rear: flange with the tab for the handle, and the case */
 {const s=t.path(new t.T.Shape,[[56,38],[59,35],[212,35],[212,16],[215,13],[346,13],[349,16],[349,35],[503,35],[506,38],[506,388],[503,391],[59,391],[56,388]]),o=k.ext(s,1.2*q,M.CH,.004);o.position.z=48*q;R.add(o)}
 box(R,67,495,47,379,49,86,M.CH,1);
 for(const [x,y] of [[40,21],[200,21],[359,21],[520,21],[30,88],[532,88],[30,208],[532,208],[30,328],[532,328]])t.r(phil(3.4,M.SC,2),x,y,48);for(const x of [87,484])t.r(phil(3.4,M.SC,2),x,384,49.2);
 t.fan('fan',110,87.5,86,[82,81],{s:33});
 t.acin(110,298,86,[24,0],[23,29,22]);t.r(phil(2.4,M.SC,1),102,241,86);t.mark(95,241,86.05);t.r(phil(2.4,M.SC,1),118,273.5,86);t.mark(125,273.5,86.05,-1);t.r(phil(2.4,M.SC,1),102.5,324,86);t.mark(95,324,86.05);
 for(const [x,a,b] of [[81,261,335],[480,91,167],[480,261,335]])t.bar(x,a,b,85,104);
 for(const [x,y,a,b] of [[142,273.5,1,1],[217,273.5,-1,1],[142,324,1,-1],[217,324,-1,-1]]){t.ln(R,86.05,x,y,x+a*5,y,.4);t.ln(R,86.05,x,y,x,y+b*5,.4)}
 t.conn19(386,174,86,.1937,4.6);
 t.thread([[231,149],[331,149],[231,249],[331,249]],86.03,1.9,'vesa',420);t.thread([[231,25],[331,25],[231,37],[331,37]],49.25,1.9,'gr',300);
 /* sides, top */
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*281*q,0,0),z=d=>g*d*q,c=k.face(null,s,g*214*q,0,0),pl=(o,d,y,z0=0)=>k.put(f,o,z(d),Y(y),z0*q),pc=(o,d,y,z0=0)=>k.put(c,o,z(d),Y(y),z0*q);
  for(const y of [48,198,348])pl(cy(1.1,.1,M.HOLE),39,y);for(const y of [134,333]){const o=G();o.add(t.ring(4,2,.2,'#2b2e31'));o.add(cy(2,.1,M.HOLE));pc(o,61,y)}
  for(const [a,b] of [[66,87],[147,219],[250,299],[346,366]])for(let j=0,y=a;y<=b;y+=3,j++)for(let d=60+(j%2?1.6:0);d<82;d+=3.2)if(d<78||a==66||a==346)pc(cy(1.05,.05,M.HOLE,{seg:8}),d,y,.02)}
 {const f=k.face(null,'top',0,Y(0),0),c=k.face(null,'top',0,Y(47),0);for(const x of [206,356])k.put(f,cy(1.1,.05,M.HOLE),X(x),39*q);k.put(c,phil(3.4,M.SC,1),0,62*q)}
 HLM_STAND24(t);
},
'1760':()=>{const t=HLM_KIT(k,{W:428,H:301,q:1/31}),{M,F,R,box,phil,part,G,q,X,Y,cy}=t,S0=265,w=[16,17.5,412,254];
 t.frame(0,0,428,S0,w,-6,0);t.frame(0,0,428,301,w,-49.6,-6);box(F,.5,427.5,.5,300.5,-50.2,-49.6,M.BK2);box(F,w[0]-1,w[2]+1,w[1]-1,w[3]+1,-8,-4.05,M.BK2);
 t.screen([29.5,32,398.3,240.8],[30,32.5,397.8,240.3],3.8,-3.8);for(const x of [5.2,16.5,411.5,421])t.ln(F,.02,x,19,x,250,.2);for(const x of [11,416.5])for(const y of [22,248])t.at(F,phil(1.8,M.SCB,.4),x,y);
 t.tx(F,'Ikegami',28,9,6.2,.08);t.tally('tally',212.5,8,50,5.4);t.irw('ir',267,8,4);t.tx(F,'HLM-1760WR',399,260,3,.08);
 HLM_STRIP_L(t,50.5,S0,-6);
 {const g=G(),a=t.holes(t.grid(377.5,423.5,269,298,3.36,1.55),.82,10);a.position.z=.04*q;g.add(a);g.position.z=-6*q;F.add(g);part('speaker',g,330,{at:[X(400),Y(283),0]})}
 box(R,3.5,424.5,4,297,50,80,M.CH,2);
 t.fan('fan',55,60.5,80,[82,81],{s:33});t.xlr4('dcin',47.5,153,80);t.tx(R,'DC IN 12V',70,153,2.4,80.06);t.pinCard(80.05,93,155,101,147);t.acin(50,194,80,[20,0],[23,29,18]);
 for(const [x,y,m,s] of [[41,136,33,1],[58,168.5,65,-1],[41.5,219,34,1]]){t.r(phil(2.6,M.SC,1),x,y,80);t.mark(m,y,80.05,s)}
 {const g=G();g.add(t.rb(75,50,.3,.5,'#141618',.002));t.r(g,87.5,246,80);part('label',g,260)}
 t.conn19(331.5,96,80,.1955);for(const x of [23.5,403.5])t.bar(x,143,219,79,98);
 t.thread([[163.7,125],[263.7,125],[163.7,225],[263.7,225]],80.03,1.9,'vesa',360);t.thread([[163.7,26],[263.7,26],[163.7,38],[263.7,38]],80.03,1.9,'gr',300);t.thread([[163.7,62],[263.7,62],[163.7,162],[263.7,162],[163.7,257],[220,273.5]],80.03);
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*214*q,0,0),c=k.face(null,s,g*210.5*q,0,0),z=d=>g*d*q;for(const y of [51.5,151,250.5]){const o=G();o.add(t.ring(2.6,1.9,.12,'#2b2e31'));o.add(cy(1.9,.08,M.HOLE));k.put(f,o,z(40),Y(y));if(y==151)part('side',o,300)}for(const y of [40,70,221,261])k.put(c,phil(2.8,M.SC,1),z(56),Y(y));
  for(let j=0,y=73;y<=262;y+=3.05,j++)for(let d=64;d<78;d+=3.2)k.put(c,cy(1.05,.05,M.HOLE,{seg:8}),z(d+(j%2?1.6:0)),Y(y),.02*q)}
 for(const [s,yy,yc,pts,d] of [['top',0,4,[39,214,389],39],['bottom',301,297,[94,214,334],30]]){const f=k.face(null,s,0,Y(yy),0),c=k.face(null,s,0,Y(yc),0),v=s=='top'?1:-1;for(const x of pts)k.put(f,cy(1.8,.06,M.HOLE),X(x),v*d*q,0);for(const x of [58,158,269,369])k.put(c,phil(2.8,M.SC,1),X(x),v*56.5*q,0)}
},
'960':()=>{const t=HLM_KIT(k,{W:222.4,H:173,q:1/17}),{M,F,R,box,phil,part,G,q,X,Y,cy,put}=t,w=[7,16,215.4,139.3],Z=-4;
 box(F,0,222.4,0,13.3,-19.3,0,M.BLK,1);t.frame(0,13,222.4,140,w,-19.3,Z);box(F,0,222.4,140,146.6,-19.3,0,M.BLK,.6);box(F,0,222.4,146.4,173,-19.3,Z,M.BLK);for(const a of [0,218.9])box(F,a,a+3.5,146.8,173,Z,0,M.BLK,.6);
 box(F,.4,222,.4,172.6,-19.8,-19.2,M.BK2);box(R,0,222.4,0,173,19.7,69.5,M.BLK,3);
 t.screen(w,[11.05,21,211.35,134.3],8.5,Z);for(const x of [4.3,218])for(const y of [17,138.3])t.at(F,phil(1.6,M.SCB,.4),x,y,Z);
 t.tx(F,'Ikegami',20,7,4.6,.06);t.tally('tally',111.2,6.4,49,5);t.irw('ir',154.5,6.4,4.2);t.tx(F,'HLM-960WR',201,143.4,2.4,.06);
 const S=t.strip(Z),B=(id,x,y,s,dx=0)=>{S.btn(id,x,y,8.8,3.7,1.7);S.lb(s,x+dx,y-4.1,1.75)},L=(id,x,y)=>S.led(id,x,y,.85);
 t.pwrSign(F,Z+.03,8.3,155.2);L('pled',13.2,155.3);S.pwr('power',10.6,162,7.4,6.2);S.st(t.rb(1.7,9.4,1.6,.8,M.BLK,.01),16.6,161.6);
 B('menu',24.6,153.4,'MENU');B('sinput',36.7,153.4,'S-INPUT',2.2);L('sled',32.4,149.1);B('preset',24.6,163.6,'PRESET');B('esc',36.7,163.6,'ESC');
 S.sel('select',55.3,158.4,7);S.lb('SELECT',55,170.1,1.75);S.arrowEnds(55.3,158.4,9.4);
 {const g=G();[[152.3,'SDI',70.7,154.9],[158.6,'HDMI',71.4,161.6],[165.6,'VBS',70.9,168.3]].forEach(([v,s,a,b],i)=>{const o=S.led('',0,0,.85);g.add(o);o.position.set(X(68.6),Y(v),0);S.lb(s,a,b,1.55);S.ln([64.5,65.6,64.5][i],[154.3,158.5,162.8][i],67.5,v,.24)});F.add(g);g.position.z=Z*q;part('inled',g,150,{at:[X(68.6),Y(158.6),0]})}
 B('f1',80,153.4,'F1');B('f2',92,153.4,'F2');B('f3',80,163.6,'F3');B('f4',92,163.6,'F4');for(const x of [76.4,88.4])for(const y of [149.1,159.4])L('fled',x,y);B('mono',103.6,153.4,'MONO');B('marker',103.6,163.6,'MARKER');
 [['chroma',120.5,'CHROMA'],['bright',135,'BRIGHT'],['cont',149.6,'CONT'],['audio',164.2,'AUDIO']].forEach(([i,x,s])=>{S.knob(i,x,160.2,6.4);S.lb(s,x,151.9,1.75)});S.ln(120.5,170.2,149.6,170.2);for(const x of [120.5,135,149.6])S.ln(x,166.9,x,170.2);S.lb('MANUAL',158.4,169.7,1.65);S.ln(151,170.6,153,170.6);S.ln(151.5,168.8,152.5,168.8);for(const x of [151.5,152.5])S.ln(x,168.8,x,170.6);
 t.usbSign(F,Z+.05,179.8,150.4,.8);S.usb('usb',180,160.8);S.jack('phones',191,157.2,4);t.phoneSign(F,Z+.05,195.4,150.6);
 {const g=G(),a=t.holes(t.grid(193,218,154.2,168.4,3.35,2.35,(x,y)=>x>202.6-(y-154.2)*.64),.95);a.position.z=.04*q;g.add(a);g.position.z=Z*q;F.add(g);part('speaker',g,190,{at:[X(206),Y(162),0]})}
 /* rear */
 const z=69.5;{const g=G();g.add(cy(12.2,.8,M.CH));put(g,t.ring(12.2,10.6,1.2,M.CH),0,0,.4);put(g,cy(10.4,.1,M.HOLE),0,0,.8);put(g,cy(7.2,1,M.CH),0,0,.5);for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.39,b=t.bx(4,1.6,.7,M.CH);b.rotation.z=a;put(g,b,Math.cos(a)*9,Math.sin(a)*9,1)}for(const [a,b] of [[10,10.2],[-10,-10]]){put(g,cy(3.4,.8,M.CH),a,b);put(g,phil(2.4,M.SC,.8),a,b,.8)}t.r(g,17.3,17.5,z);part('fan',g,170)}
 t.pinCard(z+.05,24.2,42.5,1.9,34.5);t.xlr4('dcin',24.3,72,z);t.tx(R,'DC IN 12V',47,71.5,2.2,z+.06);t.acin(26,110,z,[19.5,-1],[21.5,27.5,24]);
 for(const [x,y,m,s] of [[17.5,53.5,10.5,1],[34.5,86,41.5,-1],[17.5,136,10,1]]){t.r(phil(2.6,M.SC,1),x,y,z);t.mark(m,y,z+.05,s)}
 {const g=G();g.add(t.rb(58,23.5,.3,.4,'#141618',.002));t.r(g,34,159,z);part('label',g,190)}
 t.hrow(R,[[47.5,41],[47.5,46],[47.5,51.5],[57,127],[57,132],[57,137]],.9,z+.03);t.thread([[78.5,9],[142.5,9],[78.5,166.5],[142.5,166.5],[8,61.5],[214.5,61.5]],z+.03,1.5,'batt',230);
 t.conn19(156,6.1,z,.1937);{const g=G();g.add(t.holes([155.5,159.5,163.2,167.2].flatMap((y,j)=>[...Array(10)].map((_,i)=>[(j%2?149.6:152)+i*6-(j==1?3:0),y])),1.25));g.position.z=(z+.04)*q;R.add(g)}t.r(phil(2.8,M.SC,1),210,162.5,z);t.mark(214,156,z+.05,-1,-1);
 const cap=()=>{const g=G();g.add(t.ring(7.4,5.6,.25,'#16181a'));g.add(cy(5.6,.06,'#030303'));g.add(t.ring(4.2,3.4,.1,'#2a2d2f'));put(g,phil(2.6,M.SC,.3),0,0,.02);return g},th=()=>{const g=G();g.add(t.ring(2.2,1.5,.12,'#2b2e31'));g.add(cy(1.5,.08,M.HOLE));return g};
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*111.2*q,0,0),y=d=>g*d*q;for(const v of [35,132.5])k.put(f,cap(),y(40.5),Y(v));for(const v of [12.2,161])k.put(f,th(),y(40.5),Y(v))}
 for(const [s,yy,c,h] of [['top',0,[[38.7,35.8],[110.8,43.5],[183,35.8]],[[54.5,43.5],[168,43.5],[54.5,63.5],[168,63.5]]],['bottom',173,[[31.2,40],[128.2,40]],[[54.5,40],[168,40],[54.5,60],[168,60]]]]){const f=k.face(null,s,0,Y(yy),0),v=s=='top'?1:-1;for(const [x,d] of c)k.put(f,cap(),X(x),v*d*q);const g=G();for(const [x,d] of h)k.put(g,th(),X(x),v*d*q);f.add(g);part('side',g,220,{at:[X(54.5),v*43.5*q,0]})}
}})[id]();
