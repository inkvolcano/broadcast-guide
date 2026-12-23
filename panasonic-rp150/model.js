/* Panasonic AW-RP150, 3D model.
   Scale: 1 unit = 28 mm. Built in millimetres inside one group that is scaled by 1/28.
   Overall 342 x 178 x 245 mm, as on the maker's dimension drawing (AW-RP150_cad.pdf). The numbers in pairs are positions
   measured on that drawing, turned into millimetres here:
     U,V  seen from above (7.874 px per mm, centre 2200 - the left half of the drawing starts at 840, the right half at 2100)
     S    seen from the side (7.158 px per mm)     R  rear panel (5.706 px per mm)
   x to the right as you sit at the unit, y up, z towards you. The top panel slopes 5 degrees; most of the work is done on it. */
window.RP150_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,rj,lz}=t,PI=Math.PI;
 const SHELL=rough('#0b0c0d','shell',{roughness:.8,metalness:0,envMapIntensity:.3}),SHEET=mt('#050506',{roughness:.9,metalness:0,envMapIntensity:.18}),KN=mt('#0a0a0b',{roughness:.6,metalness:0,envMapIntensity:.2}),CAP=mt('#e4e9ea',{roughness:.35}),RIM=mt('#050506',{roughness:.6}),WHT=mt('#eef1f1',{roughness:.6}),W='#eef1f1';
 const M=new T.Group;M.scale.setScalar(1/28);M.position.set(0,-2,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z);
 const L=u=>(840+u-2200)/7.874,Q=u=>(2100+u-2200)/7.874,D=v=>(v-42)/7.874,H=u=>(1349-u)/7.158,SD=v=>(v-130)/7.158,Z0=122.3;
 /* the sloping top panel: x right, y away from you, z out of the panel */
 const SL=.0861,A=Math.atan(SL),P=new T.Group;P.position.set(0,74.1,-Z0);P.rotation.x=-(PI/2-A);M.add(P);
 const ph=d=>74.1-SL*d,py=d=>-d/Math.cos(A),pp=(o,x,d,z=0)=>k.put(P,o,x,py(d),z);
 const p2w=(x,d,z)=>{const y=py(d);return [x,74.1+y*Math.sin(A)+z*Math.cos(A),-Z0-y*Math.cos(A)+z*Math.sin(A)]};

 /* ================= top shell ================= */
 const HW=171,LEN=244.5,RAD=8,drop=d=>d>231.5?-(d-231.5)/13*3.1:0;
 const outline=(i,n=10)=>{const w=HW-i,a=i,b=LEN-i,r=Math.max(.5,RAD-i),o=[],arc=(cx,cd,s)=>{for(let j=0;j<=n;j++){const q=s+j/n*PI/2;o.push([cx+r*Math.cos(q),cd-r*Math.sin(q)])}},line=(x0,d0,x1,d1,m)=>{for(let j=1;j<m;j++)o.push([mix(x0,x1,j/m),mix(d0,d1,j/m)])};
  arc(w-r,a+r,0);line(w-r,a,-(w-r),a,60);arc(-(w-r),a+r,PI/2);line(-w,a+r,-w,b-r,24);arc(-(w-r),b-r,PI);line(-(w-r),b,w-r,b,12);arc(w-r,b-r,PI*1.5);line(w,b-r,w,a+r,24);return o};
 {const low=(x,d)=>d<1?-mix(9.6,16.4,Math.max(0,Math.min(1,(Math.abs(x)-62)/10))):-16.4,o=outline(0),o1=outline(.5),o2=outline(1.9),o4=outline(3);
  const row=(l,z)=>l.map(([x,d],i)=>[x,py(d),typeof z=='function'?z(o[i][0],o[i][1]):z+drop(d)]);
  P.add(skin([row(o4,(x,d)=>low(x,d)),row(o,low),row(o,-2),row(o1,-.6),row(o2,0)],SHELL,{ring:true,lim:.72}));
  /* top surface and the sloping front lip */
  const rows=[];for(const d of [1.9,3,5,7.9,120,225,231.5,236.5,240,242.6]){const e=Math.min(d-1.9,LEN-1.9-d),r=RAD-1.9,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,w=HW-1.9-ins;rows.push([-w,-w*.5,0,w*.5,w].map(x=>[x,py(d),drop(d)]))}
  P.add(skin(rows,SHELL,{lim:.96}));
  /* underside */
  const u=[];for(const d of [8,LEN-3])u.push([-HW+4,HW-4].map(x=>[x,py(d),-15.6]));const un=skin(u,BLK);P.add(un);
  for(const x of [-163.6,163.6])for(const d of [22,98,176]){const s=screw(3,STEEL,1.4);s.rotation.x=PI;pp(s,x,d,-15.7)}}
 /* the matt sheet that carries the printing */
 {const x0=L(42),x1=Q(1418),a=D(82),b=D(1853),h=(v,s)=>s*mix(94.4,91.6,(v-90)/850);
  const pts=[[x0,a,3],[-h(82,1),a,1.4],[-h(940,1),D(942),5],[h(940,1),D(942),5],[h(82,1),a,1.4],[x1,a,3],[x1,b,3],[x0,b,3]].map(([x,d,r])=>[x,py(d),r]);
  k.put(P,plate(pts.map(([x,y,r],i)=>[x+(i<2||i>6?-.5:i>3&&i<7?.5:0),y+(i>5?-.5:.4),r]),.05,RIM,0),0,0,.01);k.put(P,plate(pts,.12,SHEET,0),0,0,.03)}
 const S=.18;/* height of the printed sheet */

 /* ================= base ================= */
 {const poly=[[SD(180),2.5],[SD(180),64],[SD(560),60],[SD(1780),H(1079)],[SD(1757),2.5]].map(([d,h])=>[d-Z0,h]);const b=k.ext(k.shape(rc(poly)),317,SHELL,.4);b.rotation.y=-PI/2;put(b,158.5);
  for(const x of [-130,130])for(const d of [28.4,208.4]){const f=k.cyl(6,2.6,mt('#0b0b0c',{roughness:.9}));f.rotation.x=PI/2;put(f,x,2.6,d-Z0)}
  for(const s of [1,-1])for(const [d,h] of [[51.5,31.7],[191,19.4]]){const g=G([k.ring(1.9,1.4,.15,STEEL)],[k.cyl(1.4,.12,DEEP)]);g.rotation.y=s*PI/2;put(g,s*159.05,h,d-Z0)}}

 /* ================= screen housing ================= */
 const FA=Math.atan((112.3-ph(113.6))/(113.6-12.6)),fz=d=>112.3-(d-12.6)*Math.tan(FA);
 {const N=8,ol=(wr,wf,a,b,r)=>{const o=[],c=[[wr,a,0],[-wr,a,PI/2],[-wf,b,PI],[wf,b,PI*1.5]];for(const [x,d,s] of c)for(let j=0;j<=N;j++){const q=s+j/N*PI/2;o.push([x-Math.sign(x)*r+r*Math.cos(q),d+(d==a?r:-r)-r*Math.sin(q)])}return o};
  const base=ol(91.6,89.9,2.6,114.2,6),mid=ol(89.9,89.1,6.6,113.6,6),top=ol(88.7,88,7.8,112.5,5),y=(d,z)=>Math.min(112,fz(d))+z,w=(l,z)=>l.map(([x,d])=>[x,z==null?ph(d)-1.5:y(d,z),d-Z0]);
  put(skin([w(base),w(mid,-1.1),w(mid.map(([x,d],i)=>[mix(x,top[i][0],.35),mix(d,top[i][1],.35)]),-.35),w(top,0)],SHELL,{ring:true,lim:.8}));
  const rows=[];for(const d of [7.8,9,10.5,12.6,60,107.5,109.5,111.4,112.5]){const e=Math.min(d-7.8,112.5-d),r=5,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,hw=mix(88.7,88,(d-7.8)/104.7)-ins;rows.push([-hw,-hw/3,hw/3,hw].map(x=>[x,y(d,0),d-Z0]))}
  put(skin(rows,SHELL,{lim:.97}))}
 /* face of the screen: x right, y up the slope */
 const F=new T.Group;F.position.set(0,112.3,12.6-Z0);F.rotation.x=-(PI/2-FA);M.add(F);const fy=d=>-(d-12.6)/Math.cos(FA);
 {const a=fy(19),b=fy(105.8),c=fy(20.4),e=fy(103),h=a-b,h2=c-e;
  k.put(F,holed([[-78.1,-h/2,1.2],[78.1,-h/2,1.2],[78.1,h/2,1.2],[-78.1,h/2,1.2]],[[[-76.9,-h/2+1.6],[76.9,-h/2+1.6],[76.9,h/2-1.2],[-76.9,h/2-1.2]]],.35,BLK),0,(a+b)/2,.02);
  const s=k.screen(152.8,h2,1000,(x,w,hh,st)=>RP_LCD.draw(x,w,hh,st&&st.scr?{...st,on:true}:{}));const g=G([rect(153.8,h2+2.4,.1,GLOSS)],[s,0,0,.16]);k.part('lcd',k.put(F,g,0,(c+e)/2,.05))}

 /* ================= buttons, dials, lamps ================= */
 const cap=(w=8.4,h=8.4,m=CAP)=>{const a=(x,y,s)=>[[-x*s,-y*s],[x*s,-y*s],[x*s,y*s],[-x*s,y*s]];return G([k.ext(k.shape(rc(a(w/2,h/2,1).map(p=>[...p,1.2]))),1.5,m.clone(),.5),0,0,0])};
 const btn=(id,x,v,o={})=>{const w=o.w||8.2,d=D(v);pp(rb(w+1.3,9.5,.1,1.4,RIM,0),x,d,S);const g=G([cap(w,8.2,o.m||CAP)]);if(o.n)k.put(g,tx(o.n,2.6,{color:'#16181a'}),0,0,2.06);if(o.guard)for(const s of [-1,1]){const q=k.ext(k.shape(rc([[-4.7,0],[4.7,0],[4.2,3.1,1],[-4.2,3.1,1]])),2,KN,.25);q.rotation.set(PI/2,PI/2,0,'XYZ');pp(q,x+s*5.95-1,d,S)}k.part(id,pp(g,x,d,S+.1),{press:1});return g};
 const lab=(s,x,v,h=2.65,o={})=>pp(tx(s,h,{color:W,...o}),x,D(v),S+.05);
 const line=(...p)=>{for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],w=Math.abs(c-a),l=Math.abs(D(d)-D(b));pp(rect(w+.5,l+.5,.04,WHT),(a+c)/2,(D(b)+D(d))/2,S)}};
 const led=(x,v,r=1.75)=>pp(G([k.cyl(r,.3,mt('#dfe5e6',{roughness:.25}))]),x,D(v),S);
 const enable=(id,x,v)=>{pp(rb(15.2,14.1,.06,1,WHT,0),x,D(v+11.5),S);pp(tx('ENABLE',2.5,{color:'#121315'}),x,D(v+53),S+.12);pp(rb(13.8,9.7,.08,1,RIM,0),x,D(v),S+.02);return btn(id,x,v,{guard:1})};
 /* ribbed dial. h = height, foot = narrow part below */
 const dial=(r,h,n,o={})=>{const s=new T.Shape,N=n*8;for(let i=0;i<=N;i++){const a=i/N*2*PI,q=r-.32*Math.pow(.5+.5*Math.cos(a*n),4)*(r>9?1.3:1);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}const g=G([k.cyl(r-.5,2.4,KN)],[k.ext(s,h-3.6,KN,.35),0,0,2.2],[lz([[r-.45,h-1.5],[r-.7,h-.7],[r-1.5,h-.25],[r*.6,h+.1],[.001,h+.25]],KN)]);if(o.mark)k.put(g,rect(.75,r*.52,.12,WHT),0,r*.55,h-.05);return g};
 const knob=(id,x,v,r,h,n,o={})=>{if(o.c)pp(k.ring(7.85,6.95,.12,mt(o.c,{roughness:.5})),x,D(v),S);k.part(id,pp(dial(r,h,n,o),x,D(v),S),{turn:1})};
 {const a=L(204),b=L(378),c=L(551);
  k.part('power',led(a,227));lab('POWER',a,262);k.part('alarm',led(b,227));lab('ALARM',b,262);
  lab('AW-RP150',L(502),153,2.7);
  for(const [id,x,v,n] of [['bars',c,227,'BARS'],['awb',a,360,'AWB'],['abb',c,360,'ABB']]){btn(id,x,v,{guard:1});lab(n,x,v+52)}
  for(const [x,n] of [[a,'A/3200 K'],[b,'B/5600 K'],[c,'ATW/VAR']]){btn('wb',x,493);lab(n,x,545)}
  line([L(142),558],[L(616),558]);lab('WHITE BAL',b,574);
  for(const [id,x,n,m] of [['shon',a,'SHUTTER','ON'],['shsync',b,'SHUTTER','SYNC'],['scene',c,'SCENE','ON/OFF']]){btn(id,x,626);lab(n,x,679);lab(m,x,703)}
  for(const [id,v,n,l,ly] of [['gain',783,'R/B GAIN',854,868],['ped',956,'R/B PED',1025,1040]]){knob(id,a,v,6.3,13,20,{c:'#a50008'});knob(id,b,v,6.3,13,20,{c:'#0050a0'});line([L(142),l],[L(439),l]);lab(n,L(290),ly)}
  enable('colen',c,783);knob('mped',c,956,6.3,13,20);lab('M.PED',c,1026);
  /* section lines */
  line([L(50),1066],[L(643),1066]);line([L(643),942],[L(643),1104],[Q(815),1104],[Q(815),942]);line([Q(815),996],[Q(1410),996]);line([L(1010),1104],[L(1010),1840]);line([Q(450),1104],[Q(450),1840]);
  [L(911),L(1210),Q(249),Q(548)].forEach((x,i)=>{knob('fdial',x,1008,6.3,13,20);lab('F'+(i+1),x,1078,2.8)});
  knob('iris',a,1166,10.2,12.5,28);lab('IRIS',a,1263);line([L(286),1163],[L(341),1163]);btn('irisauto',b,1163);lab('AUTO',b,1219);
  enable('lensen',L(911),1163);
  const speed=(id,x,v)=>{for(let i=0;i<=8;i++){const q=(210-30*i)*PI/180,e=i%8==0;const o=e?k.ring(.55,.3,.05,WHT):k.cyl(.33,.05,WHT);k.put(P,o,x+7.5*Math.cos(q),py(D(v))+7.5*Math.sin(q),S)}lab('LOW',x-7.8,v+51,2.3);lab('HI',x+6.15,v+51,2.3);lab('SPEED',x,v+78);knob(id,x,v,6.3,13,20,{mark:1})};
  speed('zoomspeed',c,1277);line([L(448),1382],[L(448),1277],[L(481),1277]);
  /* zoom rocker, turned 35.4 degrees */
  {const g=new T.Group,n=30,pr=[];for(let i=0;i<=n;i++){const q=i/n*2-1;pr.push([q*21.2,1.6+4.2*Math.pow(Math.abs(q),2.2)-(Math.abs(q)>.93?(Math.abs(q)-.93)*14:0)])}
   k.put(P,(()=>{const q=rb(43.6,14,.1,1.5,RIM,0);q.rotation.z=-35.4*PI/180;return q})(),L(417),py(D(1431)),S);
   const b=k.ext(k.shape([[-21.2,0],...pr,[21.2,0]]),12,KN,.4);b.rotation.x=PI/2;k.put(g,b,0,6,0);
   for(const x of [-15.5,-12.9,12.9,15.5]){const q=Math.abs(x/21.2),r=k.box(.8,10.6,.7,KN);k.put(g,r,x,0,2.25+4.2*Math.pow(q,2.2))}
   g.rotation.z=-35.4*PI/180;k.part('zoom',k.put(P,g,L(417),py(D(1431)),S+.1))}
  lab('TELE',L(246),1423);lab('ZOOM',L(341),1500,2.8);lab('WIDE',L(453),1570);
  knob('focus',L(614),1718,15.1,12.5,44);lab('FOCUS',L(766),1795);line([L(735),1717],[L(839),1717]);line([L(796),1717],[L(796),1344],[L(878),1344]);line([L(796),1477],[L(872),1477]);
  btn('afauto',L(911),1344);lab('AUTO',L(911),1393);btn('otaf',L(911),1477);lab('OTAF',L(911),1530);speed('focusspeed',L(911),1717)}
 /* camera selection */
 {const X=[L(1076),L(1218),Q(100),Q(241),Q(383)];for(let i=0;i<10;i++){const x=X[i%5],r=i>4?1:0;btn('camsel',x,1344+r*133,{w:11.2,n:String(i+1)});k.part('camled',led(x,1277+r*133))}
  line([L(1030),1535],[Q(431),1535]);lab('CAMERA / GROUP SELECTION',0,1555,2.75);
  const Y=[L(1076),L(1171),L(1265),Q(100),Q(194)],g=new T.Group;for(let i=0;i<10;i++){const x=Y[i%5],v=i>4?1749:1686;k.put(g,rb(5,3,.12,.7,mt('#e9eded',{roughness:.35}),0),x,py(D(v)),S);k.put(g,tx(String(i+1),2.1,{color:'#121315'}),x,py(D(v)),S+.16);k.put(g,tx(String(i+11),2.2,{color:W}),x,py(D(v+24)),S+.05)}
  k.put(g,k.cyl(1.75,.3,mt('#dfe5e6',{roughness:.25})),Q(288),py(D(1717)),S);k.part('groupled',k.put(P,g,0,0,0));lab('11-20',Q(288),1742,2.3);line([Q(225),1710],[Q(238),1710],[Q(238),1772],[Q(225),1772]);line([Q(238),1741],[Q(250),1741]);
  line([L(1030),1789],[Q(431),1789]);lab('CAMERA GROUP',0,1809,2.75);btn('select',Q(383),1717,{guard:1});lab('SELECT',Q(383),1769)}
 /* menu and user buttons */
 {const a=Q(1081),b=Q(1255),e=Q(908);[['paint','PAINT'],['function','FUNCTION'],['maint','MAINTENANCE'],['pmem','PMEM/TMEM'],['system','SYSTEM'],['picture','PICTURE']].forEach(([id,n],i)=>{const v=227+i*133.3;btn(id,a,v,{guard:id=='picture'});lab(n,a,v+52,n.length>9?2.6:2.65);btn('user',b,v);lab('USER '+(i+1),b,v+52)});
  enable('menuen',e,626);
  for(const [v,s] of [[760,1],[893,-1]]){const f=q=>[[-4.2*q,-4.2*q],[4.2*q,-4.2*q],[2.2*q,4.2*q],[-2.2*q,4.2*q]].map(([x,y])=>[x,y*s,1]);const y=s>0?f(1):f(1).reverse(),o=s>0?f(1.14):f(1.14).reverse();pp(plate(o,.1,RIM,0),e,D(v),S);k.part('cursor',pp(G([k.ext(k.shape(rc(y)),1.5,CAP.clone(),.5)]),e,D(v),S+.1),{press:1})}
  /* memory card slot: one side wall is cut away in the middle */
  {const g=new T.Group,l=44.8,w=11.2;k.put(g,rb(w,l,.3,.8,KN,.1));k.put(g,rect(6.2,l-4.6,.35,DEEP),0,.8);
   const wall=p=>{const q=k.ext(k.shape(p),1.7,KN,.25);q.rotation.set(PI/2,PI/2,0,'XYZ');return q},h=l/2;
   k.put(g,wall([[-h,0],[h,0],[h,4.4],[-h,4.4]]),-w/2+.3,0,.1);
   k.put(g,wall(rc([[-h,0],[h,0],[h,4.4],[h-13,4.4,3],[h-23,1,8],[-h+15,1,6],[-h+9,4.4,2],[-h,4.4]])),w/2-2,0,.1);
   k.put(g,rb(w-1,2,3.6,.4,KN,.2),0,h-1.2,.2);k.put(g,rb(w-1,2,3.6,.4,KN,.2),0,-h+1.2,.2);k.put(g,rb(6,2.6,1,.5,KN,.1),0,-h+3.6,.2);k.part('sd',pp(g,Q(909),D(294),S))}
  lab('SD CARD',Q(908),495);k.part('sdled',pp(G([rb(2,4.6,.3,.5,mt('#dfe5e6',{roughness:.25}),.05)]),Q(917),D(530),S))
  /* card direction mark */
  const tri=(x,v,r)=>{const o=plate([[-1.2,-1],[1.2,-1],[0,1.1]],.04,WHT,0);o.rotation.z=r;return pp(o,x,D(v),S)};tri(Q(991),311,PI/2);k.put(P,holed([[-1.8,-1.5],[1.8,-1.5],[1.8,1.5],[-.7,1.5],[-1.8,.5]],[[[-1.45,-1.15],[1.45,-1.15],[1.45,1.15],[-.55,1.15],[-1.45,.35]]],.04,WHT),Q(991),py(D(334)),S);
  enable('panen',Q(548),1163);
  const j=Q(950);tri(j,1064,0);tri(j,1758,PI);tri(Q(602),1411,PI/2);tri(Q(1298),1411,-PI/2);lab('PAN',Q(550),1410,2.8);lab('TILT',Q(950),1794,2.8);line([Q(630),1477],[Q(548),1477],[Q(548),1645]);
  {const x=Q(548),v=1717;for(let i=0;i<=8;i++){const q=(210-30*i)*PI/180,o=i%8==0?k.ring(.55,.3,.05,WHT):k.cyl(.33,.05,WHT);k.put(P,o,x+7.5*Math.cos(q),py(D(v))+7.5*Math.sin(q),S)}lab('LOW',x-7.8,v+51,2.3);lab('HI',x+6.15,v+51,2.3);lab('SPEED',x,1797);knob('panspeed',x,v,6.3,13,20,{mark:1})}
  /* ================= pan and tilt lever ================= */
  const g=new T.Group,y0=py(D(1410));
  k.put(g,lz([[41.9,0],[41.9,1.1],[41,1.9],[39.4,2],[31.4,2],[30.4,1.2],[30.2,-.6]],GLOSS));k.put(g,k.cyl(30.5,.1,BLK));
  for(const a of [1,3,5,7]){const s=G([k.cyl(3.9,.2,BLK)],[k.cyl(2.7,1,STEEL)],[k.cyl(1.45,.05,DEEP,{seg:6}),0,0,1]);k.put(g,s,25*Math.SQRT2*Math.cos(a*PI/4),25*Math.SQRT2*Math.sin(a*PI/4),2)}
  k.put(P,g,j,y0,S);
  const RUB=mt('#0b0b0c',{roughness:.7,metalness:0,envMapIntensity:.4}),ring=(r,z,h)=>Array.from({length:9},(_,i)=>{const q=-PI/2+i/8*PI;return [r-h/2+h/2*Math.cos(q),z+h/2*Math.sin(q)]});
  const L1=new T.Group;k.put(L1,lz([[29.5,.4],[26.4,1.4],[24.4,3.4],[23.2,6.4],[21.4,8.6],[18,8.9],...ring(20.6,10.6,3.8),[16.4,12.6],...ring(17.9,15.4,4),[13,17.4],[11.4,20.6]],RUB,.8));k.put(P,L1,j,y0,S);
  /* handle: outline from the side view, as [height, depth], rounded cross-section */
  const SP=(u,v)=>[H(u),SD(v)],rear=[SP(790,1301),SP(778,1305),SP(660,1253),SP(634,1245),SP(240,1179),SP(130,1160),SP(113,1168),SP(108,1178)],front=[SP(805,1475),SP(790,1468),SP(690,1530),SP(655,1537),SP(280,1470),SP(150,1445),SP(108,1408),SP(80,1378)],xw=[10.6,10.9,16.4,17.6,17.7,17.4,16.6,15.4];
  /* section: flat back with bevelled edges, rounder front */
  const SEC=[],cr=[[1,.3],[.96,-.42],[.62,-.96],[.5,-1],[-.5,-1],[-.62,-.96],[-.96,-.42],[-1,.3],[-.93,.62],[-.72,.88],[-.45,.985],[0,1],[.45,.985],[.72,.88],[.93,.62]];cr.forEach((p,i)=>{const q=cr[(i+1)%cr.length];for(let j=0;j<4;j++)SEC.push([mix(p[0],q[0],j/4),mix(p[1],q[1],j/4)])});
  const rows=[],n=SEC.length,fine=[];for(let i=0;i<7;i++)for(const q of [0,.5])fine.push(i+q);fine.push(7);
  for(const f of fine){const i=Math.min(6,Math.floor(f)),q=f-i,r=[0,1].map(c=>mix(rear[i][c],rear[i+1][c],q)),o=[0,1].map(c=>mix(front[i][c],front[i+1][c],q)),w=mix(xw[i],xw[i+1],q),row=[];
   for(let e=0;e<n;e++){const [sx,sy]=SEC[e],x=sx*w,m=(1-sy)/2;row.push([j+x,mix(o[0],r[0],1-m),mix(o[1],r[1],1-m)-Z0])}rows.push(row)}
  const HND=rough('#0c0c0e','grip',{roughness:.65,metalness:0,envMapIntensity:.15}),h=new T.Group;h.add(skin(rows,HND,{ring:true,lim:.86,flip:true}));const tp=rows.at(-1),tc=[0,1,2].map(i=>tp.reduce((a,p)=>a+p[i],0)/n);h.add(fan([...tp,tp[0]],tc,HND,true));
  /* seam between the two halves */
  for(const s of [1,-1])h.add(tube([[170,1278],[300,1300],[640,1360]].map(([u,v])=>{const [y,d]=SP(u,v);return [j+s*17.5,y,d-Z0]}),.12,RIM,.1,20));
  k.part('lever',put(h));
  /* rocker on the far side of the lever */
  {const pts=[[240,1185],[250,1158],[266,1136],[310,1145],[340,1166],[380,1186],[430,1196],[490,1195],[545,1184],[588,1192],[594,1215],[595,1250]].map(([u,v])=>{const [y,d]=SP(u,v);return [d-Z0,y]});const b=k.ext(k.shape(pts),10.7,KN,.5);b.rotation.y=-PI/2;k.part('rocker',put(G([b]),j+5.35),{n:[0,0,-1],az:-.5,el:.55,zoom:7});
   for(const s of [1,-1]){const [y,d]=SP(712,1281),q=k.cyl(1.7,.4,DEEP);q.rotation.set(-.5,PI+s*-.55,0,'YXZ');put(q,j+s*8.2,y,d-Z0-.4)}}}

 /* ================= rear panel ================= */
 {const g=new T.Group;g.position.set(0,0,SD(180)-Z0-.42);g.rotation.y=PI;M.add(g);const X=u=>-(u-985.5)/5.706,Y=v=>(v-25)/5.706,ad=(o,u,v,z=0)=>k.put(g,o,X(u),Y(v),z);
  const strip=(u0,u1,v0,v1,s)=>{ad(rect((u1-u0)/5.706,(v1-v0)/5.706,.05,WHT),(u0+u1)/2,(v0+v1)/2);ad(tx(s,2.35,{color:'#121315'}),(u0+u1)/2,(v0+v1)/2,.1)},ln=(u0,v0,u1,v1)=>ad(rect(Math.abs(u1-u0)/5.706+.3,Math.abs(v1-v0)/5.706+.3,.04,WHT),(u0+u1)/2,(v0+v1)/2),sm=(s,u,v,h=2.2)=>ad(tx(s,h,{color:W}),u,v,.06);
  strip(97,257,191,217,'12 V ⎓ IN');strip(261,391,191,217,'IP CONT');strip(393,919,191,217,'SERIAL CONT');strip(921,1185,191,217,'3G SDI');strip(1185,1508,156,181,'TALLY/GPIO 1');strip(1185,1508,256,281,'GPIO 2');strip(97,286,312,339,'POWER');strip(887,1077,286,314,'SIGNAL GND');
  for(const u of [97,259,392,920])ln(u,56,u,191);ln(1185,56,1185,281);ln(1508,56,1508,281);ln(286,220,286,312);ln(97,217,97,312);ln(887,314,887,388);ln(1077,314,1077,388);
  for(const [u,v,a,b] of [[1527,52,1,0],[1874,52,-1,1],[1527,200,1,0],[1874,200,-1,1]]){ln(u,v,u+a*18,v);if(b)ln(u,v,u,v+18)}
  sm('LAN',326,64);sm('LINK',357,178);sm('ACT',291,178);sm('RS-422',656,58);ln(407,70,905,70);sm('IN',1003,178);sm('ACTIVE',1096,178);sm('THRU OUT',1094,158);sm('ON',262,297);
  /* power in, 4-pin XLR, male */
  {const x=G([rb(25,23,1.4,1,SIL,.2)],[k.ring(9.6,8.2,1.8,BLK),0,0,0],[k.cyl(8.2,.1,DEEP),0,0,1.45]);for(const [u,v] of [[167,102],[189,113],[201,136],[178,147]])k.put(x,k.cyl(1,3.2,GOLD,{seg:14}),-(u-178)/5.706,(v-125)/5.706,1);for(const [u,v] of [[126,79],[229,170]])k.put(x,screw(2.4),-(u-178)/5.706,(v-125)/5.706,1.4);k.part('dc',ad(x,178,125))}
  k.part('lan',ad(rj(18.2,15.2,1),325,121));
  for(let i=0;i<5;i++){k.part('serial',ad(rj(16.6,13.6),[452,554,656,758,862][i],116));sm(String(i+1),[452,554,656,758,862][i],178)}
  {const x=G([plate([[-13.4,-5.8,3],[13.4,-5.8,3],[13.4,5.8,3],[5,5.8,2],[3,4.6,1],[-3,4.6,1],[-5,5.8,2],[-13.4,5.8,3]],1,NI)],[bnc(0,14),8.06,0,.6],[bnc(0,14),-8.06,0,.6],[screw(2,NI),0,-(109-131)/5.706,1]);k.part('sdi',ad(x,1049,109));ln(1003,71,1095,71);ln(1003,71,1003,76);ln(1095,71,1095,76);const a=plate([[-1.1,-1],[-1.1,1],[1.1,0]],.05,WHT,0);a.rotation.z=PI;ad(a,1051,71,.03)}
  const ds=()=>{const x=G([rb(52.5,12.4,.9,1.4,SIL,.1)]),q=(s,h)=>[[-19.3*s,-h],[19.3*s,-h],[17.6*s,h],[-17.6*s,h]].map(p=>[...p,1.8]);k.put(x,holed(q(1,-0+4.2).map(p=>p),[q(.96,3.6)],4,SIL),0,0,.8);k.put(x,plate(q(.94,3.4),3.4,mt('#0d0e0f',{roughness:.6}),.05),0,0,.8);for(let i=0;i<25;i++){const a=i<13,j=a?i-6:i-13-5.5;k.put(x,k.cyl(.62,.05,mt('#000000',{roughness:1}),{seg:12}),j*2.76,a?-1.42:1.42,4.26);k.put(x,k.ring(.72,.6,.04,GOLD),j*2.76,a?-1.42:1.42,4.27)}for(const s of [1,-1])k.put(x,G([k.cyl(3.4,3.6,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,3.62]),s*23.55,0,.6);return x};
  k.part('gpio1',ad(ds(),1346.5,118));k.part('gpio2',ad(ds(),1346.5,218));
  {const x=G([rb(23,15.8,1,1.4,BLK,.3)],[k.frame(19,12.6,1.6,1,.8,KN),0,0,.6]),w=k.ext(k.shape([[-7.6,0],[7.6,0],[7.6,3.2],[1,1.7],[-7.6,1.2]]),10.2,BLK,.2);w.rotation.x=PI/2;k.put(x,w,0,5.1,.6);k.part('switch',ad(x,177.5,265))}
  {const x=G([rb(21.4,11,.06,5.4,STEEL,0)],[screw(4.2,SIL,2.4),-(985-956)/5.706,0,.1]);k.part('gnd',ad(x,956,358.5));ln(1039,358,1039,376);ln(1021,357.6,1057,357.6);for(const u of [1021,1039,1057]){const s=rect(.4,3.7,.04,WHT);s.rotation.z=-.46;ad(s,u+4.6,348.4)}}
  for(const u of [643,1327]){ad(G([k.ring(4,3.4,.3,BLK)],[screw(3.3,STEEL,1.2)]),u,358)}}
};
