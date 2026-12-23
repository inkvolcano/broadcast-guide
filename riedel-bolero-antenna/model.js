/* Riedel Bolero antenna. Millimeters, S = 1/40 unit. y = 0 is the bottom edge, x = 0 the middle, z = 0 the foremost point, back = -67.1.
   Shape: figures 217 and 218 of manual 3.1 (p. 177), measured: front 5.416 px, bottom 4.99 px, rear 5.43 px, side 5.455 px per mm. Colours and lettering: figure 210 (p. 170). */
window.BOLANT=k=>{
 const R=RIEDEL(k),{T,S,b,put,blk,rb,cyl,ring,text,glow,ext,rrs,poly,holeR,steel,flat,lathe}=R,two=T.DoubleSide;
 const M=(c,o={})=>{const m=k.mat(c,{roughness:.6,metalness:.05,envMapIntensity:.4,...o});m.side=two;return m};
 const shell=M('#1d2224'),dk=M('#14181a'),key=M('#0f1112'),red=M('#c22410',{roughness:.5}),metal=M('#16191b',{metalness:.2}),fin=M('#1a1e20'),ink='#e2e6e7',f=new T.Group;f.position.y=-95*S;k.scene.add(f);
 const mesh=(P,nu,flatS)=>{const v=[],ix=[],nv=P.length/nu;P.forEach(q=>v.push(...q.map(a=>a*S)));for(let j=0;j<nv-1;j++)for(let i=0;i<nu-1;i++){const a=j*nu+i;ix.push(a,a+1,a+nu,a+1,a+nu+1,a+nu)}let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);if(flatS)g=g.toNonIndexed();g.computeVertexNormals();return k.mesh(g,shell)};
 const lerp=(L,q)=>{for(let i=1;i<L.length;i++)if(q<=L[i][0]){const t=(q-L[i-1][0])/(L[i][0]-L[i-1][0]);return L[i-1][1]+(L[i][1]-L[i-1][1])*t}return L.at(-1)[1]};
 const zf=y=>lerp([[0,-1.4],[3,-1.1],[91,-1],[99,0],[114.5,0],[180.6,-1.5]],y),bow=x=>-1.2*(x/93.4)**2;
 const body=new T.Group;f.add(body);
 /* front, with the sunk window for display and buttons */
 {const X=[-93.4,-80,-67.6,-65,-45,-22,0,22,45,65,67.6,80,93.4],Y=[0,3,45,91,95,99,114.5,117,140,164.9,166.5,180.6],P=[];for(const y of Y)for(const x of X)P.push([x,y,(Math.abs(x)<=65&&y>=117&&y<=164.9)?-4.2:zf(y)+bow(x)]);body.add(mesh(P,X.length,1))}
 /* rounded corners and sides; the lower edge runs up towards the back (figure 218) */
 const cs=[[93.4,-1.2],[96.2,-1.6],[98.6,-3],[100.4,-5.2],[101.5,-8.5],[102.4,-17],[103.4,-27],[104.4,-38],[105.2,-47.6]],low=z=>z>-12.5?0:1.6+(-z-12.5)*.48,topY=z=>180.6+(-z)/47.6*2.4;
 for(const d of [-1,1]){const P=[],n=cs.length;for(const t of [0,.12,.3,1,2,3]){for(const [x,z] of cs){const l=low(z),y=t<=1?l+(20-l)*t:t==2?100:topY(z),nar=y<18?(1-y/18)**2*3.2:0;P.push([d*(x-nar),y,z+(z>-4?zf(Math.max(0,y)):0)*(1-(z+1.2)/-7.3)])}}body.add(mesh(P,n))}
 /* bevel and top */
 {const o=[],i=[],xs=[-93.4,-45,0,45,93.4];const c2=cs.slice(1);for(const [x,z] of [...c2].reverse())o.push([-x,topY(z),z-(z>-4?1.5*(1-(z+1.2)/-7.3):0)]);for(const x of xs)o.push([x,180.6,-1.5+bow(x)]);for(const [x,z] of c2)o.push([x,topY(z),z-(z>-4?1.5*(1-(z+1.2)/-7.3):0)]);
  for(const [x,,z] of o)i.push([Math.sign(x)*Math.min(Math.abs(x),101.3-(z>-4.6?2:0)+(-z)/47.6*.6),187.2+(-Math.min(z,-4.6)-4.6)/43*2+(1-(x/101)**2)*.9,Math.min(z,-4.6)]);body.add(mesh([...o,...i],o.length,1));
  const c=i.map(q=>[q[0],q[1]-.0,-47.6]);body.add(mesh([...i,...c.map((q,j)=>[i[j][0],189.4+(1-(i[j][0]/101)**2)*.7,-47.6])],i.length))}
 /* back plate */
 {const s=poly([[-105.2,20],[105.2,20],[105.2,183],[101.6,189.4],[-101.6,189.4],[-105.2,183]]);put(body,ext(s,1.5,shell,0),[0,0],-48.6)}
 k.part('body',body,{zoom:14,at:[60*S,45*S,0]});

 /* ---------- front ---------- */
 const ff=k.face(f,'left',0,0,0),W=-4.2;
 {const g=new T.Group;g.add(k.rbox(60.4*S,41*S,.4*S,.6*S,M('#34393b'),.1*S));put(g,k.screen(58*S,38.7*S,900,BLA.draw),[0,0],.46);k.part('disp',put(ff,g,[-31.5,141.1],W),{zoom:6})}
 {const c=[42.1,141];const mid=new T.Group;mid.add(ring(9.8,8.5,.5,dk));mid.add(lathe([[8.4,0],[8.4,1.5],[7.8,2.3],[0,2.6]],red,48));k.part('ok',put(ff,mid,c,W),{zoom:4,press:1});
  ['right','up','left','down'].forEach((n,i)=>{const s=new T.Shape,e=.62,a0=i*Math.PI/2,ro=16.9,ri=11.2;const p=[];for(let q=0;q<=14;q++){const a=a0-e+q/14*2*e;p.push([Math.cos(a)*ro,Math.sin(a)*ro])}for(let q=14;q>=0;q--){const a=a0-e+.03+q/14*(2*e-.06);p.push([Math.cos(a)*ri,Math.sin(a)*ri])}p.forEach(([x,y],j)=>s[j?'lineTo':'moveTo'](x*S,y*S));s.closePath();
   const g=new T.Group;g.add(ext(s,1.7,key,.5));const m=flat(k.box(.9*S,3*S,.15*S,M('#c9cdcf')));m.rotation.z=i%2?0:Math.PI/2;put(g,m,[Math.cos(a0)*14,Math.sin(a0)*14],2.25);k.part('nav',put(ff,g,c,W),{zoom:5,press:1})})}
 const lamp=(id,parent,o,p,z,c,zoom=2.5)=>{const m=glow(c?c[0]:'#c5cacc',c?c[1]:'#5d6265');o(m).traverse(q=>q.userData.ink=1);return m};
 {const m=glow('#c5cacc','#5d6265'),q=new T.Group;q.add(rb(6.6,4,.5,.4,dk,.1));const l=rb(5.6,3,.5,.2,m,.1);put(q,l,[0,0],.2);k.part('st',put(ff,q,[0,108.6],-.15),{zoom:3})}
 {const g=new T.Group,m=M('#080a0b');g.add(flat(ring(2.4,1.9,.15,m)));for(const r of [4.4,6.1,7.8,9.3])for(const a of [Math.PI/2,-Math.PI/2])put(g,flat(k.mesh(new T.RingGeometry((r-.75)*S,r*S,24,1,a,Math.PI/2),m)),[0,0],.12);const hit=new T.Mesh(new T.CircleGeometry(11*S,20),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.userData.ink=1;put(g,hit,[0,0],.2);k.part('nfc',put(ff,g,[0,75.5],-.95),{zoom:5})}
 text(ff,'BOLERO',[81.6,15],2.9,{c:ink,z:-1.75,w:700});

 /* ---------- Kensington slot, on the right side ---------- */
 {const g=k.face(f,'rear',103.55*S,19.9*S,-27*S),q=new T.Group;q.add(flat(k.rbox(9.2*S,5.4*S,.15*S,2.2*S,dk,0)));put(q,flat(k.rbox(7.8*S,3.8*S,.1*S,1.6*S,blk,0)),[0,0],.15);k.part('lock',put(g,q,[0,0],0),{zoom:4})}

 /* ---------- connector panel. Local x = world x, local y = towards the front ---------- */
 const B=k.face(f,'bottom',0,19*S,0),bx=(x,px)=>[x,-(px-168)/4.99],bt=(t,x,px,h=2.3)=>text(B,t,[x,-(px-40)/6.51],h,{c:ink,z:.12,w:600});
 put(B,rb(200,43,1.2,2,shell,.1),[0,-25],-1.2);
 {const g=new T.Group;g.add(lathe([[11.9,0],[11.9,.8],[11.2,1.4],[9.4,1.4],[8.8,.6],[8.7,.1]],key));g.add(flat(cyl(8.8,.1,blk)));for(const [x,y] of [[-2.4,2.4],[1.8,3.4],[4,-.4],[-4.4,-1.2]])put(g,cyl(1,1.4,steel,{seg:14}),[x,y],.1);const n=k.box(2.6*S,1.8*S,1*S,key);n.rotation.z=-.8;put(g,n,[-5.9,-5.7],.1);k.part('dc',put(B,g,bx(-67.4,292)),{zoom:6})}
 const scr=(x,px,r=3.1)=>{const g=new T.Group;g.add(lathe([[r,0],[r,.5],[r*.85,.9],[0,.9]],key,24));put(g,flat(cyl(r*.42,.1,blk,{seg:6})),[0,0],.9);put(B,g,bx(x,px))};scr(-76.9,234);scr(-58.1,352);
 const dot=(id,x,z,c)=>{const m=glow(c||'#c5cacc',c?c:'#5d6265'),g=new T.Group;g.add(ring(1.9,1.35,.2,dk));const o=cyl(1.35,.4,m,{seg:20});o.userData.ink=1;g.add(o);k.part(id,put(B,g,[x,z]),{zoom:2.6})};
 dot('lpwr',-52.1,bx(0,266)[1]);
 bt('POWER',-67.3,104);bt('10-57 VDC  3A',-67.3,313);
 [12,35,58].forEach((x,i)=>{const g=new T.Group;g.add(lathe([[11.2,0],[11.2,.9],[10.4,1.4],[9.5,1.2],[9.3,.2]],steel,48));g.add(flat(cyl(9.4,.15,key)));put(g,flat(k.box(11.8*S,5.6*S,.1*S,blk)),[0,.8],.2);put(g,flat(k.box(8*S,2*S,.1*S,blk)),[0,-2.8],.2);put(g,flat(k.box(4.6*S,1.7*S,.1*S,blk)),[0,-4.4],.2);for(let j=0;j<8;j++)put(g,k.box(.5*S,2.6*S,.12*S,'#c9a84c'),[(j-3.5)*1.1,2.2],.3);
  const t=new T.Shape,Pt=(a,c)=>[a*S,c*S];t.absellipse(0,0,5*S,2.7*S,0,Math.PI*2);put(g,ext(t,1,steel,.3),[0,13.2],0);k.part(i?'link':'aes',put(B,g,[x,-28.5]),{zoom:5});scr(x-10.2,262,2.8);dot(i?'lp':'lpoe',x-7.2,-14.6);dot(i?'ll':'llnk',x+7.2,-14.6);bt(i?'PWR':'PoE',x-6.7,104);bt('LNK',x+7.3,104)});
 bt('AES67 / CONFIG',12.3,313);bt('LINK',46.7,313);bt('1',35.7,313);bt('2',58.7,313);for(const x of [39.9,53.6])put(B,flat(k.box(4.4*S,.35*S,.05*S,ink)),[x,-41.9],.1);
 {const g=new T.Group;g.add(k.frame(22.4*S,11.4*S,3*S,.5*S,.4*S,dk));g.add(R.usbC());k.part('usb',put(B,g,[78.5,-39]),{zoom:4});dot('lusb',78.5,-31);put(B,R.usbSign(),[95.2,-38.6],.12)}

 /* ---------- arm with the stand mount ---------- */
 {const g=new T.Group,s=poly([[-38.5,-50],[-1.4,-50],[-1.4,-2.5],[-38.5,-2.5]]);const C=(x,y,r)=>{const p=new T.Path;p.absarc(x*S,y*S,r*S,0,Math.PI*2,true);s.holes.push(p)};
  C(...bx(-26.5,248),7.9);C(...bx(-11.4,236),4.6);C(...bx(-21.5,343),5.4);g.add(ext(s,1.6,shell,.2));for(const [x,p,r] of [[-26.5,248,7.9],[-11.4,236,4.6]]){put(g,flat(cyl(r,.1,dk)),bx(x,p),.3)}
  const sc=new T.Group;sc.add(lathe([[4.9,0],[4.9,.7],[4.2,1.2],[0,1.2]],key,30));for(const a of [0,1])put(sc,flat(k.box((a?1:4.6)*S,(a?4.6:1)*S,.1*S,blk)),[0,0],1.2);put(g,sc,bx(-11.4,288),1.6);
  const m=new T.Group;const hx=[...Array(6)].map((_,i)=>[Math.cos(i*Math.PI/3)*9.6,Math.sin(i*Math.PI/3)*9.6]),hs=poly(hx),hp=new T.Path;hp.absarc(0,0,5.6*S,0,Math.PI*2,true);hs.holes.push(hp);m.add(ext(hs,1.6,key,.4));m.add(lathe([[5.6,-15],[5.6,1.4],[6.6,2]],key,40));for(let i=0;i<4;i++)m.add(put(new T.Group,ring(5.6,5.1,.5,M('#33383a')),[0,0],-2-i*2.5));put(m,flat(cyl(5.6,.1,blk)),[0,0],-14);k.part('stand',put(g,m,bx(-21.5,343),1.6),{zoom:6});
  const a=k.face(f,'bottom',0,3.4*S,0);a.add(g);k.part('arm',g,{zoom:9});
  const up=k.box(37.1*S,21*S,1.6*S,shell);up.position.set(-20*S,13*S,-50.6*S);f.add(up)}

 /* ---------- rear: heatsink, bracket, wing screw. Local x = -world x ---------- */
 const N=k.face(f,'right',0,0,0),r=(px,py)=>[(px-885)/5.43,(1141-py)/5.43];
 {const g=new T.Group;put(g,rb(192,157,2,1.5,fin,.2),[0,97.2],48.6);for(let i=0;i<17;i++){const x=(i-8)*8.8,o=k.box(1.3*S,150*S,12*S,fin);put(g,o,[x,97],56.4)}N.add(g);k.part('fins',g,{zoom:10,at:[0,97*S,-60*S]})}
 for(const [x,y] of [[467,162],[1304,162],[393,918],[1377,918]]){const g=new T.Group;g.add(lathe([[4.6,0],[4.6,.6],[4,1],[0,1]],key,30));put(g,flat(cyl(1.6,.1,blk,{seg:6})),[0,0],1);put(N,g,r(x,y),50.1-1.5)}
 {const g=new T.Group,s=new T.Shape,q=(x,y,n)=>s[n||'lineTo'](x*S,y*S);q(-79.5,30.2,'moveTo');q(-35.5,30.2);q(-35.5,14);q(-32.7,11.2);q(-10.2,11.2);q(-7.4,14);q(-7.4,30.2);q(79.5,30.2);q(79.5,170.2);q(-7.4,170.2);q(-7.4,186.6);q(-10.2,189.5);q(-32.7,189.5);q(-35.5,186.6);q(-35.5,170.2);q(-79.5,170.2);s.closePath();
  const C=(x,y,rr)=>{const p=new T.Path;p.absarc(x*S,y*S,rr*S,0,Math.PI*2,true);s.holes.push(p)},K=(x,y,ro,rn,h)=>{const p=new T.Path,a=Math.asin(rn/ro);p.absarc(x*S,y*S,ro*S,Math.PI/2-a,Math.PI/2+a,true);p.absarc(x*S,(y+h)*S,rn*S,Math.PI,0,true);p.closePath();s.holes.push(p)};
  C(-21.5,178.5,5.5);C(-21.5,22,5.5);for(const d of [-1,1]){for(const y of [151.7,68.7])K(d*61.1,y,5.5,2.5,10.2);for(const y of [126.7,43.7])K(d*61.1,y,7.5,3.5,12)}
  const H=(cx,cy,w,h,rr)=>holeR(s,(cx-885)/5.43,(1141-cy)/5.43,w/5.43,h/5.43,rr/5.43);
  for(const d of [-1,1]){const m=x=>885+d*(x-885);for(const [y,h] of [[305,106],[538,86],[657,86],[890,106]])H(m(980),y,108,h,8);for(const [y,h] of [[304,118],[538,98],[657,98],[890,118]])H(m(1076),y,22,h,11);for(const [y,h] of [[258,26],[344,40],[538,98],[657,98],[909,82]])H(m(1130),y,22,h,11);for(const y of [400,454,742,796])H(m(980),y,120,22,11);for(const y of [427,768])H(m(1103),y,84,82,8);for(const y of [527,668])H(m(1218),y,108,22,11)}
  H(552,597,38,76,19);H(1218,597,54,38,19);for(const [y,h] of [[304,118],[538,98],[657,98],[890,118]])H(885,y,22,h,11);
  g.add(ext(s,2,metal,.15));for(const [x,y] of [[613,297],[1157,297],[613,840],[1157,840]]){put(g,ring(3.3,2.2,.5,metal),r(x,y),2);put(g,flat(cyl(2.2,.3,blk)),r(x,y),2)}for(const d of [-1,1]){const o=k.box(2*S,140*S,13*S,metal);put(g,o,[d*78.6,100.2],-6.4)}
  k.part('brk',put(N,g,[0,0],65.1),{zoom:11,at:[0,100*S,0]});k.extra('brk',g)}
 for(const d of [-1,1]){const zp=p=>(p-70)/5.455,yp=p=>(1260-p)/5.455,s=poly([[345,350],[417,408],[417,935],[383,970],[383,1050],[345,1080]].map(([a,c])=>[zp(a),yp(c)]).reverse());for(const y0 of [498,796]){const p=new T.Path;[[348,-40],[368,-40],[384,38],[348,38]].forEach(([a,c],i)=>p[i?'lineTo':'moveTo'](zp(a)*S,yp(y0+c)*S));p.closePath();s.holes.push(p)}
  const m=ext(s,1.4,metal,.1);m.rotation.y=Math.PI/2;m.position.set(d*(d>0?81:82.4)*S,0,0);const w=new T.Group;w.add(m);f.add(w)}
 {const g=new T.Group;put(g,ext(poly([[-3.7,20.6],[2.2,14],[2.2,0.8],[38.7,.8],[38.7,14],[46,20.6],[46,28.6],[-3.7,28.6]].reverse()),1.6,shell,.3),[0,0],49);put(g,rb(30.4,9.6,11,1.4,key,.6),r(1002,993),50);
  const w=new T.Group;w.add(cyl(6.4,8,key));w.add(put(new T.Group,ring(3.4,3,.3,blk),[0,0],8));const ws=new T.Shape;[[-3,0],[-3.4,6],[-2.2,14.5],[2,14.8],[3.4,6],[3,0],[3.2,-6],[2.2,-14],[-2,-14.3],[-3.4,-6]].reverse().forEach(([x,y],i)=>ws[i?'lineTo':'moveTo'](x*S,y*S));ws.closePath();put(w,ext(ws,5,key,.8),[0,0],1);put(g,w,[21.5,16],50.6);k.part('wing',w,{zoom:6,az:-.35});put(N,g,[0,0],0)}
};
