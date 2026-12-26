/* Fujinon digital drive unit with hand grip, as measured in the outline drawing of the Duvo HZK24-300mm (manual BB00058108, p. 101).
   FUJI_DRIVE(k,H,parent,o): o.name = [line 1, line 2] on the name plate, o.pt = function that registers a part. Returns the moving parts. */
window.FUJI_DRIVE=(k,H,parent,o)=>{
const {T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,frame,plate,txt,line,dot,F,loft,rr,at,tube,scr,knurl,hr10,fit,layOn,slab,plan,smooth}=H,pt=o.pt,mv={dip:{}};
const col=o.col||{},dru=k.mat(col.dru||'#1b1c1e',{roughness:.93,metalness:0}),dr2=k.mat(col.dr2||'#131416',{roughness:.94,metalness:0}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),rub=k.mat(col.rub||'#17181a',{roughness:.85}),btn=k.mat(col.btn||'#202224',{roughness:.65}),sil=k.mat('#b9bec0',{metalness:.85,roughness:.3}),dz=k.mat('#0c0d0e',{roughness:.8}),hole=k.mat('#030303',{roughness:1});
const drv=G(parent),RF=(u,h,s)=>F(drv,-u,h,s,[-1,0,0],[0,1,0]),lay=t=>layOn(drv,t);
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
/* ---- base between grip and lens: bridge on top with two feet, wall below ---- */
const Hb=()=>34.9;
{const q=[[160.6,52],[161.5,46],[161.5,36.4],[160,35],[142.5,35],[139.5,32.6],[136,27],[133,19.6],[130.9,12.4],[130,9.6],[128.4,8.5],[124,8.5],[122.6,9.4],[121.5,13],[119.4,20.6],[116.8,27.6],[114.6,30.6],[112,31.7],[103.4,31.7],[100.8,30.4],[98.6,26],[96.6,18],[95.2,11],[94,8.9],[92.6,8.5],[90.4,8.6],[88.6,10],[86,16],[83.6,19.6],[70.5,19.8],[66,25],[65,30],[65.6,42],[68,47.6],[77,52]];
 /* cut into pieces that keep their shape: the bridge, then the two feet */
 const P=pts=>pts.map(([s,u])=>new T.Vector2(s,u)),sh=k.shape(q.map(([s,u])=>[s*S,u*S])),d=13,g=k.ext(sh,d*S,dru,.8*S),pos=g.geometry.attributes.position;
 /* x -> s, y -> u, z -> h; the upper side follows Hb */
 for(let i=0;i<pos.count;i++){const s=pos.getX(i)/S,u=pos.getY(i)/S,z=pos.getZ(i)/S;pos.setXYZ(i,-u*S,(Hb(s,u)-d+z)*S,s*S)}
 {const flip=a=>{for(let i=0;i<a.count;i+=3)for(const f of ['X','Y','Z']){const t=a['get'+f](i+1);a['set'+f](i+1,a['get'+f](i+2));a['set'+f](i+2,t)}};if(g.geometry.index){const q=g.geometry.index;for(let i=0;i<q.count;i+=3){const t=q.getX(i+1);q.setX(i+1,q.getX(i+2));q.setX(i+2,t)}}else flip(pos)}
 g.geometry.computeVertexNormals();g.geometry.computeBoundingSphere();g.geometry.computeBoundingBox();drv.add(g);
 slab(drv,[[37.4,-40],[37.4,4],[35.6,13],[33.6,21],[36,30],[36,34.5],[47.6,34.9],[52.4,37.2],[54,36],[54,-40]].map(([u,h])=>[u,h]),[[65.4,1],[66.4,0],[160,0],[161,1]],dru);
 for(const s of [127,96]){const u=s==127?15.6:16,e=F(drv,-u,Hb(s,u)+.05,s,[-1,0,0],[0,0,1]);put(e,cyl(3.4,.15,dz),0,0,-.05);scr(e,0,0,.05,3)}
 const c=F(drv,-46.9,Hb(133.5,46.9)+.1,133.5,[-1,.3,0],[0,0,1]);scr(c,0,0,0,2.9);
 /* name plate: reads from the drive unit side */
 const n=F(drv,-42.4,Hb(107,42.4)+.35,107,[0,0,-1],[-1,.02,0]);put(n,plate([[-22.4,4.2],[21.7,4.2],[20.6,-4.2],[-18.4,-4.2]].reverse(),.3,dr2,.06),0,0,-.2);line(n,[[-20.2,-.8],[21,-.8]],.25,.2);fit(n,.22,o.name[0],-2,19.4,1.7,2.5);if(o.name[1])fit(n,.22,o.name[1],-1.8,20,-2.6,2.1);if(o.name[2])fit(n,.22,o.name[2],-19.5,-6,1.7,2.3);pt('model',n,{zoom:6})}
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
 /* speed knob, tilted upwards */
 if(!o.la){const z=F(drv,-33.6,19.6,66.4,[-1,0,.22],[.02,.94,-.33]);put(z,cyl(6.6,1.6,dr2),0,0,-.6);mv.speed=G(z,0,0,1);mv.speed.add(knurl(5.4,9,34,blk2,.6));put(mv.speed,cyl(4.6,.5,blk2,{top:4.2}),0,0,9);const w=rb(5.4,7.6,1,.5,dr2,.2);put(mv.speed,w,0,0,9.1);put(mv.speed,box(.7,3,.12,ink),0,2,10.15);pt('speed',mv.speed,{zoom:3.8})}
 if(o.zh){/* holder for the zoom lever you take off */const f=F(drv,-22.6,24.4,68.1,[-.756,0,-.65],[0,1,0]),h=G(f,0,0,0);h.add(cyl(3.3,1.6,blk2,{top:2.9}));put(h,ring(2.3,1.7,.3,blk2),0,0,1.6);put(h,cyl(1.6,.1,hole),0,0,1.55);pt('holder',h,{zoom:3.2});put(f,txt('Z·LEVER',1.45),0,5.9,.15);put(f,txt('HOLDER',1.45),0,4.2,.15)}
 if(!o.la){const t2=txt('Z·SPEED',2.1);put(RF(39.4,27.2,65.3),t2,0,0,.3)}
 /* finger grooves at the end of the grip */
 for(const [i,sc] of [[4,116],[6,112],[8,108]]){const p=sec(sc),q=p[i],a=p[i-1],b=p[i+1],e=new T.Mesh(new T.SphereGeometry(1,24,12),dz);e.scale.set(1.5*S,.5*S,13*S);const g=F(drv,...q,[b[0]-a[0],b[1]-a[1],0],[-(b[1]-a[1]),b[0]-a[0],0]);g.add(e)}}
