/* Datavideo SE-650 in 3D. All numbers are millimetres, scale 1/40 unit per mm.
   Outside: 399.7 x 249.51 x 72.12 mm, feet 10 mm (manual, page 57). Side profile, buttons and rear parts were measured in the drawings on pages 57, 11 and 9.
   Colours: photos of the device. X = from the middle, D = distance from the front edge, H = height above the bottom plate. */
function buildSE650(k){
 const s=1/40,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,u(-26),0),DD=249.5,Z=d=>DD/2-d;
 const HOLE=new T.MeshBasicMaterial({color:'#020203',toneMapped:false}),dk=(c,r=.78,f=.12)=>{const m=P.dark(c,r,{reflectivity:f,envMapIntensity:.45});m.color.convertSRGBToLinear();return m};
 const BODY=dk('#1b1c20'),HOOD=dk('#1b1c20'),REAR=dk('#34363e',.8,.1),AUD=dk('#16191b'),SEAM=k.mat('#0c0d10',{roughness:1,metalness:0}),BLK=dk('#101114',.7),STEEL=k.mat('#c9ccce',{metalness:.85,roughness:.34}),CAP=k.mat('#76787b',{roughness:.6,metalness:0}),KEY=dk('#0a0a0c',.8,.06);
 const col=c=>new T.Color(c).convertSRGBToLinear(),on=[];k.screens.push(S=>on.forEach(f=>f(S||{})));
 const lerp=(L,d)=>{for(let i=1;i<L.length;i++)if(d<=L[i][0]){const [a,b]=L[i-1],[c,e]=L[i];return b+(e-b)*(d-a)/(c-a)}return L[L.length-1][1]};
 const SL=.0888,A=Math.atan(SL),HP=d=>30.3+(d-41.7)*SL;
 const FR=[[0,16.3],[7,20.2],[14,23.4],[22,26.3],[31,28.7],[41.7,30.3]],BK=[[202.8,44.6],[208,45.3],[213.7,45.8],[225,44.9],[244.2,41]],H=d=>d<41.7?lerp(FR,d):d<202.8?HP(d):lerp(BK,d);
 const geo=(v,id,m,n)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(id);if(n)g.setAttribute('normal',new T.Float32BufferAttribute(n,3));else g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};

 /* ---------- body: straight lines from the front edge to the rear edge, height from the side view ---------- */
 const hw=d=>199.85-13.5*Math.max(0,d-42.6)/206.9,R=20,cols=[];
 for(let i=0;i<=10;i++){const a=Math.PI-i/10*Math.PI/2;cols.push([-199.85+R+Math.cos(a)*R,R-Math.sin(a)*R])}
 /* recess in the front edge, 13 mm deep */
 const ease=t=>t*t*(3-2*t);for(const x of [-150,-125,-100])cols.push([x,0]);for(let i=0;i<=10;i++)cols.push([-77+i*2.3,13*ease(i/10)]);for(const x of [-30,0,30])cols.push([x,13]);for(let i=10;i>=0;i--)cols.push([77-i*2.3,13*ease(i/10)]);for(const x of [100,125,150])cols.push([x,0]);
 for(let i=0;i<=10;i++){const a=Math.PI/2-i/10*Math.PI/2;cols.push([199.85-R+Math.cos(a)*R,R-Math.sin(a)*R])}
 const rows=[0,.012,.03,.055,.085,.12,.16,.3,.5,.7,.82,.85,.87,.92,1],E=1.6;
 const pt=(c,t)=>{const x0=cols[c][0],f=cols[c][1],d=f+(244.2-f)*t,w=hw(d)/199.85;return [x0*w,d]};
 /* outline: left side from rear to front, front, right side to the rear */
 const line=[];for(let j=rows.length-1;j>0;j--)line.push([...pt(0,rows[j]),0,j]);cols.forEach((_,c)=>line.push([...pt(c,0),c,0]));for(let j=1;j<rows.length;j++)line.push([...pt(cols.length-1,rows[j]),cols.length-1,j]);
 const nrm=line.map((p,i)=>{const a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return [y/l,-x/l]});
 const inset=line.map((p,i)=>[p[0]-nrm[i][0]*E,p[1]-nrm[i][1]*E]),key={};line.forEach((p,i)=>key[p[2]+'_'+p[3]]=i);
 {const v=[],id=[];cols.forEach((_,c)=>rows.forEach((t,j)=>{let [x,d]=pt(c,t);const q=key[c+'_'+j];if(q!=null)[x,d]=inset[q];else if(c==0||c==cols.length-1){}v.push(u(x),u(H(Math.min(244.2,d))),u(Z(d)))}));const n=rows.length;for(let c=0;c<cols.length-1;c++)for(let j=0;j<n-1;j++){const a=c*n+j;id.push(a,a+n,a+1,a+1,a+n,a+n+1)}root.add(geo(v,id,BODY));
  const w=[],wi=[],m=7;line.forEach((p,i)=>{const h=H(p[1]);for(let j=0;j<m;j++){const a=Math.min(j,4)/4*Math.PI/2,o=j<5?E*(1-Math.sin(a)):0,out=j<5?0:1.2*Math.max(0,p[1]-42)/200*(j-4);w.push(u(p[0]-nrm[i][0]*o+Math.sign(p[0])*out),u(j<5?h-E*(1-Math.cos(a)):j==5?h*.5+2:4),u(Z(p[1]-nrm[i][1]*o)))}});for(let i=0;i<line.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j;wi.push(a,a+1,a+m,a+m,a+1,a+m+1)}root.add(geo(w,wi,BODY));
  /* bottom plate, 4 mm, a little smaller */
  const base=k.ext(new T.Shape(line.map((p,i)=>new T.Vector2(u(p[0]-nrm[i][0]*4),u(p[1]-nrm[i][1]*4-DD/2)))),u(4),BODY,u(.2));base.rotation.x=-Math.PI/2;root.add(base);const lid=k.ext(new T.Shape(line.map(p=>new T.Vector2(u(p[0]),u(p[1]-DD/2)))),u(.6),BODY,0);lid.rotation.x=-Math.PI/2;lid.position.y=u(4);root.add(lid);
  /* seams: across at the front lip, down both sides, and along the sides */
  const tube=(pts,r=.28)=>{const o=k.cable(pts.map(p=>[u(p[0]),u(p[1]),u(p[2])]),u(r),SEAM);o.castShadow=false;root.add(o)};tube([[-198.8,HP(42.6)-1,Z(42.6)],[-196,HP(42.6)-.1,Z(42.6)],[0,HP(42.6)-.1,Z(42.6)],[196,HP(42.6)-.1,Z(42.6)],[198.8,HP(42.6)-1,Z(42.6)]]);
  for(const q of [-1,1]){tube([[q*199.7,29,Z(42.6)],[q*199.8,16,Z(42.6)],[q*199.9,4.5,Z(42.6)]]);tube([[q*199.8,16.6,Z(44)],[q*193.6,19.8,Z(148)],[q*188,22.6,Z(243)]])}}
 const RT=Math.atan(8.5/60.5),bf=k.face(root,'bottom');for(const x of [-160,160])for(const d of [37.6,218])put(bf,cy(12.6,10,k.mat('#0d0e10',{roughness:.95,metalness:0}),{top:11.5}),x,-Z(d),0);

 /* ---------- hood over the rear part, with a cut-out for the button panels ---------- */
 const PR=[[152.8,41.4],[158,42],[163,42.9],[168.7,44.2],[174,46.1],[180,48.8],[184.7,51.4],[190,55],[195,58.5],[199.3,61.9],[204,65.9],[207.5,68.9],[210,70.6],[212.5,71.7],[215.3,72.1],[220,71.6],[228,70.1],[234.3,68.9],[237.6,68],[239.6,66.6],[240.6,64.6],[241,62.8]],HW=178.97,XL=-164.5,XR=121.5;
 const N=PR.map((p,i)=>{const a=PR[Math.max(0,i-1)],b=PR[Math.min(PR.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return [-y/l,x/l]});
 const cut=PR.findIndex(p=>p[0]>172),strip=(st,i0)=>{const v=[],n=[],id=[],pr=i0?[[172,45.4],...PR.slice(i0)]:PR,nn=i0?[N[i0],...N.slice(i0)]:N,m=pr.length;st.forEach(([x,o,nx,nz])=>pr.forEach((p,i)=>{v.push(u(x),u(p[1]-nn[i][1]*o),u(Z(p[0]-nn[i][0]*o)));n.push(nx,nn[i][1]*nz,-nn[i][0]*nz)}));for(let c=0;c<st.length-1;c++)for(let i=0;i<m-1;i++){const a=c*m+i;id.push(a,a+m,a+1,a+1,a+m,a+m+1)}const o=geo(v,id,HOOD,n);root.add(o)};
 const rd=q=>Array.from({length:6},(_,i)=>{const a=i/5*Math.PI/2,r=3;return [q*(HW-r+r*Math.sin(a)),r*(1-Math.cos(a)),q*Math.sin(a),Math.cos(a)]}),lf=rd(-1).reverse(),rt=rd(1);strip([...lf,[XL,0,0,1]]);strip([[XL,0,0,1],[XR,0,0,1]],cut);strip([[XR,0,0,1],...rt]);
 const side=(x,q)=>{const o=k.ext(new T.Shape([...PR.map((p,i)=>[p[0]-N[i][0]*3,p[1]-N[i][1]*3]),[243,40],[152.8,38]].map(p=>new T.Vector2(u(p[0]-DD/2),u(p[1])))),u(.5),HOOD,0);o.rotation.y=Math.PI/2;o.position.x=u(x-(q>0?.5:0));root.add(o)};side(HW,1);side(-HW,-1);
 /* walls of the cut-out */
 {const w=PR.filter(p=>p[0]<172).concat([[172,45.4],[172,41],[152.8,39.5]]);for(const [x,q] of [[XL,-1],[XR,1]]){const o=k.ext(new T.Shape(w.map(p=>new T.Vector2(u(p[0]-DD/2),u(p[1])))),u(1.2),HOOD,0);o.rotation.y=Math.PI/2;o.position.x=u(q<0?x-1.2:x);root.add(o)}const f=bx(XR-XL,5,1.2,HOOD);f.position.set(u((XL+XR)/2),u(42.9),u(Z(172.6)));root.add(f);for(const [a,b] of [[-HW,XL],[XR,HW]]){const e=bx(b-a-(a<0?0:.4),2.4,1,HOOD);e.position.set(u((a+b)/2),u(40.2),u(Z(153.3)));root.add(e)}}

 /* ---------- control surface, tilted 5 degrees. q(tx,ty) = position in the drawing on page 11 (340 dpi) ---------- */
 const top=k.group(root,0,u(HP(100)),u(Z(100)));top.rotation.x=-Math.PI/2+A;const PX=5.827,X=t=>(t-1213.1)/PX,Y=t=>(152.4-(t-756)/PX-100)/Math.cos(A),tp=(o,tx,ty,z=0)=>put(top,o,X(tx),Y(ty),z);
 const seam=(x0,y0,x1,y1,w=.6)=>{const o=bx(Math.abs(X(x1)-X(x0))+w,Math.abs(Y(y1)-Y(y0))+w,.08,SEAM);o.castShadow=false;tp(o,(x0+x1)/2,(y0+y1)/2,.03)};
 const yF=1398,yT=642;/* seam at the lip, front wall of the hood */
 {const a=rb(X(888)-X(259),Y(850)-Y(yF)-.8,.5,.3,AUD,.1);tp(a,573.5,(850+yF)/2,-.38);const b=rb(X(888)-X(259),Y(yT)-Y(840)-.4,.5,.3,AUD,.1);tp(b,573.5,(840+yT)/2,-.38)}
 seam(256,yT,256,yF);seam(891,yT,891,yF);seam(1922,yT+20,1922,yF);seam(256,845,891,845);

 /* ---------- printing ---------- */
 const INK='#d9dbdd',tx=(g,t,x,y,h,o={})=>{g.save();g.fillStyle=o.c||INK;g.font=`${o.b||700} ${h/.72}px "Barlow",Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);const m=g.measureText(t).width;g.scale(o.w?o.w/m:1.3,1);g.fillText(t,0,0);g.restore()};
 const sheet=(f,w,h,z,cx,cy_,draw)=>{const q=8,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2})));o.raycast=()=>{};put(f,o,cx,cy_,z);let cur;k.screens.push(S=>cur=S||cur);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.strokeStyle=g.fillStyle=INK;draw(g);t.needsUpdate=true;k.screens.forEach(f=>f(cur))};go();document.fonts?.load?.('700 44px Barlow').then(go)};
 {const y0=yT,y1=yF,w=X(2300)-X(250),h=Y(y0)-Y(y1);sheet(top,w,h,.16,(X(250)+X(2300))/2,(Y(y0)+Y(y1))/2,g=>{const x=t=>(t-250)/PX,y=t=>(t-y0)/PX,t=(q,a,b,hh=1.55,o)=>tx(g,q,x(a),y(b),hh,o),ln=(a,b,c,d,w=.32)=>{g.lineWidth=w;g.beginPath();g.moveTo(x(a),y(b));g.lineTo(x(c),y(d));g.stroke()};
  /* sound part */
  t('LEFT',434,713,1.4);t('RIGHT',438,772,1.4);g.fillStyle=INK;g.fillRect(x(418),y(735),x(700)-x(418),17/PX);tx(g,'dBV',x(434),y(743.5),1.5,{c:'#16181b',w:4.6});g.fillStyle='#16181b';g.fillRect(x(451),y(736),.3,15/PX);['-20','-10','-8','-4','0','+4','+8','+10'].forEach((q,i)=>tx(g,q,x(471+i*29.6),y(743.5),1.5,{c:'#16181b'}));
  t('MIN',750,819,1.4);t('MAX',846,819,1.4);t('VOL',797,824,1.6);g.fillStyle=INK;for(let i=0;i<=32;i++){const a=(135+i*270/32)*Math.PI/180;g.beginPath();g.arc(x(797)+Math.cos(a)*11.7,y(748)+Math.sin(a)*11.7,i%32?.3:.55,0,7);g.fill()}
  g.lineWidth=.45;g.beginPath();g.arc(x(356),y(816),1.6,Math.PI,0);g.stroke();for(const q of [-1,1])g.fillRect(x(356)+q*1.6-.45,y(816)-.2,.9,1.9);
  const mk=[['MAX',953],['+12',978],['+9',1009],['+6',1030],['+3',1045],['0',1065],['-3',1092],['-6',1113],['-12',1143],['-18',1172],['-36',1199],['MIN',1216]];mk.forEach(([q,b])=>{tx(g,q,x(306),y(b),1.25,{a:'right'});for(const [a,c] of [[308,319],[411,424],[515,528],[620,633],[724,737]])ln(a,b,c,b,q=='0'?.9:.28)});t('dB',294,1235,1.5);
  [['0',953],['-3',1003],['-6',1025],['-9',1042],['-12',1059],['-15',1086],['-18',1106],['-24',1135],['-30',1166],['-48',1195],['MIN',1216]].forEach(([q,b])=>{ln(829,b,838,b);tx(g,q,x(840),y(b),1.25,{a:'left'})});t('MAX',849,939,1.25);t('dB',853,1235,1.5);t('IN',874,897,1.25);t('OUT',868,1276,1.25);t('FADE',866,1289,1.25);
  for(let i=0;i<20;i++){const q=1-i/20;g.fillStyle=INK;g.fillRect(x(874)-.3-1*q,y(909+i*17.5),.6+2*q,1.5)}
  ['MIC 1','MIC 2','AUX','DIGITAL','MASTER'].forEach((q,i)=>t(q,365+i*104,1377,1.5));
  /* groups of buttons */
  const br=(a,b,yy,d,name,nx,w)=>{g.lineWidth=.3;const r=2;g.beginPath();g.moveTo(x(a),y(yy+d*24));g.lineTo(x(a),y(yy)+d*r);g.quadraticCurveTo(x(a),y(yy),x(a)+r,y(yy));g.lineTo(x(nx)-w/2-1,y(yy));g.moveTo(x(nx)+w/2+1,y(yy));g.lineTo(x(b)-r,y(yy));g.quadraticCurveTo(x(b),y(yy),x(b),y(yy)+d*r);g.lineTo(x(b),y(yy+d*24));g.stroke();tx(g,name,x(nx),y(yy),1.6,{w})};
  br(1224,1582,705,1,'WIPE',1402,8.6);br(1224,1582,821,1,'TRANSITION',1403,21.5);br(1224,1700,949,1,'USER MEMORY',1519,26.5);br(948,1878,1074,1,'PROGRAM',1414,18);br(948,1878,1336,-1,'PREVIEW',1414,16.6);ln(950,1206,1870,1206);
  g.lineWidth=.3;br(1637,1878,705,1,'PIP',1699,5.8);g.clearRect(x(1782),y(695),x(1850)-x(1782),20/PX);tx(g,'KEYER',x(1816),y(705),1.6,{w:11.6});
  g.fillStyle='#8e9194';for(const [a,b,c,d] of [[1065,790,1077,828],[1693,808,1704,846],[1809,808,1820,846],[1170,994,1238,1005]])g.fillRect(x(a),y(b),x(c)-x(a),(d-b)/PX);ln(1344,966,1344,1036,.25)})}

 /* ---------- lit buttons ---------- */
 const lit=(m,f,c0)=>on.push(S=>{const c=f(S);m.color.copy(col(c||c0))});
 const icon=n=>{const g=new T.Group,W=P.flat(new T.Mesh(new T.PlaneGeometry(u(5.6),u(5.2)),new T.MeshBasicMaterial({color:'#fff',toneMapped:false}))),K=P.flat(new T.Mesh(new T.PlaneGeometry(u(n?4.6:2),u(n?2:4.4)),new T.MeshBasicMaterial({color:col('#111214'),toneMapped:false})));g.add(W);put(g,K,n?0:-1.4,n?1.2:0,.02);g.userData.w=W;return g};
 const btn=(id,part,t,a,b,w,h,hs,f)=>{const g=new T.Group;tp(rb(w+2.4,h+2.2,.08,2.2,HOLE),a,b,.08);const cap=k.rbox(u(w),u(h),u(3.4),u(1.5),CAP.clone(),u(.8));g.add(cap);const fc=rb(w*.76,h*.7,.12,.5,KEY,.03);put(g,fc,0,.1,3.35);let ink;
  if(t===0||t===1){const o=icon(t);put(g,o,0,.1,3.5);ink=o.userData.w}else{ink=P.text(t,hs,{color:'#fff'});ink.scale.x=1.2;put(g,ink,0,.1,3.52)}
  tp(g,a,b,0);k.part(part,g,{press:1});const cm=cap.material,z=g.position.z;on.push(S=>{const c=f(S);cap.material.color.copy(col(c=='r'?'#a01018':c=='g'?'#0a8030':'#76787b'));cap.material.emissive.copy(col(c=='r'?'#a80c18':c=='g'?'#0a9a38':'#000'));ink.material.color.copy(col(c=='r'?'#ffb3b5':c=='g'?'#9dffb9':'#f0f0f0'))});return g};
 const SM_=[13.4,18.2],o=S=>S.on||{},fl=(id,a)=>S=>o(S)[a]?'r':0;
 const small=(id,part,t,a,b,f,hs=2)=>btn(id,part,t,a,b,15.6,10.9,hs,f);
 small('menu','menu','MENU',1071,756,S=>S.menu?'r':0);small('w1','wsel',0,1286,756,S=>S.wn==1?'r':0);small('w2','wsel',1,1402,756,S=>S.wn==2?'r':0);small('rev','rev','REV',1518,756,fl('','rev'));
 small('bg','bg','TRANS\nBG',1286,872,fl('','bg'),1.75);small('mix','mix','MIX',1402,872,S=>S.tr=='MIX'||S.tr=='Clip'?'r':0);small('wipe','wipe','WIPE',1518,872,S=>S.tr=='WIPE'||S.tr=='Clip'?'r':0);
 small('ppg','pip','PGM',1699,779,fl('','ppg'));small('kpg','keyer','PGM',1815,779,fl('','kpg'));small('ppv','pip','PVW',1699,872,fl('','ppv'));small('kpv','keyer','PVW',1815,872,fl('','kpv'));
 small('reset','reset','RESET',1286,1000,()=>0,1.8);[1402,1518,1635].forEach((a,i)=>small('u'+(i+1),'user','USER\n'+(i+1),a,1000,S=>S.user==i+1?'r':0,1.75));small('logo','logo','LOGO\nON/OFF',1815,1000,fl('','logo'),1.6);
 const NM=['BKG','1','2','3','4','STILL'];for(const [r,b,c] of [['p',1141,'r'],['q',1269,'g']])NM.forEach((t,i)=>btn(r+i,r=='p'?'pgm':'pvw',t,1022+i*156.4,b,18.4,15.2,i%5?4.3:2.3,S=>(r=='p'?S.pgm:S.pst)==i?c:0));
 btn('cut','cut','CUT',2031,1270,18.4,15.2,2.6,S=>S.push=='cut'?'r':0);btn('auto','auto','AUTO',2189,1270,18.4,15.2,2.6,S=>S.push=='auto'?'r':0);
 /* round pad */
 {const well=cy(20.6,.1,HOLE);tp(well,1071,941,.06);const e=new T.Group;e.add(cy(8.4,3.4,CAP,{top:7.9}));put(e,cy(6.9,.12,KEY),0,0,3.35);const t=P.text('ENTER',1.9,{color:'#f0f0f0'});t.scale.x=1.2;put(e,t,0,0,3.5);tp(e,1071,941,0);k.part('enter',e,{press:1});
  tp(cy(9.9,.5,BODY),1071,941,.05);
  for(let i=0;i<4;i++){const arc=(r0,r1,w,n=14)=>{const q=[];for(let j=0;j<=n;j++){const a=-w+2*w*j/n;q.push([Math.sin(a)*r1,Math.cos(a)*r1])}for(let j=n;j>=0;j--){const a=-w+2*w*j/n;q.push([Math.sin(a)*r0,Math.cos(a)*r0])}return q.reverse()},g=new T.Group;g.add(k.ext(P.shape(arc(11,19.6,.6)),u(3.4),CAP,u(.7)));put(g,pl(arc(12.7,18,.5),.12,KEY),0,0,3.35);const m=P.flat(new T.Mesh(new T.ShapeGeometry(k.shape([[-1.7,-1.2],[1.7,-1.2],[0,1.6]].map(p=>p.map(u)))),new T.MeshBasicMaterial({color:col('#f0f0f0'),toneMapped:false})));put(g,m,0,15.2,3.5);g.rotation.z=-i*Math.PI/2;tp(g,1071,941,0);k.part('arrows',g,{at:[0,u(15),u(5)]})}}

 /* ---------- sound: headphone socket, level lights, knob, faders ---------- */
 {const g=new T.Group;g.add(rg(8,6.6,.5,BLK));g.add(cy(6.6,.1,k.mat('#0c0d0f')));put(g,rg(3.4,1.8,.9,k.mat('#303236',{metalness:.5,roughness:.4})),0,0,.1);put(g,cy(1.8,.06,HOLE),0,0,.12);tp(g,356,748,.1);k.part('phones',g)}
 [713,772].forEach((b,r)=>{for(let i=0;i<8;i++){const g=new T.Group,c=i<5?'#28e060':i<7?'#ffc61e':'#ff3333',m=new T.MeshBasicMaterial({color:'#fff',toneMapped:false}),o=P.flat(new T.Mesh(new T.SphereGeometry(u(1.35),20,10),m));o.scale.z=.6;g.add(o);tp(g,474+i*29.4,b,.2);k.part('meter',g);const d=i<5?'#164a28':i<7?'#5a4a12':'#571616';on.push(S=>o.material.color.copy(col((S.vu||0)>i?c:d)))}});
 {const g=new T.Group,m=k.mat('#262a3a',{roughness:.5,metalness:0});g.add(cy(9,2.2,m,{top:8.6}));put(g,cy(8.2,8,m,{top:7}),0,0,2);put(g,rb(4.6,16.4,5,1.6,m,.4),0,0,7.4);const l=bx(1.1,7,.12,new T.MeshBasicMaterial({color:col('#ff4438'),toneMapped:false}));put(g,l,0,4.4,12.35);tp(g,797,748,.1);k.part('vol',g,{turn:1,at:[0,0,u(12)]});on.push(S=>g.rotation.z=-((S.hp??.5)-.5)*4.7)}
 const FC=dk('#55554f',.8,.08);['mic1','mic2','aux','digital','master'].forEach((id,i)=>{const a=365+i*104.3,c=(862+1366)/2;const fr=k.frame(u(15.4),u(86),u(.7),u(1),u(1.4),BLK);tp(fr,a,1111,.02);tp(rb(13.6,84,.05,.8,k.mat('#15171a',{roughness:.9})),a,1111,.1);tp(rb(4.2,66,.05,.5,HOLE),a,1083,.16);
  const g=new T.Group,sh=[[-12.2,2],[-12.2,9.5],[-10.4,10.6],[-1.2,8.2],[-.6,7.4],[.6,7.4],[1.2,8.2],[10.4,10.6],[12.2,9.5],[12.2,2]],o=k.ext(new T.Shape(sh.map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(13.6),FC,u(.35));o.rotation.set(Math.PI/2,Math.PI/2,0);o.position.x=u(-6.8);g.add(o);put(g,bx(2.6,9,5,BLK),0,0,-2);for(const q of [-1,1])for(let j=0;j<4;j++)put(g,bx(13.2,.35,.3,BLK),0,q*(2.6+j*2.3),8.55+j*.6);tp(g,a,1065,0);k.part(id,g,{at:[0,0,u(10)]});on.push(S=>{const f=(S.aud||[.57,.57,.57,.57,.57])[i];g.position.y=u(Y(1216+(953-1216)*f))})});

 /* ---------- T-bar: arched cover with a slot, turning arm, silver handle ---------- */
 {const c=107,hc=4.2,R0=42.8,arch=[];for(let i=0;i<=24;i++){const d=79.5+i/24*55;arch.push([d,hc+Math.sqrt(R0*R0-(d-c)**2)])}arch.push([134.5,30],[79.5,30]);const mid=X(1420+683),strip=(x,w,pts,m)=>{const o=k.ext(new T.Shape(pts.map(p=>new T.Vector2(u(p[0]-DD/2),u(p[1])))),u(w),m,u(.2));o.rotation.y=Math.PI/2;o.position.x=u(x);root.add(o);return o},CV=dk('#202228',.7);
  strip(mid-10.3,7.7,arch,CV);strip(mid+2.6,7.7,arch,CV);const end=(a,b)=>arch.slice(0,25).filter(p=>p[0]>=a&&p[0]<=b).concat([[b,30],[a,30]]);strip(mid-2.8,5.6,end(79.5,88),CV);strip(mid-2.8,5.6,end(126,134.5),CV);
  const bar=k.group(root,u(mid),u(hc),u(Z(c))),g=new T.Group,lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o},AL=k.mat('#84878b',{metalness:.85,roughness:.36,side:T.DoubleSide});
  for(const q of [-1,1])g.add(lt([[0,1],[9.6,1],[9.8,1.6],[8.6,23.4],[7.8,24.8],[6,25.1],[0,25.1]].map(([r,x])=>[r,q*x]),AL));g.add(lt([[0,-1.2],[9.9,-1.2],[9.9,1.2],[0,1.2]],k.mat('#7d8288',{metalness:.8,roughness:.3})));g.position.y=u(56.6);bar.add(g);const arm=pl([[-3.4,20],[3.4,20],[6,52],[-6,52]],2.4,STEEL,.2);arm.rotation.y=Math.PI/2;arm.position.set(u(-1.2),0,0);bar.add(arm);k.part('tbar',bar,{at:[0,u(62),0]});on.push(S=>bar.rotation.x=.293*(2*(S.bar||0)-1))}

 /* ---------- name on the hood ---------- */
 {const i=PR.findIndex(p=>p[0]>188),d=189,h=54.3,a=Math.atan2(61.9-48.8,199.3-180),f=k.group(root,0,u(h),u(Z(d)));f.rotation.x=-Math.PI/2+a;sheet(f,340,9,.5,0,0,g=>{tx(g,'datavideo',46,4.6,4.6,{w:40.5});g.fillStyle='#6fb0dd';g.fillRect(244.5,3,26.2,4.6);tx(g,'SE-650',257.6,5.3,2.5,{w:17.6,c:'#1d2128'});tx(g,'DIGITAL VIDEO SWITCHER',302.6,5.3,2.4,{w:58})})}

 /* ---------- rear, tilted 8 degrees. r(px,py) = position in the drawing on page 9 ---------- */
 const re=k.group(root,0,u(4),u(Z(249.5)));re.rotation.set(-RT,Math.PI,0,'YXZ');const C=1/Math.cos(RT),rx=p=>(p-699.5)/2.95,ry=p=>((520-p)/2.95-4)*C,rp=(o,a,b,z=0)=>put(re,o,rx(a),ry(b),z);
 re.add(pl([[-187.4,0],[187.4,0],[185.2,20],[184.8,34],[179,38],[179,59],[-179,59],[-179,38],[-184.8,34],[-185.2,20]],2.4,REAR,.2));re.children[0].position.z=u(-2.3);
 put(re,rb(114,20.4,.7,.6,BLK,.1),rx(350),ry(460),.02);
 const slot=(a)=>{const g=new T.Group;g.add(rb(1.8,11.6,.05,.9,HOLE));rp(g,a,372,.12);k.part('vents',g)};for(let i=0;i<12;i++)slot(211+i*14.74);for(let i=0;i<24;i++)slot(848+i*14.74);
 sheet(re,376,60,.8,0,30,g=>{const x=p=>rx(p)+188,y=p=>60-ry(p),t=(q,a,b,h=1.75,o)=>tx(g,q,x(a),y(b),h,o),clr=(a,b,w)=>g.clearRect(x(a)-w/2,y(b)-1.4,w,2.8);g.lineWidth=.35;const box=(a,b,c,d)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(d)-y(b),1.2);g.stroke()},ln=(a,b,c,d,w=.35)=>{g.lineWidth=w;g.beginPath();g.moveTo(x(a),y(b));g.lineTo(x(c),y(d));g.stroke()};
  box(182,404,455,505);box(909,391,1100,503);g.beginPath();g.moveTo(x(465),y(404));g.lineTo(x(527),y(404));g.quadraticCurveTo(x(531),y(404),x(531),y(408));g.lineTo(x(531),y(437));g.lineTo(x(665),y(437));g.quadraticCurveTo(x(669),y(437),x(669),y(441));g.lineTo(x(669),y(501));g.quadraticCurveTo(x(669),y(505),x(665),y(505));g.lineTo(x(465),y(505));g.quadraticCurveTo(x(461),y(505),x(461),y(501));g.lineTo(x(461),y(408));g.quadraticCurveTo(x(461),y(404),x(465),y(404));g.stroke();ln(1002,391,1002,503);ln(1051,391,1051,503);
  clr(322,505,19);t('VIDEO IN',322,505,1.75,{w:15.6});clr(564,505,23);t('VIDEO OUT',564,505,1.75,{w:19.6});clr(957,503,21);t('MIC INPUT',957,503,1.75,{w:18.4});clr(1051,503,14.6);t('AUDIO',1051,503,1.75,{w:12});
  for(const [q,a,b] of [['HDMI 1',225,421],['HDMI 2',296,421],['SDI 3',369,421],['SDI 4',428,421],['SDI 1',488,421],['HDMI 1',561,449],['HDMI 2',632,449],['CH1',935,422],['CH2',979,422],['L',1008,401],['R',1008,443],['L',1092,401],['R',1092,443],['IN',1031,492],['OUT',1072,492],['POWER',1128,392],['DC IN',1183,417],['12V',1182,428],['ETHERNET',710,425],['F/W',765,415],['UPGRADE',765,425],['TALLY',837,425]])t(q,a,b);
  g.strokeStyle='#8e9194';for(const [a,b,c] of [[238,433,452],[296,433,452],[837,433,444],[935,433,440],[979,433,440]])ln(a,b,a,c,2);ln(369,460,428,460,1.4);g.strokeStyle=INK;
  /* polarity of the power plug, and the USB sign */
  ln(1168,493,1196,493,.3);g.beginPath();g.arc(x(1181),y(493),1.7,0,7);g.fill();tx(g,'+',x(1165),y(493),1.6);tx(g,'-',x(1199),y(493),1.6);ln(753,492,774,492,.35);g.beginPath();g.arc(x(753),y(492),.8,0,7);g.fill();ln(758,492,764,488.5,.3);ln(760,492,766,495.5,.3);g.fillRect(x(766),y(496.6),1,1)});
 const hd=(id,a,z=.0)=>{const g=P.hdmi();rp(g,a,469,z);k.part(id,g)};hd('in1',238,.7);hd('in2',296,.7);hd('hout1',561);hd('hout2',632);
 for(const [id,a] of [['in3',369],['in4',428],['out1',487]]){const g=P.bnc(15.5);rp(g,a,460,.7);k.part(id,g)}
 {const g=P.rj45();rp(g,711,459);k.part('lan',g)}
 {const g=new T.Group;g.add(k.frame(u(8.6),u(16.2),u(1.1),u(.7),u(.6),STEEL));g.add(rb(7.4,15,.1,.3,HOLE));put(g,rb(2.2,12.4,.9,.2,k.mat('#e9ebec',{roughness:.5})),1.6,0,.1);for(let i=0;i<4;i++)put(g,bx(.2,1.3,.1,P.GOLD),.4,-4.2+i*2.8,.9);rp(g,762,457);k.part('usb',g)}
 {const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(20,11.6,2,2.6)),[sh(17,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(17.2,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let r=0;r<3;r++)for(let i=0;i<5;i++){const a=-4.6+i*2.3-(r==1?1.15:0),b=2.1-r*2.05;put(g,rg(.75,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*12.45,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*12.45,0,2.6);put(g,cy(1.35,.2,HOLE),a*12.45,0,3.2)}rp(g,836,460);k.part('tally',g)}
 for(const [id,a] of [['mica',933],['micb',977]]){const g=new T.Group;g.add(rg(6.4,3.9,1.6,BLK));put(g,rg(5.2,3.4,2.6,k.mat('#55585c',{metalness:.6,roughness:.35})));put(g,cy(3.4,.1,HOLE),0,0,.6);rp(g,a,460);k.part(id,g)}
 for(const [id,a] of [['ain',1029],['aout',1070]])for(const [b,c] of [[417,'#e8e8e4'],[461,'#c4161c']]){const g=new T.Group;g.add(cy(5.6,1,BLK));put(g,cy(4.2,8.4,P.CHR),0,0,0);put(g,rg(4.4,2.3,1.6,k.mat(c,{roughness:.45,metalness:0})),0,0,7.6);put(g,cy(1.6,.1,HOLE),0,0,8.45);rp(g,a,b);k.part(id,g)}
 {const c=P.cross?P.cross(2.2):cy(2.2,.6,STEEL);rp(c,1049.5,439,.05)}
 {const g=new T.Group,q=k.mat('#5e130f',{roughness:.4,metalness:0});g.add(rb(14.6,21.4,1.4,.6,BLK,.3));put(g,rb(10.4,17,.1,.4,HOLE),0,0,1.4);const o=k.ext(new T.Shape([[-8.2,0],[8.2,0],[8.2,4.8],[-.2,2.2],[-8.2,1.3]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.6),q,u(.25));o.rotation.set(Math.PI/2,Math.PI/2,0);o.position.set(u(-4.8),0,u(1.1));g.add(o);const t1=bx(.8,3.4,.1,'#f1f0ee'),t2=rg(1.7,1.1,.1,k.mat('#f1f0ee'));t1.rotation.x=.3;t2.rotation.x=-.11;put(g,t1,0,4,4.35);put(g,t2,0,-4.4,2.95);rp(g,1127,432);k.part('power',g)}
 {const g=new T.Group;g.add(cy(7.6,.9,STEEL,{top:7.2}));put(g,cy(5.6,1.9,STEEL,{seg:6}));for(let i=0;i<4;i++)put(g,rg(4.3,2.9,.5,STEEL),0,0,1.9+i*.8);put(g,cy(2.9,2.2,HOLE));put(g,cy(.9,4,STEEL));rp(g,1182,459);k.part('dc',g)}
 /* round air opening: 16 slots around seven holes, as on page 9 */
 {const g=new T.Group;g.add(cy(13.6,.06,REAR));for(let i=0;i<14;i++){const a=i/14*Math.PI*2,w=new T.Group;w.add(rb(3.4,6.6,.1,.7,HOLE));w.position.set(u(Math.cos(a)*9.4),u(Math.sin(a)*9.4),u(.06));w.rotation.z=a-Math.PI/2;g.add(w)}for(let i=0;i<7;i++){const a=i/6*Math.PI*2,r=i<6?3.5:0;put(g,cy(1.25,.1,HOLE,{seg:16}),Math.cos(a)*r,Math.sin(a)*r,.06)}rp(g,596,397,.05);k.part('fan',g);for(const [a,b] of [[561,361],[561,432],[632,432]]){const c=P.cross?P.cross(2.7):cy(2.7,1,STEEL);rp(c,a,b,.05)}}
}
