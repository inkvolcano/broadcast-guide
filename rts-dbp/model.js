/* 3D model of the RTS DBP digital beltpack (DBP 4M, 4F, 5F).
   Scale: S = 0.06 units per mm. Body 140 x 100 mm, 67 mm deep with knobs and clip (manual p. 98).
   Shape and every position are measured from the maker's square-on photos: back and side 10.6 px/mm, front 8.55 px/mm, top and bottom 14.8 px/mm.
   Axes: the pack stands up. y = 0 is the connector end, +z the side with the knobs, -z the belt clip. Needs HDParts and DBPLCD. */
function DBPModel(k,id){
const T=k.T,S=.06,P=HDParts(k,S),{cy,bx,rb,rg,put,C}=P,V=(x,y,z)=>new T.Vector3(x*S,y*S,z*S);
const BODY=P.dark(C('#141516'),.62),GREY=P.dark(C('#262729'),.74),GREYB=P.dark(C('#4a4b4e'),.8),KEYM=P.dark(C('#0d0e0f'),.6),KNOB=P.dark(C('#0c0d0e'),.72),CLIP=P.dark(C('#17181a'),.78),MOUNT=P.dark(C('#1b1c1e'),.6),DARK=P.dark(C('#08090a'),.7),HOLE=new T.MeshBasicMaterial({color:'#020202'}),INK='#a9acae';
const NIC=k.mat('#b9bbbc',{metalness:.85,roughness:.3}),CHR=k.mat('#9a9da0',{metalness:.95,roughness:.2}),SCR=k.mat('#4a4240',{metalness:.7,roughness:.35});
const root=k.group(null,0,-70*S,0);
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},tab=(t,v)=>{if(v<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(v<=t[i][0]){const [a,b]=t[i-1],[c,d]=t[i];return b+(d-b)*(v-a)/(c-a)}return t.at(-1)[1]};
/* ---------- side outline, read from the photo of the side ---------- */
const SL=.364,YP=134.3,plane=z=>YP-SL*z,HZ=25.2;
const FL=[[0,20.6],[5,20.5],[22,20.1],[45,19.5],[60,19.8],[74,20.5],[140,20.5]],BK=[[0,-24.3],[8,-24.3],[10,-23.3],[13,-22],[28.7,-20.3],[45.7,-18.4],[58,-17.2],[69,-17],[87,-17.6],[111,-18],[116.4,-19.3],[121,-21],[126,-21.7],[129,-21.6],[135.5,-19.6],[140,-17]];
const HW=[[0,49],[6,49.2],[90,49.3],[110,49.7],[128,49.3],[140,48.2]];
const KX=33.2,KY=111;
const front=(x,y)=>{const lo=tab(FL,y),d=Math.hypot(Math.abs(x)-KX,y-KY);return lo+(HZ-lo)*Math.max(ss(110,121,y),ss(17.5,13,d),ss(32,37,Math.abs(x))*ss(91,97.5,y))};
/* one level of the body: s 0..100 = height in mm, 100..200 the head up to the slanted top, 200..201 its rounded edge, -1..0 the rounded bottom edge */
const R=2.2,lev=s=>{let y=Math.max(0,Math.min(100,s)),w=0,ins=0,dy=0;if(s>100)w=Math.min(1,(s-100)/100);if(s>200){const a=(s-200)*Math.PI/2;ins=R*(1-Math.cos(a));dy=R*Math.sin(a)}if(s<0){const a=-s*Math.PI/2;ins=1.6*(1-Math.cos(a));dy=1.6-1.6*Math.sin(a)-0;y=0}else if(s<1.6&&s>=0)y=Math.max(1.6,s);
 const Y=z=>w?100+(plane(z)-R-100)*w+dy:(s<0?dy:y),yf=Y(HZ),yb=Y(-20),hw=tab(HW,(yf+yb)/2)-ins,h=ss(90,99,yf),hb=ss(104,122,yb);
 return {Y,yf,yb,hw,ins,frx:11-7*h,frz:9-5.5*h,brx:22-10*hb,brz:14-4*hb}};
const fpt=(L,x)=>{const z=front(x,L.yf)-L.ins,e=Math.abs(x)-(L.hw-L.frx);const zz=e>0?z-L.frz*(1-Math.sqrt(Math.max(0,1-(e/L.frx)**2))):z;return [x,L.Y(zz),zz]};
const bpt=(L,x)=>{const z=tab(BK,L.yb)+L.ins,e=Math.abs(x)-(L.hw-L.brx),zz=e>0?z+L.brz*(1-Math.sqrt(Math.max(0,1-(e/L.brx)**2))):z;return [x,L.Y(zz),zz]};
/* level whose back edge lies at height y */
const blev=y=>lev(y<=100?y:100+(y-100)/(plane(-20)-R-100)*100);
const ring=L=>{const o=[],a=L.hw-L.frx,b=L.hw-L.brx,zf=front(L.hw,L.yf)-L.ins,zb=tab(BK,L.yb)+L.ins;
 for(let i=0;i<=72;i++)o.push(fpt(L,-a+2*a*i/72));for(let i=1;i<=9;i++){const t=i/9*Math.PI/2,z=zf-L.frz*(1-Math.cos(t));o.push([a+L.frx*Math.sin(t),L.Y(z),z])}
 for(let i=0;i<=11;i++){const t=i/11*Math.PI/2,z=zb+L.brz*(1-Math.sin(t));o.push([b+L.brx*Math.cos(t),L.Y(z),z])}for(let i=1;i<14;i++)o.push(bpt(L,b-2*b*i/14));for(let i=11;i>=0;i--){const t=i/11*Math.PI/2,z=zb+L.brz*(1-Math.sin(t));o.push([-b-L.brx*Math.cos(t),L.Y(z),z])}
 for(let i=9;i>=1;i--){const t=i/9*Math.PI/2,z=zf-L.frz*(1-Math.cos(t));o.push([-a-L.frx*Math.sin(t),L.Y(z),z])}return o};
const surf=(rows,mat,close)=>{const v=[],ix=[],n=rows[0].length;rows.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));for(let r=0;r<rows.length-1;r++)for(let i=0;i<(close?n:n-1);i++){const j=(i+1)%n,a=r*n+i,b=r*n+j,c=a+n,d=b+n;ix.push(a,b,c,c,b,d)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=k.mesh(g,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;return m};
const SS=[-1,-.7,-.4,-.15];for(let y=1.6;y<88;y+=3.2)SS.push(y);for(let y=88;y<100;y+=.9)SS.push(y);for(let i=0;i<=40;i++)SS.push(100+i*2.5);SS.push(200.25,200.5,200.75,201);
const rows=SS.map(s=>ring(lev(s)));
const shell=new T.Group;shell.add(surf(rows,BODY,true));
{const cap=(r)=>{const c=[0,1,2].map(q=>r.reduce((a,p)=>a+p[q],0)/r.length);return surf([r,r.map(()=>c)],BODY,true)};shell.add(cap(rows[0]),cap(rows.at(-1)))}
root.add(shell);
const line=(pts,r,m,cl,te=.1)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),!!cl,'catmullrom',te),Math.max(24,pts.length*2),r*S,6,!!cl),m);
/* ---------- lighter front panel with the waved edge ---------- */
const XR=[[6.1,29],[6.5,30.4],[7.5,31.9],[9,32.7],[10.5,33],[21.3,32.8],[27,33.4],[33.5,35],[38,36.4],[45.8,37.6],[53,37.4],[60,35.6],[66,33.8],[71.6,33],[97.3,33]];
const xr=y=>y<=97.3?tab(XR,y):Math.max(33,Math.min(47,KX+Math.sqrt(Math.max(0,13.6**2-(y-KY)**2))))*(y>117?1-.0*(y-117):1);
{const pr=[],ys=[];for(const y of [6.1,6.5,7.5,9,10.5])ys.push(y);for(let y=12;y<88;y+=1.6)ys.push(y);for(let y=88;y<100;y+=.9)ys.push(y);for(let i=0;i<=40;i++)ys.push(100+i*2.5);ys.push(200.25,200.5,200.75,201);
 const w=s=>{const L=lev(s),y=L.yf;let x=s<=100?xr(s):xr(y);if(y>116)x=Math.max(39,x);return Math.min(x,L.hw-L.frx*.45)};
 for(const s of ys){const L=lev(s),X=w(s),r=[];for(let i=0;i<=72;i++){const p=fpt(L,-X+2*X*i/72);r.push([p[0],p[1]+(s>200?.25*(s-200):0),p[2]+.3])}pr.push(r)}
 root.add(surf(pr,GREY));const lo=pr.filter((r,i)=>ys[i]<96),e=[...lo.map(r=>r[0]).reverse(),...lo.map(r=>r.at(-1))];root.add(line(e,.33,P.dark(C('#3a3c3f'),.6)))}