/* ---- lens cable to the camera: leaves the base behind the lens, next to the grip ---- */
{const e=RF(33,-18.4,65);put(e,rb(9,13.6,3,.8,dru,.3),0,0,-2.6);e.add(ring(4.4,3.2,1.6,blk2));const c=G(drv);tube(c,[[-32.6,-18.4,66],[-32.4,-19.4,58],[-31,-23,51],[-29.6,-30,45],[-30.4,-40,38],[-34,-52,30],[-39,-62,20]],2.7,rub);
 const a=[-34,-52,30],b=[-39,-62,20],d=b.map((v,i)=>v-a[i]),pl=F(c,...b,[1,0,0],[0,-d[2],d[1]]);if(new T.Vector3(0,0,1).applyQuaternion(pl.quaternion).z>0)pl.rotateX(PI);put(pl,cyl(3.2,9,rub,{top:4.4}),0,0,-2);put(pl,cyl(6,11,blk2),0,0,7);for(let i=0;i<20;i++){const t=i/20*2*PI,q=box(.8,.8,8,blk2);q.rotation.z=t;put(pl,q,6*Math.cos(t),6*Math.sin(t),12.6)}put(pl,ring(5.2,4.5,4,sil),0,0,18);put(pl,cyl(4.5,.3,dz),0,0,18.2);
 pt('cable',c,{zoom:9,n:[-.5,-.2,-1],at:[-30*S,-32*S,44*S]});
 if(o.volt){const g=RF(31,-28.2,65.2);line(g,[[-6.2,-1.5],[6.2,-1.5],[6.2,1.5],[-6.2,1.5],[-6.2,-1.5]],.2,.3);put(g,txt(o.volt,1.9),0,0,.35)}}
