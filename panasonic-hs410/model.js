/* Panasonic AV-HS410, 3D model.
   Scale: 1 unit = 36 mm. Built in millimetres inside one group that is scaled by 1/36.
   Shape and places are measured on the maker's drawing ("Basics", VQT3U71, page 33): the view from above, the right side and the rear.
   The drawing's side view is a few per cent too high for the sizes printed beside it (158, 120 and 31 mm), so the heights follow the printed sizes and the rear view.
   Colours come from the photos in the maker's brochure. x to the right as you sit at the unit, y up, z towards you. */
window.HS4_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,SIL,NI,STEEL,GOLD,WH,skin,rc,plate,rb,rect,holed,G,tx,screw,rj,bnc,lz}=t,PI=Math.PI;
 const SHELL=mt('#08090a',{roughness:.45,metalness:.1,envMapIntensity:.45}),TOP=mt('#020203',{roughness:.55,metalness:.05,envMapIntensity:.25}),LOW=rough('#020303','low',{roughness:.8,metalness:0,envMapIntensity:.2}),REST=rough('#030404','rest',{roughness:.7,metalness:0,envMapIntensity:.3}),
  BOX=mt('#b9bab6',{roughness:.55,metalness:.35,envMapIntensity:.8}),KN=mt('#070708',{roughness:.75,metalness:0,envMapIntensity:.3}),RIM=mt('#020203',{roughness:.8,metalness:0,envMapIntensity:.15}),BLK=mt('#08090a',{roughness:.8,metalness:0,envMapIntensity:.25}),WHT=mt('#e9eceb',{roughness:.6}),INK=mt('#0c0d0e',{roughness:.7}),W='#e9eceb',D='#101214';
 const M=new T.Group;M.scale.setScalar(1/36);M.position.set(0,-2,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),Z0=180;
 /* sloping panel: x right, y away from you, z out of the panel; s = distance down the slope from the rear edge */
 const A=Math.atan(.2297),C=Math.cos(A),S=Math.sin(A),TOPY=121.3,P=new T.Group;P.position.set(0,TOPY,-Z0);P.rotation.x=-(PI/2-A);M.add(P);
 const part=(id,o,p={})=>k.part(id,o,{n:[0,-.36,.93],...p});
 /* at(u,v,n): a point of the view from above, drawing page at 170 dots per inch, for something that stands n mm above the panel */
 const at=(u,v,n=0)=>[(u-510)/1.559,((v-518)/1.5624-n*S)/C],pin=(o,u,v,n=0,z=0)=>{const [x,s]=at(u,v,n);return k.put(P,o,x,-s,z)};
 /* enlarged parts of that view: a = top right, b = lower half, c = top left */
 const a_=(u,v)=>[480+u/4.941,530+v/4.941],b_=(u,v)=>[160+u/2.8235,795+v/2.8235],c_=(u,v)=>[160+u/5.294,480+v/5.294];
 /* a point of the enlarged side view as (s, n) on the panel */
 const sd=(px,py)=>{const d=(py-124)/4.953,h=.99*(891-px)/4.953-2.56-TOPY;return [d*C-h*S,d*S+h*C]};

 /* ================= panel shell ================= */
 const RS=[[617,1615],[640,1700],[670,1795],[700,1870],[715,1905]].map(p=>sd(...p)),n0=s=>{if(s<=RS[0][0])return 0;let i=1;while(i<RS.length-1&&s>RS[i][0])i++;const [a,x]=RS[i-1],[b,y]=RS[i];const q=(s-a)/(b-a);return x+(y-x)*Math.min(q,1)};
 const ring=(w,a,b,r,z)=>{const p=[],N=40,arc=(cx,cy,f)=>{for(let i=0;i<=8;i++){const q=f+i/8*PI/2;p.push([cx+Math.cos(q)*r,cy+Math.sin(q)*r])}};
  arc(w-r,b-r,0);arc(-w+r,b-r,PI/2);for(let i=1;i<N;i++)p.push([-w,b-r+(a-b+2*r)*i/N]);arc(-w+r,a+r,PI);arc(w-r,a+r,PI*1.5);for(let i=1;i<N;i++)p.push([w,a+r+(b-a-2*r)*i/N]);return p.map(([x,s])=>[x,-s,z(s)])};
 P.add(skin([ring(215,7,368.5,6,()=>-15.5),ring(219.6,3.3,372.4,9,()=>-13.7),ring(219.2,3.5,372.2,9,s=>n0(s)-2.5),ring(216.8,6.5,370.3,8,n0)],SHELL,{ring:true,lim:.8}));
 k.put(P,plate([[-214.5,-368,6],[214.5,-368,6],[214.5,-7.5,6],[-214.5,-7.5,6]],.2,SHELL,0),0,0,-15.6);
 const [,L1]=at(0,803),[,L2]=at(0,994);
 k.put(P,plate([[-216.5,-L1],[216.5,-L1],[216.5,-6.8,8],[-216.5,-6.8,8]],.1,TOP,0),0,0,-.05);k.put(P,plate([[-216.5,-L2],[216.5,-L2],[216.5,-L1],[-216.5,-L1]],.1,LOW,0),0,0,-.05);
 {const r=[];for(let i=0;i<=24;i++){const s=L2+(370.2-L2)*i/24,q=Math.max(0,s-362.3),w=216.7-(q>0?8-Math.sqrt(Math.max(0,64-q*q)):0);r.push([[-w,-s,n0(s)+.05],[-w/3,-s,n0(s)+.05],[w/3,-s,n0(s)+.05],[w,-s,n0(s)+.05]])}P.add(skin(r,REST,{lim:.5}))}
 for(const s of [L1,L2])k.put(P,rect(433,.5,.05,mt('#000000',{roughness:1})),0,-s,.05);

 /* ================= box ================= */
 const Y=D=>TOPY-D*.2297-15.4/C,XB=210;
 {const b=k.ext(k.shape([[18-Z0,4.24],[323.6-Z0,4.24],[341-Z0,Y(341)],[18-Z0,Y(18)]]),XB*2-.6,BOX,.3);b.rotation.y=-PI/2;put(b,XB-.3);
  for(const x of [-190.3,189.9])for(const z of [40.6,304.9]){const f=lz([[6.3,0],[5.6,4.6],[4.6,5]],mt('#101112',{roughness:.95}));f.rotation.x=PI/2;put(f,x,4.9,z-Z0);const e=k.cyl(4.6,.1,mt('#101112'));e.rotation.x=PI/2;put(e,x,.05,z-Z0)}
  const nc=k.text('Not confirmed: the manual\ndoes not show the underside',{h:7,color:D});nc.rotation.x=PI/2;put(nc,0,4.1,0);
  const nl=k.text('Not confirmed: the manual\ndoes not show this side',{h:6,color:D});nl.rotation.y=-PI/2;put(nl,-XB-.15,46,-60)}

 /* ================= print on the panel ================= */
 const Z=.14,lab=(s,[u,v],h=2.5,o={})=>pin(tx(s,h*1.33,{color:W,...o}),u,v,0,Z),hl=(f,u0,u1,v)=>{const [a,y]=f(u0,v),[b]=f(u1,v);pin(rect((b-a)/1.559,.35,.03,WHT),(a+b)/2,y,0,.1)};
 lab('Live Switcher  AV-HS410',a_(1513,201),3.3);[['POWER',1635,365],['ALARM',1638,419],['LINK',1658,472]].forEach(([s,u,v])=>lab(s,a_(u,v),3));
 lab('USER BUTTON',a_(652,426),3);hl(a_,48,522,426);hl(a_,784,1272,426);lab('DISPLAY',a_(166,749),3);hl(a_,37,80,749);hl(a_,256,300,749);lab('MENU SELECT',a_(814,749),3);hl(a_,360,686,749);hl(a_,945,1272,749);
 lab('Z',a_(1601,747),2.9);lab('X/Y',a_(1381,1030),3);lab('POSITIONER',a_(1520,1089),3);
 [['STILL 1',491,926],['STILL 2',653,926],['TRIM IN',814,926],['REC',976,926],['CLIP 1',491,1048],['CLIP 2',653,1048],['TRIM OUT',814,1047],['STOP',976,1047],['<',491,1166],['>',651,1166],['REV',814,1167],['<<',491,1287],['>>',653,1287],['TRIM OFF',814,1287],['PLAY',976,1287]].forEach(([s,u,v])=>lab(s,a_(u,v),2.4));
 lab('MEMORY / WIPE PATTERN / 10 KEY',a_(653,1321),3);hl(a_,42,347,1323);hl(a_,963,1265,1323);
 [410,667,922,1178,1434].forEach((u,i)=>lab('F'+(i+1),c_(u,1669),2.8));
 lab('AMBER : FILL / GREEN : SOURCE',b_(259,104),2);hl(b_,122,156,103);hl(b_,362,399,103);for(const u of [122,399]){const [a,y]=b_(u,100.5);pin(rect(.35,1.3,.03,WHT),a,y,0,.1)}
 lab('AUX BUS DELEGATION',b_(491,117),2.9);hl(b_,93,378,117);hl(b_,604,891,117);lab('AUX/DISP SOURCE',b_(1046,117),2.9);hl(b_,925,951,117);hl(b_,1140,1168,117);lab('WIPE DIRECTION',b_(1334,117),2.9);
 lab('AUX',b_(63,182),2.9);lab('PGM\nA',b_(57,310),2.9);lab('PST\nB',b_(57,447),2.9);for(let i=0;i<12;i++)lab(`${i+1}/${i+13}`,b_(122+i*92.35,377),2.9);

 /* ================= lamps ================= */
 const glow=(c,e,i=.35,o={})=>mt(c,{roughness:.5,metalness:0,envMapIntensity:.3,...(e?{emissive:e,emissiveIntensity:i}:{}),...o}),OFF=glow('#9ba0a0'),GRN=glow('#7dbb1e','#8fe000',.5);
 [['power',366,GRN],['alarm',419,OFF],['link',472,OFF]].forEach(([id,v,c])=>part(id,pin(G([k.frame(15,2.1,.5,.4,.35,RIM)],[rb(14.2,1.4,.7,.3,c,.1)]),...a_(1760,v),0,.05),{zoom:5}));
 const slit=(id,u,v,c)=>part(id,pin(rb(6.9,1.9,.5,.9,c,.15),...b_(u,v),0,.05),{zoom:5});slit('busled',1495,310,GRN);slit('busled',1495,447,OFF);
 {const g=G([rb(3.1,2.6,.3,.3,WHT,.05)],[rb(2.4,1.9,.35,.2,mt('#101214'),.05),0,0,.05]);const q=k.ext(k.shape([[.7,.65],[-.75,0],[.7,-.65]]),.1,glow('#8a2f1c'),0);k.put(g,q,0,0,.42);part('sdled',pin(g,...a_(15,446),0,.05),{zoom:4})}

 /* ================= buttons ================= */
 const sq=(w,h,r)=>k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]])),FR=(w,h,d,m=RIM)=>{const q=(x,y,r)=>[[-x/2,-y/2,r],[x/2,-y/2,r],[x/2,y/2,r],[-x/2,y/2,r]];return holed(q(w,h,1.3),[q(w-1,h-1,1)],d,m)};
 const CLR=glow('#7d8484',0,0,{transparent:true,opacity:.75}),AMR=glow('#ff9420','#ff8a10',.9),KEYB=mt('#0a0b0c',{roughness:.45,envMapIntensity:.45});
 const text=(g,s,w,z,col,h)=>{const L=s.split('|');if(s.includes('/|')||!L[1]&&!s.includes('^')){}let o;
  if(s.includes('^')){const [a,b]=s.split('^');o=G([tx(a,h*1.25,{color:col}),0,2.1,0],[tx(b,h*1.25,{color:col}),0,-2.1,0],[rect(w,.3,.03,col==W?WHT:INK),0,0,0])}
  else if(s.includes('~')){const [a,b]=s.split('~');o=G([tx(a,h*1.65,{color:col}),0,1.7,0],[tx(b,h*1.1,{color:col}),0,-2.4,0])}
  else o=tx(s.replace('|','\n'),h*1.33,{color:col});k.put(g,o,0,0,z)};
 /* black key of the upper half: clear rim that lights, black cap with white print */
 const kU=(id,u,v,s,on,h=11.5)=>{const g=G([FR(13.8,h,1),0,0,0]);k.put(g,k.ext(sq(12.6,h-1.2,1),1.9,on?AMR:CLR,.25),0,0,0);k.put(g,k.ext(sq(11.4,h-2.4,.7),2.5,KEYB,.2),0,0,.1);text(g,s,10.4,2.86,W,2.35);part(id,pin(g,...a_(u,v),2.4,.05),{press:1,zoom:7})};
 const X8=[88,249,411,573,735,896,1058,1220];X8.forEach((u,i)=>kU('user',u,343,'U'+(i+1)));
 [['menumode','MENU|MODE'],['pict','PICT',1],['ms0','BKGD^CBGD'],['ms1','KEY^CHRKEY',1],['ms2','PinP1^PinP2'],['ms3','DSK'],['ms4','TIME'],['ms5','PLUGIN']].forEach(([id,s,on],i)=>kU(id,X8[i],546,s,on));
 [['menuoff','MENU|OFF'],['wfm','WFM^VECT'],['ms6','VMEM^SD Card'],['ms7','SHOT^EVENT'],['ms8','XPT^MV'],['ms9','IN^OUT'],['ms10','CONFIG^SYS'],['menuhold','MENU|HOLD']].forEach(([id,s],i)=>kU(id,X8[i],666,s));
 const VK=[868,989,1109,1229];
 [['shotmem','SHOT|MEM'],['eventmem','EVENT|MEM'],['plugmem','PLUGIN|MEM1'],['plugmem','PLUGIN|MEM2']].forEach(([id,s],i)=>kU(id,88,VK[i],s));[['store','STORE'],['recall','RE|CALL'],['del','DEL'],['edit','EDIT']].forEach(([id,s],i)=>kU(id,249,VK[i],s));
 [[['num','7~NEW'],['num','4~INS'],['num','1~<'],['num','0/10~<<']],[['num','8~COPY'],['num','5~DEL'],['num','2~>'],['dot','.~>>']],[['num','9~PASTE'],['num','6~MOD'],['num','3~REV'],['clear','C~UNDO']]].forEach((c,j)=>c.forEach(([id,s],i)=>kU(id,[491,653,814][j],VK[i],s)));
 kU('xptdsbl',976,868,'XPT|DSBL');kU('page',976,989,'−/+|PAGE');kU('take',976,1169,'',0,27);pin(tx('TAKE\nENTER',3.1,{color:W}),...a_(976,1152),2.4,2.95);{const g=new T.Group;k.put(g,rect(3.6,.35,.03,WHT),.6,0);k.put(g,rect(.35,1.6,.03,WHT),2.4,.7);k.put(g,k.ext(k.shape([[-3.6,0],[-1.2,1],[-1.2,-1]]),.03,WHT,0),0,0);pin(g,...a_(976,1196),2.4,2.95)}
 [['menuinput','MENU|INPUT'],['vmem','VMEM'],['bkgdpatt','BKGD|PATT'],['keypatt','KEY|PATT']].forEach(([id,s],i)=>kU(id,1220,VK[i],s));
 /* white key of the lower half */
 const LIT={w:['#dfe2e0','#dfe2e0',.12],a:['#d97a12','#ff7a00',.35],r:['#c8142c','#ff1030',.3],g:['#1c9c58','#08c860',.25]},cap=c=>glow(LIT[c][0],LIT[c][1],LIT[c][2]);
 const kW=(id,u,v,s,c='w',w=14.8,h=14.3,n=4.8)=>{const g=G([FR(w,h,1.2)]),m=cap(c);k.put(g,k.ext(sq(w-1.4,h-1.4,.9),n-1.1,m,.4),0,0,0);k.put(g,k.ext(sq(w-3.2,h-3.2,.7),.35,m,.15),0,0,n-.45);if(s)text(g,s,9,n+.12,D,2.4);part(id,pin(g,...b_(u,v),n,.05),{press:1,zoom:7})};
 const X12=i=>122.3+i*92.35;
 [['dkey','KEY'],['dpinp','PinP1'],['dpinp','PinP2'],['ddsk','DSK'],['daux','AUX1'],['daux','AUX2'],['daux','AUX3'],['daux','AUX4'],['ddisp','DISP','a'],['smv','MV'],['spvw','PVW'],['spgm','PGM','a']].forEach(([id,s,c],i)=>kW(id,X12(i),66,s,c,13.9,13.1,2.6));kW('nr',1288,66,'N/R','w',13.9,13.1,2.6);kW('rdir',1380,66,'R','w',13.9,13.1,2.6);
 for(let i=0;i<12;i++)kW(i<11?'auxrow':'shift',X12(i),182,i<11?'':'SHIFT');
 kW('bkgd',1288,182,'BKGD','a');kW('tkey',1380,182,'KEY');kW('mix',1288,311,'MIX');kW('wipe',1380,311,'WIPE','a');kW('keyon',1772,182,'KEY|ON');kW('ftb',1864,182,'FTB|ON');kW('pinpon',1772,311,'PinP1|ON');kW('pinpon',1864,311,'PinP2|ON');kW('dskon',1864,448,'DSK|ON');
 for(const [u,x] of [[1288,1],[1380,0]])[['MIX',231],['WIPE',252]].forEach(([s,v],i)=>part('mwled',pin(G([rb(8.6,2.9,.4,.6,i==x?GRN:OFF,.12)],[tx(s,2.5,{color:D}),0,0,.56]),...b_(u,v),0,.05),{zoom:5}));
 /* large crosspoint key: sloping cap with a shallow round dish */
 const kL=(id,u,v,s,c='w',w=20)=>{const g=new T.Group,m=cap(c),h=18.2,q=sq(w-1,h-.6,1.2),o=new T.Path;o.absarc(0,-1.2,7.9,0,2*PI);q.holes.push(o);k.put(g,k.mesh(new T.ExtrudeGeometry(q,{depth:4.6,bevelEnabled:true,bevelSize:.4,bevelThickness:.4,bevelOffset:-.4,curveSegments:40,bevelSegments:3}),m),0,0,0);k.put(g,lz([[8.3,4.95],[7.5,4.6],[6,4.3],[3,4.1],[.001,4.05]],m,.8),0,-1.2,0);if(s)k.put(g,tx(s,4,{color:D}),0,-1.2,4.75);part(id,pin(g,...b_(u,v),5,.05),{press:1,zoom:8})};
 const [xa]=at(b_(79,0)[0],0),[xb]=at(b_(1182,0)[0],0);
 for(const [id,v] of [['pgmrow',310.5],['pstrow',447.5]]){pin(rb(xb-xa,19.2,1.2,1.4,RIM,.2),...b_(630.5,v),5,0);for(let i=0;i<12;i++)kL(i<11?id:'shift',X12(i),v,i<11?'':'SHIFT',id=='pgmrow'&&i==HS4_LIT[0]?'r':id=='pstrow'&&i==HS4_LIT[1]?'g':'w',20.4)}
 for(const [id,u,s] of [['cut',1277,'CUT'],['auto',1391.5,'AUTO']]){pin(rb(20,19.2,1.2,1.4,RIM,.2),...b_(u,447.5),5,0);kL(id,u,447.5,s,'w',19.6)}

 /* ================= dials ================= */
 const sp=(r,d,n)=>{const s=new T.Shape,c=n*8;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=r-d*Math.pow(.5+.5*Math.cos(a*n),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}return s};
 const dial=()=>G([lz([[7,0],[7,1.3],[6.4,2],[.001,2.1]],KN)],[k.cyl(5.5,2,KN),0,0,2],[k.ext(sp(6.9,.4,24),8.6,KN,.25),0,0,3.6],[lz([[6.6,12.2],[6.2,14.2],[5.6,15],[.001,15.1]],KN)]);
 [410,667,922,1178,1434].forEach((u,i)=>part(i?'f2':'f1',pin(dial(),...c_(u,1583),0,.05),{turn:1,zoom:7}));part('zdial',pin(dial(),...a_(1601,668),0,.05),{turn:1,zoom:7});
 {const g=G([lz([[18,0],[18,1.6],[17.3,2.2],[11.5,2.4],[11,1.6]],SHELL)],[lz([[11,1],[10.4,4],[8.4,6.2],[5,7.4],[3,7.6],[2.8,7.8],[2.8,17],[7.2,27],[7.4,27.6],[7.4,31]],KN)],[k.ext(sp(7.4,.35,28),7,KN,.2),0,0,30.8],[lz([[7.4,37.6],[7,40],[6,40.6],[.001,40.7]],KN)]);for(const z of [28.6,30])k.put(g,k.ring(7.55,7.3,.5,RIM),0,0,z);part('pos',pin(g,...a_(1520,930),0,.05),{turn:1,zoom:8})}

 /* ================= fader lever ================= */
 {const xf=u=>(b_(u,0)[0]-510)/1.559,sf=v=>at(0,b_(0,v)[1],5)[1],a=sf(248),b=sf(510),N=20,hp=s=>{const q=(s-a)/(b-a);return 3.7*(1-q)+3*q+4.7*Math.sin(PI*q)};
  const seg=(u0,u1,s0,s1,d=0,m=SHELL)=>{const p=[[0,-s0]];for(let i=0;i<=N;i++){const s=s0+(s1-s0)*i/N;p.push([hp(s)-d,-s])}p.push([0,-s1]);const o=k.ext(k.shape(p),xf(u1)-xf(u0),m,0);o.rotation.y=-PI/2;return G([o,xf(u1),0,.05])};
  const g=G([seg(1513,1570,a,b)],[seg(1617,1675,a,b)],[seg(1570,1617,a,sf(275))],[seg(1570,1617,sf(490),b)],[seg(1570,1617,sf(275),sf(490),2.2,RIM)],[seg(1574,1613,sf(290),sf(462),.9,KN)]);
  /* the lever is drawn at the B end, as in the maker's drawing */
  const [hs,hn]=sd(452,1645),bs=hs-17.6,bn=hn-25,L=Math.hypot(hs-bs,hn-bn),arm=new T.Group;arm.position.set(xf(1594),-bs,bn);arm.rotation.x=Math.atan2(hs-bs,hn-bn);
  k.put(arm,rb(6.6,11.5,L+6,1.4,KN,.4),0,0,-8);k.put(arm,rect(.4,11.9,L,RIM),0,0,-2);
  const sv=mt('#8d8193',{metalness:.75,roughness:.35}),B=lz([[8.2,-22],[9,-21.2],[9,21.2],[8.2,22]],sv,.8);B.rotation.y=PI/2;k.put(arm,B,0,0,L);
  for(const s of [-1,1]){const e=G([k.ring(8.3,6.8,.4,sv)],[k.cyl(6.8,.2,DEEP)],[screw(3.6,BLK,.7),0,0,.1]);e.rotation.y=s*PI/2;k.put(arm,e,s*21.9,0,L)}
  g.add(arm);P.add(g);part('fader',g,{at:[xf(1594),-hs,hn],zoom:9})}

 /* ================= hood with the built-in display ================= */
 {const H=D=>TOPY-D*.2297,B0=22.4,PK=61.3,F0=154.7,B=Math.atan((158-H(F0))/(F0-PK)),X0=-112.8,Q=new T.Group;Q.position.set(X0,158,PK-Z0);Q.rotation.x=-(PI/2-B);M.add(Q);const TL=(F0-PK)/Math.cos(B);
  const rr=(w,a,b,r)=>{const p=[];[[w-r,b-r,0],[-w+r,b-r,1],[-w+r,a+r,2],[w-r,a+r,3]].forEach(([x,y,f])=>{for(let i=0;i<=8;i++){const q=(f+i/8)*PI/2;p.push([x+Math.cos(q)*r,y+Math.sin(q)*r])}});return p};
  const lo=rr(93,B0,F0,5).map(([x,d])=>[x+X0,H(d)-.5,d-Z0]),pt=(q,z)=>q.map(([x,s])=>[x+X0,158-s*Math.sin(B)+z*Math.cos(B),PK-Z0+s*Math.cos(B)+z*Math.sin(B)]);
  M.add(skin([lo,pt(rr(91,0,TL,5.2),-1.6),pt(rr(90.6,.5,TL-.5,5),-.5),pt(rr(89.4,2,TL-1.6,4),0)],SHELL,{ring:true,lim:.75}));
  const q=(w,h,r)=>[[-w,-h/2,r],[w,-h/2,r],[w,h/2,r],[-w,h/2,r]],yc=-(TL+.4)/2,py=-((71.9+145.7)/2-PK)/Math.cos(B);
  k.put(Q,plate(q(89,TL-4,4),.2,mt('#020303',{roughness:.3,metalness:.05,envMapIntensity:.3}),0),0,yc,-.1);
  const s=k.screen(154.7,93.1,1000,(c,w,h,st)=>{if(st.menu&&!st.pic)return;c.fillStyle='#06080b';c.fillRect(0,0,w,h);try{c.drawImage(st.pic||HS4_PIC,0,0,w,h)}catch(e){try{c.drawImage(HS4_PIC,0,0,w,h)}catch(e){}}});
  k.part('lcd',k.put(Q,G([k.frame(156.6,95,.25,.8,1,RIM)],[s,0,0,.2]),0,py,.12),{n:[0,0,1],zoom:12});
  /* memory card slot in the right side of the hood */
  const R=new T.Group;R.position.set(X0+92.4,122.5,67.5-Z0);R.rotation.y=PI/2;M.add(R);const g=G([rb(36,24,2.6,2,SHELL,.4)],[rb(32,8,.25,1.8,RIM,.1),0,-3,2.6],[k.frame(28.5,4.4,.5,.6,.6,BLK),0,-3,2.7],[rect(27,2.8,.1,mt('#000000',{roughness:1})),0,-3,2.8]);g.rotation.z=-A;k.part('sdslot',k.put(R,g,0,0,-1.4),{n:[-.35,.3,1],zoom:6})}

 /* ================= right side ================= */
 const N={n:[0,0,1]};
 {const R=new T.Group;R.rotation.y=PI/2;R.position.set(XB+.1,0,0);M.add(R);const X=v=>Z0-(v-124)/4.953,Yy=u=>(891-u)/4.953*.985,L=[];for(const u of [531,570,609])for(let i=0;i<20;i++)L.push([X(286+i*19.42),Yy(u)]);for(const u of [686,725,764,803,842])for(let i=0;i<11;i++)L.push([X(580+i*19.4),Yy(u)]);
  const im=(w,h,m,z)=>{const I=new T.InstancedMesh(new T.PlaneGeometry(w,h),m,L.length),q=new T.Matrix4;L.forEach(([x,y],i)=>{q.makeTranslation(x,y,z);I.setMatrixAt(i,q)});return I};
  k.part('vent',(R.add(im(2,5.4,mt('#6d6e6c'),.02),im(1.6,5,mt('#000000',{roughness:1}),.05)),k.put(R,rect(.1,.1,.02,BOX),X(560),Yy(610))),{...N,zoom:9});
  k.put(R,G([k.ring(3,2,.3,STEEL)],[k.cyl(2,.1,DEEP)]),X(940),Yy(640),0)}

 /* ================= rear panel ================= */
 const R=new T.Group;R.rotation.y=PI;R.position.set(0,0,18-Z0);M.add(R);
 const f=4.345,X=u=>(1006-u)/f,V=v=>(v-27)/f,ad=(o,u,v,z=0)=>k.put(R,o,X(u),V(v),z),rp=(id,o,p={})=>k.part(id,o,{...N,zoom:7,...p});
 {const DOT=[],dz=(x0,x1,y0,y1)=>{let j=0;for(let y=y0;y<=y1;y+=2.35,j++)for(let x=x0+(j%2)*2.35;x<=x1;x+=4.7)DOT.push([x,y])};dz(-196,-152,73,88);dz(130,196,10,46);dz(134,176,86,93);const I=new T.InstancedMesh(new T.CircleGeometry(.42,8),mt('#6f706d'),DOT.length),q=new T.Matrix4;DOT.forEach(([x,y],i)=>{q.makeTranslation(x,y,.33);I.setMatrixAt(i,q)});
  /* back plate and the two side flanges that wrap round it */
  k.put(R,rb(X(140)-X(1868),V(470)-V(77),.3,.5,BOX,.05),0,(V(470)+V(77))/2);R.add(I);
  for(const [u0,u1] of [[93,140],[1868,1917]]){const e=u0<500?u1:u0;k.put(R,rect(Math.abs(X(u0)-X(u1)),V(460)-V(30),1,BOX),(X(u0)+X(u1))/2,(V(460)+V(30))/2);ad(rect(.4,V(460)-V(30),.05,mt('#6f706d')),e,245,1)}
  ad(rect((1890-1868)/f,(131-77)/f,.9,BOX),1879,104);k.put(R,rect(X(93)-X(1917),V(77)-V(47),.9,BOX),0,(V(77)+V(47))/2);k.put(R,rect(X(140)-X(1868),.35,.05,mt('#6f706d')),0,V(77),.9);
  for(const u of [326,969,1713])ad(screw(2.9,BLK,1.2),u,64,.9);for(const u of [120,1888])ad(screw(2.9,BLK,1.2),u,410,1)}
 const Zp=.36,bar=(s,u0,u1,v0,v1,du=0)=>{ad(rect((u1-u0)/f,(v1-v0)/f,.04,INK),(u0+u1)/2,(v0+v1)/2,Zp-.02);ad(tx(s,3.4,{color:W}),(u0+u1)/2+du,(v0+v1)/2,Zp+.05)},vl=(u,a,b)=>ad(rect(.3,(b-a)/f,.04,INK),u,(a+b)/2,Zp-.02),sm=(s,u,v,h=2.4,c=D)=>ad(tx(s,h*1.33,{color:c}),u,v,Zp),sc=(u,v,r=1.9,m=STEEL)=>ad(screw(r,m,1),u,v,Zp);
 bar('SDI INPUTS',549,1111,148,163);bar('LAN',454,545,148,163);bar('SDI OUTPUTS',1114,1529,148,163);bar('DVI-D IN',1533,1711,148,163);bar('DVI-D OUT',1715,1863,148,163);bar('SLOT A',713,1279,175,190);bar('SLOT B',1282,1861,175,190);
 bar('REF',735,879,356,372);bar('BOOT',881,943,356,372);bar('TALLY/GPI 1',946,1136,356,372);bar('TALLY/GPI 2',1139,1330,356,372);bar('COM',1332,1489,356,372);bar('EDITOR',1491,1651,356,372);
 for(const u of [454,547,1112.5,1531,1713])vl(u,81,163);for(const u of [735,880,944.5,1137.5,1331,1490,1651])vl(u,356,442);for(const u of [713,1280.5,1861])vl(u,175,345);
 const bn=(id,u,v=103)=>rp(id,ad(G([k.cyl(6.4,.6,NI,{seg:6})],[bnc(false,13.3)]),u,v,Zp));
 [583,653,723,792,861,931,1009,1079].forEach((u,i)=>{bn(i<4?'sdiin1':'sdiin5',u);sm(String(i+1),u,138)});[1149,1218,1287,1357,1426,1496].forEach((u,i)=>{bn(i<2?'sdiout1':'sdiout2',u);if(i>1)sm(String(i),u,138)});sm('1',1183,138);
 const brk=(u0,u1,v,s,h=2.3)=>{const m=(u0+u1)/2,w=tx(s,h*1.33,{color:D}),g=s.length*h*.42+1,a=(u1-u0)/f/2;ad(w,m,v,Zp);for(const q of [-1,1]){k.put(R,rect(a-g,.3,.04,INK),X(m)+q*(a+g)/2,V(v),Zp-.02);k.put(R,rect(.3,1.9,.04,INK),X(m)+q*a,V(v)+(s=='1'?-.9:.9),Zp-.02)}};
 brk(1147,1218,138,'1');brk(818,957,204,'IN/OUT A1');brk(1027,1166,204,'IN/OUT A2');brk(1395,1533,204,'IN/OUT B1');brk(1603,1742,204,'IN/OUT B2');
 for(const u of [617,687,826,895,1043,1182,1251,1391,1461])sc(u,120);sc(806,414);bn('ref',772,398);bn('ref',841,398);
 /* DVI socket; DVI-I has four more contacts round the blade */
 const dvi=(an)=>{const o=[[-13.4,-3.6,1.6],[13.4,-3.6,1.6],[13.4,3.6,1.6],[-13.4,3.6,1.6]],g=G([rb(28.4,8.8,.6,.8,SIL,.1)],[holed(o,[o.map(([x,y,r])=>[x*.965,y*.87,r])],3.6,SIL),0,0,.4],[plate(o.map(([x,y,r])=>[x*.955,y*.84,r]),2.6,WH,.05),0,0,.4]);for(let r=0;r<3;r++)for(let c=0;c<8;c++)k.put(g,rect(1.15,1.15,.05,DEEP),-10.6+c*1.95,(1-r)*1.95,3.1);k.put(g,rect(4.4,.6,.05,DEEP),8.6,0,3.1);if(an)for(const x of [6.9,10.3])for(const y of [-1.5,1.5])k.put(g,rect(1,1,.05,DEEP),x,y,3.1);
  for(const s of [-1,1])k.put(g,G([k.cyl(2.9,3.6,SIL,{seg:6})],[k.cyl(1.4,.06,DEEP),0,0,3.6]),s*16.4,0,0);return g};
 rp('dviin',ad(dvi(),1621,104,Zp));rp('dviout',ad(dvi(),1804.5,104,Zp));rp('lan',ad(rj(16.2,13,0),501,109,Zp));
 const dsub=n=>{const w=n==9?7.6:13.4,q=(e,h)=>[[-w+1.1-e,-h,1.6],[w-1.1+e,-h,1.6],[w+e,h,1.6],[-w-e,h,1.6]],g=G([rb(n==9?31:42,12,.7,1.2,SIL,.1)],[holed(q(.5,4.7),[q(0,4.2)],5,SIL),0,0,.5],[plate(q(-.1,4.1),4.6,mt('#2a3338',{roughness:.6}),.05),0,0,.5]),a=n==9?5:8;for(let i=0;i<n;i++){const top=i<a,x=top?i-(a-1)/2:i-a-(a-2)/2;k.put(g,k.cyl(.62,.05,mt('#000000',{roughness:1}),{seg:12}),x*2.76,top?1.42:-1.42,5.16)}
  for(const s of [-1,1])k.put(g,G([k.cyl(3,4.8,SIL,{seg:6})],[k.cyl(1.4,.06,DEEP),0,0,4.8]),s*(n==9?12.6:16.9),0,.3);return g};
 rp('editor',ad(dsub(9),1571,404,Zp));rp('com',ad(dsub(9),1411,404,Zp));rp('gpi1',ad(dsub(15),1040.5,404,Zp));rp('gpi2',ad(dsub(15),1231.5,404,Zp));
 sm('NM',897,414,2.2);sm('SV',929,414,2.2);rp('boot',ad(G([k.frame(6.2,4.8,.7,.5,.5,BLK)],[rect(5.2,3.8,.1,DEEP)],[k.box(2.3,2.8,1,WHT),1.2,0,.5]),911,394,Zp),{zoom:4});
 {const g=new T.Group,H=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const e=r==0||r==7?c>0&&c<7:r==1||r==6?1:r==2||r==5?c<3||c>4:c<2||c>5;if(e)H.push([(c-3.5)*7.52,(r-3.5)*7.52])}const I=new T.InstancedMesh(new T.PlaneGeometry(6.2,6.2),mt('#050606',{roughness:1}),H.length),q=new T.Matrix4;H.forEach(([x,y],i)=>{q.makeTranslation(x,y,.03);I.setMatrixAt(i,q)});g.add(I);for(const x of [-1,1])for(const y of [-1,1])k.put(g,screw(4.6,STEEL,1.6),x*25.2,y*25);rp('fan',ad(g,578.5,305.5,Zp),{zoom:9})}
 {const g=G([rb(35.4,38.4,3,1.4,BLK,.4)],[k.frame(31,34,.6,.8,.4,RIM),0,0,3.1]);for(const s of [-1,1])k.put(g,rb(2.3,30,7,.5,BLK,.3),s*7,0,3);const r=k.ext(k.shape([[0,-12.2],[0,12.2],[1.8,12.2],[2.6,0],[5.4,-12.2]]),9.6,mt('#1a1b1d',{roughness:.5}),.15);r.rotation.y=-PI/2;k.put(g,r,4.8,0,3.2);k.put(g,tx('I',3.2,{color:W}),0,7,5.9);k.put(g,tx('O',3.2,{color:W}),0,-7,7.95);rp('psw',ad(g,352,335.5,Zp));sm('POWER',352,428,2.9);sm('ON',260,373,2.7);sm('OFF',259,297,2.7)}
 {const o=[[-3.4,22.3,3],[3.4,22.3,3],[11.4,12,3],[11.4,-12,3],[3.4,-22.3,3],[-3.4,-22.3,3],[-11.4,-12,3],[-11.4,12,3]],i=[[-8,10.8,3.4],[8,10.8,1],[8,-10.8,1],[-8,-10.8,3.4]],g=G([holed(o,[],2,BLK)],[holed([[-10.9,15,3],[10.9,15,3],[10.9,-15,3],[-10.9,-15,3]],[i],5.5,BLK)],[plate(i,2.2,DEEP,0)]);for(const [x,y] of [[2.6,8.4],[-2.6,0],[2.6,-8.4]])k.put(g,rect(4.6,2,4.6,STEEL),x,y);for(const y of [-19.8,19.8])k.put(g,screw(3.6,BLK,1.2),0,y,2);rp('acin',ad(g,182,335.5,Zp));sm('～AC IN',185,214,2.9);
  /* wire clamp that holds the plug */
  const wr=mt('#b4b8b8',{metalness:.8,roughness:.35}),yb=77-V(335.5),L=[[-13.2,yb-8,3],[-13.2,yb-8,6],[-13.2,yb-5.5,13],[-12.4,yb-3,24],[-12.4,yb-2.6,31.5],[-12.2,yb+10.5,32],[-9.5,yb+12.4,32],[9.5,yb+12.4,32],[12.2,yb+10.5,32],[12.4,yb-2.6,31.5],[12.4,yb-3,24],[13.2,yb-5.5,13],[13.2,yb-8,6],[13.2,yb-8,3]],c=G([k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(L.map(p=>new T.Vector3(...p)),false,'catmullrom',.15),160,1,10),wr)]);for(const s of [-1,1])k.put(c,rb(2.4,7,3.5,.5,BLK,.2),s*13.6,-2,0);rp('clamp',ad(c,182,335.5,Zp),{n:[.5,.45,1]})}
 rp('gnd',ad(G([k.cyl(4.7,.5,SIL)],[screw(3.8,STEEL,2.4),0,0,.5]),183,139,Zp),{zoom:5});sm('SIGNAL',237,149,2.6);sm('GND',246,134,2.6);{const g=G([rect(.35,2,.04,INK),0,1.6],[rect(5,.35,.04,INK),0,.5]);for(const x of [-2.2,-.2,1.8]){const q=rect(.35,2.2,.04,INK);q.rotation.z=-.4;k.put(g,q,x-.2,-.5)}ad(g,218,130,Zp)}
 /* ---- option slots: blank panels, and the eight boards as extras ---- */
 const slot={A:991.5,B:1570};for(const u of [750,1233,1327,1811])sc(u,197,3.6);
 const blank=n=>{const g=G([rb(129.6,27,1.4,1.6,BOX,.25),0,0,0],[rect(122,1.6,2.4,BOX),0,14.1],[rect(122,1.6,2.4,BOX),0,-14.1]);for(const s of [-1,1])k.put(g,screw(3.1,STEEL,1.4),s*60,-.3,1.5);return rp('slot'+n.toLowerCase(),ad(g,slot[n],285,Zp),{zoom:9})},bA=blank('A'),bB=blank('B');
 const pw=x=>(x-784)*.6065-65,board=(n,sl,head,b,d)=>{const g=G([rb(129.6,27.4,1.4,.8,BLK,.2),0,0,.2]);for(const s of [-1,1])k.put(g,G([rb(5.6,27.4,9,1,BLK,.4)],[screw(2.4,STEEL,.8),0,9.6,9.2],[screw(2.4,STEEL,.8),0,-9.6,9.2]),s*61.8,0,.2);
  k.put(g,tx(head,2.7,{color:W}),0,10.2,1.9);const hw=head.length*1.02;for(const s of [-1,1])k.put(g,rect(44-hw,.3,.04,WHT),s*(hw+2+(44-hw)/2),10.2,1.85);k.put(g,rect(.3,15,.04,WHT),0,-1,1.85);
  for(const [x,l] of b){k.put(g,G([k.cyl(6.3,.5,BLK)],[bnc(false,13.3)]),pw(x),-.9,1.8);if(l)k.put(g,tx(l,2.7,{color:W}),pw(x),7.2,1.9)}for(const [x,l] of d){k.put(g,dvi(l=='DVI-I'),pw(x),-1,1.8);k.put(g,tx(l,2.7,{color:W}),pw(x),6.2,1.9)}
  if(n=='m7')for(const [p,q] of [[834,860],[924,949]]){const m=(pw(p)+pw(q))/2;k.put(g,tx('OUT',2.5,{color:W}),m,7.4,1.9);for(const s of [-1,1]){k.put(g,rect(3.4,.3,.04,WHT),m+s*5.9,7.4,1.85);k.put(g,rect(.3,1.2,.04,WHT),m+s*7.6,6.8,1.85)}}
  rp(n,ad(g,slot[sl],285,Zp),{zoom:9});k.extra(n,g);k.extra(n,sl=='A'?bA:bB,true)};
 const Y6=[[825,'Y'],[852,'Pb'],[878,'Pr'],[904,'Y'],[930,'Pb'],[956,'Pr']],B4=[[834,'OUT'],[859,'IN'],[924,'OUT'],[949,'IN']];
 board('m1','A','SDI INPUTS',B4,[]);board('m2','A','ANALOG INPUTS',Y6,[]);board('m6','A','COMPOSITE INPUTS',B4,[]);board('m7','A','SDI OUTPUTS',B4.map(([x])=>[x]),[]);
 board('m3','B','DVI INPUTS',[],[[852,'DVI-I'],[932,'DVI-I']]);board('m4','B','ANALOG OUTPUTS',Y6,[]);board('m5','B','DVI / ANALOG OUTPUTS',Y6.slice(0,3),[[932,'DVI-I']]);board('m8','B','DVI INPUTS',[],[[852,'DVI-D'],[932,'DVI-D']]);
};
