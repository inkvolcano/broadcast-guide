/* MAGNUM-HW in mm. Width 437, height 43, depth 676 (generation 1, 2) or 508 (3). Positions after the photos on p. 7, 8, 11, 12, 15, 16, 19 and 20. px() turns picture points into mm. */
function MHModel(k,id){
 const s=.0205,P=AJAParts(k,s),{u,put,rb,cy,rg,flat,NI,NI2,HOLE,BLK,GOLD}=P,T=k.T,G=()=>new T.Group,z=mm=>({zoom:u(mm)*2.2}),FN='"Barlow Semi Condensed",Barlow,Arial,sans-serif',gen=id=='c'?3:+id,D=gen==3?508:676,W=437,H=43;
 const bx=(w,h,d,m)=>{const b=P.bx(w,h,d,m);b.geometry.translate(0,0,u(d)/2);return b},SI=k.mat('#7d8184',{metalness:.45,roughness:.42}),SI2=k.mat('#6b7073',{metalness:.45,roughness:.5}),BK=P.dk('#141517',.6),MR=P.dk('#34101a',.55),PL=P.dk('#0f1012',.6),BLU=k.mat('#173c8c',{roughness:.5,metalness:0});
 const print=(w,h,px,draw)=>{const e=document.createElement('canvas');e.width=Math.round(w*px);e.height=Math.round(h*px);const x=e.getContext('2d');x.scale(px,px);x.translate(w/2,h/2);x.textAlign='center';x.textBaseline='middle';const tx=(t,a,b,q,c='#e8e9e6',f='700',al='center')=>{x.fillStyle=c;x.textAlign=al;x.font=`${f} ${q}px ${FN}`;x.fillText(t,a,-b)};draw(x,tx);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;return flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})))};
 const many=(proto,L)=>{const g=G(),o=new T.Matrix4,f=new T.Matrix4;proto.updateMatrixWorld(true);proto.traverse(m=>{if(!m.isMesh)return;const I=new T.InstancedMesh(m.geometry,m.material,L.length);I.castShadow=false;I.userData=Object.assign({},m.userData);L.forEach(([x,y,zz=0],i)=>{o.makeTranslation(u(x),u(y),u(zz));f.multiplyMatrices(o,m.matrixWorld);I.setMatrixAt(i,f)});I.frustumCulled=false;g.add(I)});return g};
 const root=k.group(null,0,0,0),F=G(),R=G();root.add(F);root.add(R);F.position.z=u(D/2);R.position.z=-u(D/2);R.rotation.y=Math.PI;
 const pt=(par,n,m,x,y,zz,o)=>{put(par,m,x,y,zz);k.part(n,m,o||z(60))};
 /* case */
 const body=G();put(body,P.bx(W,H,D-6,SI),0,0,0);put(body,P.bx(W-1,.8,D*.42,SI2),0,H/2,D*.27);root.add(body);k.part('case',body,z(500));
 for(const x of[-1,1]){for(const f of[.2,.5,.8])put(root,P.bx(.8,5,D*.02,HOLE),x*W/2,6,D/2-D*f)}
 /* rack brackets */
 for(const q of[-1,1]){const g=G();put(g,bx(2,40,34,BK),q*(W/2+1),0,-34);const e=P.holed(P.rr(23,40,1),[P.rr(9,7,3.4,q*2,4)],2,BK,.2);put(g,e,q*(W/2+11.5),0,0);put(g,bx(19,15,12,BK),q*(W/2+13),-12.5,2);put(g,cy(2.6,1,HOLE),q*(W/2+14),-12,14);F.add(g)}
 /* front */
 const X=p=>(p-853.5)/3.805,Y=p=>(90-p)/3.81;
 const f0=G();put(f0,bx(W-2,H-1,1,BK),0,0,0);const sl=[];for(let i=0;i<34;i++){const x=-212+i*8;if(x<56)sl.push([x,19.2,1])}F.add(f0);F.add(many(bx(6,2,.3,HOLE),sl));
 const vv=[];for(const c of[338,677,1024])for(let r=0;r<7;r++)for(const dx of[-2.3,2.3])vv.push([X(c)+dx,13.5-r*4.7,1]);F.add(many(bx(3.4,3.2,.3,HOLE),vv));
 F.add(many(bx(6,2.2,.3,HOLE),Array.from({length:14},(_,i)=>[X(1066)+i*8.4,Y(84),1])));
 const tray=()=>{const g=G();g.add(rb(76,16.4,3,.6,P.dk('#191b1d',.5),.3));const S=(x,y,w,m)=>put(g,rb(w,4.4,.3,2.1,m,.05),x,y,3);for(const y of[3.1,-3.1]){S(-30,y,12,P.dk('#101113',.7));for(const x of[-14.5,-1.5,11.5])S(x,y,9,HOLE)}const l=G();l.add(rb(11.4,11,2.6,.5,MR,.2));for(let i=0;i<4;i++)put(l,bx(.5,10,.4,P.dk('#1c070d',.6)),-.5+i*1.5,0,2.6);put(g,l,24,0,3);put(g,cy(.9,.4,P.dk('#3a3d40',.5)),34,3.2,3);put(g,cy(.9,.4,P.dk('#3a3d40',.5)),34,-3.2,3);return g};
 const POS=[[170,66],[170,137],[504,66],[504,137],[850,66],[850,137],[1198,132],[1531,131]];
 const bays=[0,1,2].map(()=>G()),kind=MH.BAY[gen],gp={raid:G(),mirror:G(),bat:G(),none:G()};
 POS.forEach(([x,y],i)=>put(gp[kind[i]||'none'],tray(),X(x),Y(y),1));
 for(const n in gp)if(gp[n].children.length){F.add(gp[n]);k.part({raid:'raid',mirror:'mirror',bat:'bat',none:'empty'}[n],gp[n],z(n=='raid'?200:n=='none'&&gen>1?230:110))}
 const od=G();if(gen<3){od.add(rb(130,17,2.6,.6,P.dk('#1b1d1f',.5),.3));put(od,rb(9.6,4,1.2,.5,P.dk('#2b2d30',.5),.2),X(1384)-X(1301),-1,2.6);put(od,bx(4.4,1.6,.4,P.dk('#50545a',.4)),X(1343)-X(1301),-2.4,2.6)}
 else{od.add(rb(130,17,1.4,.6,P.dk('#16181a',.5),.3));od.add(many(bx(4.4,4.4,.3,HOLE),Array.from({length:7},(_,i)=>[-8+i*7,-1,1.4])))}
 put(od,print(128,17,10,(x,tx)=>{tx('evertz',-37,0,14,'#e8dc1e','italic 800');tx('MAGNUM',44,1.5,7.4,'#f2f3f2','600')}),0,0,2.75);put(F,od,X(1301),Y(41),1);k.part(gen<3?'optical':'vent',od,z(170));
 const btn=(r,c)=>{const g=G();g.add(rg(r+1.7,r+.1,1.2,P.dk('#0c0d0e',.6)));g.add(cy(r,1.6,c,{top:r*.92,seg:28}));return g};
 const pw=btn(4,MR);{const a=new T.Mesh(new T.RingGeometry(u(1.4),u(1.8),24,1,2,5.4),new T.MeshBasicMaterial({color:'#12050a'}));put(pw,flat(a),0,0,1.7);put(pw,bx(.45,1.8,.1,P.dk('#12050a',.6)),0,1.4,1.65)}
 const cl={press:1.2};pt(F,'power',pw,X(1638),Y(30),1,{...z(42),...cl});pt(F,'reset',btn(2.9,MR),X(1600),Y(32),1,{...z(42),...cl});pt(F,'uid',btn(1.9,P.dk('#26282a',.5)),X(1573),Y(38),1,{...z(42),...cl});
 F.add((()=>{const g=print(34,5,24,(x,tx)=>{tx('UID',-13.4,0,2.4,'#c9cbca');tx('RESET',-4.4,0,2.4,'#c9cbca')});g.position.set(u(X(1617)),u(Y(54)),u(1.1));return g})());
 const ld=G();ld.add(rb(28,7,.5,2.6,P.dk('#0d0e0f',.6),.1));for(let i=0;i<5;i++)put(ld,cy(.7,.5,k.mat(i<3?'#5f6668':'#59d84a',{roughness:.3})),(i-2)*4.2,-1.7,.5);
 put(ld,print(28,7,30,(x,tx)=>{x.strokeStyle=x.fillStyle='#e8e9e6';x.lineWidth=.35;tx('i',-8.4,1.1,3.2,'#e8e9e6','italic 800');for(const a of[-4.2,0]){x.beginPath();x.moveTo(a-1.3,.1);x.lineTo(a,-2.3);x.lineTo(a+1.3,.1);x.closePath();x.stroke();x.fillRect(a-.4,-1.1,.8,.8)}x.strokeRect(3.3,-2.3,1.8,2.2);x.beginPath();x.arc(8.4,-1.4,.9,0,7);x.stroke();x.beginPath();x.moveTo(8.4,-.5);x.lineTo(8.4,.3);x.stroke()}),0,0,.6);pt(F,'leds',ld,X(1618),Y(75),1,z(50));
 /* front cover, p. 7 and 8 */
 if(id=='c'){const g=G(),A=[],B=[];const sh=G(),bar=(y,h,n,off,zz,tilt)=>{const holes=[];for(let i=0;i<n;i++){const x=-222+off+i*9.9;const w=2.1,k2=h*.42;holes.push([[x-w-k2/2,y-h/2],[x+w-k2/2,y-h/2],[x+w+k2/2,y+h/2],[x-w+k2/2,y+h/2]])}return holes};
  const low=P.holed(P.rr(478,31,2),[...bar(-7,8,34,20,0),...bar(6,10,44,8,0)].filter(h=>h[0][0]>-226&&h[2][0]<226),2,BK,.2);put(sh,low,0,-6,46);const up=P.holed(P.rr(478,30,1),bar(0,17,45,4,0).filter(h=>h[0][0]>-226&&h[2][0]<226),2,BK,.2);up.rotation.x=-1.02;put(sh,up,0,15.7,34.6);
  put(sh,bx(476,1,45,BK),0,-21,2);for(const q of[-1,1])put(sh,bx(2,30,44,BK),q*238,-6,3);put(g,sh,0,0,0);
  put(g,print(82,9,14,(x,tx)=>{tx('evertz',-22,0,8.4,'#e8dc1e','italic 800');tx('MAGNUM',20,.4,6.4,'#f2f3f2','600')}),174,-14.4,48.4);F.add(g);k.part('cover',g,z(420));
  const sc=G();for(const q of[-1,1]){const a=G();a.add(cy(5.6,6,P.dk('#1b1d1f',.45),{seg:32}));put(a,bx(8,1,.3,HOLE),0,0,6);put(sc,a,q*230,-13.5,48)}F.add(sc);k.part('thumb',sc,{...z(70),at:[u(230),u(-13.5),u(D/2+50)]})}
 /* back */
 const cx=gen==3?932.5:934,sc=gen==3?4.245:4.238,cyy=gen==3?1049:545,BX=p=>(p-cx)/sc,BY=p=>(cyy-p)/4.19,E=(n,m,x,y,o)=>pt(R,n,m,BX(x),BY(y),3,o);
 R.add(bx(W-1,H-1,3,SI));
 const iec=()=>{const g=G();g.add(rb(22,28,2.4,1,BLK,.3));const o=[[-8.4,-9.6],[4.6,-9.6],[8.4,-6],[8.4,6],[4.6,9.6],[-8.4,9.6]];put(g,P.pl(o,.4,HOLE,.05),0,0,2.3);for(const[a,b]of[[-3,6],[-3,-6],[3.6,0]])put(g,bx(4.4,1.4,4,NI),a,b,2);return g};
 const psu=()=>{const g=G(),hb=gen==3;g.add(bx(50.5,39,1.4,P.dk('#1a1c1e',.6)));const L=[];for(let i=0;i<4;i++)for(let j=0;j<6;j++)L.push([hb?-20.5+i*6:4+i*6,15.4-j*6]);
  const m=P.holed(P.rr(50.5,39,.6),L.map(([a,b])=>P.rr(4.8,4.8,.4,a,b)),1.4,SI,.1);put(g,m,0,0,1.4);put(g,iec(),hb?13:-13.5,hb?3:2.5,2.8);const hm=hb?BLK:k.mat('#a9adaf',{metalness:.5,roughness:.35}),hx=hb?-10:4.6,crv=new T.CatmullRomCurve3([[hx,-15.5,2],[hx-2,-14.5,17],[hx-2,-8,21],[hx-2,8,21],[hx-2,14.5,17],[hx,15.5,2]].map(a=>new T.Vector3(...a.map(u))));g.add(new T.Mesh(new T.TubeGeometry(crv,40,u(2.4),14),hm));
  const l=G();l.add(rb(11,5,9,1,P.dk('#3c0f1a',.5),.4));put(g,l,hb?18:17.5,-17,2);put(g,rg(2,1.2,.6,NI),hb?5:-9,-16.4,2.8);return g};
 const ps=G();for(const x of gen==3?[122,365]:[118,336])put(ps,psu(),BX(x),0,3);R.add(ps);k.part('psu',ps,z(130));
 const grid=(x0,x1,y0,y1,p=6.1,w=5)=>{const L=[];for(let x=BX(x0)+w/2;x<BX(x1)-w/2+1;x+=p)for(let y=BY(y0)-w/2;y>BY(y1)+w/2-1;y-=p)L.push([x,y,3]);R.add(many(bx(w,w,.2,HOLE),L))},slots=(L,w,h)=>R.add(many(rb(w,h,.2,h/2-.1,HOLE,.03),L.map(([x,y])=>[BX(x),BY(y),3])));
 const usb2=c=>{const g=G();for(const y of gen==3?[4.4,-4.4]:[4.1,-4.1]){const a=P.usba(c);put(g,a,0,y,0)}return g},din=c=>{const g=G();g.add(rg(6.4,4.6,1.4,NI));g.add(cy(4.7,1,k.mat(c,{roughness:.5,metalness:0}),{seg:32}));for(const[a,b]of[[-2.2,1.2],[2.2,1.2],[-2.2,-1.4],[2.2,-1.4],[-1,2.8],[1,2.8]])put(g,cy(.5,.2,HOLE),a,b,1);put(g,bx(1.4,2,.2,HOLE),0,-.4,1);return g};
 const vga=()=>{const g=P.dsub(15,17.4,12.5);put(g,bx(12.6,6.8,.02,BLU),0,0,3.41);return g},rj=()=>P.rj45(17,14.4,'#6b7f2a','#8a5a1c'),pair=(mk,a)=>{const g=G();for(const[x,y]of a)put(g,mk(),BX(x),BY(y),3);R.add(g);return g},sfp=()=>P.sfp(16.4,13);
 const lab=(w,h,L)=>{};
 if(gen<3){
  E('mouse',din('#0f8f6c'),505,510,z(44));E('kbd',din('#6a55b8'),505,575,z(44));E('ipmi',rj(),575,500,z(50));E('usb',usb2(0),573,568,z(50));E('serial',P.dsub(9,17.4,12.5,1,1),677,585,z(60));E('vga',vga(),815,587,z(60));grid(615,790,478,548);
  k.part('eth01',pair(rj,[[925,585],[1007,585]]),z(80));k.part('ethb',pair(rj,[[1087,508],[1179,508]]),z(80));k.part('sfp',pair(sfp,[[1090,586],[1177,586]]),z(80));put(R,bx(68,18.4,.5,k.mat('#7d7870',{metalness:.4,roughness:.45})),BX(1115),BY(507),2.6);
  put(R,P.pl(P.rr(26,16,1),1,SI2,.1),BX(890),BY(495),3);slots([[826,478],[826,526],[958,478],[958,526]],6,3);for(const y of[488,526,566,604]){if(gen==2&&y<530)continue;slots([1360,1440,1520,1602,1684].map(x=>[x,y]),16,4)}slots(Array.from({length:15},(_,i)=>[1384+i*24,547]),4.4,2);
  if(gen==2){put(R,bx(100,18.4,.5,k.mat('#7d7870',{metalness:.4,roughness:.45})),BX(1555),BY(507),2.6);k.part('ethc',pair(rj,[[1431,508],[1516,508]]),z(80))}
  put(R,bx(1,H-4,2,SI2),BX(1240),0,3);put(R,bx(1,H-4,2,SI2),BX(1300),0,3);slots([[1812,475],[1812,495],[1812,515],[1812,535],[1812,555],[1812,575],[1812,595],[1812,615],[1832,485],[1832,505],[1832,525],[1832,545],[1832,565],[1832,585],[1832,605]],4,3.6);
  for(const p of[[780,486],[1228,568]])put(R,P.screw(2.6,1,'#a5aaac'),BX(p[0]),BY(p[1]),3)}
 else{
  grid(530,925,978,1050,5,4);slots([[590,1090],[640,1090]],9,3);put(R,rg(2.2,1.4,.4,NI),BX(842),BY(1086),3);E('vga',vga(),760,1088,z(60));E('ipmi',rj(),968,1012,z(50));E('usb',usb2(1),968,1078,z(50));
  k.part('eth23',pair(rj,[[1049,1028],[1129,1028]]),z(80));k.part('eth01',pair(rj,[[1049,1090],[1129,1090]]),z(80));
  put(R,bx(107,21,.5,k.mat('#7d7870',{metalness:.4,roughness:.45})),BX(1550),BY(1016),2.6);k.part('sfp',pair(()=>P.sfp(14.6,11.4),[[1380,1016],[1443,1016],[1506,1016],[1569,1016]]),z(100));E('serial',(()=>{const g=P.dsub(9,17.4,12.5);put(g,bx(12.6,6.8,.02,BLU),0,0,3.41);for(let r=0;r<2;r++)for(let i=0;i<5-r;i++)put(g,cy(.5,2,NI),(i-(4-r)/2)*2.7,1.4-r*2.8,3.4);return g})(),1684,1021,z(60));
  grid(1190,1255,978,1125,6,5);grid(1355,1745,1064,1125,5.6,4.4);put(R,P.screw(4.8,2,'#cfd3d4'),BX(1318),BY(1001),3);for(const y of[1016,1105]){put(R,cy(3.2,5,NI),BX(1806),BY(y),3);slots([[1840,y]],7,4.4)}for(const p of[[510,990],[1190,990],[1777,1056]])put(R,P.screw(2.4,1,'#a5aaac'),BX(p[0]),BY(p[1]),3)}
}
