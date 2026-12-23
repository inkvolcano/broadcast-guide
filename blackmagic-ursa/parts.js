/* Lens mounts, V-mount battery plate and URSA Viewfinder of the original URSA. 1 unit = 27 mm. */
{
const DK='#08090a',KEY='#202326',MET='#8f9698',WH='#e9eceb',bl='#141618',rad=d=>d*Math.PI/180,pol=(r,d)=>[Math.cos(rad(d))*r,Math.sin(rad(d))*r];
const arc=(k,ro,ri,a0,a1,h,m)=>{const T=k.T,s=new T.Shape;s.absarc(0,0,ro,rad(a0),rad(a1));s.absarc(0,0,ri,rad(a1),rad(a0),true);s.closePath();return k.mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:24}),m)};
const lobed=(k,r1,r0,ri,lobes,h,m)=>{const T=k.T,s=new T.Shape;for(let i=0;i<180;i++){const d=i*2,q=lobes.some(([a,b])=>(d-a+720)%360<=(b-a+360)%360)?r1:r0,[x,y]=pol(q,d);s[i?'lineTo':'moveTo'](x,y)}s.closePath();const p=new T.Path;p.absarc(0,0,ri,0,Math.PI*2);s.holes.push(p);return k.mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:48}),m)};

URSA.mount=(k,g,type,{steel,grey,brass,rough,pan})=>{const T=k.T,P=(o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const lever=(d,r,z,l=.42)=>{const q=k.group(g,0,0,z);q.rotation.z=rad(d);k.put(q,k.rbox(.2,.32,.16,.04,bl),r+.04,0,-.02);k.put(q,k.rbox(l,.15,.14,.04,bl),r+.12+l/2,0,.02);k.put(q,k.rbox(.14,.17,.3,.04,bl),r+.1+l,0,.02)};
 const pins=(r,d,n,z)=>{const q=k.group(g,0,0,z);q.rotation.z=rad(d-90);k.put(q,k.rbox(n*.11+.06,.15,.012,.07,DK),0,r,0);for(let i=0;i<n;i++)k.put(q,k.cyl(.034,.03,brass),(i-(n-1)/2)*.11,r,.006)};
 const barrel=(r,z,d)=>{P(k.ring(r+.05,r,d,'#0a0b0c'),0,0,z-d);for(let i=1;i<7;i++)P(k.ring(r+.02,r-.02,.02,'#17191b'),0,0,z-d+i*d/7.5)};
 if(type=='ef'){P(k.tube(1.56,1.5,1.0,.1,bl),0,0,.08);P(k.ring(1.44,1.38,.05,'#0a0b0c'),0,0,.16);P(k.ring(1.34,.86,.07,grey),0,0,.17);P(k.ring(1.345,1.315,.012,'#e3e6e6'),0,0,.235);
  for(const [a,b] of [[20,92],[140,212],[262,332]])P(arc(k,.93,.81,a,b,.05,grey),0,0,.175);for(const [a,b] of [[92,140],[212,262],[332,380]])P(arc(k,.98,.86,a,b,.01,'#2a2d2f'),0,0,.236);
  barrel(.74,.16,.62);P(arc(k,.95,.74,232,308,.06,'#191b1c'),0,0,.14);for(let i=0;i<9;i++){const [x,y]=pol(.85,243+i*6.3+(i>2?3:0));P(k.cyl(.022,.03,brass,{seg:10}),x,y,.195)}for(const d of [226,314]){const [x,y]=pol(.83,d);P(k.cyl(.05,.02,'#33373a'),x,y,.2)}
  P(k.cyl(.05,.012,'#c4121c'),0,1.12,.238);P(k.cyl(.045,.012,'#33373a'),1.12,0,.238);P(k.cyl(.028,.05,steel),1.12,0,.238);
  for(const d of [90,180]){const q=k.group(g,0,0,.12);q.rotation.z=rad(d);k.put(q,k.rbox(.3,.2,.15,.04,bl),1.5,0,0);k.put(q,k.rbox(.16,.17,.28,.03,bl),1.88,0,.02);k.put(q,k.rbox(.34,.12,.12,.03,bl),1.68,0,.02)}
  k.put(g,k.rbox(.27,.66,.15,.07,'#1c1e20'),1.52,0,.1)}
 else if(type=='pl'){P(k.tube(1.27,1.27,1.02,.4,steel),0,0,.05);P(lobed(k,1.5,1.42,1.2,[[60,118],[150,200],[240,300],[330,20]],.17,steel),0,0,.29);P(lobed(k,1.44,1.35,1.02,[[70,110],[160,190],[215,240],[250,290],[330,10],[30,50]],.14,steel),0,0,.45);P(k.ring(1.36,1.33,.01,'#e3e6e6'),0,0,.588);P(k.ring(1.06,1.02,.01,'#e3e6e6'),0,0,.588);barrel(.98,.58,.95);
  pins(1.17,90,4,.59);P(k.cyl(.045,.06,steel),.87,.8,.58);P(k.cyl(.035,.012,DK),-.92,-.76,.59);for(const [x,y] of [[-.75,.9],[1.1,-.45],[-1.1,-.4],[0,-1.18]])P(k.cyl(.055,.008,'#6d7376'),x,y,.588);lever(131,1.36,.3,.3);lever(187,1.36,.3,.34)}
  return g};

/* V-mount plate. Local z points backwards, 0 is the camera's plate. Shape from the drawing on page 48. */
URSA.battery=(k,{hex,rough,pan,brass,steel,torx})=>{const T=k.T,g=new T.Group,P=(q,x,y,z=0)=>k.put(g,q,x,y,z);
 g.add(k.rbox(3.1,5.3,.36,.12,rough,.05));P(k.rbox(2.96,.2,.05,.04,pan),0,2.52,.35);for(let i=0;i<20;i++)P(k.box(.05,.16,.05,'#26292b'),-1.35+i*.142,2.56,.36);
 for(const x of [-1.32,1.32])for(const y of [1.95,-.35,-2.2])P(torx(.1),x,y,.35);for(const x of [-.98,.98])for(const y of [2.1,.95,-.75])P(k.rbox(.16,.42,.012,.08,'#000000'),x,y,.352).rotation.z=x*.5;
 P(k.plate([[-.78,-.75],[.78,-.75],[.78,1.55],[-.78,1.55]],.1,'#1d2022',.03),0,.1,.35);
 /* the V-shaped receiver: two side cheeks with undercut */
 for(const v of [1,-1]){const c=[[.3*v,-.65],[.72*v,-.65],[.72*v,1.4],[.62*v,1.4]];P(k.plate(v>0?c:c.reverse(),.22,rough,.04),0,.1,.44)}P(k.plate([[-.28,-.62],[.28,-.62],[.58,1.35],[-.58,1.35]],.02,DK,.005),0,.1,.445);for(const x of [-.5,.5])P(torx(.07),x,1.65,.45);
 P(k.rbox(1.9,.62,.3,.05,rough),0,-2.12,.34);P(k.rbox(1.6,.36,.06,.03,'#07080a'),0,-2.08,.62);for(let i=0;i<5;i++)P(k.box(.06,.26,.16,brass),-.6+i*.3,-2.08,.62);P(k.box(1.94,.06,.36,'#26292b'),0,-2.42,.34);
 P(k.rbox(.2,.6,.24,.05,'#1b1d1f'),1.6,-1.0,.06);P(k.rbox(.22,.32,.22,.05,'#2b2e31'),-1.6,.9,.06);return g};

/* URSA Viewfinder on the front of the top deck. Measured from the maker's top and side size drawing: 200.9 x 159.5 x 67.8 mm. */
URSA.vf=(k,{hex,btn,rough,pan,grey,steel,poly,torx,hole,brass})=>{const T=k.T,s=54.3,Z0=-1.62,X0=-7.05,CY=3.5,g=k.group(null,0,0,0),M=(x,y)=>[X0+(220-y)/s,-(Z0+(x-205)/s)],t=k.face(g,'top',0,CY,0);
 const slab=(p,a,b,m,bv=.08)=>poly(t,p,b-a,m,a,bv,M);
 const arm=new T.Group;t.add(arm);const A=(p,a,b,m,bv=.08)=>poly(arm,p,b-a,m,a,bv,M);
 /* arm: lower shell, seam, upper shell and the sunken top field */
 const O=[[212,122],[232,100],[258,95],[352,95],[362,118],[464,118],[464,220],[352,220],[322,192],[232,192],[206,168],[206,135]];
 A(O,-.36,.08,rough);A(O.map(([x,y])=>[335+(x-335)*.985,157+(y-157)*.97]),.07,.12,'#0b0c0d',.01);A(O,.11,.52,rough,.1);A([[270,130],[345,130],[365,122],[458,122],[458,212],[356,212],[328,186],[250,186],[240,172],[250,140]].map(([x,y])=>[350+(x-350)*.94,166+(y-166)*.88]),.51,.545,pan,.01);
 /* rail that slides over the ridges, with the thumbscrew in its slot */
 A([[222,95],[222,32],[357,32],[357,95]],-.3,-.18,rough,.03);for(const [a,b] of [[222,250],[329,357]])A([[a,100],[a,32],[b,40],[b,100]],-.2,.12,rough,.05);
 {const q=k.put(arm,k.frame(.95,.46,.05,.08,.2,'#26292b'),...M(289,62),-.18);for(let i=0;i<9;i++)k.put(arm,k.box(.012,i%4?.07:.12,.006,'#e9eceb'),M(0,46+i*4)[0],M(313,0)[1],-.172);const n=k.knob(.3,.2,{n:12,m:'#17191a',mark:0});k.put(arm,n,...M(289,66),-.08);k.part('vfscrew',n,{turn:1,zoom:10,xray:1})}
 {const p=k.put(arm,k.rbox(.72,.62,.06,.1,steel),...M(289,106),.52);k.put(arm,hole(.17),...M(289,106),.58)}
 k.part('vfarm',arm,{zoom:14});
 /* eyepiece body */
 const e=new T.Group;t.add(e);const E=(p,a,b,m,bv=.1)=>poly(e,p,b-a,m,a,bv,M);
 const B=[[468,100],[480,68],[592,64],[606,75],[609,180],[588,217],[468,220]];E(B,-.88,.86,rough,.16);E([[498,84],[512,74],[590,74],[594,82],[590,158],[578,168],[498,168]].map(([x,y])=>[x,y]),.84,.9,pan,.02);
 k.part('vf',e,{zoom:13});
 [['vfzoom','ZOOM\nF1','≡',137.5],['vfdisp','DISP\nF2','▲',117.5],['vfpeak','PEAK\nF3','▼',98]].forEach(([i,l,ic,y])=>{const q=new T.Group,w=k.group(q,0,0,0);w.rotation.z=-Math.PI/2;w.add(k.rbox(.84,.32,.02,.05,DK));k.put(w,k.rbox(.44,.28,.08,.04,'#202326'),.17,0,.01);k.put(w,k.text(l,{h:.06}),.17,0,.095);k.put(w,k.text(ic,{h:.1}),-.24,0,.03);k.part(i,k.put(e,q,...M(537,y),.9),{press:1,zoom:8,el:-.2})});
 {/* tally light on the front corner */const l=poly(e,[[590,160],[611,165],[611,188],[598,208],[582,206]],.5,k.mat('#e0101c',{emissive:'#a00010'}),-.25,.08,M);k.part('vftally',l,{zoom:9,n:[-.5,-.8,0]})}
 for(const y of [96,172])for(const v of [.5,-.5]){const f=k.face(g,'left',M(0,y)[0],CY+v,Z0+(609-205)/s-.02);f.add(torx(.075))}
 /* focus ring, eye cup and window, facing back */
 {const r=k.face(g,'rear',M(0,66)[0],CY,Z0+(546-205)/s),d=new T.Group;d.add(k.cyl(1.17,.12,rough));k.put(d,k.cyl(1.13,.24,'#141618'),0,0,.1);for(let i=0;i<80;i++){const a=i/80*Math.PI*2,q=k.box(.03,.04,.16,'#2b2e31');q.rotation.z=a;k.put(d,q,Math.cos(a)*1.13,Math.sin(a)*1.13,.24)}for(let i=0;i<25;i++){const a=(150-i*5)*Math.PI/180,q=k.box(.012,.03,i%5?.05:.09,'#e9eceb');q.rotation.z=a;k.put(d,q,Math.cos(a)*1.14,Math.sin(a)*1.14,.13)}k.part('vfdiop',k.put(r,d,0,0,0),{turn:1,zoom:10});
  const c=new T.Group;c.add(k.tube(.95,1.0,.68,.25,'#0f1011'));k.put(c,k.tube(1.0,1.32,.86,.62,k.mat('#17191a',{roughness:.95})),0,0,.22);k.put(c,k.cyl(.66,.02,k.mat('#12202a',{roughness:.06,metalness:.7})),0,0,.1);k.part('vfcup',k.put(r,c,0,0,.34),{zoom:10});
  }
 {/* underside: panel with the infrared sensor, after the drawing on page 47 */
  const bx=(cx,cy,w,h,z,d,m,r)=>{const o=k.rbox(h/s,w/s,d,r,m);o.rotation.x=Math.PI;return k.put(e,o,...M(cx,cy),z)};bx(540,143,83,109,-.875,.03,pan,.14);const q=new T.Group;e.add(q);const u=bx(540,141,20,39,-.9,.02,'#0b0c0d',.04),v=bx(540,155,17,9,-.915,.02,'#3a1016',.05);q.add(u,v);k.part('vfsens',q,{zoom:9,n:[0,0,-1],at:[...M(540,141),-.93]})}
 {const f=k.face(g,'front',M(0,220)[0]-.0,CY-.45,Z0+(500-205)/s);const u=k.port(.24,.13);k.part('vfusb',k.put(f,u,0,0,.0),{zoom:8})}
 /* the two attached cables to 3G-SDI and +12V on the assist side near the lens */
 {const y1=(435-(428-210)*1.097)/133.9,y2=(435-(524-210)*1.097)/133.9,x1=-((1235-106)*1.097-782)/133.9,x2=-((1260-106)*1.097-782)/133.9,c=new T.Group;
  c.add(k.cable([[M(0,140)[0],CY,-1.55],[-5.7,CY,-2.6],[-4.9,3.0,-3.9],[x1-.1,1.95,-4.0],[x1,y1,-3.75]],.085));c.add(k.cable([[M(0,152)[0],CY-.1,-1.55],[-6.0,CY-.3,-2.8],[-5.5,2.2,-4.1],[x2-.35,.9,-4.3],[x2,y2,-3.95]],.085));
  const a=k.face(c,'right',x1,y1,-2.95);a.add(k.cyl(.27,.5,k.mat('#c9cfd0',{metalness:.7,roughness:.35})));k.put(a,k.cyl(.15,.35,'#141617'),0,0,.5);const b=k.face(c,'right',x2,y2,-2.72);b.add(k.cyl(.33,.8,'#1b1d1f'));k.put(b,k.cyl(.2,.35,'#0f1011',{top:.12}),0,0,.8);g.add(c);k.part('vfcable',c,{zoom:14,n:[0,0,-1],az:.5,at:[x1-.1,1.95,-4.0]})}
 k.extra('vf',g)};
}
