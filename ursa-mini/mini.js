/* Parts only the URSA Mini and URSA Mini Pro cameras have: exchangeable lens mounts, and the operator side of the
   first URSA Mini. Mounts are measured from the maker's square-on photos, 1 unit = 27 mm. */
{
const {PAN,DK,KEY,MET,S}=URSA;
/* flat part of a ring between two angles in degrees */
const arc=(k,ro,ri,a0,a1,h,m)=>{const T=k.T,s=new T.Shape,r=Math.PI/180;s.absarc(0,0,ro,a0*r,a1*r);s.absarc(0,0,ri,a1*r,a0*r,true);s.closePath();return k.mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:24}),m)};
/* ring whose outer edge steps between two radii: lobes=[[from,to],...] in degrees */
const lobed=(k,r1,r0,ri,lobes,h,m)=>{const T=k.T,s=new T.Shape,n=180;for(let i=0;i<n;i++){const d=i*2,q=lobes.some(([a,b])=>(d-a+720)%360<=(b-a+360)%360)?r1:r0,a=d*Math.PI/180;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const p=new T.Path;p.absarc(0,0,ri,0,Math.PI*2);s.holes.push(p);return k.mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:48}),m)};
const at=(r,d)=>[Math.cos(d*Math.PI/180)*r,Math.sin(d*Math.PI/180)*r];

URSA.mount=(k,g,type,{torx,steel,brass,rough})=>{const bl='#121314',P=(o,x=0,y=0,z=0)=>k.put(g,o,x,y,z),screw=(x,y,z,r=.075)=>{P(k.ring(r*1.2,r*.95,.012,'#7c8285'),x,y,z);P(k.cyl(r*.95,.008,MET),x,y,z);P(k.cyl(r*.5,.014,'#26292b',{seg:6}),x,y,z)};
 if(type=='ef'){
  P(k.tube(1.36,1.31,1.0,.1,bl));P(k.ring(1.29,1.24,.05,bl),0,0,.1);P(k.ring(1.23,.84,.075,steel),0,0,.1);P(k.ring(1.235,1.2,.012,'#e3e6e6'),0,0,.17);
  /* bayonet: raised claws and the gaps between them */
  for(const [a,b] of [[20,92],[140,212],[262,332]]){P(arc(k,.9,.79,a,b,.05,steel),0,0,.115)}for(const [a,b] of [[92,140],[212,262],[332,380]])P(arc(k,.95,.84,a,b,.01,'#2a2d2f'),0,0,.172);
  P(k.ring(.84,.72,.14,bl),0,0,-.05);P(k.ring(.73,.56,.12,'#17191a'),0,0,-.2);
  P(arc(k,.93,.76,238,300,.05,'#191b1c'),0,0,.09);for(let i=0;i<9;i++){const [x,y]=at(.84,243+i*6.3+(i>2?3:0));P(k.cyl(.022,.03,brass,{seg:10}),x,y,.14)}P(k.box(.018,.16,.02,'#050606'),...at(.84,261),.13);
  for(const d of [226,314]){const [x,y]=at(.8,d);P(k.cyl(.05,.02,'#33373a'),x,y,.12)}
  for(const [x,y] of [[-.9,.67],[.9,.67],[-.9,-.68],[.9,-.68]])screw(x,y,.175);P(k.cyl(.035,.04,steel),1.12,0,.17);
  P(k.cyl(.05,.014,'#c4121c'),0,1.11,.172);
  const b=k.group(g,1.42,0,-.02);b.add(k.rbox(.4,.98,.2,.09,bl));k.put(b,k.rbox(.27,.8,.12,.06,k.mat('#8b8f92',{metalness:.35,roughness:.5})),.0,0,.16)}
 else if(type=='f'){
  P(k.tube(1.42,1.42,1.0,.12,bl));P(k.ring(1.59,1.24,.22,bl),0,0,.12);for(let i=0;i<120;i++){const a=i*3,[x,y]=at(1.595,a);if(a>75&&a<105)continue;const q=k.box(.03,.035,.12,'#25282a');q.rotation.z=a*Math.PI/180;P(q,x,y,.21)}
  P(k.ring(1.24,.78,.06,steel),0,0,.29);P(k.ring(1.1,1.085,.004,'#6d7376'),0,0,.35);P(k.ring(.98,.965,.004,'#6d7376'),0,0,.35);for(const [a,b] of [[25,95],[145,215],[265,335]])P(arc(k,.86,.7,a,b,.05,steel),0,0,.27);
  P(k.ring(.8,.62,.3,bl),0,0,-.02);P(k.ring(.64,.54,.1,'#17191a'),0,0,-.05);for(const [x,y] of [[-.83,.66],[.83,.66],[-.83,-.66],[.83,-.66]])screw(x,y,.35);P(k.cyl(.04,.03,steel),.92,0,.35);
  P(k.cyl(.04,.01,'#c4121c'),-1.5,0,.34);P(k.cyl(.04,.01,'#c4121c'),1.4,0,.34);P(k.cyl(.03,.01,'#f4f7f6'),...at(1.4,30),.34);
  const lv=k.box(.09,.16,.03,brass);lv.rotation.z=.2;P(lv,-.66,-.24,.26);
  const b=k.group(g,1.72,0,-.02);b.add(k.rbox(.3,.7,.26,.08,bl));
  /* iris scale around the ring */
  for(let i=0;i<17;i++){const a=78+i*3.4,q=k.box(.012,.05,i%4?.06:.1,'#e9eceb'),[x,y]=at(1.59,a);q.rotation.z=(a-90)*Math.PI/180;P(q,x,y,.26)}}
 else if(type=='pl'){
  P(k.tube(1.24,1.24,1.02,.34,steel));for(const z of [.1,.22])P(k.ring(1.25,1.2,.012,'#5d6365'),0,0,z);
  P(lobed(k,1.49,1.42,1.2,[[60,118],[150,200],[240,300],[330,20]],.17,bl),0,0,.3);
  P(lobed(k,1.45,1.36,1.02,[[70,110],[160,190],[215,240],[250,290],[330,10],[30,50]],.17,steel),0,0,.47);P(k.ring(1.36,1.33,.01,'#e3e6e6'),0,0,.638);P(k.ring(1.06,1.02,.01,'#e3e6e6'),0,0,.638);
  P(k.ring(1.03,.96,.72,'#0b0c0d'),0,0,-.1);
  /* contacts for lenses with electronic data */
  P(k.rbox(.46,.15,.012,.07,'#0b0c0d'),0,1.13,.64);for(let i=0;i<4;i++)P(k.cyl(.035,.03,brass),-.165+i*.11,1.13,.645);
  for(const [x,y] of [[-.75,1.03],[.74,1.03],[-1.13,-.58],[1.13,-.58],[0,-1.21]])screw(x,y,.64,.06);P(k.cyl(.04,.06,steel),.87,.87,.63);P(k.cyl(.03,.012,'#6d7376'),-.88,-.86,.64);
  /* two levers on the locking ring */
  for(const d of [133,186]){const q=k.group(g,0,0,0);q.rotation.z=d*Math.PI/180;k.put(q,k.rbox(.62,.13,.15,.04,bl),1.7,0,.31);k.put(q,k.rbox(.17,.3,.2,.05,bl),1.45,0,.3);k.put(q,k.rbox(.13,.16,.34,.04,bl),1.98,0,.31)}}
 return g};

