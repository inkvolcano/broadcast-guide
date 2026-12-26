/* Hollyland 2/4 Wire Converter (109 x 120 x 43 mm) and Walkie-Talkie Converter (144.8 x 75.5 x 36.5 mm). Sizes from the manuals, positions measured from the drawings (2/4 Wire PDF p. 6, Walkie-Talkie PDF p. 4), colors and the slope from product photos. 1 unit = 14 mm. */
function hlConvKit(k){const H=HL(k,1/14),P=GGP(k,H),T=k.T,C=c=>k.mat(c,{roughness:.6});
 const flat=c=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false});
 const line=(f,x0,y0,x1,y1,w=.25,c='#c9cfd1',z=.32)=>{const L=Math.hypot(x1-x0,y1-y0),b=new T.Mesh(new T.PlaneGeometry(H.m(L+w),H.m(w)),flat(c));b.userData.ink=1;b.rotation.z=Math.atan2(y1-y0,x1-x0);return H.put(f,b,(x0+x1)/2,(y0+y1)/2,z)};
 const tx=(f,t,x,y,h=1.9,o={},c='#d3d8da')=>{const q=H.text(t,h,c,{w:600,...o});if(o.r)q.rotation.z=o.r;return H.put(f,q,x,y,.36)};
 /* female XLR with a silver latch; pins = holes */
 const xf=pins=>g=>{g.add(H.ring(10.95,8.4,2.2,k.mat('#0f1112',{roughness:.4})));g.add(H.cyl(8.4,.1,'#0a0b0c'));g.add(H.cyl(7.6,2.6,k.mat('#17191b',{roughness:.5})));for(const [a,b] of pins)H.put(g,H.cyl(1.3,.05,'#000000'),a,b,2.62);H.put(g,H.box(3,2,.3,.4,'#000',.02),0,6.4,2.55);H.put(g,H.box(9.8,5.8,1.3,2.6,H.steel(),.4),0,12.9,2);H.put(g,H.box(5,3.4,2.3,.8,H.steel(),.3),0,9.6,0)};
 return {H,P,T,C,flat,line,tx,xf,P5:[[-4.4,1.4],[-3.6,-2.7],[0,-4.6],[3.6,-2.7],[4.4,1.4]]}}