/* ---------- grip ribs on both sides ---------- */
for(let i=0;i<19;i++){const y=73.4-i*2.99,L=lev(y),r=ring(L),end=-9.5-i*.24;for(const q of [1,-1]){let p=r.filter(a=>a[0]*q>xr(y)+3.4&&a[2]>end);if(q<0)p=[...p.filter(a=>r.indexOf(a)>90),...p.filter(a=>r.indexOf(a)<=90)];const l=p.at(q>0?-1:0),t=[q*L.hw,y,end];q>0?p.push(t):p.unshift(t);const m=line(p,.62,BODY);root.add(m);for(const c of [p[0],p.at(-1)]){const o=k.mesh(new T.SphereGeometry(.62*S,8,6),BODY);o.position.copy(V(...c));root.add(o)}}}
/* parting line along both sides */
for(const q of [1,-1]){const sx=(y,z)=>{let b=null;for(const row of rows){for(const p of row)if(p[0]>0){const d=Math.hypot(p[1]-y,p[2]-z);if(!b||d<b[0])b=[d,p[0]]}}return b[1]},pt=[];for(let i=0;i<=8;i++)pt.push([135-4.4*i/8,-19+12*i/8]);for(let i=1;i<=8;i++)pt.push([130.6-26.6*i/8,-7+11.7*i/8]);for(let y=98;y>2;y-=6)pt.push([y,4.7]);root.add(line(pt.map(([y,z])=>[q*(sx(y,z)+.03),y,z]),.16,DARK))}
/* ---------- front: name ---------- */
const tf=(t,h,x,y,o={})=>put(root,P.text(t,h,{color:INK,...o}),x,y,front(x,y)+.42);
tf('DIGITAL BELTPACK',3.4,0,14.1,{w:600});tf('RTS',4.4,0,20.9,{w:700});
/* ---------- three buttons; the symbols are upright for the wearer, who looks down on them ---------- */
const FX=x=>(x-440)/8.55,FY=y=>140-(y-25)/8.55;
const fbtn=(pid,pts,draw)=>{const c=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]),q=pts.map(p=>[FX(p[0])-FX(c[0]),FY(p[1])-FY(c[1])]);const g=new T.Group,sc=(f)=>q.map(p=>p.map(v=>v*f));put(g,P.pl(sc(1.05).reverse(),.5,HOLE),0,0,0);g.add(P.pl(q.slice().reverse(),2.6,KEYM,.7));
 const s=k.screen(9.4*S,9.4*S,160,(G,w,h,st)=>{G.clearRect(0,0,w,h);G.save();G.translate(w/2,h/2);G.rotate(Math.PI);G.scale(w/94,h/94);G.strokeStyle=G.fillStyle=(st.leds&&st.leds[pid])||'#cfd1d2';G.lineWidth=4.6;G.lineJoin=G.lineCap='round';draw(G);G.restore()});s.material.transparent=true;put(g,s,0,0,3.36);
 put(root,g,FX(c[0]),FY(c[1]),front(FX(c[0]),FY(c[1]))-.1);k.part(pid,g,{press:1,zoom:8})};
