/* 3D model of the RTS TR-1800 (ROAMEO) wireless beltpack. Scale: S = 0.065 units per mm. 125.1 x 101.6 x 58.7 mm with the clip (manual p. 125).
   Shape and positions are measured from figure 2.1 (p. 12): front and back 12.58, top and bottom 12.6 px/mm; clip from p. 49; colours, the hollow round the
   power button and the curve of the back from the maker's photos. Axes: the pack stands up. y = 0 is the connector end, +z the display side, -z the clip. Needs HDParts and ROLCD. */
function ROModel(k,id){
const T=k.T,S=.065,P=HDParts(k,S),{cy,bx,rb,rg,put,C}=P,V=(x,y,z)=>new T.Vector3(x*S,y*S,z*S);
const BODY=P.dark(C('#2c2d2f'),.62),LID=P.dark(C('#37393b'),.55),BAT=P.dark(C('#232426'),.66),CLIP=P.dark(C('#1d1e20'),.62),MOUNT=P.dark(C('#292a2c'),.6),DARK=P.dark(C('#0b0c0d'),.7),SEAM=P.dark(C('#090a0b'),.8),EDGE=P.dark(C('#3c3e41'),.55),KEY=k.mat('#dfe0e0',{roughness:.45}),WH=k.mat('#f0f0ee',{roughness:.5}),HOLE=new T.MeshBasicMaterial({color:'#020202'}),KN=P.dark(C('#0c0d0e'),.6),CAP=k.mat('#cfd1d1',{roughness:.5}),INK='#e8e9e9',SYM='#3b3d3f';
const NIC=k.mat('#b9bbbc',{metalness:.85,roughness:.3});
const root=k.group(null,0,-61*S,0);
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const SL=.355,P1=z=>106.6-SL*z,P2=z=>110.4-SL*z,P3=z=>116.2-SL*z,cs=1/Math.hypot(1,SL);
const HX=x=>(x-716)/12.58,HY=y=>(1673-y)/12.58,BX=x=>(x-723)/12.58,BY=y=>(1681-y)/12.58,TX=x=>(824-x)/12.6,TZ=y=>(449-y)/12.6;
/* front face: gently curved, with a hollow round the power button. Back: hollow band where you hold the battery */
const FZ=x=>20.95-2.6*(x/46)**2,PB=[HX(715),HY(1276)],hol=(x,y)=>{const d=Math.hypot((x-PB[0])/10.2,(y-PB[1])/11.4);return d<1?2*(1-d*d)**2:0},front=(x,y)=>FZ(x)-(y==null?0:hol(x,y));
const Y0=BY(1268),Y1=BY(626),back=y=>-21+(y>Y0&&y<Y1?1.8*(1-((y-(Y0+Y1)/2)/((Y1-Y0)/2))**2):0);
const wid=y=>50.8-1.5*ss(103,119,y);
/* one level: outline as [x,z], ins = inset, zb = back plane, h = width */
const ring=(y,ins=0,o={})=>{const h=wid(y)-ins,fr=Math.max(1,5.2-ins),br=Math.max(1,6.8-ins),zb=(o.flat?-21:back(y))+ins,p=[],a=h-fr,zc=FZ(a)-ins-fr;for(let i=0;i<=64;i++){const x=-a+2*a*i/64;p.push([x,(o.flat?FZ(x):front(x,y))-ins])}
 const hb=h-1.5,zs=9.4;for(let i=1;i<=9;i++){const t=i/9*1.48;p.push([a+fr*Math.sin(t),zc+fr*Math.cos(t)-.0])}p.push([h,zs]);for(let i=1;i<=4;i++)p.push([h-(h-hb)*i/4,zs-(zs-zb-br)*i/4]);for(let i=1;i<=9;i++){const t=i/9*Math.PI/2;p.push([hb-br+br*Math.cos(t),zb+br-br*Math.sin(t)])}
 for(let i=1;i<12;i++)p.push([(hb-br)*(1-i/6),zb]);const r=p.slice(65,65+23).map(q=>[-q[0],q[1]]).reverse();return [...p,...r]};
const surf=(rows,mat,close=true,skip)=>{const v=[],ix=[],n=rows[0].length;rows.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let r=0;r<rows.length-1;r++)for(let i=0;i<(close?n:n-1);i++){const j=(i+1)%n,a=r*n+i,b=r*n+j,c=a+n,d=b+n;if(skip&&[rows[r][i],rows[r][j],rows[r+1][i],rows[r+1][j]].some(skip))continue;ix.push(a,b,c,c,b,d)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=k.mesh(g,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;return m};
const cap=(p,yf,mat)=>{const q=p.map(a=>new T.Vector2(a[0],a[1])),f=T.ShapeUtils.triangulateShape(q,[]),v=p.flatMap(a=>[a[0]*S,yf(a[1])*S,a[1]*S]),g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(f.flat());g.computeVertexNormals();const m=k.mesh(g,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;return m};
const line=(pts,r,m,cl,te=.1)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),!!cl,'catmullrom',te),Math.max(24,pts.length*3),r*S,6,!!cl),m);
/* outline of the recess round the display */
const RC=(()=>{const o=[],arc=(a,b,c,n)=>{for(let i=0;i<n;i++){const t=i/n;o.push([(1-t)*(1-t)*a[0]+2*t*(1-t)*b[0]+t*t*c[0],(1-t)*(1-t)*a[1]+2*t*(1-t)*b[1]+t*t*c[1]])}};arc([403,1113],[715,1138],[1028,1113],16);arc([1028,1113],[1122,876],[1028,640],16);arc([1028,640],[715,614],[403,640],16);arc([403,640],[309,876],[403,1113],16);return o.map(([x,y])=>[HX(x),HY(y)])})();
const inRC=([x,y,z])=>{if(z<0)return false;let c=false;for(let i=0,j=RC.length-1;i<RC.length;j=i++){const [a,b]=RC[i],[d,e]=RC[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
/* ---------- case ---------- */
{const rows=[];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;rows.push(ring(3.2,3.2*(1-Math.sin(a)),{}).map(([x,z])=>[x,3.2-3.2*Math.cos(a),z]))}const low=rows[0];
 const ys=[];for(let y=4;y<96;y+=1.15)ys.push(y);for(const e of [Y0-.05,Y0+.05,Y1-.05,Y1+.05])ys.push(e);ys.sort((a,b)=>a-b);for(const y of ys)rows.push(ring(y).map(([x,z])=>[x,y,z]));
 for(let i=1;i<=8;i++)rows.push(ring(96+(P1(0)-96)*i/8,0,{flat:1}).map(([x,z])=>[x,96+(P1(z)-96)*i/8,z]));root.add(surf(rows,BODY,true,inRC),cap(low.map(p=>[p[0],p[2]]),()=>0,BODY));
 /* lid: a band along the slanted top, then the raised block with the notch for the knob */
 const L=(ins,f)=>ring(108,ins,{flat:1}).map(([x,z])=>[x,f(z),z]),b0=.2;root.add(surf([L(.55,P1),L(.55,z=>P1(z)+.4),L(0,z=>P1(z)+.45),L(0,z=>P2(z)-.9),L(.12,z=>P2(z)-.45),L(.45,z=>P2(z)-.12),L(.95,P2)],LID));root.add(cap(ring(108,.95,{flat:1}),P2,LID));
 const NX=25.7,NZ=-5.5,A=[38.4,7.2],R=12.7,mask=ring(113,1.1,{flat:1}).map(q=>q[0]>NX-2.4&&q[1]>NZ-2.6),blk=ins=>{const r=ring(113,1.1+ins,{flat:1}),o=[],n=[],x0=NX-ins,z0=NZ-ins;const zf=FZ(x0-1.6)-1.1-ins;n.push([x0-1.6,zf],[x0-.8,zf-.22],[x0-.2,zf-.85],[x0,zf-1.7]);for(let i=0;i<=12;i++){const t=Math.PI+i/12*Math.PI/2;n.push([A[0]+(R+ins)*Math.cos(t),A[1]+(R+ins)*Math.sin(t)])}
  const hx=wid(113)-1.1-ins-.62;n.push([hx-2.4,z0],[hx-1.1,z0-.35],[hx-.3,z0-1.1],[hx,z0-2.3]);let done=0;for(const [i,q] of r.entries()){if(mask[i]){if(!done){o.push(...n);done=1}}else o.push(q)}return o};
 const row=(ins,f)=>blk(ins).map(([x,z])=>[x,f(z),z]);
 const rr=[],h=2;rr.push(row(0,z=>P2(z)-.2),row(0,z=>P3(z)-h));for(let i=1;i<=7;i++){const a=i/7*Math.PI/2;rr.push(row(h*(1-Math.cos(a)),z=>P3(z)-h+h*Math.sin(a)))}root.add(surf(rr,LID),cap(rr.at(-1).map(p=>[p[0],p[2]]),P3,LID))}
/* ---------- seams on the front, the sides and round the battery ---------- */
const FS=[[267,430],[264,470],[248,515],[222,565],[196,630],[175,700],[162,780],[157,875],[162,970],[176,1050],[198,1120],[225,1185],[250,1240],[264,1290],[267,1340],[267,1480],[267,1634]];
for(const q of [1,-1]){const p=FS.map(([x,y])=>[q*Math.abs(HX(x)),HY(y),FZ(HX(x))+.02]);p.push([p[0][0]*1,1.2,FZ(p[0][0])-1.0],[p[0][0],.1,FZ(p[0][0])-3.2]);root.add(line(p,.2,SEAM));root.add(line([[q*35.6,-.02,FZ(35.6)-3.2],[q*35.6,-.02,9.4]],.16,SEAM));
 root.add(line([[q*50.82,103,9.4],[q*50.82,60,9.4],[q*50.82,3.4,9.4],[q*49.6,.7,9.4],[q*47.6,-.02,9.4]],.16,SEAM,false,.02))}
root.add(line([[-47.5,-.02,9.4],[0,-.02,9.4],[47.5,-.02,9.4]],.16,SEAM));
/* battery: a darker skin over the back and the side with the knob */
{const g=new T.Group,x0=-BX(1031),ys=[];for(let y=Y0+.35;y<Y1-.3;y+=1.2)ys.push(y);ys.push(Y1-.35);const rows=ys.map(y=>{const r=ring(y,-.12),p=[];for(const q of r)if(q[0]>x0+.4&&q[1]<4.4)p.push([q[0],y,q[1]]);p.unshift([p[0][0]+(p[0][0]-p[1][0])*0,y,4.4]);p[0][0]=ring(y,-.12).find(a=>a[1]==9.4)[0]-.12;const e=p.findIndex(a=>a[2]<-15&&a[0]<44);const m=p.slice(0,e),z=back(y)-.12;for(let i=0;i<=20;i++)m.push([42.4+(x0+.45-42.4)*i/20,y,z]);return m});g.add(surf(rows,BAT,false));
 for(let i=0;i<4;i++){const x=-BX(245+i*80),p=[];for(let j=0;j<=14;j++){const y=BY(750)+(BY(1145)-BY(750))*j/14;p.push([x,y,back(y)-.25])}g.add(line(p,.72,BAT))}root.add(k.part('battery',g,{zoom:14}));
 const sd=(y,z)=>[ring(y,-.05).find(a=>a[1]==9.4)[0]-1.5*(9.4-z)/23.5,y,z],o=[];for(const y of [Y0,Y1]){const s=y==Y0?-1:1,l=[sd(y+s*1.1,5),sd(y+s*1.1,3.6),sd(y,3.5),sd(y,0),sd(y,-13.6)];l.push([48.2,y,-17],[46.6,y,-19.2],[44,y,-20.7],[41,y,-21.05],[30,y,-21.05],[x0+1,y,-21.05]);o.push(l)}for(const l of o)root.add(line(l,.24,SEAM,false,.05));root.add(line([sd(Y0-1.1,5),sd((Y0+Y1)/2,5),sd(Y1+1.1,5)],.2,SEAM));{const p=[];for(let j=0;j<=12;j++){const y=Y0+(Y1-Y0)*j/12;p.push([x0,y,back(y)-.04])}root.add(line(p,.24,SEAM))}}
/* ---------- front: names, display, buttons ---------- */
const tf=(t,h,x,y,o={})=>{const m=P.text(t,h,{color:INK,...o}),g=new T.Group;g.add(m);g.rotation.y=Math.atan(5.2*x/46/46);put(root,g,x,y,FZ(x)+.08)};
tf('RTS',3.9,HX(366),HY(482),{w:700});tf('ROAMEO',2.9,HX(1027),HY(478),{w:600});
{const g=new T.Group,W=46.3,H=35.2,cx=HX(715),cyy=HY(876.5),dz=1.4,v=[],ix=[],n=RC.length,pts=RC;
 {const cx0=HX(715),cy0=HY(876.5);for(const e of [2.6]){const a=RC.map(([x,y])=>[x,y,FZ(x)+.015]),b=RC.map(([x,y])=>{const X=x+Math.sign(x-cx0)*Math.min(e,Math.abs(x-cx0)),Y=y+Math.sign(y-cy0)*Math.min(e,Math.abs(y-cy0));return [X,Y,FZ(X)+.01]});root.add(surf([b,a],BODY))}}
 /* the recess slopes from the curved edge to the display window */
 pts.forEach(([x,y])=>{const X=Math.max(-W/2-.5,Math.min(W/2+.5,(x-cx)*1.4)),Y=Math.max(-H/2-.5,Math.min(H/2+.5,(y-cyy)*1.3));v.push(x*S,y*S,(FZ(x)+.06)*S,(cx+X)*S,(cyy+Y)*S,(FZ(23)-dz+.35)*S)});for(let i=0;i<n;i++){const a=2*i,b=2*((i+1)%n);ix.push(a,b,a+1,a+1,b,b+1)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);const u=q.toNonIndexed();u.computeVertexNormals();
 /* cover the case surface inside the recess */
 const bg=P.dark(C('#26282a'),.6),m=k.mesh(u,bg);m.material.side=T.DoubleSide;root.add(m);root.add(line(pts.map(([x,y])=>[x,y,FZ(x)+.03]),.28,EDGE,true));
 const s0=ROLCD.start();put(g,rb(W+1,H+1,.3,.3,P.dark(C('#020203'),.2)),0,0,0);put(g,k.screen(W*S,H*S,960,(G,w,h,st)=>ROLCD.draw(G,w,h,st&&(st.t||st.dark)?st:s0)),0,0,.36);put(root,k.part('display',g,{zoom:6}),cx,cyy,FZ(23)-dz-.05)}
const quad=[[213,668],[278,687],[262,740],[254,795],[250,853],[182,850],[185,790],[196,725]];
const fb=(pid,pts,sx,sy,draw)=>{const p=pts.map(([x,y])=>[HX(x),HY(y)]),c=p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]),l=p.map(q=>[q[0]-c[0],q[1]-c[1]]),ar=l.reduce((s,a,i)=>{const b=l[(i+1)%l.length];return s+a[0]*b[1]-b[0]*a[1]},0),q=ar>0?l:l.slice().reverse(),g=new T.Group;g.rotation.y=Math.atan(5.2*c[0]/46/46);g.add(P.pl(q.map(a=>[a[0]*1.1,a[1]*1.04]),.5,DARK));put(g,P.pl(q,1.5,KEY,.4),0,0,.1);const s=k.screen(6*S,6*S,120,(G,w,h)=>{G.clearRect(0,0,w,h);G.save();G.translate(w/2,h/2);G.scale(w/60,h/60);G.strokeStyle=G.fillStyle=SYM;G.lineWidth=4.4;draw(G);G.restore()});s.material.transparent=true;put(g,s,HX(sx)-c[0],HY(sy)-c[1],2.08);put(root,g,c[0],c[1],FZ(c[0])-.45);k.part(pid,g,{press:1,zoom:8})};
const mx=p=>p.map(([x,y])=>[1432-x,y]),my=p=>p.map(([x,y])=>[x,1752-y]);
fb('menu',quad,226,765,G=>{for(const y of [-13,-4,5,14]){if(y==14)continue;G.fillRect(-16,y-2,32,5.4)}});
fb('select',my(quad),226,988,G=>{G.lineWidth=3.4;G.strokeRect(-15,-13,28,28);G.lineWidth=5;G.beginPath();G.moveTo(-9,-1);G.lineTo(-2,8);G.lineTo(15,-19);G.stroke()});
const arr=(G,d)=>{G.scale(1,d);G.beginPath();G.moveTo(0,-23);G.lineTo(12,-3);G.lineTo(4,-3);G.lineTo(4,22);G.lineTo(-4,22);G.lineTo(-4,-3);G.lineTo(-12,-3);G.closePath();G.fill()};
fb('up',mx(quad),1204,767,G=>arr(G,1));fb('down',mx(my(quad)),1204,990,G=>arr(G,-1));
{const g=new T.Group;put(g,cy(4.75,.6,DARK));put(g,cy(4.3,2.4,KEY,{top:3.9}),0,0,.2);const s=k.screen(6.6*S,6.6*S,140,(G,w,h)=>{G.clearRect(0,0,w,h);G.save();G.translate(w/2,h/2);G.scale(w/60,h/60);G.strokeStyle=SYM;G.lineWidth=6;G.beginPath();G.arc(0,1,19,-1.05,4.19);G.stroke();G.beginPath();G.moveTo(0,-22);G.lineTo(0,-3);G.stroke();G.restore()});s.material.transparent=true;put(g,s,0,0,2.68);put(root,k.part('power',g,{press:1,zoom:6}),PB[0],PB[1],FZ(0)-2.1)}
/* ---------- slanted top. Local x = right and y = up as the wearer sees it ---------- */
const TG=new T.Group;{const c=cs,s=SL*c;TG.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,-s,c),new T.Vector3(0,c,s)));put(root,TG,0,P3(0),0)}
const X=x=>(x-824)/12.6,Y=y=>TZ(y)/cs;
/* talk and listen buttons, 1 to 4 from left to right for the wearer */
const lit=(pid,led,g,pts,z)=>{const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);put(g,P.pl(pts.map(p=>[p[0]*1.05,p[1]*1.04]),.35,DARK));put(g,P.pl(pts,z,KEY,.5),0,0,.05);const s=k.screen(w*.93*S,h*.92*S,90,(G,W,H,st)=>{G.clearRect(0,0,W,H);const c=st.leds&&st.leds[led];if(!c)return;G.fillStyle=c;G.beginPath();pts.forEach(([x,y],i)=>{const a=(x/w+.5)*W,b=(.5-y/h)*H;i?G.lineTo(a,b):G.moveTo(a,b)});G.fill()});s.material.transparent=true;put(g,s,0,0,z+.62)};
[0,192,415,607].forEach((d,i)=>{const n=i+1,tk=[[602,234],[694,234],[701,241],[713,335],[583,335],[595,241]],ls=[[590,366],[707,366],[707,372],[690,450],[682,457],[616,457],[608,450],[590,372]],mk=(p,pid,led,z)=>{const q=p.map(([x,y])=>[X(x+d),Y(y)]),cx=(Math.min(...q.map(a=>a[0]))+Math.max(...q.map(a=>a[0])))/2,cc=(Math.min(...q.map(a=>a[1]))+Math.max(...q.map(a=>a[1])))/2,g=new T.Group;lit(pid,led,g,q.map(a=>[a[0]-cx,a[1]-cc]).reverse(),z);put(TG,g,cx,cc,0);k.part(pid,g,{press:1,zoom:9})};mk(tk,'talk','T'+n,1.5);mk(ls,'listen','L'+n,1.2);put(TG,rb(9.4,1.5,.9,.6,DARK,.25),X(648+d),Y(350),0)});
for(const x of [743,1159])for(const q of [1,-1]){const p=[];for(let i=0;i<=16;i++){const t=i/16*2-1;p.push([X(x)+q*(1.1+1.7*Math.abs(t)**4),Y(349)+t*9.9,.05])}TG.add(line(p,.55,LID));}
for(const x of [743,1159])put(TG,P.flat(bx(1.5,17,.05,P.dark(C('#1c1d1f'),.7))),X(x),Y(349),.03);
{const s=k.screen(5.6*S,18.6*S,150,(G,w,h)=>{G.clearRect(0,0,w,h);G.save();G.scale(w/64,h/214);G.strokeStyle=G.fillStyle='#f2f2f0';G.lineWidth=2.6;G.lineCap='round';G.lineJoin='round';
 G.beginPath();G.moveTo(30,4);G.lineTo(30,16);G.lineTo(20,32);G.lineTo(29,35);G.lineTo(28,41);G.lineTo(38,45);G.lineTo(29,49);G.lineTo(31,58);G.lineTo(46,58);G.stroke();G.beginPath();G.arc(43,14,3,0,7);G.fill();for(const r of [8,14,20]){G.beginPath();G.arc(24,44,r,2.4,3.9);G.stroke()}
 G.beginPath();G.moveTo(18,76);G.lineTo(40,76);G.lineTo(50,106);G.lineTo(8,106);G.closePath();G.fill();G.beginPath();G.moveTo(8,111);G.lineTo(50,111);G.lineTo(42,140);G.lineTo(16,140);G.closePath();G.fill();
 G.beginPath();G.moveTo(30,172);G.bezierCurveTo(28,152,60,150,58,176);G.bezierCurveTo(56,192,46,190,46,202);G.bezierCurveTo(46,212,34,212,36,200);G.moveTo(38,174);G.bezierCurveTo(38,162,52,164,50,176);G.bezierCurveTo(46,176,40,182,46,188);G.stroke();for(const r of [7,14,21]){G.beginPath();G.arc(2,184,r,-.75,.75);G.stroke()}G.restore()});s.material.transparent=true;put(TG,k.part('legend',s,{zoom:7}),X(951),Y(349),.08)}
