/* URSA Cine parts you can put on: four lens mounts, B-mount battery plate, top handle, EVF and Baseplate 19.
   Mounts from the front drawing and the maker's photos; handle, EVF and baseplate from the side and front size sheet. 1 unit = 27 mm. */
{
const DK='#08090a',KEY='#202326',MET='#8f9698',WH='#e9eceb',bl='#141618',rad=d=>d*Math.PI/180,pol=(r,d)=>[Math.cos(rad(d))*r,Math.sin(rad(d))*r];
const arc=(k,ro,ri,a0,a1,h,m)=>{const T=k.T,s=new T.Shape;s.absarc(0,0,ro,rad(a0),rad(a1));s.absarc(0,0,ri,rad(a1),rad(a0),true);s.closePath();return k.mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:24}),m)};
const lobed=(k,r1,r0,ri,lobes,h,m)=>{const T=k.T,s=new T.Shape;for(let i=0;i<180;i++){const d=i*2,q=lobes.some(([a,b])=>(d-a+720)%360<=(b-a+360)%360)?r1:r0,[x,y]=pol(q,d);s[i?'lineTo':'moveTo'](x,y)}s.closePath();const p=new T.Path;p.absarc(0,0,ri,0,Math.PI*2);s.holes.push(p);return k.mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:48}),m)};

CINE.mount=(k,g,type,{steel,grey,brass,rough,pan})=>{const T=k.T,P=(o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* base plate with a pocket for each 3 mm hex screw */
 const hw=1.66,hh=1.86,p=[[-hw+.7,-hh],[hw-.7,-hh],[hw-.12,-hh+.62],[hw,-.8],[hw,.8],[hw-.12,hh-.62],[hw-.7,hh],[-hw+.7,hh],[-hw+.12,hh-.62],[-hw,.8],[-hw,-.8],[-hw+.12,-hh+.62]],s=k.shape(p),h=new T.Path,ro={ef:1.02,pl:1.02,lpl:1.17,b4:1.0}[type];h.absarc(0,0,ro,0,Math.PI*2);s.holes.push(h);P(k.ext(s,.1,rough,.025));
 for(const [x,y] of [[-1.05,1.47],[1.05,1.47],[-1.05,-1.44],[1.05,-1.44]]){const q=k.group(g,x,y,.1);q.rotation.z=Math.atan2(y,x)-Math.PI/2;q.add(k.plate([[-.27,-.3],[.27,-.3],[.27,.08],[.14,.24],[-.14,.24],[-.27,.08]],.05,pan,.02));k.put(q,k.ring(.15,.12,.02,'#3b3f42'),0,-.02,.05);k.put(q,k.cyl(.12,.07,'#24272a'),0,-.02,.0);k.put(q,k.cyl(.06,.012,'#000000',{seg:6}),0,-.02,.07)}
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
 else if(type=='lpl'){P(k.tube(1.6,1.54,1.17,.13,bl),0,0,.08);P(lobed(k,1.56,1.47,1.3,[[95,160],[200,265],[320,20]],.12,bl),0,0,.2);P(k.ring(1.45,1.17,.05,steel),0,0,.26);P(lobed(k,1.36,1.28,1.17,[[50,130],[170,250],[290,10]],.03,grey),0,0,.31);P(k.ring(1.2,1.17,.012,'#e3e6e6'),0,0,.335);barrel(1.1,.3,.7);pins(1.3,90,4,.335);P(k.cyl(.045,.05,steel),1.2,.62,.31);for(const d of [70,160,250])lever(d,1.5,.2,.34)}
 else{P(k.tube(1.58,1.5,1.0,.09,bl),0,0,.08);P(k.tube(1.46,1.18,.72,.5,rough),0,0,.15);P(k.tube(1.18,1.1,.72,.25,rough),0,0,.65);P(k.ring(1.19,1.0,.36,bl),0,0,.88);for(let i=0;i<110;i++){const a=i/110*Math.PI*2,q=k.box(.022,.03,.32,'#25282a');q.rotation.z=a;P(q,Math.cos(a)*1.195,Math.sin(a)*1.195,1.06)}
  P(k.ring(1.0,.74,.06,'#0f1011'),0,0,1.1);P(lobed(k,1.02,.9,.72,[[118,182],[238,302],[358,62]],.07,steel),0,0,1.13);P(k.cyl(.04,.012,'#c4121c'),0,1.09,1.24);P(k.rbox(.13,.2,.05,.04,'#0a0b0c'),0,.86,1.17);P(k.cyl(.035,.03,steel),0,-.88,1.19);
  barrel(.7,1.15,.8);P(k.cyl(.7,.02,k.mat('#3a2f4d',{roughness:.08,metalness:.6})),0,0,.5);const q=k.group(g,...pol(1.2,14),1.06);q.rotation.z=rad(14);{const st=k.cyl(.05,.16,grey);st.rotation.y=Math.PI/2;q.add(st);const kn=k.cyl(.1,.26,grey);kn.rotation.y=Math.PI/2;k.put(q,kn,.14,0,0);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;k.put(q,k.box(.24,.02,.02,'#3a3e41'),.27,Math.cos(a)*.1,Math.sin(a)*.1)}}}
 return g};

