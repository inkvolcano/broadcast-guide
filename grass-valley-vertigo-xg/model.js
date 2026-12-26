/* 3D model of the Vertigo XG (XG21-e, XG22-e), in millimetres, scaled to 1 unit = 30 mm. Size: page 1-4. Front: figure 1-1 (2.576 px = 1 mm). Back: figure 1-2 (2.667 px = 1 mm). Faceplate: photos on the cover and page 1-4. */
const VERTIGO=(k,id)=>{const T=k.T,put=k.put,S=new T.Group;S.scale.setScalar(1/30);k.scene.add(S);
const H=132,D=648,FW=475,RW=465,CW=450,
ST=k.mat('#6d7375',{metalness:.55,roughness:.45}),LT=k.mat('#8b9193',{metalness:.5,roughness:.45}),DK=k.mat('#141617',{roughness:.6}),BK=k.mat('#08090a',{roughness:.7}),NI=k.mat('#a3a9ab',{metalness:.75,roughness:.3}),SI=k.mat('#7b8285',{metalness:.6,roughness:.38}),EAR=k.mat('#17191a',{roughness:.55}),HO='#000000',WH='#d5d9d8',INK='#0a0b0b',PUR='#3a1259',BL='#10285e',BG='#a89c82';
const F=k.face(S,'left',0,0,D/2),R=k.face(S,'right',0,0,-D/2),x=p=>(p-628)/2.576,y=p=>(1085.5-p)/2.576,X=p=>(p-620)/2.667,Y=p=>(589-p)/2.667,P=(i,o,zoom=5,q={})=>k.part(i,o,{zoom,...q});
const tx=(f,s,a,b,h,c=INK,z=.4,o={})=>put(f,k.text(s,{h,color:c,...o}),a,b,z);
const rc=(f,A,B,a,b,c,d,h,m,z=0,r=.8)=>put(f,k.rbox(Math.abs(A(c)-A(a)),Math.abs(B(d)-B(b)),h,r,m,.15),(A(a)+A(c))/2,(B(b)+B(d))/2,z);
const fr=(...a)=>rc(F,x,y,...a),rr=(...a)=>rc(R,X,Y,...a);
/* chassis */
{const g=new T.Group,b=(w,h,d,a,q,c,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(a,q,c);g.add(o)};b(CW-14,H-4,D-4,0,0,0,DK);for(const s of [-1,1])b(1.4,H-10,D,s*(CW/2-7),-3,0,k.mat('#33393b',{metalness:.4,roughness:.55}));b(CW-10,1.4,D,0,H/2-1,0,k.mat('#33393b',{metalness:.4,roughness:.55}));b(CW-14,1.4,D,0,-H/2+1,0,ST);S.add(g);P('case',g,34)}
/* ears with slots */
const ear=(f,w,s,x0,m,ys)=>{const e=Math.abs(w/2-x0),c=new T.Shape;const X0=-e/2,Y0=-H/2;c.moveTo(X0,Y0);c.lineTo(e/2,Y0);c.lineTo(e/2,-Y0);c.lineTo(X0,-Y0);c.closePath();for(const q of ys){const h=new T.Path;h.absellipse(0,q,4.8,3.1,0,Math.PI*2);c.holes.push(h)}const o=k.ext(c,2.2,m,.15);put(f,o,s*(x0+e/2),0,-1);P('ears',o,14)};
for(const s of [-1,1])ear(F,FW,s,x(1186)-3,ST,[y(1157)]);
for(const s of [-1,1])ear(R,RW,s,X(1190),ST,[Y(661),Y(514)]);
for(const s of [-1,1]){const g=new T.Group;g.add(k.cyl(6.3,3,NI));put(g,k.cyl(4.2,5.5,NI),0,0,0);put(g,k.box(7,1,.6,HO),0,0,5.5);put(F,g,s*x(1214),y(1013),1.2);P('ears',g,14)}
/* front, behind the faceplate */
{fr(94,924,1168,1246,1.2,ST,0,1);const bay=fr(113,945,671,1224,1,DK,.8,1);P('hdd',bay,9);
 for(let i=0;i<8;i++){const a=116+i*69.6,g=new T.Group,w=66/2.576,h=270/2.576,o=k.rbox(w,h,4.5,1,k.mat('#2a2e30',{metalness:.3,roughness:.5}),.3);g.add(o);
  put(g,k.rbox(7.4,h-8,3.4,.8,k.mat('#4a5053',{metalness:.5,roughness:.45}),.2),-w/2+4.6,1,4);put(g,k.rbox(4.4,24,.7,.5,BK,.1),-w/2+4.9,2,7.3);const t=k.text('SUPER',{h:3.2,color:WH});t.rotation.z=-Math.PI/2;put(g,t,-w/2+4.9,h/2-18,7.7);put(g,k.rbox(5.4,9,1.6,.7,k.mat('#5b1513'),.2),-w/2+4.9,-h/2+15,7.3);
  for(let c=0;c<2;c++)for(let r=0;r<4;r++)put(g,k.rbox(5.4,19.4,.4,2.6,HO,0),-w/2+14+c*6.6,h/2-13.5-r*21.4,4.6);
  for(let c=0;c<2;c++)put(g,k.cyl(1.7,.7,k.mat(c?'#7a1d14':'#1c4a86',{roughness:.35})),-w/2+13.4+c*6.6,-h/2+5.2,4.6);
  put(F,g,x(a+33),y(1084),1.6);P('hdd',g,9)}
 const fl=new T.Group;fl.add(k.rbox(66/2.576,262/2.576,3.5,1,DK,.3));put(fl,k.rbox(18,h1(188),1.2,.6,BK,.2),1.6,0,3.5);put(fl,k.rbox(5,h1(236),.9,.4,k.mat('#26292a'),.1),5,0,4.7);put(fl,k.rbox(1.3,h1(228),.3,.3,HO,0),5,0,5.7);put(fl,k.rbox(3.2,7,1.1,.4,k.mat('#1d5a24'),.1),-8,27,3.5);put(fl,k.rbox(5,14,1.6,.5,k.mat('#33373a'),.2),-7.6,-28,3.5);put(F,fl,x(718),y(1086),1);P('floppy',fl,5);
 function h1(p){return p/2.576}
 fr(768,933,884,963,.8,DK,1);tx(F,'SUPERMICRO',x(826),y(949),5,WH,2.1);
 const vt=new T.Group;put(vt,k.rbox(328/2.576,34/2.576,1,.6,DK,.1),x(932),y(986),1);for(let i=0;i<17;i++)put(vt,k.rbox(5,9.2,.4,2.4,HO,0),x(791+i*17.9),y(987),2);F.add(vt);P('case',vt,34,{at:[x(932),y(986),2]});
 /* DVD */
 {const g=new T.Group,w=373/2.576,h=106/2.576;g.add(k.rbox(w,h,4,1,DK,.3));put(g,k.rbox(344/2.576,48/2.576,1,.8,k.mat('#1e2122'),.2),0,h/2-13.4,4);tx(g,'DVD',-1,h/2-11,5.2,WH,5.1);tx(g,'ROM',-1,h/2-16,2,WH,5.1);tx(g,'COMPACT disc',55,h/2-14.5,3,WH,5.1);put(g,k.cyl(1.5,.4,k.mat('#4c7a12')),(1049-955)/2.576,-h/2+11.6,4);put(g,k.rbox(10,4,1.6,.6,k.mat('#33373a'),.3),(1097-955)/2.576,-h/2+11.6,4);put(F,g,x(955),y(1058),1);P('dvd',g,7)}
 {fr(768,1116,1142,1222,3.4,DK,1,1);fr(784,1146,1050,1203,.8,k.mat('#1e2122'),4.4);fr(875,1122,950,1137,.6,k.mat('#33373a'),4.4,.4);const u=k.text('USB',{h:3.4,color:WH});put(F,u,x(1088),y(1152),4.8);
  for(const v of [1174,1189]){const g=usb();put(F,g,x(1088),y(v),4.4);P('usbf',g,3)}}
 /* control panel */
 {fr(894,933,1096,967,1,k.mat('#212526'),1,1);const q=p=>x(894)+(p-82)*(202/1410)/2.576,L=[[169,'alert'],[267,'heat'],[363,'lan2'],[461,'lan1'],[558,'act'],[655,'pled']];
  const ic={alert:g=>{const t=new T.Shape;t.moveTo(-1.7,-1.3);t.lineTo(1.7,-1.3);t.lineTo(0,1.6);t.closePath();put(g,k.ext(t,.08,WH,0),0,0,0);put(g,k.box(.35,1.2,.1,HO),0,-.1,.1)},heat:g=>{put(g,k.cyl(.65,.1,WH),0,-.9,0);put(g,k.box(.5,2.6,.1,WH),0,.4,.05);for(const s of [-1,1])put(g,k.box(.8,.25,.1,WH),s*1.4,-.9,.05)},lan:g=>{put(g,k.box(1.1,.8,.1,WH),0,1,.05);for(const s of [-1,1])put(g,k.box(1.1,.8,.1,WH),s*.9,-.9,.05);put(g,k.box(2,.2,.1,WH),0,0,.05);put(g,k.box(.2,1,.1,WH),0,.4,.05)},act:g=>{put(g,k.rbox(1.6,2.4,.1,.2,WH,0),0,0,0);put(g,k.box(1.1,.3,.1,HO),0,.6,.12)},pled:g=>{put(g,k.cyl(.8,.1,WH),0,.2,0);put(g,k.box(.6,.8,.1,WH),0,-.9,.05);for(let i=0;i<5;i++){const a=i*Math.PI/4,b=k.box(.7,.18,.1,WH);b.rotation.z=a;put(g,b,Math.cos(a)*1.6,.2+Math.sin(a)*1.6,.05)}}};
  for(const [p,i] of L){const g=new T.Group;put(g,k.cyl(1.5,.5,k.mat(i=='alert'||i=='heat'?'#8c1a12':i=='pled'?'#2f7a14':i=='act'?'#a8620c':'#1f7a22',{roughness:.3})),0,0,0);const h=new T.Group;ic[i.startsWith('lan')?'lan':i](h);put(g,h,0,4.7,.1);if(i.startsWith('lan'))put(g,k.text(i[3],{h:1.8,color:WH}),2.4,5.4,.4);put(F,g,q(p),y(956),2.1);P(i,g,2)}
  const bt=(i,p,r,m)=>{const g=new T.Group;g.add(k.ring(r+.8,r,.8,NI));g.add(k.cyl(r-.15,1.6,m,{}));put(F,g,q(p),y(949),2.1);P(i,g,2,{press:.02})};bt('mute',886,3.3,k.mat('#33373a'));bt('reset',1079,1.5,k.mat('#33373a'));bt('power',1291,5,k.mat('#4d5356'));tx(F,'MUTE',q(886),y(963.4),1.6,WH,2.5);tx(F,'RESET',q(1079),y(963.4),1.6,WH,2.5)}
}
function usb(){const g=new T.Group;g.add(k.frame(14,6.2,1,.7,.6,NI));g.add(k.rbox(12.8,5,.3,.3,HO,0));put(g,k.box(10.5,1.7,.8,BL),0,.9,.5);return g}
/* faceplate */
{const g=new T.Group,w=x(1186)*2-6,h=H-2,z=20,scr=(a,b,c,d,cut)=>{const W=c-a,Q=d-b,o=k.screen(W,Q,2048,(e,wd,hg)=>{e.fillStyle='#8d9496';e.fillRect(0,0,wd,hg);e.fillStyle='#050606';const s=wd/W*3.1,rw=s*.866;for(let j=0;j*rw<hg+rw;j++)for(let i=0;i*s<wd+s;i++){e.beginPath();e.arc(i*s+(j%2?s/2:0),j*rw,s*.33,0,7);e.fill()}
   if(cut){e.fillStyle='#030404';e.beginPath();e.moveTo(wd*.645,0);e.lineTo(wd*.99,0);e.lineTo(wd*.99,hg*.34);e.lineTo(wd*.7,hg*.34);e.closePath();e.fill()}});return put(g,o,(a+c)/2,(b+d)/2,z+.3)};
 put(g,k.rbox(w,h,z,2.5,SI,.4),0,0,0);const L=-w/2+3,Rr=w/2-3;scr(L,h/2-42,Rr,h/2-3,1);scr(L,-h/2+3,Rr,-h/2+40);put(g,k.rbox(w-1,h-85,2,1,SI,.5),0,-1,z);
 put(g,k.text('VERTIGO XG',{h:21,color:'#f2f4f4',w:800}),-w*.18,-1.4,z+2.8);{const e=k.cyl(1,1,PUR);e.scale.set(31,6.6,1);put(g,e,w*.375,-1,z+1.9);put(g,k.text('Miranda',{h:8.5,color:'#f2f4f4'}),w*.375,-1,z+3.3)}
 for(const s of [-1,1]){const p=[[0,24,-4],[0,25,18],[0,16,26],[0,-16,26],[0,-25,18],[0,-24,-4]].map(q=>new T.Vector3(...q)),o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'catmullrom',.2),60,3.6,12),NI);put(g,o,s*(w/2+5),-h/2+34,4)}
 put(F,g,0,0,9.5);P('face',g,26);k.extra('face',g)}
