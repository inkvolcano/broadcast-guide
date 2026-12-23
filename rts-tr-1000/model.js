/* 3D model of the RTS TR-1000 (NOMAD) wireless beltpack, with the 5-pin female, 4-pin female or 4-pin male headset connector.
   Scale: S = 0.06 units per mm. 143 x 99 x 55 mm (manual p. 210). Shape and positions are measured from figures 2.5 and 2.6 (p. 23, 24):
   front 8.70, back 8.57, top 8.80, bottom 8.34 and side 8.43 px/mm; colours and the seams at the sides from the maker's photos.
   Axes: the pack stands up. y = 0 is the connector end, +z the side with the knobs, -z the belt clip. Needs HDParts and TRLCD. */
function TRModel(k,id){
const T=k.T,S=.06,P=HDParts(k,S),{cy,bx,rb,rg,put,C}=P,V=(x,y,z)=>new T.Vector3(x*S,y*S,z*S);
const BODY=P.dark(C('#161718'),.72),GREY=P.dark(C('#242525'),.7),KEYM=P.dark(C('#0d0e0f'),.6),KNOB=P.dark(C('#0c0d0e'),.72),CLIP=P.dark(C('#17181a'),.78),MOUNT=P.dark(C('#1b1c1e'),.6),DARK=P.dark(C('#08090a'),.7),PIPE=P.dark(C('#303234'),.5),EDGE=P.dark(C('#35373a'),.6),HOLE=new T.MeshBasicMaterial({color:'#020202'}),INK='#b9bbbc';
const NIC=k.mat('#b9bbbc',{metalness:.85,roughness:.3}),CHR=k.mat('#9a9da0',{metalness:.95,roughness:.2}),SCR=k.mat('#4a4240',{metalness:.7,roughness:.35});
const root=k.group(null,0,-71.5*S,0);
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},tab=(t,v)=>{if(v<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(v<=t[i][0]){const [a,b]=t[i-1],[c,d]=t[i];return b+(d-b)*(v-a)/(c-a)}return t.at(-1)[1]};
/* ---------- side outline, read from the drawing of the side (p. 24) ---------- */
const SL=.38,YP=137.2,plane=z=>YP-SL*z,HZ=27.2;
const FL=[[0,21],[4,22.4],[28,21.8],[41,20.6],[51.5,20.3],[63,20.6],[74,21.4],[82,22.1],[93,22.5],[105,22.9],[111,24],[117,25.6],[122,26.8],[125,27.2]],BK=[[0,-18],[3,-19.3],[82,-19.3],[108,-22.7],[131,-21.5],[139,-19],[143,-17]];
const HW=[[0,42.4],[4,43.4],[6,43.9],[82,44],[84,44.2],[109,48.4],[132,49.6],[143,49]];
const KX=31.9,KY=113.3;
const front=(x,y)=>{const lo=tab(FL,y)-3*ss(33,44,Math.abs(x))*ss(28,46,y)*ss(76,60,y),dx=Math.abs(x)-KX,d=Math.hypot(dx>0?dx*.45:dx,y-KY);return lo+(HZ-lo)*Math.max(ss(119,125,y),ss(20.5,14.6,d))};
/* one level of the body: s 0..100 = height in mm, 100..200 the head up to the slanted top, 200..201 its rounded edge, -1..0 the rounded bottom edge */
const R=2.2,lev=s=>{let y=Math.max(0,Math.min(100,s)),w=0,ins=0,dy=0;if(s>100)w=Math.min(1,(s-100)/100);if(s>200){const a=(s-200)*Math.PI/2;ins=R*(1-Math.cos(a));dy=R*Math.sin(a)}if(s<0){const a=-s*Math.PI/2;ins=1.6*(1-Math.cos(a));dy=1.6-1.6*Math.sin(a)-0;y=0}else if(s<1.6&&s>=0)y=Math.max(1.6,s);
 const Y=z=>w?100+(plane(z)-R-100)*w+dy:(s<0?dy:y),yf=Y(HZ),yb=Y(-20),hw=tab(HW,(yf+yb)/2)-ins,h=ss(90,99,yf),hb=ss(104,122,yb);
 return {Y,yf,yb,hw,ins,frx:9-6.4*h,frz:8-5.6*h,brx:11-2*hb,brz:10-2*hb}};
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
const XR=[[7.7,26],[8,28.5],[9,29.9],[11.7,30.5],[23.8,30.5],[27.2,30.7],[33,33],[38.7,35.5],[45.6,36.9],[52.5,37.4],[61.7,36.7],[68.6,34.5],[73.2,32.5],[80.1,31.3],[99.7,31.8]];
const xr=y=>y<=99.7?tab(XR,y):Math.max(31.8,Math.min(44,KX+Math.sqrt(Math.max(0,13.2**2-(y-KY)**2))))*(y>117?1-.0*(y-117):1);
{const pr=[],ys=[];for(const y of [7.7,8,9,10.3,11.7])ys.push(y);for(let y=13.2;y<88;y+=1.6)ys.push(y);for(let y=88;y<100;y+=.9)ys.push(y);for(let i=0;i<=40;i++)ys.push(100+i*2.5);ys.push(200.25,200.5,200.75,201);
 const w=s=>{const L=lev(s),y=L.yf;let x=s<=100?xr(s):xr(y);if(y>119)x=Math.max(39.5,x);return Math.min(x,L.hw-L.frx*.45)};
 for(const s of ys){const L=lev(s),X=w(s),r=[];for(let i=0;i<=72;i++){const p=fpt(L,-X+2*X*i/72);r.push([p[0],p[1]+(s>200?.25*(s-200):0),p[2]+.3])}pr.push(r)}
 root.add(surf(pr,GREY));const lo=pr.filter((r,i)=>ys[i]<96),e=[...lo.map(r=>r[0]).reverse(),...lo.map(r=>r.at(-1))];root.add(line(e,.33,P.dark(C('#3a3c3f'),.6)))}

/* ---------- 15 grip ribs on both sides, front ends and back ends as in the drawings ---------- */
const RF=[35.5,36.4,37.9,38.9,39.7,40.3,40.7,40.9,40.7,40.5,40,39.3,38.2,36.9,35.5],RB=[[33.4,33.4],[32.7,32.7],[31.7,31.6],[30.5,30.6],[29.4,29.5],[28.4,28.4],[27.2,27.2],[26.1,26.1],[25.1,25.2],[24.2,24.2],[36.9,22.9],[36.9,21.8],[36.9,20.8],[36.9,20],[36.9,20]];
for(let i=0;i<15;i++){const y=73.9-i*2.99,r=ring(lev(y));for(const q of [1,-1]){/* q = +1 is the wearer's left: the side with key A */const eb=RB[i][q>0?0:1];let p=r.filter(a=>a[0]*q>0&&(a[2]>0?a[0]*q>=RF[i]:a[0]*q>=eb));if(q<0)p=[...p.filter(a=>r.indexOf(a)>90),...p.filter(a=>r.indexOf(a)<=90)];const m=line(p,.62,BODY);root.add(m);for(const c of [p[0],p.at(-1)]){const o=k.mesh(new T.SphereGeometry(.62*S,8,6),BODY);o.position.copy(V(...c));root.add(o)}}}
/* x of the side at a height and depth */
const sx=(y,z)=>{let b=null;for(const row of rows)for(const p of row)if(p[0]>0){const d=Math.hypot(p[1]-y,p[2]-z);if(!b||d<b[0])b=[d,p[0]]}return b[1]};
const SY=x=>143-(x-78)/8.43,SZ=y=>(337-y)/8.43;
/* seams along both sides: the parting line, and the edge of the battery round the lanyard loop */
const sideline=(q,pts,r=.2,cl)=>line((cl?[...pts]:pts).map(([x,y])=>[q*(sx(SY(x),SZ(y))+.12),SY(x),SZ(y)]),r,DARK,cl,.05);
const dense=(pts,n=6)=>pts.flatMap((p,i)=>i==pts.length-1?[p]:Array.from({length:n},(_,j)=>[p[0]+(pts[i+1][0]-p[0])*j/n,p[1]+(pts[i+1][1]-p[1])*j/n]));
for(const q of [1,-1]){root.add(sideline(q,dense([[1278,338],[900,338],[600,338],[378,338],[250,338],[232,342],[157,388]])));root.add(sideline(q,dense([[378,342],[378,468],[204,470],[192,478],[182,494]])));
 /* lanyard loop: a frame with two openings and the bar between them */
 const g=new T.Group,mx=x=>(295-x)/8.43,mz=y=>(402-y)/8.43,hp=(p,m,h)=>P.pl((q>0?p:p.map(([a,b])=>[-a,b]).reverse()),h,m,.3),fr=[[222,392],[226,370],[246,353],[370,353],[370,450],[246,450],[226,434],[222,414]],c=p=>{const l=p.map(([x,y])=>[mz(y),mx(x)]),s=l.reduce((t,a,i)=>{const b=l[(i+1)%l.length];return t+a[0]*b[1]-b[0]*a[1]},0);return s>0?l:l.reverse()};
 g.add(hp(c(fr),P.dark(C('#1c1d1f'),.7),.9));for(const h of [[[234,390],[238,374],[250,364],[289,364],[289,439],[250,439],[238,428],[234,414]],[[320,378],[334,364],[364,364],[364,439],[334,439],[320,426]]]){const e=c(h);const o=hp(e,HOLE,.05);put(g,o,0,0,.93);const l=(q>0?e:e.map(([a,b])=>[-a,b]));g.add(line(l.map(p=>[...p,.95]),.28,EDGE,true,.1))}
 g.rotation.set(0,q*Math.PI/2,0,'YXZ');const h=new T.Group;h.add(g);h.rotation.z=-q*Math.atan((49.2-46.4)/18);put(root,k.part('lanyard',h,{zoom:7}),q*(sx(SY(295),SZ(402))-.25),SY(295),SZ(402));
 /* light grey slot at the connector end */
 {const u=new T.Group,yy=(SY(1050)+2.2)/2,L=SY(1050)-2.2;put(u,rb(4.9,L,.35,2.4,EDGE,.12));put(u,rb(3.2,L-1.6,.3,1.5,PIPE,.1),0,-.3,.15);put(u,bx(3.2,.35,.1,DARK),0,-L/2+4.6,.5);u.rotation.y=q*Math.PI/2;put(root,k.part('slot',u,{zoom:8}),q*43.72,yy,SZ(382))}}
/* ---------- front: names, speaker slots, small hole, colour bar ---------- */
const FX=x=>(x-505)/8.7,FY=y=>143-(y-53)/8.7,tf=(t,h,x,y,o={})=>put(root,P.text(t,h,{color:INK,...o}),x,y,front(x,y)+.42);
tf('NOMAD WIRELESS INTERCOM',3.1,0,16.2,{w:600});tf('RTS',4.6,0,21.8,{w:700});
{const g=new T.Group;for(const [a,b,c,d] of [[446,590,419,705],[494,575,456,730],[538,578,476,835],[557,682,520,838],[596,708,568,823]]){const x0=(FX(a)+FX(c))/2,y0=(FY(b)+FY(d))/2,dx=FX(c)-FX(a),dy=FY(d)-FY(b),L=Math.hypot(dx,dy)+1.9,t=Math.atan2(dx,-dy),s=rb(1.9,L,.12,.95,HOLE,.02),u=new T.Group;u.add(s);put(u,rb(2.5,L+.6,.06,1.25,DARK,.01));const n=Math.max(3,Math.round(L/5.3));for(let i=1;i<n;i++)put(u,bx(1.9,.55,.06,P.dark(C('#1c1d1f'),.6)),0,-L/2+L*i/n,.12);u.rotation.z=t;put(g,u,x0,y0,front(x0,y0)-front(0,58)+0);}
 put(root,k.part('speaker',g,{zoom:9}),0,0,front(0,58)+.36)}
{const x=FX(207),y=FY(1049),g=new T.Group;put(g,rg(2.2,1.7,.3,EDGE));put(g,cy(1.75,.2,HOLE));put(root,k.part('fronthole',g,{zoom:6}),x,y,front(x,y)+.1)}
{const y=FY(253),a=Math.atan2(front(0,y+2)-front(0,y-2),4),g=new T.Group;g.add(rb(37,3.9,.5,.5,DARK,.1));put(g,rb(36.2,3.2,.7,.4,P.dark(C('#101112'),.6),.2),0,0,.2);g.rotation.x=-a;put(root,k.part('colorbar',g,{zoom:7}),0,y,front(0,y)+.3)}
/* ---------- three buttons; the symbols are upright for the wearer, who looks down on them ---------- */
const fbtn=(pid,pts,draw)=>{const c=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]),q=pts.map(p=>[FX(p[0])-FX(c[0]),FY(p[1])-FY(c[1])]);const g=new T.Group,sc=(f)=>q.map(p=>p.map(v=>v*f));put(g,P.pl(sc(1.05).reverse(),.5,HOLE),0,0,0);g.add(P.pl(q.slice().reverse(),2.2,KEYM,.8));
 const s=k.screen(8.6*S,8.6*S,160,(G,w,h,st)=>{G.clearRect(0,0,w,h);G.save();G.translate(w/2,h/2);G.rotate(Math.PI);G.scale(w/94,h/94);G.strokeStyle=G.fillStyle=(st.leds&&st.leds[pid])||'#cfd1d2';G.lineWidth=4.6;G.lineJoin=G.lineCap='round';draw(G);G.restore()});s.material.transparent=true;put(g,s,0,0,3.12);
 put(root,g,FX(c[0]),FY(c[1]),front(FX(c[0]),FY(c[1]))-.1);k.part(pid,g,{press:1,zoom:8})};
