/* Parts for the older TriCaster and 3Play boxes (2010 to 2016): connectors, and the 4RU and 2RU rack cases. All sizes in inches.
   Positions are dots of the photos of the manual; c(x, y) turns a dot of a photo into inches on the back. */
const obPH=k=>{const m={};return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new k.T.MeshPhongMaterial({color:c,specular:'#141414',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
const obMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));return q};
function obLib(k){
 const T=k.T,P=obPH(k),K='#030303',Wt='#e6e8e8',MET=k.mat('#7e8284',{metalness:.7,roughness:.32}),STL=k.mat('#7f8486',{metalness:.45,roughness:.45}),GOLD=k.mat('#c79a40',{metalness:.7,roughness:.32}),WM=k.mat('#8f8f89'),BL=P('#010101',{specular:'#000000'});
 const tile=(w,h,W,f)=>k.screen(w,h,W,f);
 const L={T,P,K,Wt,MET,STL,GOLD,BL,
  bnc(){const g=new T.Group;g.add(k.ring(.27,.15,.05,MET));g.add(k.ring(.19,.15,.36,MET));g.add(k.ring(.15,.05,.3,WM));g.add(k.cyl(.03,.31,GOLD));for(const x of [-1,1]){const p=k.cyl(.035,.09,MET);p.rotation.x=x*Math.PI/2;k.put(g,p,0,-x*.17,.27)}return g},
  xf(){const g=new T.Group;g.add(k.ring(.45,.385,.14,MET));g.add(k.cyl(.385,.02,'#000000'));g.add(k.cyl(.31,.1,'#26282a'));for(const [a,d] of [[-.155,.02],[.155,.02],[0,-.14]])k.put(g,k.cyl(.05,.012,'#000000'),a,d,.095);k.put(g,k.rbox(.38,.2,.16,.09,k.mat('#c9c8c4',{metalness:.4,roughness:.4}),.03),0,.47,0);return g},
  xm(){const g=new T.Group;g.add(k.ring(.45,.31,.14,P('#1b1d1f')));g.add(k.cyl(.31,.012,'#000000'));for(const [a,d] of [[-.15,.02],[.15,.02],[0,-.14]])k.put(g,k.cyl(.04,.1,GOLD),a,d,.01);k.put(g,k.box(.07,.07,.04,'#050505'),0,.26,.012);return g},
  jk(){const g=new T.Group;g.add(k.cyl(.27,.05,MET,{seg:6}));g.add(k.ring(.22,.14,.16,k.mat('#c2c0b8',{metalness:.5,roughness:.35})));g.add(k.ring(.14,.1,.17,'#101112'));k.put(g,k.cyl(.1,.012,'#000000'),0,0,.05);return g},
  mj(c){const g=new T.Group;g.add(k.cyl(.17,.03,k.mat(c)));g.add(k.ring(.13,.07,.08,k.mat(c)));g.add(k.cyl(.07,.035,'#000000'));return g},
  usb(m='#e9e9e4'){const g=new T.Group;g.add(k.frame(.57,.26,.05,.025,.02,MET));g.add(k.box(.52,.21,.02,K));k.put(g,k.box(.44,.09,.035,m),0,.035,.01);return g},
  rj(){return k.rj45()},
  d15(face='#4a4d50'){const g=new T.Group,s=[[-.36,.2],[.36,.2],[.29,-.2],[-.29,-.2]].reverse();g.add(k.plate(s,.12,MET,.02));k.put(g,k.plate(s.map(([x,y])=>[x*.85,y*.75]),.012,face,0),0,0,.12);for(let r=0;r<3;r++)for(let i=0;i<5;i++)k.put(g,k.cyl(.022,.01,'#000000',{seg:8}),(i-2)*.1+(r-1)*-.03,.08-r*.08,.13);for(const x of [-1,1])k.put(g,k.cyl(.09,.14,MET,{seg:6}),x*.5,0,0);return g},
  dvi(dark,scr=.62){const g=new T.Group;g.add(k.rbox(.98,.32,.09,.05,MET,.02));k.put(g,k.rbox(.9,.25,.02,.04,dark?P('#101112'):k.mat('#d5d6d6'),0),0,0,.09);for(let r=0;r<3;r++)for(let i=0;i<8;i++)k.put(g,k.box(.045,.045,.01,dark?'#000000':'#15120c'),-.38+i*.074,.075-r*.075,.108);k.put(g,k.box(.17,.02,.01,dark?'#000000':'#15120c'),.33,0,.108);if(scr)for(const s of [-1,1])k.put(g,k.cyl(.09,.12,MET,{seg:6}),s*scr,0,0);return g},
  hdmi(){const s=[[-.29,.12],[-.29,-.02],[-.2,-.12],[.2,-.12],[.29,-.02],[.29,.12]],g=new T.Group;g.add(k.plate(s,.06,MET,.01));k.put(g,k.plate(s.map(([x,y])=>[x*.84,y*.8]),.012,K,0),0,0,.06);k.put(g,k.box(.34,.03,.012,'#6a6f72'),0,0,.07);return g},
  esata(){const g=new T.Group;g.add(k.frame(.62,.24,.05,.03,.02,MET));g.add(k.box(.56,.18,.02,K));k.put(g,k.box(.42,.04,.035,'#1c1e20'),0,.02,.01);return g},
  ps2(c='#6a63b8'){const g=new T.Group;g.add(k.ring(.25,.2,.07,MET));g.add(k.cyl(.2,.03,k.mat(c)));k.put(g,k.box(.06,.12,.01,K),0,.03,.03);for(let i=0;i<6;i++){const a=(-60+i*60)*Math.PI/180;k.put(g,k.cyl(.022,.01,K),Math.cos(a)*.12,Math.sin(a)*.12,.03)}return g},
  spdif(){const g=new T.Group;g.add(k.rbox(.4,.38,.06,.03,'#d9dad8',.01));k.put(g,k.rbox(.32,.3,.012,.03,'#17191a',0),0,0,.06);k.put(g,k.rbox(.2,.17,.01,.03,'#000000',0),0,-.02,.07);return g},
  iec(){const g=new T.Group;g.add(k.rbox(1.14,.86,.05,.04,P('#1b1d1f'),.01));const o=[[-.5,-.35],[.5,-.35],[.5,.15],[.32,.35],[-.32,.35],[-.5,.15]];k.put(g,k.plate(o,.03,K,0),0,0,.03);for(const [x,y] of [[-.28,-.06],[.28,-.06],[0,.1]])k.put(g,k.box(.06,.17,.08,MET),x,y,.05);return g},
  rocker(){const g=new T.Group;g.add(k.rbox(.82,.62,.06,.04,P('#0d0e0f'),.01));const r=k.rbox(.62,.44,.08,.03,P('#1c1e20'),.02);r.rotation.y=-.12;k.put(g,r,0,0,.05);k.put(g,k.box(.1,.025,.01,Wt),-.13,0,.165);k.put(g,k.ring(.055,.035,.01,Wt),.15,0,.13);return g},
  lock(){const g=new T.Group;g.add(k.ring(.27,.2,.06,P('#0d0e0f')));g.add(k.cyl(.2,.1,P('#0a0b0c')));const w=k.rbox(.13,.62,.05,.05,P('#101213'),.01);w.rotation.z=.3;k.put(g,w,0,0,.09);k.put(g,k.cyl(.12,.05,P('#0b0c0d')),0,0,.12);k.put(g,k.cyl(.08,.02,MET),0,0,.165);k.put(g,k.box(.02,.09,.01,K),0,0,.18);return g},
  led(c){const g=new T.Group;g.add(k.cyl(.07,.02,P('#0a0b0c')));k.put(g,k.mesh(new T.SphereGeometry(.052,14,10),k.mat(c,{emissive:c,emissiveIntensity:.35})),0,0,.02);return g},
  fan(r,blades=7){const g=new T.Group;g.add(k.cyl(r,.02,BL));for(let i=1;i<=5;i++)k.put(g,k.ring(r*(.22+i*.155),r*(.22+i*.155)-.03,.05,P('#2b2e31')),0,0,.05);for(let i=0;i<12;i++){const b=k.box(r*.8,.03,.03,P('#2b2e31')),a=i*Math.PI/6;b.rotation.z=a;k.put(g,b,Math.cos(a)*r*.6,Math.sin(a)*r*.6,.06)}k.put(g,k.cyl(r*.24,.08,P('#25282b')),0,0,.03);return g}
 };
 /* a face with dot coordinates of one photo: s = dots per inch, (x0, y0) = the middle of the box in the photo */
 L.side=(b,x0,y0,sx,sy=sx)=>{const c=(x,y)=>[(x-x0)/sx,(y0-y)/sy];
  const F={b,c,pr:(id,o,p,z=.01,x={})=>k.part(id,k.put(b,o,p[0],p[1],z),{zoom:3.4,az:-.12,el:.1,...x}),
  tx:(s,p,h,o={})=>{const t=k.text(s,{h,color:o.c||Wt,...(o.w?{w:o.w}:{})});if(o.r)t.rotation.z=o.r;return k.put(b,t,p[0],p[1],o.z||.02)},
  scr:(p,r=.09,z=.01)=>k.put(b,k.screw(r),p[0],p[1],z),
  line:(...a)=>{for(let i=0;i<a.length-1;i++){const p=c(...a[i]),q=c(...a[i+1]);k.put(b,k.box(Math.max(.024,Math.abs(q[0]-p[0])),Math.max(.024,Math.abs(q[1]-p[1])),.004,Wt),(p[0]+q[0])/2,(p[1]+q[1])/2,.006)}},
  rec:(x0,y0,x1,y1,m,z=.004,t=.01)=>{const a=c(x0,y0),d=c(x1,y1);return k.put(b,k.box(d[0]-a[0],a[1]-d[1],t,m),(a[0]+d[0])/2,(a[1]+d[1])/2,z)},
  hatch:(x0,y0,x1,y1,holes)=>{const a=c(x0,y0),d=c(x1,y1),w=d[0]-a[0],h=a[1]-d[1];k.put(b,k.screen(w,h,400,(g,A,H)=>{g.fillStyle='#0b0c0d';g.fillRect(0,0,A,H);g.strokeStyle='#dfe1e1';g.lineWidth=6;for(let i=-H;i<A;i+=17){g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.stroke()}g.fillStyle='#0b0c0d';for(const [x,y,r] of holes){g.beginPath();g.arc((x-x0)/(x1-x0)*A,(y-y0)/(y1-y0)*H,r/(x1-x0)*A,0,7);g.fill()}}),(a[0]+d[0])/2,(a[1]+d[1])/2,.008)}};return F};
 L.logo=(g,x,y,s,col='#f2f4f4')=>{g.save();g.translate(x,y);g.fillStyle=col;g.beginPath();g.ellipse(0,0,s*.42,s*.55,.25,0,7);g.fill();g.strokeStyle='#060707';g.lineWidth=s*.13;g.beginPath();g.moveTo(-s*.14,s*.24);g.lineTo(-s*.08,-s*.22);g.lineTo(s*.12,s*.22);g.lineTo(s*.18,-s*.24);g.stroke();g.fillRect(s*.56,-s*.6,s*.07,s*1.2);g.font=`700 ${s}px Barlow,Arial`;g.textAlign='left';g.textBaseline='middle';g.fillText('NewTek',s*.78,s*.04);g.restore()};
 L.mesh=(g,A,H,s,a='#0b4fb0',b='#050608')=>{const c=document.createElement('canvas');const w=s*1.732,h=s*3;c.width=Math.round(w);c.height=Math.round(h);const q=c.getContext('2d');q.scale(c.width/w,c.height/h);q.fillStyle=a;q.fillRect(0,0,w,h);q.fillStyle=b;const hx=(x,y)=>{q.beginPath();for(let i=0;i<6;i++){const t=Math.PI/6+i*Math.PI/3;q.lineTo(x+Math.cos(t)*s*.78,y+Math.sin(t)*s*.78)}q.fill()};for(const [x,y] of [[0,0],[w,0],[w/2,s*1.5],[0,h],[w,h]])hx(x,y);return g.createPattern(c,'repeat')};
 return L}