/* back */
rr(48,418,1194,758,1,ST,0,1);
{const pw=(i)=>{const t=434+i*108,g=new T.Group,w=207/2.667,h=102/2.667,cx=X(198),cy=Y(t+51),lx=p=>X(p)-cx,ly=p=>Y(p+t-434)-cy;g.add(k.rbox(w,h,2.5,1,LT,.2));
 const s=new T.Group;s.add(k.rbox(20,27,2,1.5,BK,.2));put(s,k.frame(16.5,21.5,2.6,1.5,2,k.mat('#17191a')),0,0,1);for(const [a,b] of [[2.4,5.5],[-2.4,0],[2.4,-5.5]])put(s,k.box(5.5,1.6,3,NI),a,b,3.2);put(g,s,lx(131),ly(497),2.4);
 put(g,k.rbox(17/2.667,93/2.667,9,1.5,DK,.3),lx(183),ly(485),2.4);
 const f=new T.Group;f.add(k.cyl(14.6,.4,HO));for(const r of [14,10.5,7.2])f.add(k.ring(r+.55,r-.55,1,NI));for(let a=0;a<8;a++){const b=k.box(13,.9,.8,NI);b.rotation.z=a*Math.PI/4;b.position.set(Math.cos(a*Math.PI/4)*8.5,Math.sin(a*Math.PI/4)*8.5,.6);f.add(b)}put(f,k.cyl(4.2,1,DK),0,0,.2);put(f,k.text('NMB',{h:3.4,color:WH}),0,0,1.5);put(g,f,lx(235),ly(486),2.6);
 for(const [a,b] of [[276,441],[276,525],[152,443]])put(g,k.cyl(1.7,.7,NI),lx(a),ly(b),2.6);put(g,k.rbox(9,7,3.5,.8,k.mat('#5b1513'),.2),lx(116),ly(443),2.4);
 put(R,g,cx,cy,1);P('psu',g,7)};for(let i=0;i<3;i++)pw(i)}
