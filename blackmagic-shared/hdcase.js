/* Housing of the Mini Converter Heavy Duty (127 x 107 x 30 mm with its rubber pads) and of the Battery Converter, which looks alike.
   Shape from product photos and the drawings in the manuals. All numbers in mm. m.geo replaces measures, m.print draws other print. */
window.HD_BUILD=m=>k=>{
 const G={W:127,D:107,hh:13.8,R:9,grip:[20,38],deep:8.5,hoodDeep:5.4,OW:86,OH:19.4,DP:17,y:0,base:1,hood:1,...m.geo},T=THREE,s=.088,{W,D,hh,R}=G,PAD=1.2,b=BM(k,s),io=b.io(1),q=1/3.007,root=k.group(null,0,0,0),bk=k.mat('#08090a',{roughness:.95,envMapIntensity:.06}),dk=(c,o={})=>k.mat(c,{roughness:.75,metalness:.05,envMapIntensity:.25,...o}),
  cv=document.createElement('canvas');cv.width=cv.height=256;{const c=cv.getContext('2d'),d=c.createImageData(256,256);let r=7;for(let i=0;i<65536;i++){r=r*16807%2147483647;const a=226+r%28;d.data.set([a,a,a,255],i*4)}c.putImageData(d,0,0)}
 const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.encoding=T.sRGBEncoding;const body=k.mat('#24292b',{roughness:.52,metalness:.3,envMapIntensity:.45});body.map=tx;body.side=T.DoubleSide;
 const st=(a,c,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(c-a)));return t*t*(3-2*t)},fil=(d,r)=>d<r?r-Math.sqrt(Math.max(0,r*r-(r-Math.max(0,d))**2)):0,
  xw=y=>{const d=Math.abs(y)-(D/2-R);return W/2-(d>0?R-Math.sqrt(Math.max(0,R*R-d*d)):0)},
  /* height of the top above the middle: grip in the long sides, rounded rim */
  H=(x,y)=>{const e=D/2-Math.abs(y),a=1-st(...G.grip,Math.abs(x)),w=2+6.2*a,sc=a*(y<0?G.hoodDeep:G.deep)*Math.max(0,1-e/w);return hh-Math.max(sc,fil(Math.min(e,xw(y)-Math.abs(x)),1.5))};
 /* the hood side is cut in a little further */
 const cut=(x,y)=>y<0&&G.hood?y*(1-3.3*(1-st(22.6,24.8,Math.abs(x)))/(D/2)):y;
 const NX=110,NY=90,ys=[...Array(NY+1)].map((_,j)=>{const t=j/NY*2-1;return Math.sign(t)*(1-(1-Math.abs(t))**1.9)*D/2}),xs=y=>{const w=xw(y);return[...Array(NX+1)].map((_,i)=>{const t=i/NX*2-1;return(t*.8+.2*Math.sign(t)*(1-(1-Math.abs(t))**5))*w})},C=k.group(root,0,0,0),
  geo=(pos,ix,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,body)};
 for(const e of [1,-1]){const pos=[],uv=[],ix=[];ys.forEach((y,j)=>xs(y).forEach((x,i)=>{pos.push(x*s,e*H(x,y)*s,cut(x,y)*s);uv.push(x/22,y/22);if(i&&j){const a=j*(NX+1)+i,c=a-NX-1;ix.push(...(e>0?[c-1,a-1,c,c,a-1,a]:[c-1,c,a-1,c,a,a-1]))}}));C.add(geo(pos,ix,uv))}
 /* side walls between the two rims */
 {const pos=[],uv=[],ix=[],strip=l=>{const n0=pos.length/3;l.forEach(([x,y],i)=>{const h=H(x,y),Y=cut(x,y);pos.push(x*s,h*s,Y*s,x*s,-h*s,Y*s);uv.push((x+y)/22,h/22,(x+y)/22,-h/22);if(i){const a=n0+2*i;ix.push(a-2,a-1,a,a,a-1,a+1)}})};
  for(const e of [1,-1]){const y=e*D/2,f=[...Array(13)].map((_,i)=>{const a=Math.PI/2*i/12;return[W/2-R+Math.cos(a)*R,D/2-R+Math.sin(a)*R]}),mid=xs(y).map(x=>[x,y]);strip([...f.map(([x,z])=>[-x,e*z]),...mid,...f.slice().reverse().map(([x,z])=>[x,e*z])].map(p=>p))}C.add(geo(pos,ix,uv))}
 /* open ends */
 const F={L:k.group(k.face(root,'front',-W/2*s,0,0),0,0,0),R:k.group(k.face(root,'rear',W/2*s,0,0),0,0,0),top:k.face(root,'top',0,(hh+.05)*s,0),base:k.face(root,'bottom',0,-(hh+.05)*s,0),hood:k.face(root,'right',0,0,-D/2*s),side:k.face(root,'left',0,0,D/2*s)},U=(e,v)=>(e=='L'?v*D-D/2:D/2-v*D)*s,DP=G.DP;
 const rr=(w,h,r,P=T.Shape)=>{const g=new P,a=w/2*s,c=h/2*s;r*=s;[[a-r,-c+r,-1],[a-r,c-r,0],[-a+r,c-r,1],[-a+r,-c+r,2]].forEach(([x,y,i])=>g.absarc(x,y,r,i*Math.PI/2,(i+1)*Math.PI/2));return g},OW=G.OW,OH=G.OH,inn=dk('#1d2022'),fw=D-2*R+.2,rim=hh-1.5;
 for(const e of ['L','R']){const f=F[e],sh=k.shape([[-fw/2,-rim],[fw/2,-rim],[fw/2,rim],[-fw/2,rim]].map(p=>p.map(v=>v*s)));sh.holes.push(new T.Path(rr(OW,OH,3.4).getPoints(10)));const pl=k.ext(sh,2*s,body,0);{const u=pl.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/s/22,u.getY(i)/s/22)}f.add(k.put(C,pl,0,0,0));pl.position.z=-2*s;
  k.put(f,k.frame((OW+1.6)*s,(OH+1.6)*s,DP*s,.8*s,4*s,inn),0,0,(-DP-.05)*s);k.put(f,k.ext(rr(OW+1,OH+1,3.6),.4*s,dk('#141618'),0),0,0,(-DP-.3)*s);
  const g=k.group(f,0,0,-DP*s+.12*s),rt=e=='R';
  for(const [t,v,id,lab] of m[e]){const x=U(e,v),o=new T.Group;let y=rt?G.y:0;
   if(t=='b'){const w=k.ext(k.shape([[-6.9,-4.6],[-4.6,-6.9],[4.6,-6.9],[6.9,-4.6],[6.9,4.6],[4.6,6.9],[-4.6,6.9],[-6.9,4.6]].map(p=>p.map(n=>n*s))),1.1*s,b.nickel(),.2*s);o.add(w);k.put(o,b.bncs([[0,0]],q),0,0,0)}
   if(t=='h')o.add(io.hdmi());
   if(t=='s'){const n=b.nickel();n.side=T.DoubleSide;o.add(k.mesh(b.lathe([[3.6,0],[3.6,.9],[3.3,1.1],[2.7,1.1]],6),n));o.add(k.mesh(b.lathe([[2.7,.2],[2.7,2.4],[2.4,2.7],[1.5,2.7],[1.5,.6]],28),n));k.put(o,k.mesh(new T.CircleGeometry(1.6*s,24),bk),0,0,.7*s);const l=n;o.add(k.mesh(b.lathe([[1,.8],[1.35,8],[1.35,9.6],[.8,10.4],[0,10.6]],20),l))}
   if(t=='u'){if(G.base)y=5.2;const p=k.rbox(12*s,5.6*s,1.4*s,2.6*s,dk('#2b2f31'),.2*s);o.add(p);k.put(o,io.usbm(),0,0,1.45*s)}
   if(t=='j'){const n=b.nickel();n.side=T.DoubleSide;const L=l=>l;o.add(k.mesh(b.lathe(L([[5.6,0],[5.6,.9],[5.2,1.2],[4.4,1.2]]),40),dk('#0d0f10')));o.add(k.mesh(b.lathe(L([[4.4,.6],[4.4,1.7],[4.1,2],[3.4,2],[3.2,1.7],[3.2,.2]]),40),n));k.put(o,k.mesh(new T.CircleGeometry(3.25*s,30),bk),0,0,.25*s)}
   if(t=='d'){const c=dk('#0f1112');c.side=T.DoubleSide;o.add(k.mesh(b.lathe([[5.2,0],[5.2,6],[4.9,6.3],[3.9,6.3],[3.9,.6]],36),c));k.put(o,k.mesh(new T.CircleGeometry(4*s,28),bk),0,0,.4*s);o.add(k.mesh(b.lathe([[1.05,.4],[1.05,5],[.7,5.4],[0,5.5]],16),b.nickel()))}
   if(t!='t'){k.put(g,o,x,y*s,0);k.part(id,o,{zoom:4.4,at:[0,0,(t=='b'?14:3)*s]})}
   if(lab){const l=k.text(lab,{h:(lab.includes('\n')?4.3:2.25)*s/(lab.includes('\n')?2:1),color:'#e8ecec',w:700}),w=l.geometry.parameters.width;k.put(F.top,l,rt?(W/2-(t=='d'?8.4:4.6))*s-w/2:(-W/2+4.3)*s+w/2,(D/2-v*D)*s,.06*s);if(id)k.part(id,l,{zoom:4.4})}}}
 k.part('case',C,{zoom:14});
 /* cable tie slot beside the power input */
 if(!m.print){const o=k.group(F.top,(.969*W-W/2)*s,(D/2-.817*D)*s,.07*s);o.add(k.ext(rr(2.3,4.3,1.1),.05*s,bk,0));k.part('tie',o,{zoom:4})}
 /* rubber pads: four above, four below */
 {const rub=dk('#050606',{roughness:.92,envMapIntensity:.08}),P=G.pads||[[4.5,3.1],[29.5,3.1],[33,4.6],[39.4,10.2],[40,11.8],[38.6,13],[6,13],[3.4,11],[3.4,5]],g=k.group(root,0,0,0);
  for(const f of G.base?[F.top,F.base]:[F.top])for(const a of [1,-1])for(const e of [1,-1]){const sh=k.shape((()=>{const p=P.map(([x,y])=>[a*(x-W/2)*s,e*(D/2-y)*s]);return a*e>0?p.reverse():p})());const o=k.ext(sh,(PAD+.4)*s,rub,.5*s);k.put(f,o,0,0,-.45*s);k.part('pads',o,{zoom:9})}}
 /* hood over the switches, and the switches under it */
 if(G.hood){const rub=dk('#050606',{roughness:.92,envMapIntensity:.08}),hx=(z)=>k.shape([[-24.1*z,-5.1*z],[-20.2*z,-8.4*z],[20.2*z,-8.4*z],[24.1*z,-5.1*z],[24.1*z,5.1*z],[20.2*z,8.4*z],[-20.2*z,8.4*z],[-24.1*z,5.1*z]].map(p=>p.map(v=>v*s))),hood=k.group(F.hood,0,0,0);
  k.put(hood,k.ext(hx(1),3.5*s,rub,.6*s),0,0,-3.4*s);k.part('hood',hood,{zoom:7,at:[0,0,.1*s]});k.extra('hood',hood);
  const g=k.group(F.hood,-6.4*s,2.3*s,-3.25*s),bl=k.mat('#06296e',{roughness:.6,envMapIntensity:.3});k.put(g,k.box(22.8*s,8.4*s,.8*s,bl),0,0,.4*s);const lv=[];for(let i=8;i>=1;i--){const x=(8-i-3.5)*2.54;k.put(g,k.box(1.6*s,3.9*s,.2*s,dk('#06122c')),x*s,-1.7*s,.85*s);lv[i]=k.put(g,k.box(1.4*s,1.7*s,1*s,dk('#e2e6e5',{roughness:.5})),x*s,-.8*s,1.2*s);const t=k.text(''+i,{h:1.7*s,color:'#eef1f1',w:700});t.rotation.z=Math.PI;k.put(g,t,x*s,1.7*s,.88*s)}{const t=k.text('ON',{h:1.1*s,color:'#eef1f1',w:700});t.rotation.z=Math.PI;k.put(g,t,8.9*s,3.3*s,.88*s)}
  const set=a=>lv.forEach((l,i)=>{l.position.y=(a?.[i-1]?-.75:-2.65)*s});set();k.screens.push(st=>set(st?.sw));k.part('dip',g,{zoom:4.6})}
 if(m.print)return m.print(k,F.top,{s,W,D,bk});
 /* printed name */
 const put=(o,x,v)=>k.put(F.top,o,(x-.5)*W*s,(.5-v)*D*s,.06*s),nm=(t,x,x2,v,h,w)=>{const l=k.text(t,{h:h*s,color:'#f2f5f5',w});l.scale.x=(x2-x)*W*s/l.geometry.parameters.width;put(l,(x+x2)/2,v);k.part('name',l,{zoom:9})},wh=new T.MeshBasicMaterial({color:'#e9eded'}),bar=(x,x2,v,h)=>{const o=k.mesh(new T.PlaneGeometry((x2-x)*W*s,h*s),wh);o.castShadow=false;put(o,(x+x2)/2,v)};
 const plate=(x,x2,v)=>{bar(x,x2,v,5.2);const t=k.text('H E A V Y  •  D U T Y',{h:3.7*s,color:'#3a4043',w:700});t.scale.x=(x2-x-.025)*W*s/t.geometry.parameters.width;k.put(F.top,t,((x+x2)/2-.5)*W*s,(.5-v)*D*s,.1*s)};
 const x2=({'sdi-analog':.742,'analog-sdi':.742,'sdi-hdmi':.698,'hdmi-sdi':.698})[m.id];
 if(m.k4){nm('MiniConverter',.292,.603,.42,5.6,600);bar(.292,.735,.462,.35);plate(.292,.633,.506);nm(m.n,.292,.737,.573,7.4,700);nm('Auto Switching SD, HD and Ultra HD',.317,.707,.781,3.7,500);nm('ULTRA HD',.317,.527,.825,4.6,700);nm('6G SDI',.568,.705,.825,4.6,700)}
 else{nm('Mini Converter',.318,.658,.43,5.6,600);plate(.318,.658,.489);bar(.318,x2,.53,.35);nm(m.n,.318,x2,.58,7.6,700)}
 /* base: switch legend and the sunken label field */
 {const w=.652*W,h=.71*D,L=m.legend,l=k.screen(w*s,h*s,1500,(c,a,z)=>{CONV_LEGEND(c,a,z,L);if(L.step){const rh=(L.y1-L.top)/8*z,y=L.y1*z-rh/2,x=a*.53;c.fillStyle=c.strokeStyle='#e8ebeb';c.lineWidth=a*.0035;c.lineJoin='round';c.strokeRect(a*.509,L.y1*z-rh,a*.471,rh);c.font=`700 ${a*.0195}px "Barlow Semi Condensed",Barlow,Arial`;c.textAlign='left';c.fillText('Toggle processing switch to step',x,y-a*.012);c.fillText('through down converter mode',x,y+a*.012);c.strokeRect(a*.935,y-a*.02,a*.018,a*.019);c.fillRect(a*.935,y-a*.02,a*.018,a*.019);c.strokeRect(a*.935,y+a*.002,a*.018,a*.019)}});l.material.transparent=true;l.material.depthWrite=false;k.put(F.base,l,(.095+.326-.5)*W*s,(.5-.15-.355)*D*s,.08*s);k.part('legend',l,{zoom:12});
  const f=k.frame(.118*W*s,.297*D*s,.06*s,.35*s,1.6*s,dk('#202325'));k.put(F.base,f,(.867-.5)*W*s,0,.02*s)}
};