/* 4RU case of the TriCaster 8000, 860, 855 and 850 and of the 3Play 4800: 17.31 x 7.00 x 21.5 inches (manual p. 491).
   o.front = 'bar' (blue light) or 'arcs' (blue mesh); o.inside = parts behind the front door; returns the group of the back and the door control */
function ob4(k,o){
 const L=obLib(k),{T,P,K,Wt,MET,BL}=L,R=new T.Group;R.scale.setScalar(.25);k.scene.add(R);
 const W=17.31,H=7,D=20.4,zb=-10.75,zf=zb+D,SH=P('#121415'),DK=P('#0a0b0c');
 {const g=new T.Group;k.put(g,k.box(W,H-.45,D,SH),0,-.225,zb+D/2);k.put(g,k.box(W+.1,.45,D-.2,P('#17191b')),0,H/2-.225,zb+D/2);R.add(g);k.part('u-case',g,{at:[3,H/2,-1],n:[0,1,.2],zoom:20,el:.8})}
 for(const s of [-1,1]){const g=new T.Group;k.put(g,k.box(.12,2.5,D-1,P('#0e0f10')),s*(W/2+.06),-.03,zb+D/2-.4);for(let i=0;i<4;i++)k.put(g,k.box(.12,.42,D-1.1,P('#17191a')),s*(W/2+.16-(i==3?.03:0)),.97-i*.67,zb+D/2-.4);R.add(g);k.part('u-strips',g,{at:[s*(W/2+.3),0,0],n:[s,0,.2],zoom:14})}
 /* ears and handles */
 for(const s of [-1,1]){const g=new T.Group,x=new T.Shape,a=.42,e=3.48;x.moveTo(-a,-e);x.lineTo(a,-e);x.lineTo(a,e);x.lineTo(-a,e);x.closePath();for(const y of [-2,2]){const h=new T.Path;h.absarc(.07,y,.14,-Math.PI/2,Math.PI/2,false);h.absarc(-.07,y,.14,Math.PI/2,Math.PI*1.5,false);x.holes.push(h)}k.put(g,k.ext(x,.12,DK,.01),s*9.08,0,zf+.05);k.put(g,k.box(.1,2*e,1.1,DK),s*8.62,0,zf-.4);
  const b=k.rbox(.62,6.9,.3,.12,DK,.05);b.rotation.y=Math.PI/2;k.put(g,b,s*8.4-.15,0,zf+1.02);for(const y of [-3.1,3.1])k.put(g,k.box(.3,.55,.9,DK),s*8.4,y,zf+.4);R.add(g);k.part('u-ears',g,{at:[s*9.1,.6,zf+.2],n:[0,0,1],zoom:10})}
 /* behind the door: measured in the photos of the quick start guide */
 const f=k.put(R,new T.Group,0,0,zf),WD=16.3,HD=6.72;
 f.add(k.box(WD+.2,6.9,.02,P('#1d1f22',{specular:'#2a2a2a'})));
 if(o.inside){const xl=1.75,yb=-2.1,g=new T.Group,id=(n,q,p)=>k.part(n,q,{at:p,n:[0,0,1],zoom:7,open:1});
  {const q=new T.Group;k.put(q,k.box(5.8,5,.12,P('#1b1d20')),xl+2.9,yb+2.5,.01);for(let i=0;i<30;i++)k.put(q,k.box(5.7,.03,.02,P('#34383c')),xl+2.9,yb+.12+i*.164,.13);
   for(let i=0;i<4;i++){const y=yb+.72+i*1.08;k.put(q,k.rbox(4.45,.86,.12,.05,P('#222528'),.02),xl+2.85,y,.12);k.put(q,k.box(3.1,.34,.03,BL),xl+3.35,y,.24);for(let j=0;j<4;j++)k.put(q,k.box(3.1,.03,.05,P('#303439')),xl+3.35,y-.12+j*.08,.24);k.put(q,k.screen(.42,.42,64,(c,a)=>{c.fillStyle='#b01c22';c.fillRect(0,0,a,a);c.fillStyle='#183a8c';c.fillRect(4,16,a-8,a-32);c.fillStyle='#fff';c.textAlign='center';c.font='700 20px Arial';c.fillText('ATA',a/2,40);c.font='700 11px Arial';c.fillText('SERIAL',a/2,13)}),xl+1.36,y,.25);k.put(q,k.box(.2,.12,.02,P('#23272a')),xl+.95,y,.24);for(const d of [-.2,.2])k.put(q,k.box(.14,.2,.02,P('#23272a')),xl+5.42,y+d,.14)}
   f.add(q);id('u-bays',q,[xl+2.9,yb+3,.3])}
  if(o.inside==1){const q=new T.Group;q.add(k.box(4.05,.92,.04,P('#26292c')));const pp=[];for(let r=0;r<3;r++)for(let i=0;i<13;i++)pp.push([-1.85+i*.3+(r%2?.12:0),.28-r*.28,.022]);const h=new T.CylinderGeometry(.085,.085,.01,10);h.rotateX(Math.PI/2);q.add(obMany(k,h,pp,BL));k.put(f,q,xl+3.05,yb-.66,.02);id('u-intake',q,[0,0,.1])}
  {const q=L.fan(2.3);k.put(f,q,xl-5.7,yb+2.35,.01);id('u-fan',q,[0,0,.2])}
  if(o.stick){/* sticker below the fan: 3Play quick start guide, steps 14 and 17 */const q=k.screen(3.3,.78,512,(c,w,h)=>{c.fillStyle='#e9ebec';c.fillRect(0,0,w,h);c.fillStyle='#222';c.textAlign='center';c.font=`600 ${h*.3}px Barlow,Arial`;c.fillText('3Play',w*.24,h*.3);c.font=`500 ${h*.15}px Barlow,Arial`;c.fillText(o.stick,w*.24,h*.58);for(let i=0;i<40;i++)if(i%3||i%7==1)c.fillRect(w*.09+i*w*.0075,h*.68,w*.0035,h*.16);c.fillRect(w*.485,0,1.5,h);c.textAlign='left';c.font=`700 ${h*.12}px Barlow,Arial`;c.fillText('NewTek, Inc.',w*.51,h*.18);c.fillText('REGISTRATION CODE:',w*.51,h*.66);c.fillRect(w*.51,h*.72,w*.45,1.5);c.font=`700 ${h*.26}px Arial`;c.fillText('CE',w*.8,h*.46)});k.put(f,q,xl-5.9,yb-.78,.03);id('u-label',q,[0,0,.1])}
  if(o.inside==1){
  {const q=new T.Group;q.add(k.box(.5,.72,.05,P('#2c2f32')));k.put(q,k.box(.4,.42,.09,P('#44484c')),0,-.08,.01);k.put(q,k.cyl(.035,.01,'#0a0a0a'),0,-.05,.1);k.put(f,q,xl-1.0,yb+.2,.01);id('u-power',q,[0,0,.2])}
  k.put(f,k.box(.5,.72,.02,P('#070808')),xl-2.0,yb+.2,.01);k.put(f,k.box(.44,.12,.03,MET),xl-2.0,yb-.18,.01);
  {const q=new T.Group;['#1d6a34','#1d6a34','#6a2a1d','#25d04a'].forEach((c,i)=>k.put(q,L.led(c),i*.45,0,0));k.put(f,q,xl-2.43,yb-.7,.01);id('u-inled',q,[.7,0,.1])}
  k.put(f,k.box(1.4,.55,.02,BL),xl-1.7,yb+4.75,.01);
  }
  {const t=new T.Group;t.add(k.rbox(1.5,1.1,.02,.08,P('#3a3423'),0));['No photo','of this','part'].forEach((w,i)=>k.put(t,k.text(w,{h:.22,color:'#f0d890'}),0,.3-i*.3,.03));k.put(f,t,-7.2,o.stick?2:.4,.02);if(o.inside==2){const t2=t.clone();k.put(f,t2,-.3,-1.7,.02)}}
 }
 /* door: turns down round its lower edge */
 const dr=k.put(f,new T.Group,0,-HD/2,.36);{const g=new T.Group;k.put(g,k.rbox(WD,HD,.16,.05,P('#0b0c0d'),.02),0,HD/2,0);
  k.put(g,k.screen(WD-.06,HD-.06,2200,(c,A,B)=>{const X=v=>v*A/16.24,Y=v=>v*B/6.66;c.fillStyle='#07080a';c.fillRect(0,0,A,B);
   if(o.front=='bar'&&o.name=='3Play'){/* measured in NewTek's photo of the 3Play 4800 (Markertek): the strip has round ends and stops before the edges */
    const y=Y(4.36),h=Y(.51),x=A*.058,w=A*.874;c.save();c.shadowColor='rgba(40,130,240,.9)';c.shadowBlur=Y(.5);c.fillStyle='#3f9bf5';c.beginPath();c.arc(x+h/2,y+h/2,h/2,Math.PI/2,Math.PI*1.5);c.arc(x+w-h/2,y+h/2,h/2,-Math.PI/2,Math.PI/2);c.fill();c.restore();
    c.fillStyle='#f4f6f6';c.textBaseline='alphabetic';c.textAlign='left';c.font=`700 ${Y(1.0)}px Barlow,Arial`;c.fillText('3Play',x,Y(3.65));c.textAlign='right';c.font=`600 ${Y(.17)}px Barlow,Arial`;c.fillText(o.sub,x+c.measureText(o.sub).width+A*.086,Y(4.05));L.logo(c,A*.827,Y(5.47),Y(.34),'#f4f6f6')}
   else if(o.front=='bar'){const y=Y(4.12),h=Y(.62),q=c.createLinearGradient(0,y-Y(.5),0,y+h+Y(.5));q.addColorStop(0,'rgba(40,120,220,0)');q.addColorStop(.35,'rgba(40,120,220,.5)');q.addColorStop(.65,'rgba(40,120,220,.5)');q.addColorStop(1,'rgba(40,120,220,0)');c.fillStyle=q;c.fillRect(0,y-Y(.5),A,h+Y(1));c.fillStyle='#4a9cf0';c.fillRect(0,y,A,h);
    c.fillStyle='#c9cfd2';c.textBaseline='alphabetic';c.textAlign='left';c.font=`500 ${Y(1.0)}px Barlow,Arial`;c.fillText(o.name,X(.75),Y(3.78));if(o.sub){const w=c.measureText(o.name).width;c.textAlign='right';c.font=`600 ${Y(.2)}px Barlow,Arial`;c.fillText(o.sub,X(.75)+w,Y(4.02))}L.logo(c,X(13.4),Y(5.35),Y(.36),'#c9cfd2')}
   else{const x0=1.0,x1=6.9,y0=.95,y1=5.55,cx=.6,cy=5.0;c.save();c.beginPath();c.rect(X(x0),Y(y0),X(x1-x0),Y(y1-y0));c.clip();c.fillStyle=L.mesh(c,A,B,Y(.105));for(let i=0;i<9;i++){const r=.95+i*.67;if(r>6.5)break;const w=i>5?.3-.03*(i-5):.36;c.beginPath();c.arc(X(cx),Y(cy),Y(r+w/2+.04),-Math.PI/2,Math.PI/2);c.arc(X(cx),Y(cy),Y(r-w/2-.04),Math.PI/2,-Math.PI/2,true);c.closePath();c.fill()}c.restore();
    c.fillStyle='#f4f6f6';c.textAlign='left';c.textBaseline='alphabetic';c.font=`${o.ital?'italic ':''}600 ${Y(1.05)}px Barlow,Arial`;c.fillText(o.name,X(6.75),Y(3.55));L.logo(c,X(.75),Y(6.0),Y(.4));c.textAlign='center';c.font=`700 ${Y(.17)}px Barlow,Arial`;['PSU1','PSU2','HDD','PWR'].forEach((t,i)=>{c.fillStyle='#1b2a26';c.beginPath();c.arc(X(6.75+i*.52),Y(5.75),Y(.09),0,7);c.fill();c.fillStyle='#f4f6f6';c.fillText(t,X(6.75+i*.52),Y(6.1))});c.textAlign='right';c.font=`600 ${Y(.24)}px Barlow,Arial`;c.fillText(o.sub,X(15.7),Y(6.1))}}),0,HD/2,.165);
  dr.add(g);k.part('u-door',g,{at:[-1,HD*.62,.2],n:[0,0,1],zoom:15,open:0});
  if(o.front=='bar'&&o.name=='3Play'){const q=new T.Group,m=k.mat('#3f9bf5',{emissive:'#1a6fd8',emissiveIntensity:.3}),x=.495*WD-WD/2,w=WD*.874-.51;k.put(q,k.box(w,.51,.02,m),x,0,0);for(const e of [-1,1]){const y=k.cyl(.255,.02,m);k.put(q,y,x+e*w/2,0,0)}k.put(dr,q,0,HD-4.615,.17);k.part('u-bar',q,{at:[2,0,.02],n:[0,0,1],zoom:12,open:0})}
  else if(o.front=='bar'){const p=k.box(WD-.1,.6,.02,k.mat('#2f86e4',{emissive:'#1a5fc0',emissiveIntensity:.25}));const q=new T.Group;q.add(p);k.put(dr,q,0,HD-4.46,.17);k.part('u-bar',q,{at:[2,0,.02],n:[0,0,1],zoom:12,open:0})}
  else{const q=L.lock();k.put(dr,q,-.95,HD-1.25,.165);k.part('u-lock',q,{at:[0,0,.2],n:[0,0,1],zoom:7,open:0});const h=new T.Group;h.add(k.box(1.8,.5,.004,P('#07080a')));h.visible=true;k.put(dr,h,-.7,HD-5.95,.1);k.part('u-leds',h,{at:[0,.1,.09],n:[0,0,1],zoom:7,open:0});const m=new T.Group;m.add(k.box(5.8,4.5,.004,P('#07080a')));k.put(dr,m,-4.2,HD-3.25,.1);k.part('u-mesh',m,{at:[0,.3,.09],n:[0,0,1],zoom:11,open:0})}}
 const b=k.put(R,new T.Group,0,0,zb);b.rotation.y=Math.PI;
 return {L,R,b,zf,door:{set(v){dr.rotation.x=v*1.62;dr.position.z=.36+v*.05}}}}

