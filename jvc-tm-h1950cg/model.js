/* 3D models of the JVC TM-H1950CG, H1750CG, H1900G, H1700G and H150CG. Scale: 1 unit = 40 mm.
   Measured in millimetres from the drawings in JVC's instructions: LCT1025-003A-H pages 4, 5, 7 and 21, LCT1092-003A-H pages 4, 5 and 18, LCT1564-001B-H pages 4, 6, 7 and 19.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear. z counts away from the face.
   The printed heights of the 17 and 19 inch models are 2% smaller than in the drawings. The difference sits below the tube, so sq() moves the lower parts up. */
const U=1/40;
const MON={
 1950:{W:440,H:370,D:485,fd:43.5,fr:[15,26.7,425,329.4],op:[32.5,37.6,408,321.6],sq:[321.6,.858],pn:[36.6,335.7,403.4],pi:[40,338.2,400,369],b1:[73.4,341.8,184.3,366.6],b2:[186.4,341.8,260.5,366.6],by:353.5,bw:10.6,bh:6.4,cw:8.4,
  bx:{chroma:89.3,contrast:108.7,minus:131.4,plus:150.7,menu:173.7,under:196,color:213,blue:231.5,aspect:249,ina:269.5,inb:287.5,inc:303,ind:321},lamp:[343.5,352.5],pw:[357.5,352.5,12,8],tally:[222,15,36,11],name:'TM-H1950CG',nx:[53,364.5],hi:[381,365],
  hs:355,inset:25,foot:[380.4,95.7,336,5],top:[144.5,9.02,35,13,4.55,9],bot:[144.5,9.02,35,263,4.56,17],scr:[[68,45],[68,312]],hole:[[115,45],[461,45],[114,308],[464,308]],grip:[133,68,271,131.5],frame:'#18191b',shell:'#a2a0a1'},
 1750:{W:395,H:331,D:407,fd:36.3,fr:[13.5,23.8,381.7,294.1],op:[29,33.3,366.3,288.7],sq:[288.7,.84],pn:[13.8,301,382],pi:[16.8,303.6,379,331.4],b1:[45.6,306.4,154.4,329],b2:[155.6,306.4,230,329],by:318.4,bw:11,bh:7,cw:9,
  bx:{chroma:61.7,contrast:80.5,minus:102.8,plus:121.5,menu:144,under:165,color:182.6,blue:201,aspect:219,ina:241,inb:260,inc:276,ind:295},lamp:[320,319],pw:[335,318.5,13.4,9],tally:[199,13.5,33.6,10.4],name:'TM-H1750CG',nx:[30,326.8],hi:[359.5,327.6],
  hs:320,inset:20.5,foot:[288,68,286,3],top:[122.7,9.12,29,15.7,4.34,14],bot:[122.7,9.12,29,250,4.34,14],scr:[[57,40.4],[57,279.5]],hole:[[96,40.4],[96,279.5],[384,280]],grip:[121.6,79.5,237.6,136.5],frame:'#171616',shell:'#a6a29d'},
 150:{W:360,H:306.5,D:407,fd:40,fr:[13.6,22.4,346.7,266.4],op:[32.3,34,327.8,258],sq:[400,1],pn:[13.7,270.7,346.7],pi:[16,273,344.5,300.4],b1:[38.9,277,131.7,298.7],b2:[133.5,277,208.9,298.7],by:288.7,bw:8.8,bh:5.4,cw:6.8,
  bx:{chroma:52.8,contrast:68.9,minus:87.6,plus:103.7,menu:122.8,under:144.3,color:162.2,blue:180,aspect:198,ina:220,inb:238,inc:256,ind:274},lamp:[293,290],pw:[306,288.6,12,7.4],name:'TM-H150C',nx:[29,296.5],hi:[327,296.2],
  hs:292.5,inset:19.3,foot:[238,60.2,308,3.5],top:[126.5,9.02,29,16,4.5,13],bot:[126.5,9.02,29,212,4.5,13],scr:[[94,29],[94,264]],hole:[[50.5,44.5],[112,44.5],[112,156],[50.5,227],[112,227],[383,110.5],[383,156],[383,201]],frame:'#131416',shell:'#a8afac'}};
{const c=(a,o)=>({...MON[a],...o});MON[1900]=c(1950,{old:1,b2:[186.4,341.8,208,366.6],bx:{chroma:89.3,contrast:108.7,minus:131.4,plus:150.7,menu:173.7,under:196,ina:303,inb:321.5},tally:0,blank:[222,15,33,9],name:'TM-H1900G',frame:'#18191e',shell:'#a5a6ac'});
 MON[1700]=c(1750,{old:1,b2:[155.6,306.4,175.7,329],bx:{chroma:61.7,contrast:80.5,minus:102.8,plus:121.5,menu:144,under:165,ina:276,inb:295},tally:0,blank:[199,13.5,33,9],name:'TM-H1700G',frame:'#18191e',shell:'#adabb1'})}
