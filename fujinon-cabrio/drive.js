/* Fujinon drive unit of the Cabrio lenses. The grip is the one of ../fujinon-shared/drive.js, moved to its place in the outline drawings of the ZK and XK manuals;
   the base between grip and lens is measured in the drawing of the ZK2.5x14 (manual BB00038386-100, PDF p. 99). */
window.CABRIO_DRIVE=(k,H,parent,o)=>{
const {T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,frame,plate,txt,line,dot,F,loft,rr,at,tube,scr,knurl,hr10,fit,layOn,slab,plan,smooth}=H,pt=o.pt,mv={dip:{}};
const col=o.col||{},dru=k.mat(col.dru||'#1b1c1e',{roughness:.93,metalness:0}),dr2=k.mat(col.dr2||'#131416',{roughness:.94,metalness:0}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat(col.rub||'#17181a',{roughness:.85}),btn=k.mat(col.btn||'#202224',{roughness:.65}),sil=k.mat('#b9bec0',{metalness:.85,roughness:.3}),dz=k.mat('#0c0d0e',{roughness:.8}),hole=k.mat('#030303',{roughness:1});
const drv=G(parent,-23.5,11.7,-22.4+(o.off||0)),RF=(u,h,s)=>F(drv,-u,h,s,[-1,0,0],[0,1,0]),lay=t=>layOn(drv,t);
const up=(p,s,h,x,y,c)=>{const t=txt(s,h,{color:c||ink});put(p,t,x,y,.12);return lay(t)};
/* ---- grip case ---- */
const Top=[[60,20],[62,24],[64,27.5],[67,30.5],[71,33],[76,35.3],[83,36.8],[95,37.3],[112,37],[125,35.6],[132,33.6],[140,30.6],[150,26.8],[158,23.4],[165,19.8],[169,17],[171.4,14.5],[172.2,11.5],[172.8,1],[173.5,-.5],[182,-5],[189,-8],[191.1,-11]],
 Bot=[[60,-36],[63,-41],[67,-45],[80,-51],[90,-56],[105,-58.8],[118,-59.4],[140,-57.8],[160,-55.6],[175,-52.8],[183,-49.5],[187.5,-42],[191.1,-26]],
 Out=[[60,78],[64,80],[69,82.5],[75,84.5],[90,88],[118,90.5],[140,89.8],[155,88.6],[170,86.8],[183,84],[189,82.4],[191.1,80.5]],
 In=[[60,37.6],[161,37.6],[163.5,51],[172,53],[180,55.5],[191.1,57]],
 PR=[[37.5,-59.4],[44,-59.4],[50,-58.4],[55,-57],[60.5,-55.3],[66,-53],[71,-49.4],[76,-45],[80.5,-39.2],[84,-33],[86.6,-26.6],[88.5,-20],[89.9,-11.5],[90.5,-3],[89.8,2.6],[88,8],[86.3,14],[84,20],[82.4,24.4],[80,28],[77.4,30],[74,31.2],[66,33.4],[59,35.4],[53,37],[51.4,37.3],[50.4,36.8],[46.8,29],[44,20],[42.2,12.5],[41.4,7],[40,2],[38,-4],[37.5,-9.5]];
const sec=(s,d=0)=>{const H0=at(Top,s)-d,B=at(Bot,s)+d,b=at(Out,s)-d,a=at(In,s)+d,m=H0<8?Math.min(-3,H0-3):-3;return PR.map(([u,h])=>{const U=u>60?60+(u-60)*(b-60)/30.5:a+(u-37.5)*(60-a)/22.5;return [-U,h>-3?m+(h+3)*(H0-m)/40.3:m+(h+3)*(m-B)/56.4,s]})};
{const ss=[62.6,63.2,64.4,66,68,70,73,76,80,85,90,96,104,112,120,126,132,137,142,147,152,157,160.6,161.6,162.6,163.6,166,168.6,170.6,171.6,172.2,172.8,173.6,177,181,185,188,189.8,190.8,191.1],b=loft(ss.map((s,i)=>sec(s,i==0?1.6:i==1?.6:i==ss.length-1?1.8:i==ss.length-2?.7:0)),dru,{crease:30});drv.add(b);pt('drive',b,{zoom:9,n:[-1,.35,-.1],at:[-90*S,-6*S,120*S]})}
/* height of the case from above, and a frame that lies on it: x away from the lens, y to the front */
const topH=(s,u)=>{const p=sec(s).slice(13,26);for(let i=1;i<p.length;i++)if(-p[i][0]<=u){const a=p[i-1],b=p[i],f=(-a[0]-u)/(-a[0]+b[0]||1);return a[1]+f*(b[1]-a[1])}return p.at(-1)[1]};
const TF=(s,u,e=3)=>{const a=(topH(s,u+e)-topH(s,u-e))/(2*e),b=(topH(s+e,u)-topH(s-e,u))/(2*e);return F(drv,-u,topH(s,u),s,[-1,a,0],[0,b,1])};
/* seam between grip and base, on top */
tube(drv,[[188,60],[180,58.5],[172,56.4],[163,54.5]].map(([s,u])=>[-u,topH(s,u)+.05,s]),.34,hole);
tube(drv,[[162,54.2],[155,53],[130,52],[105,51.8],[86,51.8],[80,51.4]].map(([s,u])=>[-u,topH(s,u)+.05,s]),.34,hole);
/* ---- hand rest at the rear, with the slot for the band ---- */
{const q=[[74,62.6,96,30.5,-46],[80,61.5,98,27.4,-38.6],[84,59.4,96,20.5,-36],[88,57,92,8.6,-36.8],[92,54.4,86,.8,-41.5],[95,52.6,82,-3.4,-43.6],[98,51,78.6,-6,-41],[101,49.8,75.6,-7.8,-36.6],[104,48.8,73,-9.4,-31.6],[106.4,48.6,71,-11,-28],[107.5,49.6,69.4,-13.4,-25.6]];
 drv.add(loft(H.fine(q.map(([u,a,b,t,o])=>{const e=u>107?1:2.4;return [[a+e*.4,o],[a,o+e*.6],[a,(t+o)/2],[a,t-e*.6],[a+e*.4,t],[(a+b)/2,t+.4],[b-3,t-1],[b,t-5>o+3?t-5:o+3],[b,Math.min(o+6,t-6)],[b-3,o+.6],[(a+b)/2,o-.4]].map(([s,h])=>[-u,h,s])}),3),dru,{crease:36}));
 const f=F(drv,-95.8,-30.6,52,[-.94,0,-.33],[0,1,0]);f.rotation.z+=0;const g=G(f);g.rotation.z=Math.atan2(11.5,8.5);put(g,plate(rr(7.6,2.6,2.5),.4,hole,.03),0,0,-.12);put(g,H.txt(' ',.01),0,0,-3)
 /* dimples */
 for(const [u,h] of [[84.6,-4],[83,-8.6],[87.7,-8],[80.2,-12.6],[85.5,-12.3],[90.4,-11.7],[82.5,-16],[88,-15.7],[84.7,-19.2],[90.3,-19],[87,-22.4]]){const s=u<84?61.5-(u-80)*.5:59.4-(u-84)*.62;put(F(drv,-u,h,s-.05,[-1,0,-.55],[0,1,0]),cyl(.95,.12,hole),0,0,-.05)}}
/* ---- base of the Cabrio unit, in mm of the ZK lenses: bridge on top with two feet, wall towards the lens, lower plate with two feet ---- */
const bs=G(parent,0,0,o.off||0),BL=(u,h,s,X,Y)=>F(bs,-u,h,s,X,Y),HB=[[20,34],[23,35.4],[30,37.6],[36,38.8],[42,40],[50,41],[60,43],[70,46],[76,48.6],[80,49]],hb=u=>at(HB,u);
{const br=(q,d,m,Hf,low)=>{const sh=k.shape(q.map(([s,u])=>[s*S,u*S])),g=k.ext(sh,d*S,m,.7*S);let geo=g.geometry;if(geo.index)geo=g.geometry=geo.toNonIndexed();const pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++){const s=pos.getX(i)/S,u=pos.getY(i)/S,z=pos.getZ(i)/S;pos.setXYZ(i,-u*S,(Hf(u)-d+z)*S,s*S)}for(let i=0;i<pos.count;i+=3)for(const f of ['X','Y','Z']){const t=pos['get'+f](i+1);pos['set'+f](i+1,pos['get'+f](i+2));pos['set'+f](i+2,t)}
 geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox();bs.add(g);return g};
 const ease=(q,n)=>{const o=[];q.forEach((p,i)=>{const b=q[i+1]||q[0];for(let j=0;j<n;j++)o.push([p[0]+(b[0]-p[0])*j/n,p[1]+(b[1]-p[1])*j/n])});return o};
 br(ease([[146,78],[143,77],[138,75.4],[131,74],[125,68],[119.6,58],[113.4,45],[108,34],[104,26],[101.6,23.4],[97,22.8],[94.8,25.4],[93,33],[91,41.4],[89,45.4],[86,47],[70,47],[67.4,45],[65.4,40],[62.6,28],[60.6,23],[58.6,22.2],[55,22.2],[54,24],[54,78]],2),4.4,dru,hb);
 br(ease([[131,41.6],[127,39.2],[106,39],[104.8,34],[103.4,26],[101.6,24.8],[95.4,24.8],[94,27],[92.4,37.6],[90.6,39],[85.6,39],[83.6,41],[66,41],[64,38],[62.3,26],[60.4,24],[55.6,24],[54,26],[53.4,38],[52,41],[51,43],[51,61.5],[131,61.5]],1),5,dru,()=>-31);
 slab(bs,[[41,-34],[41,4],[36.6,20],[33,28.6],[32.2,31.6],[33,35.2],[48,37.4],[61.8,41.6],[73,45],[66,20],[61.8,3],[61.8,-34]],[[54,.6],[54.6,0],[91,0],[91.6,.6]],dru,{crease:28});
 slab(bs,[[41,-34],[41,6],[45,28],[49,37.4],[61.8,41.6],[73,45],[66,20],[61.8,3],[61.8,-34]],[[91,.6],[91.6,0],[118,0],[122,1.4],[124,4]],dru,{crease:28});
 /* front part: open towards the lens, with a slanted edge */
 slab(bs,[[53,-24],[60,-9],[65.6,3],[66.8,11],[71,20],[74.4,28],[73.4,32.4],[66,35.8],[54,37.2],[45,38.6],[60,41.6],[74,45],[77,40],[77,-24]],[[116,0],[141,0],[144.6,.8],[146,2.4]],dru,{crease:34});
 /* rear face of the wall: seam of the round cover */
 tube(bs,[[61.6,-6],[56,-6],[52.4,-8],[50.4,-11.8],[52.4,-15.6],[56,-17.4],[61.6,-17.4]].map(([u,h])=>[-u,h,54]),.25,hole);
 /* rounded lug behind the bridge */
 slab(bs,[[40.2,6.4],[44,8.6],[48.4,9.2],[52.6,13],[55.6,18],[56,23],[54.4,29],[52,33],[49.6,35],[44,34.4],[38,33],[36,24]],[[36.6,2.4],[38,.6],[40,0],[46,0],[48.6,1],[50,3]],dru,{crease:34});
 /* four screws that hold the unit to the lens: two on top, two below */
 for(const s of [99.4,58.4]){const e=F(bs,-31,hb(31)+.1,s,[-1,.2,0],[0,0,1]);put(e,plate(rr(4.4,3.3,3.2),.2,dz,.03),1.4,0,-.1);scr(e,0,0,.05,3.1);const f=F(bs,-31.6,-36,s,[1,0,0],[0,0,1]);put(f,plate(rr(4.2,3.4,3.3),.2,dz,.03),-1,0,-.05);const g=scr(f,0,0,.1,3.1);if(s>90)pt('unitscr',g,{zoom:4})}
 scr(F(bs,-71,hb(71)+.1,110.8,[-1,.3,0],[0,0,1]),0,0,0,2.9);
 /* name plate: reads from the drive unit side */
 const n=BL(65.8,hb(65.8)+.95,84.2,[0,0,-1],[-1,.31,0]);put(n,plate([[-22,4.3],[21.9,4.3],[21,-4.3],[-17.6,-4.3]].reverse(),.3,dr2,.06),0,0,-.2);line(n,[[-19.8,0],[21,0]],.25,.2);fit(n,.4,o.name[0],-1.4,19.4,2.2,2.3);fit(n,.4,o.name[1],-1.4,19.4,-2.2,2);pt('model',n,{zoom:6})}
/* ---- lower side: housing of the speed knob, expansion connector ---- */
{slab(bs,[[41,-24.4],[42.4,-23.8],[61.6,-23.8],[61.6,-31],[41,-31]],[[33.8,1],[35,0],[54,0]],dru);
 const z=BL(50.4,-30.6,40.7,[1,0,0],[0,0,1]);put(z,cyl(7.4,2,dr2),0,0,-1);mv.speed=G(z,0,0,1);mv.speed.add(cyl(6.3,2,blk2));put(mv.speed,knurl(6,5.4,34,blk2,.6),0,0,1.6);put(mv.speed,cyl(5.8,.9,blk2,{top:5}),0,0,7);put(mv.speed,box(.8,3.2,.12,ink),0,3,7.9);pt('speed',mv.speed,{zoom:3.8});
 const t2=txt('Z·SPEED',2.2);put(((u,h,s)=>F(bs,-u,h,s,[-1,0,0],[0,1,0]))(50.4,-20.8,53.8),t2,0,0,.3);
 bs.add(loft([[-31,0],[-36,0],[-38.6,1.4],[-39.4,3]].map(([h,d])=>{const p=[];for(let i=0;i<=20;i++){const a=i/20*PI;p.push([63.4+Math.cos(a)*(13-d-(h>-32?0:(-31-h)*.35)),50.6-Math.sin(a)*(10-d*.6)])}p.push([50.6+d,61.4],[76.2-d,61.4]);return p.map(([s,u])=>[-u,h,s])}),dru,{crease:36}));
 const e=BL(50.4,-39,63.4,[1,0,0],[0,0,1]);put(e,cyl(8.4,1.6,dr2,{top:7.6}),0,0,-.8);e.add(hr10(6,4.4,{pins:20,m:blk2,sil}));pt('expc',e,{zoom:4.4,at:[0,0,4*S]})}
/* ---- slanted plate with the FOCUS and ZOOM connectors ---- */
{const h=(s,u)=>-36+.46*(s-144)+.22*(u-50),q=[[129,41.6],[140,42],[147,43.8],[152,47.4],[157,53],[160.6,59],[162,66],[161.6,73.6],[158,75.8],[154.6,75.4],[150,71],[144,64],[139.6,60.6],[129,60.6]],ff=q.map(([s,u])=>[s,u]);
 bs.add(loft([[-16,-3],[-23,-1],[0,-.6],[0,0],[.9,1]].map(([a,d],i)=>ff.map(([s,u])=>{const S0=s-(s-146)/18*Math.max(0,d),U=u-(u-58)/17*Math.max(0,d);return i<2?[-(U+(i?0:(56-U)*.4)),Math.max(h(s,u)+3,a),S0+(i?0:(140-S0)*.4)]:[-U,h(s,u)+(i==2?.8:i==3?0:-.5),S0]})),dru,{crease:34}));
 for(const [id,s,u,l] of [['zoomc',144,50.6,6],['focc',154.6,64.6,7]]){const g=BL(u,h(s,u)-.4,s,[1,-.22,0],[0,.46,1]);put(g,cyl(7.6,1.2,dr2,{top:7}),0,0,-.4);g.add(hr10(6,l,{pins:12,m:blk2,sil}));pt(id,g,{zoom:4.4,at:[0,0,l*S]})}
 for(const [s,u] of [[151.6,54.2],[143.8,61.6],[158,71.6]])scr(BL(u,h(s,u)-.5,s,[1,-.22,0],[0,.46,1]),0,0,0,1.8)}
/* ---- servo and manual knobs, on slanted plates that face down and to the lens ---- */
for(const [id,s,u0] of [['fsm',121.7,50],['zsm',97.5,50]]){const h=-40.4,Y=[.91,.42,0];
 bs.add(loft([[s-11.8,.8],[s-11,0],[s+11,0],[s+11.8,.8]].map(([z,d])=>[[40.6,-31],[40.6,-35.6+d],[60.6-d,-44.8+d],[61.6,-44.8+d],[61.6,-31]].map(([u,y])=>[-u,y,z])),dru,{crease:30}));
 const g=BL(u0,h,s,[0,0,-1],Y),sh=[[-3,9.9],[10,9.9],[11,9],[11,-9.4],[10,-10.4],[-9.6,-10.4],[-11,-8.6],[-10.4,-5.6],[-7.2,3],[-6,8]];put(g,plate(T.ShapeUtils.area(sh.map(p=>new T.Vector2(...p)))<0?sh.slice().reverse():sh,1,dr2,.25),0,0,0);for(const [x,y] of [[8.6,8.2],[8,-8],[-6.4,1]])scr(g,x,y,1,1.6);
 const c=G(g,1.4,3,1);c.add(cyl(7,1,dru));const kb=G(c,0,0,1);kb.add(cyl(6.2,5,blk2,{top:5.8}));kb.add(loft([[4,0],[8.8,0],[9.6,.8]].map(([z,e])=>[[-2.2+e,-5+e],[2.2-e,-5+e],[3-e,0],[2.6-e,8.6],[1.2,10.6-e],[-1.2,10.6-e],[-2.6+e,8.6],[-3+e,0]].map(([x,y])=>[x,y,z])),blk2,{crease:36}));for(let i=0;i<4;i++)put(kb,box(4.6,.6,.6,dk),0,6.4+i*1.1,9.5);mv[id]=kb;pt(id,kb,{zoom:4.6})}
/* ---- clip next to the iris ring, on the fixed band of the lens ---- */
{const g=F(bs,-22.4,33.2,31.4,[-.83,-.56,0],[0,0,1]);if(new T.Vector3(0,0,1).applyQuaternion(g.quaternion).y<0)g.rotateY(PI);put(g,rb(12,8.6,1,2.6,nik,.2),0,0,-.4);scr(g,0,0,.6,3.1);
 bs.add(loft([[27.4,0],[35.4,0]].map(([s])=>[[25,31.6],[27,34],[27.6,38],[30,38.8],[31.4,37.6],[31.8,34.6],[33,34.6],[32.6,38.4],[30.4,40],[27,39.4],[26,36],[24,33]].map(([u,h])=>[-u,h,s])),nik,{crease:40}));
 slab(bs,[[30.6,34],[49.6,36],[50.4,37],[49.6,38.6],[40,38.6],[30.6,37]],[[26.6,.8],[27.6,0],[35.6,0],[36.6,.8]],blk2);slab(bs,[[49,36.4],[55.6,36.4],[55.6,38],[49,38.2]],[[29.6,.3],[30,0],[33.6,0],[34,.3]],blk2);tube(bs,[[54,37.4,33],[57,38,33.2],[60,40,34],[62,43,35.4]].map(([u,h,s])=>[-u,h,s]),1,blk2)}
/* ---- controls on top ---- */
const sq=(id,s,u,w,h,lab,rot)=>{const g=TF(s,u);put(g,plate(rr(w/2+.8,h/2+.8,2.4),.5,dz,.1),0,0,-.3);const b=G(g);b.add(rb(w,h,1.8,2,btn,.5));if(lab){const t=txt(lab,2.8);t.rotation.z=rot;put(b,t,0,0,1.9)}pt(id,b,{zoom:3.6});return g};
sq('irisb',162,71,8,8.2);sq('ret',84.7,70.5,8.6,8.6,'RET',0);
{const g=TF(151.6,67);put(g,plate(rr(9.2,4.1,2),.4,dz,.08),0,0,-.25);mv.am=G(g,1.6,0,0);mv.am.add(rb(14.2,7.2,1.9,1.7,btn,.5));for(const x of [2.2,3.9,5.4])put(mv.am,box(.6,6.4,.8,dr2),x,0,1.7);put(mv.am,box(2.2,.5,.1,ink),-5.8,2.6,1.92);pt('am',mv.am,{zoom:3.8});
 /* print next to it: IRIS, and A and M with their lines to the switch */
 const p=TF(158.5,64);for(const [t,u] of [['A',64.7],['M',61.6]]){up(p,t,2.6,u-64,.2)}up(TF(165.8,62.8),'IRIS',2.5,0,0);line(TF(163,64),[[2.4,0],[-2.3,0],[-2.3,-2.6]],.5,.2);line(TF(157,64),[[.9,.6],[.9,-1.4]],.4,.2);line(TF(157,64),[[-2.3,.4],[-2.3,-.8]],.4,.2)}
/* zoom seesaw */
{const g=TF(119.5,67.2,8),R=G(g);put(g,plate(rr(7.6,26.2,1.6),.4,dz,.1),0,0,-.3);const pf=[[-25.8,.2],[-25.8,5.6],[-25,7.2],[-23.4,7.6],[-21.4,8.6],[-14.8,8.6],[-13.4,7.8],[-8,6.4],[0,5.6],[8,6.4],[13.4,7.8],[14.8,8.6],[20.4,8.6],[23,7.6],[24.6,7.2],[25.8,5.6],[25.8,.2]];
 const sh=(w,d,e)=>pf.map(([y,z])=>[w,y*(1-d/45),Math.max(.2,z-(z>1?e:0))]);R.add(loft([sh(-7,1.4,1.6),sh(-6.6,.6,.6),sh(-5.6,0,0),sh(5.6,0,0),sh(6.6,.6,.6),sh(7,1.4,1.6)],rub,{crease:36}));
 for(const e of [-1,1])for(let i=0;i<3;i++)put(R,box(10.4,.7,.7,dk),0,e*(16.4+i*1.6),8.45);
 for(const [t,y] of [['T',11.2],['W',-8.6]]){const q=txt(t,5);q.rotation.z=PI/2;put(R,q,0,y,at(pf.slice(3,14),y)+.16);lay(q)}
 pt('rocker',R,{zoom:5.4,n:[-.25,-.25,1],at:[0,0,.45]});mv.rocker=R}
/* ---- rear: VTR, quick zoom, maximum speed ---- */
{const v=F(drv,-68,-.7,63,[-1,0,.12],[0,1,0]);put(v,cyl(12.2,2.6,dr2,{top:9.6}),0,0,-1.6);v.add(ring(8.6,7.9,1.9,blk2));const b=G(v,0,0,.9);b.add(cyl(6,1.5,btn,{top:5.2}));put(b,ring(5,4.6,.12,blk2),0,0,1.5);pt('vtr',b,{zoom:3.8});const t=RF(67.6,14.6,61.8);put(t,txt('VTR',2.7),0,0,.3);lay(t.children[0]);
 const q=RF(44,-2.4,62.6);put(q,cyl(6.4,5,dru,{top:5.8}),0,0,-3.6);put(q,ring(4.9,4.2,.9,blk2),0,0,1.2);const c=G(q,0,0,1.2);c.add(cyl(3.9,1.3,btn,{top:3.4}));put(c,ring(2.4,2,.14,dr2),0,0,1.3);put(c,cyl(.8,.1,hole),0,0,1.32);pt(o.la?'aux':'qz',c,{zoom:3.4});put(RF(44.9,6,60.9),txt(o.la?'AUX':'Q·Z',o.la?2.6:2),0,0,.3);lay(drv.children.at(-1).children[0]);
 scr(RF(50,22.3,63.4),0,0,0,2.8);
 /* finger grooves at the end of the grip */
 for(const [i,sc] of [[6,117],[7,113],[8,110],[9,108]]){const p=sec(sc),q=p[i],a=p[i-1],b=p[i+1],e=new T.Mesh(new T.SphereGeometry(1,24,12),dz);e.scale.set(1.5*S,.5*S,13*S);const g=F(drv,...q,[b[0]-a[0],b[1]-a[1],0],[-(b[1]-a[1]),b[0]-a[0],0]);g.add(e)}}
 /* two screws below */
for(const s of [144.8,100])scr(F(drv,-43.4,at(Bot,s)-.1,s,[1,0,0],[0,0,1]),0,0,0,2.9);
/* ---- front: rubber cap over the switches, slot for the band ---- */
{const zf=191.1,g=F(drv,-66,-23,zf+.05,[1,0,0],[0,1,0]),W=[[64,-12.5],[60,-13.8],[58.2,-17],[56.6,-25],[55.4,-31],[56.6,-34.2],[60,-35.4],[63,-34.2],[66.6,-31],[70,-30],[74,-30.6],[76.2,-28],[77,-22],[75.8,-18],[72.6,-14.6]].map(([u,h])=>[66-u,h+23]);if(T.ShapeUtils.area(W.map(p=>new T.Vector2(...p)))<0)W.reverse();
 const big=W.map(([x,y])=>{const l=Math.hypot(x,y);return [x+x/l*1.6,y+y/l*1.6]});put(g,plate(big,1.2,dr2,.3),0,0,-1);
 const c=G(g,0,0,.2);c.add(plate(W.map(([x,y])=>[x*1.02,y*1.02]),1.4,rub,.4));const a=-14*deg,P=(x,y)=>{const q=G(c,x,y,1.45);q.rotation.z=a*-1;return q};
 put(P(-6,5.4),txt('IRIS',1.7),0,1,.06);put(c.children.at(-1),txt('SENS',1.7),0,-1.2,.06);put(P(3.4,5),txt('SW1',2),0,0,.06);put(P(-5,-3.2),txt('Z.MODE',1.6),0,1,.06);put(c.children.at(-1),txt('SEL.SW',1.6),0,-1,.06);put(P(6.4,-7.4),txt('SW2',1.9),0,0,.06);
 k.extra('cap',c,true);pt('capk',c,{zoom:4.4});
 const op=G(g,0,0,.25);op.add(plate(W,.2,hole,.03));k.extra('cap',op);
 const pcb=k.mat('#26292b',{roughness:.7}),wht=k.mat('#e4e6e4',{roughness:.5});
 {const t=G(op,-6.6,5.2,.2);t.rotation.z=15*deg;put(t,rb(6.4,6.4,1,.3,pcb,.1),0,0,0);const r=G(t,0,0,1);r.add(cyl(2.6,1,wht));put(r,box(3.4,.7,.2,'#33383a'),0,0,1);put(r,box(.7,3.4,.2,'#33383a'),0,0,1);for(const x of [-.95,.95])put(r,cyl(.4,.05,k.mat('#33383a')),-1,x,1.02);pt('ig',t,{zoom:3.4});mv.ig=r}
 {const t=G(op,-4.9,-3.6,.2);t.rotation.z=15*deg;put(t,rb(8.4,8,1,.3,pcb,.1),0,0,0);for(let i=0;i<10;i++){const a=(181-36*i)*deg;put(t,txt(String(i),1.6),3.2*Math.cos(a),2.9*Math.sin(a),1.12)}const r=G(t,0,0,1);r.add(cyl(1.9,.5,wht));r.add(H.G(r));line(r,[[-1.4,0],[1.3,0]],.5,.56,'#22272a');line(r,[[.3,.9],[1.4,0],[.3,-.9]],.45,.56,'#22272a');mv.zmode=r;mv.zmA=i=>(181-36*i)*deg;pt('zmode',t,{zoom:3.4})}
 for(const [id,n,x,y,h] of [['sw1',8,3.6,3.8,11.4],['sw2',4,6.7,-8,6]]){const t=G(op,x,y,.2);t.rotation.z=15*deg;put(t,rb(5.6,h,1.1,.25,k.mat('#1a1c1e'),.1),0,0,0);const st=(h-1.4)/n,y0=(h-1.4)/2-st/2;for(let i=0;i<n;i++){const yy=y0-i*st;put(t,box(2.7,st*.8,.1,'#050506'),.35,yy,1.12);const w=box(1.1,st*.62,.6,'#eceeec');put(t,w,1.1,yy,1.3);(mv.dip[id]??=[]).push(w);put(t,txt(String(i+1),1.15),-1.9,yy,1.18)}const on=txt('ON',1);on.rotation.z=-PI/2;put(t,on,2.35,y0-.4,1.18);pt(id,t,{zoom:3.6})}
 put(op,cyl(.45,.3,k.mat('#8f2a22',{roughness:.3})),1,-10,.1);
 /* front slot for the band, and a screw */
 const sl=F(drv,-65.5,-40.2,187.4,[1,0,0],[0,.92,-.38]),r=G(sl);r.rotation.z=-45*deg;put(r,plate(rr(8,2.2,2.1),.5,hole,.03),0,0,-.2);scr(F(drv,-55.8,-41,188,[1,0,0],[0,.92,-.38]),0,0,0,2.9)}
/* ---- hand band ---- */
{const st=G(drv),web=k.mat('#141516',{roughness:.95}),lea=k.mat('#1a1b1d',{roughness:.75});for(const m of [web,lea]){m.side=T.DoubleSide;m.shadowSide=T.BackSide}
 const band=(q,w,th,m)=>{const P=new T.CatmullRomCurve3(q.map(([s,u,y])=>new T.Vector3(-u*S,y*S,s*S)),false,'catmullrom',.4).getPoints(q.length*8),v=[],ix=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=b.clone().sub(a).normalize(),n=new T.Vector3(0,1,0).cross(t).normalize().multiplyScalar(th*S/2),h=new T.Vector3().crossVectors(t,n).normalize().multiplyScalar(w*S/2);if(h.y<0)h.negate();[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].forEach(([c,d])=>{const r=p.clone().addScaledVector(n,d*(n.x>0?-1:1)).addScaledVector(h,c);v.push(r.x,r.y,r.z)});if(i){const o=(i-1)*5;for(let j=0;j<4;j++)ix.push(o+j,o+j+5,o+j+1,o+j+1,o+j+5,o+j+6)}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();st.add(k.mesh(g,m))};
 const Us=[[53,112.6],[60,114.4],[80,113],[100,111],[120,108.4],[140,105.6],[155,102.8],[168,99],[176,94],[180.4,88]],Uo=[[53,-15],[58,-10],[70,-8],[110,-9],[145,-13],[165,-19],[176,-25],[180.4,-31]],Lo=[[53,-42],[58,-48],[70,-55],[105,-62],[125,-63],[145,-61],[165,-56],[176,-50],[180.4,-45]],n=60,mm=18,v=[],ix=[];
 const uP=(s,y)=>at(Us,s)-(y<-34?.012*(y+34)**2*.55:0)-(y>-20?.012*(y+20)**2:0);for(const d of [0,3.6])for(let i=0;i<=n;i++){const s=53+(180.4-53)*i/n,a=at(Lo,s),b=at(Uo,s);for(let j=0;j<=mm;j++){const y=a+(b-a)*j/mm,e=Math.min(1,Math.min(j,mm-j)/2,Math.min(i,n-i)/1.5);v.push(-(uP(s,y)-1.8+(d-1.8)*(.35+.65*Math.sqrt(e)))*S,y*S,s*S)}}
 const w=mm+1,N0=(n+1)*w;for(let f=0;f<2;f++)for(let i=0;i<n;i++)for(let j=0;j<mm;j++){const a=f*N0+i*w+j,b=a+w;f?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,b,a+1,b+1)}const rim=[];for(let i=0;i<=n;i++)rim.push(i*w);for(let j=1;j<=mm;j++)rim.push(n*w+j);for(let i=n-1;i>=0;i--)rim.push(i*w+mm);for(let j=mm-1;j>0;j--)rim.push(j);rim.forEach((a,i)=>{const b=rim[(i+1)%rim.length];ix.push(a,b,a+N0,a+N0,b,b+N0)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();st.add(k.mesh(g,lea));
 band([[54,95.6,-30.6],[48,97,-30.6],[44.6,102,-30.4],[45,109,-30.2],[49,113.8,-30],[58,116.2,-30],[80,116,-31],[100,114.4,-32]],15,1.3,web);band([[104,113.8,-34],[130,110,-37],[155,106,-39],[172,100.6,-40],[184,90,-40.5],[192,79,-40.6],[195.4,71,-40.4],[193.6,66,-40.2],[188.6,65.4,-40.2]],14,1.3,web);
 const Bk=F(st,-115,-32.6,96,[.09,0,1],[0,1,0]);if(new T.Vector3(0,0,1).applyQuaternion(Bk.quaternion).x>0)Bk.rotateY(PI);const bk=k.mat('#1b1c1e',{roughness:.6});put(Bk,frame(22,21,3.4,3,2,bk),0,0,.4);put(Bk,box(2.6,18,3,bk),0,0,1);
 pt('strap',st,{zoom:9,n:[-1,.1,.1],at:[-110*S,-34*S,120*S]});k.extra('strap',st,true)}
return {drv,mv,topH};
};