const mir=p=>p.map(([x,y])=>[876-x,y]).reverse();const SB=[[318,323],[352,323],[385,373],[385,395],[375,407],[312,407],[301,395],[301,340]];
fbtn('sel',SB,G=>{G.strokeRect(-17,-17,34,34);G.beginPath();G.moveTo(-9,-1);G.lineTo(-1,9);G.lineTo(20,-22);G.stroke()});
fbtn('clr',mir(SB),G=>{G.beginPath();G.moveTo(-24,0);G.lineTo(-10,-16);G.lineTo(20,-16);G.lineTo(20,16);G.lineTo(-10,16);G.closePath();G.moveTo(-4,-7);G.lineTo(10,7);G.moveTo(10,-7);G.lineTo(-4,7);G.stroke()});
fbtn('call',[[390,281],[488,281],[497,292],[497,312],[450,380],[430,380],[380,312],[380,292]],G=>{G.save();G.translate(4,-2);G.rotate(.35);G.beginPath();G.moveTo(-18,16);G.lineTo(18,16);G.bezierCurveTo(10,8,14,-20,0,-22);G.bezierCurveTo(-14,-20,-10,8,-18,16);G.moveTo(-6,21);G.arc(0,17,7,2.6,.5,true);G.stroke();G.restore();G.lineWidth=3.6;for(const r of [22,31]){G.beginPath();G.arc(0,2,r,2.5,3.7);G.stroke()}});
/* ---------- two volume knobs (press and turn) ---------- */
for(const q of [1,-1]){const g=new T.Group,n=24,pr=[[0,0],[10.9,0],[10.9,4.2],[10.6,5.2],[9.2,6.1],[7.9,6.3]].map(p=>new T.Vector2(p[0]*S,p[1]*S)),b=k.mesh(new T.LatheGeometry(pr,72),KNOB);b.rotation.x=Math.PI/2;b.material=b.material.clone();b.material.side=T.DoubleSide;g.add(b);
 for(let i=0;i<n;i++){const a=i/n*6.2832,h=new T.Group;put(h,bx(.55,.6,5,HOLE),10.75,0,2.6);const t=bx(2.2,.45,.5,HOLE);t.rotation.y=.62;put(h,t,9.9,0,5.65);h.rotation.z=a;g.add(h)}
 const dm=[];for(let i=0;i<=8;i++)dm.push(new T.Vector2(7.9*S*i/8,(6.3+.8*(1-(i/8)**2))*S));const d=k.mesh(new T.LatheGeometry(dm,56),P.dark(C('#3b3d40'),.6));d.rotation.x=Math.PI/2;d.material=d.material.clone();d.material.side=T.DoubleSide;g.add(d);
 put(root,cy(11.5,.12,HOLE),q*KX,KY,HZ+.28);put(root,k.part(q>0?'volac':'volbd',g,{turn:1,press:1,zoom:7}),q*KX,KY,HZ+.3)}
