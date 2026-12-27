// Shure SBC441 networked charger with four slots: 3D model and guide. No display. Pages: ADPSM guide v2.2, 95 pages.
// Model, millimetres. Size: guide (60.3 x 78.8 x 216.5). Shape: Shure's three photos (top, back, at an angle). Front (+z) = the end with the lights. No y in the top face = +y away from the viewer.
const build=k=>{
 const s=.045,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const root=k.group(null,0,0,0),blk=P.paint('#232426',.62),wel=P.paint('#101113',.45),INK='#e8eaea',W=78.8,D=216.5,h=30.15;
 const U=k.face(root,'top',0,u(h),0),B=k.face(root,'right',0,0,u(-D/2)),F=k.face(root,'left',0,0,u(D/2));
 const cs=[[85.8,42.2],[37.6,49.7],[-14.2,49.7],[-65.9,49.7]],bay=cs.map(([y,q])=>rr(75.6,q,8,0,y));
 // body: lower part with four openings, upper part with the notch at the back, sloping foot
 {const g=G(),O=rr(W,D,8.5);const lo=P.holed(O,bay,44.8,blk);const TF=k.face(g,'top',0,u(h),0);put(TF,lo,0,0,-52.2);
  const t=85.8+21.1,b1=rr(75.6,42.2,8,0,85.8),N=21,top=rr(W,D,8.5),bk=D/2;
  // outline that runs through the notch into the first slot
  const rot=(p,f)=>{let i=0,m=1e9;p.forEach((q,j)=>{const d=f(q);if(d<m){m=d;i=j}});return [...p.slice(i),...p.slice(0,i)]};
  const area=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0);
  const ccw=p=>area(p)>0?p:p.slice().reverse(),cw=p=>area(p)<0?p:p.slice().reverse();
  const o=rot(ccw(top),q=>Math.hypot(q[0]+W/2-8.5,q[1]-bk));
  put(TF,P.holed([...o,[N,bk],[N,t],...walk(cw(b1),t,N).reverse(),[-N,t],[-N,bk]],bay.slice(1),7.4,blk),0,0,-7.4);
  function walk(p,t,N){// from the left top corner of the slot, round the bottom, to the right top corner
   const l=p.map((q,j)=>j).filter(j=>Math.abs(p[j][1]-t)<.01);let st=l.reduce((a,j)=>p[j][0]<p[a][0]?j:a,l[0]);const n=p.length,dir=p[(st+1)%n][1]<t-.001?1:-1,r=[];for(let q=0;q<n;q++)r.push(p[((st+dir*q)%n+n)%n]);return r}
  const R=[[0,-h+8.1],[1.2,-h+5.2],[4.2,-h+.8]].map(([d,y])=>rr(W-2*d,D-2*d,8.5-d*.4).map(q=>[u(q[0]),u(y),u(q[1])]));for(let q=1;q<3;q++)g.add(SHLoft(k,[R[q],R[q-1]],blk));
  const u0=k.face(g,'bottom',0,u(-h+.8),0);put(u0,rb(W-8.4,D-8.4,.3,6,P.paint('#1a1b1d',.8)),0,0,-.2);for(const x of [-1,1])for(const y of [-1,1])put(u0,rb(9,16,.8,3,P.dk('#0d0e0f',.9)),x*24,y*90,0);
  part('body',put(root,g,0,0,0),{zoom:7})}
 // slots: ledge with the number, stepped well, contacts
 {const g=G();cs.forEach(([y,q],n)=>{const e=G(),c=n?0:.6,bk=q/2-.6;
   const po=[[-21.6,bk],[-21.6,13.6],[-29,12],[-29,9.4],[-37,10],[-37,-6],[-28.4,-12.6],[-27,-21.6],[27,-21.6],[28.4,-12.6],[37,-6],[37,10],[29,9.4],[29,12],[21.6,13.6],[21.6,bk]];
   if(!n)po.forEach(p=>p[1]=Math.min(p[1]+3.4,bk)),po[7][1]=po[8][1]=-18;
   const dy=n?0:3.4,ccw=po.slice();put(e,P.holed(rr(75.6,q,8),[ccw],1.2,wel,.2),0,0,-3.4);
   const step=(p,z,m)=>put(e,pl(p.slice().reverse(),.6,m),0,0,z);
   put(e,rb(74.4,q-1,.4,7,wel),0,0,-46);                                              // floor
   for(const [x,yy,w,hh] of [[-37.6,0,.4,q-14],[37.6,0,.4,q-14]])put(e,bx(w,hh,42,wel),x,yy,-25);
   put(e,bx(74,.4,42,wel),0,-q/2+.4,-25);if(n)put(e,bx(74,.4,42,wel),0,q/2-.4,-25);
   put(e,rb(54,8.4,.8,1,wel,.2),0,-17.4+dy*.6,-15);put(e,rb(58,3,.8,.8,wel,.2),0,-11.6+dy,-24);put(e,rb(58,3.4,.8,.8,wel,.2),0,11.4+dy*.6,-13);put(e,rb(43,6,.8,1,wel,.2),0,17+dy*.35,-7);
   for(let i=0;i<5;i++)put(e,rb(1.5,2.2,.9,.4,GOLD,.1),(i-2)*2.8,9.8+dy*.6-.2,-12.1);
   for(let i=0;i<4;i++)put(e,rb(1.5,1.8,.9,.4,GOLD,.1),(i-1.5)*2.4,17+dy*.35,-6.1);
   for(let i=0;i<4;i++)put(e,cy(.6,.6,NI,{seg:14}),(i-1.5)*2.6,-17+dy*.6,-14.1);
   const t=P.text(String(n+1),{h:4.8,color:INK,w:400});put(e,t,-32,-(n?17.6:13.4),-2.1);
   put(g,e,0,y,0)});part('slots',put(U,g,0,0,0),{zoom:7})}
 // lights: power, charging, error; second set for the storage mode
 {const led=(x,z,c)=>{const g=G();g.add(cy(1.05,.06,HOLE,{seg:20}));g.add(P.flat(cy(.85,.1,P.ink(c||'#3a3c3e'),{seg:20})));return put(U,g,x,-z,.02)},xs=[-23.3,-18.3,-13.3,-8.3];
  const two=(a,b)=>{const g=G();put(U,g,0,0,0);g.add(a,b);k.extra('sto',a,true);k.extra('sto',b);return g},grp=(zs,c,xx)=>{const g=G();xx.forEach(x=>g.add(led(x,zs,c)));return g};
  part('lp',two(grp(98.3,'#ffffff',[-28.6]),grp(98.3,'#ff2a2a',[-28.6])),{zoom:3});
  part('lc',two(grp(98.3,'#35e05a',xs),grp(98.3,'#ffa21c',xs)),{zoom:3});part('le',grp(104.6,null,xs),{zoom:3});
  xs.forEach((x,i)=>put(U,P.text(String(i+1),{h:2,color:INK,w:500}),x,-101.5,.05));
  for(const [id,z,t,x] of [['reset',98.5,'reset',23],['stor',104.4,'storage',21.8]]){const g=G();g.add(rg(1.35,1,.12,wel));g.add(cy(1,.06,HOLE,{seg:20}));put(g,cy(.7,.09,P.paint('#2a2b2d'),{seg:16}),0,0,0);part(id,put(U,g,28.8,-z,.02),{zoom:2.6});put(U,P.text(t,{h:1.9,color:INK,w:500}),x,-z,.05)}}
 put(F,P.text('SBC441',{h:4.4,color:INK,w:400}),25.6,-13.5,.05);
 // back: arched recess, DC input, two network ports
 {const ar=[[-30.5,-30.15],[-29.4,-14],[-27.6,-10.8],[-24.6,-9.4],[24.6,-9.4],[27.6,-10.8],[29.4,-14],[30.5,-30.15]];const g=G();const fr=P.paint('#1b1c1e',.6);
  put(B,pl(ar.slice().reverse(),.5,fr),0,0,0);put(B,P.holed(ar.slice().reverse(),[ar.map(p=>[p[0]*.965,p[1]<-30?-30.1:p[1]-1])],1,blk,.2),0,0,.2);
  put(B,bx(61,21,6.6,fr),0,-19.7,-3);
  {const d=G();d.add(cy(7,.5,HOLE,{seg:40}));put(d,rg(5.7,4.6,3.4,NI),0,0,.4);put(d,rg(4.6,3.5,4.2,NI2),0,0,.4);put(d,cy(3.5,.3,HOLE),0,0,.4);put(d,cy(1.5,2.6,k.mat('#b9bdbe',{metalness:.8,roughness:.3}),{seg:24}),0,0,.5);part('dc',put(B,d,-17.2,-21.9,.5),{zoom:3})}
  {const d=G();d.add(rb(33.4,15,.2,.8,HOLE));put(d,rb(31.7,13.5,1.6,.4,NI,.15),0,0,0);const L={g:'#46c25a',a:'#e2b21a'};for(const x of [-7.15,7.15]){const o=[[-6.5,-4.4],[6.5,-4.4],[6.5,2],[4,2],[4,3.6],[2.9,3.6],[2.9,5.4],[-2.9,5.4],[-2.9,3.6],[-4,3.6],[-4,2],[-6.5,2]];put(d,pl(o,.12,HOLE),x,0,1.6);for(let i=0;i<8;i++)put(d,bx(.45,2.4,.1,P.dk('#5a4a1c')),x+(i-3.5)*1.02,-2.9,1.75)}
   const lt=(q,c)=>{const e=G();for(const x of [-7.15,7.15]){put(e,rb(3.4,2.2,.5,.5,P.flat?P.dk(c,.35):0,.15),x+q*5,4.4,1.55)}return e};
   part('rj',put(B,d,7.4,-20.05,.4),{zoom:3});part('ll',put(B,lt(-1,L.g),7.4,-20.05,.4),{zoom:2.6});part('ls',put(B,lt(1,L.a),7.4,-20.05,.4),{zoom:2.6})}}
 P.backlight(root)};