/* operator side of the first URSA Mini. Coordinates are pixels of two drawings in the manual (pages 8 and 55),
   moved onto the drawing of the URSA Mini Pro by the six side screws, which are the same on both. */
const A=(x,y)=>S(300+(573+(x-571)/.984-508)*1.955,753+(265+(y-963)/.98-325)*1.945),
 B=(x,y)=>S(300+(573+(x-574)/.96-508)*1.955,753+(265+(y-585)/.9476-325)*1.945);
URSA.miniSide=(k,out,{torx,rough,pan,lcd})=>{const T=k.T,led=k.mat('#f4f7f6',{emissive:'#ffffff'}),f=k.face(null,'left',0,0,2.15);
 f.add(k.plate([[490,1070],[497,1052],[553,990],[925,990],[930,1216],[553,1216],[497,1162],[490,1145]].map(p=>A(...p)),.12,rough,.03));
 f.add(k.put(f,k.plate([[501,1072],[545,1013],[545,1192],[501,1143]].map(p=>A(...p)),.02,DK,.006),0,0,.115));
 /* ---- behind the screen ---- */
 const pl=(p,h,m,z,b=.02)=>k.put(f,k.plate(p.map(q=>B(...q)),h,m,b),0,0,z),I=(q,p,z=0)=>k.put(f,q,...B(...p),.21+z);
 pl([[571,640],[582,629],[782,629],[793,640],[793,800],[782,811],[582,811],[571,800]],.05,'#050606',.11);pl([[573,642],[584,631],[780,631],[791,642],[791,798],[780,809],[584,809],[573,798]],.05,pan,.16);
 const it=(s,p,o)=>I(k.text(s,{h:.08,...o}),p,.006);
 /* audio knobs in their figure-eight recess */
 pl([[665,672],[671,656],[684,650],[703,650],[708,655],[720,655],[725,650],[744,650],[757,656],[764,672],[764,684],[757,699],[744,705],[725,705],[720,699],[708,699],[703,705],[684,705],[671,699],[665,684]],.012,DK,.21,.004);
 for(const [i,x] of [['ch1',689.5],['ch2',738.5]]){const b=k.knob(.24,.07,{n:8,m:'#17191a',mark:0});I(k.ring(.3,.25,.02,'#26292b'),[x,677],.01);k.put(b,k.cyl(.16,.012,'#303437'),0,0,.07);k.part(i,I(b,[x,677],.02),{turn:1})}
 it('L',[664,700]);it('R',[763,700]);I(k.plate([[-.1,-.03],[.1,-.03],[.1,.04]],.006,'#e9eceb',0),[714,701],.014);
 I(k.rbox(.21,.055,.01,.025,led),[605,701]);I(k.rbox(3.2,.05,.008,.024,'#2b2e31'),[682,717]);
 const key=(id,t,p,h=.075,w=.52)=>{I(k.rbox(w,w,.015,.11,DK),p);I(k.frame(w*.92,w*.92,.02,.02,.1,'#2b2e31'),p);const b=k.btn(w*.76,w*.76,t,{m:KEY,h,r:.06});if(id=='inrec')for(const v of [1,-1])k.put(b,k.rbox(.16,.028,.01,.012,k.mat('#e0101c',{emissive:'#700008'})),0,v*.13,.1);k.part(id,I(b,p,.015),{press:1})};
 [['iniris','IRIS',613],['infocus','FOCUS',644],['peak','PEAK',675],['inpgm','PGM',706],['menubtn','MENU',749]].forEach(([i,t,x])=>key(i,t,[x,744.5]));
 [['inrec','REC',613],['inprev','|◀',644],['inplay','▶',675],['innext','▶|',706],['power','⏻',749]].forEach(([i,t,x])=>key(i,t,[x,775],x<620?.075:x>740?.14:.1));
 /* card bay with the USB port above it */
 pl([[817,632],[823,627],[873,627],[879,632],[879,652],[873,657],[823,657],[817,652]],.05,'#17191a',.13);k.part('usbfront',I((()=>{const g=new T.Group;g.add(k.frame(.34,.2,.05,.03,.04,'#a4abad'));g.add(k.rbox(.29,.15,.012,.03,'#000000',0));k.put(g,k.box(.2,.03,.03,'#5d6365'),0,-.01,.012);return g})(),[848,641],-.03),{});it('USB',[848,652],{h:.055});
 it('①    CFAST    ②',[848,661],{h:.075});
 pl([[815,667],[881,667],[881,692],[890,701],[890,745],[881,754],[881,803],[872,814],[824,814],[815,803],[815,754],[806,745],[806,701],[815,692]],.02,'#050606',.13,.006);
 for(const x of [833,862.5]){k.part('cfast',I((()=>{const g=k.port(.31,2.3,'#3a3e41');for(let y=-.95;y<=.95;y+=.1)k.put(g,k.box(.12,.03,.01,'#26292b'),0,y,.015);return g})(),[x,727],-.05),{});I(k.rbox(.26,.26,.07,.04,KEY),[x-3,792],-.05)}
 for(const p of [[596,620],[596,819.5],[848,819.5]])I(k.rbox(.4,.11,.05,.05,'#050606'),p,-.08);

 /* ---- fold-out screen ---- */
 const hx=A(554,0)[0]+.03,hinge=k.group(null,hx,0,2.36);out.hinge=hinge;const ym=A(0,1103)[1];
 {const c=k.cyl(.1,1.5,'#1b1d1f');c.rotation.x=Math.PI/2;k.put(k.scene,c,hx,ym+.75,2.36)}
 f.add(k.put(f,k.plate([[513,1068],[553,1068],[553,1139],[513,1139]].map(p=>A(...p)),.2,rough,.03),0,0,.12));
 const od=k.group(hinge,-hx,0,-.05);
 od.add(k.plate([[557,994],[896,994],[900,1045],[882,1045],[870,1057],[870,1149],[882,1161],[903,1161],[905,1212],[557,1212]].map(p=>A(...p)),.24,rough,.03));
 const d=k.group(od,0,0,.24),O=(q,p,z=0)=>k.put(d,q,...A(...p),z);
 O(k.frame(5.1,3.22,.012,.012,.08,'#0b0c0d'),[729,1103],-.003).visible=false;
 const okey=(id,t,p,h=.075)=>{O(k.rbox(.42,.42,.015,.09,DK),p);O(k.frame(.39,.39,.02,.016,.08,'#2b2e31'),p);const b=k.btn(.32,.32,t,{m:KEY,h,r:.05});if(id=='recfwd')for(const v of [1,-1])k.put(b,k.rbox(.15,.026,.01,.012,k.mat('#e0101c',{emissive:'#700008'})),0,v*.115,.1);k.part(id,O(b,p,.015),{press:1})};
 [['iris','IRIS',625],['focus','FOCUS',657],['f1','F1',688],['f2','F2',720]].forEach(([i,t,x])=>okey(i,t,[x,1087],.065));
 [['recfwd','REC',625],['prevb','|◀',657],['play','▶',688],['nextb','▶|',720]].forEach(([i,t,x])=>okey(i,t,[x,1118.5],x<630?.065:.09));
 k.part('led',O(k.rbox(.15,.06,.02,.025,led),[747,1077.5],.0),{zoom:5});
 for(const p of [[566,1003],[566,1203],[888,1003],[894,1203]])O(torx(.05),p,-.03);
 const s=k.group(od,A(727,0)[0],ym,0);s.rotation.y=Math.PI;s.add(k.rbox(4.85,3.2,.03,.1,DK));for(const x of [-2.3,2.3])for(const y of [-1.48,1.48])k.put(s,torx(.05),x,y,.02);
 k.part('lcd',k.put(s,k.screen(4.1,2.31,960,lcd),0,.05,.034),{zoom:12,az:-.05,el:.05})};
}