for(const [t,x,y] of [['1',577,458],['2',902,458],['3',1001,458],['4',1320,458]])put(TG,P.text(t,1.7,{color:INK,w:500}),X(x),Y(y),.08);
put(TG,P.text('RTS',3.6,{color:INK,w:700}),X(375),Y(600),.08);
/* CLEAR and REPLY */
for(const [pid,x,d] of [['clear',631,G=>{G.lineWidth=8;G.beginPath();G.moveTo(-13,-17);G.lineTo(13,17);G.moveTo(13,-17);G.lineTo(-13,17);G.stroke()}],['reply',1271,G=>{G.lineWidth=6;G.beginPath();G.moveTo(-10,-10);G.lineTo(8,-10);G.arc(8,1,11,-1.57,1.57);G.lineTo(-10,12);G.stroke();G.beginPath();G.moveTo(-20,-10);G.lineTo(-7,-19);G.lineTo(-7,-1);G.closePath();G.fill()}]]){const g=new T.Group,yy=Y(541);put(TG,rg(6.3,5.2,.5,LID),X(x),yy,-.1);put(TG,rg(5.2,4.1,.12,P.dark(C('#1d1e20'),.7)),X(x),yy,.0);put(g,cy(4.2,.3,DARK));put(g,cy(3.75,2.4,WH,{top:3.4}),0,0,.1);const s=k.screen(5.4*S,5.4*S,120,(G,w,h)=>{G.clearRect(0,0,w,h);G.save();G.translate(w/2,h/2);G.scale(w/54,h/54);G.strokeStyle=G.fillStyle=SYM;d(G);G.restore()});s.material.transparent=true;put(g,s,0,0,2.58);put(TG,k.part(pid,g,{press:1,zoom:7}),X(x),yy,.05)}
/* call waiting window */
{const g=new T.Group,W=23.4,H=7.7,o=P.rr(29.6,10.1,2.2,0,0,6),n=o.length,v=[],ix=[];put(g,k.group(null));o.forEach(([x,y])=>{v.push(x*S,y*S,.42*S,Math.max(-W/2,Math.min(W/2,x*1.2))*S,Math.max(-H/2,Math.min(H/2,y*1.2))*S,.1*S)});for(let i=0;i<n;i++){const a=2*i,b=2*((i+1)%n);ix.push(a,b,a+1,a+1,b,b+1)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);const u=q.toNonIndexed();u.computeVertexNormals();const m=k.mesh(u,P.dark(C('#2a2c2e'),.55));m.material.side=T.DoubleSide;g.add(m);g.add(line(o.map(([x,y])=>[x,y,.36]),.3,LID,true));
 const s0={top:{vol:50}};put(g,k.screen(W*S,H*S,512,(G,w,h,st)=>ROLCD.top(G,w,h,st&&(st.t||st.dark)?st:s0)),0,0,.14);put(TG,k.part('cww',g,{zoom:6}),X(951),Y(544),.02)}
