/* FIM-S222 and FIM-4W2 fibre interfaces, 3D models, lying flat with the names up. 1 unit = 14.3 mm.
   FIM-S222 180.3 x 83.8 x 27.9 mm, FIM-4W2 160 x 86.4 x 30.5 mm (datasheets). Measured on Clear-Com's own photos and on the drawings in the user guide. */
function buildFIM(k,model){
 const S=.07,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,glow}=L,A=k.scene,w2=model=='w2',CL=w2?'#24405f':'#1f2c49';
 const W=w2?160:180.3,D=w2?86.4:83.8,H=w2?30.5:27.9,BW=w2?137:158.4,WT='#eef2f7',pnt=(o={})=>mat(CL,{roughness:.6,envMapIntensity:.22,...o}),lid=()=>mat(CL,{roughness:.95,envMapIntensity:.08});
 const P=(i,o,z,n)=>k.part(i,o,{n,zoom:z}),T1=1.5;
 /* base plate with the keyholes; plan x right, y away from the reader */
 const U=k.group(A,0,-m(H/2),0);U.rotation.x=-Math.PI/2;
 const kx=w2?73.2:83,k1=w2?32.6:29.5,k2=w2?-32:-33.2,key=(x,y)=>{const o=[];for(let i=0;i<=20;i++){const a=(130+i/20*280)*Math.PI/180;o.push([x+3.5*Math.cos(a),y+3.5*Math.sin(a)])}const q=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI;q.push([x+1.9*Math.cos(a),y+6+1.9*Math.sin(a)])}return[...o,...q]};
 const hs=[key(-kx,k1),key(kx,k1),circ(-kx,k2,2.2,24),circ(kx,k2,2.2,24)];
 {const o=k.ext(shp(rr(0,0,W,D-1,3),hs),m(T1),pnt(),m(.15));U.add(o)}
 {const g=k.group(U,0,0,0);for(const x of [-kx,kx]){at(g,k.ext(shp(circ(x,k1+1,7.5,40),[key(x,k1)]),m(.06),pnt(),0),0,0,T1+.1);at(g,k.ext(shp(circ(x,k2,4,30),[circ(x,k2,2.2,24)]),m(.06),pnt(),0),0,0,T1+.1)}P('mount',g,9,[0,1,0])}
 /* cover: top sheet and two long sides whose ends are slightly round */
 const V=k.group(A,0,0,0);{const t=k.box(m(BW),m(1.3),m(D-3),lid());t.position.y=m(H/2-.65);V.add(t);
  for(const s of [-1,1]){const pr=[],h=H-2,n=12;for(let i=0;i<=n;i++){const t=i/n;pr.push([-BW/2-1.9*Math.sin(Math.PI*Math.min(1,t*1.0))*.9+0,-H/2+1+h*t-.4])}for(let i=n;i>=0;i--){const t=i/n;pr.push([BW/2+1.9*Math.sin(Math.PI*t)*.9,-H/2+1+h*t-.4])}const o=k.ext(shp(pr),m(1.3),pnt({roughness:.85,envMapIntensity:.12}),m(.1));o.position.z=m(s>0?D/2-1.3:-D/2);V.add(o);
   const c=k.mesh(new T.CylinderGeometry(m(1.6),m(1.6),m(BW),12,1,true,0,Math.PI/2),pnt({roughness:.8,envMapIntensity:.12}));c.rotation.z=Math.PI/2;const cg=k.group(V,0,m(H/2-1.6),m(s*(D/2-1.6)));if(s<0)cg.rotation.x=-Math.PI/2;cg.add(c);
   const q=k.group(A,m(-BW/2+(w2?8:9)),m(-1),m(s*D/2));if(s<0)q.rotation.y=Math.PI;L.cs(q,0,0,0,2.6,steel('#77746c'))}}
 k.part('case',V,{n:[0,1,.2],zoom:13});
 /* end plates, 2.4 mm inside the cover. gl / gr: groups that look at the left and right end; x to the right, y up from the base plate */
 const end=s=>{const g=k.group(A,m(s*(BW/2-2.4)),-m(H/2),0);g.rotation.y=s*Math.PI/2;const o=k.ext(shp(rr(0,(H-1.4)/2,D-3.4,H-1.4,1.4)),m(1.4),pnt({roughness:.85,envMapIntensity:.12}),0);at(g,o,0,0,-1.4);return g},gl=end(-1),gr=end(1);
 /* text on the cover */
 const C=k.group(A,0,m(H/2),0);C.rotation.x=-Math.PI/2;const tx=(t,x,y,h=2.1,o={})=>L.txt(C,t,x,y,h,{color:WT,w:600,align:'left',z:.1,...o}),ln=(a,b,c,d,w=.35)=>line(C,a,b,c,d,w,WT,.1);
 const pl=(x,y)=>{/* plug with plus at the centre */ink(C,circ(x,y,1.4,24),WT,.1);line(C,x-3.6,y,x-2,y,.35,WT);line(C,x+1.6,y,x+3.4,y,.35,WT)};
 const G='#1c2026',lamp=(g,i,k1,x,y,r,col)=>{const q=k.group(g,m(x),m(y),0);q.add(turn([[r+.35,0],[r+.35,.15],[r,.2]],flat('#0a0f18'),26));const o=turn([[r,.1],[r,.9],[r*.75,1.5],[0,1.9]],mat(w2?'#4b5865':'#2f5a45',{roughness:.3}),26);q.add(o);const f=s=>glow(o.material,s.l&&s.l[k1]?col:null,w2?'#4b5865':'#2f5a45',.22);f({});k.screens.push(f);P(i,q,3,[-1,.25,0])};
 const jack=(x,y)=>{const g=k.group(gl,m(x),m(y),0);if(!w2)g.add(L.hex(5.4,2.4));g.add(turn(w2?[[5.3,0],[5.3,1.4],[4.7,2.2],[3.9,2.2]]:[[4.5,2.4],[4.3,3.6],[3.6,3.8]],nk(),40));g.add(turn([[w2?4.1:3.8,w2?2.2:3.7],[3.4,w2?4.5:5],[2.9,w2?4.5:5],[2.8,.6],[0,.6]],steel('#8d8b86'),36));at(g,turn([[1.2,.6],[1.2,3],[.8,3.6],[0,3.7]],steel(),16),0,0);P('dcin',g,3,[-1,.2,0])};
 /* four network sockets in one metal frame */
 const ports=(ids,xs,yb)=>{const x0=(xs[0]+xs[3])/2,g=k.group(gr,0,0,0),mt=()=>steel('#cfccc2');at(g,k.ext(shp(rr(x0,yb+7.2,60.6,14.6,.3),xs.map(x=>rr(x,yb+7,12.8,10.6,.2))),m(1.6),mt(),m(.1)),0,0,0);for(let i=0;i<14;i++)for(const s of [0,1])at(g,k.box(m(2.4),m(.5),m(.7),mt()),x0-28+i*4.3,yb+(s?14.8:-.4),.9);
  xs.forEach((x,i)=>{const q=k.group(gr,m(x),m(yb+7),0);at(q,k.box(m(12.8),m(10.6),m(.1),flat('#050608')),0,0,.1);const f=k.ext(shp(rr(0,0,12.8,10.6,.1),[[[-5.9,4],[5.9,4],[5.9,-1.9],[3.2,-1.9],[3.2,-3.4],[2.2,-3.4],[2.2,-4.5],[-2.2,-4.5],[-2.2,-3.4],[-3.2,-3.4],[-3.2,-1.9],[-5.9,-1.9]]]),m(1.2),blk({roughness:.6}),0);at(q,f,0,0,.2);for(let j=0;j<8;j++)at(q,k.box(m(.35),m(2.4),m(.1),steel('#d9b45c')),-3.57+j*1.02,2.6,.25);P(ids[i],q,3,[1,.2,0])})};
 if(!w2){const X=p=>(p-244)*.4213,Y=p=>(871.5-p)*.4213;
  pl(X(90),Y(786));tx('-',X(77),Y(786),2.4);tx('+',X(100),Y(785),2.2);const l=(y,t,x=76)=>{ln(X(63),Y(y),X(70),Y(y));tx(t,X(x),Y(y))};l(797,'POWER IN');tx('10-18VDC 350mA',X(65),Y(805.5));l(830.5,'FIBER OUT');l(868,'FIBER IN');l(899,'Data RX (on = data flow)');l(912.5,'Data TX (on = data flow)');l(933.5,'RX Digital Lock  (on = good)');l(947,'RX Optical Link  (on = good)');
  tx('Clear-Com',X(253),Y(850),6,{align:'center',w:700});tx('FIM-S222',X(238),Y(877),2.9,{align:'center',w:700});tx('2-PORT FIBER OPTIC INTERFACE',X(238),Y(887.5),1.7,{align:'center'});
  for(const [a,b,c,n] of [[821,854,838,'PORT - 1'],[887,920,904,'PORT - 2']]){tx(n,X(319),Y(c),2.2);ln(X(354),Y(c),X(364),Y(c));ln(X(364),Y(a),X(364),Y(b));ln(X(364),Y(a),X(374),Y(a));ln(X(364),Y(b),X(374),Y(b));tx('STATION',X(411),Y(a),2.1,{align:'right'});tx('MATRIX',X(411),Y(b),2.1,{align:'right'});for(const y of [a,b])ln(X(416),Y(y),X(424),Y(y))}
  /* seen from the left end, the top of the label is on the left */
  jack(-30,17.5);for(const [i,x] of [['fout',-16.5],['fin',-1.3]]){const g=k.group(gl,m(x),m(17),0);const w=circ(0,0,5,60).map(([a,b],j)=>{const r=j%4<2?1:.9;return[a*r,b*r]});at(g,k.ext(shp(w),m(.8),nk(),0),0,0,0);g.add(L.hex(4.6,1.8,.8));g.add(turn([[3.9,2.6],[3.9,11],[3.7,11.3],[3.2,11.3],[3.1,3]],nk(),40));g.add(turn([[1.6,2],[1.6,9.4],[1.1,9.6],[.9,9.2],[0,9.2]],mat('#e8e6df',{roughness:.4}),24));at(g,k.box(m(1.5),m(1),m(2.4),flat('#0b0c0e')),0,-3.5,10.2);for(const s of [-1,1])at(g,turn([[.7,0],[.7,.8],[0,.8]],nk(),12).rotateY(s*Math.PI/2),s*3.9,0,8.4);P(i,g,3,[-1,.2,0])}
  for(const [i,x] of [['rx',11.2],['tx',16.5],['dig',25],['opt',30.5]])lamp(gl,'l'+i,i,x,14.5,1.45,'#2ff05a');
  ports(['m2','s2','m1','s1'],[-20.8,-6.9,6.9,20.8],9.4)}
 else{const X=p=>(p-728.5)*.3643,Y=p=>(185.5-p)*.3643;
  pl(X(570),Y(90));tx('+',X(557),Y(90),2);tx('-',X(580),Y(90),2);const l=(y,t)=>{ln(X(544),Y(y),X(551),Y(y));tx(t,X(556),Y(y),1.85)};l(99,'POWER IN');tx('10-18VDC Max 350mA',X(556),Y(107.5),1.85);l(125,'Power OK');l(158.5,'FIBER LINK');l(192.5,'Detected');l(207.5,'Locked');l(239.5,'RX Data Flow');l(253.5,'RX Audio Activity');l(271,'RX Data Flow');l(285.5,'RX Audio Activity');
  const br=(a,b,x,t)=>{ln(X(x-5),Y(a),X(x),Y(a));ln(X(x-5),Y(b),X(x),Y(b));ln(X(x),Y(a),X(x),Y(b));ln(X(x),Y((a+b)/2),X(x+6),Y((a+b)/2));tx(t,X(x+12),Y((a+b)/2),1.85)};br(192.5,207.5,602,'FIBER LINK');br(239.5,253.5,632,'PORT-1');br(271,285.5,632,'PORT-2');
  tx('Clear-Com',X(735),Y(136),5,{align:'center',w:700});tx('FIM-4W2',X(724),Y(163.5),4,{align:'center',w:500});tx('DUAL-PORT FOUR-WIRE FIBER CONVERTER',X(724),Y(179),1.75,{align:'center'});
  for(const [a,b,c,n] of [[125,166.5,146,'PORT-1'],[207.5,248.5,228,'PORT-2']]){tx(n,X(803),Y(c),1.95);ln(X(837),Y(c),X(846),Y(c));ln(X(846),Y(a),X(846),Y(b));ln(X(846),Y(a),X(854),Y(a));ln(X(846),Y(b),X(854),Y(b));tx('MATRIX',X(893),Y(a),1.95,{align:'right'});tx('STATION',X(893),Y(b),1.95,{align:'right'});for(const y of [a,b])ln(X(899),Y(y),X(906),Y(y))}
  jack(-29.6,18.8);lamp(gl,'lpok','pok',-21.7,12.6,1.75,'#fff');
  {const g=k.group(gl,m(-10.4),m(15),0);g.add(k.frame(m(14.8),m(9.9),m(1.8),m(.6),m(.2),steel('#c9c6bd')));at(g,k.box(m(13.6),m(8.7),m(.1),flat('#050607')),0,0,.1);at(g,k.box(m(9),m(1.6),m(.4),steel('#a9a69c')),1,-3,.3);for(let i=0;i<4;i++){at(g,k.box(m(1.6),m(.4),m(.8),steel()),-5.5+i*3.7,5.1,1);at(g,k.box(m(1.6),m(.4),m(.8),steel()),-5.5+i*3.7,-5.1,1)}P('sfp',g,3,[-1,.2,0])}
  for(const [i,x] of [['det',1],['loc',5.7],['d1',16.3],['a1',21.2],['d2',26.7],['a2',31.6]])lamp(gl,'l'+i,i,x,12.6,1.75,'#fff');
  /* right end: the top of the label is on the right */
  ports(['s2','m2','s1','m1'],[-20.8,-7,7,21.6],9.9)}
}