for(const c of [443,684]){const g=new T.Group;g.add(k.rbox(196/2.667,158/2.667,.6,2,DK,.1));const r0=33;g.add(k.cyl(r0+4,.8,BK));for(let a=0;a<9;a++){const b=k.plate([[7,-1],[r0-1,-7],[r0-1,3],[7,4.5]],.4,k.mat('#24282a'),0);b.rotation.z=a*Math.PI*2/9;b.position.z=.8;g.add(b)}for(const r of [36.5,30,23.5,17,10.5])put(g,k.ring(r+.6,r-.6,1.2,NI),0,0,2);for(let a=0;a<12;a++){const t=a*Math.PI/6,b=k.box(27,1,1,NI);b.rotation.z=t+.12;b.position.set(Math.cos(t)*23.4,Math.sin(t)*23.4,2.6);g.add(b)}put(g,k.cyl(8,1.2,DK),0,0,1.4);put(R,g,X(c),Y(530),.9);P('fan',g,8)}
for(const [a,b] of [[563,582],[803,582]]){rr(a-7,b-11,a+7,b+11,2,DK,1,.5)}
for(const [a,b] of [[69,458],[69,575],[320,473],[320,596],[320,718],[1169,475],[1169,578],[64,619],[64,737],[1174,619],[1174,738],[563,467],[563,501],[803,467],[803,501]]){const s=k.cyl(2.7,1.1,NI);put(R,s,X(a),Y(b),.9);put(R,k.cyl(1.2,.2,HO,{seg:6}),X(a),Y(b),2.05)}
/* motherboard connectors */
rr(356,612,780,734,1.2,LT,.9,1);rr(370,628,768,722,.4,k.mat('#aab0b1',{metalness:.4,roughness:.5}),2.1,.8);
{const z=2.6,at=(i,o,a,b,q=3)=>{put(R,o,X(a),Y(b),z);P(i,o,q)};
const ps=c=>{const g=new T.Group;g.add(k.cyl(5,2.2,NI));put(g,k.cyl(4.2,.5,k.mat(c)),0,0,2.1);for(const [a,b] of [[-2.4,.9],[2.4,.9],[-2,-1.6],[2,-1.6],[-.9,2.6],[.9,2.6]])put(g,k.cyl(.5,.3,HO),a,b,2.6);put(g,k.box(1.3,2.2,.4,HO),0,-.3,2.7);return g};
at('mouse',ps('#1d6b38'),392,669);at('kbd',ps('#4b2670'),392,704);for(const v of [650,671,691,710])at('usbr',usb(),437,v);
{const o=k.dsub(44/30,7/30,2);o.scale.setScalar(30);for(const c of o.children.slice(1))c.visible=c.visible;put(R,o,X(544),Y(659),z)}
const d9=()=>{const o=k.dsub(20/30,8.5/30,9);o.scale.setScalar(30);return o};for(const a of [504,585])at('rs232',d9(),a,703);
for(const v of [667,701]){const g=new T.Group;g.add(k.frame(14.6,12,1.4,.9,.5,NI));g.add(k.rbox(12.8,10.2,.4,.3,HO,0));for(let i=0;i<8;i++)put(g,k.box(.6,3,.4,'#a5802e'),-3.1+i*.89,-2.6,.6);for(const s of [-1,1])put(g,k.box(2.4,1.6,.5,s<0?'#2f7a14':'#a8620c'),s*5,3.9,.6);at('lan',g,651,v)}
for(const a of [713,740])for(const v of [643,674,706]){const g=new T.Group;g.add(k.ring(3.1,1.7,1.2,k.mat('#6d7375')));g.add(k.cyl(1.7,.2,HO));at('aio',g,a,v)}}
/* cards */
{rr(826,452,1150,744,.5,DK,.9,1);const cx=[856,909,961,1013,1065,1117];for(const c of cx)rr(c-15,456,c+15,719,1,k.mat('#a3a9ab',{metalness:.6,roughness:.4}),1.2,.6);for(let i=0;i<6;i++)rr(831+i*52-5,456,831+i*52+5,730,2.2,LT,1,1.8);
const z=2.4,V=(i,o,a,b,q=4)=>{const g=new T.Group;o.rotation.z=-Math.PI/2;g.add(o);put(R,g,X(a),Y(b),z);P(i,g,q);return g},ds=(w,h,n)=>{const o=k.dsub(w/30,h/30,n);o.scale.setScalar(30);return o},jk=(a,vs)=>{for(const v of vs){put(R,k.cyl(1.9,2.2,NI,{seg:6}),X(a),Y(v),z);put(R,k.cyl(1,.2,HO),X(a),Y(v),z+2.2)}};
for(const v of [523,652]){const g=new T.Group;g.add(k.rbox(37,9.4,2.6,1.4,NI,.2));put(g,k.rbox(35,7.6,.6,1,k.mat('#d2cfc4'),.1),0,0,2.4);for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,k.box(1.2,1.2,.3,HO),-15.6+c*2.7,2-r*2,3.2);for(const [a,b] of [[9.5,1.3],[12.5,1.3],[9.5,-1.3],[12.5,-1.3]])put(g,k.box(1,1,.3,HO),a,b,3.2);V('dvi',g,856,v)}jk(856,[470,576,599,705]);
for(const v of [547,624])V('rs422',ds(19.5,8.5,9),909,v);jk(909,[514,579,592,656]);
{const o=k.bnc();o.scale.setScalar(10);put(R,o,X(961),Y(572),z);P('ltc',o,3);tx(R,'LTC\nIN',X(961),Y(553),2,INK,2.7)}
{const g=new T.Group;g.add(k.rbox(57,9.6,2.6,2.6,NI,.2));put(g,k.rbox(54,6.8,.6,2,BK,.1),0,0,2.4);for(let i=0;i<8;i++){put(g,k.ring(2.3,1.6,1.2,AUU()),-20+i*5.65,0,3);put(g,k.cyl(.6,1,AUU()),-20+i*5.65,0,3)}V('sdi',g,1013,583);jk(1013,[494,673])}
function AUU(){return k.mat('#8c6d24',{metalness:.7,roughness:.35})}
const one=id=='xg21';for(const v of one?[529]:[529,657])V('aes',ds(33,9.6,26),1065,v);jk(1065,one?[481,576]:[481,576,605,705]);
V('gpi',ds(51,9.6,37),1117,585);jk(1117,[508,667])}
};