/* volume knob in the notch */
{const g=new T.Group,n=54,pr=[[0,0],[10.9,0],[11.05,.5],[10.75,7.4],[10.2,8]].map(p=>new T.Vector2(p[0]*S,p[1]*S)),b=k.mesh(new T.LatheGeometry(pr,96),KN);b.rotation.x=Math.PI/2;b.material.side=T.DoubleSide;g.add(b);for(let i=0;i<n;i++){const h=new T.Group,r=bx(.55,.62,7.1,KN);put(h,r,11,0,.35);h.rotation.z=i/n*6.2832;g.add(h)}
 put(g,cy(10,.25,CAP,{top:9.7}),0,0,7.95);put(g,rg(9.1,8.95,.06,P.dark(C('#8d9092'),.6)),0,0,8.2);const s=k.screen(17*S,17*S,200,(G,w,h)=>{G.clearRect(0,0,w,h);G.save();G.translate(w/2,h/2);G.scale(w/170,h/170);G.strokeStyle=G.fillStyle='#6a6d70';G.lineWidth=8;G.beginPath();G.arc(0,0,60,-.78,.78);G.stroke();for(const q of [1,-1]){G.save();G.scale(1,q);G.beginPath();G.moveTo(29,-50);G.lineTo(48,-61);G.lineTo(51,-38);G.closePath();G.fill();G.restore()}G.restore()});s.material.transparent=true;put(g,s,0,0,8.28);
 put(TG,k.part('volume',g,{turn:1,press:1,zoom:8}),X(343),Y(335)-2.75/cs+.0,-5.55)}
