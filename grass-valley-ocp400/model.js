/* 3D model of the OCP 400. Scale: 1 unit = 30 mm. 82 x 354 mm, 141.8 mm from the back to the top of the joystick.
   mm(X,Y): X from the centre line, Y from the top edge, z above the mounting face. All measured from the dimension drawing (guide p. 54), front and side view.
   Colours and wording from the drawing on p. 9. Tension hole: p. 11. */
function OCP400Model(k){
const T=k.T,S=k.scene,u=v=>v/30,put=k.put,TOP=k.mat('#232527',{roughness:.6}),LOW=k.mat('#141516',{roughness:.6}),BLK=k.mat('#050506',{roughness:.5}),BODY=k.mat('#1b1d1e',{roughness:.7}),CAP=k.mat('#eceeec',{roughness:.45}),CH=k.mat('#8d9294',{metalness:.6,roughness:.35}),INK='#111315',W='#eef0f0';
const top=k.face(null,'top'),at=(o,X,Y,z)=>put(top,o,u(X),u(177-Y),u(z));
const prism=(P,w,m,b=.025)=>{const o=k.plate(P.map(([Y,z])=>[u(Y-177),u(z)]),u(w),m,b);o.position.set(0,0,0);o.updateMatrix();o.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(0,1,0),new T.Vector3(-1,0,0)));o.position.x+=u(w/2);S.add(o);return o};
/* smooth curve through measured points */
const fine=(P,n=5)=>new T.CatmullRomCurve3(P.map(([a,b])=>new T.Vector3(a,b,0)),false,'centripetal').getPoints((P.length-1)*n).map(q=>[q.x,q.y]);
const lathe=(P,m,seg=44)=>{const g=new T.LatheGeometry(P.map(([r,z])=>new T.Vector2(u(r),u(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,m)};
/* ---- housing behind the front (side view) ---- */
prism([[14.6,0],[14.6,-40.4],[132.5,-40.4],[132.5,-83],[339.4,-83],[339.4,0]],78,BODY);
for(const s of [-1,1]){const b=k.box(u(.3),u(.5),u(324.6),k.mat('#1b1d1e'));b.position.set(s*u(39.05),u(-10.4),0);S.add(b)}
/* ---- front: three pieces of one profile ---- */
prism([[0,.5],[.9,25],[77.2,25.3],[79.4,24.8],[79.4,0],[14,0],[2.6,0],[2.6,.5]],82,TOP);
prism([[79.4,0],...fine([[79.4,24.8],[88.2,22.9],[94,21.2],[100.5,19.1],[106.8,17.2],[112.8,15],[118.8,12.4],[124.6,9.8],[128.6,7.7],[132.7,5.3]]),[132.7,0]],82,BLK,.012);
prism([[132.7,0],[132.7,5.3],[254.5,5.3],[254.5,0]],82,TOP);
prism([[254.5,0],...fine([[254.5,5.3],[266,5.4],[285,6.8],[303,7.9],[316,8],[334.6,7],[353.4,4.9]]),[354,4],[354,0]],82,LOW);
/* mounting screws, with the stub behind the front */
for(const [Y,z] of [[8,25.3],[346,6]]){const g=new T.Group;g.add(k.ring(u(5.9),u(5.2),u(.5),BLK));g.add(k.cyl(u(5.2),u(.8),CH));put(g,k.box(u(9.6),u(1.2),u(.3),'#1a1c1d'),0,0,u(.8)).rotation.z=.8;at(g,0,Y,z);at(k.cyl(u(2.6),u(6),CH),0,Y,-6)}
/* ---- card slot ---- */
{const g=new T.Group,arc=(w,h,b)=>{const P=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-b]];for(let i=0;i<=16;i++){const t=1-i/8;P.push([t*w/2*.97,h/2-b*t*t])}P.push([-w/2,h/2-b]);return P.map(p=>p.map(u))};
 g.add(k.plate(arc(62,8.7,1.2),u(.9),BLK,.01));put(g,k.plate(arc(59.4,6.4,.9),u(.5),'#5b5e60',.008),0,0,u(.7));put(g,k.plate(arc(56.6,3.6,.4),u(.3),'#050505',.004),0,u(-.5),u(1.1));k.part('card',at(g,0,22.6,25.3),{zoom:8,n:[0,-.55,.83],az:0,el:0})}
/* ---- tally lights and camera name ---- */
for(const s of [-1,1]){k.part('tally',at(k.box(u(4),u(9),u(.5),k.mat('#8f7a00')),s*28.6,35.2,25.3),{zoom:7,n:[0,-.55,.83],az:0,el:0});k.part('tally',at(k.box(u(4),u(9),u(.5),k.mat('#4d0202')),s*21.9,35.2,25.3),{zoom:7,n:[0,-.55,.83],az:0,el:0})}
{const g=new T.Group;g.add(k.box(u(35.3),u(9),u(.5),'#070807'));put(g,k.text('CAMERA 4',{h:u(4.2),color:'#7f9b2a'}),0,0,u(.58));k.part('name',at(g,0,35.2,25.3),{zoom:7,n:[0,-.55,.83],az:0,el:0})}
/* ---- square buttons ---- */
const key=(id,X,Y,t,z,o={})=>{const s=o.s||14.1,c=o.c||12,g=new T.Group;g.add(k.rbox(u(s),u(s),u(.7),u(1.4),BLK));const L=new T.Group;L.add(k.rbox(u(c),u(c),u(4.8),u(.9),CAP));put(L,k.text(t,{h:u(o.h||(2.1)),color:INK}),0,0,u(4.86));g.add(L);at(g,X,Y,z);if(o.rx)g.rotation.x=o.rx;k.part(id,g,{press:1,zoom:6.5,n:[0,-.55,.83],az:0,el:0})},C4=[-24.8,-8.3,8.2,24.7];
[['lock','PANEL\nLOCK'],['wb','WHITE\nBALANCE'],['bars','BARS'],['call','CALL']].forEach(([i,t],n)=>key(i,C4[n],49.8,t,25.3,i=='wb'?{h:1.95}:{}));
[['files','FILES'],['recall','RECALL'],['auto','AUTO'],['setup','SETUP']].forEach(([i,t],n)=>key(i,C4[n],66.7,t,25.3));
[[142.8,['skin','SKIN'],['gamma','GAMMA'],['knee','KNEE']],[159.3,['color','COLOR'],['black','BLACK'],['flare','FLARE']],[175.8,['exp','EXP.\nTIME'],['gain','GAIN'],['filters','FILTERS'],['detail','DETAIL']]].forEach(([Y,...r])=>r.forEach(([i,t],n)=>key(i,C4[n],Y,t,5.3)));
key('free',-24.8,243.1,'FREE',5.3);
/* ---- menu panel: everything leans 20.5 degrees ---- */
const A=20.5*Math.PI/180,tilt=(Y,z)=>{const g=new T.Group;at(g,0,Y,z);g.rotation.x=A;return g};
{const g=tilt(107,16.4);g.add(k.rbox(u(68),u(30.4),u(1.5),u(2.6),'#17191a'));const s=new T.Group;s.add(k.screen(u(62.4),u(25),900,(c,w,h,st)=>drawOCP(c,w,h,st&&st.lcd!==undefined?st.lcd:null)));put(g,s,0,0,u(1.58));k.part('lcd',s,{zoom:7,n:[0,-.55,.83],az:0,el:0})}
for(const [Y,z,ids] of [[83.9,23.5,[['exit','EXIT'],['sel','▼'],['sel','▼'],['toggle','TOGGLE']]],[128.4,7.4,[['prev','PREV.'],['sel','▲'],['sel','▲'],['next','NEXT']]]]){const g=tilt(Y,z);ids.forEach(([i,t],n)=>{const b=new T.Group;b.add(k.rbox(u(14),u(10),u(.7),u(1),BLK));b.add(k.rbox(u(12.2),u(8.4),u(5.6),u(.8),CAP));put(b,k.text(t,{h:u(t.length>4?1.85:t.length>1?2.1:3.6),color:INK}),0,0,u(5.66));put(g,b,u(C4[n]),0,0);k.part(i,b,{press:1,zoom:6.5,n:[0,-.55,.83],az:0,el:0})})}
for(const [Y,z] of [[91.2,21.7],[121.6,10.9]])for(const X of [C4[1],C4[2]]){const g=tilt(Y,z);put(g,k.box(u(1),u(4),u(.5),'#7f8385'),u(X),0,0)}
/* ---- rotaries: base ring, tapered cap with ribs, white pointer ---- */
const rot=(id,X,Y,c)=>{const g=new T.Group,m=k.mat(c||'#08090a',{roughness:.5});g.add(lathe([[0,0],[6.25,0],[6.25,1.7],[5.6,2.3],[0,2.3]],BLK));g.add(lathe([[0,2.3],[5.15,2.3],[4.75,16.2],[4.3,16.7],[0,16.7]],c?BLK:m));for(let i=0;i<10;i++){const a=i/10*Math.PI*2,q=k.box(u(.6),u(.9),u(12),BLK);q.position.set(u(4.95)*Math.cos(a),u(4.95)*Math.sin(a),u(10));q.rotation.z=a;g.add(q)}
 if(c)put(g,k.cyl(u(4.2),u(.5),m),0,0,u(16.7));const p=k.box(u(.8),u(4.8),u(.3),W);put(g,p,u(c?-.6:.6),u(c?-2.3:2.3),u(c?17.2:16.7)).rotation.z=c?-.26:-.26;k.part(id,at(g,X,Y,5.3),{turn:1,zoom:6,n:[0,-.55,.83],az:0,el:0,at:[0,0,u(16)]})};
rot('rotary',26.2,151.1);
['#7d0408','#04520f','#070a78'].forEach((c,i)=>{rot('rgb-up',(i-1)*26,196.7,c);rot('rgb-low',(i-1)*26,221.9,c)});
const lab=(id,s,X,Y,h=2.1)=>{const g=new T.Group;put(g,k.text(s,{h:u(h),color:W}),0,0,0);at(g,X,Y,5.5);k.part(id,g,{zoom:6,n:[0,-.55,.83],az:0,el:0})};
lab('ind','GAMMA',-13.1,195.9);lab('ind','GAMMA',12.9,195.9);lab('ind','SKIN',-26.6,209.1);lab('ind','GAIN',0,208.9,2.5);lab('ind','SKIN',26.6,209.1);lab('ind','FLARE',-13.5,221.9);lab('ind','FLARE',13.7,221.9);lab('ind','BLACK',1.1,234.7,2.5);
/* ---- lens indicators ---- */
{const g=new T.Group;g.add(k.rbox(u(18),u(10),u(.5),u(1.2),'#050606'));k.part('lens',at(g,24,243.1,5.3),{zoom:6,n:[0,-.55,.83],az:0,el:0});lab('ext','EXTENDER',24.5,252.2,2.4)}
/* ---- joystick: arched base with a slot ---- */
{const lin=(P,y)=>{if(y<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(y<=P[i][0]){const [a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(y-a)/(c-a)}return P[P.length-1][1]};
 const ZO=fine([[259.2,5.3],[262,8.2],[266.4,12.7],[272.7,16.1],[278.7,17.6],[283,18],[288,17.6],[296.7,16.1],[306.2,12.7],[311,10.2],[315,8]]),ZI=[[259.2,5.3],[265.5,5.4],[271,10.8],[277,12.9],[283,13.5],[292,12.7],[301.5,10.4],[306,8.2],[315,8]];
 const xs=y=>y<266?14+5.1*Math.sqrt(Math.max(0,1-((266-y)/6.8)**2)):y>305?14+5.1*Math.sqrt(Math.max(0,1-((y-305)/10)**2)):19.1;
 const v=[],n=40,Q=(a,b,c,d)=>v.push(...a,...b,...c,...b,...d,...c),P=(y,x,z)=>[u(x),u(177-y),u(z)];
 for(let i=0;i<n;i++){const y0=259.2+55.8*i/n,y1=259.2+55.8*(i+1)/n,R=y=>[[-xs(y),4],[-xs(y),lin(ZI,y)],[-14,lin(ZO,y)],[-9.6,lin(ZO,y)],[-9.6,5],[9.6,5],[9.6,lin(ZO,y)],[14,lin(ZO,y)],[xs(y),lin(ZI,y)],[xs(y),4]],a=R(y0),b=R(y1);for(let j=0;j<9;j++)Q(P(y0,...a[j]),P(y1,...b[j]),P(y0,...a[j+1]),P(y1,...b[j+1]))}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=k.mat('#0b0c0c',{roughness:.45}).clone();m.side=T.DoubleSide;m.shadowSide=T.BackSide;top.add(k.mesh(G,m));
 const c=prism([[262,5],...fine([[262,7],[266.4,10.5],[272.7,13.9],[278.7,15.4],[283,15.8],[288,15.4],[296.7,13.9],[306.2,10.5],[311,9],[313,7]]),[313,5]],19,k.mat('#020202',{roughness:.9}),.004)}
const RUB=k.mat('#060707',{roughness:.6}),RUB2=k.mat('#1c1e1f',{roughness:.5});
{const g=new T.Group;at(g,0,282.9,0);g.add(k.cyl(u(4),u(28),CH));g.children[0].position.z=u(0);k.part('iris',g,{zoom:7,n:[0,-.88,.47],az:.6,el:0,at:[0,u(-4),u(22)]})}
{const g=new T.Group;at(g,0,282.9,0);g.add(lathe([[0,26.7],[13,26.7],[15.8,30.4],[16.8,30.8],[17,31.8],[16.8,32.8],[16.9,33.2],[18.2,36.7],[0,36.7]],RUB,48));for(let i=0;i<40;i++){const a=i/40*Math.PI*2,q=k.box(u(.5),u(.9),u(3),RUB2);q.position.set(u(17.4)*Math.cos(a),u(17.4)*Math.sin(a),u(34.9));q.rotation.z=a;q.rotation.order='ZYX';q.rotation.y=.36;g.add(q)}k.part('mblack',g,{zoom:7,n:[0,-.88,.47],az:.6,el:0,at:[u(15),0,u(32)]})}
{const g=new T.Group;at(g,0,282.9,0);g.add(k.cyl(u(12),u(1.2),BLK));g.children[0].position.z=u(37.1);g.add(lathe([[0,37.7],[18.2,37.7],[18.9,43.4],[19.4,43.9],[19.5,45],[19.4,46],[19,46.4],[17.9,51.5],[15.5,56.4],[14.2,58],[11.5,58.8],[0,58.8]],RUB,56));g.add(lathe([[10.9,58.75],[10.9,58.95],[10.5,58.95]],RUB2,48));k.part('knob',g,{press:1,zoom:7,n:[0,-.6,.8],az:.35,el:0,at:[0,0,u(58.8)]})}
/* ---- preview button ---- */
{const g=new T.Group;g.add(k.rbox(u(20),u(20),u(.8),u(1.4),BLK));g.add(k.rbox(u(18.4),u(18.4),u(3.2),u(1),CAP));put(g,k.text('PREVIEW',{h:u(2.6),color:INK}),0,0,u(3.25));at(g,0,325.4,7.3).rotation.x=.045;k.part('preview',g,{press:1,zoom:6.5,n:[0,-.55,.83],az:0,el:0})}
/* ---- tension adjustment hole in the right side (p. 11) ---- */
{const f=k.face(null,'rear'),g=new T.Group;g.add(k.cyl(u(5),u(.3),BLK));g.add(k.ring(u(5.2),u(4.6),u(.4),CH));put(f,g,u(-105.9),u(-12),u(39));k.part('tension',g,{zoom:8,az:0,el:.05})}
{const t=(s,h)=>k.text(s,{h:u(h),color:'#a8afb1'});put(k.face(null,'bottom'),t('Back not shown: no official picture\nof the connector side was found',9),0,u(-58),u(83.4))}
}