fbtn('sel',[[385,358],[427,358],[456,403],[456,430],[440,447],[388,447],[367,430],[367,374]],G=>{G.strokeRect(-17,-17,34,34);G.beginPath();G.moveTo(-9,-1);G.lineTo(-1,9);G.lineTo(20,-22);G.stroke()});
fbtn('clr',[[587,358],[629,358],[647,374],[647,430],[626,447],[574,447],[558,430],[558,403]],G=>{G.beginPath();G.moveTo(-24,0);G.lineTo(-10,-16);G.lineTo(20,-16);G.lineTo(20,16);G.lineTo(-10,16);G.closePath();G.moveTo(-4,-7);G.lineTo(10,7);G.moveTo(10,-7);G.lineTo(-4,7);G.stroke()});
fbtn('call',[[462,315],[552,315],[568,330],[568,346],[519,416],[508,421],[496,416],[446,346],[446,330]],G=>{G.save();G.translate(4,-2);G.rotate(.35);G.beginPath();G.moveTo(-18,16);G.lineTo(18,16);G.bezierCurveTo(10,8,14,-20,0,-22);G.bezierCurveTo(-14,-20,-10,8,-18,16);G.moveTo(-6,21);G.arc(0,17,7,2.6,.5,true);G.stroke();G.restore();G.lineWidth=3.6;for(const r of [22,31]){G.beginPath();G.arc(0,2,r,2.5,3.7);G.stroke()}});
/* ---------- two volume knobs (press and turn) ---------- */
for(const q of [1,-1]){const g=new T.Group,n=18,pr=[[0,0],[11.4,0],[11.6,2],[11.2,4.2],[10.2,5.4],[8.4,6.1],[7.8,6.1]].map(p=>new T.Vector2(p[0]*S,p[1]*S)),b=k.mesh(new T.LatheGeometry(pr,72),KNOB);b.rotation.x=Math.PI/2;b.material=b.material.clone();b.material.side=T.DoubleSide;g.add(b);
 for(let i=0;i<n;i++){const h=new T.Group;put(h,bx(.55,1.3,3.8,HOLE),11.35,0,2.2);const t=bx(2.4,1.2,.5,HOLE);t.rotation.y=.62;put(h,t,10.1,0,5.2);h.rotation.z=i/n*6.2832;g.add(h)}
 const dm=[];for(let i=0;i<=8;i++)dm.push(new T.Vector2(7.8*S*i/8,(6.15+.5*(1-(i/8)**2))*S));const d=k.mesh(new T.LatheGeometry(dm,56),P.dark(C('#242628'),.6));d.rotation.x=Math.PI/2;d.material=d.material.clone();d.material.side=T.DoubleSide;g.add(d);
 put(root,cy(12.2,.12,HOLE),q*KX,KY,HZ+.28);put(root,k.part(q>0?'volac':'volbd',g,{turn:1,press:1,zoom:7}),q*KX,KY,HZ+.3)}