/* ---------- slanted top: talk keys and display. Local x = right and y = up as the wearer sees it ---------- */
const TG=new T.Group;{const c=1/Math.hypot(1,SL),s=SL*c;TG.matrixAutoUpdate=true;TG.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,-s,c),new T.Vector3(0,c,s)));put(root,TG,0,YP,0)}
const tx=x=>(x-745)/14.85,ty=y=>(HZ-(y-100)/14.85)/.94;
{const h=[[165,108],[168,122],[150,146],[118,172],[100,205],[93,250],[93,610],[100,645],[118,667],[145,676]],a=h.map(([x,y])=>[tx(x),ty(y)]),o=[...a,...a.map(([x,y])=>[-x,y]).reverse()];TG.add(P.pl(o,.3,GREY,.1));put(TG,P.flat(new T.Group),0,0,0);
 const e=line([...a.slice(1),...a.slice(1).map(([x,y])=>[-x,y]).reverse()].map(p=>[...p,.42]),.3,P.dark(C('#3a3c3f'),.6));TG.add(e)}
const KP=[[275,175],[440,175],[450,185],[450,262],[290,378],[135,378],[127,370],[127,270]],flipY=p=>p.map(([x,y])=>[x,820-y]).reverse(),flipX=p=>p.map(([x,y])=>[1490-x,y]).reverse();
[['A',KP],['B',flipX(KP)],['C',flipY(KP)],['D',flipX(flipY(KP))]].forEach(([n,p],i)=>{const q=p.map(([x,y])=>[tx(x),ty(y)]),c=[(Math.min(...q.map(a=>a[0]))+Math.max(...q.map(a=>a[0])))/2,(Math.min(...q.map(a=>a[1]))+Math.max(...q.map(a=>a[1])))/2],l=q.map(a=>[a[0]-c[0],a[1]-c[1]]),ccw=l.reduce((s,a,j)=>{const b=l[(j+1)%l.length];return s+a[0]*b[1]-b[0]*a[1]},0)>0?l:l.slice().reverse(),g=new T.Group;
 g.add(P.pl(ccw.map(a=>a.map(v=>v*1.04)),.45,HOLE));g.add(P.pl(ccw,1.7,KEYM,.65));const s=k.screen(9*S,9*S,140,(G,w,h,st)=>{G.clearRect(0,0,w,h);G.fillStyle=(st.leds&&st.leds[n])||'#ffffff';G.font=`700 ${h*.78}px "Open Sans","DejaVu Sans",Barlow,sans-serif`;G.textAlign='center';G.textBaseline='middle';G.fillText(n,w/2,h*.54)});s.material.transparent=true;put(g,s,0,-.3,2.42);
 put(TG,g,c[0],c[1],.3);k.part('keys',g,{press:1,zoom:9})});
{const cx0=0,yy=ty(410),g=new T.Group;put(TG,P.fr(540/14.85,460/14.85/.94,.9,1.6,2.6,GREY),cx0,yy,.3);put(TG,rb(37.4-3,460/14.85/.94-3,.2,1.6,P.dark(C('#1d1e20'),.7)),0,yy,.25);
 put(g,rb(29.7,28.7,.35,1,P.dark(C('#030303'),.2)),0,0,0);const s0=DBPLCD.start();put(g,k.screen(27.72*S,27.72*S,720,(G,w,h,st)=>DBPLCD.draw(G,w,h,st&&st.t?st:s0)),0,0,.42);put(TG,k.part('display',g,{zoom:5.5}),0,ty(423),.3)}