/* ---------- back. Local x runs to the right when you look at the back ---------- */
const BF=new T.Group;BF.rotation.y=Math.PI;root.add(BF);
for(const x of [323,1122]){const h=P.torx(1.55);put(BF,cy(2.35,.08,HOLE),BX(x),BY(292),21.0);h.scale.z=.3;put(BF,h,BX(x),BY(292),21.02)}
for(const y of [531,1553])for(const q of [1,-1]){const c=[],R=3.8,cx=BX(1262);for(let i=0;i<=30;i++){const a=(-Math.PI+.62)+i/30*(2*Math.PI-1.24);c.push([q*(cx+R*Math.cos(a)),BY(y)+R*Math.sin(a),21.02])}const d=c.map(p=>{const e=Math.abs(p[0])-42.4;return [p[0],p[1],21.02-(e>0?6.8*(1-Math.sqrt(Math.max(0,1-(e/6.8)**2))):0)]});BF.add(line(d,.13,SEAM,true,.02))}
/* belt clip track */
{const o=[[400,418],[412,372],[440,342],[490,290],[530,256],[565,250],[885,250],[925,258],[965,296],[1012,342],[1040,374],[1052,418],[1052,452],[1040,500],[1008,532],[960,580],[925,612],[885,620],[565,620],[525,610],[490,578],[440,530],[412,500],[400,452]].map(([x,y])=>[BX(x),BY(y)]),ar=o.reduce((s,a,i)=>{const b=o[(i+1)%o.length];return s+a[0]*b[1]-b[0]*a[1]},0),q=ar>0?o:o.slice().reverse(),g=new T.Group;g.add(P.pl(q,1.7,MOUNT,.5));g.add(line(q.map(p=>[...p,.2]),.32,SEAM,true));
 for(const x of [482,962]){const h=new T.Group;put(h,cy(5.3,.9,MOUNT,{top:4.4}));put(h,cy(3.3,.1,HOLE),0,0,.9);h.add(P.cross(3));h.children.at(-1).position.set(0,0,.85*S);put(g,h,BX(x),BY(435),1.7)}
 for(const y of [352,518])for(const q2 of [1,-1])put(g,rb(6.2,2,1.7,.4,MOUNT,.3),q2*15.4,BY(y),1.4);for(const q2 of [1,-1]){const b=P.pl([[0,0],[4.4,0],[0,2.6]],24,MOUNT,.2);b.rotation.set(Math.PI/2,0,0);const h=new T.Group;h.add(b);h.scale.x=q2;put(g,h,q2*11.6,BY(435)+12,1.6)}
 put(g,rb(21,24,2.6,.6,DARK),0,BY(435),1.6);put(BF,k.part('track',g,{zoom:9}),0,0,20.9)}
