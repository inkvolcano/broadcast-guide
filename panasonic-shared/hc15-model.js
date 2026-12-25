/* 3D model of the Panasonic AK-HC1800 and AK-HC1500 (one housing). Scale: 1 unit = 30 mm, built in millimetres.
   Every position is measured from the maker's dimensioned drawing (operating instructions, page 78 of the AK-HC1800, page 63 of the AK-HC1500). Colours come from the photo in the maker's AW-E series brochure.
   x runs from the front (0) to the rear (160), y is up from the underside, z = 0 is the middle; +z is the side with the BNC connectors. */
window.HC15_BUILD=(k,id)=>{
 const H5=id=='hc1500',t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,rb,rect,G,tx,screw,skin,bnc,lz,holed,plate}=t,S=10.28,PI=Math.PI;
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-80/30,-58.4/30,0);k.scene.add(M);
 const put=(g,o,x,y,z=0)=>k.put(g,o,x,y,z),lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
 const BODY=rough('#141518','body',{roughness:.5,metalness:.2}),GREY=rough('#454b51','side',{roughness:.4,metalness:.4}),SCR=mt('#1b1c1f',{metalness:.5,roughness:.4});
 const psc=(r=2.9)=>G([k.ring(r+.35,r,.1,'#050506')],[k.cyl(r,.35,SCR)],[screw(r*.86,SCR,.1),0,0,.35]);

 /* ---- centre section ---- */
 put(M,plate([[0,0,1],[160,0,1],[160,116.4,1],[0,116.4,1]],80.4,BODY,.3),0,0,-40.2);

 /* ---- side covers: black, with a grey field between a curved line and a straight line ---- */
 const cu=x=>{const s=Math.max(0,Math.min(1,(x-34)/(130-34)));return 75.8+29*s*s*(3-2*s)},LO=12.4,TOP=115.6,BOT=.6;
 const zc=y=>{const r=4.2,a=Math.max(0,y-(TOP-r),BOT+r-y);return 45-(r-Math.sqrt(Math.max(0,r*r-a*a)))};
 const xs=[0,.25,.7,1.4,...lin(4,156,48),158.6,159.3,159.75,160],ze=x=>{const e=Math.min(x,160-x,1.4);return 1.4-Math.sqrt(Math.max(0,1.96-(1.4-e)**2))};
 const strip=(ya,yb,m,n,ga,gb)=>skin(xs.map(x=>{const a=ya(x),b=yb(x),r=[];if(ga)r.push([x,a+.25,43.6-ze(x)],[x,a+.45,zc(a)-ze(x)-.25]);const y0=a+(ga?.75:0),y1=b-(gb?.75:0),ys=!ga?[...lin(y0,y0+5,n),...lin(y0+5,y1,3).slice(1)]:!gb?[...lin(y0,y1-5,4).slice(0,-1),...lin(y1-5,y1,n)]:lin(y0,y1,n);for(const y of ys){r.push([x,y,Math.max(40,zc(y)-ze(x)*Math.min(1,1))])}if(gb)r.push([x,b-.45,zc(b)-ze(x)-.25],[x,b-.25,43.6-ze(x)]);return r}),m,{lim:.8});
 const cover=()=>{const g=new T.Group;g.add(strip(()=>BOT,()=>LO,BODY,16,0,1),strip(()=>LO,cu,GREY,6,1,1),strip(cu,()=>TOP,BODY,18,1,0));
  /* dark bottom of the two grooves */
  for(const f of[()=>LO,cu])g.add(skin(xs.map(x=>[[x,f(x)-.4,43.7-ze(x)],[x,f(x)+.4,43.7-ze(x)]]),DEEP));
  /* the ends */
  const pr=(a,b)=>[[40,a],...lin(a,b,20).map(y=>[zc(y)-1.4,y]),[40,b]];for(const x of[.02,159.98])for(const[a,b]of[[BOT,LO-.25],[LO+.25,cu(x)-.25],[cu(x)+.25,TOP]]){const o=pr(a,b).map(([z,y])=>[x,y,z]);g.add(t.fan([...o,o[0]],[x,(a+b)/2,41.5],BODY))}
  g.add(skin(xs.map(x=>[[x,BOT,39.8],[x,BOT,41]]),BODY),skin(xs.map(x=>[[x,TOP,41],[x,TOP,39.8]]),BODY));return g};
 for(const s of[1,-1]){const g=new T.Group;g.add(cover());if(s<0){g.scale.z=-1}M.add(g);
  const f=k.face(M,s>0?'left':'right',0,0,s*45),q=(o,px,py,z=.02)=>put(f,o,s*(px-508)/2.922,(1128-py)/2.922,z);
  for(const[a,b]of[[530,808],[953,808],[530,1106],[953,1106]])q(psc(),a,b);
  if(s>0){q(tx(H5?'AK-HC1500':'AK-HC1800',4,{weight:500}),757,1002,.06);k.part('plane',q(G([k.ring(1.7,1.25,.05,WH)],[rect(.4,5,.06,WH)]),631,957),{zoom:4});q(rb(47.6,12,.12,.8,'#1c1d21',.03),612.5,840)}}

 /* ---- front ---- */
 const F=k.face(M,'front',0,0,0),fp=(o,x,y,z=0)=>put(F,o,(x-496)/S,(1235-y)/S,z);
 for(const[a,b]of[[163,112],[829,112],[163,1157],[829,1157]])fp(psc(),a,b,.02);
 [1122,1132,1143,1153,1163,1163,1163,1153,1143,1132,1122].forEach((y,i)=>{const h=(1188-y)/S;fp(rb(1.65,h,.12,.8,DEEP,0),317+i*35.8,(1188+y)/2,.02)});
 {/* 2/3-inch bayonet mount */const m=new T.Group,C=(r,n=72)=>lin(0,2*PI,n).slice(1).map(a=>[Math.cos(a)*r,Math.sin(a)*r]),s=[];
  for(let i=0;i<240;i++){const a=i/120*PI,c=Math.cos(a),q=Math.sin(a);let r=36.6;for(const x of[-27,27])for(const y of[-27,27]){const d=c*x+q*y,e=Math.abs(-q*x+c*y);if(d>0){if(e<5.6)r=Math.max(r,d+Math.sqrt(31.4-e*e));else if(e<9)r=Math.max(r,36.6+1.6*(9-e)/3.4)}}s.push([c*r,q*r])}
  put(m,k.plate(s,1,BODY,.15),0,0,0);for(const x of[-27,27])for(const y of[-27,27])put(m,psc(3),x,y,1);
  m.add(lz([[33.6,1],[33.6,1.6],[32.4,1.6],[32.4,12.8],[32,13.2],[28.2,13.2],[27.8,12.8],[27.8,1]],BLK));
  for(let i=0;i<110;i++){const a=i/110*2*PI,q=k.box(.7,.9,10.6,BLK);q.position.set(Math.cos(a)*32.5,Math.sin(a)*32.5,7);q.rotation.z=a;m.add(q)}
  const arcp=(a0,a1,r0,r1,d,mm,z)=>{const q=[...lin(a0,a1,16).map(a=>[Math.cos(a*PI/180)*r1,Math.sin(a*PI/180)*r1]),...lin(a1,a0,16).map(a=>[Math.cos(a*PI/180)*r0,Math.sin(a*PI/180)*r0])];put(m,k.ext(k.shape(q),d,mm,0),0,0,z)};
  for(const[a,b]of[[62,118],[182,236],[304,358]])arcp(a,b,26,28.1,2.4,BLK,10.6);
  m.add(lz([[27.8,8.4],[21.2,8.4],[21.2,3],[20.7,3]],SIL));
  for(const[a,b]of[[6,36],[144,174],[185,212],[242,262],[278,298],[328,355]])arcp(a,b,22.8,26.4,.06,'#33363a',8.42);
  const at=(o,px,py,z)=>put(m,o,(px-496)/S,(777-py)/S,z);
  /* plate with the groove for the guide pin of the lens, screws of the inner ring */
  at(holed([[-5.6,-3.6,.4],[5.6,-3.6,.4],[5.6,3.4,.4],[-5.6,3.4,.4]],[[[-1.6,-3.5],[1.6,-3.5],[1.6,1,1.6],[-1.6,1,1.6]]],1.2,BLK),496,531,8.4);for(const x of[460,531])at(screw(1.6,SIL,.3),x,517,9.6);
  for(const[a,b]of[[318,601],[673,601],[245,778],[746,778],[318,955],[673,955]])at(screw(2.7,SIL,.3),a,b,8.45);at(screw(1.7,SCR,.3),496,1077,1);
  /* glass in front of the sensors */
  const w=lin(0,2*PI,80).slice(1).map(a=>[Math.cos(a)*14.5,Math.max(-12.4,Math.min(12.4,Math.sin(a)*14.5))]);
  put(m,holed(C(20.7),[w],1.4,BLK),0,0,2.2);put(m,k.plate(w,.2,mt('#1c3442',{metalness:.7,roughness:.08}),0),0,0,1.6);
  for(const[a,b]of[[336,686],[655,686],[496,962]])at(screw(1.5,SCR,.3),a,b,3.6);
  k.part('mount',put(F,m,0,44.5,0),{zoom:8.5});
  /* knob that turns the ring */
  const h=new T.Group,kn=new T.Group;put(kn,k.cyl(2.2,8,STEEL),0,0,-6);put(kn,k.cyl(3.55,10,BLK),0,0,1);for(let i=0;i<20;i++)for(let j=0;j<7;j++){const a=(i+(j%2)/2)/20*2*PI,q=k.box(.75,.75,.75,'#2b2d30');q.position.set(Math.cos(a)*3.5,Math.sin(a)*3.5,1.8+j*1.4);q.rotation.set(0,0,a);kn.add(q)}
  kn.rotation.y=PI/2;put(h,kn,34,0,0);h.rotation.z=Math.atan2(174,381);k.part('lever',put(F,h,0,44.5,10.2),{zoom:6});}

 /* ---- top ---- */
 const U=k.face(M,'top',0,116.4,0),up=(o,px,py,z=0)=>put(U,o,(px-508)/2.922,(474-py)/2.922,z),hole=(r,m=STEEL)=>G([k.ring(r,r*.78,.12,m)],[k.cyl(r*.78,.06,DEEP)]);
 up(rb(41.8,53.4,.7,2.6,BODY,.3),606,474,0);
 {const g=new T.Group;for(const y of[445,474,503])put(g,hole(3.3),(626-508)/2.922,(474-y)/2.922,.74);U.add(g);k.part('threads',g,{zoom:6,n:[0,.2,1]});up(hole(2.8,'#2a2c30'),585,474,.73);for(const[a,b]of[[579,423],[579,525],[647,474]])up(hole(1.4,'#2a2c30'),a,b,.73);
  for(const[a,b]of[[553,380],[658,380],[553,569],[658,569]])up(G([k.ring(3.1,1.5,.5,BLK)],[k.cyl(1.5,.2,SCR)]),a,b)}
 up(rb(85.6,65.4,.12,1,'#1a1b1e',.03),813.5,474.5);for(const x of[801.5,813])up(k.ring(.8,.5,.06,'#5a5e62'),x,367.5,.02);up(rb(2.4,1.7,.06,.6,'#3a3d41',0),825,367.5,.02);

 /* ---- rear ---- */
 const R=k.face(M,'rear',160,0,0),rp=(o,x,y,z=0)=>put(R,o,(x-1502)/S,(1235-y)/S,z),lab=(s,x,y,h=2,z=.06)=>rp(tx(s,h,{weight:500}),x,y,z);
 for(const[a,b]of[[1167,112],[1833,112],[1167,1157],[1833,1157]])rp(psc(),a,b,.02);
 k.part('slot',rp(G([rb(27,109.6,.7,2,BODY,.2)],[screw(3.1,SIL,.9),0,(634.5-143)/S,.7],[screw(3.1,SIL,.9),0,(634.5-1127)/S,.7]),1392.5,634.5),{zoom:9});
 {const g=new T.Group;for(let i=0;i<6;i++)for(let j=0;j<6;j++)put(g,G([rb(3.5,3.5,.06,.8,'#3a3d42',0)],[rb(3.1,3.1,.1,.6,DEEP,0)]),(i-2.5)*4.77,(j-2.5)*4.79);k.part('fan',rp(g,1751.5,317,.02),{zoom:5})}
 [['menu','MENU',245],['enter','ENTER/AWB',348],['upb','UP/ABB',450],['down','DOWN/BAR',552]].forEach(([i,s,y])=>{k.part(i,rp(G([k.ring(3.3,2.8,.3,'#3a3d42')],[k.cyl(2.7,1.7,mt('#26292d',{roughness:.5}),{top:2.4})]),1162,y),{zoom:4,press:1});lab(s,1162,y-43,2)});
 for(const[i,s,y,l]of[['sdi','HD SDI OUT',716,627],['gl','G/L IN',900,814]]){k.part(i,rp(G([k.ring(6.8,5,.6,NI)],[bnc(false,12)]),1172,y),{zoom:5});lab(s,1172,l,2)}
 if(H5){/* hook for the cable of the DC input */const g=G([plate([[-7.4,-5.8,.8],[7.4,-5.8,.8],[7.4,5.8,.8],[-7.4,5.8,.8]],1.2,STEEL,.15)],[screw(2.1,SIL,.7),-4.5,-2.9,1.2],[screw(2.1,SIL,.7),4.5,-2.9,1.2]);
  const h=[[1,1.6],[4,1.6],[5.6,3],[5.9,5.4],[4.7,6.9],[4.1,6.4],[4.9,5.2],[4.6,3.5],[3.6,2.6],[1,2.6]],o=k.ext(k.shape(h),14.8,STEEL,.05);o.rotation.y=-PI/2;put(g,o,7.4,0,0);k.part('clamp',rp(g,1167.5,1086),{zoom:4})}
 {const o=(q)=>[[-3.9*q,7,1.4],[3.9*q,8.2,1.4],[3.9*q,-8.2,1.4],[-3.9*q,-7,1.4]].map(([x,y,r])=>[x,y*(q==1?1:.93),r]),g=G([rb(13,31,.7,.6,STEEL,.15)],[plate(o(1),1.6,NI,.2)],[plate(o(.86),5.4,NI,.3)],[plate(o(.74),5.55,BLK,.05)]);
  for(const[c,off]of[[-1.95,.55],[0,-.6],[2,.55]])for(let i=0;i<5;i++)put(g,G([k.ring(.6,.38,.08,'#3a3d40')],[k.cyl(.38,.05,DEEP)]),c,(2-i)*2.29+off,5.62);
  for(const y of[12.45,-12.45])put(g,G([k.cyl(3,3.4,NI,{seg:6})],[k.cyl(1.7,4.8,NI)],[k.cyl(.9,.05,DEEP),0,0,4.8]),0,y,.6);k.part('iff',rp(g,1631,716.5),{zoom:6});lab('I/F',1613,534)}
 for(const y of[512,921])rp(screw(2,SIL,.8),1679,y,.1);
 k.part('lamp',rp(G([k.ring(1.8,1.4,.3,'#0a0b0c')],[k.cyl(1.35,.6,mt('#3fae5a',{roughness:.3}))]),1611,942),{zoom:4});
 if(H5){k.part('dcin',rp(G([rb(12.9,11.9,1.2,.5,STEEL,.15)],[k.ring(3.8,3.2,.3,'#26282a'),.6,-.1,1.2],[k.cyl(3.2,.1,DEEP),.6,-.1,1.2],[k.cyl(1.4,1,GOLD),.6,-.1,.6]),1631.5,1039),{zoom:4});lab('DC12V IN',1631,1122);
  for(const x of[1593,1631,1669])rp(k.ring(1.3,1.05,.05,WH),x,1162,.04);for(const x of[1612,1650])rp(rect(1.2,.25,.05,WH),x,1162,.04);for(const x of[1593,1669])rp(rect(1.3,.25,.05,WH),x,1162,.05);rp(rect(.25,1.3,.05,WH),1593,1162,.05);rp(k.cyl(.65,.05,WH),1631,1162,.04)}
 else rp(rb(12.9,11.9,.8,.5,BODY,.2),1631.5,1039);
 const PIN=[[-33,-88],[32,-88],[-80,-47],[0,-37],[80,-47],[-93,16],[-33,18],[32,18],[92,16],[-60,71],[60,71],[0,92]].map(([x,y])=>[x/33.8,-y/33.8]);
 const cir=(r,pins,fem)=>{const g=G([lz([[r,0],[r,1.4],[r-1.3,1.7],[r-1.3,5],[r-2.2,5],[r-2.2,.9],[0,.9]],NI)],[k.cyl(r-3.1,3.6,'#0c0d0e')]);for(const[x,y]of pins)put(g,fem?G([rect(.95,.95,.06,'#4a4d50')],[k.cyl(.3,.1,DEEP)]):k.cyl(.36,.9,GOLD),x,y,3.6);return g};
 lab('TALLY OUT',1807,534);k.part('tally',rp(cir(5.8,[[-1.1,1.15],[1.1,1.15],[-1.1,-1.15],[1.1,-1.15]],1),1807,613),{zoom:5});
 lab('IRIS',1807,715);k.part('iris',rp(cir(7.4,PIN,1),1807,809),{zoom:5});lab('ZOOM/FOCUS',1807,929);k.part('zoomf',rp(cir(7.4,PIN,0),1807,1023),{zoom:5});

 /* ---- underside ---- */
 const D=k.face(M,'bottom',0,0,0),dp=(o,px,py,z=0)=>put(D,o,(px-508)/2.922,(1437-py)/2.922,z);
 {const a=new T.Group,b=new T.Group;for(const y of[1408,1437,1466])put(a,hole(3.3),(626-508)/2.922,(1437-y)/2.922,.04);for(const x of[554,702])put(b,hole(4.9),(x-508)/2.922,0,.04);D.add(a,b);k.part('b14',a,{zoom:6,n:[0,.2,1]});k.part('b38',b,{zoom:8,n:[0,.2,1]});dp(hole(2.8,'#2a2c30'),585,1437,.03);for(const[x,y]of[[566,1342],[872,1342],[566,1531],[872,1531]])dp(k.cyl(1.4,.12,SCR),x,y,.02)}
 dp(rb(66.4,56.4,.08,1,'#1c1d21',0),841,1436,.02);
};
