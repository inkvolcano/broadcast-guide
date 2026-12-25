/* Panasonic AG-DVX200, 3D model.
   Built in millimetres inside one group that is scaled by 1/30. The maker offers no separate drawing. The shape is measured on the four views in the
   operating instructions (pages 8 to 11): the camera position of each view was worked out first, so that the same points of the body agree in all four,
   with the length of 374 mm from the specifications in the maker's brochure as the scale. Colours and print come from the photos in the maker's brochure.
   x = distance from the front of the lens hood towards the rear, y up from the underside, z from the lens axis: + is the control side, - the grip side. */
window.CX_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-215/30,-110/30,0);k.scene.add(M);
 /* woven look of the band, the hood sides and the top of the grip */
 const weave=(()=>{const c=document.createElement('canvas'),n=c.width=c.height=128,g=c.getContext('2d'),q=n/8;for(let y=0;y<8;y++)for(let x=0;x<8;x++){const a=((x+y)%4)<2,v=g.createLinearGradient(x*q,y*q,a?x*q:(x+1)*q,a?(y+1)*q:y*q);v.addColorStop(0,a?'#5b6065':'#1c1e21');v.addColorStop(.5,a?'#82888e':'#26292c');v.addColorStop(1,a?'#4e5357':'#17191b');g.fillStyle=v;g.fillRect(x*q,y*q,q,q)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/14,1/14);t.anisotropy=8;return t})();
 const CARB=mt('#6d7276',{roughness:.45,metalness:.25,name:'carbon'});CARB.map=weave;
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#2a2d31',{roughness:.5}),RIB=mt('#17191b',{roughness:.7}),RED=mt('#8e0a18',{roughness:.4,metalness:.25}),RED2=mt('#760814',{roughness:.45,metalness:.25}),LAMP=mt('#4a1c1c',{roughness:.25}),PAD=rough('#16181a','pad',{roughness:.95,metalness:0}),REDB=mt('#d3262a',{roughness:.45}),W1='#e9eceb',OR='#e39a3b';
 for(const [q,f] of [[BODY,.5],[PLATE,.62],[NI,.8]])q.color.multiplyScalar(f);
 const F=new T.Group;F.rotation.y=-PI/2;M.add(F);                // seen from the front: local x = z, local z = -x
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),X=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,X);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const px=(pts,x0,x1,m,b=.6)=>add(F,plate(pts,x1-x0,m,b),0,0,-x1);       // prism along x, outline in [z,y]
 const pz=(pts,z0,z1,m,b=.6,g=M)=>add(g,plate(pts,z1-z0,m,b),0,0,z0);     // prism along z, outline in [x,y]
 const cap=(r,m,dx=0)=>{const c=r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length,a[2]+p[2]/r.length],[0,0,0]);c[0]+=dx;const o=solid(r.flatMap((p,i)=>[...p,...r[(i+1)%r.length],...c]),m);return o};
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP),X=[1,0,0],Z=[0,0,1],Y=[0,1,0],up=[0,0,-1];
 const wv=m=>{m.traverse(o=>{const g=o.geometry;if(!g||g.index)return;const p=g.attributes.position,u=g.attributes.uv,a=new T.Vector3,b=new T.Vector3,c=new T.Vector3;for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);c.fromBufferAttribute(p,i+2).sub(a);b.cross(c);const x=Math.abs(b.x),y=Math.abs(b.y),z=Math.abs(b.z);for(let j=i;j<i+3;j++)x>y&&x>z?u.setXY(j,p.getZ(j),p.getY(j)):y>z?u.setXY(j,p.getX(j),p.getZ(j)):u.setXY(j,p.getX(j),p.getY(j))}});return m};
 const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>mix(a,b,i/n));
 const ly=87;

 /* ================= lens ================= */
 {const L=add(F,new T.Group,0,ly,0),ribs=(id,x0,x1,r,n,m,a0=0,a1=2*PI,g=new T.Group)=>{const full=a1-a0>6.2;if(full)g.add(lz([[r-1.2,-x1],[r-.6,-x1],[r-.6,-x0],[r-1.2,-x0]],m));for(let i=0;i<n;i++){const a=a0+(i+.5)/n*(a1-a0),b=k.box(1.5,(a1-a0)*r/n*.55,x1-x0-.8,m);add(g,b,Math.cos(a)*(r-.55),Math.sin(a)*(r-.55),-(x0+x1)/2);b.rotation.z=a}L.add(g);if(id)k.part(id,g,{n:[1,.1,.12],zoom:9});return g};
  L.add(lz([[44,-212],[52.4,-210],[52.4,-147],[50.4,-145.6],[50.2,-137.6],[49.4,-137.2],[49.4,-134.2],[50,-134],[50,-127.6],[49.4,-127.4],[49.4,-121.6],[50.4,-121],[50.4,-116.8],[50.8,-116.6],[50.8,-104.6],[50.6,-104.4],[50.6,-95],[52.6,-91],[54.4,-88.4],[54.8,-85],[54.8,-64.8],[54.6,-64.6],[54.8,-60.6],[53.4,-58],[53.4,-50],[51.6,-48]],BLK,.85));
  ribs('focusr',65.4,84.4,56.4,118,RIB);ribs('irisr',128,133.8,51.6,150,RIB);
  /* zoom ring: ribbed blocks with the scale between them, and the pin that can be moved to its holder on the handle */
  {const g=new T.Group,d=PI/180;g.add(lz([[51,-116.2],[51.9,-116],[51.9,-105.2],[51,-105]],RIB));const nums=[['12.8',-2],['20',19],['30',39],['54',60.5]];for(const [s,a] of nums)at(k.text(s,{h:3.1,color:OR}),[-0,Math.sin(a*d)*52,0],[0,Math.sin(a*d),Math.cos(a*d)],[-1,0,0],g).position.set(Math.cos(a*d)*52,Math.sin(a*d)*52,-110.6);
   g.children.slice(1).forEach((h,i)=>{const a=nums[i][1]*d;h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-Math.sin(a),Math.cos(a),0),new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0)))});
   for(const [a,b] of [[4.5,13],[25,33],[45,54],[67,76],[82,96],[104,118],[126,140],[148,162],[170,184],[192,206],[214,228],[236,250],[258,272],[280,334]])ribs(0,105.4,115.8,53.4,Math.round((b-a)/2.6),RIB,a*d,b*d,g);
   k.part('zoomr',g,{n:[1,.1,.12],zoom:9});const p=new T.Group,a=-16*d;p.add(k.cyl(2.8,7.4,BLK,{top:2.6}));p.add(k.put(new T.Group,k.cyl(2.2,.3,PLATE),0,0,7.4));add(L,p,Math.cos(a)*51.6,Math.sin(a)*51.6,-110.6);p.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(Math.cos(a),Math.sin(a),0));k.part('zpin',p,{n:[1,.1,.2],zoom:6})}
  const ring=(s,x,r,q0,h,c)=>{let q=q0;const w=c=>({' ':.36,'-':.45,'.':.3,'=':.62,'1':.5,'I':.32,'m':.92,'M':.86,'f':.42,'/':.42}[c]||.64)*h*1.16;[...s].forEach((ch,i)=>{const u=w(ch),a=(q+u/r*28.65)*PI/180;q+=u/r*57.3;if(ch==' ')return;at(k.text(ch,{h,color:c&&i<c?'#e0382f':'#e9eceb'}),[x,ly+Math.sin(a)*r,Math.cos(a)*r],[0,Math.sin(a),Math.cos(a)],[-1,0,0])})};
  ring('13x OPTICAL ZOOM ø72 mm f=12.8-167 mm',99.6,50.75,-24,2.5,3);ring('5 AXIS HYBRID IMAGE STABILIZER',119,50.6,-22,2.3);
  at(rect(.7,2.6,.1,'#cfd3d3'),[119,ly+Math.sin(1.02)*50.5,Math.cos(1.02)*50.5],[0,Math.sin(1.02),Math.cos(1.02)],[-1,0,0]);
  /* front: bayonet for the hood, filter thread, glass */
  L.add(lz([[53.4,-50],[53,-47.4],[47.6,-47.4],[47.4,-50],[41,-50],[40.6,-46.6],[36.6,-46.6],[36.2,-51],[33,-53],[32.6,-55],[28.6,-57],[28,-60]],PLATE,.9));
  for(let i=0;i<5;i++){const a=.5+i*PI*2/5,p=[];for(let j=0;j<=10;j++)p.push([Math.cos(a+j*.075)*47.8,Math.sin(a+j*.075)*47.8]);for(let j=10;j>=0;j--)p.push([Math.cos(a+j*.075)*43.4,Math.sin(a+j*.075)*43.4]);add(L,plate(p,1.8,BLK,.2),0,0,-49.6)}
  k.part('lens',add(L,lz([[28,-60],[22,-57],[14,-54.6],[7,-53.4],[0,-53]],k.mat('#10261f',{roughness:.05,metalness:.35}),.5)),{n:[-1,0,.12],zoom:9})}

 /* ================= lens hood ================= */
 {const H=new T.Group;M.add(H);const oct=(w,y0,y1,cz,cy)=>[[w-cz,y1],[w,y1-cy],[w,(y0+y1)/2],[w,y0+cy],[w-cz,y0],[0,y0],[cz-w,y0],[-w,y0+cy],[-w,(y0+y1)/2],[-w,y1-cy],[cz-w,y1],[0,y1]];
  const dense=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return [0,.25,.5,.75].map(u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)])}),row=(x,p)=>p.map(([z,y])=>[x,y,z]);
  const O=[[1.2,83.4,25.6,146.6,14,23.4],[10.6,84.2,25,147,14,23.8],[11,84.8,24.4,147.6,14.4,24.2],[25,84.6,25,147,14.6,24],[39,83,26,146,15,23.6]].map(([x,...a])=>[x,dense(oct(...a))]),cir=(r,p=O[0][1])=>p.map(([z,y])=>{const a=Math.atan2(y-ly,z);return [Math.cos(a)*r,ly+Math.sin(a)*r]});
  H.add(skin([row(0,dense(oct(82.6,26.4,145.8,13.8,23))),row(1.2,O[0][1]),row(10.6,O[1][1])],BODY,{ring:true,lim:.86}));H.add(wv(skin([row(10.6,O[1][1]),row(11,O[2][1]),row(25,O[3][1]),row(39,O[4][1])],CARB,{ring:true,lim:.86})));
  const c=cir(55.6),rows=[row(39,O[4][1])];for(const [x,u,v] of [[42,.16,.05],[47,.45,.18],[52,.72,.4],[56,.92,.75],[58.4,1,1]])rows.push(O[4][1].map(([z,y],i)=>[x,mix(y,c[i][1],v),mix(z,c[i][0],u)]));H.add(skin(rows,BODY,{ring:true,lim:.86}));
  /* front rim, funnel with fine steps, window with the two leaves of the lens cover folded away */
  const win=dense(oct(44,52,122,4,4)),inr=dense(oct(73.6,34.4,139,11,18.6));H.add(skin([row(0,dense(oct(82.6,26.4,145.8,13.8,23))),row(0,inr)],PLATE,{ring:true}));const FN=k.mat('#0a0b0c',{roughness:.95}),fr=[row(0,inr)];for(let i=0;i<14;i++){const u=i/14,v=(i+1)/14,p=inr.map((a,j)=>[mix(a[0],win[j][0],v),mix(a[1],win[j][1],v)]);fr.push(row(u*26+1.7,inr.map((a,j)=>[mix(a[0],win[j][0],u),mix(a[1],win[j][1],u)])),row(v*26+.2,p))}H.add(skin(fr,FN,{ring:true,lim:.8}));const DK=new T.MeshBasicMaterial({color:'#050506'});H.add(skin([row(26.2,win),row(30,win),row(47,cir(46,win))],DK,{ring:true}));for(const y of [57,117])H.add(at(rb(84,9,1.2,1,GLOSS,.3),[31,y,0],[-1,0,0],Y,H));
  for(const [z,y] of [[70.5,139.6],[-70.5,139.6],[70.5,33.2],[-70.5,33.2]])at(screw(1.5,SIL,.3),[0,y,z],[-1,0,0],Y,H);
  /* recess and slide lever of the lens cover, control side */
  {const zc=x=>lerp(x,[[39,83.4],[42,79],[47,71],[52,63.4],[56,57.6]]),n=[.84,0,.54],w=(o,x,y,d=0)=>at(o,[x+n[0]*d,y,zc(x)+n[2]*d],n,Y,H);
   w(holed([[-9,47],[9,30,2],[9,-30,2],[-9,-47]],[[[-6.4,37,1],[6.4,25,1],[6.4,-25,1],[-6.4,-37,1]]],1,PLATE),47.6,87,-.1);w(rb(7,34,.8,1,DEEP,.1),48.8,87,.1);
   k.part('cover',w(G([rb(6.4,14,5.6,1.4,BTN,.8)],[rect(5,.5,.2,DEEP),0,-3,5.6],[rect(5,.5,.2,DEEP),0,0,5.6],[rect(5,.5,.2,DEEP),0,3,5.6]),48.4,84,.6),{n:[.3,0,.95],zoom:6})}
  /* release button of the hood, grip side */
  k.part('hoodrel',at(rb(5.4,12,3.2,1.8,BTN,.8),[47.4,133.6,-52],[.62,.5,-.6],[.8,-.6,0],H),{zoom:6,n:[.4,.5,-.75]});
  k.extra('nohood',H,true);k.part('hood',H,{n:[-1,.1,.5],zoom:16})}

 /* ================= body around the lens, control panel ================= */
 const zc=(y,r=54)=>Math.sqrt(Math.max(0,r*r-(y-ly)**2)),wall=(o,x,y,d=0)=>{const z=zc(y);return at(o,[x,y,z+d*z/54],[0,(y-ly)/54,z/54])};
 {const oc=(x,y1,z1)=>[[x,y1,-24],[x,y1,20],[x,y1-9,z1-8],[x,121,43],[x,104,50.6],[x,87,52.6],[x,70,50.6],[x,54,44],[x,38,31],[x,33,0],[x,40,-30],[x,60,-46],[x,90,-52],[x,122,-42]];M.add(skin([oc(145.2,139,40),oc(147,141,42),oc(182,141.4,42),oc(208.4,143.4,44)],BODY,{ring:true,lim:.8}));M.add(cap(oc(145.2,139,40),BODY));
  /* wedge under the handle, dark corner on the band side */
  pz([[180,120],[180,140.6],[208,134.6],[208,120]],38,50,BODY,.8)}
 {const bent=(x0,x1,y0,y1,d,m,rr=0)=>{const ys=seq(y0,y1,16),P=(x,y,e)=>{const z=zc(y,54+e);return [x,y,z]},e1=y=>rr?x1-Math.max(0,rr-Math.sqrt(Math.max(0,rr*rr-Math.max(0,rr-Math.min(y-y0,y1-y))**2))):x1,g=skin([ys.map(y=>P(x0,y,-2.4)),ys.map(y=>P(x0,y,d)),ys.map(y=>P(e1(y),y,d)),ys.map(y=>P(e1(y),y,-2.4))],m,{lim:.8});M.add(g);for(const y of [y0,y1])M.add(poly([[P(x0,y,-2.4),P(x1-rr,y,-2.4),P(x1-rr,y,d),P(x0,y,d)]],m))};
  bent(144.8,167.2,58,121,.6,PLATE);bent(167.6,185.6,58,121,.6,PLATE);bent(186,201.4,58,121,.6,PLATE,5);
  const btn=(w=11.4,h=7)=>G([k.frame(w,h,1.1,1.1,2.8,PLATE)],[rb(w-2.8,h-2.8,1.7,1.5,BTN,.35),0,0,.1]),lab=(s,x,y,h=1.9)=>wall(tx(s,h),x,y,.72);
  {const g=G([k.frame(11.8,30,1.2,1.1,3,PLATE)],[rb(9.4,27.4,.4,2,DARK,.1)],[rb(8.6,21,.6,1,k.mat('#1b1d20',{roughness:.3}),.1),0,1.4],[rb(9,5.4,3,1,BTN,.4),0,-8.6,.4]);for(const i of [-.8,.8])add(g,rect(7.6,.35,.15,DEEP),0,-8.6+i,3.4);part('nd',wall(g,153,96.2,.2),{zoom:5});lab('ND FILTER',154,114.6,2.1);['1/64','1/16','1/4','OFF'].forEach((s,i)=>{const y=103.4-i*5;lab(s,163.4+(i==2?-.4:0),y,1.9);wall(rect(.9,.5,.1,W1),160,y,.7)})}
  part('iris',wall(btn(),153,68.3,.2),{zoom:5});lab('IRIS',153,75.6);
  part('fassist',wall(btn(),174.6,102.9,.2),{zoom:5});lab('FOCUS\nASSIST',174.6,110.2);
  {const g=G([k.frame(11.6,13.4,1.2,1.1,2.8,PLATE)],[rb(9.2,11,.4,1.6,DARK,.1)],[rb(9,5,2.6,.9,BTN,.4),0,1.2,.3]);for(const i of [-.8,.8])add(g,rect(7.4,.35,.15,DEEP),0,1.2+i,2.9);part('focus',wall(g,174.6,86.6,.2),{zoom:5});lab('FOCUS',174.6,95.2);['A','M','∞'].forEach((s,i)=>lab(s,183.4,89-i*3.5,1.9));wall(rect(.9,.5,.1,W1),181.4,89,.7);wall(rect(.3,2.4,.1,W1),181.4,84.4,.7);at(plate([[-.7,.6],[.7,.6],[0,-.7]],.1,W1,0),[181.4,82.8,zc(82.8)+.7],Z)}
  {const g=btn();for(const i of [-1.8,0,1.8])add(g,k.cyl(.38,.3,SIL),i,0,1.75);part('pushaf',wall(g,174.6,71.3,.2),{zoom:5});lab('PUSH AUTO',175.4,77.2,1.7)}
  for(const [w,h,x,y] of [[.3,13.2,168.4,77.8],[1.2,.3,168.9,84.4],[1.2,.3,168.9,71.3]])wall(rect(w,h,.08,W1),x,y,.68);
  lab('USER',192.6,114.2,2.1);[['user1',107.2,1],['user2',94.6],['user3',80.9,1],['user4',68.3]].forEach(([id,y,d],i)=>{const g=btn(11,7);if(d)add(g,k.cyl(.5,.3,SIL),0,0,1.75);part(id,wall(g,192.9,y,.2),{zoom:5});lab(String(i+1),199.5,y+1,1.9)});
  /* corner with the ZOOM switch */
  pz([[162.6,36],[161.6,46],[177,46],[179,51,2],[195.4,56.6,2],[208,56.6],[208,36]],20,47,BODY,1.2);const q=(o,x,y,d=0)=>add(M,o,x,y,47+d),g=G([k.frame(12.4,8,1.1,1.2,2.8,PLATE)],[rb(9.8,5.4,.3,1.3,DARK,.05)],[rb(4.6,5,2.4,.9,BTN,.3),-2.2,0,.2]);for(const i of [-3.2,-2.2,-1.2])add(g,rect(.3,3.8,.15,DEEP),i,0,2.6);part('zoomsw',q(g,194.9,44.6),{zoom:5});q(tx('ZOOM',1.9),183.4,49.4,.05);q(tx('MANU',1.9),188.6,38.4,.05);q(tx('SERVO',1.9),201,38.4,.05);for(const x of [192.6,197.2])q(rect(.5,.7,.06,W1),x,39.6,.05)}

 /* ================= woven band ================= */
 {const s=[[20,38],[43,38],[58,57.4],[58.4,90],[58,123.8],[36,143.6],[20,144.4]],r=(x,d)=>s.map(([z,y])=>[x,y+(y>100?-d:y<50?d:0)*.6,z-d]);M.add(wv(skin([r(208,6),r(208,1),r(209,0),r(246.6,0),r(247.6,1),r(247.6,12)],CARB,{lim:.9})));M.add(poly([r(208,1).reverse().concat([]),r(247.6,1)],BODY))}

 /* ================= lower strip with the switches ================= */
 const nS=[0,.24,.97],low=(o,x,y,d=0)=>at(o,[x,y,45.6-(y-8)*.247+d],nS);
 {const sec=(x,k0=1)=>[[x,0,-51],[x,0,30],[x,2.4,36],[x,8,45.4],[x,33.4,39.2],[x,36,37],[x,36,-20],[x,30,-52],[x,16,-54.4],[x,4,-53]];const a=sec(158),b=sec(262);
  M.add(skin([sec(158).map(([x,y,z])=>[166-y*.17,y,z]),sec(1).map(([x,y,z])=>[264+y*.2,y,z])],BODY,{ring:true,lim:.85}));
  /* nose with the AWB button */
  const no=(x,h,w)=>[[x,0,-50+w],[x,0,29-w],[x,3,33-w],[x,h*.6,35-w],[x,h,31-w],[x,h,-48+w],[x,h*.6,-53+w],[x,3,-52+w]];const N=[no(129.6,12,4),no(131,15.6,1.4),no(134,18.4,0),no(143,22,0),no(151.6,25,0),no(152.4,36,0),no(168,36,0)];M.add(skin(N,BODY,{ring:true,lim:.82}));M.add(cap(N[0],BODY));
  /* rear part with the AUTO/MANU switch */
  M.add(skin([[263,0],[303,0]].map(([x],i)=>[[i?303:263,0,-51],[i?303:263,0,30],[i?305:263,3,34],[i?308:264,10,40.4],[i?312.4:267,16,40.8],[i?300:270,28,40.6],[i?276:271,35,40.4],[i?276:271,36,-50],[i?316:270,22,-56],[i?303:263,3,-53]]),BODY,{ring:true,lim:.85}));M.add(cap([[303,0,-51],[303,0,30],[305,3,34],[308,10,40.4],[312.4,16,40.8],[300,28,40.6],[276,35,40.4],[276,36,-50],[316,22,-56],[303,3,-53]],BODY));
  part('user9',at(G([k.ring(5,3.8,1,PLATE)],[k.cyl(3.4,1.6,BTN)]),[141.6,27.4,21],[-1,.5,.3]),{n:[-.85,.2,.55],zoom:6});at(tx('AWB',1.7),[137.4,20.2,21],[-.8,.6,.1])}
 {/* three switches in one window: DISP/MODE CHK, GAIN and WHITE BAL */
  low(k.frame(52,17.6,1.5,1.2,3,PLATE),194.8,18.6,.1);low(rb(50,15.6,.5,2,DARK,.05),194.8,18.6,0);for(const x of [186.4,201.6])low(rb(1,15,1.4,.3,PLATE,.1),x,18.6,.1);
  [['disp','DISP/\nMODE CHK',176.7,19.3,['OFF','ON','CHK'],1],['gain','GAIN',191.1,19,['L','M','H'],1],['wb','WHITE BAL',205.9,18.3,['B','A','PRST'],2]].forEach(([id,s,x,y,o,d])=>{
   const g=G([rb(4.6,12.6,.5,2,DEEP,.05)],[k.cyl(1.5,1,SIL),0,0,.3]),l=k.cyl(1.25,6.4,SIL,{top:1.55}),h=new T.Group;h.add(l);h.rotation.x=id=='disp'?0:id=='gain'?-.42:.42;add(g,h,0,0,.6);part(id,low(g,x,y,.4),{zoom:4.6});
   low(tx(s,1.5),x+(id=='wb'?.6:id=='disp'?-.6:.4),30.6,.35);o.forEach((q,i)=>low(tx(q,1.35),x+(id=='gain'?4:id=='disp'?5.4:5.8),y+3.8-i*3.8,.62))});
  const w=G([k.frame(12.6,24.6,1.2,1,1.6,PLATE)],[rb(10.6,22.4,.3,1,DARK,.05)]),c=k.cyl(8.4,8,BTN);c.rotation.y=PI/2;add(w,c,-4,0,-3.6);for(let i=0;i<40;i++){const a=i/40*PI*2;for(const x of [-2.6,0,2.6]){const b=k.box(2.2,.6,.6,'#17191b');add(w,b,x,Math.sin(a)*8.5,-3.6+Math.cos(a)*8.5);b.rotation.x=-a}}part('dial',low(w,230.7,18.8,.1),{zoom:4.6});low(tx('SEL/PUSH SET',1.4),232,32.4,.35);
  [['menu','MENU',245.2],['shutter','SHUTTER',258.8]].forEach(([id,s,x])=>{part(id,low(G([k.frame(11.4,8.6,1.1,1.1,2.8,PLATE)],[rb(8.6,5.8,1.7,1.5,BTN,.35),0,0,.1]),x,18.3,.15),{zoom:4.6});low(tx(s,1.6),x,25.4,.35)});
  const g=G([k.frame(12.6,7.4,1.1,1.1,2.6,PLATE)],[rb(10.2,5,.3,1.4,DARK,.05)],[rb(4.4,4.6,2.3,.9,BTN,.3),0,0,.2]);for(const i of [-1,0,1])add(g,rect(.3,3.4,.15,DEEP),i,0,2.5);const f=(o,x,y,d=0)=>add(M,o,x,y,40.9+d);part('auto',f(g,281.8,15.6),{zoom:4.6});f(rb(7,2.4,.1,.3,W1,0),278.6,22.6,.1);f(k.text('AUTO',{h:1.5,color:'#14171a'}),278.6,22.6,.24);f(tx('MANU',1.6),287.2,22.6,.1);for(const s of [-1.4,1.4])f(rect(.5,.7,.06,W1),281.8+s,20.4,.1)}

 /* ================= body behind the band, red control panel ================= */
 const inset=(p,d)=>{const n=p.length,dir=p.reduce((a,q,i)=>{const b=p[(i+1)%n];return a+q[0]*b[1]-b[0]*q[1]},0)>0?1:-1,e=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return [(v[0]-u[0])/l,(v[1]-u[1])/l]};return p.map((q,i)=>{const s=e(p[(i+n-1)%n],q),t=e(q,p[(i+1)%n]),c=dir*d/Math.max(.3,1+s[0]*t[0]+s[1]*t[1]);return [q[0]-(s[1]+t[1])*c,q[1]+(s[0]+t[0])*c,q[2]]})};
 const RP=[[247,40.2],[247,143.4],[306.8,143.4,5],[362,112.6,6],[362,58.4,6],[333,18.6,6],[318.4,17.4,6],[271.6,40.2,5]];
 {/* core of the body */
  M.add(skin([[ -30,-1],[-28,0],[36,0],[38,1]].map(([z,d])=>rc(inset([[208,40],[208,143],[306,143,5],[331,128.6,5],[331,30,5],[318,20,5],[271,40,5]],Math.max(0,-d))).map(([x,y])=>[x,y,z])),BODY,{ring:true,lim:.8}));
  pz(RP,37,43,BLK,1.4);const r2=inset(RP,3.4).map(([x,y,r],i)=>[i<2?247.6:x,y,r]);pz(r2,42,43.7,RED,.3);
  const IN=[[248,48],[248,133.4],[303.5,133.4,4],[347,108,5],[347,75.4,5],[300,47.4,4]];pz(IN,43,46.4,RED,1);add(M,rect(.4,85,.08,'#6d0912'),274.4,90.6,46.42);
  const f=(o,x,y,d=0)=>add(M,o,x,y,46.4+d),pr=(s,h,o)=>tx(s,h,{color:'#e9b9bb',...o});
  /* card compartment: its cover is drawn slid back, so that both slots are free */
  f(k.frame(20,59.4,.6,1.6,1.2,RED2),264.8,90.4);f(rb(18,57.4,.2,1,RED2,.05),264.8,90.4);
  [[1,105.3],[2,75.4]].forEach(([n,y])=>{part('slot'+n,f(G([k.frame(4.6,27.6,1.1,.5,1,BLK)],[rb(3,25.6,.3,.4,DEEP,.02)],[rect(1,24.6,.4,RIB),.4]),262.9,y,.1),{zoom:4.4});part('led'+n,f(rb(1.5,2.6,.5,.6,k.mat(n<2?'#d4902a':'#6b3a14',{roughness:.3}),.2),258.4,y+(n<2?0:0),.2),{zoom:3.6});f(rb(2.8,2.8,.1,.4,'#e9b9bb',0),269.6,y+(n<2?-8:8),.2);f(k.text(String(n),{h:1.9,color:'#a90c1c'}),269.6,y+(n<2?-8:8),.34);f(k.frame(2.4,3,.1,.3,.35,'#e9b9bb'),269.6,y+(n<2?-3:3),.2)});
  {const cl=k.mat('#ff9aa0',{roughness:.1,metalness:0,transparent:true,opacity:.16,depthWrite:false}),q=k.mesh(new T.ShapeGeometry(k.shape(rc([[255.4,62,3],[255.4,118.6,3],[272,118.6],[272,62]]))),cl);q.castShadow=false;q.renderOrder=3;add(M,q,0,0,48.6);const g=new T.Group;add(M,g);g.add(q);g.add(add(new T.Group,rb(1.4,31.4,1.6,.6,RED,.3),270.6,92.6,48.4));k.part('slotcov',g,{n:Z,zoom:5});q.raycast=()=>{}}
  /* hinge */
  {const g=new T.Group;for(const [y,h,r] of [[121,15,2.7],[59.6,14,2.7],[90,48,2.1]]){const c=k.cyl(r,h,RED);c.rotation.x=-PI/2;const w=new T.Group;w.add(c);w.position.set(276.2,y-h/2,48.4);g.add(w)}M.add(g)}
  /* INPUT, CH SELECT and CH switches */
  const sw=(p,n)=>{const h=p>2?10.8:9,g=G([k.frame(5,h,.7,.5,.7,BLK)],[rb(4,h-1,.3,.4,DEEP,.05)],[rb(3.4,p>2?3.2:3.8,1.7,.4,BLK,.2),0,p>2?3:2,.2]);for(const i of [-.6,.6])add(g,rect(2.4,.25,.1,DEEP),0,(p>2?3:2)+i,1.95);return g};
  [[100.9,1,'INT(L)'],[79.5,2,'INT(R)']].forEach(([y,n,s])=>{part('in'+n,f(sw(3),290.4,y,.1),{zoom:3.8});part('sel'+n,f(sw(3),305.2,y,.1),{zoom:3.8});part('ch'+n,f(sw(2),319.3,y,.1),{zoom:3.8});
   f(pr('INPUT '+n,1.6),285.6,y+7.8,.05);f(pr('CH'+n+'\nSELECT',1.5),299.4,y+9,.05);f(pr('CH '+n,1.6),315.2,y+7.8,.05);['LINE','MIC','+48V'].forEach((q,i)=>f(pr(q,1.25),284.6,y+3.2-i*3.2,.05));[s,'INPUT1','INPUT2'].forEach((q,i)=>f(pr(q,1.15),298.8,y+3.2-i*3.2,.05));['AUTO','MANU'].forEach((q,i)=>f(pr(q,1.15),313.4,y+2.6-i*5.2,.05))});
  /* clear cover with its catch */
  {const cl=k.mat('#ffc9cc',{roughness:.08,metalness:0,transparent:true,opacity:.09,depthWrite:false}),sh=[[279.4,62],[279.4,118.7],[324.6,118.7,9],[324.6,62,9]],q=k.mesh(new T.ShapeGeometry(k.shape(rc(sh))),cl);q.castShadow=false;q.renderOrder=3;q.raycast=()=>{};add(M,q,0,0,49.4);const e=holed(sh,[inset(sh,1.3).map(([x,y],i)=>[x,y,i>1?8:0])],2.8,k.mat('#d8323f',{roughness:.12,transparent:true,opacity:.55}));add(M,e,0,0,46.6);f(rb(3.4,17,2.6,1.2,RED,.6),347.6,90,-.6)}
  [[1,100.3],[2,79.8]].forEach(([n,y])=>{const g=G([k.ring(8.4,7.4,1.2,RED2)],[k.cyl(7.4,.3,DEEP)],[k.cyl(6.6,3.4,BLK,{top:6.3}),0,0,.2],[k.ring(3,2.7,.12,DEEP),0,0,3.6],[rect(.8,3.4,.14,W1),0,4,3.6]);for(let i=0;i<22;i++){const a=i/22*2*PI,b=rect(1.6,.35,.1,'#2a2d30');add(g,b,Math.cos(a)*4.9,Math.sin(a)*4.9,3.58);b.rotation.z=a}part('lv'+n,f(g,335,y),{zoom:4});f(rect(.4,2.2,.06,'#e9b9bb'),335,y+9.8,.03)});
  /* USER 5, 6 and 7 */
  [['user7','WFM','7',340.4,47.3],['user6','ZEBRA','6',329,38.6,1],['user5','O.I.S.','5',317.2,29.5]].forEach(([id,s,n,x,y,d])=>{const o=(q,a,b,c=0)=>add(M,q,a,b,43.8+c),g=G([k.ring(5.4,4.5,1,RED2)],[k.cyl(4.4,2,RED,{top:4})]);if(d)add(g,k.cyl(.5,.4,RED2),0,0,2);part(id,o(g,x,y),{zoom:4.6});o(tx(s,1.8),x-.4,y+7.4,.05);o(tx(n,1.7),x+7,y-3.4,.05)})}

 /* ================= battery cover ================= */
 {const o=[[326,133.4],[331,134.2,4],[363,121,10],[372,111,6],[370.4,99.4,5],[372.4,89,4],[372.4,60,4],[370.4,52.6,5],[372.4,45,4],[371,29,8],[357,11,5],[352.6,10,3],[348,4.6,3],[329,4.6,5],[317,14,3],[326,30]],p=rc(o),row=(z,d)=>p.map(([x,y])=>[x-(x>335?d:0),y+(y>70?-d:d)*(x>335?.5:.9),z]);
  const g=new T.Group;M.add(g);const R=[row(-27.4,2),row(-26,0),row(34.4,0),row(36.8,1.6)];g.add(skin(R,PAD,{ring:true,lim:.62}));for(const e of [R[0],R[3]])g.add(cap(e,PAD));k.part('battcov',g,{n:[1,.12,.45],zoom:10});
  part('battopen',at(G([k.frame(20,14,1.2,1.4,3,PLATE)],[rb(17,11,.4,1.6,DARK,.05)],[rb(8,8,3.4,1,BTN,.6),-3],[tx('OPEN',1.6),0,8.6,1.1]),[341,130.4,4],[.4,1,0],up),{zoom:5})}

 /* ================= terminal block ================= */
 const zt=-73,TB=[[300,139.4,3],[346,118.4,6],[355,108,5],[355,46,6],[324.6,25.6,5],[314,26.4,3],[272.4,52.6,4],[311,130,2]];
 {pz([[298,139.4,3],[346,118.4,6],[355,108,5],[355,46,6],[324.6,25.6,5],[314,26,3],[298,34]],zt,-29,BODY,1.4);pz(TB,zt,-58,BODY,1);
  /* side field, seen when the cover is open */
  const sd=(o,x,y,d=0)=>at(o,[x,y,zt-d],[0,0,-1]),pn=inset(TB,4.4);sd(plate(pn.map(([x,y,r])=>[-(x-315),y-80,r||.01]),1,PLATE,.2),315,80);sd(holed(TB.map(([x,y,r])=>[-(x-315),y-80,r||.01]),[inset(TB,3).map(([x,y,r])=>[-(x-315),y-80,r||.01])],2.4,BODY),315,80);
  const r0=-28.6*PI/180,tl=(s,x,y,h=1.8)=>{const o=tx(s,h),w=new T.Group;w.add(o);o.rotation.z=-r0;return sd(w,x,y,1.15)},c=[335.6,83.4];
  /* measured on the figure of the open terminals: 2.32 pixels to the millimetre */
  const q=(px,py)=>[c[0]-(px-327)/3.5,c[1]-(py-1096)/3.5];
  const S=(id,o,x,y)=>part(id,sd(o,...q(x,y),1),{zoom:4});
  S('dcin',G([k.ring(5.4,4,1.8,BLK)],[dot(4,.2)],[k.ring(2.2,1.4,1.4,BLK)],[k.cyl(.8,1.5,GOLD)]),303,1005);S('phones',G([k.ring(4.4,3,1.5,SIL)],[jack(3),0,0,.2]),369,962);
  S('sdi',bnc(false,12),327,1096);S('tc',bnc(false,12),371,1174);S('vout',bnc(false,12),415,1253);S('aout',jack(4),435,1076);S('focir',jack(3.4),488,1131);S('zoomss',jack(2.8),526,1190);
  const l=(s,x,y,h)=>tl(s,...q(x,y),h);l('DC IN\n12.0 V',322,958,1.7);l('SDI\nOUT',282,1120,1.7);l('TC PRESET\nIN/OUT',306,1204,1.6);l('VIDEO\nOUT',366,1290,1.6);l('AUDIO\nOUT',416,1040,1.6);l('CAM\nREMOTE',458,1172,1.5);l('FOCUS\nIRIS',472,1106,1.4);l('ZOOM\nS/S',510,1164,1.4);
  {const w=new T.Group,b=k.frame(13,34,.1,1.6,.35,W1);w.add(b);b.rotation.z=-r0;sd(w,...q(501,1148),1.1)}
  /* rear face: HDMI, battery release lever; sloping top: the two USB terminals */
  const re=(o,z,y,d=0)=>at(o,[355+d,y,z],X),sn=[.415,.91,0],su=[-.91,.415,0],us=(o,u,z,d=0)=>at(o,[323+u*.91+sn[0]*d,128.9-u*.415+sn[1]*d,z],sn,su);
  re(k.frame(28,28,.8,1.4,1.2,BLK),-45,82);re(rb(26,26,.5,1,PLATE,.05),-45,82);part('hdmi',re((()=>{const h=t.hdmi(15,6.6);h.rotation.z=-PI/2;return h})(),-42,82,.5),{zoom:4});re(tx('HDMI',1.8),-42,92.6,.6);for(const [z,y] of [[-36,92],[-54,80],[-36,72]])re(G([k.ring(2,1.5,.4,BLK)],[screw(1.4,DARK,.3)]),z,y,.4);re(rb(2.2,6,.4,.4,DEEP,.05),-33.4,82,.4);
  part('battrel',re(G([k.frame(9.4,17,1.4,1.4,1.6,PLATE)],[rb(6.6,14,.3,.8,DARK,.05)],[rb(6,7,3,1,BTN,.6),0,-2.4]),-37.4,48.6+4,0),{zoom:4.6});re(tx('BATTERY',1.7),-55,55,.1);at(plate([[-1.4,1.2],[1.4,0],[-1.4,-1.2]],.1,W1,0),[355.1,59,-52],X,[0,1,0]).children[0].rotation.z=PI;re(rect(6,.4,.08,W1),-55,59,.1);re(G([k.ring(2,1.5,.4,BLK)],[screw(1.4,DARK,.3)]),-54,50,.1);
  us(k.frame(30,45,.8,1.6,1.2,BLK),0,-44);us(rb(28,43,.5,1.2,PLATE,.05),0,-44);
  part('usbhost',us((()=>{const g=G([k.frame(7.6,15.6,1.8,.4,.7,SIL)],[rb(6.4,14.4,.2,.3,'#0b1c5e',0)],[rect(1.8,11.6,1.4,'#1f49c4'),-1]);for(let i=0;i<4;i++)add(g,rect(.5,1.2,.4,GOLD),.3,-3.6+i*2.4,1.1);return g})(),-9,-41,.5),{n:[.62,.62,-.48],zoom:4});part('usbdev',us(G([k.frame(4.6,14,1.3,.6,.9,SIL)],[rb(3,12.6,.2,.8,DEEP,.02)],[rb(.8,6.2,1,.2,BLK,.05),0,-2.6],[rb(.8,3.2,1,.2,BLK,.05),0,3.9]),12,-39,.5),{n:[.62,.62,-.48],zoom:4});
  us(tx('HOST',1.6),-14,-52,.6);us(tx('USB',1.8),1.6,-43,.6);us(tx('DEVICE',1.6),7,-52,.6);for(const [u,z] of [[-19,-50],[17,-49]])us(G([k.ring(2,1.5,.4,BLK)],[screw(1.4,DARK,.3)]),u,z,.4);
  /* covers, closed */
  const D=new T.Group;M.add(D);const D1=(o,x,y,d=0)=>at(o,[x,y,zt-d],[0,0,-1],Y,D);D1(plate(inset(TB,1.6).map(([x,y,r])=>[-(x-315),y-80,r||.01]),3.6,BODY,.8),315,80,1);for(const [x,y] of [[335.7,76.6],[326.5,58.7],[316.9,42.4]])D1(G([k.cyl(9.8,6,BODY,{top:9.2})],[k.cyl(8.4,.4,PLATE),0,0,6],[k.ring(10.6,9.6,1.4,PLATE)]),x,y+2,4.4);
  {const w=new T.Group,b=rb(62,1,.3,.3,DEEP,0);w.add(b);b.rotation.z=.5;D1(w,316,96,4.5)}
  D.add(at(rb(26,26,2.6,1.4,BODY,.6),[355.4,82,-45],X,Y,D));D.add(at(rb(28,43,3,1.6,BODY,.8),[323.3,129.6,-44],sn,su,D));D.add(at(rb(4,16,1.6,1,PLATE,.4),[324.6,132,-58],sn,su,D));D.add(at(rb(3,15,1.4,1,PLATE,.4),[326,131.4,-31],sn,su,D));k.extra('covers',D)}
 /* wall between the grip and the terminal block: air inlet, strap slot */
 {pz([[236,24],[236,112],[300,112],[300,24]],-57,-28,BODY,1);M.add(skin([[236,1],[284,1],[300,1]].map(([x])=>[[x,143,-28],[x,142.4,-46],[x,137.6,-50],[x,112,-63],[x,110,-56]]),BODY,{lim:.8}));M.add(poly([[[236,143,-28],[236,142.4,-46],[236,137.6,-50],[236,112,-63],[236,110,-56],[236,110,-28]]],BODY));
  const g=new T.Group;M.add(g);for(let i=0;i<11;i++)g.add(at(rb(24.4,2.7,.3,.3,DEEP,.02),[270,106-i*4.33,-57.1],[0,0,-1],Y,g));g.add(at(k.frame(28,51,.8,2,1,PLATE),[270,84.4,-57],[0,0,-1]));k.part('fanin',g,{n:[.35,.1,-1],zoom:7});
  const n=[0,.46,-.89];k.part('strap',at(G([k.frame(17,8,.8,1.6,1.8,PLATE)],[rb(13.6,4.6,.2,.8,DEEP,0)]),[266.4,131,-53.4],n),{n:[0,.3,-1],zoom:6});at(G([k.ring(2,1.5,.4,BLK)],[screw(1.4,DARK,.3)]),[264,120.4,-58.8],n)}
 /* AUDIO INPUT 2 and the leather-like field on the base */
 const xlr=(a,lev,sc=2.25)=>{const g=G([k.ring(11.2,9.6,1.2,NI)],[k.ring(9.6,8,2.2,NI)],[k.cyl(8,.6,BLK)],[k.ring(8,7.4,1.8,BLK)]);for(const i of [0,1,2]){const b=a+PI+(i-1)*PI/2;add(g,k.ring(1.7,1.05,1,SIL),Math.cos(b)*4.2,Math.sin(b)*4.2,.5);add(g,k.cyl(1.05,.2,DEEP),Math.cos(b)*4.2,Math.sin(b)*4.2,.6)}const l=G([rb(8.4,6,2.4,1.4,SIL,.6),0,13.4,.2],[rb(4.4,4,1.4,.6,SIL,.3),0,10,.6]);l.rotation.z=lev;g.add(l);for(const s of [0,1]){const b=sc+s*PI;add(g,screw(2,SIL,.6),Math.cos(b)*13.4,Math.sin(b)*13.4,.1)}return g};
 {pz([[256,2,3],[256,44],[276,46],[314,24],[302.6,2,3]],-59,-30,BODY,1.4);part('xlr2',at(xlr(0,PI/2),[280,17.6,-59],[0,0,-1]),{zoom:6});at(tx('AUDIO\nINPUT 2',1.7),[262,12.4,-59.1],[0,0,-1])}

 /* ================= hand grip ================= */
 {const gs=[[101,[[-34,74],[-52,78],[-74,78],[-83,72],[-83,64],[-79,58],[-60,56],[-34,60]]],[107,[[-30,86],[-52,88],[-76,87],[-87,78],[-86,64],[-80,52],[-58,46],[-30,48]]],[118,[[-28,97],[-52,99],[-77,97],[-90,85],[-88,66],[-79,46],[-52,32],[-28,32]]],[134,[[-28,115],[-54,117],[-79,113],[-93,95],[-89,70],[-77,42],[-52,18],[-28,16]]],[152,[[-28,128.6],[-58,130.6],[-82,126],[-95,104],[-89,72],[-75,40],[-53,5],[-28,3]]],[172,[[-28,136],[-60,138],[-84,133],[-96,109],[-88,72],[-75,38],[-54,4],[-28,2]]],[196,[[-28,142],[-60,144.4],[-84,138],[-97,111],[-86,72],[-75,38],[-54,4],[-28,2]]],[216,[[-28,143],[-58,146],[-84,137.6],[-97,110],[-86,72],[-75,38],[-54,4],[-28,2]]],[226,[[-28,143],[-56,145.4],[-80,136],[-93,110],[-82,72],[-75,38],[-54,4],[-28,2]]]];
  const up4=gs.map(([x,p])=>[p[0],p[1],p[2],p[3],p[4]].map(([z,y])=>[x,y,z])),lo4=gs.map(([x,p])=>[p[4],p[5],p[6],p[7]].map(([z,y])=>[x,y,z]));M.add(wv(skin(up4,CARB,{lim:.35})));M.add(skin(lo4,BODY,{lim:.45}));M.add(cap(gs[0][1].map(([z,y])=>[101,y,z]),BODY,-1));
  /* rear face of the grip with the power switch */
  const R=gs[8][1].map(([z,y])=>[226,y,z]),R2=[[232,140,-30],[235,141,-54],[237,132,-74],[239,108,-83],[240,72,-74],[246,38,-72],[258,5,-54],[258,3,-28]];M.add(skin([R,R2],BODY,{ring:true,lim:.5}));M.add(cap(R2,BODY));
  /* rough field at the bottom */
  M.add(skin([[158,30],[176,40],[210,42],[238,40],[252,34]].map(([x,y])=>[[x,8,-61],[x,(8+y)/2,-69.5],[x,y,-77.6]]),PAD,{lim:.7}));for(const [x,y,z] of [[166,11,-63.6],[246,11,-63.6],[250,30,-76],[205,38,-77.6]])at(screw(1.4,DARK,.4),[x,y,z],[0,-.3,-1]);
  /* outlet of the fan, beside the lens */
  const f=new T.Group;M.add(f);{const n=[-.86,.51,0],c=[111.4,79,-65.4],g=at(G([rb(21,46,14,2,BODY,.8),0,0,-13]),c,n,Y,f);for(let i=0;i<12;i++)add(g,rb(17.6,2,.5,.2,DEEP,.02),0,20-i*3.6,.8)}k.part('fanout',f,{n:[-1,.3,-.35],zoom:7});
  /* zoom lever and REC CHECK */
  {const n=[-.27,1,-.02],g=new T.Group;add(g,rb(58,34,9,6,BODY,.3),4,0,-8);add(g,k.frame(58,34,2,3,6,PLATE),4,0,0);add(g,k.frame(44,15,1.2,1.2,3.4,PLATE),-2,-1.4,1.2);add(g,rb(42,13,.4,2.4,DARK,.1),-2,-1.4,1.2);const s=[[-19,5],[-17.4,7.4],[-13,7.2],[-8,5],[0,3.8],[8,5],[13,7.2],[17.4,7.4],[19,5]],w=add(g,plate([[-19,.6],...s.map(q=>[q[0],q[1],1]),[19,.6]],11.6,BTN,.8),-2,4.4,1.2);w.rotation.x=PI/2;at(g,[170,139.6,-65],n,up);k.part('zoomg',w,{n:[0,.85,-.5],zoom:7});
   add(g,tx('T',2.3),-20,8.6,1.4);add(g,tx('W',2.3),16,8.6,1.4);part('user8',add(g,G([k.frame(8.6,10.6,1.4,1.2,3,PLATE)],[rb(6,8,2,2.2,BTN,.4)]),26.6,-1.4,.8),{n:[0,1,0],zoom:5});add(g,tx('REC\nCHECK',1.4),26.4,8.2,1.4)}
  /* power switch around the REC button, status lamp */
  {const n=[.96,.12,-.26],c=[240.4,122,-66],g=G([k.cyl(12.6,1,DARK)],[k.ring(13.4,12.4,1.8,PLATE)]),w=G([k.cyl(8.8,4.4,BLK,{top:8.2})],[plate([[5,-2.4],[5,2.4],[12,2,1],[12,-2,1]],3.8,BLK,.5),0,0,.6]);w.add(add(new T.Group,rect(5,1.2,.15,W1),8.8,0,4.4));w.rotation.z=.15;add(g,w,0,0,1);for(let i=0;i<14;i++){const a=.7+i*.38,b=rb(1.3,1.6,3.6,.5,BLK,.3);add(g,b,Math.cos(a)*8.6,Math.sin(a)*8.6,1);b.rotation.z=a}const o=at(g,c,n);add(o,tx('ON',1.7),3.4,10.6,1.1);add(o,tx('OFF',1.7),11,-6.6,1.1);k.part('power',g,{n:[1,.1,-.2],zoom:5});const r=G([k.cyl(5.6,2.6,REDB,{top:5.2})]),h=at(r,c,n);r.position.z=5;part('rec1',h,{zoom:5});k.parts.power.forEach(p=>p.obj=o);
   k.part('status',at(k.cyl(1.3,.8,k.mat('#2f7d46',{roughness:.3})),[239.4,135.6,-62],n),{zoom:4})}
  /* hand strap with its red lining */
  {const st=[[226,103,234,70,-93],[216,107,224,60,-102],[204,107,212,50,-110],[188,104,196,42,-117],[170,98,178,36,-121],[150,90,158,31,-121],[132,82,139,30,-114],[117,74,122,33,-102],[108,68,111,38,-86],[104,64,106,42,-70]],L=st.length-1,pr=[[0,-2.6],[.02,-.6],[.09,.5],[.13,.2],[.17,.9],[.33,1.7],[.5,2],[.67,1.7],[.83,.9],[.87,.2],[.91,.5],[.98,-.6],[1,-2.6]],P=(q,u,b)=>[mix(q[0],q[2],u),mix(q[1],q[3],u),q[4]-b+(2*u-1)**2*3],B=new T.Group;
   B.add(skin(st.map(q=>pr.map(([u,b])=>P(q,u,b))),PAD,{lim:.7}));B.add(skin(st.map(q=>[1,.75,.5,.25,0].map(u=>P(q,u,-2.7))),mt('#c41420',{roughness:.9}),{lim:.6}));
   for(const u of [.15,.85])for(let i=1;i<L-1;i++)for(let j=0;j<7;j++){const e=v=>P(st[i].map((n,m)=>mix(n,st[i+1][m],v)),u,1.35),a=new T.Vector3(...e((j+.2)/7)),b=new T.Vector3(...e((j+.75)/7)),c=k.box(.4,.4,a.distanceTo(b),'#7e2026');c.position.copy(a).lerp(b,.5);c.up.set(0,1,0);c.lookAt(b);B.add(c)}
   /* belt that runs over the pad and through the buckle */
   const bl=[[238,104,244,82,-82],[226,103,232,78,-96.6],[208,98,214,72,-111],[192,92,198,66,-119.6],[180,86,186,61,-123.6]];B.add(skin(bl.map(([a,b,c,d,z])=>[[a,b,z],[a,b,z-1.7],[c,d,z-1.7],[c,d,z]]),PLATE,{ring:true,lim:.8}));const tail=[[180,86,186,61,-125.4],[196,95,203,70,-126.4],[211,101,219,76,-131.6],[226,104,236,81,-141],[241,106,251,84,-154]];B.add(skin(tail.map(([a,b,c,d,z])=>[[a,b,z],[a,b,z-1.6],[c,d,z-1.6],[c,d,z]]),PLATE,{ring:true,lim:.8}));B.add(poly([[[241,106,-154],[241,106,-155.6],[251,84,-155.6],[251,84,-154]]],PLATE));
   B.add(at(G([k.frame(14,31,2.6,2,2.4,BLK)],[rb(1.8,27,2.6,.8,BLK,.4)]),[186,75,-124.6],[-.15,.1,-1],[-.24,.97,0]));B.add(at(k.frame(7,28,2.4,1.6,2,BLK),[240,92,-83],[1,0,-.6],[.24,.97,0]));B.add(at(k.frame(6,24,2.4,1.6,2,BLK),[105,53,-68],[-1,0,-.4],[-.1,.99,0]));M.add(B);k.part('belt',B,{n:[-.1,.1,-1],zoom:11})}}

 /* ================= handle ================= */
 const Hy=213.6,sf=(x)=>x;
 {const o=[[96,175],[120,174.8,6],[150,162,10],[208,136],[216,134],[312,134],[316,146],[333,186,8],[330,199,8],[322,209,8],[306,Hy,8],[224,Hy,6],[205,221.8,4],[96,221.8]],h=[[178.4,176,6],[182,188.4,5],[190.4,191.8,4],[204.6,190.4,4],[219,187.4,3],[232,187.8,4],[246,186.4,3],[258,187.8,4],[272,186.8,3],[287,187.4,5],[295.6,184.2,5],[299,175.6,5],[295,165,8],[276,154.1,8],[211.6,154.1,8],[183.4,166.4,6]];
  const w=new T.Shape(rc(o).map(p=>new T.Vector2(...p)));w.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));const g=new T.ExtrudeGeometry(w,{depth:28,bevelEnabled:true,bevelSize:3,bevelThickness:3,bevelOffset:-3,bevelSegments:4,curveSegments:12});t.soften(g.index?g.toNonIndexed():g,.8);t.lay(g);add(M,k.mesh(g,BODY),0,0,-14);
  /* raised lines along both sides */
  for(const s of [1,-1]){const z=s*17.1;for(const [a,b,r] of [[[208,204.8],[300,204.8],0],[[148,176],[204,150],0]]){const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),q=k.frame(l,5,.5,2.5,.6,PLATE),u=new T.Group;u.add(q);u.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,z-(s<0?.5:0));u.rotation.z=Math.atan2(d[1],d[0]);M.add(u)}
   M.add(tube([[300,207.2,z],[314,205,z],[323,196,z],[326,186,z],[320,170,z],[311,149,z],[300,149,z],[304,160,z],[312,178,z],[312,189,z],[307,199,z],[300,202.4,z]],.45,PLATE,.2,60))}
  /* woven field on the slope behind the head, side pieces that widen towards the viewfinder */
  at(rb(17,24,.6,1,CARB,.2),[214.6,218,0],[.4,.92,0],up).rotateZ(0);
  for(const s of [1,-1])M.add(skin([[300,16.6],[312,18],[322,22],[331,28],[341,29.4]].map(([x,z])=>[[x,205,s*z],[x,196,s*(z+.6)],[x,183,s*(z+.6)],[x,171,s*z]]),BODY,{lim:.7}))}
 const top=(id,o,x,z,y,q={})=>{const h=at(o,[x,y,z],Y,up);if(id)k.part(id,h,{n:Y,zoom:5,...q});return h},u=(s,x,z,h=1.4,y=223.4)=>at(tx(s,h),[x,y,z],Y,[-1,0,0]);
 {/* plate with the four mounting holes */
  const g=new T.Group,c=[[236.2,4.6,2.5],[251.3,7.6,4.2],[268.7,4.6,2.5],[283.5,7.6,4.2]];for(const [x,r,q] of c)g.add(at(G([k.ring(r,q,.8,PLATE)],[k.ring(q+.6,q-.1,1,SIL)],[k.cyl(q,.12,DEEP)]),[x,Hy,0],Y,up));for(let i=0;i<3;i++)g.add(at(rb(c[i+1][0]-c[i][0]-c[i][1]-c[i+1][1]+3,5,.6,1,PLATE,.1),[(c[i][0]+c[i][1]+c[i+1][0]-c[i+1][1])/2,Hy,0],Y,up));M.add(g);k.part('hholes',g,{n:Y,zoom:6})}
 {/* head: nose with the microphone, then the part that carries the controls */
  const oc=(x,w,y0,y1,c)=>[[x,y0,-w+c],[x,y0+c,-w],[x,y1-c,-w],[x,y1,-w+c],[x,y1,w-c],[x,y1-c,w],[x,y0+c,w],[x,y0,w-c]],R=[oc(41.2,26,180,216.8,10),oc(42.8,28.4,178.4,218.6,11),oc(51.6,30.6,176.8,220.6,11),oc(53.2,34.4,175.4,222,10),oc(58,35,175,222,9),oc(70,30,175,222,7),oc(126,26,175,222,7),oc(134,19,176,222,6),oc(143,31.6,186,223,5),oc(175,31.6,198,223,5),oc(183,18,204,223,4),oc(200,16.6,206,222,3)];
  M.add(skin(R,BODY,{ring:true,lim:.86}));M.add(cap(R[0],PLATE));M.add(poly([R[11]],BODY));
  const m=new T.Group;for(let y=183;y<=214;y+=1.95)for(let z=-24;z<=24;z+=1.95){const a=Math.abs(z),e=y-198.4;if(a+Math.max(0,Math.abs(e)-6)>25)continue;if(Math.abs(e)<3.2&&a<13)continue;if(e<-12&&a<2.6)continue;add(m,k.cyl(.66,.3,DEEP,{seg:10}),z,y)}k.part('mic',add(F,m,0,0,-41.1),{n:[-1,.1,.15],zoom:7});
  k.part('tallyf',at(rb(3.4,2,.7,.8,LAMP,.2),[41.1,185.2,0],[-1,0,0]),{n:[-1,0,0],zoom:5});
  k.part('speaker',at((()=>{const g=G([rb(26,24,.4,3,PLATE,.1)]);for(let i=-4;i<5;i++)add(g,rb(1.2,17-Math.abs(i),.15,.5,DEEP,0),i*2.5,0,.4);return g})(),[90,175,0],[0,-1,0],Z),{n:[-.2,-1,-.5],zoom:8});
  /* accessory shoe */
  const g=G([rb(30,27,1.2,1.4,PLATE,.2)],[rb(24,20,.3,.6,STEEL,.05),0,0,1.2]);for(const s of [1,-1]){add(g,rect(22,1.4,3.6,PLATE),0,s*11,1.2);add(g,rb(21,4.2,1.1,1,PLATE,.2),0,s*9.6,3.8)}add(g,rb(3,23,3,.8,PLATE,.4),12.6,0,1.2);for(const [x,y] of [[-6,0],[5.4,4.6],[5.4,-4.6]])add(g,G([k.ring(1.6,1.2,.2,SIL)],[screw(1.2,SIL,.2)]),x,y,1.5);top('ashoe',g,85.6,-1.4,222.2);
  /* second REC button; its slide cover is drawn open, as in the figure on page 11 */
  top('rec2',G([k.frame(29,18.6,1,1.2,2.4,PLATE)],[rb(27,16.6,.5,2,DARK,.1)],[k.ring(5,4.2,1.2,BLK),1.6],[k.cyl(4.1,1.6,REDB),1.6],[rb(5.4,16,1.6,1.2,PLATE,.4),-10,0,.4],[rect(.6,12,.2,DEEP),-9.6,0,2]),158.8,-10,223.2,{zoom:6});
  top('zoomh',G([k.frame(43,16.6,1.2,2,6,PLATE)],[rb(39,13,.5,4,BODY,.1)],[k.frame(25,9.4,.9,1,3,PLATE)],[rb(22.6,7,.6,2.4,DARK,.1)],[plate([[-9.6,-3,2],[-9.6,3,2],[9.6,3,2],[9.6,-3,2]],2.2,BTN,.5),0,0,.5]),167.3,10.4,223.2,{zoom:6});
  for(let i=0;i<7;i++)top(0,rect(.6,4.4,.1,W1),157.4+i*3.6,26.6,223.05);u('T',154.6,14.8,2,224);u('W',180.4,14.8,2,224);for(const [x,z] of [[139.4,-22],[179,-22]])top(0,G([k.ring(1.8,1.3,.2,PLATE)],[screw(1.3,SIL,.2)]),x,z,223);
  /* small housing with the rear recording lamp */
  pz([[147,200],[147,210,1],[179,210,2],[176,200]],26,39.6,BODY,.8);top('tallyr',rb(16,3.4,.8,1.6,LAMP,.2),162,35,210,{zoom:4.4})}
 {/* housing of the monitor */
  const s=[[63.6,184.6,4],[63.6,202.4,3],[70.4,206.6,3],[149,206.6,4],[156.4,196.4,4],[156.4,183.6,3],[148.6,176.6,4],[73.6,176.6,4]];pz(s,27,69.6,BODY,1.2);pz([[72,177],[148,177],[139,168.6,3],[88,168.6,5]],27,60,BODY,1);
  add(M,k.frame(82,21,1.4,2,2,PLATE),107,190,69.6);const yb=206.8;
  top(0,G([k.frame(70,35,1,1.2,1.6,PLATE)],[rb(68,33,.4,1,PLATE,.05)]),105.8,51.8,yb);
  [['thumb','THUMBNAIL',83.5],['counter','COUNTER',99.3],['reset','RESET/TC SET',115.1],['bars','BARS',130.9]].forEach(([id,n,x])=>{top(id,G([k.frame(8,11,.9,1,2,BLK)],[rb(5.6,8.6,1.6,1.2,BTN,.3)]),x,50,yb+.4,{zoom:4.6});u(n,x-6.6,50,1.5,yb+.5)});
  {const w=(a,b,x,z)=>top(0,rect(a,b,.08,W1),x,z,yb+.42);w(15.8,.25,107.2,60);w(.25,2.4,99.3,58.8);w(.25,2.4,115.1,58.8)}for(const [x,z] of [[74.6,39],[137,39],[74.6,65],[137,65]])top(0,G([k.ring(1.6,1.2,.2,PLATE)],[screw(1.2,SIL,.2)]),x,z,yb+.4);
  /* lid over the four buttons: open, and closed as an extra */
  const lid=()=>G([rb(68,33,2.4,1.2,BODY,.6),0,16.5],[rb(16,2.4,.8,.8,PLATE,.3),0,31,2.2]),a=at(lid(),[105.8,yb+3,35.6],[0,-.26,.97]);k.part('lid',a,{n:[0,.4,1],zoom:6});const b=at(lid(),[105.8,yb+1.6,35.2],Y,[0,0,1]);b.children[0].scale.x=1;k.extra('lidin',b);k.extra('lidin',a,true);
  for(const x of [76,135.6]){const c=k.cyl(1.6,8,PLATE);c.rotation.y=PI/2;add(M,c,x-4,yb+1.4,35.4)}
  /* the monitor, pulled out, and pushed in as an extra */
  const L=new T.Group;M.add(L);L.position.set(107,190,0);add(L,k.cyl(6,14,BLK),0,0,68);const p=new T.Group;L.add(p);p.position.z=134;const e=G([rb(104,63,11,4,BODY,1.6),0,0,-5.5],[rb(98,57,.6,2,GLOSS,.1),0,0,5.4]),sc=k.screen(95.2,53.5,900,(c,w,h)=>{c.fillStyle='#050607';c.fillRect(0,0,w,h)});add(e,sc,0,0,6.15);const x=G([rb(6,63,12.4,2,PLATE,.6),0,0,-6.4]);for(const s of [1,-1])add(e,G([k.ring(1.7,1.2,.2,PLATE)],[screw(1.2,SIL,.3)]),-49.6,s*28,5.9);e.rotation.y=PI/2;p.add(e);k.part('lcdtab',x,{n:Z,zoom:7});x.rotation.y=PI/2;p.add(x);x.position.set(0,0,50);k.part('lcd',e,{n:[.35,0,1],zoom:12});p.rotation.y=-.12;
  const I=add(M,G([rb(77,17.4,10,2,PLATE,1.2),0,0,-.4]),106.4,190,69.8);const tr=at(k.frame(.1,.1,.01,.01,.01,W1),[106.4,199,75],Y);tr.visible=false;at(plate([[-3.4,2],[3.4,2],[0,-3]],.1,W1,0),[106.4,198.75,75],Y,up,M);const last=M.children[M.children.length-1];k.extra('lcdin',I);k.extra('lcdin',last);k.extra('lcdin',L,true)}

 /* ================= AUDIO INPUT 1 box, microphone holder mount ================= */
 {pz([[59.8,187,2],[59.8,204.4,3],[110,204.4],[154,204.4],[154,187,2]],-82,-24,BODY,1.4);pz([[66,187],[150,187],[136,175,3],[84,175,4]],-74,-24,BODY,1);
  pz([[107.6,203],[107.6,214,2],[116.4,230.6,3],[156.6,230.6,3],[156.6,203]],-85,-37,BODY,2);add(M,rb(26,18,1,3,PLATE,.3),134,217,-85.6).rotation.y=0;
  part('xlr1',at(xlr(-PI/2,PI/2),[156.6,214,-59],X),{zoom:6});at(tx('AUDIO\nINPUT 1',1.7),[156.7,226.4,-78],X);
  for(const x of [77.3,95.4])k.part('mholder',at(G([k.ring(3,2.2,.3,PLATE)],[k.ring(2.2,1.7,.35,SIL)],[k.cyl(1.7,.1,DEEP)]),[x,199,-82.1],[0,0,-1]),{n:[0,.1,-1],zoom:6});
  const C=G([rb(14,15,1,1,PLATE,.3)]);for(const s of [1,-1]){const p=[];for(let i=0;i<=20;i++){const a=.62+i/20*(2*PI-1.24);p.push([Math.cos(a)*3.5,Math.sin(a)*3.5])}for(let i=20;i>=0;i--){const a=.7+i/20*(2*PI-1.4);p.push([Math.cos(a)*2.6,Math.sin(a)*2.6])}const l=plate(p,14,BLK,.2);l.rotation.y=-PI/2;C.add(l);l.position.set(7,s*3.6,4.4)}k.part('cclamp',at(C,[128,194,-82],[0,0,-1]),{n:[.2,.1,-1],zoom:5});
  /* holder for the zoom ring pin, on the grip side of the handle */
  k.part('pinh',at(G([k.ring(3.2,1.9,.8,PLATE)],[k.ring(1.9,1.5,.9,SIL)],[k.cyl(1.5,.1,DEEP)]),[163,176,-17],[0,0,-1]),{n:[.1,.1,-1],zoom:5})}

 /* ================= viewfinder ================= */
 {const V=new T.Group;M.add(V);const N=48,cy=189.4,se=(x,w,h,e,c=cy)=>Array.from({length:N},(_,i)=>{const a=i/N*PI*2,c1=Math.cos(a),s=Math.sin(a);return [x,c+Math.sign(s)*Math.abs(s)**(2/e)*h,Math.sign(c1)*Math.abs(c1)**(2/e)*w]});
  V.add(skin([se(318,17,17,5),se(326,24,20.6,5),se(332,28.4,22,5),se(341,29.4,22.8,5),se(372.4,29.4,23,4.6)],BODY,{ring:true,lim:.8}));
  V.add(at(G([rb(34,19,1,1.6,PLATE,.3)],[rb(16,18,.8,1.2,BODY,.3),-9,0,1]),[327.4,211.2,0],[.06,1,0],up,V));
  const E=G();V.add(E);E.add(skin([se(372.2,28,22,4),se(372.4,30,24.4,3.6),se(375,31,25.2,3.2),se(400,31,25.2,2.7),se(400.8,28,22.6,2.6),se(393,27.4,22,2.4)],RUB,{ring:true,lim:.8}));E.add(cap(se(393,27.4,22,2.4),DARK));k.part('eyepiece',E,{n:[.35,.1,-1],zoom:8});
  at(G([rb(29,20,1,2.4,PLATE,.2)],[rb(23.6,15,.4,1.6,GLOSS,.05),0,0,1]),[393,cy,0],X,Y,V);k.part('vf',at(rb(22,14,.3,1.2,k.mat('#0b1a24',{roughness:.08,metalness:.3}),.05),[394.3,cy,0],X,Y,V),{n:X,zoom:5});k.part('eyes',at(G([rb(4.6,14,.8,2.1,GLOSS,.2)],[rb(2.6,11,.3,1.2,k.mat('#2a1016',{roughness:.15}),.05),0,0,.8]),[393,cy,18.6],X,Y,V),{n:X,zoom:4.5});
  for(const x of [370.6,374.4])at(rect(.7,2.6,.1,'#e9eceb'),[x,cy+(x>372?25.05:22.95),0],Y,up,V);
  k.part('diop',at(G([rb(14,22,.8,5,DARK,.2)],[rb(5,8,3,1.8,BTN,.6),0,0,.4]),[353,166.4,2],[0,-1,0],Z,V),{n:[0,-1,.3],zoom:5});
  /* eye cup: rim from the side and top views */
  const rim=[[0,227],[-14,227],[-28,223],[-39,215],[-46,204],[-49,190],[-47,175],[-41,162],[-31,151],[-15,144],[0,142.8],[14,145],[26,150],[36,159],[43,171],[46.6,184],[47,197],[41,209],[31,218],[15,225]],xz=[[-49,450],[-44,447],[-36,440],[-24,430],[-10,422],[0,418.6],[12,415],[26,411],[38,408.6],[47,408]],ang=rim.map(([z,y])=>[Math.atan2(y-cy,z),z,y]).sort((a,b)=>a[0]-b[0]);ang.push([ang[0][0]+2*PI,ang[0][1],ang[0][2]]);ang.unshift([ang[ang.length-2][0]-2*PI,ang[ang.length-2][1],ang[ang.length-2][2]]);
  const rp=Array.from({length:N},(_,i)=>{let a=i/N*PI*2;if(a>PI)a-=2*PI;const z=lerp(a,ang.map(q=>[q[0],q[1]])),y=lerp(a,ang.map(q=>[q[0],q[2]]));return [lerp(z,xz),y,z]}),b=se(400.4,31.2,25.4,2.7),inn=se(401.6,26,20.6,2.3),row=(q0,u,bow)=>rp.map((p,i)=>{const q=b[i],g=1-(1-u)**bow;return [mix(q[0],p[0],u),mix(q[1],p[1],g),mix(q[2],p[2],g)]}),ir=u=>rp.map((p,i)=>{const q=inn[i],g=1-(1-u)**1.25;return [mix(q[0],p[0],u)+.2,mix(q[1],cy+(p[1]-cy)*.955,g),mix(q[2],p[2]*.955,g)]}),C=new T.Group;V.add(C);
  C.add(skin([b,...[.15,.32,.5,.68,.85].map(q=>row(0,q,1.4)),row(0,1,1),ir(1),ir(.8),ir(.6),ir(.4),ir(.2),ir(0),se(398,25,19.6,2.3),se(394,25,19.6,2.3)],RUB,{ring:true,lim:.6}));k.part('eyecup',C,{n:[1,.1,.6],zoom:10})}

 /* ================= underside ================= */
 {const dn=(o,x,z,y=0)=>at(o,[x,y,z],[0,-1,0],Z);const g=new T.Group;M.add(g);for(const [r,x] of [[4.8,172.2],[2.3,186.8],[3.2,201.8]])g.add(dn(G([k.ring(r+1.6,r,.5,SIL)],[k.cyl(r,.12,DEEP)]),x,.3,.1));k.part('tripod',g,{n:[0,-1,.3],zoom:7});for(const z of [24.6,-45])dn(rb(28,8.4,1.4,2.4,RUB,.5),281,z,.2)}
 return M};