/* ---------- slanted top: talk keys and display. Local x = right and y = up as the wearer sees it ---------- */
const TG=new T.Group,cs=1/Math.hypot(1,SL);{const c=cs,s=SL*c;TG.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,-s,c),new T.Vector3(0,c,s)));put(root,TG,0,YP,0)}
const tx=x=>(x-499)/8.8,ty=y=>(HZ-(y-110)/8.8)/cs;
{const h=[[165,118],[166,132],[158,152],[136,170],[124,196],[122,240],[122,380],[128,412],[146,434],[172,445]],a=h.map(([x,y])=>[tx(x),ty(y)]),o=[...a,...a.map(([x,y])=>[-x,y]).reverse()];TG.add(P.pl(o,.35,GREY,.1));TG.add(line([...a,...a.map(([x,y])=>[-x,y]).reverse()].map(p=>[...p,.42]),.3,EDGE))}
const KP=[[222,152],[318,152],[325,158],[325,210],[232,272],[140,272],[135,266],[135,212]],flipY=p=>p.map(([x,y])=>[x,582-y]).reverse(),flipX=p=>p.map(([x,y])=>[998-x,y]).reverse();
[['A',KP],['B',flipX(KP)],['C',flipY(KP)],['D',flipX(flipY(KP))]].forEach(([n,p])=>{const q=p.map(([x,y])=>[tx(x),ty(y)]),c=[(Math.min(...q.map(a=>a[0]))+Math.max(...q.map(a=>a[0])))/2,(Math.min(...q.map(a=>a[1]))+Math.max(...q.map(a=>a[1])))/2],l=q.map(a=>[a[0]-c[0],a[1]-c[1]]),ccw=l.reduce((s,a,j)=>{const b=l[(j+1)%l.length];return s+a[0]*b[1]-b[0]*a[1]},0)>0?l:l.slice().reverse(),g=new T.Group;
 g.add(P.pl(ccw.map(a=>a.map(v=>v*1.04)),.45,HOLE));g.add(P.pl(ccw,1.9,KEYM,.8));const s=k.screen(7.4*S,7.4*S,140,(G,w,h,st)=>{G.clearRect(0,0,w,h);G.fillStyle=(st.leds&&st.leds[n])||'#ffffff';G.font=`700 ${h*.78}px "Open Sans","DejaVu Sans",Barlow,sans-serif`;G.textAlign='center';G.textBaseline='middle';G.fillText(n,w/2,h*.54)});s.material.transparent=true;put(g,s,0,0,2.8);
 put(TG,g,c[0],c[1],.3);k.part('keys',g,{press:1,zoom:9})});
{const g=new T.Group,yy=ty(291),w=345/8.8,h=298/8.8/cs;put(TG,P.fr(w,h,2.4,1.9,2.6,GREY),0,yy,.3);put(TG,rb(w-4,h-4,.2,1.4,P.dark(C('#151617'),.7)),0,yy,.35);put(g,rb(30.6,29.6,.35,.8,P.dark(C('#030303'),.2)));const s0=TRLCD.start();put(g,k.screen(27.7*S,27.7*S,720,(G,w,h,st)=>TRLCD.draw(G,w,h,st&&st.t?st:s0)),0,0,.42);put(TG,k.part('display',g,{zoom:5.5}),0,ty(300),.5)}
/* ---------- back. Local x runs to the right when you look at the back ---------- */
const BF=new T.Group;BF.rotation.y=Math.PI;root.add(BF);const BX=x=>(x-474)/8.57,BY=y=>143-(y-72)/8.57,bz=(x,y)=>-bpt(blev(y),x)[2];
/* shield-shaped field with the clip */
{const w=[[29.1,7],[29.4,12],[31,15.4],[36,19.5],[45,23],[57,27],[63,28.4],[68,28.8],[127,28.8],[131.5,28.6]],p=[];for(let i=0;i<=54;i++){const y=29.1+(127.5-29.1)*(i<12?(i/12)**1.6*.12:.12+.88*(i-12)/42),L=blev(y),X=tab(w,y),r=[];for(let j=0;j<=36;j++){const a=bpt(L,-X+2*X*j/36);r.push([a[0],y,a[2]-.3])}p.push(r)}
 root.add(surf(p,P.dark(C('#1d1e20'),.72)));root.add(line([...p.map(r=>r[0]).reverse(),...p.map(r=>r.at(-1))],.35,EDGE))}
