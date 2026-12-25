/* K2 Dyno S Replay Controller. mm: x to the right, z to the front. Sizes from the specifications table; places measured in the drawings. */
function DynoModel(k){
const T=k.T,put=k.put,M=k.mat,u=1/30,G=k.group(k.scene,0,-2.6,0),PL=M('#040404',{roughness:.85}),PL2=M('#070708',{roughness:.85}),MET=M('#4a4e50',{metalness:.45,roughness:.5}),CH=M('#8e9496',{metalness:.8,roughness:.28}),INK='#0b0d0e',BLK=M('#010101',{roughness:.9});
const part=(i,o,x={})=>k.part(i,o,x),tx=(t,h,c='#dfe3e3',o={})=>k.text(t,{h:h*u,color:c,...o});
const AT=36*Math.PI/180,DH=246,ZH=191.5-DH,YH=63,YF=43,AD=Math.atan2(YH-YF,DH);
/* deck: local x right, y along the deck to the back (0 = hinge line, negative = to the front), z out of the deck */
const deck=k.group(G,0,YH*u,ZH*u);deck.rotation.x=-Math.PI/2+AD;const DL=DH/Math.cos(AD);
const outline=(o)=>{const s=new T.Shape,a=o*u;const L=(-127+o)*u,Rh=(107-o)*u,Rb=(127-o)*u,F=(-DL+o)*u,top=(o?-6:0)*u;
 s.moveTo(L,top);s.lineTo(L,F+62*u);s.bezierCurveTo(L,F+24*u,L+24*u,F+9*u,L+58*u,F+4*u);s.bezierCurveTo(L+95*u,F-1*u,Rb-95*u,F-1*u,Rb-58*u,F+4*u);s.bezierCurveTo(Rb-22*u,F+9*u,Rb,F+24*u,Rb,F+62*u);s.bezierCurveTo(Rb,F+95*u,Rb,F+110*u,Rb-7*u,F+132*u);s.bezierCurveTo(Rh+4*u,F+152*u,Rh,F+160*u,Rh,F+176*u);s.lineTo(Rh,top);s.closePath();return s};
{const d=k.ext(outline(0),30*u,PL,.13);put(deck,d,0,0,-30*u);part('i-body',d,{zoom:26});
 const pts=outline(13).getPoints(40);for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],l=a.distanceTo(b);if(l<.01)continue;const m=k.box(l,.02,.012,BLK);m.position.set((a.x+b.x)/2,(a.y+b.y)/2,.004);m.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);deck.add(m)}}
/* buttons: places from the drawing on page 99, first button 13.5 mm to the right of the T-bar slot */
const X0=-95,Y0=-20,P=.1875,bx=x=>X0+(x-122)*P,by=y=>Y0-(y-108)*P;
const B=[['b-pl','New PL','Add PL',122,108],['b-hl','Add Lib','Add HL',224,108],['b-cue','Match','Cue Up',325,108],['b-m','M2','M1',426,108],['b-shift','Shift',0,528,108],['b-a','E','A',122,208],['b-a','F','B',224,208],['b-a','G','C',325,208],['b-a','H','D',426,208],['b-fn','Fn',0,528,208],['b-play','Fast','>',680,108],['b-stop','Open','#',780,108],['b-prev','<-',0,882,108],['b-next','->',0,984,108],['b-live','Local','Live',680,208],['b-mark','Brws','Mark',780,208],['b-p1','PGM','P1',882,208],['b-p2','PVW','P2',984,208],['b-list','M/E','PL',528,362],['b-goto','Send','Goto',528,466],['b-in','Top','In',528,568],['b-out','Btm','Out',528,672],['b-take','Trim','Take',528,775]];
const cap=M('#8b9092',{roughness:.35}),fam={};
const arrow=(l,m)=>{const g=new T.Group,s=new T.Shape,p=[[-5,1.3],[0,1.3],[0,3.4],[5,0],[0,-3.4],[0,-1.3],[-5,-1.3]];p.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x*u,y*u));s.closePath();const o=k.ext(s,.012,m,0);if(l)o.rotation.z=Math.PI;g.add(o);return g};
for(const[id,a,b,x,y]of B){const g=new T.Group;put(g,k.rbox(17.6*u,17.6*u,.03,.04,BLK),0,0,0);put(g,k.rbox(16*u,16*u,.2,.05,cap,.04),0,0,.02);const z=.225;
 if(!b){if(a.length==2&&/[<>]/.test(a))put(g,arrow(a[0]=='<',INK),0,0,z);else put(g,tx(a,3.6,INK),0,0,z)}else{put(g,tx(a,3,INK),0,3.6*u,z);put(g,k.box(12*u,.35*u,.006,INK),0,0,z);if(b=='>'){const s=new T.Shape;s.moveTo(-1.6*u,-2*u);s.lineTo(2*u,0);s.lineTo(-1.6*u,2*u);s.closePath();put(g,k.ext(s,.012,'#0b6b2c',0),0,-3.8*u,z)}else if(b=='#')put(g,k.box(3*u,3*u,.012,INK),0,-3.8*u,z);else put(g,tx(b,3,INK),0,-3.8*u,z)}
 const f=fam[id]??=new T.Group;put(f,g,bx(x)*u,by(y)*u,0)}
