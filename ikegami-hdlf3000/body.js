/* Ikegami HDL-F3000: camera head and control unit CCU-F3000, in mm from the drawings on PDF pages 17, 18 and 57. 1 unit = 20 mm.
   Head: x 0 = front, 80 = rear; y 0 = underside, 123 = top; z + = operator side; lens axis y 55, z 0. The CCU stands beside it, at GAP mm on the operator side.
   Colours and pins of the round connectors follow the photos on the maker's product page. */
window.F3_BODY=k=>{
const q=1/20,GAP=165,pt=(id,o,x)=>k.part(id,o,x),B=k.mat('#1b1d1f',{metalness:.25,roughness:.62}),B1=k.mat('#141618',{metalness:.25,roughness:.65}),SC='#777c7e',K=k.mat('#040505',{roughness:.85}),AL=k.mat('#85898a',{metalness:.55,roughness:.42}),PN=k.mat('#0a0b0c',{roughness:.6}),INK='#e8ebea',DK=k.mat('#14171a',{metalness:.35,roughness:.5});
const oy=52;
/* many small holes on one face */
const holes=(f,l,r)=>{const g=new k.T.CircleGeometry(r*q,18),I=new k.T.InstancedMesh(g,K,l.length),M=new k.T.Matrix4();l.forEach((p,i)=>{const m=f.userData.mp?f.userData.mp(p):p;I.setMatrixAt(i,M.makeTranslation(m[0]*q,m[1]*q,.1*q))});f.add(I)};
/* D-sub: rows of contacts, w x h of the shell, d = height of the shell, nuts at +-n */
const dsub=(H,w,h,d,rows,n,plate,o={})=>{const {T,at,rb,ex,cy,ring,S}=H,g=new T.Group,sp=(w,h)=>[[-w/2,h/2],[-w/2+h*.17,-h/2],[w/2-h*.17,-h/2],[w/2,h/2]];g.add(rb(plate[0],plate[1],1.2,1.4,AL));at(g,ex(sp(w,h).reverse(),d,S,1.8,.3),[0,0],1);at(g,ex(sp(w-1.6,h-1.6).reverse(),.2,o.face||'#0b0c0d',1.4,0),[0,0],d+1);
 rows.forEach((c,r)=>{for(let i=0;i<c;i++)at(g,cy(o.male?.42:.5,o.male?.5:.15,o.male?'#d9b45a':'#000000'),[(i-(c-1)/2)*o.p,(1-r)*o.p*.92],d+1.15)});
 for(const s of [-1,1]){at(g,cy(2.8,3.4,S,{seg:6}),[s*n,0],1);at(g,ring(1.7,.9,1,S),[s*n,0],4);at(g,cy(.9,.2,K),[s*n,0],4.4)}return g};
// ================= camera head
{const s=k.group(k.scene,0,0,0),H=BodyKit(k,q,40,oy,s),{T,add,ex,L,R,F,Rr,Tp,at,poly,cy,bx,rb,ring,screw,mp,bayonet,S}=H,ox=40;
 const pr=(pts,x0,x1,m,r,b)=>{const o=ex(pts,x1-x0,m,r,b);o.rotation.y=Math.PI/2;return k.put(s,o,(x0-ox)*q,-oy*q,0)},scr=()=>screw(2.9,SC,0);
 const under=k.face(s,'top',0,-oy*q,0);under.rotation.x=Math.PI/2;const u=(o,x,z,h=0)=>k.put(under,o,(x-ox)*q,z*q,h*q);
 pr([[-50,0],[50,0],[50,123],[-50,123]],0,2.4,B,1.5,.4);pr([[-49.9,0],[49.9,0],[49.9,123],[-49.9,123]],2.4,78.5,B,1.2,0);pr([[-48.3,1.5],[48.3,1.5],[48.3,121.5],[-48.3,121.5]],78.4,80,B1,1.2,.3);
 for(const z of [-30.5,30.5])at(Tp(123),scr(),[7.5,z],0);at(L(50),scr(),[7.5,12],0);
 {const l=[];for(let i=0;i<9;i++)for(const y of [14,7.8])l.push([16.6+i*5.97,y]);for(let i=0;i<8;i++)l.push([19.6+i*5.97,10.9]);holes(L(49.95),l,1.5);holes(R(49.95),l,1.5)}
 for(const [z,y] of [[26.6,114],[-23.4,114],[32.2,29.4],[-28.8,29.4]])at(Rr(80),scr(),[z,y],0);
 {const g=new T.Group;g.add(cy(11.5,.1,K));const W=k.mat('#7e8385',{metalness:.6,roughness:.4});for(let i=-7;i<=7;i++){const d=i*1.55,l=2*Math.sqrt(11.4**2-d*d);at(g,bx(l,.42,.2,W),[0,d],.2);at(g,bx(.42,l,.2,W),[d,0],.3)}g.add(ring(11.9,11.4,.6,B1));pt('hfan',at(Rr(80),g,[-16.5,94.6],.02),{zoom:6})}
 // connector box
 pr([[50,56.3],[70,56.3],[70,106.3],[50,106.3]],12,68.9,B,1.5,.6);
 pr([[49.9,56.3],[51.5,56.3],[51.5,106.3],[49.9,106.3]],60,78.5,B,0,.2);
 for(const [x,y] of [[73.6,102.6],[73.6,60.3]])at(R(51.4),scr(),[x,y],0);for(const [x,y] of [[7.5,102.6],[7.5,60.3],[18,111.5],[63,111.5],[18,51.5],[63,51.5],[7.5,12]])at(R(50),scr(),[x,y],0);
 {const g=dsub(H,24.8,7.8,6.2,[10,9,10],16.7,[39,12.5],{male:1,p:2.05});g.rotation.z=-Math.PI/2;const w=new T.Group;w.add(g);w.rotation.z=Math.PI;/* long side of the shell towards the housing */const v=new T.Group;v.rotation.z=Math.PI/2;v.add(w);const r=new T.Group;r.add(v);pt('hcam',at(Tp(106.3),r,[40.4,-62.2]),{zoom:5,az:-.35})}
 {const n=[[-.24,.62],[.24,.62],[-.6,.25],[.6,.25],[-.2,.18],[.2,.18],[-.62,-.2],[.62,-.2],[-.2,-.22],[.2,-.22],[-.36,-.62],[.36,-.62]],o=new T.Group;o.add(cy(7,.9,S));const m=mp(5.95,n,.075,6.3);at(o,m,[0,0],0);const b=k.face(s,'top',0,(56.3-oy)*q,0);b.rotation.x=Math.PI/2;pt('hlens',k.put(b,o,(52.8-ox)*q,-58.6*q,0),{zoom:5})}
 // front
 {const f=F(0);const p=rb(74,74,1.5,14.5,B1);at(f,p,[0,55]);for(const x of [-27,27])for(const y of [-27,27])at(f,scr(),[x,55+y],1.5);
  const m=new T.Group;m.add(bayonet(DK,33));pt('mount',at(F(-1.5),m,[0,55],2),{zoom:8});at(F(-1.5),ring(32.4,20.6,2.1,DK),[0,55]);
  const g=new T.Group;g.add(cy(1.9,8,S));const h=new T.Group;h.add(cy(3.2,9,DK));for(let i=0;i<18;i++){const a=i/9*Math.PI;at(h,bx(.5,.5,8.6,DK),[Math.cos(a)*3.2,Math.sin(a)*3.2],4.5)}at(g,h,[0,0],5);g.rotation.set(0,Math.PI/2,0);const w=new T.Group;w.rotation.z=.519;w.add(g);pt('lock',at(F(-11.5),w,[Math.cos(.519)*32,55+Math.sin(.519)*32]),{zoom:5});
  const d=new T.Group;for(const z of [-42,42])for(const y of [-48,61]){at(d,cy(5,1.5,B),[z,y]);at(d,ring(2,1.45,.3,S),[z,y],1.5);at(d,cy(1.45,.1,K),[z,y],1.55)}pt('mh',at(f,d,[0,55]),{zoom:16});
  const P=k.mat('#a9adae',{metalness:.8,roughness:.3}),r=new T.Group;r.add(cy(3,4.6,P));at(r,cy(2.6,5.2,P),[0,0],4.6);at(r,cy(3.2,1.4,P),[0,0],9.6);at(r,bx(5.6,.9,.1,K),[0,0],11);at(f,r,[31.8,105]);at(f,ring(3.6,3,.5,B1),[31.8,105])}
 // underside
 pr([[-7.8,-.05],[7.6,-.05],[7.6,.6],[-7.8,.6]],2,12.2,B1,0,0);u(pt('trip',(()=>{const o=new T.Group;o.add(ring(3.2,2.55,.5,S));o.add(cy(2.55,.1,K));return o})(),{zoom:6}),6,0,.05);
 {const l=[],e=[-44,-38,-30.8,-24.7,-18.9,-12.8],o=[-40.8,-33.8,-27.8,-21.9,-15.8];const row=(i,a)=>a.forEach(z=>l.push([16.7+i*2.98,z],[16.7+i*2.98,-z]));row(0,e);row(1,o);row(2,e);row(3,[-40.8,-33.8]);row(4,[-44,-38]);for(let i=5;i<17;i++)row(i,[i%2?-41:-44]);const G=new T.CircleGeometry(1.45*q,18),I=new T.InstancedMesh(G,K,l.length),M=new T.Matrix4();l.forEach(([x,z],i)=>I.setMatrixAt(i,M.makeTranslation((x-ox)*q,z*q,.1*q)));under.add(I)}
}
// ================= control unit
{const s=k.group(k.scene,0,-oy*q,GAP*q),W=k.group(s,0,0,0),H=BodyKit(k,q,90,0,W),{T,ex,L,R,F,Rr,Tp,at,poly,tx,cy,bx,rb,ring,screw,mp,kn,S}=H,ox=90;
 const pr=(pts,x0,x1,m,r,b)=>{const o=ex(pts,x1-x0,m,r,b);o.rotation.y=Math.PI/2;return k.put(W,o,(x0-ox)*q,0,0)},scr=()=>screw(3,SC,0);
 pr([[-58.4,0],[58.4,0],[58.4,103.4],[-58.4,103.4]],1.6,178.4,B1,0,0);
 pr([[-60,1.2,0],[-58.4,1.2,0],[-58.4,103.4,0],[58.4,103.4,0],[58.4,1.2,0],[60,1.2,0],[60,105],[-60,105]],0,180,B,1.5,0);
 pr([[-58.4,0],[58.4,0],[58.4,2],[-58.4,2]],0,180,AL,0,.2);
 pr([[-58.3,2],[58.3,2],[58.3,103.3],[-58.3,103.3]],.8,2,B,.3,.1);pr([[-58.3,2],[58.3,2],[58.3,103.3],[-58.3,103.3]],178.2,179.4,AL,.3,.1);
 for(const x of [7.1,172.9])for(const z of [-36.9,36.9])at(Tp(105),scr(),[x,z],0);for(const x of [29.8,149.9]){at(L(60),scr(),[x,6],0);at(R(60),scr(),[x,6],0)}
 {const l=[],f=F(.8);for(const s of [-1,1]){for(let i=0;i<13;i++)for(const z of [45,51.1])l.push([s*z,88-i*6]);for(let i=0;i<12;i++)l.push([s*48,85-i*6])}holes(f,l,1.55);tx(f,'CCU-F3000',[43.6,96.2],3.4,.1)}
 // mounting holes in the bottom
 {const un=k.face(W,'top',0,0,0);un.rotation.x=Math.PI/2;const g=new T.Group;for(const x of [20,160])for(const z of [-47.5,47.5]){k.put(g,ring(2.1,1.4,.3,S),(x-ox)*q,z*q,0);k.put(g,cy(1.4,.1,K),(x-ox)*q,z*q,.02*q)}pt('cmh',k.put(un,g,0,0,.02*q),{zoom:17});for(const x of [7.1,172.9])for(const z of [-42,42])k.put(un,screw(2.9,SC,0),(x-ox)*q,z*q,-.6*q)}
 // ---- rear: picture coordinates of PDF page 18
 const r=Rr(179.4),P=(px,py)=>[(1095-px)/10.383,(1420-py)/10.383],A=(o,px,py,z=.5)=>at(r,o,P(px,py),z),t=(s,px,py,h=2.1,z=.55,o)=>tx(r,s,P(px,py),h,z,o),pan=l=>poly(r,l.map(([x,y,c])=>[...P(x,y),c??1.3]),.5,PN,1.3,.12),line=(x0,y,x1)=>A(bx(Math.abs(x1-x0)/10.38,.3,.06,INK),(x0+x1)/2,y,.55),tag=(s,x,y,w,h)=>{A(rb(w/10.38,h/10.38,.4,.6,PN),x,y,0);t(s,x,y,h/10.38*.8,.45)};
 pan([[1245,375],[1629,375],[1629,1034],[1369,1034],[1369,847],[1245,847]]);pan([[769,872],[1345,872],[1345,1230],[986,1230],[986,1303],[769,1303]]);
 tag('CTRL',613,408,136,37);tag('CAMERA',613,871,183,38);tag('DC IN',1535,1342,188,38);
 for(const [id,y,h,n,rows,w] of [['ctrl',600,320,12.5,[5,5,5],15.5],['ccam',1108,405,16.7,[10,9,10],24.8]]){const g=dsub(H,w,7.8,6.2,rows,n,[h/10.38,12.6],{p:rows[0]==5?2.3:2.05,male:0,face:'#101213'}),v=new T.Group;g.rotation.z=Math.PI/2;v.add(g);pt(id,A(v,613,y,0),{zoom:5.5})}
 {const g=new T.Group;g.add(cy(18.9,.1,K));at(g,ring(14.5,8.7,.1,'#b9bdbb'),[0,0],.1);at(g,cy(8.4,.2,'#9da19f'),[0,0],.1);for(const s of [-1,1])for(let i=-4;i<=4;i++){const d=i*4.12,l=Math.sqrt(18.8**2-d*d)*2,w=new T.Group;w.rotation.z=s*.4636;at(w,bx(l,.95,.35,AL),[0,d],.45);g.add(w)}g.add(ring(19.3,18.8,.5,AL));pt('fan',A(g,987,606,.06),{zoom:7});for(const x of [821,1153])for(const y of [440,772])A(screw(3.1,'#a5a9aa',0),x,y,0)}
 const bnc=()=>{const o=k.bnc();o.scale.setScalar(q*24);return o};
 pt('sdi1',A(bnc(),1339,531),{zoom:5});pt('sdi2',A(bnc(),1536,531),{zoom:5});t('SDI OUT',1437,408,2.3);line(1339,407,1374);line(1501,407,1536);t('1',1340,440);t('2',1536,440);
 {const w=k.mat('#e9ebe8',{roughness:.6}),o=new T.Group;o.add(ring(7.9,6.2,9.4,S));o.add(cy(6.2,6.6,w));const X=[[0,-3.9],[-3.05,-2.43],[-3.8,.87],[-1.7,3.5],[1.7,3.5],[3.8,.87],[3.05,-2.43],[0,0]];for(const c of X)at(o,cy(.55,.2,'#2a2620'),c,6.6);at(o,bx(1.4,1,.8,'#d9b45a'),[0,5.9],6.4);pt('rem',A(o,1339,738),{zoom:5})}t('REM',1339,635,2.2);
 pt('gl',A(bnc(),1536,945),{zoom:5});t('G.L IN',1535,853);
 const led=c=>{const o=new T.Group;o.add(ring(1.7,1.3,.5,'#3a3e40'));const s=k.mesh(new T.SphereGeometry(1.35*q,20,12,0,Math.PI*2,0,Math.PI/2),k.mat(c,{roughness:.25}));s.rotation.x=Math.PI/2;at(o,s,[0,0],.2);return o};
 pt('gll',A(led('#2f9b52'),1416,945),{zoom:4});t('G.L',1415,905);line(1435,945,1467);pt('warn',A(led('#b52a32'),877,945),{zoom:4});t('WARNING',877,904,2);pt('bal',A(led('#8a7a70'),1302,977),{zoom:4});line(1262,977,1284);
 const tog=(id,px,a0)=>{const o=new T.Group;o.add(rb(4,8.1,.2,1.95,'#1d2022'));at(o,cy(1.1,.6,'#26292b'),[0,0],.1);const n=new T.Group,s=k.mesh(new T.CylinderGeometry(1.25*q,.7*q,4.6*q,18),S);s.rotation.x=Math.PI/2;s.position.z=2.6*q;n.add(s);n.rotation.x=-a0*.5;at(o,n,[0,0],.2);pt(id,A(o,px,977),{zoom:4})};
 tog('cam',1006,1);tog('gain',1124,1);tog('awb',1240,0);t('CAM',1006,915);t('BAR',1006,1040);t('GAIN',1124,915);t('AWB',1240,915);t('ABB',1240,1040);for(const [c,y] of [['H',946],['M',977],['L',1008]]){t(c,1175,y,2);A(cy(.28,.06,INK),1155,y,.55)}
 {const o=new T.Group;o.add(kn(6.7,8.8,{n:12,mark:0,m:DK}));at(o,cy(4.9,.4,'#4a4e50'),[0,0],8.7);pt('menu',A(o,1123,1142),{turn:1,press:1,zoom:5})}t('MENU',1246,1195);
 pt('pled',A(rb(5.2,2.2,.5,.3,'#1d6b3c'),877,1142),{zoom:4});t('POWER',877,1107);
 {const o=new T.Group;for(const s of [-1,1])at(o,rb(2.4,12.9,7.6,1.1,DK),[s*8.65,0]);at(o,rb(17,11,1.6,.4,DK),[0,0]);at(o,ring(1.9,1.4,.5,S),[0,0],1.5);at(o,rb(3.1,6.4,.3,1.5,'#1d2022'),[0,0],1.5);const n=new T.Group,s=k.mesh(new T.CylinderGeometry(1.35*q,.8*q,5*q,18),S);s.rotation.x=Math.PI/2;s.position.z=2.6*q;n.add(s);n.rotation.x=-.5;at(o,n,[0,0],1.6);pt('power',A(o,877,1231),{zoom:5})}
 {const o=new T.Group,PL=k.mat('#9b9e9b',{metalness:.45,roughness:.45});o.add(rb(23,23.9,1.8,1.4,PL));at(o,k.xlr(4,{r:9*q,male:1,a:.15,m:PL}),[0,0],1.6);at(o,screw(2.2,'#8c9294',0),[8,9],1.7);at(o,screw(2.2,'#8c9294',0),[-8,-9],1.7);pt('dcin',A(o,1535,1184),{zoom:6})}
}
};