/* clip mount with its two screws */
{const oct=(w,h,c)=>[[-w+c,-h],[w-c,-h],[w,-h+c],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c],[-w,-h+c]],g=new T.Group,yy=BY(296),zb=bz(0,yy);g.add(P.pl(oct(25.6,14.4,11),1.5,MOUNT,.5));put(g,rb(24,18,4.6,.8,DARK),0,2,1);
 for(const q of [1,-1]){const h=new T.Group;h.add(cy(4.7,2.4,MOUNT));put(h,rg(4.7,3.9,.4,DARK),0,0,2.3);put(h,cy(3.2,.7,P.dark(C('#2a2b2d'),.35),{top:2.7}),0,0,2.3);put(h,bx(2.4,.6,.1,HOLE),0,0,3);put(h,bx(.6,2.4,.1,HOLE),0,0,3);put(g,h,q*19,0,.2)}
 put(BF,k.part('track',g,{zoom:8}),0,yy,zb-1.2)}
{const a=[[248,570],[187,603],[187,630],[205,638],[318,631],[352,613],[893,578],[910,562],[912,503],[880,503],[880,535],[420,566],[395,553],[290,547]].map(([x,y])=>[(y-337)/8.43,SY(x)]),cc=a.reduce((s,p,i)=>{const q=a[(i+1)%a.length];return s+p[0]*q[1]-q[0]*p[1]},0)>0?a:a.slice().reverse(),g=new T.Group,h=new T.Group;h.rotation.y=-Math.PI/2;h.add(P.pl(cc,25.4,CLIP,.8));put(g,h,12.7,0,0);
 for(const q of [1,-1]){const b=P.pl([[21,SY(400)],[24,SY(400)],[31,SY(320)],[31,SY(262)],[21,SY(210)]],1.6,MOUNT,.2),u=new T.Group;u.rotation.y=-Math.PI/2;u.add(b);put(g,u,q>0?11:-9.4,0,0)}
 const pin=cy(1.2,25.8,NIC);pin.rotation.y=Math.PI/2;put(g,pin,-12.9,SY(292),(586-337)/8.43);put(BF,k.part('clip',g,{zoom:12}),0,0,0)}