/* ---- block under the base with three connectors ---- */
{slab(drv,[[17,-34],[37.8,-30],[37.8,-37],[21,-36]],[[60,.6],[61,0],[112,0],[113,.6]],dru);
 const B=[[61,-36.5],[75,-40],[77,-41],[90,-44.4],[92,-46],[100,-47],[113,-47]];drv.add(loft([[60.4,-35.6],[61,-36.5],[75,-40],[90,-44.2],[96,-46.4],[113,-46.6],[114,-45.8]].map(([s,b])=>[[19,-32],[19,b+2],[21,b],[38,b-1.6],[38.4,-32]].map(([u,h])=>[-u,h,s])),dru,{crease:30}));
 const con=(id,u,h,s,r,l,pins,n,lab)=>{/* looks down, tilted n towards the rear */const g=F(drv,-u,h,s,[-1,-.12,0],[0,-n,1]);if(new T.Vector3(0,0,1).applyQuaternion(g.quaternion).y>0)g.rotateX(PI);put(g,cyl(r+1.4,1.6,dr2),0,0,-1);g.add(hr10(r,l,{pins,m:blk2,sil}));pt(id,g,{zoom:4.4,at:[0,0,l*S]});return g};
 if(o.la){con('zoomc',27,-41,71,6.4,8,8,.3);con('expc',27.5,-46.6,95.6,6,3.4,20,.24);const p=F(drv,-18.9,-39.6,93.6,[0,.2,-1],[0,1,.2]);put(p,txt('EXP',2.1),0,0,.12);const q=F(drv,-18.9,-35.6,76.6,[0,.2,-1],[0,1,.2]);put(q,txt('ZOOM',2.1),0,0,.12)}else{con('expc',28,-39.4,67,6,3.4,20,.3);con('zoomc',28,-44.4,83.6,6.4,6,12,.34);if(o.m6){con('focc',28,-46,106.8,5.2,11.4,5,.02)}else con('focc',28,-47,106.8,6.4,7.6,12,.02);
 const p=F(drv,-18.9,-39.4,105,[0,0,-1],[0,1,0]);put(p,txt('FOCUS',2.3),0,0,.12);const q=F(drv,-18.9,-37.6,88.2,[0,.16,-1],[0,1,.16]);put(q,txt('ZOOM',2.1),0,0,.12)}
 for(const [s,h] of [[61.6,-38],[75.4,-42]])scr(F(drv,-35.4,h,s,[-1,0,0],[0,.3,1]).rotateX(PI),0,0,.2,1.3)}
