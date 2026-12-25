/* 3D models of the JVC TM-1011G and TM-1051DG. Scale: 1 unit = 40 mm.
   Measured in millimetres from the drawings in JVC's instructions: LCT1989-001A-H pages 4, 6 and 19, LCT1993-001B-H pages 4, 6, 7 and 23.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear. z counts away from the face. */
const U=1/40;
function buildMon(k,id){
 const T=k.T,PI=Math.PI,W=222,H=213,D=307.8,D5=id=='1051',BX=D5?40:28.7;
 const root=k.group(null,0,0,D/2*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#131517',.62),side2=DK('#0e1011',.65),pan=DK('#070a0b',.6),shell=DK('#7f7a74',.7),dark=DK('#121415',.6),blk=DK('#0b0c0d',.7),key=DK('#1f2324',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#8b9092',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#e3e6e6',ld='#17191a';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z),G=(o,x,y,z=D)=>put(RE,o,x-W/2,H/2-y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),P=(id,o,q)=>k.part(id,o,q),mid=(a,b)=>(a+b)/2;
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=12)=>new T.CircleGeometry(r*U,s);
 const holed=(w,h,hx,hy,hw,hh,d,m,r=2,hr=2,b=.4)=>{const R=(p,x,y,a,c,q)=>{p.moveTo((x-a/2+q)*U,(y-c/2)*U);p.lineTo((x+a/2-q)*U,(y-c/2)*U);p.absarc((x+a/2-q)*U,(y-c/2+q)*U,q*U,-PI/2,0);p.lineTo((x+a/2)*U,(y+c/2-q)*U);p.absarc((x+a/2-q)*U,(y+c/2-q)*U,q*U,0,PI/2);p.lineTo((x-a/2+q)*U,(y+c/2)*U);p.absarc((x-a/2+q)*U,(y+c/2-q)*U,q*U,PI/2,PI);p.lineTo((x-a/2)*U,(y-c/2+q)*U);p.absarc((x-a/2+q)*U,(y-c/2+q)*U,q*U,PI,PI*1.5)};const s=new T.Shape,p=new T.Path;R(s,0,0,w,h,r);R(p,hx,hy,hw,hh,hr);s.holes.push(p);return k.ext(s,d*U,m,b*U)};
 const funnel=(o,zo,i,zi,m)=>{const v=[],q=(a,z)=>[a[0]*U,a[1]*U,z*U],c=([x,y,w,h])=>[[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]],A=c(o),B=c(i);for(let n=0;n<4;n++){const j=(n+1)%4,a=q(A[n],zo),b=q(A[j],zo),d=q(B[n],zi),e=q(B[j],zi);v.push(...a,...d,...b,...b,...d,...e)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,m);e.material=e.material.clone();e.material.side=T.DoubleSide;return e};

 const cross=r=>{const g=new T.Group;g.add(rb2(r));for(const a of [0,PI/2]){const b=box(r*1.05,r*.24,.12,blk);b.rotation.z=a;put(g,b,0,0,r*.5)}return g},rb2=r=>{const g=new T.Group;g.add(cyl(r,r*.4,metD,28));put(g,cyl(r*.8,r*.12,metD,28),0,0,r*.38);return g};
 const poly=(pts,d,m,b=.2)=>k.plate(pts.map(p=>p.map(v=>v*U)),d*U,m,b*U);

 /* ---------- case ---------- */
 const cov=rb(W-1,H-.6,D-45,1.6,shell,.5);F(cov,W/2,H/2,-D);P('case',cov,{zoom:15,n:[.4,1,.3]});
 for(const x of [-82,82])for(const z of [63.5,285.5]){const f=k.face(root,'bottom',x*U,-H/2*U,-z*U),g=new T.Group;g.add(cyl(11,5,blk));put(g,cyl(9.1,2,blk),0,0,5);put(f,g,0,0,0)}

 /* ---------- front frame: a top band and a bottom block stand forward, the part around the tube lies back ---------- */
 F(rb(W-.6,19.8,44.6,3,body,1.2),W/2,9.9,-45);F(rb(W-.6,H-172.3,43,2,body,1),W/2,mid(172.3,H),-45);
 {const y=mid(19.5,172.5),h=155,o=[mid(10,211.5)-W/2,H/2-mid(24.75,168.5)],w=[201.5,143.75],q=(d,m,W2,z,r=3)=>put(FR,holed(W2,h,o[0],o[1]+(y-H/2),w[0],w[1],d,m,.6,r,.4),0,H/2-y,z);
  q(29,body,W-1,-45);q(12,side2,W-5,-15.6)}
 put(FR,funnel([mid(10,211.5)-W/2,H/2-mid(24.75,168.5),202,144.2],-3.4,[0,H/2-mid(27.75,165.5),189,138],-17,DK('#141617',.65)),0,0,0);
 F(box(203,146,1,blk),mid(10,211.5),mid(24.75,168.5),-34);
 {const w=192,h=141,s=k.screen(w*U,h*U,1536,(c,a,b,st)=>drawScreen(c,a,b,st.cam||{off:false,sync:true,four:true})),g=new T.PlaneGeometry(w*U,h*U,28,22),a=g.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i)/U/w*2,Y=a.getY(i)/U/h*2;a.setZ(i,-(X*X*5+Y*Y*3)*U)}s.geometry=g;F(s,W/2,mid(27.75,165.5),-17);P('screen',s,{zoom:W*U*1.25,n:[0,0,1]})}
 {const g=new T.Group;g.add(rb(12,5.2,1.9,.8,dark,.3));const q=k.screen(10.2*U,3.4*U,64,(c,a,b,st)=>{c.fillStyle=st.tally||'#3a3f40';c.fillRect(0,0,a,b)});put(g,q,0,0,1.95);F(g,194.1,6.75,-.4);P('tally',g,{zoom:3})}
 F(txt('JVC',7.2,{color:'#d9dcdb'}),33,12.8,-.3);

 /* ---------- button panel: a recess that is open at the bottom ---------- */
 F(rb(196,H-181,.6,2.4,dark,.1),W/2,mid(181,H),-2.1);F(rb(192,26.4,.4,2,pan,.1),W/2,mid(183,209.4),-1.7);
 for(const x of [41,181])F(box(12,1.4,.5,blk),x,183.9,-1.6);
 const ZP=-1.25,L=(x0,y0,x1,y1)=>F(box(Math.abs(x1-x0)+.28,Math.abs(y1-y0)+.28,.05,ink),mid(x0,x1),mid(y0,y1),ZP),PT=(s,x,y,h=1.95,o)=>F(txt(s,h,o),x,y,ZP+.05),fr=(x0,y0,x1,y1,t)=>{const w=t?(t.length*1.42+2)/2:0,c=mid(x0,x1);if(t){L(x0,y0,c-w,y0);L(c+w,y0,x1,y0);PT(t,c,y0)}else L(x0,y0,x1,y0);L(x0,y1,x1,y1);L(x0,y0,x0,y1);L(x1,y0,x1,y1)};
 const tri=(x,y,a,s=1.35)=>{const o=poly([[-s,-s*.62],[s,-s*.62],[0,s*.8]],.05,k.mat(ink),0);o.rotation.z=a;F(o,x,y,ZP)};
 const btn=(id,x,y=194.5,w=7.6,h=5.4)=>{const g=new T.Group;g.add(k.frame((w+.6)*U,(h+.6)*U,.35*U,.5*U,.6*U,blk));const c=new T.Group;g.add(c);c.add(rb(w-.5,h-.5,1.5,.6,key,.25));F(g,x,y,ZP-.05);P(id,c,{press:1,zoom:3})};
 const lamp=(x,y,f,id)=>{const g=new T.Group;g.add(ring(1.25,.85,.35,blk));const q=k.screen(1.75*U,1.75*U,24,(c,w,h,st)=>{c.fillStyle='#0d1011';c.fillRect(0,0,w,h);c.fillStyle=f(st)||'#30383a';c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.25);F(g,x,y,ZP);if(id)P(id,g,{zoom:2.4})};
 const sym=(n,x,y,z=3.3)=>{const q=k.screen(z*U,z*U,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=4.5;c.beginPath();if(n=='phase'){for(const X of [12,32,52]){c.moveTo(X-9,46);c.lineTo(X,26);c.lineTo(X+9,46);c.closePath()}c.stroke()}else if(n=='power'){c.arc(32,34,21,-PI/2+.55,PI*1.5-.55);c.moveTo(32,4);c.lineTo(32,30);c.stroke()}else{c.arc(32,32,n=='bright'?12:24,0,7);c.stroke();if(n=='contrast'){c.beginPath();c.arc(32,32,24,-PI/2,PI/2);c.fill()}if(n=='bright')for(let i=0;i<8;i++){const a=i*PI/4;c.beginPath();c.moveTo(32+Math.cos(a)*19,32+Math.sin(a)*19);c.lineTo(32+Math.cos(a)*28,32+Math.sin(a)*28);c.stroke()}if(n=='chroma')for(let i=0;i<3;i++){c.beginPath();c.arc(32+Math.cos(i*2.09-1.57)*12,32+Math.sin(i*2.09-1.57)*12,7,0,7);c.fill()}}});q.material.transparent=true;F(q,x,y,ZP+.04)};
 btn('chroma',30);btn('contrast',42.6);sym('chroma',22.1,188.6);PT('CHROMA',29.8,188.6);sym('contrast',D5?37.1:37.6,188.6);PT('CONTRAST',D5?45.9:46.5,188.6);sym('phase',22.3,201);PT('PHASE',D5?30:29.1,201);sym('bright',37.6,201,3.6);PT('BRIGHT',44.3,201);
 for(const y of [193.7,195.8])F(cyl(.38,.06,ink,10),24.8,y,ZP);F(cyl(.38,.06,ink,10),59.5,205.9,ZP);
 /* control that moves four ways and pushes in */
 {const g=new T.Group,c=new T.Group;g.add(ring(7.3,6.1,1.2,dark));g.add(cyl(6.1,.3,blk));g.add(c);c.add(cyl(5.2,3.2,key,48));put(c,ring(5.2,4.4,.5,key),0,0,3.1);for(const [x,y] of [[0,-2.2],[-1.1,-1.1],[1.1,-1.1],[-2.2,0],[0,0],[2.2,0],[-1.1,1.1],[1.1,1.1],[0,2.2]])put(c,new T.Mesh(new T.SphereGeometry(.45*U,10,8),key),x,y,3.2);F(g,62.6,196.5,ZP-.05);P('menu',c,{press:1,zoom:3.6})}
 tri(62.5,187.5,0);tri(62.5,205.7,PI);tri(53,196.5,PI/2);tri(72.1,196.5,-PI/2);PT('MENU',71.5,188.6);if(!D5){L(51.8,199.7,54,199.7);L(71.5,199.8,73.5,199.8);L(72.5,198.8,72.5,200.8);PT('VOLUME',74,202.6)}
 const two=(a,b,x)=>{PT(a,x,187.7);PT(b,x,190)};
 btn('under',82.2);two('UNDER','SCAN',82.2);if(D5){btn('check',94.7);two('SCREENS','CHECK',94.5);btn('marker',107.2);PT('MARKER',107,188.8)}else{btn('blue',94.7);two('BLUE','CHECK',94.5);btn('color',107.2);two('COLOR','OFF',107.2)}
 const li=l=>st=>st.lamps&&st.lamps['in'+l]?'#6be06a':'';
 if(D5){fr(118.7,186.6,167.7,206.8,'INPUT SELECT');[['A',124.7],['B',137.2],['C',149.8],['D',162.3]].forEach(([l,x])=>{btn('in'+l.toLowerCase(),x);PT(l,x,200.8);lamp(x,204,li(l))});for(const [a,b,t] of [[124.7,137.4,'VIDEO'],[149.4,162.2,'SDI']]){const c=mid(a,b),w=t.length*.75+.9;L(a,189.8,c-w,189.8);L(c+w,189.8,b,189.8);L(a,189.8,a,191.2);L(b,189.8,b,191.2);PT(t,c,189.8)}}
 else{fr(118.7,188.6,143.3,206.8,'INPUT SELECT');[['A',124.7],['B',137.2]].forEach(([l,x])=>{btn('in'+l.toLowerCase(),x);PT(l,x,200.8);lamp(x,204,li(l))});
  fr(145.8,188.6,176.7,206.8,'DC INDICATOR');const w=(p)=>F(poly(p.map(([x,y])=>[x-161,197-y]),.05,k.mat(ink),0),161,197,ZP);w([[149,198.7],[164.3,198.7],[164.3,196.8],[149,192.6]]);w([[165.3,198.7],[173.3,198.7],[165.3,197.1]]);PT('GREEN',153,200.8);PT('ORANGE',169.2,200.8);lamp(161,204,st=>st.dc,'dclamp')}
 lamp(180,194.5,st=>st.power===undefined?'#46d95c':st.power,'powerlamp');btn('power',192,194.5,10.4,7.4);L(180,189.4,180,192.6);L(180,189.4,183.8,189.4);sym('power',185.2,189.4,2.7);PT('STAND BY',193.2,189.4,1.8);PT('ON',189,186.7);L(185.4,185.7,185.4,187.6);
 PT(D5?'TM-1051D':'TM-1011',D5?25:23.6,206.3,1.6);

 /* ---------- right side, as you look at the front ---------- */
 {const f=k.face(root,'rear',(W/2-.5)*U,0,0),Q=(o,z,y,d=0)=>put(f,o,z,H/2-y,d),v=[];for(let j=0;j<5;j++)for(let i=0;i<22;i++)v.push([96+(j%2?4.5:0)+i*9,17.8+j*4.5]);put(f,many(v.map(([z,y])=>[z,H/2-y]),disc(2),'#101112'),0,0,.12);
  const l=[];for(let j=0;j<14;j++)for(let i=0;i<8;i++)l.push([96+(j%2?4.5:0)+i*9,129.9+j*4.5]);const g=many(l.map(([z,y])=>[z,H/2-y]),disc(2),'#101112');put(f,g,0,0,.12);
  for(const y of [25.7,195])Q(cross(3.6),32.7,y,-.6);for(const [z,y,r] of [[64.8,25.7,1.8],[296.8,25.7,1.8],[64.8,165.8,1.8],[214.9,165.8,1.8],[198.9,164.7,2.4],[198.9,184.7,2.4],[260.6,168.8,2.4],[258.4,187.2,2.4]])Q(cyl(r,.12,blk,16),z,y);
  for(const z of [64.9,284.8]){const h=new T.Group;h.add(cyl(9.2,.5,shell));put(h,ring(9.2,8.8,.1,dark),0,0,.5);put(h,ring(4.1,3.8,.1,dark),0,0,.5);Q(h,z,195.4)}}

 /* ---------- handle on the top ---------- */
 if(!D5){const g=new T.Group,f=k.face(root,'top',0,H/2*U,0),S=DK('#a19d97',.6),cap=(y,s)=>{const q=new T.Group;q.add(rb(25,40,7,2.4,S,1.4));put(q,box(24,1.6,2,S),0,s*18.6,6.9);put(g,q,0,y,0)};
  f.add(g);cap(-81.5,1);cap(81.5,-1);put(g,rb(21,126,2.2,.8,DK('#77787b',.6),.6),0,0,2.6);g.position.y=172.5*U;P('handle',g,{zoom:9,n:[.3,1,.3]})}

 /* ---------- rear ---------- */
 const GT=(s,x,y,h=2.2,o={})=>G(txt(s,h,{color:ld,...o}),x,y,(o.z??D)+.3),scr=(x,y,z=D,r=3.8)=>G(cross(r),x,y,z),K=k.mat(ld);
 const line=(x0,y0,x1,y1,w=.4,z=D)=>G(box(Math.abs(x1-x0)+w,Math.abs(y1-y0)+w,.08,K),mid(x0,x1),mid(y0,y1),z+.05),fb=(x0,y0,x1,y1,z=D)=>{line(x0,y0,x1,y0,.4,z);line(x0,y1,x1,y1,.4,z);line(x0,y0,x0,y1,.4,z);line(x1,y0,x1,y1,.4,z)},tag=(s,x0,y0,x1,y1,h=2.3,z=D)=>{G(box(x1-x0,y1-y0,.1,K),mid(x0,x1),mid(y0,y1),z+.05);G(txt(s,h,{color:'#f0f1f0'}),mid(x0,x1),mid(y0,y1),z+.25)};
 line(10.2,10.2,W-10.2,10.2,.3);line(10.2,10.2,10.2,211,.3);line(W-10.2,10.2,W-10.2,211,.3);for(const q of [0,1]){const o=box(14,.3,.08,K);o.rotation.z=(q?1:-1)*PI/4;G(o,q?W-5.1:5.1,5.1,D+.05)}
 for(const [x,y] of [[30.8,6.2],[191,6.2],[30,70],[5.9,185.8],[216,185.8],[30.8,209],[191,209]])if(y<209)scr(x,y);else scr(x,y,D,3.6);if(D5)scr(184.5,124.2);
 G(ring(2.6,1.3,.6,metD),111,6.2);
 {const v=[];for(let j=0;j<17;j++)if(j!=8)for(let i=0;i<2;i++)v.push([(j<8?(j%2?31:26):(j%2?31:26))+i*10,105.5+j*5.02]);put(RE,many(v.map(([x,y])=>[x-W/2,H/2-y]),disc(1.8),'#101112'),0,0,D+.12);
  const w=[[16,13.2],[55.8,13.2],[81,13.2],[91,13.2],[101,13.2],[121,13.2],[131,13.2],[141,13.2],[188,194],[203,194],...(D5?[[176,13.2],[186,13.2],[206,13.2]]:[])];put(RE,many(w.map(([x,y])=>[x-W/2,H/2-y]),disc(2.4),'#101112'),0,0,D+.12);G(cyl(1.8,.12,blk,16),43.2,65.4);if(D5)G(cyl(1.8,.12,blk,16),43.5,15.2)}
 /* clip and openings along the bottom edge */
 for(const [a,b,c] of [[96.6,125.4,201],[12.8,22.9,206],[199,209,206]]){line(a,c,b,c,.3);line(a,c,a,212.4,.3);line(b,c,b,212.4,.3)}
 /* flange and box of the power supply */
 {const a=D5?[164,172]:[96,103.5],b=D5?[164,172]:[126.5,134],p=[[63,10.6],[73,10.6],[80,17.6],[147,17.6],[154,10.6],[164.2,10.6],[164.2,35.3],[169,35.3],[169,b[0]],[177,b[1]],[177,196.3],[50.2,196.3],[50.2,a[1]],[58.2,a[0]],[58.2,35.3],[63,35.3]].map(([x,y])=>[x-111,103.5-y]).reverse();G(poly(p,1,shell,.15),111,103.5,D);for(const [x,y] of [[67.7,15.6],[159,15.6],[D5?56.6:54.8,D5?181.5:182.7],[171.6,D5?181.5:182.7]])scr(x,y,D+1)}
 const ZB=D+BX,bx=rb(102.3,176.4,BX-1,1.2,shell,.4);G(bx,113.2,108.6,D+1);
 /* air holes in the sides of the box */
 for(const s of [1,-1]){const f=k.face(root,s>0?'rear':'front',(s>0?W/2-62.05:-(164.35-W/2))*U,0,0),sg2=z=>s>0?z:-z,Q=(o,z,y,d=0)=>put(f,o,sg2(D+z),H/2-y,d);
  if(s<0){if(!D5){const g=new T.Group;put(g,rb(10,10.6,4.4,1.4,blk,.4),0,0,0);const c=rb(6.6,7.4,2.6,.8,dark,.4);put(g,c,0,0,3.4);Q(g,14,136.6,-.2);P('dcsw',g,{press:1,zoom:4,az:-.75,el:.12})}continue}
  const v=[];if(D5){for(let i=0;i<30;i++)v.push([i%2?10:5,36.3+i*5.02,2.4])}else{for(const [r,y,q] of [[0,28,2.4],[1,33,2.4],[0,38,2.4]])for(const z of [4.7,14.7])v.push([z+(r?5:0),y,q]);
   for(let i=0;i<11;i++){const y=48+i*5,o=i%2;for(const z of o?[9.7,19.7]:[4.7,14.7])if(!(i==1&&z>19))v.push([z,y,1.8])}for(const [i,l] of [[0,[9.7,19.7]],[1,[4.7,14.7]],[2,[9.7,19.7]],[3,[4.7,14.7]],[5,[4.7,14.7]],[6,[9.7]],[7,[4.7,14.7]],[8,[9.7,19.7]],[9,[4.7,14.7]]])for(const z of l)v.push([z,143+i*5,1.8])}
  for(const r of [2.4,1.8]){const l=v.filter(q=>q[2]==r);if(l.length)put(f,many(l.map(([z,y])=>[D+z,H/2-y]),disc(r),'#101112'),0,0,.12)}
  if(!D5){for(const y of [53,173])Q(cross(3.8),22.8,y,-.4);const g=new T.Group;g.add(rb(25.4,26,1.2,1,blk,.2));put(g,rb(21.6,23,1.6,1,dark,.3),1,0,1);put(g,cyl(8,.4,blk,40),.8,0,2.4);put(g,ring(8.3,7.6,.8,metD),.8,0,2.4);for(const [x,y] of [[-4.8,0],[-1.5,-3],[2.5,-2.5],[3.5,.7]])put(g,cyl(.75,3,gold,12),x+.8,y,2.5);for(const [x,y] of [[8.8,9],[-7.2,-9]])put(g,cross(2.2),x,y,2.6);Q(g,13,119.8);P('dcin',g,{zoom:4.5,az:.6,el:.12})}}
 /* mains inlet and switch, on one plate */
 G(rb(45,39,1,4,dark,.2),34,40.3,D-.3);if(D5)GT('POWER',22.3,18.7,2.8);else{GT('POWER',20.5,18,2.6);GT('AC IN',42,18,2.6)}
 {const s=new T.Group;s.add(k.frame(14.6*U,29.6*U,1.1*U,.8*U,1.4*U,blk));s.add(rb(11.4,26.4,.8,.6,blk,.2));const a=rb(10,12.8,2.6,.6,dark,.3),b=rb(10,12.8,2.6,.6,dark,.3);a.rotation.x=.2;b.rotation.x=.2;put(s,a,0,6.3,.3);put(s,b,0,-6.3,2.2);const i1=box(.9,4.2,.1,ink),i2=ring(2,1.6,.1,k.mat(ink));i1.rotation.x=i2.rotation.x=.2;put(s,i1,0,6.4,3);put(s,i2,0,-6.4,4.9);G(s,20.7,40.4,D+.6);P('mains',s,{zoom:4});
  const g=new T.Group,sh=(w,h,c)=>[[-w/2+1.6,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+1.6,h/2],[-w/2,h/2-1.6],[-w/2,-h/2+1.6]];g.add(poly(sh(23.6,36,8),2.2,dark,.3));put(g,poly(sh(20.6,33,7),.5,blk,.1),0,0,2.1);put(g,poly(sh(15.8,24,5),.2,'#020303',0),-.2,0,2.6);for(const [x,y] of [[-2,7],[2,0],[-2,-7]])put(g,box(4,2,3,met),x,y,2.4);G(g,43.2,40.4,D+.5);P('acin',g,{zoom:4})}
 const bnc=(pid,x,y,z=D,q=1)=>{const b=new T.Group;b.add(ring(6.6,4.9,.8,metD));put(b,cyl(4.8,10.4,met),0,0,0);put(b,cyl(3.9,.2,blk),0,0,10.35);put(b,ring(2.1,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(b,cyl(.7,.9,gold,12),0,0,10.4);const t=cyl(1,11.8,met,12);if(q)t.rotation.x=-PI/2;else t.rotation.y=PI/2;put(b,t,q?0:-5.9,q?-5.9:0,7);G(b,x,y,z);P(pid,b,{zoom:3.6})};
 const rca=(pid,x,y,z=D)=>{const b=new T.Group;b.add(cyl(5.4,1,metD));put(b,cyl(4.1,5.4,met),0,0,0);put(b,cyl(3.4,.3,k.mat('#e8ebea')),0,0,5.3);put(b,cyl(1.6,.2,blk,16),0,0,5.6);G(b,x,y,z);P(pid,b,{zoom:3.4})};
 /* video */
 tag('VIDEO',170.4,D5?16.4:17,204.6,20.5,2.7);const vid=(l,y,id)=>{fb(170.4,y-12.4,204,y+7.6);if(l)tag(l,204.2,y-12.4,208,y+7.6,2.6);bnc(id,179,y);bnc(id,196,y);scr(187.5,y-7,D,3);G(cyl(1,.12,blk,12),187.5,y+5.8);GT('IN',179,y-9,2.1);GT('OUT',196.4,y-9,2.1)};
 vid('A',33.8,'videoa');vid('B',55.8,'videob');
 if(D5){vid('',77.8,'sync');tag('EXT. SYNC',170.4,86.9,204.4,90.7,2.6)}
 else{tag('AUDIO',175.6,82,205.4,85.8,2.6);for(const [l,y,id] of [['A',97,'audioa'],['B',111,'audiob']]){fb(175.6,l=='A'?86.5:105,205,l=='A'?103.3:118.6);tag(l,205.2,l=='A'?86.5:105,208.8,l=='A'?103.3:118.6,2.6);rca(id,183.4,y);rca(id,197.4,y)}scr(190.4,104,D,3);GT('IN',183.4,89,2);GT('OUT',197.4,89,2)}
 /* MAKE/TRIGGER, RJ-45 on its side */
 {const y=D5?174.2:148.1;if(!D5){tag('REMOTE',186.4,127.6,208.9,130.8,2.3);GT('MAKE/',195.5,133.6,2.4);GT('TRIGGER',197.4,137,2.4);fb(186.4,127.6,208.9,160)}else{GT('MAKE/',195.5,160.3,2.4);GT('TRIGGER',197.4,163.8,2.4);fb(185.6,156,209,185.6)}
  const g=new T.Group;g.add(k.frame(16.4*U,17*U,1.2*U,.6*U,1.6*U,metD));g.add(rb(14.4,15,.4,.3,DK('#050606',.8),.05));put(g,box(6.2,12,.2,'#1d2122'),-1.6,0,.4);put(g,box(3.4,7,.2,'#1d2122'),3.8,0,.4);for(let i=0;i<8;i++)put(g,box(3.4,.4,.5,gold),-4.2,(i-3.5)*1.1,.5);G(g,197.3,y);P('remote',g,{zoom:3.6})}
 /* things on the box */
 if(D5){const z=ZB;scr(155.6,46,z);scr(69.5,180.5,z);tag('E. AUDIO\nMONITOR OUT',65,143.6,96,151.2,2.3,z);fb(65,143.6,96,174.4,z);rca('monout',73.2,166,z);rca('monout',87.2,166,z);scr(80.2,159,z,3);GT('CH1',73,156.7,1.9,{z});GT('CH2',87.8,156.7,1.9,{z});
  tag('WITH LEVEL METER',98.3,139.2,129.5,143.6,2.3,z);tag('E. AUDIO SDI',98,151,132.6,155.2,2.4,z);line(98,155,98,174.4,.4,z);line(98,174.4,100,174.4,.4,z);line(132.5,155,132.5,166.4,.4,z);line(134.5,151.2,134.5,166.4,.4,z);line(134.5,151.2,152,151.2,.4,z);line(152,151.2,152,174.4,.4,z);line(150,174.4,152,174.4,.4,z);line(116.4,148.8,116.4,151,.4,z);line(116.4,148.8,143.2,148.8,.4,z);line(143.2,148.8,143.2,151,.4,z);const t=poly([[-1.4,-1.4],[1.4,0],[-1.4,1.4]],.05,K,0);G(t,134.4,148.8,z+.05);
  G(box(48,2.2,.05,shell),124.6,166.4,z+.02);bnc('insdi',106.6,173.5,z,0);bnc('insdi',124.6,173.5,z,0);bnc('swout',142.6,173.5,z,0);scr(115.6,178.6,z,3);for(const x of [115.6,133.6])G(cyl(1,.12,blk,12),x,167.6,z);GT('IN\nC',106.8,162,1.9,{z});GT('IN\nD',124.7,162,1.9,{z});GT('SWITCHED\nOUT',143.4,157.6,2.3,{z})}
 else{const z=ZB,g=new T.Group;G(g,113,108,z);const S=(o,x,y,d=0)=>put(g,o,x-113,108-y,d);for(const [n,x,y,tx] of [['3',100.4,43.2,90.6],['2',108.9,55.7,98.8],['4',120.9,55.7,130.9],['1',102,90.2,91.8],['3',100.4,103.5,90.6],['2',108.9,116,98.8],['4',120.9,116,130.9],['1',102,150.4,91.8]]){S(ring(2.7,1.7,.4,metD),x,y);S(cyl(1.7,.2,blk,20),x,y);S(txt(n,2.8,{color:ld}),tx,y,.2)}for(const [x,y] of [[74,32.8],[153,32.8],[153,185.2]])S(cyl(2,.12,blk,16),x,y);P('batt',g,{zoom:8});
  /* label for DC IN and for the DC switch, on the rear of the case */
  tag('DC IN 12 V',22.8,80.3,52.6,84.2,2.4);fb(22.8,80.3,52.6,98.6);G(ring(4.5,4.2,.08,K),37.6,91.2);for(const [x,y] of [[34.9,91.1],[36.4,93.1],[38.9,92.8],[39.7,89.8]])G(cyl(.6,.1,ld,10),x,y);line(32.2,91.1,34.9,91.1,.25);line(39.7,89.8,43,89.8,.25);GT('-',30.5,91.1,3);GT('+',44.7,89.8,3);tag('DC',186.4,164.8,208.8,168.4,2.4);fb(186.4,164.8,208.8,177.2);GT('ON',193.8,173.1,2.2);GT('OFF',204.5,173.1,2.2);G(box(2.6,.9,.08,K),189.5,173.4,D+.05);G(box(2.2,1.7,.08,K),199.4,173,D+.05)}
}