/* hole for the battery set screw, tripod thread, charging contacts */
{const y=BY(1007),g=new T.Group;put(g,rg(2.7,2,.3,EDGE));put(g,cy(2,.2,HOLE));put(BF,k.part('setscrew',g,{zoom:6}),0,y,bz(0,y)+.35)}
{const x=BX(218),y=BY(968),g=new T.Group;put(g,cy(6.9,.7,DARK));put(g,rg(5.7,4.6,.4,EDGE),0,0,.6);put(g,rg(4.6,2.9,.3,k.mat('#3b3d40',{metalness:.8,roughness:.35})),0,0,.6);put(g,cy(2.9,.12,HOLE),0,0,.62);put(BF,k.part('tripod',g,{zoom:6}),x,y,bz(x,y)-.1)}
{const x=BX(701),y=BY(1210),g=new T.Group;put(g,rb(17.5,15.6,.3,1.6,EDGE,.1),0,.6,0);put(g,rb(16.2,14.2,.35,1.2,DARK,.1),0,.6,.02);for(let i=0;i<5;i++)put(g,rb(1.7,11,.7,.2,P.GOLD||NIC,.1),-4.7+i*2.35,0,.2);put(BF,k.part('contacts',g,{zoom:6}),x,y,bz(x,y)-.02);
 const l=(p,r=.22)=>BF.add(line(p.map(([a,b])=>[BX(a),BY(b),bz(BX(a),Math.max(1,BY(b)))+.04]),r,DARK,false,.05));l([[173,1290],[173,1252],[182,1242],[400,1242],[610,1242],[622,1236],[625,1200],[625,1160],[640,1140],[760,1140],[777,1160],[777,1290]])}
