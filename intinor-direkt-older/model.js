/* Older Intinor Direkt units (software 2.12): link 400SDI, link 400HDSDI, link 400SDI mobil, router 2000IP and receiver SDI.
   Scale 11 units = 482.6 mm. Sizes of the 400SDI rack and mobile come from Intinor's 400 series data sheet.
   Every position on the fronts, the lid and the left sides is measured in Intinor's own angled photos after straightening them:
   4 px = 1 mm on the rack fronts and lid, 8 px = 1 mm on the front of the mobile, 6 px = 1 mm on its side.
   Only the receiver's rear is pictured (rear.js). The others get a blank plate that says so. */
window.IO_BUILD=(k,id)=>{
 const T=THREE,mm=11/482.6,b=BM(k,11/1324),px=1324/482.6,mob=id=='omob',hd=id=='ohd',dark1=id=='o400'||hd||mob;
 const [W,H,D]=mob?[190,110,200]:hd?[425,88,530]:[425,44.5,380];
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString();
 const paper=k.mat(dim('#f3f4f3',.42),{roughness:.8,envMapIntensity:.12}),steel=k.mat(dim('#b4babd',.36),{metalness:.6,roughness:.5,envMapIntensity:.4}),lid=k.mat(dim('#cfd3d4',.24),{metalness:.2,roughness:.6,envMapIntensity:.25}),blk=b.body('#121315',{roughness:.6}),dark=b.black(),chrome=k.mat('#c2c8ca',{metalness:.9,roughness:.25,envMapIntensity:.8});
 const paint=dark1?b.body(ID_LOOK[id].body,{roughness:mob?.75:.55}):k.mat(dim(ID_LOOK[id].body,.36),{metalness:0,roughness:.42,envMapIntensity:.1});
 const put=(f,o,p,z=0)=>k.put(f,o,p[0]*mm,p[1]*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm);
 /* a straight slot with round ends from a to b, width w */
 const pill=(x1,y1,x2,y2,w)=>{const a=Math.atan2(y2-y1,x2-x1),r=w/2,o=[],n=7;for(let i=0;i<=n;i++){const t=a-Math.PI/2+Math.PI*i/n;o.push([x2+Math.cos(t)*r,y2+Math.sin(t)*r])}for(let i=0;i<=n;i++){const t=a+Math.PI/2+Math.PI*i/n;o.push([x1+Math.cos(t)*r,y1+Math.sin(t)*r])}return o};
 const rect=(x,y,w,h)=>[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]],circ=(x,y,r,n=28)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*Math.PI*2)*r,y+Math.sin(i/n*Math.PI*2)*r]);
 const plate=(w,h,d,m,holes=[],v=.2)=>{const s=k.shape(rect(0,0,w,h).map(p=>p.map(v=>v*mm)));for(const l of holes){const p=new T.Path;l.slice().reverse().forEach(([x,y],i)=>i?p.lineTo(x*mm,y*mm):p.moveTo(x*mm,y*mm));p.closePath();s.holes.push(p)}
  v*=mm;const g=new T.ExtrudeGeometry(s,{depth:d*mm-2*v,bevelEnabled:v>0,bevelSize:v,bevelThickness:v,bevelOffset:-v,bevelSegments:1});g.translate(0,0,v);return k.mesh(g,m)};
 const root=k.group(null,0,0,0),F=k.face(root,'left',0,0,D/2*mm),R=k.face(root,'right',0,0,-D/2*mm),Tp=k.face(root,'top',0,H/2*mm,0),L=k.face(root,'front',-W/2*mm,0,0);
 const q=mob?8:4,P=(x,y)=>[(x-W*q/2)/q,(H*q/2-y)/q];                       /* photo pixels to mm from the middle of the front */
 const pan=(r=2.9)=>{const g=new T.Group,s=r/2.9;g.add(k.mesh(b.lathe([[2.9,0],[2.9,.4],[2.3,1.1],[1.2,1.5],[0,1.6]].map(p=>p.map(v=>v*px*s)),24),chrome));for(const a of [0,1])put(g,box((a?.55:3.2)*s,(a?3.2:.55)*s,.3,dark),[0,0],1.45*s);return g};
 const rear=()=>{const g=new T.Group;g.add(rb(W-1,H-1,1.4,.6,b.body('#3a3f41'),.2));put(g,k.text('No photo shows this rear',{h:(mob?6:hd?9:7)*mm,color:'#eef1f1',w:600}),[0,0],1.8);put(R,g,[0,0],-1);k.part('rear',g,{zoom:mob?10:16})};
 /* ---------- shared: lights, display, six rubber keys ---------- */
 const C={off:'#4c5a63',g:'#c8ec3a',o:'#ff9c1a',r:'#ff2a22'};
 const lights=(x,ys)=>{const l=ys.map(y=>{const g=new T.Group;g.add(k.ring(2.1*mm,1.7*mm,.4*mm,'#3c4346'));const m=k.mesh(new T.SphereGeometry(1.72*mm,20,10,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:'#55656f',toneMapped:false}));m.rotation.x=Math.PI/2;m.scale.y=.6;m.userData.ink=1;g.add(m);put(F,g,P(x,y),1.55);k.part('ppm',g,{zoom:5});return m});
  k.screens.push(st=>l.forEach((m,i)=>m.material.color.set(C[(st.ppm||['off','off','g','g'])[i]]).convertSRGBToLinear()));k.screens.at(-1)({})};
 const lcd=(x,y)=>{const g=new T.Group;put(g,box(82,27,.6,dark),[0,0],-2.4);put(g,k.screen(80.4*mm,25.4*mm,1200,(c,w,h,st)=>ID_LCD(c,w,h,{...st,lcd:st.lcd||IO_START[id]},id)),[0,0],-.4);put(g,k.frame(81*mm,26*mm,1.6*mm,.35*mm,.3*mm,blk),[0,0],.1);put(F,g,P(x,y));k.part('lcd',g,{zoom:6.5})};
 const rim=k.mat(dim('#7f8f97',.42),{roughness:.45,envMapIntensity:.25}),cap=k.mat(dim('#b9c8cc',.42),{roughness:.35,envMapIntensity:.25});
 const key=(pts,i,p,icon)=>{const g=new T.Group,S=z=>k.shape(pts.map(([a,c])=>[a*z*mm,c*z*mm]));g.add(k.ext(S(1),1.8*mm,rim,.25*mm));put(g,k.ext(S(.9),2.2*mm,cap,.8*mm),[0,0],1.1);for(const [l,c,s=0] of icon){const m=k.mesh(new T.ShapeGeometry(k.shape(l.map(p=>p.map(v=>v*mm)))),k.mat(c,{roughness:.6,envMapIntensity:.2,side:T.DoubleSide}));m.castShadow=false;put(g,m,[0,0],3.38+s)}put(F,g,P(...p),1.4);k.part(i,g,{zoom:4.6,press:1})};
 const keys=o=>{const f=8.09,arrow=[[0,46],[41,13],[41,-43],[0,-13],[-41,-43],[-41,13]].map(p=>p.map(v=>v/f)),tip=[[0,24],[15,-20],[0,-9],[-15,-20]].map(p=>p.map(v=>v/f)),rot=(p,a)=>p.map(([x,y])=>a==0?[x,y]:a==1?[-y,x]:a==2?[-x,-y]:[y,-x]);
  ['up','left','down','right'].forEach((i,a)=>key(rot(arrow,a).reverse(),i,o[i],[[rot(tip,a).reverse(),'#0d1012']]));
  key([[0,47],[-47,0],[0,-47],[47,0]].map(p=>p.map(v=>v/f)),'ok',o.ok,[[[[-18,2],[-11,8],[-4,-3],[15,20],[22,14],[-4,-19]].map(p=>p.map(v=>v/f)).reverse(),'#12803a']]);
  const u=2.2,w=.75,x=d=>[[-u-w*d,-u+w*d],[-u+w*d,-u-w*d],[u+w*d,u-w*d],[u-w*d,u+w*d]];key(circ(0,0,42/f,8).map(([a,c])=>{const t=Math.PI/8;return[a*Math.cos(t)-c*Math.sin(t),a*Math.sin(t)+c*Math.cos(t)]}),'back',o.back,[[x(1),'#d8434a'],[x(1).map(([a,c])=>[-a,c]).reverse(),'#d8434a',.01]])};
 const rocker=p=>{const g=new T.Group;g.add(k.frame(29*mm,13*mm,2.6*mm,2.3*mm,1*mm,blk));put(g,box(25,9,.4,dark),[0,0],-1);const s=k.shape([[-11.2,0],[11.2,0],[11.2,2.2],[6.5,3.1],[-6.5,4],[-11.2,4.6]].map(p=>p.map(v=>v*mm))),e=new T.ExtrudeGeometry(s,{depth:8.2*mm,bevelEnabled:true,bevelSize:.25*mm,bevelThickness:.25*mm,bevelSegments:2});e.translate(0,0,-4.1*mm);e.rotateX(Math.PI/2);put(g,k.mesh(e,b.body('#25282b',{roughness:.5})),[0,0],0);put(F,g,P(...p),1.5);k.part('power',g,{zoom:6})};
 /* white sticker: the maker's logo is left out, its web address is kept */
 const sticker=(x,y,w,h)=>{const g=new T.Group;put(g,box(w,h,.25,paper),[0,0]);put(g,k.text('www.intinor.se',{h:h*.2*mm,color:'#15191b',w:700}),[0,-h*.27],.3);put(F,g,P(x,y),1.7)};
 const name=(t,x,y,h,c)=>{const g=new T.Group;g.add(k.text(t,{h:h*mm,color:c,w:700}));put(F,g,P(x,y),1.75)};
 if(mob){
  /* ---------- 400SDI mobil: folded steel box with a separate front ---------- */
  const shell=b.body('#453d3a',{roughness:.6});
  const sl=[];for(const y of [333,516])for(let i=0;i<18;i++)sl.push(rect((181+48.5*i-600)/6,(330-y)/6,2.9,14));
  const g=new T.Group;k.put(g,box(W,1.2,D,shell),0,(H/2-.6)*mm,0);k.put(g,box(W-1,1.2,D-2,shell),0,(-H/2+.6)*mm,0);k.put(g,box(1.2,H-1,D-1,shell),(W/2-.6)*mm,0,0);k.put(g,box(W-6,H-4,D-24,dark),0,0,0);root.add(g);
  const s=plate(D-14,H-1.2,1.2,shell,sl.map(l=>l.map(([x,y])=>[x+7,y])),.1);put(L,s,[-7,0],-1.2);put(L,plate(13,H-1.2,1.2,shell,[],.1),[D/2-7.2,0],-1.2);put(L,box(D-8,H-6,.4,dark),[0,0],-3.2);
  for(const p of [[1150,235],[562,632]])put(L,b.screw(2.6*px,1),[(p[0]-600)/6,(330-p[1])/6],.1);
  k.part('chassis',g,{zoom:14});k.part('chassis',s,{zoom:12});put(L,plate(1,1,.01,shell),[0,0],-2);
  const vent=k.group(L,(181+24.25*17-600)/6*mm,(330-424)/6*mm,.1*mm),hit=new T.Mesh(new T.PlaneGeometry(141*mm,46*mm),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));vent.add(hit);k.part('vents',vent,{zoom:8});
  /* front plate with the cut-outs seen in the photo */
  const c1=P(443.5,505.5),c2=P(768.5,505.5);
  const fp=plate(W,H,1.6,paint,[rect(...P(628.5,189.5),79.6,25.8),circ(...c1,12),circ(...c2,12),rect(...P(595,757),14.6,7),rect(...P(940,757),14.6,7),circ(...P(714,746),4),circ(...P(816,746),4),rect(...P(1092,506),12.6,7)],.3);put(F,fp,[0,0]);k.part('front',fp,{zoom:11});
  for(const y of [-1,1])put(F,box(W,1.1,8,paint),[0,y*(H/2-.55)],-4);
  lights(205,[117,163,209,256]);for(const p of [[208,67],[208,315],[1059,71],[1293,71],[1293,318]])put(F,pan(2.5),P(...p),1.6);
  lcd(628.5,189.5);keys({up:[1178,96],left:[1081,193],ok:[1176,193],right:[1269,193],down:[1178,288],back:[1082,291]});
  /* two metal connector plates, 31 x 26 mm, with their opposite screws */
  const shellp=c=>{const g=new T.Group,pl=k.shape(rect(0,0,31,26.2).flatMap(([x,y])=>{const r=2.4,a=Math.atan2(y,x),q=Math.floor((a+Math.PI*2)%(Math.PI*2)/(Math.PI/2));return[0,1,2,3].map(i=>{const t=(q+i/3)*Math.PI/2;return[x-Math.sign(x)*r+Math.cos(t)*r,y-Math.sign(y)*r+Math.sin(t)*r]})}).map(p=>p.map(v=>v*mm))),h=new T.Path;h.absarc(0,0,11.2*mm,0,Math.PI*2,true);pl.holes.push(h);const e=new T.ExtrudeGeometry(pl,{depth:1.8*mm,bevelEnabled:true,bevelSize:.3*mm,bevelThickness:.3*mm,bevelOffset:-.3*mm,curveSegments:40});g.add(k.mesh(e,chrome));g.add(k.mesh(b.lathe([[11.2,-10],[11.2,2.2],[11.9,2.4],[12.2,2.1]].map(p=>p.map(v=>v*px)),48),(()=>{const m=chrome.clone();m.side=T.DoubleSide;return m})()));for(const [x,y] of [[12.3,9.6],[-12.3,-9.6]])put(g,b.screw(2.9*px,1,'#8d9294'),[x,y],2);put(g,k.cyl(11.2*mm,.4*mm,dark),[0,0],-10);return g};
  {const g=shellp(),n=b.bncs([[0,0]],.82);put(g,n,[0,0],-8.5);put(F,g,c1,1.6);k.part('sdi',g,{zoom:5.5})}
  {const g=shellp(),w=8.4,h=13.6,o=(z)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-2.6],[w/2-2.4,h/2],[-w/2+2.4,h/2],[-w/2,h/2-2.6]].map(p=>p.map(v=>v*mm*z));
   put(g,rb(14,17,3,1,blk),[0,0],-9.6);const sh=k.shape(o(1)),i=new T.Path;o(.86).slice().reverse().forEach(([x,y],n)=>n?i.lineTo(x,y):i.moveTo(x,y));sh.holes.push(i);put(g,k.ext(sh,5.4*mm,chrome,.1*mm),[0,0],-7);put(g,box(2.6,9.4,4,b.body('#17191b')),[0,-.3],-5);
   const l=[];for(const x of [-1,1])for(const y of [-2.6,0,2.6])l.push([b.bx(.3*px,1.2*px,3.4*px),x*1.42*mm,(y-.3)*mm,-6.6*mm]);g.add(b.merge(l,k.mat('#d9b45a',{metalness:.8,roughness:.3})));put(F,g,c2,1.6);k.part('dv',g,{zoom:5.5})}
  {const g=new T.Group;g.add(rb(15.6,15.6,2.4,.6,k.mat(dim('#8f9698',.4),{roughness:.6,envMapIntensity:.2})));const e=k.rbox(12.6*mm,6.3*mm,3.4*mm,.8*mm,k.mat(dim('#1296dc',.45),{roughness:.4,envMapIntensity:.25}),.5*mm);e.rotation.x=.12;put(g,e,[0,0],2.2);put(F,g,P(1090.5,506),1.6);k.part('power',g,{zoom:5})}
  const usb=()=>{const g=new T.Group;g.add(k.frame(14.6*mm,7.2*mm,2*mm,.7*mm,.5*mm,chrome));put(g,box(13,5.8,.4,dark),[0,0],-5);put(g,box(11.4,2.1,5,b.body('#25282b')),[0,1],-4.4);const l=[];for(let i=-1.5;i<2;i++)l.push([b.bx(1.1*px,.3*px,4*px),i*2.4*mm,-.2*mm,-4.2*mm]);g.add(b.merge(l,k.mat('#d9b45a',{metalness:.8,roughness:.3})));return g};
  for(const [x,i] of [[595,592],[940,940]]){const g=usb();put(F,g,P(x,757),.6);k.part('usb',g,{zoom:4.6})}
  const ink=k.mat('#9ea4a7',{roughness:.7,envMapIntensity:.15}),stroke=(o,pts,w,P0)=>{for(let i=0;i<pts.length-1;i++)put(F,k.mesh(new T.ShapeGeometry(k.shape(pill(...pts[i],...pts[i+1],w).map(p=>p.map(v=>v*mm)))),ink),P0,1.72)};
  for(const x of [592,940]){const p=P(x,823);stroke(0,[[-3.6,0],[3.4,0]],.45,p);stroke(0,[[-1.6,0],[-.2,1.4],[1.4,1.4]],.35,p);stroke(0,[[-.8,0],[.5,-1.4],[1.6,-1.4]],.35,p);put(F,k.cyl(.8*mm,.05*mm,ink),[p[0]-3.6,p[1]],1.7);put(F,k.mesh(new T.ShapeGeometry(k.shape([[3.2,-.7],[4.4,0],[3.2,.7]].map(q=>q.map(v=>v*mm)))),ink),p,1.72)}
  {const p=P(714,826);stroke(0,[[-1.9,-1.9],[.6,.6]],1,p);put(F,k.cyl(1.05*mm,.05*mm,ink),[p[0]+1,p[1]+1],1.7);for(const r of [2.3,3.1])stroke(0,[0,1,2,3].map(i=>{const t=.1+i*.45;return[1+Math.cos(t)*r*.8,1+Math.sin(t)*r*.8]}),.3,p)}
  {const p=P(820,826);stroke(0,[[0,-1.4],[0,2.6]],.45,p);put(F,k.mesh(new T.ShapeGeometry(k.shape([[-.8,2.2],[.8,2.2],[0,3.4]].map(q=>q.map(v=>v*mm)))),ink),p,1.72);for(const [y,r] of [[0,1.1],[0,1.8]])for(const s of [-1,1])stroke(0,[0,1,2,3].map(i=>{const t=-.7+i*.47;return[s*Math.cos(t)*r,y+Math.sin(t)*r]}),.3,p);for(const r of [1,1.7])stroke(0,[0,1,2,3].map(i=>{const t=Math.PI+.7+i*.58;return[Math.cos(t)*r,-1.3+Math.sin(t)*r]}),.3,p)}
  for(const [x,c,i] of [[714,'#d8697a','mic'],[816,'#5fc47c','line']]){const g=new T.Group,m=k.mat(dim(c,.5),{roughness:.45,envMapIntensity:.25,side:T.DoubleSide});g.add(k.mesh(b.lathe([[1.9,-6],[1.9,1.6],[3.1,1.6],[3.5,1.2],[3.5,-1]].map(p=>p.map(v=>v*px)),36),m));put(g,k.cyl(1.9*mm,.3*mm,dark),[0,0],-5);put(F,g,P(x,746),1.2);k.part(i,g,{zoom:4})}
  {const g=new T.Group;g.add(k.box(92.3*mm,12.4*mm,.2*mm,b.body('#565e64',{roughness:.7})));put(g,k.text('Direkt-länk 400SDI',{h:4.3*mm,color:'#f2f4f5',w:700}),[0,0],.3);put(F,g,P(771,667),1.7)}
  sticker(196,777,38.4,16.8);
  for(const x of [-1,1]){const f=k.mesh(b.lathe([[0,0],[10,0],[10.6,1],[10.8,8]].map(p=>p.map(v=>v*px)),36),blk);f.rotation.x=-Math.PI/2;k.put(root,f,x*(W/2-15)*mm,(-H/2-8)*mm,(D/2-14)*mm);k.part('feet',f,{zoom:7})}
  rear();return}
 /* ---------- rack housings ---------- */
 const vs=[];
 const lidY=y=>-(D/2-(1520-y)/4);       /* photo y on the lid (1520 = front edge) to face coordinates, front edge at -D/2 */
 if(!hd){for(const o of [202,1338])for(let i=0;i<6;i++)vs.push(rect((o+32.4*i-850)/4,lidY(1363),4,20.5));for(const [o,n] of [[210,6],[688,12],[1340,6]])for(let i=0;i<n;i++)vs.push(rect((o+31.8*i-850)/4,lidY(125),4,20.5));for(const x of [626,1117])vs.push(circ((x-850)/4,lidY(1440),6.2))}
 {const g=new T.Group;for(const s of [-1,1])k.put(g,box(1.2,H-1,D-3,steel),s*(W/2-.6)*mm,0,0);k.put(g,box(W-1,1.2,D-3,steel),0,(-H/2+.6)*mm,0);k.put(g,box(W-4,H-4,D-44,dark),0,0,-2*mm);root.add(g);
  const l=plate(W+.4,D-3,1.4,lid,vs,.15);put(Tp,l,[0,1.5],-1);put(Tp,box(W-10,D-20,.4,dark),[0,0],-2);k.part('chassis',g,{zoom:18});k.part('chassis',l,{zoom:18});
  /* folded edge of the lid along both sides */
  for(const f of [L,k.face(root,'rear',W/2*mm,0,0)])put(f,plate(D-4,hd?14:8.6,.9,lid,[],.1),[0,H/2-(hd?7:4.3)-.2],.1)}
 if(!hd){
  for(const x of [626,1117]){const X=(x-850)/4;put(Tp,k.cyl(5.6*mm,1*mm,chrome),[X,lidY(1440)],-1.4);put(Tp,k.frame(5*mm,3*mm,.3*mm,.4*mm,.2*mm,dark),[X+1.5,lidY(1503)],.4);for(const y of [1287,1330])put(Tp,k.mesh(b.lathe([[2.4,0],[1.9,.8],[0,1.1]].map(p=>p.map(v=>v*px)),18),chrome),[X,lidY(y)],.35)}
  for(const y of [1405,1450])put(Tp,box(84,.9,.35,lid),[(870-850)/4,lidY(y)],.45);
  /* left side: two raised dimples with a screw, and the small rear screw */
  const X=x=>x/4-D/2;for(const x of [205,770]){const d=k.ext(k.shape(pill(X(x),-7.5,X(x),7.5,9).map(p=>p.map(v=>v*mm))),.5*mm,steel,.45*mm);put(L,d,[0,-1.5],-.2);put(L,pan(2.6),[X(x)-2.4,-.8],.75)}
  put(L,pan(2.2),[X(30),-6.5],.05);put(L,box(4,2,.2,dark),[X(1083),11.3],.05);put(L,box(4,4.4,.2,dark),[X(1085),-12],.05);put(L,k.cyl(2.6*mm,.2*mm,dark),[X(1068),2],.05)}
 else{
  /* sliding rail on the left side, 3 px = 1 mm */
  const X=x=>x/3-D/2,Y=y=>(132-(y-178))/3,g=new T.Group,brass=k.mat('#b08a3e',{metalness:.7,roughness:.4}),ral=k.mat(dim('#b8b19f',.36),{metalness:.55,roughness:.5,envMapIntensity:.4}),y0=Y(300),h=147/3;
  put(g,box(D-28,h,1.6,ral),[-14,y0],1);for(const s of [-1,1])put(g,rb(D-28,4,3.4,1,ral,.4),[-14,y0+s*(h/2-2)],.6);
  for(const x of [475,930])for(const y of [262,336])put(g,rb(15,9,1.2,1,chrome,.4),[X(x),Y(y)],1.6);
  for(const y of [250,345]){const w=new T.Group;w.add(k.mesh(b.lathe([[0,0],[7,0],[7,2],[5.4,2],[5.4,5],[7,5],[7,7],[0,7]].map(p=>p.map(v=>v*px)),30),brass));put(w,k.cyl(3*mm,.5*mm,steel),[0,0],7);put(g,w,[-D/2+1,Y(y)],-1)}
  const c=new T.Group,P2=l=>k.ext(k.shape(pill(...l,6).map(p=>p.map(v=>v*mm))),2.2*mm,blk,.4*mm);put(c,P2([X(95),Y(304),X(250),Y(276)]),[0,0],1.6);put(c,P2([X(250),Y(296),X(370),Y(300)]),[0,0],1.6);put(c,P2([X(110),Y(312),X(300),Y(348)]),[0,0],1.6);g.add(c);
  L.add(g);k.part('rail',g,{zoom:12})}
 /* ---------- rack fronts ---------- */
 const hs=[],lx=hd?1335.5:1310,ly=hd?255:92;
 if(hd){for(let i=0;i<12;i++)hs.push(pill(...P(322+57.4*i,322),...P(462+57.4*i,176),4));hs.push(pill(...P(1015,322),...P(1094,236),4),pill(...P(1069,322),...P(1094,294),4));for(let i=0;i<5;i++)hs.push(pill(...P(1342+57*i,150),...P(1440+57*i,40),4));hs.push(rect(...P(679,72.5),314.5,31.4))}
 else{const o=id=='o400'?22:id=='orx'?0:11;for(let i=0;i<12;i++){const s=i>9&&id!='o400';hs.push(pill(...P(178+o+59.6*i-(s?33:0),s?117:id=='o400'?143:141),...P(292+o+59.4*i,40),3.7))}}
 hs.push(rect(...P(lx,ly),80.6,25.6));const sw=hd?[112,254]:id=='orx'?[95,73]:id=='orouter'?[110,75]:null;if(sw)hs.push(rect(...P(...sw),25,8.6));
 {const g=new T.Group;put(g,plate(W,H,1.6,paint,hs,.25),[0,0]);if(hd){put(g,box(212,40,.5,dark),P(700,250),-19);put(g,box(88,32,.5,dark),P(1510,95),-19)}else put(g,box(200,33,.5,dark),P(560,90),-19);F.add(g);const c=hd?P(700,250):P(560,90);k.part('grille',g,{zoom:9,at:[c[0]*mm,c[1]*mm,0]});for(const y of [-1,1])put(F,box(W,1.1,12,paint),[0,y*(H/2-.55)],-6)}
 if(sw)rocker(sw);
 if(hd){lights(1135,[232,254,276,298]);for(const p of [[1140,205],[1134,327],[1543,196],[1652,196],[1647,318]])put(F,pan(2.6),P(...p),1.6);keys({up:[1599,211],left:[1552,258],ok:[1599,258],right:[1643,258],down:[1598,305],back:[1551,305]});
  sticker(112,317,36.2,16);{const g=new T.Group;g.add(k.box(88*mm,11.6*mm,.2*mm,b.body('#2a1512',{roughness:.5})));put(g,k.text('Direkt-länk 400HDSDI',{h:4.4*mm,color:'#e9ecee',w:700}),[-1,0],.3);put(F,g,P(229,185),1.7)}
  /* three drive carriers in a steel frame */
  const g=new T.Group,car=b.body('#17181a',{roughness:.5}),wine=k.mat(dim('#a8475a',.42),{roughness:.5,envMapIntensity:.2}),fc=P(679,72.5);put(g,box(314,31,.5,dark),fc,-16);put(g,k.frame(315.5*mm,32.4*mm,2*mm,.9*mm,.4*mm,steel),fc,.6);
  for(const [x0,x1] of [[70,478],[492,893],[906,1304]]){const c=new T.Group,cx=(x0+x1)/2,w=(x1-x0)/4,h=29,[ox,oy]=P(cx,72.5),at=(x,y)=>{const p=P(x,y);return[p[0]-ox,p[1]-oy]},ho=[];for(let n=0;n<15;n++)for(const y of [45,72])ho.push(rect(...at(x0+25+23.2*n,y),4.6,4.4));
   c.add(plate(w,h,1.4,car,ho,.15));put(c,rb((x1-x0-60)/4,7.6,2.4,.8,car,.5),at(cx-8,108),1.2);put(c,rb(14.5,7.8,3.6,.8,wine,.6),at(x0+343,108),1.5);put(c,rb(15,5,3,1.2,k.mat('#54585b',{metalness:.5,roughness:.4,envMapIntensity:.5}),.6),at(x0+298,107),1.5);
   for(const y of [45,72]){put(c,k.ring(1.8*mm,1.3*mm,.5*mm,'#3a3d40'),at(x1-16,y),1.4);put(c,k.cyl(1.3*mm,.3*mm,dark),at(x1-16,y),1.4)}put(g,c,[ox,oy],-.4)}
  F.add(g);k.part('bays',g,{zoom:9,at:[fc[0]*mm,fc[1]*mm,0]})}
 else{const o=id=='o400'?8:0;lights(1094+o*1.8,o?[56,79,100,122]:[59,81,103,125]);for(const p of o?[[1115,32],[1111,153],[1540,32],[1658,32],[1652,152]]:[[1099,33],[1091,154],[1538,32],[1659,32],[1656,153]])put(F,pan(2.6),P(...p),1.6);keys({up:[1599,47],left:[1551,94],ok:[1599,93],right:[1643,95],down:[1598,143],back:[1549,o?142:147]});
  id=='o400'?sticker(91,133,36.6,16):sticker(id=='orx'?79:92,135,36.6,16);
  if(!o)name(id=='orx'?'Direkt-mottagare SDIx2':'Direkt-router 2000IP',id=='orx'?885:905,155,4.4,id=='orx'?'#17331c':'#f1f6fb')}
 lcd(lx,ly);
 /* brackets with oval holes and a bow handle */
 for(const s of [-1,1]){const g=new T.Group,w=28.8,x=s*(W/2+w/2),h=hd?33:18.2,o=11.8;put(g,plate(w,H-1.2,2,blk,(hd?[4,-13]:[15.5,0,-15.5]).map(y=>pill(s*(w/2-8.4)-1.4,y,s*(w/2-8.4)+1.4,y,6.4)),.2),[x,0],-1.6);put(g,box(2,H-1.2,52,blk),[s*(W/2+1),0],-26);
  const hx=s*(W/2+o),c=new T.CatmullRomCurve3([[h,0],[h,.55],[h*.82,.88],[h*.4,1],[-h*.4,1],[-h*.82,.88],[-h,.55],[-h,0]].map(([y,z])=>new T.Vector3(hx*mm,y*mm,z*33*mm)),false,'catmullrom',.35),sh=new T.Shape,a=7*mm,e=2.9*mm,r=2.2*mm;sh.moveTo(-a+r,-e);sh.lineTo(a-r,-e);sh.absarc(a-r,-e+r,r,-Math.PI/2,0);sh.lineTo(a,e-r);sh.absarc(a-r,e-r,r,0,Math.PI/2);sh.lineTo(-a+r,e);sh.absarc(-a+r,e-r,r,Math.PI/2,Math.PI);sh.lineTo(-a,-e+r);sh.absarc(-a+r,-e+r,r,Math.PI,Math.PI*1.5);
  g.add(k.mesh(new T.ExtrudeGeometry(sh,{steps:80,extrudePath:c,curveSegments:5}),blk));F.add(g);k.part('ears',g,{zoom:8})}
 if(id=='orx')IO_REAR(k,R,W,H,D,{put,box,rb,plate,rect,circ,dim,steel,chrome,dark,blk,paper,pan});else rear()};