/* ---------- back ---------- */
const BF=new T.Group;BF.rotation.y=Math.PI;root.add(BF);   // local x runs to the right when you look at the back
{const w=[[8.6,24],[9.2,30],[11,35],[14,38.7],[18,41.3],[22,42.5],[26.6,43],[86,42.6],[90,41.5],[94,36],[98,31],[103,26.5],[108,21.5],[111,16]],p=[];for(let i=0;i<=60;i++){const y=8.6+(111-8.6)*(i<14?(i/14)**1.6*.18:.18+.82*(i-14)/46),L=blev(y),X=tab(w,y),r=[];for(let j=0;j<=40;j++){const a=bpt(L,-X+2*X*j/40);r.push([a[0],y,a[2]-.3])}p.push(r)}
 const low=p.filter(r=>r[0][1]<88);root.add(surf(p,P.dark(C('#26272a'),.7)));root.add(line([...low.map(r=>r[0]).reverse(),...low.map(r=>r.at(-1))],.3,P.dark(C('#34363a'),.6)))}
const bz=(x,y)=>-bpt(blev(y),x)[2];
{const L=rr=>rr;const pts=P.rr(51.2,21,1,0,20.9,3).map(([x,y])=>[-x,y,bpt(lev(y),x)[2]-.34]);pts.push(pts[0]);const m=line(pts,.13,P.dark(C('#18191b'),.7));root.add(k.part('label',m,{zoom:9}))}
/* recess with a fastener in the head */
put(BF,k.part('fastener',(()=>{const g=new T.Group;put(g,rb(27,16,.5,1.4,P.dark(C('#1a1b1d'),.7)));put(g,rg(3.1,2.3,.5,DARK),0,.3,.4);put(g,cy(1.7,.6,DARK),0,.3,.3);return g})(),{zoom:7}),0,126.3,bz(0,126.3)-.42);
/* clip track (mount) with two screws */
{const oct=(w,h,c)=>[[-w+c,-h],[w-c,-h],[w,-h+c],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c],[-w,-h+c]],g=new T.Group,zb=17.5;put(g,P.pl(oct(23.6,14.9,10),5,MOUNT,.7),0,0,0);put(g,rb(15.6,26,3.4,.6,DARK),0,0,5.4);
 for(const q of [1,-1]){const h=new T.Group;h.add(cy(5.8,7,MOUNT));put(h,rg(5.8,4.3,.5,DARK),0,0,7);put(h,cy(3.3,.9,SCR,{top:2.6}),0,0,7);put(h,bx(2.4,.6,.1,HOLE),0,0,7.9);put(h,bx(.6,2.4,.1,HOLE),0,0,7.9);put(g,h,q*19.2,.4,-.6)}
 put(BF,k.part('track',g,{zoom:8}),0,94.2,zb)}