/* ---------- connector end. Local x right, y towards the knobs ---------- */
const B=k.group(null,0,0,0);root.add(B);B.rotation.x=Math.PI/2;const X=x=>(x-476)/8.34,Y=y=>(330-y)/8.34;
{const f=(a,b,c,d,r)=>{const o=[];for(const [cx,cyy,s] of [[c-r,b+r,0],[a+r,b+r,90],[a+r,d-r,180],[c-r,d-r,270]])for(let i=0;i<=8;i++){const t=(s+i*11.25)*Math.PI/180;o.push([X(cx+Math.cos(t)*r),Y(cyy-Math.sin(t)*r)])}return o};put(B,P.pl(f(147,168,804,470,56),.4,P.dark(C('#1d1e20'),.7),.15),0,0,-.1);B.add(line(f(136,156,815,476,66).map(p=>[...p,.05]),.35,EDGE,true));
 B.add(line([[145,330],[343,330],[343,462],[611,462],[611,330],[806,330]].flatMap((p,i,a)=>i==a.length-1?[p]:[p,[(p[0]*9+a[i+1][0])/10,(p[1]*9+a[i+1][1])/10],[(p[0]+a[i+1][0]*9)/10,(p[1]+a[i+1][1]*9)/10]]).map(([x,y])=>[X(x),Y(y),.36]),.2,DARK,false,.02))}