/* rear, in the rear view: p terminal board (left, top, scale x, scale y of the detail drawing), r REMOTE, s main power switch, a AC inlet, slot plate, l rating plate */
Object.assign(MON[1950],{p:[45.7,209.5,.629,.616],r:[64.5,133.4],s:[113,249],a:[113.7,306,1],slot:[78,48],l:[167,135,272.5,230.6]});Object.assign(MON[1900],{p:MON[1950].p,r:MON[1950].r,s:MON[1950].s,a:MON[1950].a,l:[168,135.6,272.5,230.6]});
for(const m of [1750,1700])Object.assign(MON[m],{p:[45.7,178,.665,.665],r:[64.5,105],s:[113,215],a:[113.7,272,1]});MON[1750].slot=[78,14];
Object.assign(MON[150],{r:[28.7,67.6],s:[93.8,186],a:[93.8,231,0],slot:[44.3,12.5],l:[127.8,100,231.8,192]});
function buildMon(k,id){
 const M=MON[id],T=k.T,PI=Math.PI,{W,H,D}=M,CG=!M.old;
 const root=k.group(null,0,0,D/2*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o}),tint=(c,q)=>'#'+new T.Color(c).multiplyScalar(q).getHexString();
 const body=DK(M.frame,.62),pan=DK(tint(M.frame,.6),.62),shell=DK(M.shell,.7),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),key=DK(tint(M.frame,1.5),.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#8b9092',{metalness:.7,roughness:.4}),plate=k.mat('#a9acab',{metalness:.55,roughness:.45}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#e3e6e6',ld='#17191a';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const sq=y=>y>M.sq[0]?M.sq[0]+(y-M.sq[0])*M.sq[1]:y,put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0),Z2=D;
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-sq(y),z),G=(o,x,y,z=Z2)=>put(RE,o,x-W/2,H/2-y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),P=(id,o,q)=>k.part(id,o,q);
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=12)=>new T.CircleGeometry(r*U,s);
 const holed=(w,h,hx,hy,hw,hh,d,m,r=2,hr=2,b=.4)=>{const R=(p,x,y,a,c,q)=>{p.moveTo((x-a/2+q)*U,(y-c/2)*U);p.lineTo((x+a/2-q)*U,(y-c/2)*U);p.absarc((x+a/2-q)*U,(y-c/2+q)*U,q*U,-PI/2,0);p.lineTo((x+a/2)*U,(y+c/2-q)*U);p.absarc((x+a/2-q)*U,(y+c/2-q)*U,q*U,0,PI/2);p.lineTo((x-a/2+q)*U,(y+c/2)*U);p.absarc((x-a/2+q)*U,(y+c/2-q)*U,q*U,PI/2,PI);p.lineTo((x-a/2)*U,(y-c/2+q)*U);p.absarc((x-a/2+q)*U,(y-c/2+q)*U,q*U,PI,PI*1.5)};const s=new T.Shape,p=new T.Path;R(s,0,0,w,h,r);R(p,hx,hy,hw,hh,hr);s.holes.push(p);return k.ext(s,d*U,m,b*U)};
 const funnel=(o,zo,i,zi,m)=>{const v=[],q=(a,z)=>[a[0]*U,a[1]*U,z*U],c=([x,y,w,h])=>[[x-w/2,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2],[x-w/2,y-h/2]],A=c(o),B=c(i);for(let n=0;n<4;n++){const j=(n+1)%4,a=q(A[n],zo),b=q(A[j],zo),d=q(B[n],zi),e=q(B[j],zi);v.push(...a,...d,...b,...b,...d,...e)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,m);e.material=e.material.clone();e.material.side=T.DoubleSide;return e};
 const vents=([x0,p,n,y0,q,r])=>{const v=[];for(let j=0;j<r;j++)for(let i=0;i<(j%2?n-1:n);i++)v.push([x0+(j%2?p/2:0)+i*p,y0+j*q]);return v};

 /* ---------- case: painted cover over a chassis that stands back at both sides ---------- */
 const cov=rb(W-1.2,M.hs,D-M.fd,1.6,shell,.5);F(cov,W/2,M.hs/2,-D);P('case',cov,{zoom:24,n:[.3,1,.3]});
 put(FR,rb(W-2*M.inset,H-M.hs+2,D-M.fd-1,1,metD,.2),0,-H/2+(H-M.hs+2)/2,-D+.5);
 const [fs,fz,fz2,fh]=M.foot;for(const x of [-1,1])for(const z of [fz,fz+fz2]){const f=k.face(root,'bottom',x*fs/2*U,-H/2*U,-z*U);put(f,cyl(10,fh,blk),0,0,0)}
 /* front frame, 1 to 3 mm smaller at the face than at the case. Its opening slopes back to the tube */
 const mid=(a,b)=>(a+b)/2,[ax,ay,bx,by]=M.fr,[ox,oy,px,py]=M.op,fy=sq(by),cx=mid(ax,bx),cy=mid(ay,fy),PZ=-1.2;
 {const o=new T.Group,x=cx-W/2,y=H/2-cy;o.add(holed(W,H-1,x,y,bx-ax,fy-ay,M.fd-10,body,4,6,.6));put(FR,o,0,0,-M.fd);put(FR,holed(W-1.6,H-4,x,y,bx-ax,fy-ay,9.6,body,5,6,1.6),0,0,-11)}
 {const f=funnel([cx-W/2,H/2-cy,bx-ax+.6,fy-ay+.6],-1.2,[mid(ox,px)-W/2,H/2-mid(oy,py),px-ox,py-oy],-17,DK(tint(M.frame,.8),.65));put(FR,f,0,0,0)}
 put(FR,box(bx-ax,fy-ay,1,blk),cx-W/2,H/2-cy,-34);
 {const w=px-ox+3,h=py-oy+3,s=k.screen(w*U,h*U,1536,(c,a,b,st)=>drawScreen(c,a,b,st.cam||{off:false,sync:true})),g=new T.PlaneGeometry(w*U,h*U,28,22),a=g.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i)/U/w*2,Y=a.getY(i)/U/h*2;a.setZ(i,-(X*X*8+Y*Y*5)*U)}s.geometry=g;put(FR,s,mid(ox,px)-W/2,H/2-mid(oy,py),-17);P('screen',s,{zoom:W*U*1.1,n:[0,0,1]})}
 if(M.tally){const [x,y,w,h]=M.tally,g=new T.Group;g.add(rb(w,h,1.5,1.4,DK('#d5dad6',.3),.3));const q=k.screen((w-3)*U,(h-2.6)*U,128,(c,a,b,st)=>{c.fillStyle=st.tally||'#c9cfca';c.fillRect(0,0,a,b)});put(g,q,0,0,1.55);F(g,x,y);P('tally',g,{zoom:5})}
 if(M.blank){const [x,y,w,h]=M.blank;F(k.frame(w*U,h*U,.4*U,1*U,.2*U,dark),x,y,-.1)}

 /* ---------- button bar ---------- */
 {const [x0,y0,x1]=M.pn,t=H/2-sq(y0),h=t+H/2-3;put(FR,rb(x1-x0,h,.5,2.5,dark,.1),mid(x0,x1)-W/2,t-h/2,-1.1);put(FR,rb(x1-x0-1.8,h-1.4,.5,2,body,.1),mid(x0,x1)-W/2,t-h/2-.2,-1)}
 {const [x0,y0,x1,y1]=M.pi;F(rb(x1-x0,sq(y1)-sq(y0),.5,2,pan,.1),mid(x0,x1),y0+(y1-y0)/2,-.75)}
 const ZP=-.2,L=(x0,y0,x1,y1)=>F(box(Math.abs(x1-x0)+.35,Math.abs(sq(y1)-sq(y0))+.35,.06,ink),mid(x0,x1),mid(y0,y1),ZP),PT=(s,x,y,h,o)=>F(txt(s,h,o),x,y,ZP+.05),fr=([x0,y0,x1,y1])=>{L(x0,y0,x1,y0);L(x0,y1,x1,y1);L(x0,y0,x0,y1);L(x1,y0,x1,y1)};fr(M.b1);fr(M.b2);
 const B=M.bx,Y=M.by,s=M.bw/10.6,up=y=>Y-y*s,btn=(id,x,o={})=>{const g=new T.Group,w=o.w||M.bw,h=(o.h||M.bh)*Math.max(.9,M.sq[1]);g.add(k.frame((w+1)*U,(h+1)*U,.5*U,.7*U,.8*U,dark));const c=new T.Group;g.add(c);c.add(rb(w,h,1.7,.7,key,.3));if(o.lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[o.lamp]?'#a5f06a':tint(M.frame,2);c2.fillRect(0,0,a,b)});put(c,q,0,0,1.75)}if(o.tri!=null){const t=k.ring(1.75*s*U,1.35*s*U,.05*U,k.mat(ink),{seg:3});const q=new T.Mesh(new T.RingGeometry(1.3*s*U,1.75*s*U,3),new T.MeshBasicMaterial({color:ink,toneMapped:false}));q.rotation.z=o.tri;q.userData.ink=1;put(c,q,0,0,1.76)}if(o.sg)put(c,txt(o.sg,3.4*s),0,.1,1.8);F(g,x,o.y||Y,ZP-.05);P(id,c,{press:1,zoom:3.8})};
 btn('chroma',B.chroma,{tri:-PI/2});btn('contrast',B.contrast,{tri:PI/2});btn('minus',B.minus,{sg:'-'});btn('plus',B.plus,{sg:'+'});btn('menu',B.menu);
 const S=2.42*s,sym=(n,x,y)=>{const q=k.screen(3.6*s*U,3.6*s*U,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=4;c.beginPath();if(n=='phase'){for(const X of [12,32,52]){c.moveTo(X-8,48);c.lineTo(X,26);c.lineTo(X+8,48);c.closePath()}c.stroke()}else{c.arc(32,32,n=='bright'?11:20,0,7);c.stroke();if(n=='contrast'){c.beginPath();c.arc(32,32,20,-PI/2,PI/2);c.fill()}if(n=='bright')for(let i=0;i<8;i++){const a=i*PI/4;c.beginPath();c.moveTo(32+Math.cos(a)*17,32+Math.sin(a)*17);c.lineTo(32+Math.cos(a)*24,32+Math.sin(a)*24);c.stroke()}if(n=='chroma')for(let i=0;i<3;i++){c.beginPath();c.arc(32+Math.cos(i*2.09-1.57)*10,32+Math.sin(i*2.09-1.57)*10,6,0,7);c.fill()}}});q.material.transparent=true;F(q,x,y,ZP+.03)};
 const u=7.3,dn=-7.2;sym('chroma',B.chroma-10.6*s,up(u));PT('CHROMA',B.chroma,up(u),S);PT('CONTRAST',B.contrast,up(u),S);sym('contrast',B.contrast+11.6*s,up(u));PT('VOLUME/SELECT',mid(B.minus,B.plus),up(u),S);PT('MENU',B.menu,up(u),S);
 sym('phase',B.chroma-9.4*s,up(dn));PT('PHASE',B.chroma,up(dn),S);PT('BRIGHT',B.contrast,up(dn),S);sym('bright',B.contrast+9.2*s,up(dn));
 for(const y of [Y-1.4,Y+1.4])F(cyl(.4*s,.06,ink,10),B.chroma+7.3*s,y,ZP);F(cyl(.4*s,.06,ink,10),B.menu+7.3*s,Y,ZP);
 {const x=mid(B.minus,B.plus),t=k.plate([[-2,-1.1],[2,-1.1],[2,1.3]].map(p=>p.map(v=>v*s*U)),.05*U,k.mat(ink),0);F(t,x,Y,ZP)}
 [['under','UNDER\nSCAN'],['color','COLOR\nOFF'],['blue','BLUE\nCHECK'],['aspect','ASPECT']].forEach(([i,l])=>{if(!B[i])return;btn(i,B[i],{w:M.cw,h:M.bh*.92,lamp:i});PT(l,B[i],up(l.includes('\n')?7.8:6.6),S*(l.includes('\n')?.76:.86))});
 for(const l of 'abcd')if(B['in'+l]){btn('in'+l,B['in'+l],{w:M.cw,h:M.bh*.92,lamp:'in'+l.toUpperCase()});PT(l.toUpperCase(),B['in'+l],up(6.8),S)}
 if(CG){const a=B.inc,b=B.ind,m=mid(a,b),y=up(6.8);F(rb(10.4*s,3.5*s,.05,.4,k.mat(ink),0),m,y,ZP);PT('SLOT',m,y,S*1.05,{color:'#22252a'});L(a+2*s,y,m-5.2*s,y);L(m+5.2*s,y,b-2*s,y);const z=up(-7.6),q=mid(B.ina,b);L(B.ina,up(-4.6),B.ina,z);L(b,up(-4.6),b,z);L(B.ina,z,q-13*s,z);L(q+13*s,z,b,z);PT('INPUT SELECT',q,z,S)}else PT('INPUT SELECT',mid(B.ina,B.inb),up(-7.2),S);
 {const [x,y]=M.lamp,g=new T.Group;g.add(ring(1.5,1.05,.4,dark));const q=k.screen(2.1*U,2.1*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=st.on===false?'#ff9d2e':'#46d95c';c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,ZP);P('powerlamp',g,{zoom:3});
  const [wx,wy,ww,wh]=M.pw;btn('power',wx,{y:wy,w:ww,h:wh});const t=wy-8.4*s;L(x,y-2,x,t);L(x,t,x+2.6,t);const q2=k.screen(3.6*s*U,3.6*s*U,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(32,34,20,-PI/2+.55,PI*1.5-.55);c.moveTo(32,4);c.lineTo(32,30);c.stroke()});q2.material.transparent=true;F(q2,x+4.8,t,ZP+.03);if(id=='150'){PT('STAND BY',x+15,t,S);PT('ON',x+10.3,t-4,S);L(x+4.8,t-5,x+4.8,t-3)}else PT('POWER',x+14.6*s,t,S*1.2)}
 PT(M.name,M.nx[0],M.nx[1],S*.9);{const t=txt('HI RESOLUTION',S*1.05);F(t,M.hi[0],M.hi[1],ZP+.05)}

 /* ---------- sides ---------- */
 for(const s of [-1,1]){const f=k.face(root,s<0?'front':'rear',s*(W/2-.6)*U,0,0),X=z=>s<0?-z:z,Q=(o,z,y,d=0)=>put(f,o,X(z),H/2-y,d);
  const g=s>0?new T.Group:f;for(const v of [M.top,M.bot]){const m=many(vents(v).map(([z,y])=>[X(z),H/2-y]),disc(2.05),'#101112');put(g,m,0,0,.12)}if(s>0){f.add(g);P('speaker',g,{zoom:15})}
  for(const [z,y] of M.scr){Q(cyl(9.6,1.2,shell),z,y);Q(ring(9.6,9,.2,metD),z,y,1.15);Q(k.screw((id=='150'?5:5.6)*U),z,y,1.2)}for(const [z,y] of M.hole)Q(cyl(1.9,.12,blk,16),z,y);
  if(M.grip){const [z0,y0,z1,y1]=M.grip,w=z1-z0,h=y1-y0,n=new T.Group;n.add(k.frame(w*U,h*U,5*U,3*U,2.6*U,dark));put(n,box(w-9,h-9,.3,blk),0,0,.1);put(n,rb(w*.81,h*.58,.5,1.4,DK('#050506',.9),.1),0,-.4,.2);Q(n,mid(z0,z1),mid(y0,y1));P('handle',n,{zoom:9})}}

 /* ---------- rear ---------- */
 const GT=(s,x,y,h=2.4,o={})=>G(txt(s,h,{color:ld,...o}),x,y,Z2+.3),scr=(x,y,r=3.4)=>G(k.screw(r*U),x,y,Z2);
 const K=k.mat(ld),line=(x0,y0,x1,y1,w=.5)=>G(box(Math.abs(x1-x0)+w,Math.abs(y1-y0)+w,.08,K),mid(x0,x1),mid(y0,y1),Z2+.05);
 const rv=id=='1950'||id=='1900';
 {const e=id=='150'?11.2:13,v=[],b=M.hs-1.5;line(e,e,W-e,e);line(e,e,e,b);line(W-e,e,W-e,b);for(const q of [0,1]){const o=box(e*1.414,.5,.08,K);o.rotation.z=(q?1:-1)*PI/4;G(o,q?W-e/2:e/2,e/2,Z2+.05)}
  if(rv){const d=id=='1900'?3.4:0;v.push(...vents([39.8,9.76,38,20.9,6.13,5]),...vents([313.7,9.7,10,72.5+d,4.93,18]));for(let j=0;j<10;j++){const y=282.7+j*5.22;for(let i=0;i<(j%2?17:16);i++)v.push([(j%2?149.5:154.3)+i*9.48,y]);for(let i=0;i<2;i++)v.push([(j%2?349.8:344.3)+i*(j%2?10.6:11),y]);for(let i=0;i<(j%2?2:3);i++)v.push([(j%2?386.1:380.7)+i*(j%2?10.7:11),y])}
   for(const y of [298.1,316.8,335.6])v.push([330.7,y]);v.push([360,232.7],[215.9,341.4],[220,6.5]);
   for(const [x,y] of [[52.5,7.5],[387.5,7.5],[7.7,53.8],[432.3,54],[7.7,310.4],[432.3,310.4],[37,360.4],[405,359.7],[393.6,347.5],[70.5,61.8],[70.5,72.7],[132,66.8],[71,157.5],[71,202.7],[100,227.7],[81.4,321.3],[132,307],[360,242.7]])scr(x,y);
   const l=[[20,68.3],[20,196.3],[20,216.5],[20.6,335.2],[142.5,52],[304.3,61.5+d],[395.5,54.3],[416.1,70.6+d],[392.5,164.4+d],[416.6,196.3],[416.6,216.5],[396.6,263],[149,266.5],[143,342.4],[276.4,342.4],[419.5,338.6]];put(RE,many(l.map(([x,y])=>[x-W/2,H/2-y]),disc(1.8),'#101112'),0,0,Z2+.12)}
  if(id=='150'){for(let j=0;j<14;j++){const o=j%2,y=16.2+j*5;for(let i=0;i<22;i++){const x=(o?124.7:119.7)+i*10;if(x>335.5||j<2&&o&&x>326||j>9&&(x<269.5+(j-10)*5||x>335-(j==13?6:0)))continue;v.push([x,y])}}
   for(let j=0;j<9;j++){const o=j%2,y=228.4+j*5;for(let i=0;i<13;i++){const x=(o?145:140)+i*10;if(x>261||(!o&&(j==0||j==8)&&(i==0||i==8)))continue;if((j==1||j==7)&&(i==0||i==7||i==8))continue;if(o&&i==12)continue;v.push([x,y])}}v.push([297.3,225.3],[297.3,264.4],[326,166.5]);
   for(const [x,y] of [[69.8,6],[289.8,6],[5.8,248.7],[353.7,248.7],[31.4,297.4],[328.2,297.4],[326,176.5],[35.8,17],[35.8,129.8],[99.8,35],[69.4,173.7],[69.4,260],[111.3,212]])scr(x,y);
   const l=[[129.8,76],[229.8,76],[269.8,87.7],[341.2,87.7],[269.8,146],[341.2,146],[341.2,16.2],[334.8,275.5],[68.8,231],[118.8,231],[140,228.4],[220,228.4],[140,268.4],[220,268.4]];put(RE,many(l.map(([x,y])=>[x-W/2,H/2-y]),disc(1.8),'#101112'),0,0,Z2+.12)}
  if(v.length)put(RE,many(v.map(([x,y])=>[x-W/2,H/2-y]),disc(2.5),'#101112'),0,0,Z2+.12);
  if(M.l){const [a,b,c,d]=M.l;G(k.frame((c-a)*U,(d-b)*U,.4*U,2.4*U,.3*U,ld),mid(a,c),mid(b,d))}}
 /* REMOTE, 15 pins in three rows, upright */
 {const [x,y]=M.r,n=id=='150';G(k.frame(15*U,34*U,.6*U,1.2*U,.4*U,ld),x,y);GT('REMOTE',x,y-20,2.4);if(n)GT('MAKE/\nTRIGGER',x,y+22.3,1.9);const g=new T.Group,q=new T.Group;g.add(q);q.rotation.z=n?PI/2:PI/2;q.add(rb(28.6,11.4,1,.8,metD,.2));put(q,k.dsub(17*U,9.6*U,0),0,0,.9);for(const [r,o] of [[2.2,0],[0,1],[-2.2,0]])for(let i=0;i<5;i++)put(q,cyl(.5,.5,gold,8),(i-2)*2.2+o-.4,r,4.75);for(const e of [-12,12]){put(q,k.cyl(2.4*U,4*U,met,{seg:6}),e,0,.8);put(q,cyl(1.3,.2,blk,16),e,0,4.7)}G(g,x,y);P('remote',g,{zoom:4.5})}
 {const [x,y]=M.s;G(k.frame(17.6*U,32.4*U,.5*U,1*U,.4*U,ld),x,y);const s=new T.Group;s.add(rb(14.6,29,1.4,1.2,blk,.3));const a=rb(9.4,12.4,3,.8,dark,.4),b=rb(9.4,12.4,3,.8,dark,.4);a.rotation.x=.2;b.rotation.x=.2;put(s,a,0,6,.6);put(s,b,0,-6,2.6);const i1=box(1.1,4.4,.1,ink),i2=ring(1.9,1.5,.1,k.mat(ink));i1.rotation.x=i2.rotation.x=.2;put(s,i1,0,6,3.75);put(s,i2,0,-6,5.7);G(s,x,y);P('mains',s,{zoom:4.5});if(id=='150')GT('POWER',x,y+21,2.6);
  const [vx,vy,rot]=M.a,g=new T.Group,q=new T.Group;g.add(q);if(rot)q.rotation.z=PI/2;q.add(rb(38,27,1,4,dark,.3));const sh=(w,h,c)=>[[-w/2,-h/2+1.5],[-w/2+1.5,-h/2],[w/2-1.5,-h/2],[w/2,-h/2+1.5],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c]].map(p=>p.map(v=>v*U));put(q,k.plate(sh(34,23.4,6.4),2.6*U,dark,.3*U),0,0,.8);put(q,k.plate(sh(24.2,16,5.4),.3*U,blk,0),0,0,3.3);for(const [X,Y2] of [[-7,-1.8],[0,2.2],[7,-1.8]])put(q,box(2,4.4,3,met),X,Y2,3.2);G(g,vx,vy);P('acin',g,{zoom:5});
  if(id!='1750'&&id!='1700'){const e=id=='150'?[121,212.5]:[132.3,317.5];for(const [w,d] of [[8.6,0],[5.6,1.6],[3,3.2]])G(box(w,.6,.08,K),e[0],e[1]+d,Z2+.05);G(box(.6,3.4,.08,K),e[0],e[1]-1.8,Z2+.05)}}
 /* ---------- terminals ---------- */
 const bnc=(pid,x,y,g)=>{const b=new T.Group;b.add(ring(6.6,4.9,.8,metD));put(b,cyl(4.8,10.4,met),0,0,0);put(b,cyl(3.9,.2,blk),0,0,10.35);put(b,ring(2.1,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(b,cyl(.7,.9,gold,12),0,0,10.4);const q=cyl(1,11.8,met,12);q.rotation.x=-PI/2;put(b,q,0,-5.9,7);G(b,x,y);P(pid,b,{zoom:4.5})};
 const rca=(pid,x,y)=>{const b=new T.Group;b.add(cyl(5.4,1,metD));put(b,cyl(4.1,5.4,met),0,0,0);put(b,cyl(3.4,.3,k.mat('#e8ebea')),0,0,5.3);put(b,cyl(1.6,.2,blk,16),0,0,5.6);G(b,x,y);P(pid,b,{zoom:4})};
 const din=(pid,x,y)=>{const b=new T.Group;b.add(cyl(5.8,1.2,dark));put(b,ring(5.8,5,.5,metD),0,0,1.1);for(const [X,Y2] of [[-2,1.6],[-2,-1.6],[1.4,2.2],[1.4,-2.2]])put(b,box(.9,2.1,.2,'#000'),X,Y2,1.2);put(b,box(1.6,2.6,.3,metD),4,0,1.2);G(b,x,y);P(pid,b,{zoom:4})};
 const fb=(x0,y0,x1,y1)=>{line(x0,y0,x1,y0,.4);line(x0,y1,x1,y1,.4);line(x0,y0,x0,y1,.4);line(x1,y0,x1,y1,.4)};
 if(id=='150'){fb(21,163.6,57,182);fb(21,186,57,237.6);fb(21,240,51,270);const t=(s,x,y,h)=>{G(box(s.length*h*.62+1,h*1.2,.1,shell),x,y,Z2+.1);GT(s,x,y,h)};
  for(const [i,y] of [['videoa',173],['videob',195]]){bnc(i,30.4,y);bnc(i,47.5,y);scr(39,y+7,2.8);GT('IN',30.4,y+9,1.7);GT('OUT',47.5,y+9,1.7)}t('VIDEO A',39,163.8,2.1);t('VIDEO B',39,186,2.1);
  din('yc',29,213.9);din('yc',29,230);scr(38.4,213.9,2.8);scr(38.4,230,2.8);GT('◁Y/C IN',49,213.9,1.8);GT('◁Y/C OUT',50,230,1.8);
  for(const [i,y] of [['audioa',248],['audiob',262]]){rca(i,29,y);rca(i,42.9,y)}scr(36,255,2.6);GT('IN',29,255,1.7);GT('OUT',43,255,1.7);t('AUDIO A',36,240,2.1);t('AUDIO B',36,270,2.1)}
 else{const [x0,y0,kx,ky]=M.p,X=x=>x0+(x-2)*kx,V=y=>y0+(y-1.7)*ky,w=[X(82),V(175)];G(k.frame((w[0]-x0)*U,(w[1]-y0)*U,.7*U,1.2*U,.2*U,ld),mid(x0,w[0]),mid(y0,w[1]));
  for(const [t,a,b] of [['VIDEO A',4.4,40.4],['VIDEO B',42.6,126.6],['AUDIO A',128.5,149.4],['AUDIO B',151.4,172.2]]){fb(X(4.4),V(a),X(79.9),V(b));GT(t,X(15),V(a+3.2),2.7)}
  for(const [i,y] of [['videoa',24.5],['videob',57.6]]){bnc(i,X(35),V(y));bnc(i,X(61.7),V(y));scr(X(48.3),V(y+10.6),2.4);G(cyl(1.2,.12,blk,12),X(48.2),V(y-10.6),Z2);GT('IN',X(24),V(y+12),2);GT('OUT',X(73),V(y+12),2)}
  din('yc',X(34.6),V(88));din('yc',X(34.6),V(112));scr(X(49),V(88),2.4);scr(X(49),V(112),2.4);GT('IN',X(24),V(98),2);GT('OUT',X(22),V(123),2);
  for(const y of [88,112]){const t=k.plate([[1.6,1.7],[-1.6,0],[1.6,-1.7]].map(p=>p.map(v=>v*.7*U)),.06*U,K,0);G(t,X(55.5),V(y),Z2+.05);line(X(58),V(y),X(61),V(y),.35)}line(X(61),V(88),X(61),V(112),.35);line(X(61),V(99),X(64),V(99),.35);G(k.frame(13*kx*U,6*ky*U,.3*U,.5*U,.1*U,ld),X(70.8),V(99));GT('Y/C',X(70.8),V(99),2.6);
  for(const [i,y] of [['audioa',138.6],['audiob',161.6]]){rca(i,X(34.6),V(y));rca(i,X(57.6),V(y));GT('IN',X(23.5),V(y+7.6),2);GT('OUT',X(71),V(y+7.4),2)}scr(X(46.4),V(150.2),2.4)}
 if(!CG)return;
 /* ---------- input card slot: cover plate, or the component/RGB card IF-C01COMG ---------- */
 const outline=[[0,12.5],[2.2,12.5],[2.2,.8],[3,0],[20.4,0],[21.2,.8],[21.2,11.4],[22.2,12.4],[23.2,11.4],[23.2,9.6],[42,9.6],[42,12.5],[43,12.5],[43,139.8],[41.2,139.8],[41.2,151.4],[40.4,152.2],[23,152.2],[22.2,151.4],[22.2,141],[21.2,140],[20.2,141],[20.2,142.7],[1.3,142.7],[1.3,139.8],[0,139.8]];
 const mk=(m,c)=>{const g=new T.Group;g.add(k.plate(outline.map(([x,y])=>[(x-21.5)*U,(76.1-y)*U]).reverse(),1.2*U,m,.15*U));for(const [x,y] of [[32.6,10.3],[10.8,142]])put(g,rb(18.4,1.4,11,.3,m,.1),x-21.5,76.1-y,0);for(const [x,y] of [[14.5,4.3],[28.5,148.4]])put(g,k.screw(3.6*U),x-21.5,76.1-y,1.2);return g};
 {const [x,y]=M.slot;G(box(43.6,128,.2,blk),x+21.5,y+76.1,Z2+.05);const g=mk(plate);G(g,x+21.5,y+76.1,Z2+.1);P('slot',g,{zoom:9});k.extra('card',g,true);if(id=='150')GT('SLOT',x+32,y+4.6,2.6);else{const t=txt('SLOT',2.8,{color:ld});t.rotation.z=PI/2;G(t,x+48.4,y+56,Z2+.3)}}
 const card=id=>{const [x,y]=M.slot,g=new T.Group,p=mk(plate);g.add(p);G(g,x+21.5,y+76.1,Z2+.1);P(id,p,{zoom:8});k.extra('card',g);
  const C=(o,x,y,z=1.2)=>put(g,o,x-21.5,76.1-y,z),t=(s,x,y,h=2.1,bg)=>{if(bg!==0)C(box(s.split('\n').reduce((a,b)=>Math.max(a,b.length),0)*h*.66+1,h*1.25*s.split('\n').length,.06,plate),x,y,1.27);C(txt(s,h,{color:ld}),x,y,1.4)},ln=(x0,y0,x1,y1)=>C(box(Math.abs(x1-x0)+.45,Math.abs(y1-y0)+.45,.06,k.mat(ld)),(x0+x1)/2,(y0+y1)/2,1.21),fr=(x0,y0,x1,y1)=>{ln(x0,y0,x1,y0);ln(x0,y1,x1,y1);ln(x0,y0,x0,y1);ln(x1,y0,x1,y1)};
  const bnc=(pid,x,y)=>{const b=new T.Group;b.add(ring(6.6,4.9,.8,metD));put(b,cyl(4.8,11,met),0,0,0);put(b,cyl(3.9,.2,blk),0,0,10.95);put(b,ring(2.1,1.5,.5,k.mat('#e8ebea')),0,0,11);put(b,cyl(.7,.9,gold,12),0,0,11);const q=cyl(1,11.8,met,12);q.rotation.x=-PI/2;put(b,q,0,-5.9,7.6);C(b,x,y);P(pid,b,{zoom:4.5})};
  const rca=(pid,x,y)=>{const b=new T.Group;b.add(cyl(5.4,1.2,metD));put(b,cyl(4.1,8,met),0,0,0);put(b,cyl(3.4,.3,k.mat('#e8ebea')),0,0,7.9);put(b,cyl(1.6,.2,blk,16),0,0,8.2);C(b,x,y);P(pid,b,{zoom:4})},sc=(x,y)=>C(k.screw(3*U),x,y),ho=(x,y)=>C(cyl(1.1,.1,blk,12),x,y);
  return {C,t,ln,fr,bnc,rca,sc,ho}};
 {const c=card('cardcomp'),A=15.8,B=32.6;[['comp',26.5,'G/Y'],['comp',47.3,'B/PB/B-Y'],['comp',67.8,'R/PR/R-Y'],['csync',88.3,'HD/CS'],['csync',108.8,'VD']].forEach(([id,y,l])=>{c.fr(6.5,y-8.6,40.8,y+8.8);c.bnc(id,A,y);c.bnc(id,B,y);c.t(l,24.4,y-8.6,2.2);c.t('IN',A,y+8.8,1.9);c.t('OUT',B,y+8.8,1.9);c.ho(24.4,y-5.4);c.sc(24.4,y+6.8)});
  c.fr(6.5,120.4,36,135.4);c.rca('caudio',14.4,127.5);c.rca('caudio',28.1,127.5);c.t('AUDIO',21,120.4,2.2);c.t('IN',14.2,135.4,1.9);c.t('OUT',28.2,135.4,1.9);c.sc(21.2,134.4)}

}