/* belt clip: side outline from the photo, 25 mm wide */
{const a=[[1060,365],[1075,347],[1105,347],[1165,470],[1150,600],[1131,642],[1131,1220],[1172,1220],[1172,1203],[1188,1203],[1188,1260],[1095,1260],[1078,1242],[1078,640],[1060,520]].map(([x,y])=>[-(x-1430)/10.6,140-y/10.6]),cc=a.reduce((s,p,i)=>{const q=a[(i+1)%a.length];return s+p[0]*q[1]-q[0]*p[1]},0)>0?a:a.slice().reverse();
 const g=new T.Group,m=P.pl(cc,23.4,CLIP,.8),h=new T.Group;h.rotation.y=-Math.PI/2;h.add(m);put(g,h,11.7,0,0);
 // in the group x is depth away from the back; pin of the hinge
 const pin=cy(1.1,25.2,MOUNT);pin.rotation.y=Math.PI/2;put(g,pin,-12.6,140-480/10.6,(1430-1117)/10.6);put(BF,k.part('clip',g,{zoom:12}),0,0,0)}
/* D-rings (lanyard loops) in round pockets at the corners */
for(const q of [1,-1]){const g=new T.Group,u=new T.Group;g.add(u);const out=[];for(let i=-60;i<=240;i+=10){const a=(i-90)*Math.PI/180;out.push([Math.cos(a)*10.4,Math.sin(a)*9.7])}
 put(u,cy(11.2,1.2,DARK),0,0,-1.2);put(u,cy(4.3,.7,MOUNT),.4,0,0);
 const D=[[-8.2,-7.6],[-9.4,-5],[-9.6,0],[-9.4,5],[-8.2,7.6],[-3,9.6],[3,9.4],[7.6,6.8],[10,2.4],[10,-2.4],[7.6,-6.8],[3,-9.4],[-3,-9.6]];u.add(line(D.map(([x,y])=>[x,y,1.4]),1,CHR,true,.5));
 put(u,rb(5.6,9.6,2.6,.7,k.mat('#85888a',{metalness:.6,roughness:.4})),-11,-.4,.2);u.rotation.y=q>0?.42:-.42;if(q<0)u.children.forEach(o=>{});u.scale.x=q;put(BF,k.part('lanyard',g,{zoom:7}),q*35.8,98.4,bz(35.8,98.4)+1.2)}
/* door over the USB port. Seen from the back it is left of the clip */
{const g=new T.Group;put(g,rb(14.7,23.7,.8,.4,P.dark(C('#151618'),.6),.15));const t=[];for(let i=0;i<=16;i++){const a=Math.PI+i/16*Math.PI;t.push([Math.cos(a)*4.4,Math.sin(a)*3.1])}put(g,P.pl(t,1.3,P.dark(C('#1a1b1d'),.7)),0,-11.8,-.4);
 const m=P.dark(C('#33363a'),.6),l=(p,r=.22)=>g.add(line(p.map(([x,y])=>[x,y,.85]),r,m));l([[0,-6],[0,6.4]]);l([[0,-3.2],[1.6,-1.2],[1.6,1.4]]);l([[0,-1.6],[-1.6,.2],[-1.6,2.4]]);put(g,cy(.8,.12,m),0,-6.3,.85);put(g,rb(1.5,1.5,.12,.1,m),1.6,1.9,.85);put(g,cy(.8,.12,m),-1.6,2.8,.85);put(g,P.pl([[-1,6],[1,6],[0,8]],.12,m),0,0,.85);
 g.rotation.x=-.07;put(BF,k.part('usb',g,{zoom:6}),-21,61.5,bz(21,61.5)+.25)}