const bt=(t,h,x,y,o={})=>put(B,P.text(t,h,{color:INK,...o}),X(x),Y(y),.42);
{const g=new T.Group;put(g,rg(5.5,5,.5,EDGE));put(g,cy(4.9,1.1,P.dark(C('#141516'),.75),{top:4.6}));put(B,k.part('power',g,{press:1,zoom:5}),X(204),Y(247),.25);bt('POWER',2.3,222,311,{w:700});bt('3s',1.7,168,288,{w:600});const m=P.ink(INK);put(B,P.flat(cy(1.4,.05,m)),X(168),Y(310),.38);put(B,P.flat(bx(.3,3.6,.05,m)),X(262),Y(305),.38);
 const t=new T.Group;t.add(P.flat(P.pl([[-.8,-2],[.8,-2],[.8,.4],[1.5,1.3],[-1.5,1.3],[-.8,.4]],.05,m)));for(const a of [-1.2,0,1.2])put(t,P.flat(bx(.3,1.1,.05,m)),a,2.2,0);t.rotation.z=.7;put(B,t,X(298),Y(306),.38)}
{const g=new T.Group;put(g,cy(5.55,.6,DARK));put(g,rg(5.5,4.2,1,P.dark(C('#1a1b1d'),.45)));put(g,rg(4.2,3.4,.7,NIC));put(g,cy(3.5,.75,k.mat('#c9ced0',{metalness:.1,roughness:.15})));put(g,rb(1.3,1.3,.1,.1,k.mat('#d9c25a',{roughness:.5})),0,0,.8);put(B,k.part('flash',g,{zoom:5}),X(300),Y(217),.2)}
/* headset connector */
{const g=new T.Group,pat=n=>n==5?[[-4,-1],[-3.5,2.7],[.1,4.3],[3.3,2.7],[4.1,-1.3]]:[[-4.1,-.2],[-1.9,3.6],[2,3.1],[4.1,-.9]],male=id=='m4';put(g,rb(27.8,32.4,.9,2.8,P.dark(C('#141516'),.55),.25));
 for(const q of [1,-1]){const h=new T.Group;h.add(cy(2.9,.4,P.dark(C('#2a2b2d'),.4)));put(h,bx(2.6,.6,.1,HOLE),0,0,.4);put(h,bx(.6,2.6,.1,HOLE),0,0,.4);put(g,h,-9.5*q,12.2*q,.9)}
 put(g,rg(11.9,8.6,1.6,P.dark(C('#17181a'),.45)),0,.2,.9);put(g,rg(9.2,8.6,1.8,NIC),0,.2,.9);put(g,cy(8.6,.3,HOLE),0,.2,.9);
 if(male){for(const p of pat(4))put(g,cy(1.1,2,NIC,{top:.8}),p[0],p[1]+.2,1);put(g,bx(4.4,1,1.5,P.dark(C('#17181a'),.45)),0,8,1)}
 else{put(g,cy(7.5,1.3,P.dark(C('#242629'),.5)),0,.2,1);for(const p of pat(id=='f5'?5:4))put(g,cy(id=='f5'?1.15:1.3,.06,HOLE),p[0],p[1]+.2,2.28);if(id=='f5')put(g,rg(1.6,1.35,.05,EDGE),0,-1.8,2.3)}
 {const u=new T.Group;put(u,P.pl([[-3.6,-8.7],[3.6,-8.7],[5.2,-10.4],[5.2,-14],[3.2,-16.6],[-3.2,-16.6],[-5.2,-14],[-5.2,-10.4]].reverse(),1.5,P.dark(C('#1f2123'),.45),.4),0,0,1);put(u,P.text('PUSH',2.2,{color:'#8b8f92',w:600}),0,-12.4,2.6);if(!male)g.add(u)}
 put(B,k.part('headset',g,{zoom:5}),0,Y(307),.25)}
