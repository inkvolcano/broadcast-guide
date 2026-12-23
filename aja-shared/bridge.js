// The 1 RU case that all AJA BRIDGE units share. 436.88 x 429.26 x 43.18 mm (BRIDGE NDI 3G manual p. 80).
// Front and back are measured in the photos on p. 9 of that manual. o = {name:[bold, thin], cards:(tools) => draws the two slots and the lower slot}
function AJABridge(k,o){
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,W=436.88,D=429.26,H=43.18,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q});
 const M=(c,r=.5,m=.55)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.8}),steel=M('#565a5d',.6,.35),steel2=M('#4b4e51',.65,.35),lid=P.matt('#45474a'),plain=c=>k.mat(c,{roughness:.75,metalness:0}),dim=c=>k.mat(c,{roughness:.85,metalness:0,envMapIntensity:.3}),white=P.matt('#a9a8a4'),blk=P.dk('#0c0d0e',.5);
 // copies of one shape as one mesh
 const sq=(L,m=HOLE,z=.05)=>{const v=[];for(const [x0,y0,x1,y1] of L){const a=[u(x0),u(y0),u(z)],b=[u(x1),u(y0),u(z)],c=[u(x1),u(y1),u(z)],d=[u(x0),u(y1),u(z)];v.push(...a,...b,...c,...a,...c,...d)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const q=k.mesh(g,m);q.castShadow=false;return q};
 put(root,rb(W,H,D-4,.6,steel,.2),0,0,-D/2);put(root,rb(W-.4,.5,D-30,.2,lid),0,H/2-.1,-D/2+5);
 const lt=k.face(root,'top',0,u(H/2+.45),0);put(lt,P.flat(bx(W-.6,D-34,.05,lid)),0,0,0);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2));
 // ---- front: printed metal cover. fx, fy = photo pixels to mm
 const fx=x=>(x-995)/4.097,fy=y=>(127.5-y)/4.097;
 const cover=k.group(F,0,0,0);put(cover,rb(W,H-.4,9,1.2,P.matt('#0c1b47'),.4),0,0,-4);
 {const c=document.createElement('canvas');c.width=1790;c.height=172;const g=c.getContext('2d'),G=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([a,b])=>q.addColorStop(a,b));return q};
  g.fillStyle=G(0,0,1790,0,[[0,'#1c56a8'],[.14,'#1a4f9f'],[.3,'#0f2c6c'],[.5,'#070f35'],[.62,'#0a1a4c'],[.74,'#124f93'],[.88,'#0f3f86'],[1,'#0a2560']]);g.fillRect(0,0,1790,172);
  const band=(p,w,st)=>{g.lineWidth=w;g.strokeStyle=G(0,0,1790,0,st);g.beginPath();g.moveTo(...p[0]);g.bezierCurveTo(...p[1],...p[2],...p[3]);g.stroke()};
  g.filter='blur(9px)';band([[860,-20],[1040,30],[1130,190],[1500,150]],46,[[.48,'rgba(80,190,240,0)'],[.6,'rgba(70,180,238,.75)'],[.72,'rgba(70,190,240,.9)'],[.84,'rgba(60,170,230,.35)']]);band([[1240,170],[1420,110],[1600,120],[1800,60]],38,[[.68,'rgba(80,200,245,0)'],[.78,'rgba(90,205,248,.9)'],[1,'rgba(60,150,220,.35)']]);
  g.filter='blur(3px)';band([[840,-6],[1100,110],[1500,20],[1800,60]],12,[[.46,'rgba(120,200,250,0)'],[.6,'rgba(110,190,245,.7)'],[1,'rgba(80,150,225,.6)']]);band([[790,-6],[1000,60],[1100,60],[1800,30]],5,[[.44,'rgba(130,200,250,0)'],[.6,'rgba(120,190,245,.6)'],[1,'rgba(80,140,220,.4)']]);
  band([[0,90],[180,60],[420,150],[760,40]],5,[[0,'rgba(90,150,235,.5)'],[.3,'rgba(80,140,230,.4)'],[.45,'rgba(80,140,230,0)']]);band([[0,130],[200,60],[330,60],[620,-10]],7,[[0,'rgba(80,140,235,.4)'],[.35,'rgba(70,120,220,0)']]);g.filter='none';
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(u(W-1.4),u(H-1.6)),new T.MeshLambertMaterial({map:t,color:'#8f8f98'}));m.receiveShadow=true;m.userData.ink=1;put(cover,m,0,0,5.03)}
 {const h=[],row=(y,a,b)=>{const n=Math.round((b-a)/30.95);for(let i=0;i<=n;i++)h.push([fx(a+(b-a)*i/n),fy(y)])};[[77,395,1290],[100.5,379,1305],[124,364,1382],[148,189,1797],[171,172,1813]].forEach((r,i)=>row(r[0],...(o.rows?.[i]||r.slice(1))));const g=new T.Group,p=P.holes(h,2.45);g.add(p);put(cover,g,0,0,5.07)}
 part('cover',cover,{zoom:12});
 {const A=P.text(o.name[0],6.8,{w:700,color:'#fff'}),B=P.text(o.name[1],6.8,{w:300,color:'#fff'}),bw=q=>{const b=new T.Box3().setFromObject(q);return (b.max.x-b.min.x)/s},x0=fx(o.name[2]??1461),x1=fx(o.name[4]??1753),a=bw(A),b=bw(B),f=(x1-x0-5.6)/(a+b);A.scale.x*=f;B.scale.x*=f;put(F,A,x0+a*f/2,fy(79),5.1);put(F,P.flat(bx(.3,11.5,.03,P.ink('#fff'))),x0+a*f+2.8,fy(79),5.1);put(F,B,x1-b*f/2,fy(79),5.1);if(o.name[3])put(F,P.text('®',2,{color:'#fff'}),fx(o.name[3]),fy(67),5.1)}
 // power button: metal ring, green light, pale cap
 {const g=new T.Group;g.add(rg(9,6.4,2,M('#b9bdc0',.35)));g.add(P.flat(cy(6.4,.6,P.ink(o.dim||'#0c3a16'))));const l=P.flat(rg(6.3,4.7,1.1,P.ink(o.light||'#2fe04a')));g.add(l);const w=cy(4.7,1.8,P.matt('#e9ece8'));g.add(w);part('power',put(F,g,fx(1820),fy(94),5),{press:1,zoom:3})}
 // rack ears: steel plate with an open slot, white handle in front of it
 for(const e of [-1,1]){const g=k.group(root,0,0,u(D/2-6)),X=e*(W/2),cx=e*(W/2+9.7);const pts=P.rr(20.6,35,2.6,cx,0),slot=P.rr(8,6.2,3,e*(W/2+17.2),0);put(g,P.holed(pts,[slot],2,M('#8a8d90',.45),.2),0,0,4);const h=rb(11.5,36.4,17,4.4,white,1.2);h.traverse(m=>m.castShadow=false);put(g,h,X+e*6.4,0,5.6);put(g,bx(1.6,33,12,steel),X+e*.6,0,2);part('ears',g,{zoom:6,at:[u(X+e*10),0,u(D/2)]})}
 // ---- back. ax, ay = left half of the photo, bx, by = right half
 const ax=d=>d*.12332-222.1,ay=y=>(227.5-y)*.12332,bX=d=>d*.12608-5.35,bY=y=>(639.5-y)*.12608,sa=(x0,y0,x1,y1)=>[ax(x0),ay(y1),ax(x1),ay(y0)],sb=(x0,y0,x1,y1)=>[bX(x0),bY(y1),bX(x1),bY(y0)];
 put(R,rb(W,H-.4,1,.3,steel,.1),0,0,-.9);
 const grid=(f,xs,ys,w,h)=>xs.flatMap(x=>ys.map(y=>f(x,y,x+w,y+h)));
 // two power supplies
 [0,1].forEach(i=>{const d=i*466,g=k.group(R,0,0,0),q=(a,b,c,e)=>sa(a+d,b,c+d,e),m=(a,b)=>[ax((a+b)/2+d),(b-a)*.12332];const [cx,cw]=m(74,516);put(g,rb(cw,40.6,.9,.4,steel2,.15),cx,-.2,.1);const face=new T.Group;put(g,face,0,0,1.05);
  face.add(sq([90,164,240,312].flatMap(y=>[q(92,y,146,y+62),q(158,y,218,y+62)])));put(face,rb(6.4,24.6,.5,.4,M('#aeb6c4',.5,.2)),ax(272+d),ay(222),0);
  const ho=u(1),tube=(p,r,mt)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v.map(u)))),30,u(r),12),mt),hx=ax(228+d);put(face,tube([[hx+3,ay(112),0],[hx+1.4,ay(110),7],[hx,ay(128),12],[hx,ay(228),13.4],[hx,ay(350),12],[hx+.8,ay(368),7],[hx+1.4,ay(370),0]],2.3,P.paint('#111214',.6)),0,0,0);
  const inl=new T.Group;put(inl,P.holed(P.rr(25.2,30.6,1.2),[[[-5.6,12.2],[-8.6,8.6],[-8.6,-8.6],[-5.6,-12.2],[8.6,-12.2],[8.6,12.2]].reverse()],3.2,blk,.4),0,0,0);put(inl,bx(18,25,.2,HOLE));for(const [x,y] of [[4.6,7.2],[-1.2,0],[4.6,-7.2]])put(inl,rb(6,1.9,3,.3,NI),x,y,.2);put(face,inl,ax(397.5+d),ay(209),0);
  const L=new T.Group;L.add(rg(1.9,1.3,.8,blk));const f=P.flat(cy(1.25,.7,P.ink('#46e05a')));L.add(f);P.lit.push(q=>{f.material.color.set(q.pow===0?'#ffa31a':'#46e05a').convertSRGBToLinear()});part('psled',put(R,L,ax(312+d),ay(360),1.1),{zoom:3});put(face,cy(2,.05,HOLE),ax(364+d),ay(362),0);
  put(face,rb(11.8,4.8,5,.7,dim('#6a2136'),.3),ax(437+d),ay(371),0);part('ps',g,{zoom:5,at:[u(cx),0,u(4)]})});
 R.add(sq([sa(520,62,531,392),sa(990,62,1000,390)],HOLE,.2));
 // vents beside the sockets
 R.add(sq([...grid(sa,[1103,1152,1201,1249,1297,1342],[78,126,174,222],37,41),...grid(sa,[1016,1056],[126,174,222],34,41),sa(1056,86,1094,117),...grid(sa,[1013,1056],[272,318],38,40),...grid(sa,[1675,1722,1768],[88,118,160,205],36,33),...Array.from({length:17},(_,i)=>sa(1013+i*49.4,366,1051+i*49.4,382)),...Array.from({length:12},(_,i)=>sb(84+i*49.4,772,122+i*49.4,786)),...grid(sb,[486,531,580,626],[676,722],38,41)],HOLE,.2));
 const rj=(f,x,Y,id,up)=>{const g=P.rj45(16.2,11.2);part(id,put(R,g,f(x),Y,.1),{zoom:3})};
 rj(ax,1457,ay(157),'ipmi');rj(ax,1748.5,ay(299),'lan1');rj(bX,141,bY(709),'lan2');
 {const g=new T.Group;g.add(cy(5.7,.7,M('#a3a6a8',.5)));put(g,bx(4.6,.7,.05,HOLE),0,0,.7);put(R,g,ax(1597),ay(152),.1)}
 for(const [x,b] of [[1453.5,0],[1596,1]])for(const y of [248.5,317.5]){const g=P.usba(b,b?0:'#3a3b3d');part('usb',put(R,g,ax(x),ay(y),.1),{zoom:3})}
 {const g=P.dsub(9,18.8,12.6);part('com',put(R,g,ax(1248.5),ay(313),.1),{zoom:3.4})}
 // blue monitor socket with 15 holes
 const vga=()=>{const g=new T.Group,d=(w,h)=>[[-w/2,h/2-1],[-w/2+1,h/2],[w/2-1,h/2],[w/2,h/2-1],[w/2-1.6,-h/2+1],[w/2-2.6,-h/2],[-w/2+2.6,-h/2],[-w/2+1.6,-h/2+1]].reverse();g.add(P.holed(d(17.8,9),[d(15.6,7.2)],3.6,NI,.2));put(g,pl(d(15.4,7),3.2,dim('#0a1f96')));const h=[];for(let r=0;r<3;r++)for(let i=0;i<5;i++)h.push([(i-2)*2.45+(r==1?-.7:r==2?.1:0),1.95-r*1.95]);put(g,P.holes(h,.55),0,0,3.25);for(const q of [-1,1]){put(g,cy(2.7,3.4,NI2,{seg:6}),q*12.4,0,0);put(g,rg(2,1.2,.7,NI),q*12.4,0,3.4);put(g,cy(1.2,.1,HOLE),q*12.4,0,3.4)}return g};
 part('vga',put(R,vga(),bX(348),bY(722),.1),{zoom:3.2});
 // right side of the back: frame of the slots, thumb screw, end bracket
 {const g=new T.Group;put(g,rb(4.6,H-4,1.6,.4,steel2,.2),bX(711),-1.2,.2);const t=new T.Group;t.add(cy(4.7,4.4,P.dk('#17181a',.6),{seg:28}));put(t,cy(3.3,.5,NI),0,0,4.4);for(const a of [0,Math.PI/2]){const b=bx(3.6,.8,.12,HOLE);b.rotation.z=a+.6;put(t,b,0,0,4.9)}put(R,t,bX(770),bY(548),.6);put(g,rb(17,H-4,1.4,.4,steel2,.2),bX(1688),0,.2);put(g,cy(2.2,.05,HOLE),bX(1663),bY(540),1.62);g.add(sq([sb(1643,594,1680,630),sb(1645,738,1677,775),sb(1706,744,1738,776)],HOLE,1.65));const br=rb(11.8,8,5,.6,M('#a9acae',.45),.3);put(g,br,bX(1687),bY(688),1.4);put(g,P.screw(2.7,1.1,'#c3ccd6'),bX(1686),bY(686),6.4);R.add(g)}
 // small screws beside the jacks of the cards
 const din=(gold)=>{const g=new T.Group,N=gold?P.GOLD:NI;g.add(cy(3,1,gold?N:NI2,{seg:6}));put(g,rg(2.75,2.05,7.2,N),0,0,1);put(g,rg(2.95,2.05,1,N),0,0,5.2);put(g,cy(2,3.4,plain('#4c4e50')),0,0,1);put(g,cy(.6,6,P.GOLD),0,0,1);return g};
 const plate=(x0,y0,x1,y1,f)=>{const [a,b,c,d]=f(x0,y0,x1,y1);put(R,rb(c-a,d-b,.9,.3,M('#6d7072',.6,.3),.12),(a+c)/2,(b+d)/2,.1)};
 const label=(t,x,y,q={})=>{const g=P.text(t,q.h||1.7,{color:'#15171a',w:600});if(q.flip)g.rotation.z=Math.PI;put(R,g,x,y,1.12)};
 // DisplayPort socket: metal shell with one cut corner, blue insert
 const dp=()=>{const g=new T.Group,d=(w,h,c)=>[[-w/2,h/2],[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-c],[w/2-c,h/2]];g.add(P.holed(d(17.4,6,2),[d(16,4.7,1.8)],1.4,NI2,.12));put(g,pl(d(16.1,4.8,1.8),.1,HOLE));put(g,bx(12.6,1.7,1,dim('#1c2a5c')),-.6,.2,.1);for(let i=0;i<10;i++)put(g,bx(.45,.2,1,P.GOLD),-5.1+i,-.75,.1);return g};
 // the DisplayPort card of the BRIDGE LIVE units, 95 mm wide. X, Y = photo pixels to mm, y = height of the sockets in the photo
 const dpCard=(X,Y,xs,y,part)=>{xs.forEach(x=>part('dp',put(R,dp(),X(x),Y(y),1),{zoom:3}));const w=X(xs[1])-X(xs[0]),h=[];for(let i=0;i<3;i++)for(const q of [1.5,-1.2])h.push([X(xs[i])+w/2,Y(y)+q]);for(let i=0;i<11;i++)h.push([X(xs[0])+7+i*6.1,Y(y)-4.9-(i%3?.9:0)]);put(R,P.holes(h,.7),0,0,1.05);for(const [d,e,r] of [[0,-5.4,1.6],[11.3,-6.4,1.9],[22,-5.4,1.6],[44,-5.4,1.6],[66.3,-5.4,1.6],[79.5,-5,1.9]])put(R,P.screw(r,.7,'#d6dadd'),X(xs[0])+d,Y(y)+e,1)};
 o.cards({dp,dpCard,rb,bx,R,P,put,part,sq,sb,grid,bX,bY,din,plate,label,steel,steel2,M,NI,NI2,HOLE,T,k});
 // the working copy sends which power state is on
 root.add(k.screen(.001,.001,4,(g,w,h,st)=>P.setLights(st.L||{})));P.backlight(root);return root}