/* belt clip: thick head, step, long plate and turned-in end. Profile [depth from the pack, height] */
{const yy=BY,a=[[26.2,yy(275)],[35.6,yy(271)],[37.4,yy(280)],[37.7,yy(300)],[37.7,yy(462)],[36.1,yy(515)],[36.1,yy(1330)],[35.2,yy(1352)],[33.8,yy(1358)],[25.6,yy(1358)],[25.4,yy(1330)],[32.9,yy(1322)],[33.1,yy(560)],[31.5,yy(500)],[29,yy(470)],[26.2,yy(440)]],ar=a.reduce((s,p,i)=>{const q=a[(i+1)%a.length];return s+p[0]*q[1]-q[0]*p[1]},0),cc=ar>0?a:a.slice().reverse(),g=new T.Group,h=new T.Group;h.rotation.y=-Math.PI/2;h.add(P.pl(cc,25.4,CLIP,1));put(g,h,12.7,0,0);
 for(const q of [1,-1]){const p=cy(1.1,.3,DARK);p.rotation.y=Math.PI/2*q;put(g,p,q*12.72,yy(330),30.5)}
 put(g,rb(17,18,1.4,.6,P.dark(C('#17181a'),.6),.3),0,yy(400),24.4);put(BF,k.part('clip',g,{zoom:15}),0,0,0)}