/* B-mount plate. Local z points backwards, 0 is the camera's mounting face. */
CINE.battery=(k,{torx,rough,pan,brass,hole})=>{const T=k.T,g=new T.Group,m=new T.Group,P=(q,x,y,z=0)=>k.put(m,q,x,y,z);g.add(m);g.userData.main=m;
 m.add(k.rbox(3.1,4.5,.62,.1,rough,.05));P(k.plate([[-1.35,-2.05],[1.3,-2.05],[1.3,2.05],[-1.35,2.05]],.06,pan,.02),0,0,.6);
 for(const v of [1,-1]){P(k.plate(v>0?[[-.98,1.05],[1.05,1.05],[1.05,1.62],[-.98,1.62]]:[[-.98,-1.62],[1.05,-1.62],[1.05,-1.05],[-.98,-1.05]],.34,rough,.05),0,0,.62);P(k.box(1.9,.06,.1,'#2a2d30'),0,v*1.05,.86);for(const x of [-1.36,1.36])P(torx(.08),x,v*2.02,.62)}
 P(k.rbox(.36,2.0,.36,.05,rough),1.02,0,.62);{const l=new T.Group;l.add(k.rbox(.24,.44,.3,.05,'#1b1d1f'));k.put(l,k.box(.14,.05,.32,'#33373a'),0,.1,.0);P(l,-1.26,1.12,.55)}
 for(const y of [-.42,-.16]){const c=k.cyl(.07,.24,brass);c.rotation.y=-Math.PI/2;P(c,.9,y,.8)}for(const y of [.12,.3,.48]){const c=k.cyl(.035,.16,brass);c.rotation.y=-Math.PI/2;P(c,.9,y,.8)}
 for(const [t,y] of [['SMB-DAT',.48],['SMB-CLK',.3],['ID',.12],['+',-.16],['−',-.42]])P(k.text(t,{h:.055,align:'left'}),.92,y,.99);
 return g};

/* side outline (x, y) pushed out to a width along z */
const slab=(k,g,pts,w,m,z=0,b=.04,holes=[])=>{const s=k.shape(pts);for(const h of holes)s.holes.push(new k.T.Path(h.map(p=>new k.T.Vector2(...p))));const o=k.ext(s,w,m,b);return k.put(g,o,0,0,z-w/2)};
const rod=(k,r,l,axis,m)=>{const T=k.T,g=new T.Group,c=k.cyl(r,l,m||k.mat('#1b1e20',{roughness:.35,metalness:.3}));g.add(c);for(const z of [-.02,l-.04])g.add(k.put(g,k.cyl(r*1.03,.06,'#0c0d0e'),0,0,z));for(let i=0;i<Math.round(l/.09);i++){const a=k.mesh(new T.TorusGeometry(r*1.001,.004,4,20),'#2c3033');a.rotation.set(.45*(i%2?1:-1),.0,0);a.castShadow=false;k.put(g,a,0,0,.1+i*(l-.2)/Math.round(l/.09))}if(axis=='x')g.rotation.y=Math.PI/2;return g};