/* rubber plug over the 3.5 mm jack and USB-C */
{const o=[[650,168],[740,170],[782,190],[806,232],[806,295],[796,306],[760,309],[735,320],[710,324],[685,320],[660,306],[632,306],[622,296],[622,184],[632,170]].map(([x,y])=>[X(x)-X(712),Y(y)-Y(240)]),g=new T.Group;g.add(P.pl(o.slice().reverse(),1.1,P.dark(C('#131415'),.8),.35));const t=(s,h,x,y)=>put(g,P.text(s,h,{color:'#7e8285',w:700}),x,y,1.17);t('AUX',2.3,X(671)-X(712),0);
 const m=P.dark(C('#4a4d50'),.6),l=(p,r=.2)=>g.add(line(p.map(([x,y])=>[x,y,1.15]),r,m));l([[2,0],[9.2,0]]);l([[3.6,0],[4.8,1.1],[6.4,1.1]]);l([[4.6,0],[5.6,-1],[6.6,-1]]);put(g,cy(.7,.1,m),1.9,0,1.1);put(g,cy(.5,.1,m),6.6,1.1,1.1);put(g,rb(1,1,.1,.05,m),7,-1,1.1);put(g,P.pl([[9,-.7],[10.2,0],[9,.7]],.1,m),0,0,1.1);
 for(const r of [4.4,6.3]){const a=[];for(let i=0;i<=10;i++){const w=(38+i*10.4)*Math.PI/180;a.push([Math.cos(w)*r,-9.4+Math.sin(w)*r,1.15])}g.add(line(a,.32,EDGE))}put(B,k.part('plug',g,{zoom:5}),X(712),Y(240),.25)}
/* battery release */
{const g=new T.Group;put(g,rb(15.9,6,.4,.6,DARK,.1));put(g,rb(15,5,1,.4,P.dark(C('#17181a'),.6),.25),0,0,.2);for(const y of [-.9,.5])put(g,bx(14.4,.5,.6,EDGE),0,y,.9);put(B,k.part('release',g,{zoom:5}),X(232),Y(395),.25);const m=P.ink(INK);for(let i=0;i<3;i++)put(B,P.flat(bx(3,.3,.05,m)),X(216),Y(427+i*6),.38);put(B,P.flat(P.pl([[-1.5,0],[0,-1.5],[1.5,0]].reverse(),.05,m)),X(216),Y(444),.36);put(B,P.flat(rb(4.6,2.8,.05,.3,m)),X(262),Y(440),.36);put(B,P.flat(rb(.7,1.3,.05,.1,m)),X(238),Y(440),.36)}
P.backlight(root)}