/* battery release slide */
{const g=new T.Group;put(g,rb(11,20,.3,1.8,DARK,.1),0,-.35,-.05);put(g,P.fr(11.2,20.2,.5,.5,1.9,BODY),0,-.35,0);put(g,rb(9.2,16.2,.9,1,BODY,.3),0,1.1,.15);for(let i=0;i<3;i++)put(g,rb(4.8,.7,.35,.3,EDGE,.12),0,4.8-i*1.5,1);put(g,P.pl([[-.45,0],[.45,0],[.45,-2.8],[1.2,-2.8],[0,-4.6],[-1.2,-2.8],[-.45,-2.8]].reverse(),.3,EDGE,.08),0,-.9,1);put(BF,k.part('release',g,{zoom:6}),BX(303),BY(1402),20.95)}
/* ---------- connector end. Seen from below: local x right, y towards the display side ---------- */
const B=k.group(null,0,0,0);root.add(B);B.rotation.x=Math.PI/2;const EX=x=>(x-832)/12.6,EY=y=>(1289-y)/12.6;
const bt=(t,x,y,h=1.9)=>put(B,P.text(t,h,{color:INK,w:500}),EX(x),EY(y),.07);
{const g=new T.Group;put(g,rg(3.2,2.1,.5,P.dark(C('#141516'),.4)));put(g,cy(2.1,.15,HOLE));put(B,k.part('aux',g,{zoom:5}),EX(481),EY(1225),0);bt('AUX',481,1291);bt('I/O',481,1321)}
{const g=new T.Group;put(g,rb(9.8,11.6,.35,.3,P.dark(C('#0e0f10'),.5),.08));put(g,rg(3.4,3.15,.12,EDGE),-.0,-.75,.34);put(g,cy(3.2,.05,HOLE),0,-.75,.34);put(g,cy(1,.7,NIC,{top:.7}),0,-.75,.2);put(B,k.part('charge',g,{zoom:5}),EX(628),EY(1267),0);bt('CHARGE',632,1366)}
{const g=new T.Group;put(g,rg(11.6,8.1,1.9,P.dark(C('#131415'),.45)));put(g,rg(10.2,9.6,.12,EDGE),0,0,1.88);put(g,cy(8.1,.15,HOLE));put(g,cy(7.9,1.1,P.dark(C('#1b1c1e'),.5)),0,0,.1);for(const [x,y] of [[833,1365],[845,1321],[886,1302],[928,1321],[937,1372]])put(g,cy(.85,.06,HOLE),EX(x)-EX(886),EY(y)-EY(1356),1.21);put(B,k.part('headset',g,{zoom:5}),EX(886),EY(1356),0);bt('HEADSET',710,1477);
 for(const [x,y] of [[762,1231],[1011,1480]]){put(B,rg(4.1,3.1,.35,P.dark(C('#2b2c2e'),.6)),EX(x),EY(y),0);put(B,P.torx(2.6),EX(x),EY(y),.0)}}
{const g=new T.Group;put(g,rb(15.4,8,.12,1.2,HOLE));put(g,P.fr(13.6,6.3,.5,.4,.5,NIC),0,0,0);put(g,rb(11.2,2,.35,.1,k.mat('#d9dad8',{roughness:.6})),0,-1,.05);for(let i=0;i<4;i++)put(g,bx(1.1,.7,.2,P.GOLD||NIC),-3.6+i*2.4,.4,.15);put(B,k.part('usb',g,{zoom:5}),EX(1152),EY(1250),.02);put(B,rb(3.2,2,.1,.1,HOLE),EX(1152),EY(1157),.02);bt('SW UPDATE',1154,1334)}
P.backlight(root)}
