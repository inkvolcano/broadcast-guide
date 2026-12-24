// AJA Io LA and Io LD (2004), 3D models. Sizes in mm. The case is that of the specifications (p. 72): 215.9 x 44.45 x 273. The front is measured in the photo on p. 9, the rear in the drawing on p. 21. The guide of the Io LD uses this file too.
const IO1S_BUILD=ld=>k=>{const s=.05,P=AJAParts(k,s),Q=IOP(k,P),F0=FIO(k,P,Q),T=k.T,G=()=>new T.Group,{put,rb,cy,rg,pl,HOLE,NI}=P,u=P.u,{bx,INK,BLUE,brush}=F0,W=215.9,H=44.45,D=273,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),al=brush(),top=P.paint('#2f3331',.7);
 // case: aluminium tray that goes over the top at the front with three screws, dark cover behind it
 const cs=G();root.add(cs);const body=bx(W-.6,H-3,D-3,al);body.position.z=u(-D/2);cs.add(body);put(cs,bx(W,1.6,D-16.2,top),0,H/2-.9,-D/2+.6);put(cs,bx(W,1.6,14,al),0,H/2-.8,D/2-15.6);for(const f of [.03,.5,.965]){const g=G();g.add(P.screw(2.3,.6,'#7d7f80'));g.rotation.x=-Math.PI/2;put(cs,g,(f-.5)*W,H/2+.1,D/2-7.5)}part('case',cs,{zoom:9,az:.6,el:.4});
 const F=k.face(root,'left',0,0,u(D/2)),X=f=>(f-.5)*W,Y=f=>(.5-f)*H,tx=(f,t,x,y,h,o={})=>Q.tx(f,t,x,y,h,{c:INK,...o}),slots=Array.from({length:19},(_,i)=>P.rr(1.7,7.2,.83,X(.306+i*.0213),Y(.24)));
 put(F,P.holed(P.rr(W,H,.8),slots,1.6,al,.2),0,0,-1.6);put(F,bx(W-6,H-6,.1,HOLE),0,0,-2.4);{const g=G();put(F,g,X(.5),Y(.24),0);part('vent',g,{zoom:4})}
 put(F,AJA_LOGO(k,P,35.5,{c:BLUE}),X(.121),Y(.23),.05);F0.word(F,ld?'LD':'LA',X(.936),Y(.22),7.6,BLUE);
 const row=(L,xs,t)=>{L.forEach(([id,n,l],i)=>{part(id,F0.led(F,X(xs[i]),Y(.655),1.3,l),{zoom:2.8});tx(F,n,X(xs[i]),Y(.77),1.9)});F0.bar(F,X(xs[0]),X(xs.at(-1)),Y(.57),.25);tx(F,t,X((xs[0]+xs.at(-1))/2),Y(.51),1.9)};
 row([['lpwr','Power','pwr'],['lfw','FireWire','fw'],['lref','Ref','ref'],['lntsc','NTSC','ntsc'],['lpal','PAL','pal']],[.062,.134,.207,.28,.353],'Status');row([['lin','In','min'],['lout','Out','mout']],[.463,.537],'Mode');
 if(ld)row([['apre','Audio','ap'],['vpre','Video','vp']],[.868,.942],'SDI In Present');else row([['vpre','Present','vp'],['vcom','Component','vComponent'],['vsv','S-Video','vS-Video'],['vcv','Composite','vComposite']],[.724,.798,.873,.948],'Video In');
 {const g=G();for(const x of [-W/2+24,W/2-24])for(const z of [D/2-42,-D/2+42]){const c=cy(6.2,4.2,P.dk('#101112',.9),{top:4.4});c.rotation.x=Math.PI/2;put(g,c,x,-H/2,z)}root.add(g);part('feet',g,{zoom:4.4,at:[u(W/2-24),u(-H/2-2),u(D/2-38)],n:[.5,0,.85]})}
 // ---- rear, seen from behind. Places in pixels of the drawing
 const R=k.face(root,'right',0,0,u(-D/2)),x0=ld?-2:33,y0=ld?707:45,x=p=>(p-x0)/8.7-W/2,y=p=>H/2-(p-y0)/9.5,B=G();put(R,P.holed(P.rr(W,H,.6),[P.rr(1,1,.2)],1.2,al,.2));B.position.z=u(1.2);R.add(B);for(const q of [-1,1])put(R,bx(.25,H-1.5,.05,HOLE),q*(W/2-3.1),0,1.18);
 const t=(l,a,b,h=2,o={})=>tx(B,l,x(a),y(b),h,o),fr=(a,b,c,d,r=3)=>F0.frame(B,x(a),y(d),x(c),y(b),r,.25),at=(o,a,b)=>put(B,o,x(a),y(b),0),bn=(id,a,b)=>part(id,at(P.bnc(15.4),a,b),{zoom:3.2}),io=(a,b)=>{const g=pl(P.rr(4.4,5.6,.3),.045,al);at(g,a,b+13);t('In',a,b,1.9);t('Out',a,b+27,1.9)},rs=(id,n,w,ps,a,b,l,lb,z=3.2)=>{part(id,at(P.dsub(n,w,ps,0,1),a,b),{zoom:z});t(l,a,lb)};
 if(!ld){
  fr(97,109,382,267);fr(97,267,581,426);fr(582,158,702,431);fr(702,79,1126,431);fr(1126,75,1272,428);fr(1272,72,1563,426);
  rs('rs422',9,17,12.5,239,178,'RS-422',238);rs('db25',25,38.9,23.6,334,341,'Analog Audio Ch. 1-4 In/Out',407,4);F0.fws(B,x(642),y(208),5);part('fire',at(F0.fw400(),642,320),{zoom:3});
  [[780,'Pr/R','pr'],[915,'Y/G','y'],[1049,'Pb/B','pb'],[1354,'Composite','cv'],[1491,'Ref Loop','rf']].forEach(([a,l,i])=>{bn(i+'i',a,155);bn(i+'o',a,313);t(l,a,412,1.8)});for(const [a,b] of [[848,207],[982,205],[1127,211],[1267,211]])io(a,b);
  part('svi',at(F0.din(),1201,150),{zoom:2.8});part('svo',at(F0.din(),1204,301),{zoom:2.8});t('S-Video',1199,386);
 }else{
  fr(60,773,346,930);fr(61,930,347,1087);fr(351,932,522,1088);fr(524,811,641,1083);fr(643,811,930,1083);fr(933,811,1220,1083);fr(1223,811,1508,1083);
  rs('rs422',9,17,12.5,203,838,'RS-422',902);rs('db15',15,17,12.5,207,992,'AV Monitor Out',1059);part('spdif',at(P.rca('#1a1b1d'),436,990),{zoom:2.8});t('S/PDIF Out',434,1061);F0.fws(B,x(579),y(872),5);part('fire',at(F0.fw400(),579,983),{zoom:3});
  [[719,'SDI','Out 1','sdi1'],[863,'SDI','Out 2','sdi2'],[1006,'SDI','In','sdii'],[1148,'SDI','Loop','sdil'],[1293,'Ref','Loop','rfi'],[1435,'Ref','Loop','rfo']].forEach(([a,l,m,i])=>{t(l,a,838);t(m,a,866);bn(i,a,965)});
 }
 F0.word(B,ld?'LD':'LA',x(ld?439:476),y(ld?760:97),4.2,INK);put(B,AJA_LOGO(k,P,19.2,{c:INK}),x(ld?568:605),y(ld?758:94),.05);t(ld?'101572-00':'101571-00',ld?437:474,ld?793:129,1.7);t('www.aja.com',ld?569:606,ld?793:129,1.7);
 const [ex,ey,tx0,ty]=ld?[1629,965,1531,763]:[1666,301,1568,99];t('100 - 240V~',tx0,ty,2,{a:-1});t('50/60Hz  0.25A',tx0,ty+29,2,{a:-1});{const g=F0.iec();g.rotation.z=Math.PI/2;part('ac',at(g,ex,ey),{zoom:4})}F0.warn(B,x(ld?1780:1818),y(ld?901:237),8,1);F0.warn(B,x(ld?1784:1821),y(ld?1025:361),8);
 F0.lights(root);P.backlight(root);return root},IOLA_BUILD=IO1S_BUILD(0),IOLD_BUILD=IO1S_BUILD(1);
