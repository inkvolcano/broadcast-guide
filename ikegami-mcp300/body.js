/* MCP-300 in millimetres from the external view (manual printed page 3): 204 wide, 354 high with the mounting plates, 64.2 behind and 16 in front of the back of the plates.
   Scale: 1 unit = 36 mm. x from the left edge, y downward from the top of the body (310 high), z from the back of the mounting plates. */
window.MCP300_BODY=k=>{
 const T=k.T,q=1/36,G=()=>new T.Group,F=k.face(null,'left'),X0=102,Y0=155;
 const at=(f,o,x,y,z=0)=>k.put(f,o,(x-X0)*q,(Y0-y)*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.004)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m);
 const PAN=k.mat('#1d1e1f',{roughness:.62}),BLK=k.mat('#0c0c0d',{roughness:.6}),ALU=k.mat('#b3b6b6',{metalness:.55,roughness:.42}),CAP=k.mat('#e6e5e2',{roughness:.5}),KN=k.mat('#191a1a',{roughness:.7}),NI=k.mat('#a5a9a8',{metalness:.75,roughness:.32}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3});
 const W='#eceeed',INK='#1a1c1d',GREY='#8b9193',LINE='#a4a9ab',GLASS='#1f3a2c',S=1.9,U=9.9,A=39.9,B=161.1;/* height of the lower and upper part of the front; the slope runs from y=A to y=B */
 const prof=(p,w,m,x0)=>{const o=k.ext(k.shape(p.map(([z,y])=>[-z*q,(Y0-y)*q])),w*q,m,.008);o.rotation.y=Math.PI/2;o.position.x=(x0-X0)*q;F.add(o);return o};
 /* front housing: flat top, slope with the screen, lower part */
 prof([[-13.3,0],[U,0],[U,A],[-3.2,A],[-3.2,B],[S,B],[S,310],[-13.3,310]],204,PAN,0);
 for(const x of [0,202.4])prof([[-13.3,A],[U,A],[S,B],[-13.3,B]],1.6,PAN,x);
 const a=Math.atan2(U-S,B-A),ca=Math.cos(a),L=G();L.rotation.x=a;at(F,L,X0,A,U);const sl=(o,x,y,z=0)=>k.put(L,o,(x-X0)*q,-(y-A)/ca*q,z*q);
 /* on(): put something on the front wherever it is, flat or sloped */
 const on=(o,x,y,z=0)=>y<A?at(F,o,x,y,U+z):y<B?sl(o,x,y,z):at(F,o,x,y,S+z),tx=(s,x,y,h=1.75,o={},z=.12)=>on(k.text(s,{h:h*q,color:W,...o}),x,y,z);
 {const s=new T.Shape,P=l=>l.map(([x,y])=>[(x-X0)*q,-(y-A)/ca*q]),r=(p,l)=>{P(l).forEach((v,i)=>p[i?'lineTo':'moveTo'](...v));p.closePath()},O=[[26.5,42],[195.6,42],[195.6,140],[26.5,140]],I=[[33,43.7],[189.3,43.7],[189.3,136],[33,136]];
  r(s,[[0,A],[0,B],[204,B],[204,A]]);const h=new T.Path;r(h,O);s.holes.push(h);const p=k.ext(s,1.2*q,PAN,.003);p.position.z=-1.2*q;L.add(p);
  const V=[],v3=(l,z)=>P(l).map(p=>[...p,z*q]),o=v3(O,-.1),n=v3(I,-3);for(let i=0;i<4;i++){const j=(i+1)%4;V.push(...o[i],...n[i],...o[j],...o[j],...n[i],...n[j])}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const m=k.mesh(g,k.mat('#5a5c60',{roughness:.6}));m.material=m.material.clone();m.material.side=T.DoubleSide;L.add(m);
  const d=G();let last=null;sl(d,111.15,89.85,-3);d.add(bx(156.8,93,.3,'#060607'));k.put(d,k.screen(154.3*q,92.3*q,1600,(c,w,h,st)=>{if(st?.st)last=st.st;MCP_LCD.draw(c,w,h,last)}),0,0,.35*q);k.part('lcd',d,{zoom:7,el:0});L.updateMatrixWorld()}
 at(F,bx(204,.35,.06,BLK),X0,A-.2,U+.02);at(F,bx(204,.35,.06,BLK),X0,B+.2,S+.02);sl(bx(.35,(B-A)/ca,.06,BLK),23,(A+B)/2,.02);
 /* mounting plates, bent and screwed to the body */
 for(const s of [0,1]){const y0=s?310:-22,cyy=s?321:-11,sh=new T.Shape;[[0,y0],[204,y0],[204,y0+22],[0,y0+22]].forEach(([x,y],i)=>sh[i?'lineTo':'moveTo']((x-X0)*q,(Y0-y)*q));sh.closePath();for(const x of [51,153]){const h=new T.Path;h.absarc((x-X0)*q,(Y0-cyy)*q,2.7*q,0,Math.PI*2);sh.holes.push(h)}
  const g=G();g.add(k.ext(sh,1.9*q,BLK,.004));for(const x of [51,153])at(g,ring(5.1,2.7,.12,'#2a2b2c'),x,cyy,1.9);at(g,bx(204,1.4,15,BLK),X0,s?310.7:-.7,-5.7);F.add(g);k.part('mount',g,{at:[0,(Y0-cyy)*q,2*q],zoom:11});
  const E=k.face(null,s?'bottom':'top',0,(Y0-(s?311.4:-1.4))*q,0);for(const x of [24.8,45.7,158.9,180.2]){const c=G();c.add(cy(3.2,1.1,'#8d9191',{top:2.8}));for(const r of [0,1]){const b=bx(3.4,.8,.2,'#1a1b1b');b.rotation.z=r*Math.PI/2;b.position.z=1.1*q;c.add(b)}k.put(E,c,(x-X0)*q,(s?-9.6:9.6)*q,0)}}
 /* rear boxes */
 prof([[-26.9,1.5],[-13.3,1.5],[-13.3,81.6],[-26.9,81.6]],202.4,ALU,.8);prof([[-64.2,81.4],[-13.3,81.4],[-13.3,308.4],[-54.4,308.4],[-64.2,299.4]],202.4,ALU,.8);
 const cross=(r,m='#c1c5c4')=>{const c=G();c.add(cy(r,.8,m,{top:r*.9}));for(const n of [0,1]){const b=bx(r*1.2,.8,.15,'#26292a');b.rotation.z=n*Math.PI/2;b.position.z=.8*q;c.add(b)}return c};
 {const f=k.face(null,'front',(.7-X0)*q,0,0);for(const [y,z] of [[8.7,-19.4],[87.5,-43.4]])k.put(f,cross(3.2),z*q,(Y0-y)*q,0);
  /* right side: plate and label for the resistance of the IRIS knob; the label reads with the panel upside down, as in view A of the drawing */
  const r=k.face(null,'rear',(203.25-X0)*q,0,0),g=G();g.rotation.z=Math.PI;k.put(r,g,0,Y0*q,0);const c=(o,x,z,h=0,y)=>k.put(g,o,z*q,y*q,h*q);
  const p=G();p.add(rb(29.8,46,.7,.6,ALU));k.put(p,cross(3.2),.1*q,-18.4*q,.7*q);c(p,0,-28.7,0,287);
  const t=G();t.add(rb(14,45.2,.2,.3,'#e9ebea',.001));k.put(t,k.plate([[-2.6,12.1],[2.6,12.1],[-2.2,-12.1]].map(v=>v.map(n=>n*q)),.05*q,INK,0),-3*q,0,.2*q);k.put(t,k.plate([[-1.9,11.6],[1.8,11.6],[-1.9,-9.6]].map(v=>v.map(n=>n*q)),.03*q,'#e9ebea',0),-3*q,0,.27*q);const l=k.text('IRISトルク',{h:3.6*q,color:INK});l.rotation.z=-Math.PI/2;k.put(t,l,3.6*q,4*q,.3*q);for(const [s,y] of [['強',16.6],['弱',-16.4]]){const o=k.text(s,{h:3.8*q,color:INK});o.rotation.z=-Math.PI/2;k.put(t,o,-3*q,y*q,.3*q)}c(t,0,-51.3,0,281.4);k.part('torque',t,{zoom:7})}

 /* controls */
 const btn=(id,x,y,label,o={})=>{const s=o.s||6.9,g=G();g.add(rb(s+1.4,s+1.4,.25,.5,'#080909',.001));const c=rb(s,s,o.h||1.9,.7,CAP,.012);c.position.z=.1*q;g.add(c);if(o.circle)k.put(g,ring(5.2,4.95,.05,'#a9aaa8'),0,0,(o.h+.12)*q);on(g,x,y,o.z||0);if(label){const w=o.box&&(label.length*1.15+2);if(o.box)on(rb(w,2.6,.05,.3,'#d5d8d8',.001),x,y+(o.dy||6.4),.03);tx(label,x,y+(o.dy||6.4),1.75,{color:o.box?INK:o.ink||W},.16)}k.part(id,g,{press:1,zoom:o.zoom||5.5});return g};
 const X=i=>11.3+16.51*i;
 tx('Ikegami',20.6,5.3,5.4,{w:600});tx('MCP-300',186,5.8,2.6);on(cy(.9,.35,'#5d6163'),168.1,6.8);on(cy(.9,.35,'#5d6163'),20.3,174.1);
 [['campwr','CAM PWR'],['vfpwr','VF PWR'],['cap','CAP'],['bars','BARS'],['cal','CAL'],['dtl','DTL'],['matrix','MATRIX'],['gamma','GAMMA'],['blkg','BLK GAMMA'],['knee','KNEE'],['wclip','WHITE CLIP'],['pmind','PM IND']].forEach(([id,n],i)=>btn(id,X(i),14,n));
 [['menu','MENU'],['fsw','F1'],['fsw','F2'],['fsw','F3'],['fsw','F4'],['shutter','SHUTTER'],['ccorr','COLOR CORR'],['awb','AWB'],['abb','ABB']].forEach(([id,n],i)=>btn(id,X(i+3),30.7,n,{box:i>6}));
 {const g=G();g.add(rb(37,7.7,.9,.4,BLK));k.put(g,bx(2.4,7.3,.1,'#2d2e30'),-13.5*q,0,.9*q);k.put(g,rb(6,3.6,.5,1,BLK),13.6*q,-3.3*q,.9*q);on(g,25.3,29.1);k.part('card',g,{zoom:5})}
 [['info','INFO'],['std','STD'],['user','USER'],['file','FILE'],['setup','SETUP'],['moni','MONI OUT'],['mcpset','MCP SET']].forEach(([id,n],i)=>btn(id,11.3,51+16.45*i,n));
 const knob=(id,x,y,r,h,sk,o={})=>{const g=G();if(sk)g.add(cy(sk,.6,'#0c0d0d'));g.add(k.knob(r*q,h*q,{n:o.n||18,m:KN,mark:0}));k.put(g,cy(r*.7,.1,'#2a2b2b'),0,0,h*q);on(g,x,y);k.part(id,g,{turn:1,zoom:o.zoom||6});return g};
 [60.9,93,125.1,157].forEach(x=>knob('enc',x,151.2,6,11.6,8.4));
 {const g=G();g.add(cy(6,.5,'#0c0d0d'));g.add(cy(4.9,11,KN,{top:4.7}));on(g,188.1,151.2);k.part('search',g,{turn:1,press:1,zoom:5.5})}
 {const s=(w,h,x,y)=>sl(bx(w,h,.05,LINE),x,y,.03);s(.3,14.5,174.6,151);s(19.6,.3,184.2,143);s(.3,3,199,141.5)}
 /* printed zones of the lower part */
 const poly=(p,c,z=.02)=>{const o=k.ext(k.shape(p.map(([x,y])=>[(x-X0)*q,(Y0-y)*q])),.05*q,c,0);o.position.z=(S+z)*q;F.add(o)},fill=(x0,x1,y0,y1,c,z=.02)=>at(F,rb(x1-x0,y1-y0,.05,.9,c,.0005),(x0+x1)/2,(y0+y1)/2,S+z),box=(x0,x1,y0,y1,c=LINE,z=.05)=>at(F,k.frame((x1-x0)*q,(y1-y0)*q,.05*q,.25*q,.9*q,c),(x0+x1)/2,(y0+y1)/2,S+z),line=(x0,x1,y,c=W,z=.05)=>at(F,bx(x1-x0,.25,.05,c),(x0+x1)/2,y,S+z),
  tri=(x,y,d,c=W,s=1.7)=>{const o=k.ext(k.shape(d=='u'?[[-s*q,0],[s*q,0],[0,s*q]]:d=='d'?[[-s*q,0],[0,-s*q],[s*q,0]]:[[0,.9*q],[0,-.9*q],[-1.9*q,0]]),.05*q,c,0);at(F,o,x,y,S+.1)};
 const lit=(w,h)=>{const g=G();g.add(rb(w,h,.4,.3,'#0f1512',.001));k.put(g,rb(w-.8,h-.8,.06,.2,GLASS,.0005),0,0,.4*q);return g},
  seven=(w,h,n)=>{const g=lit(w,h);k.put(g,k.screen((w-1)*q,(h-1)*q,90*n,(c,W2,H)=>{c.fillStyle='#1c3528';c.fillRect(0,0,W2,H);c.strokeStyle='#2c4a3a';c.lineWidth=H*.075;c.lineCap='round';const cw=W2/n,sw=cw*.44,sh=H*.33;for(let i=0;i<n;i++){const x0=cw*(i+.24),y0=H*.17,f=(m,r)=>[x0+m*sw+(2-r)*cw*.05,y0+r*sh];for(const [p,r,s2,t] of [[0,0,1,0],[1,0,1,1],[1,1,1,2],[0,2,1,2],[0,1,0,2],[0,0,0,1],[0,1,1,1]]){const A1=f(p,r),B1=f(s2,t);c.beginPath();c.moveTo(A1[0]+(B1[0]-A1[0])*.14,A1[1]+(B1[1]-A1[1])*.14);c.lineTo(B1[0]-(B1[0]-A1[0])*.14,B1[1]-(B1[1]-A1[1])*.14);c.stroke()}}}),0,0,.5*q);return g};
 const led=(id,x,y,w=5.2,h=2.4)=>{const g=rb(w,h,.4,.2,'#d3d6d3',.002);at(F,g,x,y,S);k.part(id,g,{zoom:4.5})};
 /* camera select, upper row */
 box(5.1,17.2,164.7,186);btn('alarm',11.3,174.1,'ALARM');fill(22.9,97.8,164.6,185.9,GREY);[['pau','PAU'],['ext','EXT SEL'],['multi','MULTI'],['all','ALL']].forEach(([id,n],i)=>{const x=32.6+18.43*i;fill(x-6.7,x+6.7,167.8,183,'#1d1e1f',.08);btn(id,x,174.1,n,{z:.13})});
 const nums=(l,y,a1,a2,c=W)=>l.forEach((x,i)=>{tx(''+(a1+i),x-4.6,y-5.7,1.7,{color:c});tx(''+(a2+i),x-4.6,y+5.7,1.7,{color:c})});
 const GX=[11.3,25,39.1,53.3,67.3],SX=[108.9,122.9,136.9,150.9];GX.forEach(x=>btn('group',x,196.7,'',{zoom:7}));nums(GX,196.7,1,6);btn('group',81.3,196.7,'SHIFT',{zoom:7});tri(75.2,191,'l');tri(75.2,202.2,'l');line(5.1,40,206);line(52.6,87.4,206);tx('GROUP',46.3,206,1.75);
 for(const r of [0,1])for(let i=0;i<5;i++){const x=14+20.87*i,y=209.1+48.8*r;if(i==4&&!r){const p=[[88.7,209.1],[112.3,209.1],[112.3,230.3],[106.7,230.3],[106.7,256.2],[88.7,256.2]];p.forEach((v,j)=>{const w=p[(j+1)%6],h=v[1]==w[1];at(F,bx(h?Math.abs(v[0]-w[0])+.25:.25,h?.25:Math.abs(v[1]-w[1])+.25,.05,LINE),(v[0]+w[0])/2,(v[1]+w[1])/2,S+.05)})}else box(x-8.9,x+8.9,y,y+47.1);
  for(let j=0;j<6;j++)led(j<3?'tally':['hpwr','alarml','slave'][j-3],x,y+1.7+3.45*j);
  const d=seven(14,10.4,2);at(F,d,x,y+26.1,S);k.part('camno',d,{zoom:5});btn('cam',x,y+40.1,'',{s:11.2,h:4.3,circle:1,zoom:6})}
 {const y=210.8;line(100.6,103.4,y);line(100.6,103.4,y+6.9);at(F,bx(.25,6.9,.05,W),103.4,y+3.45,S+.05)}[['TALLY',214.3],['H.PWR',221.2],['ALARM',224.6],['SLAVE',228]].forEach(([s,y])=>tx(s,107.6,y,1.8));
 /* camera control 2 */
 poly([[101.9,164.2],[199.2,164.2],[199.2,205.9],[186.4,205.9],[186.4,186.4],[101.9,186.4]],GREY);[126.8,159.8,192.9].forEach((x,i)=>{[170.2,180.6].forEach((y,j)=>{const d=seven(17.8,7.6,4);at(F,d,[112.2,145.3,178.3][i],y-.1,S+.05);k.part('sel',d,{zoom:8});btn('sel',x,y,'',{zoom:8,z:.05})});tri(x,165.5,'u',INK,1.5);tri(x,185.3,'d',INK,1.5)});btn('page',192.9,196.7,'PAGE',{ink:INK,z:.05});
 SX.forEach(x=>btn('scene',x,196.7,'',{zoom:7}));nums(SX,196.7,1,5);btn('scene',164.7,196.7,'SHIFT',{zoom:7});tri(158.9,191,'l');tri(158.9,202.2,'l');btn('store',178.7,196.7,'STORE');line(101.9,128,206);line(145.8,184.5,206);tx('SCENE FILE',136.9,206,1.75);
 /* WFM/PM */
 for(const [id,x,n] of [['seq',122.7,'SEQ'],['mix',192.9,'MIX/SUP']]){fill(x-6.4,x+6.4,209.1,222.9,GREY);btn(id,x,217.5,n,{dy:-6.4,ink:INK,z:.05})}tx('WFM/PM',157.9,217.4,2.4);
 [['R','#b8141e'],['G','#14803f'],['B','#1a66ab'],['-G',GREY],['Y',GREY],['ENC',GREY]].forEach(([n,c],i)=>{const x=[...SX.slice(1),164.7,178.7,192.9][i];fill(x-6.4,x+6.4,224.5,238.5,c);btn('wfm',x,229.8,n,{ink:i<3?W:INK,z:.05,zoom:6})});
 /* iris and master pedestal */
 poly([[112.8,241.4],[199.2,241.4],[199.2,308.1],[130.8,308.1],[130.8,288.8],[112.8,288.8]],GREY);const MX=[122.7,136.9,150.9,164.7];MX.forEach(x=>btn('imem',x,248.9,'',{zoom:7,z:.05}));nums(MX,248.9,1,5,INK);btn('imem',178.7,248.9,'SHIFT',{ink:INK,zoom:7,z:.05});btn('istore',192.9,248.9,'STORE',{ink:INK,z:.05});tri(172.6,243.2,'l',INK);tri(172.6,254.4,'l',INK);line(114,146.5,258.1,INK,.08);line(169.3,198,258.1,INK,.08);tx('IRIS MEMORY',157.9,258.1,1.75,{color:INK},.16);
 box(116.3,129,260.6,275.2,INK,.08);btn('enable',122.7,267,'ENABLE',{ink:INK,z:.05});led('lensl',141,264.9);tx('LENS',141,268.6,1.75,{color:INK});led('dgtl',141,274.2);tx('DGTL',141,277.9,1.75,{color:INK});
 {const d=seven(21,10.8,3);at(F,d,157.7,267.1,S+.05);k.part('irisd',d,{zoom:4.5});const m=seven(17.8,8.7,4);at(F,m,122.7,283.4,S+.05);k.part('mpd',m,{zoom:5})}
 btn('auto',192.9,267.2,'AUTO',{dy:-6.6,ink:INK,z:.05});line(180.6,188.4,267.2,INK,.08);at(F,bx(.25,7,.05,INK),180.6,270.7,S+.08);
 fill(116.3,129,290.2,304.9,GREY);btn('call',122.7,296.7,'CALL',{ink:INK,z:.05});
 knob('mped',143,290.2,7.2,13.8,0,{zoom:5});tx('M.PED',143.4,304.6,2.3,{color:INK});tx('IRIS',160.6,304.6,2.3,{color:INK});
 {const g=G();g.add(cy(15.6,1.2,'#0c0d0d'));const c=k.knob(16.9*q,11.9*q,{n:72,m:KN,mark:0});c.position.z=1.2*q;g.add(c);k.put(g,cy(15.8,.15,'#2c2d2e'),0,0,13.1*q);at(F,g,180.6,290.9,S);k.part('iris',g,{turn:1,zoom:6})}

 /* connectors on the step at the back; seen from behind and above, DC IN is on the right */
 {const top=k.face(null,'top',0,(Y0-81.3)*q,0),C=G();C.rotation.z=Math.PI;top.add(C);const c=(o,x,z,h=0)=>k.put(C,o,-(x-X0)*q,z*q,h*q),t=(s,x,z,h=2,o={})=>c(k.text(s,{h:h*q,color:'#24292b',...o}),x,z,.14);
  {const g=G();g.add(rb(24,22.2,1.6,.5,NI));g.add(k.tube(9.3*q,9*q,8*q,5*q,NI));k.put(g,cy(8,.3,'#1a1c1d'),0,0,1.6*q);for(const [x,y] of [[3.9,1.4],[-6.3,-.9],[-3,-4.9],[2,-3.9]])k.put(g,cy(1.05,5.5,GOLD),x*q,y*q,1.6*q);k.put(g,cy(.6,3,NI),-3.5*q,4*q,1.6*q);k.put(g,cy(1.5,.3,'#1a1c1d'),4.9*q,6.8*q,6.7*q);for(const [x,y] of [[-9,8.3],[9,-8.1]])k.put(g,cross(2.4),x*q,y*q,1.6*q);c(g,17.4,-46.1);k.part('dcin',g,{zoom:4.6});t('DC IN',17.4,-60.4)}
  for(const [id,x] of [['lan1',43.2],['lan2',67.4]]){const g=G();g.add(k.tube(11.4*q,11*q,8.8*q,1.8*q,NI));g.add(cy(8.8,.3,'#050606'));const j=k.rj45();j.scale.setScalar(.76*q*30);k.put(g,j,0,0,.3*q);const s=new T.Shape;s.absellipse(0,0,5*q,2.8*q,0,Math.PI*2);k.put(g,k.ext(s,2.6*q,NI,.01),0,-13.8*q,1*q);for(const [u,v] of [[-10,10.5],[9.8,-9.5]])k.put(g,cross(3.1),u*q,v*q,.2*q);c(g,x,-46.1);k.part(id,g,{zoom:5});const n=x+9.8;for(const [u,w] of [[0,1.7],[-1.9,-1],[1.9,-1]])c(k.frame(1.8*q,1.4*q,.05*q,.3*q,.1*q,'#24292b'),n+u,-60+w,.08);c(bx(3.8,.25,.05,'#24292b'),n,-59.7,.08);t(id.slice(3),n-4.2,-60.3,2.2)}t('PoE',33.6,-60.4);
  {const g=G();g.add(rb(37.5,13.5,1.4,.5,'#1b1d1e'));k.put(g,k.frame(28*q,11*q,6*q,1*q,1*q,'#1b1d1e'),0,0,1.4*q);for(const [y,l] of [[3.2,[-4,-3,-2,-1,0,1,2,3,4]],[0,[-3.5,-1.5,-.5,.5,1.5,2.5]],[-3.2,[-4,-3,-2,-1,0,1,2,3,4]]])for(const i of l)k.put(g,cy(.55,4.5,GOLD,{seg:10}),i*2.75*q,y*q,1.4*q);for(const x of [-15.9,15.9]){k.put(g,cy(2.6,5,NI),x*q,0,1.4*q);k.put(g,cy(1.3,.1,'#1a1c1d'),x*q,0,6.4*q)}c(g,101.5,-39.4);k.part('csu',g,{zoom:4.8});t('CSU',125.4,-39.4,2.3)}
  {const s=G();s.add(k.frame(8.2*q,4.4*q,.4*q,.5*q,.2*q,NI));s.add(bx(7.2,3.4,.2,'#1d2022'));k.put(s,bx(3,2.8,1.4,'#e4e5e0'),0,0,.5*q);c(s,101.5,-55.4);k.part('net',s,{zoom:4});t('ICCP',110.6,-55.4);t('ETHER',90.7,-55.4);t('ARC',101.5,-60.4)}
  for(const [id,x] of [['sdiin',148.6],['sdiout',129.4]]){const b=k.bnc();b.scale.setScalar(6.7*q/.3);c(b,x,-52.9);k.part(id,b,{zoom:4.5})}t('IN',155.9,-60.4);t('SDI',138.9,-60.4);t('OUT',121,-60.4);
  for(const [id,x,z,w,n,sx,lab] of [['ext1',172.6,-37.9,42,[13,12],23.7,'EXT-1'],['ext2',179.5,-52.8,28.5,[8,7],16.8,'EXT-2']]){const g=G(),v=(e,h)=>[[-e/2,h/2],[e/2,h/2],[e/2-1.8,-h/2],[-e/2+1.8,-h/2]].map(p=>p.map(m=>m*q)),iw=w-3.3;g.add(rb(w,12.2,1,.6,NI));g.add(k.plate(v(iw,8.6),5.6*q,NI,.02));k.put(g,k.plate(v(iw-1.6,7.2),.2*q,'#101112',.002),0,0,5.6*q);n.forEach((m,r)=>{for(let i=0;i<m;i++)k.put(g,ring(.75,.45,.1,'#5a5f61'),(i-(m-1)/2)*2.76*q,(r?-1.4:1.4)*q,5.8*q)});for(const s of [-1,1]){k.put(g,cy(2.6,3.4,'#c3c7c6',{seg:6}),s*sx*q,0,0);k.put(g,cy(1.4,.1,'#2a2e2f'),s*sx*q,0,3.4*q)}c(g,x,z);k.part(id,g,{zoom:4.6});t(lab,198.3,id=='ext1'?-43.6:-60.4)}}
};