for(const i in fam){deck.add(fam[i]);part(i,fam[i],{press:.06,zoom:i=='b-a'?8:5})}
/* T-bar */
{const x=bx(193),y1=by(465),y2=by(835),yc=(y1+y2)/2;put(deck,k.rbox(10.5*u,(y1-y2+6)*u,.02,.04,PL2),x*u,yc*u,0);const s=k.rbox(6.4*u,(y1-y2)*u,.03,.03,M('#010101'));put(deck,s,x*u,yc*u,.012);
 const g=k.group(deck,x*u,(y2+12)*u,0),arm=k.box(5.5*u,3*u,34*u,M('#6a7072',{metalness:.7,roughness:.35}));put(g,arm,0,-4*u,14*u);arm.rotation.x=.42;
 const h=new T.Group,L=55,prof=[[6.5,-L/2],[7.4,-L/2+1],[9.6,-6],[10,0],[9.6,6],[7.4,L/2-1],[6.5,L/2]].map(([r,z])=>new T.Vector2(r*u,z*u)),m=k.wheel?new T.Mesh(new T.LatheGeometry(prof,40),CH):0;m.castShadow=true;m.rotation.z=Math.PI/2;h.add(m);for(const q of[-1,1]){const c=new T.Mesh(new T.CircleGeometry(6.4*u,30),M('#54595b',{metalness:.6}));c.rotation.y=q*Math.PI/2;put(h,c,q*L/2*u,0,0)}for(const q of[-6,6]){const r=new T.Mesh(new T.TorusGeometry(9.62*u,.012,8,40),M('#2b2e30'));r.rotation.y=Math.PI/2;put(h,r,q*u,0,0)}
 put(g,h,0,-11*u,30*u);part('t-bar',g,{zoom:8,az:-25,el:35})}
/* jog knob: 60 mm */
{const g=k.group(deck,bx(862)*u,by(580)*u,0);put(g,k.cyl(33*u,.05,PL2,{seg:64}),0,0,0);const r=M('#020202',{roughness:.9});put(g,k.cyl(30*u,19*u,r,{top:28.6*u,seg:72}),0,0,.05);const e=new T.Mesh(new T.TorusGeometry(26.6*u,2*u,14,72),r);put(g,e,0,0,.05+19*u);put(g,k.cyl(26.6*u,2*u,r,{seg:72}),0,0,.05+18.9*u);const h=k.cyl(1.3*u,.02,'#000',{seg:16});const f=k.group(g,0,29.6*u,9*u);f.rotation.x=-Math.PI/2;f.add(h);part('jog',g,{turn:1,zoom:8})}
/* screen part */
const LEN=172,scr=k.group(G,-10*u,YH*u,ZH*u);scr.rotation.x=-Math.PI/2+AT;
{const w=234,s=k.shape([[-w/2,0],[w/2,0],[w/2,LEN-4],[w/2-24,LEN],[-w/2+24,LEN],[-w/2,LEN-4]].map(([x,y])=>[x*u,y*u])),b=k.ext(s,18*u,PL,.1);put(scr,b,0,0,-15*u);part('i-body',b,{zoom:26});
 const gl=k.rbox(192*u,(LEN-7)*u,.03,.03,new T.MeshBasicMaterial({color:'#050506'}));put(scr,gl,0,(LEN/2+1)*u,3*u);part('screen',gl,{zoom:13});
 const st=DYNO.new(),d=k.screen(171*u,128.5*u,1400,(c,W,H)=>DYNO.paint(c,W,H,st));put(scr,d,0,(8+64)*u,3*u+.034);part('screen',d,{zoom:13});
 put(scr,k.rbox(6*u,16*u,.02,.02,'#4c8a12'),-84*u,(LEN-15)*u,3*u+.03);put(scr,tx('GV',9),-68*u,(LEN-15)*u,3*u+.035);const t=tx('K2 DYNO',7.4);put(scr,t,57*u,(LEN-11)*u,3*u+.035);put(scr,tx('REPLAY CONTROLLER',4),62*u,(LEN-19)*u,3*u+.035);
 const sq=k.rbox(9*u,8.4*u,.01,.03,'#c9cdcd');put(scr,sq,84.5*u,(LEN-11)*u,3*u+.03);put(scr,tx('S',7,INK),84.5*u,(LEN-11)*u,3*u+.045)}
