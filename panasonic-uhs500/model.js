/* Panasonic AV-UHS500, 3D model.
   Scale: 1 unit = 36 mm. Built in millimetres inside one group that is scaled by 1/36.
   Shape and places are measured on the maker's drawing (AV_UHS500_cad.pdf): the view from above, the rear and the right side.
     XD(cx,cy) turns a point of the view from above into millimetres: x from the middle, D from the rear edge.
     sn(D,n)   turns D into the distance down the sloping panel, for a point that stands n mm above it.
   Colours come from the photos in the maker's catalogue. x to the right as you sit at the unit, y up, z towards you. */
window.UHS_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,skin,rc,plate,rb,rect,holed,G,tx,mix,screw,rj,bnc,hdmi,lz}=t,PI=Math.PI;
 const SHELL=rough('#0c0d0e','shell',{roughness:.88,metalness:0,envMapIntensity:.3}),PAL=mt('#090a0b',{roughness:.85,metalness:0,envMapIntensity:.25}),BOX=mt('#0e0f11',{roughness:.6,metalness:.25,envMapIntensity:.4}),KN=mt('#060607',{roughness:.8,metalness:0,envMapIntensity:.25}),RIM=mt('#050506',{roughness:.95,metalness:0,envMapIntensity:.15}),BLK=mt('#08090a',{roughness:.85,metalness:0,envMapIntensity:.25}),WHT=mt('#e9eceb',{roughness:.6}),W='#e4e7e7',CHR=mt('#c9cdce',{metalness:.9,roughness:.25});
 const M=new T.Group;M.scale.setScalar(1/36);M.position.set(0,-2.2,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z);
 const A=15*PI/180,C=Math.cos(A),S=Math.sin(A),Z0=180;
 /* sloping panel: x right, y away from you, z out of the panel; s = distance from the rear edge */
 const P=new T.Group;P.position.set(0,134,4-Z0);P.rotation.x=-(PI/2-A);M.add(P);
 /* the panel is almost flat: aim the camera from the operator's side, so that the print is the right way up */
 const part=(id,o,p={})=>k.part(id,o,{n:[0,-.24,.97],...p});
 const pp=(o,x,s,z=0)=>k.put(P,o,x,-s,z),cxmm=c=>(c-520)/1.0773,cd=c=>(c-410)/1.0773,sn=(D,n=0)=>(D-4-n*S)/C;
 /* pixel places in my enlarged cuttings of the drawing: a = upper left, b = upper right, c = lower half */
 const CUT={a:[278,404,8.058],b:[495,404,7.303],c:[278,600,4.029]},at=(q,u,v,n=0)=>{const [x,y,f]=CUT[q];return [cxmm(x+u/f),sn(cd(y+v/f),n)]};
 const pin=(o,q,u,v,n=0,z=0)=>{const [x,s]=at(q,u,v,n);return pp(o,x,s,z)};

 /* ================= panel shell ================= */
 const LEN=370.5,BEND=310.6,zp=s=>s>BEND?-(s-BEND)/(LEN-BEND)*6:0;
 const outline=(w,a,b,r,q,n=8)=>{const o=[],arc=(cx,cd,r,s)=>{for(let j=0;j<=n;j++){const e=s+j/n*PI/2;o.push([cx+r*Math.cos(e),cd-r*Math.sin(e)])}},seg=(x,d0,d1)=>{for(const d of [.2,.4,.6,.78,.86,.92])o.push([x,mix(d0,d1,d)])};
  arc(w-r,a+r,r,0);arc(-(w-r),a+r,r,PI/2);seg(-w,a+r,b-q);arc(-(w-q),b-q,q,PI);arc(w-q,b-q,q,PI*1.5);seg(w,b-q,a+r);return o};
 {const row=(l,f)=>l.map(([x,s])=>[x,-s,f(s)]);
  const o0=outline(220,0,LEN,14,8),o1=outline(219,1,LEN-1,13,7),o2=outline(217.8,2.2,LEN-2.2,12,6);
  P.add(skin([row(o1,s=>-17),row(o0,s=>-16.2),row(o0,s=>zp(s)-1.9),row(o1,s=>zp(s)-.6),row(o2,s=>zp(s))],SHELL,{ring:true,lim:.8}));
  const line=(ss,w,m,lift=0)=>{const rows=ss.map(s=>{const e=Math.min(s-2.2,LEN-2.2-s),r=s<180?12:6,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,x=w-ins;return [-x,-x/2,0,x/2,x].map(q=>[q,-s,zp(s)+lift])});P.add(skin(rows,m,{lim:.99}))};
  line([2.2,2.6,3.4,5,8,14.2,150,BEND-1,BEND+1,362,365,367,LEN-2.8,LEN-2.2],217.8,SHELL);
  P.add(skin([[[-219,-1,-17],[219,-1,-17]],[[-219,-(LEN-1),-17],[219,-(LEN-1),-17]]],SHELL,{flip:true}));
  /* seams around the front plate and the palm rest */
  const top=at('b',900,104)[1],mid=at('c',900,542)[1],p0=at('c',900,566)[1],p1=at('c',900,788)[1],gr=mt('#020202');
  const xr=at('b',1890,500)[0],xl=at('a',66,500)[0],xi=at('b',30,300)[0],seam=(w,h,x,s,z)=>pp(rect(w,h,.05,gr),x,s,z);
  seam(xr-xi,.7,(xr+xi)/2,top,.02);seam(.7,mid-top,xr,(mid+top)/2,.02);seam(.7,mid-top,xl,(mid+top)/2,.02);seam(xr-xl,.8,0,mid,.02);
  /* palm rest: fine dots */
  const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,64,64);g.fillStyle='#e8e8e8';for(const [x,y] of [[16,16],[48,48]]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}
  const tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(.22,.22);tex.anisotropy=8;const PM=PAL.clone();PM.bumpMap=tex;PM.bumpScale=.035;
  const sl=Math.atan(6/(LEN-BEND)),pr=new T.Group;P.add(pr);pr.position.set(0,-(p0+p1)/2,zp((p0+p1)/2)+.06);pr.rotation.x=sl;const h=(p1-p0)/Math.cos(sl);pr.add(plate([[-217,-h/2,5],[217,-h/2,5],[217,h/2,1],[-217,h/2,1]],.35,gr,0));k.put(pr,plate([[-216.3,-h/2+.6,5],[216.3,-h/2+.6,5],[216.3,h/2-.6,1],[-216.3,h/2-.6,1]],.5,PM,0),0,0,.02)}

 /* ================= metal box under the panel ================= */
 {const H=D=>134-(D-4)*Math.tan(A)-17/C,poly=[[14,4,1],[322.5,4,1],[342.4,26.7],[342.4,H(342.4)+2],[14,H(14)+2]].map(([d,h,r])=>[d-Z0,h,r||0]),b=k.ext(k.shape(rc(poly)),419,BOX,.4);b.rotation.y=-PI/2;put(b,209.5);
  for(const [x,D] of [[189,34],[-189,34],[126,305],[-126,305]]){const f=k.cyl(5.3,4.6,mt('#0b0b0c',{roughness:.9}),{top:4.8});f.rotation.x=PI/2;put(f,x,4.6,D-Z0)}}

 /* ================= right side: fans and vents ================= */
 {const R=new T.Group;R.rotation.y=PI/2;R.position.set(209.6,0,0);M.add(R);const rp=(o,u,v,z=0)=>k.put(R,o,Z0-(v-280)/4.264,(992-u)/4.27,z),mm=4.27;
  for(const v of [530,795]){const f=G([k.cyl(30.4,.2,DEEP)]),bl=mt('#17181a',{roughness:.6});k.put(f,k.cyl(11,.8,bl),0,0,.2);for(let i=0;i<7;i++){const a=i/7*2*PI,b=k.ext(k.shape([[9,-3],[27,-8],[28,1],[10,4]]),.5,bl,.1);b.rotation.z=a;k.put(f,b,0,0,.2)}
   for(const r of [29,25.6,21.6,17.4,13,9]){const o=k.mesh(new T.TorusGeometry(r,.75,8,72),CHR);k.put(f,o,0,0,2.6)}
   for(const a of [PI/4,-PI/4])for(const q of [-1.7,1.7]){const w=k.box(71-5,1.5,1.5,CHR);w.rotation.z=a;k.put(f,w,-Math.sin(a)*q,Math.cos(a)*q,3.6)}
   for(const x of [-1,1])for(const y of [-1,1])k.put(f,G([k.ring(4,2.6,2.4,CHR)],[screw(2.9,CHR,1.4),0,0,2.6]),x*25.1,y*25.1,1.2);
   part('fan',rp(f,797,v),{n:[0,0,1]})}
  for(const [u,v] of [[705,375],[927,375],[705,950],[927,950],[765,982]])rp(screw(3.1,STEEL,1),u,v,.2);
  const hole=new T.CircleGeometry(1.45,14),hm=mt('#000000',{roughness:1}),ed=new T.RingGeometry(1.45,1.7,14),em=mt('#34373a');const L=[];for(let r=0;r<25;r++)for(let c=Math.floor(r/5);c<8;c++)L.push([782+c*21.4,1032+r*21.35]);
  for(const [g,m,z] of [[hole,hm,.25],[ed,em,.27]]){const I=new T.InstancedMesh(g,m,L.length),q=new T.Matrix4;L.forEach(([u,v],i)=>{q.makeTranslation(Z0-(v-280)/4.264,(992-u)/4.27,z);I.setMatrixAt(i,q)});R.add(I)}}

 /* ================= display housing ================= */
 const F0=[65.6,170],F1=[152,134-(152-4)*Math.tan(A)+.2],FA=Math.atan((F0[1]-F1[1])/(F1[0]-F0[0]));
 {const ph=D=>134-(D-4)*Math.tan(A);const xa=u=>cxmm(278+u/8.058),mid=(xa(160)+xa(1780))/2;
  /* outline rings: rear and front edge, half widths there, corner radius */
  const ring=(wr,wf,a,b,r)=>{const o=[],n=7;for(const [w,d,s,sx,sy] of [[wr,a,0,1,1],[wr,a,PI/2,-1,1],[wf,b,PI,-1,-1],[wf,b,PI*1.5,1,-1]])for(let j=0;j<=n;j++){const e=s+j/n*PI/2;o.push([sx*(w-r)+r*Math.cos(e),d+sy*r-r*Math.sin(e)])}return o};
  const H=D=>D<F0[0]?170:F0[1]-(D-F0[0])*Math.tan(FA);
  const lay=(l,f)=>l.map(([x,D])=>[x+mid,f(D),D-Z0]);
  const dn=ring(93.4,90.3,15.6,156.5,5),r1=ring(91.6,89.6,25,155.6,5),r2=ring(90.6,89,27.5,155,4.6),r3=ring(88.6,88,30.5,153.6,4);
  put(skin([lay(dn,D=>ph(D)-1.5),lay(r1,D=>Math.min(164,H(D)-1.2)),lay(r2,D=>Math.min(168.2,H(D)-.4)),lay(r3,D=>H(D))],SHELL,{ring:true,lim:.78}));
  const rows=[];for(const D of [30.5,31,32,34.5,60,64.4,F0[0],66.8,100,149,151.5,153,153.6]){const e=Math.min(D-30.5,153.6-D),r=4,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,w=mix(88.6,88,(D-30.5)/123)-ins;rows.push([-w,-w/3,w/3,w].map(x=>[x+mid,H(D),D-Z0]))}
  put(skin(rows,SHELL,{lim:.985}));
  const F=new T.Group;F.position.set(mid,F0[1],F0[0]-Z0);F.rotation.x=-(PI/2-FA);M.add(F);const fy=v=>-(cd(404+v/8.058)-F0[0])/Math.cos(FA);
  const y0=fy(628),y1=fy(1388),bw=(xa(1738)-xa(203))/2,q=(e,r)=>[[-bw+e,y1+e,r],[bw-e,y1+e,r],[bw-e,y0-e,r],[-bw+e,y0-e,r]];
  F.add(plate(q(0,4.4),.5,mt('#000000',{roughness:.7}),0));k.put(F,plate(q(.8,3.8),.7,mt('#040405',{roughness:.95,metalness:0,envMapIntensity:.15}),.1),0,0,.05);
  const w=(1637-302)/8.68,a=fy(702),b=fy(1318),sx=(xa(302)+xa(1637))/2-mid,s=k.screen(w,a-b,1200,(g,ww,hh,st)=>UHS.draw(g,ww,hh,st&&st.g?st:{mode:2,g:'Key1'}));
  part('lcd',k.put(F,G([rect(w+.8,a-b+.8,.06,DEEP)],[s,0,0,.1]),sx,(a+b)/2,.95));

  /* memory card slot in the right wall of the housing */
  const sl=new T.Group,wx=xa(1766);sl.position.set(wx,0,0);sl.rotation.y=PI/2;P.add(sl);const cp=(o,s,n,z=0)=>k.put(sl,o,s,n,z);
  /* in this group: x = towards the rear, y = out of the panel after the turn below */
  sl.rotation.set(0,0,0);const m=new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0));sl.quaternion.setFromRotationMatrix(m);
  cp(plate([[-79,.2],[-40.5,.2],[-40.5,23,5],[-79,18.5,4]],1.2,SHELL,.3),0,0,-1);
  const g=G([k.frame(28,10,3.2,1.2,.8,BLK)],[rect(25.4,7.6,.1,DEEP),0,0,.02],[rect(24.6,2.6,.3,mt('#1b1c1e')),0,1.6,.02],[rect(24.6,1.2,.35,STEEL),0,-1.2,.02]);for(let i=0;i<9;i++)k.put(g,rect(1.3,1.6,.3,GOLD),(i-4)*2.5,.1,.2);
  part('card',cp(g,-60.2,11,.2),{n:[0,0,1]});
  for(const [s,l] of [[-44.5,5],[-75.6,5]])cp(plate([[-l/2,1],[l/2,1],[l/2,17.6,1.5],[-l/2,17.6,1.5]],3.4,SHELL,.6),s,0,0);
  part('cardled',cp(G([k.cyl(1.1,.4,mt('#5b5f61',{roughness:.3}))]),-60.2,3.4,.3),{n:[0,0,1]})}

 /* ================= print on the panel ================= */
 const Z=.06,lab=(q,s,u,v,h=2.5,o={})=>pin(tx(s,h*1.25,{color:W,...o}),q,u,v,0,Z),hl=(q,u0,u1,v,th=.45)=>{const a=at(q,u0,v),b=at(q,u1,v);pp(rect(b[0]-a[0],th,.05,WHT),(a[0]+b[0])/2,a[1],.03)};
 {/* two bright lines across the panel */
  const w0=at('b',28,346),w1=at('b',1888,346);pp(rect(w1[0]-w0[0],2.2,.06,WHT),(w0[0]+w1[0])/2,w0[1],.03);const v0=at('c',36,24),v1=at('c',1786,24),v2=at('c',1884,24),v3=at('c',1916,24);pp(rect(v1[0]-v0[0],2.2,.06,WHT),(v0[0]+v1[0])/2,v0[1],.03);pp(rect(v3[0]-v2[0],2.2,.06,WHT),(v2[0]+v3[0])/2,v0[1],.03);
  lab('b','LIVE SWITCHER  AV-UHS500',1566,291,2.5);
  const sec=(q,s,u0,u1,v,gap,c)=>{lab(q,s,c||(u0+u1)/2,v,2.5);const m=c||(u0+u1)/2;hl(q,u0,m-gap,v);hl(q,m+gap,u1,v)};
  sec('b','USER',180,1352,522,40,718);sec('b','DISPLAY',92,360,849,62);sec('b','MENU',422,1352,849,48,883);sec('b','MEMORY / WIPE PATTERN / 10 KEY',92,1352,1430,240,719);
  [['STILL 1',556,1021],['STILL 2',721,1021],['TRIM IN',887,1021],['REC',1052,1021],['CLIP 1',556,1143],['CLIP 2',721,1143],['TRIM OUT',887,1143],['STOP',1052,1143],['<',556,1264],['>',721,1264],['REV',887,1264],['<<',556,1385],['>>',721,1385],['TRIM OFF',887,1385],['PLAY',1052,1385],['Z',1583,496],['ZOOM',1583,523],['X/Y',1583,930],['PAN/TILT',1583,957],['◁',62,533],['SD',140,533]].forEach(([s,u,v])=>lab('b',s,u,v,2.3));
  [['F1',431],['F2',700],['F3',970],['F4',1239],['F5',1508]].forEach(([s,u])=>lab('a',s,u,1583,2.5));
  lab('c','AMBER : FILL / GREEN : SOURCE',302,117,2.4);hl('c',120,185,116);hl('c',420,485,116);for(const u of [120,485]){const [x,s]=at('c',u,111);pp(rect(.45,2.6,.05,WHT),x,s,.03)}
  sec('c','AUX BUS DELEGATION',89,972,133,86,528);lab('c','AUX/DISP SOURCE',1122,127);lab('c','WIPE DIRECTION',1571,127);
  lab('c','AUX',56,190);lab('c','PGM',56,308);lab('c','A',56,324);lab('c','PST',56,442);lab('c','B',56,458);for(let i=0;i<12;i++)lab('c',`${i+1}/${i+13}`,120+91.1*i,382,2.4)}

 /* ================= buttons ================= */
 const sq=(w,h,r)=>k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]])),lines=(g,s,h,z,o)=>{const l=s.split('|'),d=h*1.12;l.forEach((q,i)=>k.put(g,tx(q,h,o),0,((l.length-1)/2-i)*d,z))};
 const glow=(c,e)=>mt(c,{roughness:.85,metalness:0,envMapIntensity:.25,...(e?{emissive:e,emissiveIntensity:.32}:{})});
 const LIT={amber:['#e07a10','#ff8a00'],red:['#d0203a','#e01030'],green:['#1f9a45','#14a040']};
 /* small key: translucent cap with a black name plate */
 const kA=(id,s,u,v,{h=10.4,lit,big}={})=>{const g=G([rb(13.4,h+1,.7,1.1,RIM,.15)]),c=lit?glow(...LIT[lit]):glow('#7d5c47','#3a2010');k.put(g,k.ext(sq(12.1,h-.2,.8),2.5,c,.4),0,0,.5);k.put(g,plate([[-4.9,-h/2+1.5,.4],[4.9,-h/2+1.5,.4],[4.9,h/2-1.9,.4],[-4.9,h/2-1.9,.4]],.15,mt('#050506',{roughness:.95,metalness:0,envMapIntensity:.15}),0),0,0,3.38);lines(g,s,/[^|]{7}/.test(s)?2.2:s.includes('|')||s.length>4?2.75:3.4,3.58,{color:lit=='amber'?'#ffc35c':lit?'#8ff0a4':'#f0c9ae',max:9.2});part(id,pin(g,'b',u,v,1.7,.02),{press:1})};
 /* larger key with print on the cap: peach or violet */
 const kB=(id,s,u,v,{lit,peach,guard}={})=>{const g=G([rb(14.4,13.8,.8,1.2,RIM,.2)]),c=lit?glow(...LIT[lit]):peach?glow('#8a6450','#3a2418'):glow('#726aa6','#4a4290');k.put(g,k.ext(sq(13,12.4,1),peach?2.8:4.4,c,.6),0,0,.5);const z=peach?3.95:5.55;if(s)lines(g,s,s.includes('|')?3.4:s.length>4?3:3.6,z,{color:'#1b1a22'});
  if(guard)k.put(g,k.frame(22.4,22,5.6,3,2.4,BLK),0,0,0);part(id,pin(g,'c',u,v,peach?1.8:2.8,.02),{press:1})};
 /* large key with a round dish */
 const kC=(id,s,u,v,lit)=>{const g=G([rb(20.6,20,.8,1.4,RIM,.2)]),c=lit?glow(...LIT[lit]):glow('#726aa6','#4a4290');k.put(g,k.ext(sq(19.2,18.6,1.6),3.6,c,.7),0,0,.5);k.put(g,lz([[8.4,4.7],[8.2,5.1],[7.6,5.25],[4,5.05],[.001,4.95]],c),0,0,.1);if(s)k.put(g,tx(s,4,{color:'#1b1a22'}),0,0,5.4);part(id,pin(g,'c',u,v,2.8,.02),{press:1})};
 const CX=[144,308,473,639,804,970,1135,1300];
 CX.forEach((u,i)=>kA('user','U'+(i+1),u,430,i==6?{lit:'amber'}:{}));
 [['menumode','MENU|MODE'],['pict','PICT'],['mbkgd','BKGD|CBGD'],['mkey1','KEY1|CKEY'],['mkey2','KEY2|KEY3'],['mdsk','DSK1|DSK2'],['mtime','TIME|CAM'],['mprj','PRJ|SD Card']].forEach(([id,s],i)=>kA(id,s,CX[i],635,i==0||i==1||i==3?{lit:'amber'}:{}));
 [['menuoff','MENU|OFF'],['wfm','WFM|VECT'],['mvmem','VMEM|MACRO'],['mshot','SHOT|EVENT'],['mxpt','XPT|MV'],['min','IN|OUT'],['mconf','CONF|SYS'],['mhold','MENU|HOLD']].forEach(([id,s],i)=>kA(id,s,CX[i],757));
 const RY=[962,1083,1205,1326];
 [['smem','SHOT|MEM'],['emem','EVENT|MEM'],['mmem','MACRO'],['cpmem','CAM|PMEM']].forEach(([id,s],i)=>kA(id,s,144,RY[i],i?{}:{lit:'amber'}));
 [['store','STORE'],['recall','RE|CALL'],['del','DEL'],['edit','EDIT']].forEach(([id,s],i)=>kA(id,s,308,RY[i],i==1?{lit:'amber'}:{}));
 [['k7','7|NEW'],['k8','8|COPY'],['k9','9|PASTE'],['kdsbl','XPT|DSBL'],['k4','4|INS'],['k5','5|DEL'],['k6','6|MOD'],['kpage','−/+|PAGE'],['k1','1|<'],['k2','2|>'],['k3','3|REV'],0,['k0','0/10|<<'],['kdot','.|>>'],['kc','C|UNDO']].forEach((q,i)=>q&&kA(q[0],q[1],[556,721,887,1052][i%4],RY[i>>2]));
 kA('ktake','TAKE|ENTER',1052,1265.5,{h:27});
 [['bpatt','BKGD|PATT'],['kpatt','KEY|PATT'],['vmem','VMEM'],['camcont','CAM|CONT']].forEach(([id,s],i)=>kA(id,s,1300,RY[i]));
 {const [x,s]=at('b',1300,1205,1.7),q=(e,r)=>[[-7.6+e,-6.5+e,r],[7.6-e,-6.5+e,r],[7.6-e,6.5-e,r],[-7.6+e,6.5-e,r]];pp(holed(q(0,1.6),[q(.45,1.3)],.06,WHT),x,s,.03)}
 ['KEY1|F/S','KEY2|F/S','KEY3|F/S','DSK1|F/S','DSK2|F/S','AUX1','AUX2','AUX3','AUX4','DISP|CAM'].forEach((s,i)=>kB(i<3?'kfs':i<5?'dfs':i<9?'aux':'dispcam',s,120+91.15*i,76,{peach:1,lit:i==5?'amber':0}));
 kB('mv12','MV1|MV2',1077,76,{peach:1});kB('pgmpvw','PGM|PVW',1168,76,{peach:1});kB('macro','MACRO',1316,76,{peach:1});kB('nr','N/R',1526,76,{peach:1});kB('rev','R',1617,76,{peach:1});kB('ftb','FTB|ON',1835,78,{guard:1});
 for(let i=0;i<12;i++){const u=120+91.15*i,s=i==11;kB(s?'shift':'auxrow',s?'SHIFT':'',u,190,i==0?{lit:'amber'}:{});kC(s?'shift':'pgmrow',s?'SHIFT':'',u,315,i==1?'red':0);kC(s?'shift':'pstrow',s?'SHIFT':'',u,449,i==2?'green':0)}
 kB('bkgd','BKGD',1270,190,{lit:'amber'});kB('key','KEY',1361,190);kB('mix','MIX',1270,316,{lit:'amber'});kB('wipe','WIPE',1361,316);kC('cut','CUT',1259,449);kC('auto','AUTO',1372,449);
 kB('keyon','KEY1|ON',1743,190);kB('keyon','KEY2|ON',1835,190);kB('keyon','KEY3|ON',1743,316);kB('dskon','DSK1|ON',1835,316);kB('dskon','DSK2|ON',1835,450);
 for(const u of [1270,1361])for(const [s,v] of [['MIX',237],['WIPE',260]]){const on=s=='MIX';part('mwled',pin(G([k.ext(sq(8,3.2,.8),.3,on?glow('#6fae10','#7fd000'):glow('#5c625f'),.1)],[tx(s,2.3,{color:'#141512'}),0,0,.45]),'c',u,v,0,.02))}
 for(const v of [315,450])part('busled',pin(k.ext(sq(7.6,3.2,.8),.5,v==315?glow('#6fae10','#7fd000'):glow('#7d8380'),.1),'c',1470,v,0,.02));
 [['power',437,'POWER',1833],['alarm',491,'ALARM',1833],['link',544,'LINK',1819]].forEach(([id,v,s,u],i)=>{part(id,pin(k.ext(sq(1.5,3.1,.3),.4,i?glow('#5f6664'):glow('#6fae10','#7fd000'),.05),'b',1776,v,0,.02));lab('b',s,u,v,2.3)});

 /* ================= dials ================= */
 const dial=(r,h,n)=>{const s=new T.Shape,c=n*8;for(let i=0;i<=c;i++){const a=i/c*2*PI,q=r-.3*Math.pow(.5+.5*Math.cos(a*n),4);s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}return G([k.cyl(7,.7,RIM)],[k.cyl(r*.8,2.4,KN),0,0,.6],[k.ext(s,h-4.4,KN,.3),0,0,2.8],[lz([[r-.4,h-1.6],[r-.7,h-.8],[r-1.4,h-.3],[r*.6,h],[.001,h+.1]],KN)])};
 [['f1',431],['f25',700],['f25',970],['f25',1239],['f25',1508]].forEach(([id,u])=>part(id,pin(dial(6,14.3,22),'a',u,1499,0,.02),{turn:1}));
 part('z',pin(dial(6,14.5,22),'b',1667,461,0,.02),{turn:1});

 /* ================= positioner ================= */
 {const g=G([k.cyl(23,.3,RIM)],[lz([[23,0],[23,1],[22,1.7],[20.5,2],[17,1.9],[16.4,1.2],[15.8,.9]],BLK)],[lz([[16,1],[14.5,1.2],[12,3.2],[9,4.6],[7.4,5.2],[6.6,6]],mt('#0c0c0d',{roughness:.85}),.95)]);
  const r=6.8,p=[[6.3,5],[6.3,11],[5.6,12.2],[6.6,15],[6.9,17],[6.7,26]];for(let i=0;i<5;i++){const z=26.6+i*1.75;p.push([r-.7,z],[r-.7,z+.35],[r,z+.6],[r,z+1.4])}p.push([r,36],[r-.5,36.6],[r-1.6,36.8],[4.4,36.5],[.001,36.5]);k.put(g,lz(p,KN,.75));part('xy',pin(g,'b',1584,726,0,.02))}

 /* ================= fader lever ================= */
 {const [x,s]=at('c',1572.5,382,3),g=new T.Group,w=37,h=59.4;k.put(g,k.ext(sq(w,h,3),1.2,BLK,.3));
  /* arched cover with a slot */
  const n=24,hh=y=>1.4+5.2*Math.cos(Math.min(1,Math.abs(y)/27)*PI/2),slot=5.7,rows=(x0,x1)=>{const r=[];for(let i=0;i<=n;i++){const y=-27+54*i/n;r.push([[x0,y,hh(y)],[x1,y,hh(y)]])}return r};
  for(const [a,b] of [[-15,-slot],[slot,15]]){g.add(skin(rows(a,b),KN,{lim:.9}));}for(const [q,f] of [[-15,0],[-slot,1],[slot,0],[15,1]]){const r=[];for(let i=0;i<=n;i++){const y=-27+54*i/n;r.push([[q,y,1],[q,y,hh(y)]])}g.add(skin(r,KN,{flip:!!f}))}
  k.put(g,rect(11.4,52,.2,DEEP),0,0,1.4);
  const arm=k.ext(k.shape([[1,-5.7],[44,-5.2],[44,5.2],[1,5.7]]),6.4,KN,.4);arm.rotation.y=-PI/2;k.put(g,arm,3.2,0,0);
  const bar=k.cyl(7.5,48,mt('#b9bdbf',{metalness:.85,roughness:.36}));bar.rotation.y=PI/2;k.put(g,bar,-24,0,44);
  for(const e of [-1,1]){const c=G([k.ring(7.5,5.6,1.2,BLK)],[k.cyl(5.6,.6,BLK)],[screw(3,STEEL,.6),0,0,.5]);c.rotation.y=e*PI/2;k.put(g,c,e*24,0,44)}
  part('fader',pp(g,x,s,.02),{at:[0,0,44]})}

 /* ================= rear panel ================= */
 {const R=new T.Group;R.rotation.y=PI;R.position.set(0,0,14-Z0-.05);M.add(R);const X=u=>(u-969.8)/4.34,Y=v=>(765-v)/4.34,ad=(o,u,v,z=0)=>k.put(R,o,X(u),Y(v),z),N={n:[0,0,1]};
  const box=(s,u0,u1,v0,v1,vt)=>{const h=(v1-v0)/4.34;ad(rect((u1-u0)/4.34,h,.05,WHT),(u0+u1)/2,(v0+v1)/2);ad(tx(s,h*.82,{color:'#101214'}),vt||(u0+u1)/2,(v0+v1)/2,.08)},vl=(u,a,b)=>ad(rect(.3,(b-a)/4.34,.05,WHT),u,(a+b)/2),sm=(s,u,v,h=2.4)=>ad(tx(s,h,{color:W}),u,v,.06),sc=(u,v,r=3.2)=>ad(screw(r,STEEL,1.1),u,v,.1);
  ad(rect(419,111,.02,BOX),969.8,524,-.02);
  box('TALLY/GPI 2',618,805,300,318);box('TALLY/GPI 1',807,997,300,318);box('REF',1067,1205,300,318);box('EXPANSION SLOT B',184,669,386,402);box('EXPANSION SLOT A',679,1165,386,402);box('HDMI OUT',136,334,627,643,282);box('12G SDI OUT',337,699,627,643);box('HDMI IN',701,900,627,643);box('12G SDI IN',902,1468,627,643,1268);box('LAN',1470,1555,627,643);
  for(const [u,a,b] of [[618,318,376],[806,318,376],[997,318,376],[1067,318,376],[1205,318,376],[136,643,716],[336,643,716],[701,643,716],[901,643,716],[1469,643,716],[1555,643,716]])vl(u,a,b);
  /* D-sub 15, female */
  for(const [id,u] of [['gpi2',711],['gpi1',902]]){const q=(s,h)=>[[-11.2*s,-h],[11.2*s,-h],[12.4*s,h],[-12.4*s,h]].map(p=>[...p,1.8]),g=G([rb(38.6,12.4,.7,2,SIL,.1)]);k.put(g,holed(q(1,4.6),[q(.95,4)],5.2,SIL),0,0,.6);k.put(g,plate(q(.93,3.8),4.8,mt('#0d0e0f',{roughness:.6}),.05),0,0,.6);
   for(let i=0;i<15;i++){const a=i<8,j=a?i-3.5:i-11;k.put(g,k.cyl(.6,.05,mt('#000000',{roughness:1}),{seg:12}),j*2.76,a?1.42:-1.42,5.46);k.put(g,k.ring(.72,.58,.04,GOLD),j*2.76,a?1.42:-1.42,5.47)}
   for(const s of [1,-1])k.put(g,G([k.cyl(2.9,5,SIL,{seg:6})],[k.cyl(1.4,.05,DEEP),0,0,5.02]),s*16.6,0,.5);part(id,ad(g,u,346),N)}
  sm('BOOT',1032,319);sm('SV',1021,335,2.2);sm('NM',1045,335,2.2);part('boot',ad(G([k.frame(7,6,1,.8,.6,STEEL)],[rect(5.6,4.6,.1,DEEP),0,0,.02],[k.box(2.4,3.4,1.6,WHT),1.2,0,.8]),1032,356),N);
  const BP=(us,v,id,pl)=>{us.forEach(u=>{part(id,ad(G([k.cyl(6.6,.8,NI,{seg:6})],[bnc(true,13)]),u,v),N)})};
  BP([1101,1171],352,'ref');sc(1136,335,2.3);BP([379,448,518,587,657],691,'sdiout');BP([943,1012,1082,1152,1221,1290,1360,1429],691,'sdiin');
  for(const u of [409,479,548,618,688,973,1043,1112,1182,1252,1321,1391,1460])sc(u,675,2.2);
  [5,4,3,2,1].forEach((n,i)=>sm(String(n),379+i*69.5,657,2.6));[8,7,6,5,4,3,2,1].forEach((n,i)=>sm(String(n),943+i*69.45,657,2.6));
  for(const [id,u,n] of [['hdmiout',183,2],['hdmiout',287,1],['hdmiin',748,2],['hdmiin',852,1]]){part(id,ad(G([rb(18.4,9.2,.5,1,BLK,.1)],[hdmi(15.6,6.4),0,0,.4]),u,697),N);sc(u,659,2.8);sm(String(n),u-28,657,2.6)}
  part('lan',ad(rj(16.6,14,1),1511,684),N);
  /* slots with cover plates */
  {const u0=180,u1=1598,v0=406,v1=600;ad(k.frame((u1-u0)/4.34,(v1-v0)/4.34,1.4,2,1.2,BLK),(u0+u1)/2,(v0+v1)/2);
   [[184,669,'slotb',0],[679,1165,'slota',495],[1175,1593,null,990]].forEach(([a,b,id,o],i)=>{const w=(b-a)/4.34,h=(585-410)/4.34,c=(a+b)/2,m=497.5,g=G([rb(w-1,h,.7,1.2,mt('#111214',{roughness:.55,metalness:.3}),.15)]),q=(ob,u,v,z=.8)=>k.put(g,ob,(u-c)/4.34,(m-v)/4.34,z);
    const s1=i<2?[318+o,535+o]:[1275,1492],s2=i<2?[205+o,648+o]:[1195,1572];for(const u of s1){q(G([k.ring(4.6,4.2,.1,STEEL)],[screw(3.6,STEEL,1.3)]),u,428);q(tx(u==s1[0]?'→':'←',2.6,{color:W}),u+(u==s1[0]?-30:30),428,.86)}
    for(const u of s2){q(G([k.ring(4.6,4.2,.1,STEEL)],[screw(3.6,STEEL,1.3)]),u,521);q(tx('↑',2.6,{color:W}),u,552,.86);q(G([k.ring(1.7,1.3,.05,STEEL)],[k.cyl(1.3,.06,DEEP)]),u,483)}
    q(rect(w-22,1.4,1.6,BLK),c,592,0);const z=ad(g,c,m,.1);if(id)part(id,z,N)});
   for(const u of [218,635,713,1130,1208,1560])sc(u,623,3.2)}
  sc(1633,521,3.2);for(const [u,v] of [[1620,692],[101,692]])ad(G([k.ring(1.7,1.3,.05,STEEL)],[k.cyl(1.3,.06,DEEP)]),u,v);
  {const L=[];for(let r=0;r<6;r++)for(let c=r<4?0:14;c<22;c++)L.push([1347+c*21.7,292+r*21.8]);for(const [g,m,z] of [[new T.CircleGeometry(1.45,14),mt('#000000',{roughness:1}),.06],[new T.RingGeometry(1.45,1.7,14),mt('#3b3e41'),.07]]){const I=new T.InstancedMesh(g,m,L.length),q=new T.Matrix4;L.forEach(([u,v],i)=>{q.makeTranslation(X(u),Y(v),z);I.setMatrixAt(i,q)});R.add(I)}}
  /* ground, switch, mains */
  sm('SIGNAL',1698,440);sm('GND',1698,456);sm('⏚',1698,482,3.4);part('gnd',ad(G([rb(12.2,16.4,.4,6,mt('#d5dcd8',{roughness:.4,metalness:.5}),.1)],[k.cyl(4.3,1.2,STEEL),0,2.6,.4],[screw(3.6,STEEL,2.6),0,2.6,1.4]),1698,532),N);
  sm('POWER',1789,440);sm('ON',1853,469,2.2);sm('OFF',1855,545,2.2);
  {const w=k.ext(k.shape([[-7.5,0],[7.5,0],[7.5,3.4],[0,1.6],[-7.5,1.3]]),9.6,BLK,.3);w.rotation.set(PI/2,PI/2,0,'ZYX');const g=G([rb(21.6,24.8,1.4,1,BLK,.3)],[k.frame(16,20,2.2,1.4,.8,KN),0,0,.8]),r=new T.Group;const f=k.ext(k.shape([[-8.6,0],[8.6,0],[8.6,2.2],[0,1.4],[-8.6,3.8]]),10.4,mt('#141517',{roughness:.4}),.2);f.rotation.set(PI/2,-PI/2,0,'YXZ');r.add(f);k.put(g,r,5.2,0,1);k.put(g,tx('I',2.6,{color:W}),0,6.4,4.4);k.put(g,tx('O',2.6,{color:W}),0,-6.4,3.2);part('psw',ad(g,1790,506),N)}
  sm('AC IN  ~',1746,577);
  {const q=(e)=>[[-13.4+e,-9+e,2],[13.4-e,-9+e,2],[13.4-e,4,1],[8.4,9.4-e,1],[-8.4,9.4-e,1],[-13.4+e,4,1]],g=G([plate([[-17,-12,4],[17,-12,4],[17,12,4],[-17,12,4]],1.6,BLK,.3)]);
   for(const s of [-1,1])k.put(g,G([k.cyl(5,1.4,BLK)],[screw(3.6,STEEL,1.6),0,0,1.4]),s*20,.5,0);k.put(g,holed(q(0),[q(1.6)],3.4,BLK),0,0,1.4);k.put(g,plate(q(1.5),.2,DEEP,0),0,0,1.5);for(const [x,y] of [[0,2.4],[-7,-1.6],[7,-1.6]])k.put(g,k.box(2,4,3.6,STEEL),x,y,3);
   /* wire clamp for the mains plug */
   const w=t.tube([[-16.6,.5,3],[-16.4,-3,9],[-15.4,-14,12],[-14.6,-25,13],[-11,-27.6,13],[11,-27.6,13],[14.6,-25,13],[15.4,-14,12],[16.4,-3,9],[16.6,.5,3]],.9,CHR,.2,120);k.put(g,w);part('ac',ad(g,1746,640),N)}}
};
