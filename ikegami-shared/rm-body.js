/* RM-71F and, with f70 set, RM-70F, in millimetres from the external view drawings (printed page 2 of each operation manual): 90.7 x 151 front plate, 63 deep behind it, 15.85 in front of it.
   Scale: 1 unit = 13 mm. x from the left edge, y downward from the top edge, z from the back of the 1.85 mm front plate. */
window.RM_BODY=(k,f70)=>{
 const T=k.T,q=1/13,CX=45.35,CY=75.5,S=1.85,G=()=>new T.Group,F=k.face(null,'left');
 const at=(f,o,x,y,z=0)=>k.put(f,o,(x-CX)*q,(CY-y)*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.006)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m);
 const BLK=k.mat('#0b0b0c',{roughness:.88,metalness:0}),BODY=k.mat('#121314',{roughness:.85,metalness:0}),ZONE='#3a3b41',W='#e4e6e4',ORG='#a8430f',KN=k.mat('#141515',{roughness:.7,metalness:0}),CAP0=k.mat('#1c1d1d',{roughness:.8,metalness:0}),NI=k.mat('#a5a9a8',{metalness:.75,roughness:.32}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),D='#1b1d1d';
 const tx=(s,x,y,h=2.1,o={},z=S+.12)=>at(F,k.text(s,{h:h*q,w:600,color:W,...o}),x,y,z);
 const fill=(x0,x1,y0,y1,c,z=.02,r=1.4)=>at(F,rb(x1-x0,y1-y0,.05,r,c,.0004),(x0+x1)/2,(y0+y1)/2,S+z);
 const frame=(x0,x1,y0,y1,c=W,t=.25,r=1.6)=>at(F,k.frame((x1-x0)*q,(y1-y0)*q,.05*q,t*q,r*q,c),(x0+x1)/2,(y0+y1)/2,S+.06);
 const line=(x0,y0,x1,y1,w=.3,c=W)=>{const o=bx(Math.hypot(x1-x0,y1-y0),w,.05,c);o.rotation.z=Math.atan2(y0-y1,x1-x0);at(F,o,(x0+x1)/2,(y0+y1)/2,S+.08)};
 /* front plate with four 4 mm holes */
 {const s=new T.Shape;[[0,0],[90.7,0],[90.7,151],[0,151]].forEach(([x,y],i)=>s[i?'lineTo':'moveTo']((x-CX)*q,(CY-y)*q));s.closePath();for(const x of [5,85.7])for(const y of [4,147]){const h=new T.Path;h.absarc((x-CX)*q,(CY-y)*q,2*q,0,Math.PI*2);s.holes.push(h)}const g=G();g.add(k.ext(s,S*q,BLK,.004));F.add(g);k.part('mount',g,{at:[(5-CX)*q,(CY-4)*q,S*q],zoom:8})}
 /* case: inner box, a cover that wraps both sides and the lower rear, and the connector box */
 const box=(x0,x1,y0,y1,z0,z1,m,r=.6)=>{const o=rb(x1-x0,y1-y0,z1-z0,r,m,.01);return at(F,o,(x0+x1)/2,(y0+y1)/2,z0)};
 box(7,83.9,8.6,142.4,-38.6,-.02,BODY);
 {const m=BODY,P=[[.02,8.5],[.02,142.6],[40,142.6],[40,57],[38.5,57],[38.5,8.5]];for(const x of [5.5,83.9]){const s=k.ext(k.shape(P.map(([z,y])=>[z*q,(CY-y)*q])),1.5*q,m,.004);s.rotation.y=Math.PI/2;const g=G();g.add(s);g.position.x=(x-CX)*q;F.add(g)}box(5.6,85.3,57,142.6,-40,-38.6,m)}
 const phil=(r,m=NI,h=1.7)=>{const c=G();c.add(cy(r,h,m,{top:r*.82}));for(const a of [0,1]){const b=bx(r*1.15,r*.3,.12,'#26292a');b.rotation.z=a*Math.PI/2;b.position.z=h*q;c.add(b)}return c};
 {const f=k.face(null,'front',(5.5-CX)*q,0,0);for(const [z,y] of [[-20,14.5],[-30.5,64.5],...(f70?[]:[[-6,73.5]])])k.put(f,phil(3.1,NI,.12),z*q,(CY-y)*q,0)}
 {const f=k.face(null,'top',0,(CY-8.6)*q,0);for(const x of [20.4,70.4])k.put(f,phil(3.1,NI,.12),(x-CX)*q,9.5*q,0)}
 box(7.1,83.4,23.5,48.6,-63,-38.6,BODY,1);box(9.5,81,15.3,24,-39.8,-38.6,BODY,.4);box(9.5,81,48,57,-39.8,-38.6,BODY,.4);
 {const f=k.face(null,'rear');f.rotation.set(0,Math.PI,0);for(const x of [12.1,78.9])for(const y of [19.4,53])k.put(f,phil(3.1,NI,1.6),-(x-CX)*q,(CY-y)*q,39.8*q)}
 /* COMMAND connector on the top of the connector box; text and pins read from behind */
 {const t=k.face(null,'top',0,(CY-23.5)*q,0),C=G();C.rotation.z=Math.PI;t.add(C);const L=(o,x,z,h=0)=>k.put(C,o,-(x-CX)*q,-z*q*-1,h*q),g=G();
  g.add(rb(18.1,18.1,1.5,2,NI,.01));for(const x of [-6.75,6.75])for(const y of [-6.75,6.75])k.put(g,phil(2.1,NI,1.1),x*q,y*q,1.5*q);
  g.add(k.tube(7.2*q,7.2*q,5.6*q,9.5*q,NI));k.put(g,cy(5.6,.3,'#101212'),0,0,2.2*q);k.put(g,bx(1.6,.8,6.8,NI),0,5.2*q,5.7*q);
  for(const [x,y] of [[0,-2.95],[-2.35,-1.85],[2.35,-1.85],[-2.95,.7],[2.95,.7],[-1.3,2.7],[1.3,2.7],[0,0]])k.put(g,cy(.42,4.6,GOLD,{seg:10}),x*q,y*q,2.4*q);
  L(g,63.4,-49.4);k.part('command',g,{zoom:5});L(k.text('COMMAND',{h:2.4*q,w:600,color:W}),63.4,-59.9,.12)}
 /* printing under the controls */
 tx('Ikegami',23.5,9.3,4.35,{w:600});tx(f70?'RM-70F':'RM-71F',69.6,9.3,3.95);
 f70?frame(8.7,51.8,18.8,72.7,'#777a7c'):fill(8.7,51.8,18.8,72.7,ZONE);frame(57.5,82.3,18.7,70.6,'#777a7c');
 if(f70)frame(54.3,85.4,95.1,138,'#777a7c');else{const p=[[54.3,105.5,1.4],[68.2,105.5,1.4],[69.8,104,1],[69.8,96.6],[71.3,95.1],[83.9,95.1],[85.4,96.6],[85.4,136.5],[83.9,138],[55.8,138],[54.3,136.5]].map(([x,y])=>[(x-CX)*q,(CY-y)*q]);const o=k.ext(k.shape(p),.05*q,ZONE,0);o.position.z=(S+.02)*q;F.add(o)}
 /* illuminated switches */
 const OFF={g:'#d3e4cf',r:'#e9b9bd'},LC={sel:'#5cff5a',std:'#a5dfa9',non:'#ffd23a'};
 const btn=(id,x,y,s,o={})=>{const g=G();g.add(rb(8.5,8.5,1.1,.4,'#101111',.004));k.put(g,k.frame(8.5*q,8.5*q,.5*q,.6*q,.4*q,'#565b59'),0,0,1.1*q);const c=rb(6.9,6.9,1.5,.3,'#c9cfc8',.006);g.add(c);
  const sc=k.screen(6.5*q,6.5*q,48,(c,w,h,st)=>{const l=(st.l||{})[id];c.fillStyle=l?LC[l]:OFF[o.c||'g'];c.fillRect(0,0,w,h);const a=c.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.75);a.addColorStop(0,'#ffffff55');a.addColorStop(1,'#00000022');c.fillStyle=a;c.fillRect(0,0,w,h)});k.put(g,sc,0,0,1.56*q);
  at(F,g,x,y,S);k.part(id,g,{press:1,zoom:5});if(!s)return;const ly=y+(o.dy||5.75);if(o.box)fill(x-5.05,x+5.05,ly-1.6,ly+1.6,o.box,.05,.5);tx(s,x,ly+.05,o.h||2.4,{color:o.ink||W})};
 btn('awbch',63.8,28,'AWBch');btn('atw',75.9,28,'ATW');btn('awb',63.8,40.9,'AWB',{c:'r',box:W,ink:D});btn('abb',75.9,40.9,'ABB',{c:'r',box:W,ink:D});
 [['nd','ND'],f70?['ecc','ECC']:['cc','CC'],['gain','GAIN'],['shut','SHUT']].forEach(([i,n],j)=>btn(i,14.05+j*10.77,52.5,n));[['dzm','D.ZM'],...(f70?[['gamma','GAMMA'],['bstr','B.STR']]:[['scene','SCENE'],['cout','C.OUT']]),['menu','MENU']].forEach(([i,n],j)=>btn(i,14.05+j*10.77,64.5,n));
 btn('f1',63.8,75.95,'F1',{box:ORG,ink:D});btn('f2',75.9,75.95,'F2',{box:ORG,ink:D});btn(f70?'psf':'avc',63.8,88.1,f70?'PSF':'AVC');btn(f70?'scene':'psf',75.9,88.1,f70?'SCENE':'PSF');btn(f70?'irism':'auto',75.9,100,f70?'':'AUTO');
 btn('dnr',20.45,100,'DNR');btn('dehaze',46.4,100,'DEHAZE');if(!f70)btn('f3',14.05,111.5,'F3',{box:ORG,ink:D});
 fill(8.8,27.3,123.5,129.6,ORG,.03,.9);fill(9.1,27,123.8,129.3,W,.06,.7);btn('free',14.05,124.5,'');tx('KNOB\nFREE',22.6,126.55,2.1,{color:D});
 /* two displays in one white frame */
 {const g=G();g.add(k.frame(19.5*q,20.95*q,.12*q,.95*q,.05*q,W));k.put(g,bx(19.5,1.5,.12,W),0,-.15*q,0);[[4.95,0,'#ff4a38'],[-5.2,1,'#4be82c']].forEach(([y,i,c])=>k.put(g,k.screen(17.7*q,8.65*q,448,(x,w,h,st)=>RM_DOTS(x,w,h,((st.d||[])[i]||''),c)),0,y*q,.03*q));at(F,g,23.35,34.4,S+.09);k.part('disp',g,{zoom:5});line(33.1,34.5,35.3,34.5)}
 const dots=(g,r,n,step,s,c,skip)=>{for(let i=0;i<n;i++){const b=(i-(n-1)/2)*step;if(i!==skip)k.put(g,cy(s,.05,c,{seg:14}),Math.sin(b)*r*q,Math.cos(b)*r*q,.06*q)}};
 {const g=G();g.add(ring(6.5,5.7,.08,W));for(let i=0;i<8;i++){if(i==6)continue;const a=i*Math.PI/4,l=bx(.2,1,.05,W);l.rotation.z=-a;k.put(g,l,Math.sin(a)*6.9*q,Math.cos(a)*6.9*q,.03*q);k.put(g,cy(.55,.05,W,{seg:14}),Math.sin(a)*7.45*q,Math.cos(a)*7.45*q,.05*q)}g.add(k.knob(5.3*q,6.7*q,{n:36,m:KN,mark:0}));k.put(g,cy(4.7,1.6,CAP0,{top:4.45}),0,0,6.7*q);at(F,g,41.8,34.5,S);k.part('push',g,{press:1,turn:1,zoom:5});tx('PUSH',41.8,44.3,2.4)}
 /* small knobs: fluted skirt that narrows to the top, flat cap with an outlined pointer */
 const vr=(id,x,y,under,ang=0)=>{const g=G(),c=G();if(under)under(g);c.add(cy(6,13.8,KN,{top:5.35}));for(let i=0;i<16;i++){const a=i/16*Math.PI*2,p=G(),b=bx(.95,1.1,12.4,KN);b.position.set(5.6*q,0,7*q);b.rotation.y=-.047;p.rotation.z=a;p.add(b);c.add(p)}
  const tri=(s,z,m)=>k.put(c,k.plate([[-1.45,-3.35],[1.45,-3.35],[0,4]].map(([a,b])=>[a*s*q,(b*s-(1-s)*1.1)*q]),.003,m,0),0,0,z*q);tri(1,13.8,W);tri(.62,13.86,KN);c.rotation.z=ang;g.add(c);at(F,g,x,y,S);k.part(id,g,{turn:1,zoom:5})};
 vr('ctemp',69.8,58.6,g=>{const s=new T.Shape,R=8.85*q,a=-Math.PI/2+.47;s.absarc(0,0,R,a,Math.PI*1.5-.47,false);s.closePath();g.add(k.ext(s,.05*q,W,0));dots(g,7.95,11,Math.PI/6,.42,'#1b1d1d')});tx('C.TEMP',69.8,68.1,2.4);
 /* the scale round DNR and DEHAZE gets wider to the right */
 const wedge=g=>{const s=new T.Shape,N=48,rad=t=>7.75+1.45*Math.min(1,t*4)+.6*t,p=(r,a)=>[Math.sin(a)*r*q,Math.cos(a)*r*q],A0=-2.58,A1=2.33;for(let i=0;i<=N;i++){const t=i/N,[x,y]=p(rad(t),A0+(A1-A0)*t);i?s.lineTo(x,y):s.moveTo(x,y)}for(let i=0;i<=N;i++)s.lineTo(...p(7.7,2.64+(A0-2.64)*i/N));s.closePath();k.put(g,k.ext(s,.05*q,W,0),0,0,.02*q)};
 for(const [id,x] of [['dnrk',20.45],['dehazek',46.4]]){vr(id,x,82.2,wedge);line(x,90.5,x,95.4)}
 vr('mped',33.4,111.5,g=>g.add(ring(7.8,6.9,.06,W)));tx('M.PED',33.4,120.6,2.4);
 /* indicators */
 const led=(id,x,y,f)=>{const g=G();g.add(rb(3.8,1.8,.25,.15,'#9b9e9c',.002));k.put(g,k.screen(3.5*q,1.5*q,16,(c,w,h,st)=>{c.fillStyle=f&&f(st)?'#5dff3c':'#b5b8b5';c.fillRect(0,0,w,h)}),0,0,.31*q);at(F,g,x,y,S);k.part(id,g,{zoom:4})};
 {const y=f70?100:96.1;led('avc1',63.9,y,s=>s.avc==1||s.avc==3);led('avc2',63.9,y+4,s=>s.avc==2||s.avc==4);const X=f70?58.4:57.9,Y=f70?.7:0;tx('AVC1',X,y+Y,2.1);tx('AVC2',X,y+4+Y,2.1);if(f70){led('auto',63.9,96,s=>s.auto);tx('AUTO',X,96.7,2.1)}}
 {const c='#c9cccb';frame(39.7,53.1,117.7,129,c,.28,1.2);at(F,bx(6.4,1,.05,BLK),46.4,117.9,S+.09);tx('EXT',46.4,117.7,2.1,{},S+.16)}
 led('ext',43.35,121.5);led('ext',43.35,126.5);led('alarm',43.35,131.6);tx('LENS',48.8,121.5,2.1);tx('DGTL',48.9,126.5,2.1);tx('ALARM',49.8,131.6,2.1);
 /* iris knob: round skirt with a roof-shaped top, the ridge runs along the pointer */
 {const g=G();for(let i=-5;i<=5;i++){const a=i*Math.PI*2/11,l=bx(.4,2.9,.05,W);l.rotation.z=-a;k.put(g,l,Math.sin(a)*13.05*q,Math.cos(a)*13.05*q,.06*q)}
  const c=G();c.add(cy(10.2,13.1,KN,{top:9.95}));for(let i=0;i<11;i++){const a=(i+.5)/11*Math.PI*2,p=G(),b=bx(3.4,.5,12.6,KN);b.position.set(0,10*q,6.5*q);b.rotation.x=.019;p.rotation.z=-a;p.add(b);c.add(p)}
  k.put(c,bx(.55,.5,12.8,W),0,9.95*q,6.6*q);
  const V=[],I=[],R=9.4,z=x=>.9+1.85*(1-Math.abs(x)/R),N=30,M=12;for(const s of [-1,1]){const o=V.length/3;for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const x=s*R*Math.sin(j/M*Math.PI/2),y=Math.sqrt(Math.max(0,R*R-x*x))*(i/N*2-1);V.push(x*q,y*q,z(x)*q)}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=o+i*(M+1)+j,b=a+1,e=a+M+1,f=e+1;s>0?I.push(a,b,f,a,f,e):I.push(a,f,b,a,e,f)}
   const w=V.length/3;for(let i=0;i<=40;i++){const t=i/40*Math.PI,x=s*R*Math.sin(t),y=R*Math.cos(t);V.push(x*q,y*q,z(x)*q,x*q,y*q,0)}for(let i=0;i<40;i++){const a=w+i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(V,3));ge.setIndex(I);ge.computeVertexNormals();const h=k.mesh(ge,k.mat('#3c3a39',{roughness:.6,metalness:0}));h.material=h.material.clone();h.material.side=T.DoubleSide;k.put(c,h,0,0,13.1*q);
  const p=cy(.85,.5,W);k.put(c,p,0,7.9*q,15.5*q);g.add(c);at(F,g,69.8,121.5,S);k.part('iris',g,{turn:1,zoom:6})}
 tx('IRIS',81.3,136.6,2.4);
};