const grip=(k,{rough,pan,torx,hole})=>{const T=k.T,g=k.group(null,0,0,0),o=[[-3.42,2.6],[1.16,2.6],[1.62,3.0],[1.62,3.45],[.93,4.92],[.52,5.1],[-2.9,5.1],[-3.4,4.65],[-3.4,3.7],[-3.15,3.42],[-3.42,3.1]];
 slab(k,g,o,1.16,rough,0,.07,[[[-2.98,3.12],[1.0,3.12],[1.14,3.4],[.62,4.42],[-2.98,4.42]]]);
 for(const v of [1,-1])slab(k,g,[[-2.8,4.5],[.45,4.5],[.45,4.86],[-2.8,4.86]],.05,pan,v*.6,.015);
 const t=k.face(g,'top',0,5.1,0);k.put(t,k.rbox(2.3,.72,.04,.06,pan),-1.2,0,-.01);for(const x of [-1.9,-.9])k.put(t,hole(.1),x,0,.03);for(const x of [-1.4,-.35])k.put(t,torx(.05),x,0,.03);
 const b=k.face(g,'top',0,3.12,0);for(const x of [-2.36,1.45-.98]){k.put(b,k.rbox(.6,.24,.02,.12,DK),x,0,-.005);k.put(b,k.cyl(.17,.05,'#2b2e31'),x,0,.0);k.put(b,k.box(.26,.04,.01,'#000000'),x,0,.05)}
 /* rod clamp at the front */
 const c=new T.Group;for(const v of [1,-1]){const q=k.rbox(.86,.86,.9,.12,rough,.05);q.rotation.y=-Math.PI/2;k.put(c,q,-2.62,3.05,v*.95);const f=k.face(c,'front',-3.53,3.05,v*.95);f.add(k.ring(.36,.285,.03,DK));f.add(k.cyl(.285,.012,'#000000'));const s=k.face(c,v>0?'left':'right',-3.05,3.1,v*1.38);const n=k.cyl(.08,.18,MET);s.add(n);k.put(s,k.rbox(.18,.46,.12,.05,k.mat(MET,{metalness:.7,roughness:.4})),0,.12,.16)}
 slab(k,c,[[-3.5,2.72],[-2.65,2.72],[-2.65,3.5],[-3.5,3.5]],1.2,rough,0,.04);{const f=k.face(c,'front',-3.52,3.8,0);f.add(k.rbox(.16,.7,.1,.05,k.mat(MET,{metalness:.7,roughness:.4})));k.put(f,k.cyl(.12,.14,MET),0,-.3,0)}g.add(c);g.userData.clamp=c;return g};
CINE.handle=(k,o,plain)=>{const g=grip(k,o.parts);if(plain)g.remove(g.userData.clamp);k.part('handle',g,{zoom:13});k.extra('handle',g)};

