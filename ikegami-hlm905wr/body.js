/* HLM-905WR in millimetres, from the outside drawing (PDF page 72), the front strip (page 14) and the rear (pages 17 and 18). Colors follow a maker's photo of the sister model HLM-904WR. */
window.HLM_BODY=k=>{const t=HLM_KIT(k,{W:222.4,H:173,q:1/17}),O=HLM_OLD(t),{M,F,R,box,phil,part,put,G,q,X,Y,cy,rb,r,mark,ln,tx,RP}=t,w=[8.3,15.7,214.1,139],Z=-4.6,D=69.5;
 box(F,0,222.4,0,14,-19.5,0,M.BLK,1);t.frame(0,13.7,222.4,141.3,w,-19.5,Z);box(F,0,222.4,141,146.6,-19.5,0,M.BLK,.6);box(F,0,222.4,146.4,173,-19.5,Z,M.BLK);for(const a of [0,218.9])box(F,a,a+3.5,146.8,171.5,Z,0,M.BLK,.6);
 for(const a of [0,220])box(F,a,a+2.4,13.9,141.2,Z,0,M.BLK,.4);box(F,.4,222,.4,172.6,-20,-19.4,M.BK2);box(R,.6,221.8,.6,172.4,19.9,D,M.BLK,3);
 t.screen(w,[14.2,19.5,208.2,135.8],8.5,Z);for(const x of [5.2,216.9])for(const y of [17,137.9])t.at(F,phil(1.6,M.SCB,.4),x,y,Z);
 tx(F,'Ikegami',20.5,7.7,4.6,.06);t.tally('tally',111.3,6.2,49,5.2);tx(F,'HLM-905WR',204,144.2,2.4,.06);
 const S=t.strip(Z),B=(id,x,y,s,dx=0)=>{S.btn(id,x,y,8.6,3.7,2.8);S.lb(s,x+dx,y-3.6,1.8)},P=p=>p.map(([a,b])=>[a*q,b*q]),st=(id,o,x,y)=>{const g=G();g.add(o);S.st(g,x,y);part(id,g,150,{press:1});return g};
 S.led('pled',7.7,157.3,1.05);t.pwrSign(F,Z+.03,12,157.3);S.pwr('power',11.2,163.7,8.3,6.2);
 B('ment',25.2,156.6,'MENU/ENT',-2.1);B('esc',25.2,164.7,'ESC');B('preset',37.1,156.6,'PRESET');
 for(const a of [[42.6,151.6,74.8,151.6],[74.8,151.6,74.8,169],[74.8,169,42.6,169],[42.6,169,42.6,151.6],[42.6,155,51.6,155],[51.6,155,51.6,151.6]])S.ln(...a,.28);
 S.lb('INPUT',47.1,153.3,1.8);S.lb('VBS',49.5,156.5,1.7);S.lb('[TST]',71.1,153.4,1.6);S.lb('SDI',71.8,156.5,1.7);S.lb('A',64.4,155.3,1.8);S.lb('B',64,166.1,1.8);S.ln(65.4,166.1,67.1,166.1,.28);S.led('chbled',68.3,166.1,.95);
 const side=()=>k.plate(P([[-3.3,0],[-.8,-3],[3.3,-3],[3.3,3],[-.8,3]]),2.6*q,M.BTN,.01),rt=side();rt.rotation.z=Math.PI;st('left',side(),49.7,160.7);st('right',rt,67.5,160.7);st('updown',k.plate(P([[-3.8,-4.2],[-1.7,-7.2],[1.7,-7.2],[3.8,-4.2],[3.8,4.2],[1.7,7.2],[-1.7,7.2],[-3.8,4.2]]),2.6*q,M.BTN,.01),58.6,160.7);
 B('f1',80.3,156.6,'F1');B('f2',80.3,164.7,'F2');B('aspect',92.1,156.6,'ASPECT');B('mono',92.1,164.7,'MONO');B('scan',104.2,156.6,'SCAN');B('mark',104.2,164.7,'MARK');
 [['chroma',121.1,'CHROMA'],['bright',135.6,'BRIGHT'],['cont',150.2,'CONT'],['audio',164.6,'AUDIO']].forEach(([i,x,s])=>{S.knob(i,x,161.3,6.4);S.lb(s,x,153,1.8)});
 {const g=G();t.usbSign(g,0,111.2,86.5,.8);g.rotation.z=Math.PI/2;t.at(F,g,173.9,165.6,Z+.05)}S.usb('usb',180.5,161.8,{w:8.4,h:15.6});S.jack('phones',191.6,157.9,3.9);t.phoneSign(F,Z+.05,196.8,154.3);
 {const p=[];for(let j=0;j<7;j++)for(let i=0;i<10;i++){const x=(j%2?216:217.5)-i*2.74,y=154.3+j*2.32;if(x>200.4-j*1.37)p.push([x,y])}const g=G(),a=t.holes(p,.95);a.position.z=.04*q;g.add(a);g.position.z=Z*q;F.add(g);part('speaker',g,190,{at:[X(208),Y(161),0]})}
 /* rear, left half */
 {const g=G();g.add(cy(11.9,.8,M.CH));put(g,t.ring(11.9,10.6,1.2,M.CH),0,0,.4);put(g,cy(10.4,.1,M.HOLE),0,0,.8);put(g,cy(7.1,1,M.CH),0,0,.5);for(let i=0;i<8;i++){const a=i/8*Math.PI*2,b=t.bx(4,1.4,.7,M.CH);b.rotation.z=a;put(g,b,Math.cos(a)*9,Math.sin(a)*9,1)}for(const [a,b] of [[10,10.1],[-10,-10]]){put(g,cy(3.2,.8,M.CH),a,b);put(g,phil(2.6,M.SC,.8),a,b,.8)}r(g,20.8,16.6,D);part('fan',g,170)}
 for(let i=0;i<=4;i++)ln(R,D+.05,6,33.5+i*4.05,18,33.5+i*4.05,.25);for(const x of [6,10.2,18])ln(R,D+.05,x,33.5,x,49.7,.25);['GND','NC','NC','12V'].forEach((s,i)=>{tx(R,String(i+1),8.1,35.6+i*4.05,1.7,D+.06);tx(R,s,14.1,35.6+i*4.05,1.7,D+.06)});
 {const g=G(),L=t.ring(6.7,6.5,.05,M.W);g.add(L);[[0,4.2],[-3.6,2.1],[-3.6,-1.9],[-.2,-4.4]].forEach(([a,b],i)=>{put(g,t.ring(1.8,1.6,.05,M.W),a,b);put(g,k.text(String(i+1),{h:1.8*q,w:600}),a,b,.06)});r(g,31.2,40.6,D+.03)}
 t.xlr4('dcin',24.9,66.3,D);tx(R,'DC IN 12V',46.5,66.5,2.2,D+.06);t.acin(26.8,107.8,D,[18.5,-1],[21,29,24]);
 for(const [x,y,m,s] of [[24.8,50.3,33.5,-1],[59.3,33],[115.4,119],[210.4,162.2]]){r(phil(3,M.SC,1),x,y,D);if(m)mark(m,y,D+.05,s)}r(phil(3,M.SC,1),26.7,138,D);mark(26.7,144,D+.05,1,Math.PI/2);
 {const g=G();g.add(t.rb(58,24,.3,.4,'#d9dbd7',.002));for(const [s,y] of [['COLOR MONITOR',9.7],['MODEL HLM-905WR',7.2]])put(g,k.text(s,{h:1.9*q,w:600,color:'#17191a'}),-14.2,y,.36);r(g,34.4,159,D);part('label',g,190)}
 t.hrow(R,[[48,42.2],[48,47.1],[48,52.2],[57.4,127.1],[57.4,132.2],[57.4,137.2]],.9,D+.03);t.thread([[78.9,10.3],[144,10.3],[78.9,167.9],[144,167.9],[8.2,62.1],[214.4,62.1]],D+.03,.9,'batt',230);
 {const p=[];[[156.3,149.4,10],[159.8,146.3,10],[163.2,149.4,10],[166.8,152.4,9]].forEach(([y,x,n])=>{for(let i=0;i<n;i++)p.push([x+i*6,y])});const g=G();g.add(t.holes(p,1.6));g.position.z=(D+.04)*q;R.add(g)}
 /* connector field: pixels of the drawing on PDF page 18 at 5 px per point */
 const s=.1178,PX=p=>181.3+(p-350)*s,PY=p=>17.7+(p-391)*s,l=(...p)=>{for(let i=0;i<p.length-1;i++)ln(R,D+.05,PX(p[i][0]),PY(p[i][1]),PX(p[i+1][0]),PY(p[i+1][1]),.3)},T=(a,x,y,h=2)=>tx(R,a,PX(x),PY(y),h,D+.06),sc=(x,y,m,sg=1,a=0)=>{if(x)r(phil(2.9,M.SC,1),x,y,D);mark(m,y,D+.05,sg,a)},grp=(id,os,vz=170)=>{const g=G();os.forEach(([o,x,y])=>put(g,o,x-os[0][1],os[0][2]-y));r(g,os[0][1],os[0][2],D);part(id,g,vz)},b=(x,y)=>[RP.bnc(),x,y],J=(x,y)=>{const o=RP.rj(16,16);o.rotation.z=-Math.PI/2;return [o,x,y]},A=181.3,C=201.4;
 l([209,264],[688,264],[688,1543],[209,1543],[209,264]);l([437,264],[437,1411]);l([310,264],[310,317],[280,333],[209,333]);l([437,688],[688,688]);l([209,772],[437,772]);l([292,772],[292,816],[209,816]);l([209,1069],[688,1069]);l([209,1411],[688,1411]);l([319,1411],[319,1455],[209,1455]);
 T('HD/SD',260,284,1.9);T('SDI',240,315,1.9);T('CH A',255,394);T('CH B',256,547);T('MONITOR',220,682,1.9);T('OUT',258,713,1.9);T('VBS',252,795);T('RS-485',502,313,1.9);T('SERIAL',502,714,1.9);T('REMOTE',509,744,1.9);T('PARALLEL',289,1090,1.9);T('REMOTE',256,1123,1.9);T('TEST',492,1091,1.9);T('AUDIO',264,1432,1.9);T('IN',350,1435,1.9);T('MONITOR OUT',519,1435,1.9);T('IN',646,392,1.9);T('OUT',653,600,1.9);
 for(const [x,y] of [[350,467],[350,924],[519,924]])l([x,y-24],[x,y+24]);r(k.plate(P([[-1.4,1.4],[1.4,1.4],[0,-1.5]]),.05*q,M.W,0),PX(350),PY(621),D+.05);
 sc(176.3,26.6,170.5);sc(176.3,44.6,170.5);sc(176.3,80.7,170.5);sc(196.2,80.7,193.6,1,1.05);for(const y of [107.8,132.7]){sc(0,y,174.8);sc(0,y,208.5,-1)}t.thread([[187.3,26.6],[187.3,44.6]],D+.03,1);
 grp('sdiab',[b(A,17.7),b(A,35.7)]);grp('mout',[b(A,53.7)]);grp('vbs',[b(A,71.7),b(A,89.7)]);grp('serial',[b(C,71.7),b(C,89.7)]);grp('rs485',[J(C,24),J(C,43.3)]);O.hd15('premote',A,120.1,D);O.de9('testc',C,120.1,D);
 const aj=()=>{const g=G();g.add(k.tube(4*q,4*q,2.7*q,1.6*q,t.NI));g.add(t.ring(2.7,1.7,1.2,'#26292c'));g.add(cy(1.7,.1,M.HOLE));return g};grp('ain',[[aj(),A,146.2]]);grp('aout',[[aj(),C,146.2]]);
 /* top, bottom, sides */
 const cap=()=>{const g=G();g.add(t.ring(4.5,3.2,.25,'#16181a'));g.add(cy(3.2,.06,'#030303'));put(g,phil(2,M.SC,.3),0,0,.02);return g},th=()=>{const g=G();g.add(t.ring(1.9,1.3,.12,'#2b2e31'));g.add(cy(1.3,.08,M.HOLE));return g};
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*110.6*q,0,0);for(const v of [35.5,132.5])k.put(f,cap(),g*40.5*q,Y(v));for(const v of [12.2,161])k.put(f,th(),g*40.5*q,Y(v))}
 for(const [s,yy,c] of [['top',.6,[[39.2,32.6],[111.2,40.5],[183,32.6]]],['bottom',172.4,[[39.3,32.8],[143.3,40.8]]]]){const f=k.face(null,s,0,Y(yy),0),v=s=='top'?1:-1;for(const [x,d] of c)k.put(f,cap(),X(x),v*d*q);const g=G();for(const x of [54.9,167.8])for(const d of [40.5,60.5])k.put(g,th(),X(x),v*d*q);f.add(g);if(s=='top')part('side',g,220,{at:[X(54.9),40.5*q,0]})}
};