function SBC441_GUIDE(){
const url='https://pubs.shure.com/view/guide/ADPSM/en-US.pdf';
const controls=[
{id:'slots',n:'Four charging slots',g:'top',what:'Put an SB910 battery or an ADXR receiver with its battery in each slot. You can mix them.',use:'The guide says to charge receivers with the power on. They can also switch on by themselves once full, so turn them off if you do not want sound from them.',spec:[['Charge time','3 hours'],['Charge current','1.25 A at most'],['Fits','SB910 batteries, ADXR receivers']],p:[14,64,66,87],k:'laden opladen batterij accu bodypack'},
{id:'lp',n:'Power light',g:'led',what:'Shows that the charger is on. There is no power switch.',spec:[['White','On'],['Red','Storage mode'],['Flashing white','Firmware is being updated']],p:[14,15,66],k:'led lamp stroom'},
{id:'lc',n:'Charging lights 1 to 4',g:'led',what:'One light per slot.',spec:[['Red','Charging'],['Green','Full'],['Amber','Storage mode: battery ready to put away'],['Flashing red','Storage mode: almost ready']],p:[14,65,66],k:'led lamp laden vol'},
{id:'le',n:'Error lights 1 to 4',g:'led',what:'Flash amber when a battery does not charge properly. Look at the charging light above it as well.',spec:[['Flashing','Charging stopped: dirty contacts, wrong temperature or worn-out battery'],['Flashing, charging light red','Battery too warm, stops at 80%'],['Flashing, charging light green','Full, but the battery is too warm or too cold'],['On at 4 chargers','Too many chargers linked, 4 is the limit']],p:[14,65,66],k:'storing fout error led'},
{id:'reset',n:'Reset button',g:'top',what:'Hold it to put the factory settings back, the network settings too.',use:'All lights flash and go out while the charger restarts. It then charges normally and gets its IP address automatically.',p:[14,67],k:'herstellen fabrieksinstellingen'},
{id:'stor',n:'Storage button',g:'top',what:'Hold it for 3 seconds to bring the batteries to the best voltage for storage, 3.8 V.',use:'Hold it again to go back to normal charging.',p:[14,66,67],k:'opslag bewaren storage mode'},
{id:'dc',n:'Power input',g:'back',what:'Connect the PS60 power supply here.',use:'Turn the lock nut tight by hand, never with pliers. Connect this cable before you put the plug in the mains.',spec:[['Power','15 V, 4.0 A at most']],p:[15,87],k:'voeding stroom adapter DC'},
{id:'rj',n:'Two network ports',g:'back',what:'Connect to a network to see the batteries and change settings in Wireless Workbench. The second port passes the network on.',spec:[['Speed','10/100 Mbps'],['Address','Automatic (DHCP) or manual']],p:[14,64,87],k:'netwerk ethernet LAN RJ45'},
{id:'ll',n:'Network status light (green)',g:'back',what:'Shows the network connection.',spec:[['Off','No connection'],['On','Connected'],['Flashing','Data is moving']],p:15,k:'led lamp netwerk link'},
{id:'ls',n:'Network speed light (amber)',g:'back',what:'Shows the speed.',spec:[['Off','10 Mbps'],['On','100 Mbps']],p:14,k:'led lamp netwerk snelheid'},
{id:'body',n:'Housing',g:'top',what:'Molded plastic and cast aluminum. On the bottom is a fold-out magnetic plate that links chargers together. It is not on the model, because we have no clear picture of the bottom.',spec:[['Size','60.3 x 78.8 x 216.5 mm'],['Weight','531 g'],['In use','-18 to 50 °C']],p:[15,87],k:'koppelen magneet link maat gewicht'}];
Guide({title:'SBC441',maker:'Shure',intro:'Charger with four slots and a network connection, for the ADXR receivers and SB910 batteries of Axient Digital PSM. Turn the model and tap a part.',example:'storage, red light, link chargers',
 manual:{name:'Axient Digital PSM guide (PDF)',url,date:'version 2.2, 2026-E'},sources:[{n:'Shure product page of the SBC441: three photos, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/sbc441'}],
 dist:13,center:[0,0,0],floor:-1.36,extras:[{id:'sto',n:'Lights in storage mode',on:false}],
 views:{front:{n:'Overview',az:-38,el:34,d:13},top:{n:'Top',az:0,el:88,d:14},leds:{n:'Front',az:0,el:30,d:11},back:{n:'Back',az:180,el:6,d:11}},
 groups:[{id:'top',n:'Slots and buttons'},{id:'led',n:'Lights'},{id:'back',n:'Back'}],
 start:{n:'Tap any part',what:'Drag to turn the charger. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Connect and start the charger',say:'aansluiten, stroom, power, install, setup',steps:['Connect the DC cable to the power input and turn the lock nut tight by hand.','Put the charger in place, then the plug in the mains.','The power light turns white.'],c:['dc','lp'],p:15},
 {n:'Charge a receiver or battery',say:'opladen, laden, charge, accu, batterij, bodypack',steps:['Put the ADXR receiver or the SB910 battery in a slot.','The charging light of that slot turns red.','Green means full. That takes up to 3 hours.'],c:['slots','lc'],p:[64,65,87]},
 {n:'Put batteries away for longer than 8 days',say:'storage mode, opslag, bewaren, 3.8 V, long term',steps:['Hold storage for 3 seconds until the power light turns red.','Wait. This can take hours. A charging light that flashes red means almost ready.','Amber means ready. Take the batteries out and keep them at 10 to 25 °C.','Hold storage again to go back to normal charging.','Repeat this every 6 months.'],c:['stor','lp','lc'],p:[66,67]},
 {n:'Find out why a battery does not charge',say:'error light, amber flashing, storing, laadt niet, knippert oranje',steps:['Check that the contacts of the battery are clean and undamaged.','Check the temperature. Below 0 or above 60 °C it stops.','Is the charging light red? The battery is too warm and stops at 80%. Let it cool below 45 °C.','Still wrong? The battery may be worn out. Replace it.'],c:['le','lc'],p:[65,66]},
 {n:'Link chargers together',say:'koppelen, magnet, magneet, splitter, meer laders, side by side',steps:['Fold out the magnetic plate on the bottom and put the chargers next to each other.','Link 4 chargers at most.','One power supply can feed two chargers with the splitter that comes with it.'],c:['body','dc'],p:[15,66]},
 {n:'Watch the batteries on a computer',say:'Wireless Workbench, netwerk, monitoring, remote, battery health',steps:['Connect a network port to the network of your computer.','The green light turns on.','Open Wireless Workbench.'],c:['rj','ll'],p:[14,15,64]},
 {n:'Charge with the network off',say:'power save mode, energie besparen, netwerk uit',steps:['Take the plug out of the mains.','Hold storage while you put the plug back.','Release it when the charging and error lights flash amber.','It lasts until you switch the charger off.'],c:['stor','lc','le'],p:66},
 {n:'Reset the charger',say:'reset, factory settings, fabrieksinstellingen, IP address',steps:['Hold reset until all lights flash and go out.','The charger restarts with an automatic IP address.'],c:['reset'],p:67}],
 modelNote:'The 3D model follows the size in the guide and Shure’s photos. It shows full batteries (green), as in the photo, or the storage mode.',
 unsure:['The guide draws the power light in the lower row. Shure’s photos show it in the upper row, so the model does too.','The depth of the slots is an estimate. The photos do not show how deep they are.'],
 gaps:['The bottom with the magnetic plate is not in any clear picture, so it is not on the model.','Shure’s logo is left off on purpose.']})}
