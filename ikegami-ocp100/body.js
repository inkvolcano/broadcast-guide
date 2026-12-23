/* OCP-100 in millimetres from the dimension drawing (manual PDF page 41): 92.2 wide, 355.5 high, 105 behind the front plate, 73.3 in front of it.
   Scale: 1 unit = 30 mm. x from the left edge, y downward from the top edge, z from the back of the 2.2 mm front plate. */
window.OCP100_BODY=k=>{
 const T=k.T,q=1/30,CX=46.1,CY=177.75,S=2.2,G=()=>new T.Group,F=k.face(null,'left');
 const at=(f,o,x,y,z=0)=>k.put(f,o,(x-CX)*q,(CY-y)*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.004)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m);
 const BLK=k.mat('#121312',{roughness:.6}),ZONE='#353a3e',PALE='#dcdedd',ORG='#c4661a',CAP=k.mat('#d9d7dc',{roughness:.5}),KN=k.mat('#1b1c1c',{roughness:.65}),W='#e6e9e7',GLASS='#1a2018',NI=k.mat('#a5a9a8',{metalness:.75,roughness:.32}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),BODY=k.mat('#222425',{roughness:.55}),D='#1b1d1d';
 const X=[13.7,26.6,39.5,52.4,65.4,78.3];
 const tx=(s,x,y,h=1.9,o={},z=S+.14)=>at(F,k.text(s,{h:h*q,...o}),x,y,z);
 /* front plate */
 {const s=new T.Shape;[[0,0],[92.2,0],[92.2,355.5],[0,355.5]].forEach(([x,y],i)=>s[i?'lineTo':'moveTo']((x-CX)*q,(CY-y)*q));s.closePath();for(const x of [14.1,78.1])for(const y of [6.25,349.25]){const h=new T.Path;h.absarc((x-CX)*q,(CY-y)*q,2.4*q,0,Math.PI*2);s.holes.push(h)}
  const g=G();g.add(k.ext(s,S*q,BLK,.004));F.add(g);k.part('mount',g,{at:[(14.1-CX)*q,(CY-6.25)*q,S*q],zoom:8})}
 /* case */
 {const o=k.ext(k.shape([[0,13.9],[0,341],[-105,341],[-105,92],[-103.6,90.5],[-67,90.5],[-67,15.4],[-65.5,13.9]].map(([z,y])=>[-z*q,(CY-y)*q])),87.5*q,BODY,.008);o.rotation.y=Math.PI/2;o.position.x=(2.35-CX)*q;F.add(o);
  const sc=()=>{const c=G();c.add(cy(2.8,1.6,NI,{top:2.2}));for(const r of [0,1]){const b=bx(2.8,.8,.15,'#26292a');b.rotation.z=r*Math.PI/2;b.position.z=1.6*q;c.add(b)}return c};
  for(const [side,x,d] of [['front',2.35,1],['rear',89.85,-1]]){const f=k.face(null,side,(x-CX)*q,0,0);for(const [y,z] of [[19.6,-35],[95.5,-85],[153.6,-6],[336,-6]])k.put(f,sc(),d*z*q,(CY-y)*q,0);if(d>0)k.put(f,cy(3.2,.1,'#0c0d0d'),z0(-11),(CY-281.6)*q,0)}
  function z0(z){return z*q}
  const f=k.face(null,'top',0,(CY-13.9)*q,0);for(const x of [32.5,68.1])k.put(f,sc(),(x-CX)*q,6*q,0)}
 const box=(x0,x1,y0,y1,c='#c4c8c7',t=.22)=>at(F,k.frame((x1-x0)*q,(y1-y0)*q,.06*q,t*q,1*q,c),(x0+x1)/2,(y0+y1)/2,S+.05),fill=(x0,x1,y0,y1,c,z=.02)=>at(F,rb(x1-x0,y1-y0,.05,1,c,.0005),(x0+x1)/2,(y0+y1)/2,S+z),poly=(p,c,z=.02)=>{const o=k.ext(k.shape(p.map(([x,y])=>[(x-CX)*q,(CY-y)*q])),.05*q,c,0);o.position.z=(S+z)*q;F.add(o)},gap=(x,y,w,c=BLK)=>at(F,bx(w,2.2,.05,c),x,y,S+.09),line=(x0,x1,y,c=W)=>at(F,bx(x1-x0,.3,.05,c),(x0+x1)/2,y,S+.08);
 const btn=(id,x,y,s,o={})=>{const g=G();g.add(rb(7.2,7.2,.25,.4,'#080909',.001));const c=rb(6,6,2.8,.5,o.m||CAP,.012);c.position.z=.1*q;g.add(c);at(F,g,x,y,S);if(s)tx(s,o.lx??x,y+(o.dy||5.5),o.h||1.75,{color:o.ink||W});k.part(id,g,{press:1,zoom:o.zoom||5});return g};
 const led=(id,x,y,o={})=>{const g=o.w?rb(o.w,o.h,.5,.2,o.c||'#79805a',.002):cy(o.r||1,.6,o.c||'#79805a',{top:(o.r||1)*.75});at(F,g,x,y,S);if(id)k.part(id,g,{zoom:4});return g};
 const tri=(x,y,d,c=W,s=.8)=>{const h=1.9*s/.8,o=k.ext(k.shape((d=='u'?[[-s,-h/2],[s,-h/2],[0,h/2]]:d=='d'?[[-s,h/2],[0,-h/2],[s,h/2]]:d=='l'?[[h/2,-s],[h/2,s],[-h/2,0]]:[[-h/2,s],[-h/2,-s],[h/2,0]]).map(p=>p.map(n=>n*q))),.05*q,c,0);at(F,o,x,y,S+.08)};
 /* lever switch in an oval slot; it springs back to the middle or slides */
 const lever=(id,x,y,v,o={})=>{const g=G(),w=v?4:8,h=v?8:4;g.add(rb(w,h,.2,1.95,'#050606',.001));k.put(g,k.frame(w*q,h*q,.15*q,.35*q,1.95*q,W),0,0,.15*q);const b=k.mesh(new T.SphereGeometry(1.35*q,20,14),k.mat('#e9ebea',{roughness:.4}));k.put(g,b,(o.off||0)*q,0,1*q);at(F,g,x,y,S);k.part(id,g,{zoom:4});if(o.no)return;if(v){tri(x,y-5.6,'u');tri(x,y+5.6,'d')}else{tri(x-6.1,y,'l');tri(x+6.1,y,'r')}};
 tx('Ikegami',CX,5.3,7.4,{w:600});
 /* camera power with its guard */
 {const g=G();g.add(rb(16.8,17,1.2,.4,'#0c0d0d',.003));for(const y of [-10.1,10.1]){const b=rb(18.2,4,6.8,.5,'#161717',.01);k.put(g,b,0,y*q,0)}k.put(g,rb(11.4,11.4,3.4,.6,CAP,.014),0,0,1.2*q);k.put(g,k.text('CAM\nPOWER',{h:1.9*q,color:D}),0,0,4.75*q);at(F,g,13.2,27.1,S);k.part('campwr',g,{press:1,zoom:5})}
 led('headpwr',32.6,24.1,{w:5,h:2,c:'#56675a'});tx('HEAD\nPOWER',32.6,28.4,1.8);led('opt',26.6,34,{r:1.25,c:'#c9cdc9'});tx('HEAD',26.6,36.8,1.7);led('opt',26.6,40,{r:1.25,c:'#c9cdc9'});tx('CCU\nOPT LEVEL',26.6,44.2,1.7);
 fill(39.4,60.4,18.6,28.7,PALE);btn('vfpwr',44.6,23.6,'');tx('VF\nPOWER',53.6,22,1.8,{color:D});at(F,rb(7.2,3.2,.05,.4,D,.0005),56.2,26.4,S+.1);tx('ON',56.2,26.4,1.9,{},S+.2);
 fill(62.6,83.7,18.6,28.7,ORG);btn('enable',78.3,23.6,'');tx('PANEL\nENABLE',68.6,23.8,1.8,{color:D});
 fill(33.7,58.5,32.6,46.8,ZONE);line(43,49,37.1);btn('clink',X[2],37.1,'COLOR\nLINK',{dy:6.6});btn('master',X[3],37.1,'MASTER',{dy:5.4});fill(67.9,88.8,32.6,46.8,ZONE);btn('pmind',X[5],37.1,'PM IND/PAGE\nHOLD > MENU',{dy:6.7});
 box(3.2,88.8,47.9,61.7);gap(31,61.7,21);tx('AUTO SETUP',31,61.7,2.1);line(17,49,53.1);fill(48,57.1,48.8,60.6,ORG);fill(60.9,70,48.8,60.6,PALE);fill(73.9,83,48.8,60.6,PALE);
 btn('eng',X[0],53.1,'ENG FILE\nLOAD',{dy:5.9,h:1.6});btn('skinhue',X[1],53.1,'SKIN HUE');btn('quick',X[2],53.1,'QUICK');btn('start',X[3],53.1,'START',{ink:D});btn('awb',X[4],53.1,'AWB',{ink:D});btn('abb',X[5],53.1,'ABB',{ink:D});
 /* mode switches */
 {const pts=[[3.2,64.3],[88.8,64.3],[88.8,120.4],[43.9,120.4],[42.8,121.2],[3.2,121.2]];for(let i=0;i<pts.length;i++){const [a,b]=pts[i],[c,d]=pts[(i+1)%pts.length],l=Math.hypot(c-a,d-b),o=bx(l+.2,.22,.05,'#c4c8c7');o.rotation.z=Math.atan2(b-d,c-a);at(F,o,(a+c)/2,(b+d)/2,S+.06)}gap(31,121.2,23);tx('MODE SWITCH',31,121.2,2.1)}
 [['cap','CAP'],['bars','BARS'],['cal','CAL'],['superv','SUPER V']].forEach(([i,n],j)=>btn(i,X[j],71,n));
 fill(58,71.4,65.4,83.8,ZONE);fill(72.4,87.7,65.4,83.8,ZONE);[61.4,65.4,69.4].forEach((x,i)=>{led('matrix',x,68);tx('123'[i],x,70.6,1.6)});[74.4,78.4,82.4].forEach((x,i)=>{led('sknee',x,68);tx('LMH'[i],x,70.6,1.6)});btn('matrix',X[4],77,'MATRIX',{dy:5.4});btn('sknee',X[5],77,'SUPER KNEE',{dy:5.4,h:1.65});
 btn('softdtl',X[0],84.5,'SOFT\nDTL',{dy:6,h:1.6});btn('skindtl',X[1],84.5,'SKIN\nDTL',{dy:6,h:1.6});
 fill(4.4,31.4,93.1,118.7,ZONE);poly([[32.4,80],[56.9,80],[56.9,105.2],[59.3,105.2],[59.3,118.7],[32.4,118.7]],ZONE);fill(58,87.7,84.9,104.2,ZONE);
 for(const [y,a,b] of [[84.5,43.1,45.2],[97.5,43.1,44.1],[84.5,48.8,46.5],[97.5,48.8,47.7]]){at(F,bx(Math.abs(a-b),.2,.05,W),(a+b)/2,y,S+.09);at(F,bx(.2,107.5-y,.05,W),b,(107.5+y)/2,S+.09)}
 btn('f1',X[2],84.5,'F1');btn('f2',X[3],84.5,'F2');btn('shon',X[0],97.5,'ON');btn('shvar',X[1],97.5,'VAR.');btn('vct',X[2],97.5,'VAR.\nC.TEMP',{dy:6.7});btn('gamma',X[3],97.5,'GAMMA');
 [60.6,65.1,69.6,74,78.5,83].forEach((x,i)=>{led('blk',x,86.5);tx(['−11','−7','−3','+3','+7','+11'][i],x,88.9,1.45)});tx('ON',65.4,92.7,1.6);tx('(%)',83.2,91.6,1.6);btn('blk',X[4],97.5,'');lever('blk',78.4,97.5,0);tx('BLK STRETCH',72.6,102.6,1.9);
 /* the three displays; the menu copy drives them */
 [['shd',15.1,0],['cd',42.2,1],['gd',68.9,2]].forEach(([id,x,i])=>{const g=G();g.add(rb(17,8,.3,.2,'#0b0d0a',.001));k.put(g,k.screen(16.4*q,7.4*q,512,(c,w,h,st)=>{c.fillStyle=GLASS;c.fillRect(0,0,w,h);const s=((st.d||[])[i]||'').padStart(4);c.font=`600 ${h*.72}px ui-monospace,Menlo,Consolas,monospace`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#b9e86a';for(let n=0;n<4;n++)c.fillText(s[n]||'',w*(.14+n*.24),h*.53)}),0,0,.32*q);at(F,g,x,111.5,S);k.part(id,g,{zoom:4.5})});
 lever('shsw',28.6,111.5,1);lever('csw',55.5,111.5,1);lever('gsw',82.4,111.5,1);tx('SHUTTER',15,117.3,2.1);tx('GAIN(dB)',69.2,117.7,2.1);
 /* filters */
 {const p=[[3.2,123.8],[42.8,123.8],[44.3,122],[88.8,122],[88.8,139.7],[3.2,139.7]];for(let i=0;i<p.length;i++){const [a,b]=p[i],[c,d]=p[(i+1)%p.length],o=bx(Math.hypot(c-a,d-b)+.2,.22,.05,'#c4c8c7');o.rotation.z=Math.atan2(b-d,c-a);at(F,o,(a+c)/2,(b+d)/2,S+.06)}gap(56,122,10.5);led('fhead',52.5,122,{r:.8});tx('HEAD',57.4,122,1.7);gap(31,139.7,13);tx('FILTER',31,139.7,2.1)}
 [[11.2,'12345'],[37,'ABCDE'],[63,['I','II','III','IV','V']]].forEach(([x,n],j)=>{for(let i=0;i<5;i++){led('filt',x+i*4.475,125.5);tx(n[i],x+i*4.475,128.4,1.7)}const a=X[j*2],b=X[j*2+1];at(F,bx(b-a-7.2,4.2,.05,PALE),(a+b)/2,134,S+.05);tx(['ND','CC','EFF'][j],(a+b)/2,134.1,2,{color:D});tri(a-4.9,134,'l',PALE,1.9);tri(b+4.9,134,'r',PALE,1.9);btn('filt',a,134,'');btn('filt',b,134,'')});
 /* scene files */
 box(3.2,88.8,142.4,159);gap(31,159,20);tx('SCENE FILE',31,159,2.1);[0,1,2,3].forEach(i=>{btn('scene',X[i],150,'');tx(i+1,X[i]-4.4,145.2,2);tx(i+5,X[i]-4.4,155.4,2)});led('scsw',61.4,145);led('scsw',61.4,155);tri(58.6,145,'l');tri(58.6,155,'l');lever('scsw',67.9,150,1,{off:0});fill(72.9,83.9,145,157.9,ORG);btn('store',X[5],150,'STORE',{ink:D});
 /* knobs */
 fill(3.2,88.8,161.6,239.5,ZONE);
 const point=(c,r,h)=>{k.put(c,k.plate([[-1.1,-2.4],[1.1,-2.4],[0,2.6]].map(p=>p.map(n=>n*q*r/4.4)),.012,W,0),0,0,h*q);k.put(c,k.plate([[-.6,-1.9],[.6,-1.9],[0,.8]].map(p=>p.map(n=>n*q*r/4.4)),.004,KN,0),0,0,h*q+.012)};
 const dots=(g,r,s,c)=>{for(let i=0;i<11;i++){const b=(i-5)*Math.PI/6;k.put(g,cy(i==5?s*1.4:s,.05,c,{seg:12}),Math.sin(b)*r*q,Math.cos(b)*r*q,.14*q)}};
 [['dtlg',16.1,'DTL','GAMMA'],['vctsat',46,'VAR.\nC.TEMP','COLOR\nSAT'],['kneek',75.9,'KNEE PT.','SLOPE']].forEach(([id,x,a,b],i)=>{const g=G();dots(g,9,.5,W);g.add(k.knob(7.5*q,9.2*q,{n:44,m:KN,mark:0}));k.put(g,bx(.3,2.2,.06,W),0,5.5*q,9.2*q);const c=G();c.add(k.knob(4.4*q,7.4*q,{n:16,m:KN,mark:0}));point(c,4.4,7.4);k.put(g,c,0,0,9.2*q);at(F,g,x,172,S);k.part(id,g,{turn:1,zoom:4.5});tx(a,x-[5.6,8,8.7][i],182.9,1.8);tx(b,x+[8.6,8.3,7.7][i],182.9,1.8);at(F,ring(.8,.6,.05,W),x,182.9,S+.08);at(F,bx(1.6,.2,.05,W),x-1.7,182.9,S+.08);at(F,bx(1.6,.2,.05,W),x+1.7,182.9,S+.08)});
 poly([[34,186.5],[45,186.5],[45,197.3],[47.3,200.5],[42,206],[38.4,207],[34,200.7]],BLK,.05);fill(59.9,70.9,186.5,199.4,PALE,.05);fill(72.9,83.9,186.5,199.4,BLK,.05);
 btn('csat',X[0],191.4,'COLOR\nSAT',{dy:6.4,h:1.65});btn('vct2',X[1],191.4,'VAR.\nC.TEMP',{dy:6.4,h:1.65});btn('mgain',X[2],191.4,'M. GAIN\nCONT',{dy:6.4,h:1.65});btn('aknee',X[3],191.4,'AUTO\nKNEE',{dy:6.4,h:1.65});btn('vrclr',X[4],191.4,'VR CLR',{dy:6.2,ink:D});btn('lock',X[5],191.4,'LOCK',{dy:6.2});
 box(5.2,86.8,200.3,216.7);gap(31,216.7,11,ZONE);tx('GAIN',31,216.7,2.3);box(5.2,86.8,219.2,237.3);gap(31,237.3,13.5,ZONE);tx('BLACK',31,237.3,2.3);
 const dial=(id,x,y,R,r,h,c)=>{const g=G();g.add(ring(R,r+.4,.12,c));dots(g,R-1,.42,'#f2f4f2');g.add(k.knob(r*q,h*q,{n:16,m:KN,mark:0}));point(g,r,h);at(F,g,x,y,S);k.part(id,g,{turn:1,zoom:4.5})};
 [[16.1,'#d8352b'],[46,'#2f8a4a'],[75.9,'#3f86cf']].forEach(([x,c])=>{dial('gain',x,208.5,7.9,5,12.6,c);dial('black',x,227.5,6.9,4.5,10.4,c)});
 tx('PED  FLARE',31.4,224.8,1.8);for(const x of [28.9,33.2])at(F,cy(.4,.1,W),x,227,S);lever('pedfl',31.1,230,0,{no:1,off:-1.2});led('mflare',52.5,234);tx('MASTER\nFLARE',60,234.2,1.8);
 /* lower part */
 {const g=G();g.add(rb(10.2,10.9,.6,.2,'#0a0b0b',.002));k.put(g,rb(9.6,4.8,1.2,.2,'#b8321f',.006),0,2.55*q,.2*q);k.put(g,rb(9.6,4.8,1.2,.2,'#6d9a4a',.006),0,-2.55*q,.2*q);at(F,g,16.2,247.3,S);k.part('tally',g,{zoom:4.5});tx('TALLY',16,255.6,2.1)}
 {const g=G();g.add(rb(20,12,.4,.3,'#0b0d0a',.001));k.put(g,k.screen(19*q,11*q,320,(c,w,h)=>{c.fillStyle='#10150f';c.fillRect(0,0,w,h);c.strokeStyle='#1f2a1c';c.lineWidth=h*.08;c.lineCap='round';for(let n=0;n<3;n++){const X0=w*(.12+n*.3),Y=h*.2,a=w*.15,b=h*.3;for(const [p,r,s2,t] of [[0,0,1,0],[1,0,1,1],[1,1,1,2],[0,2,1,2],[0,1,0,2],[0,0,0,1],[0,1,1,1]]){const f=(m,n2)=>[X0+m*a+(2-n2)*w*.012,Y+n2*b],A=f(p,r),B=f(s2,t);c.beginPath();c.moveTo(A[0]+(B[0]-A[0])*.13,A[1]+(B[1]-A[1])*.13);c.lineTo(B[0]-(B[0]-A[0])*.13,B[1]-(B[1]-A[1])*.13);c.stroke()}}}),0,0,.42*q);at(F,g,36.1,247.4,S);k.part('irisd',g,{zoom:4.5})}
 btn('auto',X[5],244.9,'');tx('AUTO',69.9,245,2.1);at(F,bx(3.1,.25,.05,W),83.4,244.9,S+.08);at(F,bx(.25,24,.05,W),85,256.9,S+.08);
 led('lensext',36.1,259.8,{w:5,h:2});tx('LENS EXT',36,262.9,1.9);btn('free',36.1,270.9,'KNOB FREE',{dy:5.8,h:1.9});
 {const g=G(),c=k.knob(6.3*q,15.5*q,{n:16,m:KN,mark:0});g.add(ring(7.5,6.4,.1,'#2b2d2d'));c.add((()=>{const o=G();point(o,5.4,15.5);return o})());c.rotation.z=-1.27;g.add(c);at(F,g,16.1,270.9,S);k.part('monsel',g,{turn:1,zoom:4.5});for(const [s,x,y] of [['R',7.2,268.9],['G',9.2,264.6],['B',13.6,261.9],['RGB',20.5,261.9],['Y',23.4,264.8],['ENC',27.5,268.9]])tx(s,x,y,1.9);tx('MON SEL',16.3,280.4,2.2)}
 box(1.8,45.8,283.9,303.6,W,.4);gap(26.7,303.6,9);tx('IRIS',26.7,303.6,2.2);
 const arc=(x,y,r,a0,a1)=>{const s=new T.Shape;s.absarc(0,0,(r+.25)*q,a0,a1,false);s.absarc(0,0,r*q,a1,a0,true);s.closePath();at(F,k.ext(s,.05*q,W,0),x,y,S+.08)};
 {const g=G();g.add(k.knob(5.7*q,9.9*q,{n:40,m:KN,mark:0}));k.put(g,cy(4.1,.1,'#262827'),0,0,9.9*q);at(F,g,16.1,292.9,S);k.part('range',g,{turn:1,zoom:4});arc(16.1,292.9,7.5,0,Math.PI);tx('CLS',6.5,295,1.6);tx('FULL',7.2,299.9,1.6);tx('OPEN',25.7,295,1.6);tx('RANGE',16.2,301.1,1.9);
  const u=(y,h)=>{at(F,bx(4,.3,.05,W),5,y,S+.08);for(const x of [4,6.1])at(F,bx(.3,h,.05,W),x,y-h/2,S+.08);at(F,bx(2.4,.3,.05,W),5.05,y-h,S+.08)};u(292.9,2.6);u(297.9,1.1)}
 {const g=G();g.add(cy(5.2,.6,KN));const b=rb(3.6,8.6,3,1,KN,.01);k.put(g,b,0,0,.5*q);k.put(g,bx(.9,3.4,.08,W),0,2*q,3.5*q);at(F,g,36,292.9,S);k.part('sens',g,{turn:1,zoom:4});arc(36,292.9,7,-.75,Math.PI+.75);tx('±1',29,300,1.7);tx('±2',41.8,300,1.7);tx('SENS',36.1,301.1,1.9)}
 box(5.7,26.6,306,327.6);tx('CABLE',16.1,307.7,1.7);led('copen',12.1,309.9,{c:'#a33a33'});led('cshort',20.1,309.9,{c:'#a33a33'});tx('OPEN',12.4,312.4,1.5);tx('SHORT',20.2,312.4,1.5);btn('alarm',16.1,318.8,'ALARM',{m:k.mat('#8f1f22',{roughness:.4}),dy:5.9,h:3});
 fill(28.2,44.1,306,327.6,ZONE);{const g=G();g.add(k.tube(6.5*q,6.2*q,4.9*q,1.5*q,KN));g.add(cy(4.8,1.2,'#0c0d0d'));k.put(g,cy(4.2,.3,'#1d1f1f'),0,0,1.2*q);at(F,g,36,313.9,S);k.part('call',g,{press:1,zoom:4});tx('CALL',36.2,324.7,3)}
 for(const s of [1,-1]){const o=k.ext(k.shape([[-1,-10],[1,-10],[1,5],[2,5],[0,10],[-2,5],[-1,5]].map(p=>[p[0]*q,p[1]*q*s])),.05*q,W,0);at(F,o,85,s>0?280.9:310.9,S+.08)}tx('IRIS',85.6,296,2.2);arc(85,332,4.9,-.95,Math.PI+.95);tx('PED',85,332.1,2);tx('OCP-100',46.1,349.2,3.8);
 /* joystick */
 {const g=G();at(F,g,63.85,295.9,S);const R=79.3,zc=12.8-R,H=Math.asin(43.4/R),prof=(w,t0,t1,r,m)=>{const p=[],n=30;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;p.push([Math.cos(t)*r+zc,Math.sin(t)*r])}p.push([-.5,Math.sin(t1)*r],[-.5,Math.sin(t0)*r]);const o=k.ext(k.shape(p.map(([z,y])=>[-z*q,y*q])),w*q,m,.003);o.rotation.y=Math.PI/2;o.position.x=-w/2*q;return o};
  g.add(prof(20.9,-H,H,R,k.mat('#3c3f40',{roughness:.5})));const sh=Math.asin(35.9/R);g.add(prof(7.5,-sh,sh,R+.1,'#050505'));
  for(const y of [31.9,25.6,19.2,-19.1,-25.4,-31.7])for(const x of [-6.4,6.4]){const t=Math.asin(y/R),l=bx(5.2,.3,.2,W);l.rotation.x=-t;k.put(g,l,x*q,y*q,(Math.cos(t)*R+zc+.1)*q)}
  const s=G();k.put(g,s,0,0,-S*q);const z=(o,h)=>k.put(s,o,0,0,h*q);z(cy(3,12,NI),9);z(cy(7,3.6,KN),20.3);z(k.knob(15.5*q,10*q,{n:64,m:KN,mark:0}),23.8);z(cy(14,6.2,KN),33.7);
  /* head: round below, six finger grooves above */
  const P=[[39.8,17.9],[50.6,17.9],[53,18.2],[56,18.6],[60,19.1],[65,20],[69.5,20.8],[71.5,20.6],[73.4,19.6],[74.8,17.6],[75.4,15.4],[75.5,13.5],[75.5,0]],N=144,V=[],I=[],smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
  for(const [zz,r] of P)for(let i=0;i<N;i++){const t=i/N*Math.PI*2,f=((t*180/Math.PI+30)%60)-30,d=Math.abs(f)<18?3.3*Math.cos(f/36*Math.PI)*smooth(54.3,59,zz)*Math.min(1,r/15):0;V.push(Math.cos(t)*(r-d)*q,Math.sin(t)*(r-d)*q,(zz-39.8)*q)}
  for(let j=0;j<P.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;I.push(a,b,b+N,a,b+N,a+N)}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(V,3));ge.setIndex(I);ge.computeVertexNormals();const hd=k.mesh(ge,KN);hd.material=hd.material.clone();hd.material.side=T.DoubleSide;z(hd,39.8);z(cy(17.9,.2,KN),39.7);z(ring(5.7,5.4,.06,'#3a3c3c'),75.5);
  for(const [x,y] of [[0,7.5],[0,3.5],[-5.8,4.7],[5.8,4.7],[-7.2,-1.7],[7.2,-1.7],[-3.2,-6.8],[3.2,-6.8]])k.put(s,cy(.6,.08,W,{seg:14}),x*q,y*q,75.5*q);
  k.part('joy',g,{zoom:6.5,at:[0,0,70*q]})}
 /* top end and connector step, seen from behind with the front side up */
 {const face=y=>{const t=k.face(null,'top',0,(CY-y)*q,0),C=G();C.rotation.z=Math.PI;t.add(C);return (o,x,z,h=0)=>k.put(C,o,-(x-CX)*q,z*q,h*q)},L=face(13.9),C=face(90.5),t=(s,x,z)=>L(k.text(s,{h:2.6*q,w:600,color:W}),x,z,.12);
  t('P.S CONT',76.1,-46.5);t('COLOR LINK',24.2,-46.5);t('PREVIEW',66,-56.4);t('COMM',24,-56.6);for(const [x,z] of [[76.1,-51.2],[32,-51.2],[16,-51.2],[66,-61.2],[24,-61.2]])L(ring(1.5,1.3,.05,W),x,z,.05);L(bx(13,.4,.05,W),24,-51.2,.05);
  const EIGHT=[[1.4,3],[3.9,0],[2.1,-1.8],[0,-3.7],[-2.1,-1.8],[-3.9,0],[-1.4,3],[0,0]],con=(id,x,z,fr,R,ri,pins,male)=>{const g=G();g.add(cy(fr,2,NI));g.add(k.tube(R*q,R*q,ri*q,10*q,NI));k.put(g,cy(ri,.3,'#101212'),0,0,2.5*q);for(const y of [1,-1])k.put(g,bx(2,.7,7,NI),0,y*(ri-.3)*q,2.6*q);const s=ri/5.7;if(!male)k.put(g,cy(ri*.72,6.4,'#17191a'),0,0,2.6*q);for(const [a,b] of pins)k.put(g,cy(.42,male?4:.12,male?GOLD:'#000000',{seg:10}),a*s*q,b*s*q,(male?2.8:9)*q);C(g,x,z);k.part(id,g,{zoom:4.5})};
  con('pscont',76.1,-80,7.8,6.2,5.7,EIGHT,1);const five=[[-1.6,2.2],[1.6,2.2],[2.7,-.7],[0,-2.6],[-2.7,-.7]].map(p=>p.map(n=>n*1.05));con('colorl',32,-77.8,6,4.8,4.3,five,0);con('colorl',16,-77.8,6,4.8,4.3,five,0);con('comm',24,-93.8,8,7.1,6.2,EIGHT,1);
  const g=G();for(const [r,h] of [[6.4,2],[5.7,8.5]])g.add(cy(r,h,NI));k.put(g,ring(4.9,4.2,.12,'#5d6466'),0,0,8.5*q);k.put(g,cy(3.2,.12,'#2a2d2e'),0,0,8.5*q);C(g,66,-94.8);k.part('prevc',g,{zoom:4.5})}
};