CINE.evf=(k,o)=>{const T=k.T,{rough,pan,torx,grey,btn}=o.parts,out=k.group(null,0,0,0),h=grip(k,o.parts);out.add(h);k.part('handle',h,{zoom:13});
 const arm=new T.Group,A=(q,x,y,z)=>k.put(arm,q,x,y,z);
 for(const v of [1,-1])A(rod(k,.278,4.1,'x'),-6.9,3.05,v*.95);
 /* rail clamp joins the two 15 mm rods to the 19 mm rod across */
 for(const v of [1,-1]){const q=k.rbox(.8,.86,.75,.12,rough,.05);q.rotation.y=Math.PI/2;A(q,-4.95,3.08,v*.95)}slab(k,arm,[[-4.95,2.75],[-4.2,2.75],[-4.1,3.6],[-4.1,4.5],[-5.0,4.5],[-5.0,3.6]],1.25,rough,0,.05);for(const v of [1,-1])slab(k,arm,[[-4.95,3.3],[-4.2,3.3],[-4.15,3.75],[-4.95,3.75]],.5,rough,v*.8,.04);
 {const f=k.face(arm,'front',-5.0,3.8,0);f.add(k.cyl(.16,.16,MET));const l=k.rbox(.18,.66,.12,.06,k.mat(MET,{metalness:.7,roughness:.4}));l.rotation.z=.6;k.put(f,l,-.16,.2,.14)}
 A(rod(k,.352,5.8,'z'),-4.52,4.15,-3.5);
 /* arm back to the turning bracket */
 {const q=slab(k,arm,[[-4.95,3.98],[-4.6,3.72],[-2.35,4.15],[-2.05,4.5],[-2.2,4.95],[-2.6,5.0],[-4.75,4.55],[-4.95,4.35]],.38,pan,2.3,.06);const s=k.face(arm,'left',-2.45,4.58,2.45);s.add(k.cyl(.44,.42,rough));k.put(s,k.ring(.4,.3,.03,'#2b2e31'),0,0,.42);k.put(s,k.cyl(.3,.55,grey),0,0,.1);const n=k.face(arm,'top',-2.45,5.0,2.3);n.add(k.knob(.24,.36,{n:24,m:'#8f9698',mark:0}))}
 k.part('evfarm',arm,{zoom:15});out.add(arm);
 /* eyepiece: local x runs from the front cap to the eye cup */
 const e=k.group(out,-2.35,4.75,4.1);e.rotation.z=rad(27);const oct=(w,q,c)=>[[q,w-c],[q-c,w],[c-q,w],[-q,w-c],[-q,c-w],[c-q,-w],[q-c,-w],[q,c-w]],ring=(x,w,q,c,dy=0)=>({x,pts:oct(w,q,c).map(([y,z])=>[y+dy,z])}),shell=new T.Group;
 shell.add(k.loft([ring(-1.5,.55,.45,.2,-.08),ring(-1.2,.78,.72,.25),ring(-.85,.95,.86,.3),ring(.95,.95,.86,.3),ring(1.1,.85,.8,.3)],rough));
 k.part('evf',k.put(e,shell,0,0,0),{zoom:11,az:-.4});
 const tp=k.face(e,'top',0,.865,0);k.put(tp,k.rbox(1.5,1.08,.03,.1,pan),.12,0,-.005);
 /* six keys, read from behind the eyepiece */
 [['evfrec','REC',.58,.27,1],['evfexp','EXP',.12,.27],['evfzoom','ZOOM',-.34,.27],['evfvf3','VF3',.58,-.27],['evfvf2','VF2',.12,-.27],['evfvf1','VF1',-.34,-.27]].forEach(([i,t,x,y,r])=>{const b=btn(.36,.36,'',{});if(r){b.children[0].material=k.mat('#d01019',{emissive:'#5a0006'})}const l=k.text(t,{h:.075});l.rotation.z=-Math.PI/2;k.put(b,l,0,0,.1);k.part(i,k.put(tp,b,x,y,.02),{press:1,zoom:8})});
 {const f=k.face(e,'front',-1.2,.5,0);f.rotation.set(0,-Math.PI/2,0);const s=k.rbox(1.15,.1,.05,.03,k.mat('#e0101c',{emissive:'#c00010'}));s.rotation.x=-.75;k.part('evf',k.put(f,s,0,.21,.1),{zoom:8})}
 {const f=k.face(e,'front',-1.5,-.08,0);const u=k.usbc();k.part('evfusb',k.put(f,u,0,-.18,.01),{zoom:8});k.put(f,k.rbox(.24,.17,.01,.03,'#9aa0a2'),0,.18,.0);k.put(f,k.ring(.055,.04,.012,'#111'),0,.18,.005)}
 for(const v of [1,-1])for(const x of [-.6,.75]){const s=k.face(e,v>0?'left':'right',x*v,0,.95*1);s.position.set(x,-.45,v*.95);s.add(torx(.07));}
 {const r=k.face(e,'rear',1.1,0,0),d=new T.Group;d.add(k.cyl(.95,.55,'#141618'));for(let i=0;i<90;i++){const a=i/90*Math.PI*2,q=k.box(.03,.03,.3,'#2b2e31');q.rotation.z=a;k.put(d,q,Math.cos(a)*.95,Math.sin(a)*.95,.36)}for(let i=0;i<21;i++){const a=rad(150-i*6),q=k.box(.012,.03,i%5?.05:.1,WH);q.rotation.z=a;k.put(d,q,Math.cos(a)*.95,Math.sin(a)*.95,.08)}k.part('evfdiop',k.put(r,d,0,0,0),{zoom:9});
  const c=new T.Group;c.add(k.tube(.82,.9,.62,.3,'#0f1011'));k.put(c,k.tube(.9,1.38,.8,.62,k.mat('#17191a',{roughness:.95})),0,0,.3);k.put(c,k.cyl(.6,.02,k.mat('#12202a',{roughness:.06,metalness:.7})),0,0,.12);k.part('evfcup',k.put(r,c,0,0,.55),{zoom:9})}
 {const f=k.face(e,'rear',.98,-.62,0);k.part('evfsens',k.put(f,k.rbox(.2,.08,.02,.03,'#3a1016'),0,-.02,.13),{zoom:7})}
 {const c=k.cable([[-3.95,1.05,-2.95],[-4.7,1.1,-3.3],[-5.0,2.4,-3.1],[-4.9,3.3,-2.2],[-4.5,3.6,.2],[-4.2,3.5,2.0],[-4.1,3.6,3.6],[-3.75,3.92,4.1]],.09);k.part('evfcable',out.add(c)&&c,{zoom:16})}
 k.extra('evf',out)};