/* one supply unit of the 4RU box; x, y0, y1 in inches */
function obPSU(k,L,g,x,yt,w,h,latch){const {T,P,MET,STL,K}=L;k.put(g,k.box(w,h,.04,STL),x,yt-h/2,.01);k.put(g,k.frame(w,h,.07,.04,.02,MET),x,yt-h/2,.01);
 k.put(g,L.rocker(),x-.05,yt-.46,.05);
 for(const y of [1.57,3.1]){const f=new T.Group;f.add(k.cyl(.72,.02,P('#050505')));f.add(k.cyl(.44,.03,P('#a8acae')));for(let i=0;i<3;i++)k.put(f,k.ring(.72-i*.15,.69-i*.15,.03,MET),0,0,.04);for(const a of [.7,2.3,3.9,5.5]){const q=k.box(1.35,.035,.03,MET);q.rotation.z=a;k.put(f,q,0,0,.05)}k.put(g,f,x+.02,yt-y,.05)}
 for(const y of [.88,2.32,3.86])for(const s of [-1,1])k.put(g,k.screw(.08),x+s*(w/2-.13),yt-y,.05);
 const hy=yt-2.33,hl=2.9;const r=.085,m=k.cyl(r,hl,MET);m.rotation.x=Math.PI/2;k.put(g,m,x+w/2-.36,hy+hl/2,.75);for(const s of [-1,1]){k.put(g,k.cyl(r,.75,MET),x+w/2-.36,hy+s*(hl/2-r),.03)}
 k.put(g,k.cyl(.07,.02,'#111111'),x+.05,yt-4.22,.05);k.put(g,k.rbox(.32,.42,.2,.05,k.mat(latch),.03),x-w/2+.2,yt-4.45,.05)}