function buildConv24(k){const {H,P,T,C,flat,line,tx,xf}=hlConvKit(k),m=H.m,root=H.group(null),Pi=Math.PI,S=109/740,X=x=>(x-370)*S,Y=y=>(144.5-y)*S;
 const bd=()=>C('#141618'),ld=()=>C('#121315'),Z=60;
 /* case: tray, lid over it with a step at the back, front plate */
 H.put(root,H.box(106.6,41.6,116,.8,bd(),.3),0,-.2,-59);H.put(root,H.box(109,35.2,116,.8,bd(),.3),0,-3.9,-59);
 {const g=H.group(root);const L=()=>new T.MeshLambertMaterial({color:new T.Color('#292c2f').convertSRGBToLinear()});H.put(g,H.box(109,1.2,117.4,.5,L(),.2),0,20.9,-59.8);for(const s of [-1,1])H.put(g,H.box(1.3,7,117.4,.5,L(),.2),s*53.85,18,-59.8);k.part('case',g,{zoom:20,n:[0,.5,.8]})}
 H.put(root,H.box(109,43,3,2.2,bd(),.4),0,0,Z-3);
 for(const s of [-1,1]){const f=H.face(root,s<0?'front':'rear',s*54.5,0,0),q=s<0?1:-1;for(const z of [-50,46])H.put(f,P.phil(1.9,.7),q*z,17.6,0);H.put(H.face(root,s<0?'front':'rear',s*54.5,0,0),P.phil(1.9,.7),q*53,-7,0)}
 /* front */
 const f=H.face(root,'left',0,0,Z+.02);
 {const g=H.group(f,X(117),Y(192),0);g.add(H.box(7.6,4.4,.7,.3,C('#8c1216'),.1));for(let i=0;i<3;i++){const x=(i-1)*2.45;H.put(g,H.box(1.5,3.3,.1,.1,'#5a0e11',.02),x,0,.7);const a=H.box(1.35,1.45,.5,.1,'#e8eaea',.05);H.put(g,a,x,.85,.72)}
  const h=H.group(f,X(117),Y(192));const t=H.box(5.1,4.2,.05,.1,'#8c1216',.01);
  k.part('dip',g,{zoom:7,n:[0,0,1]})}
 [['1',98],['2',116],['3',134]].forEach(([t,x])=>tx(f,t,X(x),Y(167),1.5));tx(f,'OFF',X(157),Y(178),1.15);tx(f,'ON',X(155),Y(203),1.15);
 {const a=[[-1.9,-1.6],[1.9,-1.6],[0,1.9]],x=X(63),y=Y(194);a.forEach((p,i)=>{const q=a[(i+1)%3];line(f,x+p[0],y+p[1],x+q[0],y+q[1],.22)});tx(f,'!',x,y-.1,2.6,{w:700})}
 {const x0=X(48),x1=X(164),y0=Y(211),y1=Y(281),r=[211,225,236,247,258,269,281].map(Y),c1=X(75),c2=X(102);for(const y of r)line(f,x0,y,x1,y,.16);line(f,x0,y0,x0,y1,.16);line(f,x1,y0,x1,y1,.16);for(const c of [c1,c2])line(f,c,y0,c,r[5],.16);
  [['1','2','WIRE LENGTH'],['OFF','OFF','50m'],['ON','OFF','100m'],['OFF','ON','150m'],['ON','ON','200m']].forEach((w,i)=>{const y=(r[i]+r[i+1])/2;tx(f,w[0],(x0+c1)/2,y,1.05);tx(f,w[1],(c1+c2)/2,y,1.05);tx(f,w[2],(c2+x1)/2,y,1.05)});tx(f,'3: 220Ω TERMINATION',(x0+x1)/2,(r[5]+r[6])/2,1.1)}
 const sw=(id,x)=>{const g=H.group(f,X(x),Y(201));g.add(H.plate(H.rr(3.6,6,1.75),.12,C('#e9ebec'),.03));H.put(g,H.plate(H.rr(2.9,5.2,1.4),.05,C('#6d7275'),.01),0,0,.12);H.put(g,H.box(2.8,2.8,1.9,.6,C('#eef0f0'),.2),0,0,.1);H.put(g,H.cyl(.75,.08,'#3a3d40'),0,0,2);k.part(id,g,{zoom:5,n:[0,0,1]})};
 sw('gin',271);sw('gout',440);for(const [x,s] of [[246,0],[465,0]]){['+6','0','-6'].forEach((t,i)=>tx(f,t,X(x),Y(180+i*20),1.35))}
 const col=['#a4161b','#d9c23a','#d9c23a','#57b568','#57b568','#57b568'],led=(id,x)=>{const g=H.group(f);col.forEach((c,i)=>{const q=H.group(g,X(x),Y(34+i*37.3));q.add(H.ring(1.75,1.45,.5,C('#0c0d0e')));const o=k.mesh(new T.SphereGeometry(m(1.5),20,12),k.mat(c,{roughness:.3}));o.scale.z=.7;H.put(q,o,0,0,.1)});k.part(id,g,{zoom:6,n:[0,0,1]})};led('lin',331);led('lout',380);
 ['12','6','0','-6','-12','-18'].forEach((t,i)=>tx(f,t,X(355.5),Y(34+i*37.3),1.5));
 {const y=Y(247);line(f,X(246),Y(233),X(246),y);line(f,X(246),y,X(342),y);line(f,X(369),y,X(465),y);line(f,X(465),y,X(465),Y(233));tx(f,'dB',X(355.5),y,1.6);tx(f,'4W IN',X(270),Y(264),1.8);tx(f,'4W OUT',X(440),Y(264),1.8)}
 {const g=H.group(f,X(592),Y(95));g.add(H.ring(8.5,7.5,3,H.steel()));g.add(H.lathe([[0,2.7],[6.8,2.6],[7.4,2.2],[7.4,0]],k.mat('#dfe5e8',{roughness:.25})));k.part('null',g,{zoom:7,n:[0,0,1],press:1})}tx(f,'AUTO NULL',X(590),Y(166),1.8);
 {const g=H.group(f,X(590),Y(233));g.add(H.usbc(9,3.4));k.part('usbc',g,{zoom:5,n:[0,0,1]})}tx(f,'TYPE-C',X(590),Y(262),1.8);
 {const g=H.group(f,X(683),Y(161));g.add(H.ring(1.7,1.4,.4,C('#0c0d0e')));const o=k.mesh(new T.SphereGeometry(m(1.4),20,12),k.mat('#57b568',{roughness:.3}));o.scale.z=.7;g.add(o);k.part('power',g,{zoom:4.5,n:[0,0,1]})}tx(f,'POWER',X(683),Y(185),1.8);
 {const g=H.group(f,X(683),Y(215));g.add(H.ring(1.15,.9,.08,C('#0d0e0f')));g.add(H.cyl(.9,.05,'#000000'));k.part('reset',g,{zoom:4.5,n:[0,0,1]})}tx(f,'RESET',X(683),Y(236),1.8);
 /* back */
 const b=H.face(root,'right',0,0,-59.05);
 const con=(id,x,fn)=>{const g=H.group(b,X(x),Y(157));fn(g);k.part(id,g,{zoom:7,n:[0,0,1]});for(const [a,c] of [[-64,65],[71,-68]]){H.put(b,H.ring(1.7,1.25,.2,C('#3b3f42')),X(x+a),Y(157-c),0);H.put(b,H.cyl(1.25,.06,'#050606'),X(x+a),Y(157-c),0)}};
 con('w2f',96,xf(P.P3));con('w2m',274,P.xm(P.P3));con('w4in',463,xf(P.P3));con('w4out',641,P.xm(P.P3));
 for(const [t,a,c,l,r] of [['2 WIRE',96,274,160,207],['4 WIRE',463,641,528,575]]){const y=Y(20);line(b,X(a),y,X(l),y);line(b,X(r),y,X(c),y);line(b,X(a),y,X(a),Y(38));line(b,X(c),y,X(c),Y(68));tx(b,t,X((l+r)/2),y,1.8)}
 const ls=(L,x)=>L.forEach((t,i)=>{const o=H.text(t,1.5,'#d3d8da',{w:600});const bb=new T.Box3().setFromObject(o),w=(bb.max.x-bb.min.x)/m(1);H.put(b,o,X(x)+w/2,Y(232+i*15),.36)});ls(['1. -GND','2. -PWR','3. -AUDIO'],182);ls(['1. -GND','2. -AUDIO+','3. -AUDIO-'],547);tx(b,'IN',X(461),Y(246),1.8);tx(b,'OUT',X(648),Y(246),1.8);
 return root}