CINE.base=(k,o)=>{const T=k.T,{rough,pan,torx,grey}=o.parts,g=k.group(null,0,0,0),X=x=>(x-37)/59-4.306,Y=y=>2.86-(y-567)/59.7,P=a=>a.map(([x,y])=>[X(x),Y(y)]),pad=new T.Group;
 slab(k,pad,P([[236,936],[262,928],[545,918],[560,930],[588,1048],[576,1053],[560,1032],[500,1026],[470,1000],[430,987],[385,985],[340,994],[300,1018],[280,1030],[232,1030]]),2.7,rough,0,.12);
 slab(k,pad,P([[262,922],[545,912],[552,925],[250,936]]),2.3,pan,0,.03);for(const v of [1,-1])slab(k,pad,P([[300,945],[520,935],[540,1010],[500,1005],[450,975],[385,970],[330,980],[290,1008]]),.05,pan,v*1.36,.02);
 k.part('basepad',g.add(pad)&&pad,{zoom:14});
 const fr=new T.Group;for(const v of [1,-1]){slab(k,fr,P([[62,911],[232,911],[232,934],[225,946],[218,1048],[52,1052],[46,1036],[62,985],[82,975],[82,948],[60,940]]),.5,rough,v*1.0,.05);slab(k,fr,P([[60,985],[215,980],[218,1048],[52,1052],[46,1036]]),.6,rough,v*1.62,.05)}slab(k,fr,P([[60,1000],[215,1000],[218,1048],[60,1050]]),2.8,rough,0,.05);slab(k,fr,P([[62,911],[232,911],[232,930],[62,930]]),2.6,rough,0,.03);
 for(const [r,z,y] of [[.31,1.0,948],[.4,1.45,1014]])for(const v of [1,-1]){const f=k.face(fr,'front',X(y<960?62:50),Y(y),v*z);k.put(f,k.ring(r*1.35,r,.5,rough),0,0,-.4);f.add(k.put(f,k.ring(r*1.02,r*.97,.02,'#3b3f42'),0,0,.1));k.put(f,k.cyl(r,.01,'#000000'),0,0,-.05)}
 for(const v of [1,-1]){const s=k.face(fr,v>0?'left':'right',X(112),Y(1014),v*1.92),w=new T.Group;w.add(k.cyl(.6,.62,'#141618'));for(let i=0;i<48;i++){const a=i/48*Math.PI*2,q=k.box(.36,.02,.03,'#2b2e31');q.rotation.z=a;k.put(w,q,Math.cos(a)*.38,Math.sin(a)*.38,.62)}k.put(w,k.cyl(.17,.68,'#1b1d1f'),0,0,0);k.put(w,k.cyl(.08,.69,'#000000'),0,0,0);s.add(w);k.part('baseros',w,{zoom:9})}
 {const s=k.face(fr,'left',X(183),Y(1044),1.95);s.add(k.cyl(.14,.3,grey));const l=k.rbox(.62,.2,.14,.08,grey);k.put(s,l,.22,-.02,.28)}
 k.part('baserods',g.add(fr)&&fr,{zoom:12});
 {const s=k.face(g,'left',X(150),Y(950),1.28),l=new T.Group;l.add(k.cyl(.18,.32,'#1b1d1f'));const b=k.plate([[-.75,.12],[.1,.12],[.2,-.1],[-.75,-.12]],.14,grey,.03);k.put(l,b,0,0,.2);const c=k.rbox(.5,.2,.3,.04,grey);k.put(l,c,.95,-.32,.12);k.put(l,k.rbox(1.1,.12,.12,.03,'#1b1d1f'),.42,-.18,.12);s.add(l);k.part('baselever',l,{zoom:8});for(const [t,x] of [['◀ LOCK',137],['SLIDE',173],['RELEASE ▶',212]])k.put(s,k.text(t,{h:.07}),X(x)-X(150),Y(919)-Y(950),.0)}
 k.extra('base',g)};
}