/* base: a wedge of sheet metal, 196 mm wide */
const ZR=-184,ZB=ZR+33,hs=z=>YH+(ZH-z)*Math.tan(AT)-17/Math.cos(AT);
{const p=[[172,8],[172,16],[150,24],[ZH+4,YH-32],[ZH-8,YH-16],[ZB,hs(ZB)],[ZR,79],[ZR,6]],s=new T.Shape;p.forEach(([z,y],i)=>s[i?'lineTo':'moveTo'](-z*u,y*u));s.closePath();const b=k.ext(s,196*u,PL2,.03);b.rotation.y=Math.PI/2;const g=k.group(G,-108*u,0,0);
 g.add(b);part('i-body',g,{zoom:26});
 /* holes in both sides, front half, as in the drawings */
 for(const q of[-1,1]){const n=[],pos=[],R=1.55*u;for(let i=0;i<46;i++)for(let j=0;j<11;j++){const z=150-i*3.7-(j%2)*1.85,y=11+j*3.2,top=z>ZH+4?16+(150-z)/(150-ZH-4)*(YH-32-24)+6:40;if(y>top)continue;pos.push([z,y])}const ge=new T.CircleGeometry(R,10),im=new T.InstancedMesh(ge,new T.MeshBasicMaterial({color:'#000'}),pos.length),m4=new T.Matrix4,ro=new T.Quaternion().setFromEuler(new T.Euler(0,q*Math.PI/2,0));pos.forEach(([z,y],i)=>{m4.compose(new T.Vector3((-10+q*98.45)*u,y*u,z*u),ro,new T.Vector3(1,1,1));im.setMatrixAt(i,m4)});im.frustumCulled=false;G.add(im)}
 /* feet: two at the front, two that wrap around the back */
 const F=M('#020202',{roughness:.95});for(const q of[-1,1]){const x=-10+q*72;const f=k.box(30*u,6*u,28*u,F);put(G,f,x*u,3*u,150*u);const r=k.box(30*u,6*u,30*u,F);put(G,r,x*u,3*u,(ZR+14)*u);const w=k.box(30*u,30*u,5*u,F);put(G,w,x*u,15*u,(ZR-2.5)*u);for(const o of[f,r,w])part('i-feet',o,{az:180,el:-8,zoom:18})}}
/* back, lower half */
const L=k.face(G,'right',-10*u,0,ZR*u),Q=(f,o,x,y,z=0)=>put(f,o,x*u,y*u,z);
{Q(L,k.box(186*u,.7*u,.01,BLK),0,77.5,.03);
 const cx=30,cy=42,g=new T.Group;put(g,k.cyl(30.5*u,.02,'#000',{seg:60}),0,0,.02);for(let i=0;i<7;i++){const a=i/7*6.283,b=k.box(9*u,17*u,.02,'#16181a');put(g,b,Math.cos(a)*19*u,Math.sin(a)*19*u,.045);b.rotation.z=a+.9}put(g,k.cyl(11*u,.03,'#1b1d1f',{seg:40}),0,0,.05);const W=M('#6f7577',{metalness:.75,roughness:.3});for(const r of[13,20,27]){const t=new T.Mesh(new T.TorusGeometry(r*u,.65*u,8,60),W);put(g,t,0,0,.13)}for(const a of[.785,2.356]){const b=k.box(80*u,1.2*u,1.2*u,W);b.rotation.z=a;put(g,b,0,0,.13)}for(const[x,y]of[[-1,-1],[1,1],[-1,1],[1,-1]])put(g,k.screw(3*u),x*28*u,y*28*u,.05);Q(L,g,cx,cy);part('r-fan',g,{zoom:8});
 const p=new T.Group;p.add(k.rbox(24*u,32*u,.06,.05,'#0c0d0e'));put(p,k.rbox(19*u,26*u,.02,.09,'#000'),0,0,.06);for(const[x,y]of[[0,6],[0,-6],[4,0]])put(p,k.box(1.8*u,5*u,.1,CH),x*u,y*u,.08);Q(L,p,-20.6,26.5);part('r-pwr',p,{zoom:6});
 const f=new T.Group;put(f,k.rbox(18*u,33*u,.3,.06,'#1a1c1e'),0,0,0);put(f,k.box(11*u,14*u,.18,CH),0,23*u,.12);const br=k.box(13*u,14*u,.12,MET);put(f,br,0,-23*u,.04);for(const y of[-19,-26])put(f,k.screw(2.6*u),0,y*u,.1);Q(L,f,-48,34);part('r-usbkey',f,{zoom:7});
 for(const x of[-76,-6,81])Q(L,k.screw(3*u),x,70,.02)}