/* one supply unit of the TriCaster 850: handle on the left, switch at the bottom (photo on page 24 of its manual) */
function obPSUo(k,L,g,x,yt,w,h){const {T,P,MET,STL}=L;yt=2.62;k.put(g,k.box(w,4.64,.04,STL),x,yt-2.32,.01);k.put(g,k.frame(w,4.64,.07,.04,.02,MET),x,yt-2.32,.01);
 for(const y of [1.17,2.79]){const f=new T.Group;f.add(k.cyl(.72,.02,P('#050505')));f.add(k.cyl(.36,.03,P('#c3c8c6')));k.put(f,k.box(.5,.16,.01,k.mat('#23a06a')),0,0,.03);for(let i=0;i<3;i++)k.put(f,k.ring(.72-i*.15,.69-i*.15,.03,MET),0,0,.04);for(const a of [.7,2.3,3.9,5.5]){const q=k.box(1.35,.035,.03,MET);q.rotation.z=a;k.put(f,q,0,0,.05)}k.put(g,f,x+.07,yt-y,.05)}
 for(const y of [.45,1.75,2.1,3.4])k.put(g,k.screw(.09),x+w/2-.14,yt-y,.05);
 const hl=3.6,hy=yt-1.95,m=k.cyl(.085,hl,MET);m.rotation.x=Math.PI/2;k.put(g,m,x-w/2+.2,hy+hl/2,.75);for(const s of [-1,1]){k.put(g,k.cyl(.085,.75,MET),x-w/2+.2,hy+s*(hl/2-.085),.03)}
 const r=L.rocker();r.rotation.z=Math.PI;k.put(g,r,x-.3,yt-4.24,.05);k.put(g,k.rbox(.34,.55,.2,.05,k.mat('#111315'),.03),x+.52,yt-4.15,.05)}