function buildWalkie(k){const {H,P,T,C,flat,line,tx,xf,P5}=hlConvKit(k),m=H.m,root=H.group(null),S=144.8/740,D=35.7,hb=34.5,hf=21.5,B=-14,s=hb-hf;
 const slate='#1f232b',X=x=>(x-370)*S;
 const arch=(h,r,w,y0)=>{const o=[],n=10;o.push([-w,y0],[w,y0]);for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;o.push([w-r+r*Math.cos(a),B+h-r+r*Math.sin(a)])}for(let i=0;i<=n;i++){const a=Math.PI/2+i/n*Math.PI/2;o.push([-w+r+r*Math.cos(a),B+h-r+r*Math.sin(a)])}return o};
 {const g=H.group(root);g.add(H.loft([[-D,arch(hb,8.5,72.4,B+2.4)],[D,arch(hf,8.5,72.4,B+2.4)]],new T.MeshLambertMaterial({color:new T.Color('#3b3f47').convertSRGBToLinear()}),{front:false,back:false})[0]);k.part('case',g,{zoom:24,n:[0,.8,.6]})}
 root.add(H.loft([[-D+.7,arch(hb-1.1,7.5,71.2,B)],[D-.7,arch(hf-1.1,7.5,71.2,B)]],C('#121314'))[0]);
 for(const x of [-60.5,60.5])for(const z of [-26,26])H.put(H.face(root,'bottom',x,B,z),H.lathe([[0,2],[4.6,1.9],[5.3,1.2],[5.3,0]],C('#151617')),0,0,0);
 /* sloping top */
 const an=Math.atan2(s,2*D),t=H.frame(root,[0,B+(hb+hf)/2+.02,0],[1,0,0],[0,Math.sin(an),-Math.cos(an)]),yy=y=>(682-y)*S/Math.cos(an);
 {const G='#b9bec3',sl=(x0)=>{H.put(t,H.plate(H.ccw([[X(x0),yy(565)],[X(x0+6),yy(565)],[X(x0+32),yy(522)],[X(x0+26),yy(522)]]),.34,flat(G),.01),0,0,0)};[318,333,348].forEach(sl);const q=[[366,552],[384,522],[448,522],[453,528],[436,560],[430,565],[372,565],[366,560]].map(([x,y])=>[X(x),yy(y)]);q.forEach((p,i)=>{const r=q[(i+1)%q.length];line(t,p[0],p[1],r[0],r[1],.35,G,.3)})}
 {const g=H.group(t,X(465),yy(769));g.add(H.lathe([[6.5,4.2],[7,4.4],[7.4,3.9],[7.6,0]],H.steel()));const c=H.cyl(6.5,4,k.mat('#e3e5e6',{roughness:.35}));g.add(c);k.extra('talk',H.put(g,H.cyl(6.4,.12,flat('#ff8a1e')),0,0,3.95));const w=H.text('Talk',5,'#8f9498',{w:600});H.put(g,w,0,-.1,4.12);k.part('talk',g,{zoom:6,n:[0,1,.3],press:1})}
 {const g=H.group(t,X(583),yy(763));g.add(H.plate(H.rr(8,20.6,3.9),.1,C('#141618'),.02));const kn=o=>{const q=H.group(g,0,o,0);q.add(H.plate(H.rr(7.2,17.6,3.5),1.5,new T.MeshLambertMaterial({color:new T.Color('#34383b').convertSRGBToLinear()}),.35));for(const y of [-5,5])H.put(q,H.plate(H.rr(5.6,1.9,.7),.4,C('#0c0d0e'),.15),0,y,1.45);const w=H.text('VOX',2.3,'#c4c9cb',{w:600});H.put(q,w,0,0,1.95);return q};k.extra('vox',kn(1.4),true);k.extra('vox',kn(-1.4));k.part('vox',g,{zoom:6,n:[0,1,.3]})}
 {const c='#d5d9dc';tx(t,'OFF',X(618),yy(719),2.3,{},c);tx(t,'ON',X(618),yy(811),2.3,{},c);for(let y=733;y<798;y+=5)line(t,X(618),yy(y),X(618),yy(y+2.4),.2,c)}
 /* connectors */
 const b=H.face(root,'right',0,0,-D+.68),yb=y=>B+(642-y)*S,yc=yb(543);
 const pl=(id,x,fn,z=3.2)=>{const g=H.group(b,X(x),yc);g.add(H.plate(H.rr(24,29,3),z,C('#0f1011'),.5));for(const s of [-1,1])H.put(g,H.hexScrew(1.9),s*-8.5,s*11,z);const q=H.group(g,0,0,z);q.scale.setScalar(.86);fn(q);k.part(id,g,{zoom:7,n:[0,0,1]})};
 pl('trx',162,xf(P5));pl('w4out',320,P.xm(P.P3));pl('w4in',476,xf(P.P3));pl('net',636,P.eth,5);
 {const g=H.group(b,X(53),yb(575));g.add(H.cyl(6.4,1.4,H.steel(),{seg:6}));g.add(H.lathe([[3,.6],[3,6],[4,6],[4.2,5.4],[4.2,1]],H.steel()));H.put(g,H.cyl(3,.1,'#0b0c0d'),0,0,1.4);H.put(g,H.cyl(.95,3.6,H.steel()),0,0,1.4);k.part('dc',g,{zoom:5,n:[0,0,1]})}
 tx(b,'DC 12V',X(53),yb(526),1.9);
 [['TRANSCEIVER',238],['4 WIRE OUT',397],['4 WIRE IN',553],['4 WIRE',710]].forEach(([w,x])=>tx(b,w,X(x),yc,1.9,{r:-Math.PI/2}));
 return root}