/* ---- servo and manual knobs, on slanted plates that face the lens side and down ---- */
{const nn=[.76,-.65],hs=(s0,s1)=>{const q=[[24.6,-36],[23.4,-38.4],[37.4,-54.6],[39.4,-56.6],[41,-56.6],[41,-36]];drv.add(loft([[s0,.8],[s0+.8,0],[s1-.8,0],[s1,.8]].map(([s,d])=>q.map(([u,h])=>[-(u+d*.6),h+(h<-50?d*.6:0),s])),dru,{crease:30}))};
 hs(113.6,137.4);hs(138.2,163);if(o.m6||o.la){/* no focus servo on the M6 unit: a plain cover */const g=F(drv,-30.2,-46.3,150.6,[0,0,-1],[.65,.76,0]);put(g,plate([[-9.4,11.4],[-5.6,12],[10.6,12],[12,10.6],[12,-9.6],[10.4,-11],[-10,-11],[-12.4,-8.6],[-12.2,-5]].reverse(),1,dru,.4),0,0,0)}
 for(const [id,s] of [['fsm',150.6],['zsm',126.4]].slice(o.m6||o.la?1:0)){const g=F(drv,-30.2,-46.3,s,[0,0,-1],[.65,.76,0]);/* x to the rear, y up along the plate */
  const sh=[[-9.4,11.4],[-5.6,12],[10.6,12],[12,10.6],[12,-9.6],[10.4,-11],[-10,-11],[-12.4,-8.6],[-12.2,-5]];put(g,plate(sh.slice().reverse(),1,dr2,.25),0,0,0);for(const [x,y] of [[8.6,9],[8.2,-7.6],[-8.6,2.6]])scr(g,x,y,1,1.7);
  const c=G(g,-1,1.2,1);c.add(cyl(7.4,1,dru));const kb=G(c,0,0,1);kb.add(cyl(6.2,3,blk2,{top:5.8}));kb.add(loft([[2.6,0],[8.6,0],[9.6,.8]].map(([z,e])=>[[-2.2+e,-5+e],[2.2-e,-5+e],[3-e,0],[2.6-e,8.6],[1.2,10.6-e],[-1.2,10.6-e],[-2.6+e,8.6],[-3+e,0]].map(([x,y])=>[x,y,z])),blk2,{crease:36}));line(kb,[[0,5.6],[0,9.6]],.8,9.7);mv[id]=kb;pt(id,kb,{zoom:4.6})}}
if(o.la){/* LA30x7.8: button for the flange focal length on the plate next to the zoom knob, and its lamp on top */
 const g=F(drv,-30.6,-47.2,155,[0,0,-1],[.65,.76,0]);put(g,ring(5.6,4.6,.8,blk2),0,0,1);put(g,cyl(4.6,.2,hole),0,0,.95);const b=G(g,0,0,1);b.add(cyl(3.2,1.5,btn,{top:2.4}));pt('ffsw',b,{zoom:3.6});line(g,[[6.6,0],[8.6,0]],.4,1.1);put(g,txt('F.f.',1.9),11,0,1.1);
 const t=TF(161.6,47.2,2),l=G(t);put(l,cyl(1.5,.5,dr2),0,0,-.2);mv.lamp=k.mesh(new T.SphereGeometry(1*S,20,12),k.mat('#5b2b25',{roughness:.35}));mv.lamp.scale.z=.6;put(l,mv.lamp,0,0,.3);pt('ffind',l,{zoom:3.2})}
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
if(o.s8||o.la){/* S8 unit of the thicker UA22x8: the grip stands 13 mm further out, the part at the lens 3.5 mm */
 drv.updateWorldMatrix(true,true);const inv=new T.Matrix4().copy(drv.matrixWorld).invert(),m=new T.Matrix4,v=new T.Vector3,B=new T.Box3,d0=o.la?10:3.5,d1=o.la?12:12.8,f=u=>u<39?d0:u>41.5?d1:d0+(d1-d0)*(u-39)/2.5;
 for(const c of drv.children){if(c.isMesh){c.updateMatrix();m.copy(c.matrix);const mi=new T.Matrix4().copy(m).invert();if(c.userData.ink){c.position.x-=f(-c.position.x/S)*S;continue}c.geometry=c.geometry.clone();const P=c.geometry.attributes.position;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);v.x-=f(-v.x/S)*S;v.applyMatrix4(mi);P.setXYZ(i,v.x,v.y,v.z)}P.needsUpdate=true;c.geometry.computeBoundingSphere();c.geometry.computeBoundingBox()}
  else{B.setFromObject(c).applyMatrix4(inv);if(B.isEmpty())continue;const u=-(B.min.x+B.max.x)/2/S;c.position.x-=f(u)*S}}}
return {drv,mv,topH};
};