/* back, upper half: connector plate, leaning */
{const top=[ZB,hs(ZB)],bot=[ZR,79],len=Math.hypot(top[0]-bot[0],top[1]-bot[1]),lean=Math.atan2(top[0]-bot[0],top[1]-bot[1]);const C=k.group(G,-10*u,0,0);const f=k.face(C,'right',0,(bot[1]+top[1])/2*u,(bot[0]+top[0])/2*u);f.rotation.order='YXZ';f.rotation.set(-lean,Math.PI,0);const pl=k.rbox(190*u,(len-1)*u,.05,.04,PL2);put(f,pl,0,0,-.01);part('i-body',pl);
 const N=(o,x,y,z=.045)=>put(f,o,(x-886)*.154*u,(765-y)*.154/.9*u,z);
 for(const x of[391,886,1381])N(k.screw(3*u),x,645);
 {const g=new T.Group;put(g,k.cyl(6*u,.05,CH,{seg:32}),0,0,0);put(g,k.cyl(4.6*u,.12,'#24272a',{seg:32}),0,0,.02);N(g,450,748);part('r-standby',g,{press:.04,zoom:5});const s=new T.Group,h=k.rbox(20*u,11*u,.05,.12,MET);s.add(h);put(s,k.screw(3*u),6*u,1*u,.05);N(s,395,692,.15);s.rotation.z=.12;part('r-flap',s,{zoom:5})}
 const dp=()=>{const s=k.shape([[-8,-2.9],[8,-2.9],[8,.6],[5.8,2.9],[-8,2.9]].map(([a,b])=>[a*u,b*u])),g=new T.Group;g.add(k.ext(s,.05,CH,.01));const i=k.shape([[-7,-2],[7,-2],[7,.3],[5.3,2],[-7,2]].map(([a,b])=>[a*u,b*u]));put(g,k.ext(i,.01,'#000',0),0,0,.05);put(g,k.box(11*u,1*u,.02,'#33383a'),0,0,.05);return g};
 {const g=new T.Group;[588,735].forEach(x=>{put(g,dp(),(x-886)*.154*u,(765-743)*.17*u,.045);put(g,k.cyl(1.6*u,.02,'#000',{seg:16}),(x-886)*.154*u,(765-795)*.17*u,.045)});f.add(g);part('r-dp',g,{zoom:6})}
 const usb=(c)=>{const g=new T.Group;g.add(k.box(14.6*u,6.6*u,.12,CH));put(g,k.box(13*u,5*u,.01,'#000'),0,0,.12);put(g,k.box(11.6*u,1.8*u,.03,c),0,.9*u,.12);return g};
 {const g=new T.Group;[742,798].forEach(y=>put(g,usb('#0b3f9c'),(909-886)*.154*u,(765-y)*.15*u,.045));f.add(g);part('r-usb3',g,{zoom:5})}
 {const g=new T.Group,e=new T.Group;[1087,1235].forEach((x,i)=>{[737,783].forEach(y=>put(g,usb('#24272a'),(x-886)*.154*u,(765-y)*.165*u,.045));const j=k.rj45();put(e,j,(x-886)*.154*u,(765-850)*.17*u,.045)});f.add(g);f.add(e);part('r-usb2',g,{zoom:6});part('r-eth',e,{zoom:6})}
 {const g=new T.Group;g.add(k.cyl(4.2*u,.08,CH,{seg:28}));put(g,k.cyl(2*u,.02,'#000',{seg:20}),0,0,.075);N(g,1358,760);part('r-audio',g,{zoom:5})}}
}