/* ---------- connector end. Local x right, y towards the knobs ---------- */
const B=k.group(null,0,0,0);root.add(B);B.rotation.x=Math.PI/2;const X=x=>(x-745)/14.75,Y=y=>HZ-(y-1100)/14.75;
{const p=[],arc=(cx,cyy,rx,ry,a)=>{for(let i=0;i<=10;i++){const t=(a+i*9)*Math.PI/180;p.push([X(cx+Math.cos(t)*rx),Y(cyy-Math.sin(t)*ry)])}};arc(1250,1375,160,145,0);arc(240,1375,160,145,90);arc(290,1590,210,200,180);arc(1200,1590,210,200,270);put(B,P.pl(p,.5,GREYB,.2),0,0,-.1);put(B,line([...p].map(a=>[...a,.4]),.3,P.dark(C('#3a3c3f'),.6),true),0,0,0)}
const bt=(t,h,x,y,o={})=>put(B,P.text(t,h,{color:INK,...o}),X(x),Y(y),.5);
bt('PoE OUT',2.3,304,1307);bt('PoE IN',2.3,684,1307);bt('HEADSET',2.3,1062,1307);bt('AUX',2.3,1305,1466);bt('OMNEO',2.5,493,1274,{w:700});
{const m=P.ink(INK),b=(x,y,w,h)=>put(B,P.flat(bx(w/14.75,h/14.75,.05,m)),X(x),Y(y),.46);b(282,1273,170,7);b(200,1285,7,28);b(707,1273,170,7);b(790,1285,7,28)}
const torx=()=>{const g=new T.Group;g.add(cy(2.5,.6,P.dark(C('#17181a'),.4)));put(g,cy(1.3,.1,HOLE,{seg:6}),0,0,.6);return g};
const jackBase=(m)=>{const g=new T.Group;for(const q of [1,-1])put(g,torx(),-10.05*q,10.05*q,.4);return g};
const latch=()=>{const g=new T.Group;put(g,P.pl([[-3.3,-10.4],[3.3,-10.4],[4.9,-11.7],[4.9,-15.4],[3.7,-16.8],[-3.7,-16.8],[-4.9,-15.4],[-4.9,-11.7]].reverse(),1.4,NIC,.35),0,0,.5);put(g,P.text('PUSH',1.7,{color:'#7c8082'}),0,-13.7,2.3);return g};
const ether=()=>{const g=jackBase();put(g,rg(11.5,10,2,NIC),0,0,.3);put(g,rg(10,9,1.4,DARK),0,0,.3);put(g,cy(9.4,.4,HOLE),0,0,.2);
 const op=[[-6.1,-3.9],[6.1,-3.9],[6.1,3],[3.4,3],[3.4,4.8],[1.8,4.8],[1.8,6.5],[-1.8,6.5],[-1.8,4.8],[-3.4,4.8],[-3.4,3],[-6.1,3]],c=[];for(let i=0;i<48;i++){const a=i/48*6.2832;c.push([Math.cos(a)*8.9,Math.sin(a)*8.9])}put(g,P.holed(P.shape(c),[op.slice().reverse()],.6,P.dark(C('#1d1f21'),.5),.1),0,0,.5);
 for(let i=0;i<8;i++){put(g,bx(.38,3.2,.3,P.GOLD),-3.5+i,-2.1,.45)}for(let i=0;i<7;i++)put(g,bx(.38,1.9,.25,P.GOLD),-3+i,3.9,.45);for(const x of [-6.6,6.6])put(g,bx(1.2,2,.5,NIC),x,-1,.8);put(g,latch());return g};
put(B,k.part('poeout',ether(),{zoom:5}),X(305),Y(1502),.1);put(B,k.part('poein',ether(),{zoom:5}),X(684),Y(1502),.1);
{const g=jackBase(),pat=n=>n==5?[[-4.3,-1],[-3.4,2.6],[0,4.1],[3.3,2.6],[4.1,-1.6]]:[[-4.1,-.2],[-1.9,3.6],[2,3.1],[4.1,-.9]],male=id=='m4';put(g,rg(11.6,9.2,1.7,P.dark(C('#17181a'),.45)),0,0,.3);put(g,cy(9.2,.3,HOLE),0,0,.2);
 if(male){for(const p of pat(4))put(g,cy(1.1,2,NIC,{top:.8}),p[0],p[1],.3);put(g,bx(4.4,1,1.6,P.dark(C('#17181a'),.45)),0,8.4,.3)}
 else{put(g,cy(8,1.2,P.dark(C('#1d1f21'),.5)),0,0,.3);for(const p of pat(id=='f5'?5:4))put(g,cy(id=='f5'?.7:1,.05,HOLE),p[0],p[1],1.5);put(g,latch())}
 put(B,k.part('headset',g,{zoom:5}),X(1063),Y(1502),.1)}
{const g=new T.Group;put(g,cy(5.4,.5,P.dark(C('#222427'),.6)));put(g,rg(3.6,2.6,.7,P.dark(C('#2f3235'),.45)),0,0,.4);put(g,cy(2.6,.1,HOLE),0,0,.5);put(g,rg(2.1,1.6,.2,P.GOLD),0,0,.55);put(B,k.part('aux35',g,{zoom:4.5}),X(1303),Y(1352),.2)}
P.backlight(root)}
