// Shure SBC240 and SBC220 networked chargers with two slots: 3D model and guides. No display. One case, different slots.
// Model, millimetres. Size: guides. Shape: Shure's photos, the drawings on p. 5 and the top view on p. 8 of the SBC220 guide.
// Front (+z) = the sloping end with the lights and the name, left (-x) = side with the connections.
const build=C=>k=>{
 const s=.045,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const root=k.group(null,0,0,0),blk=P.paint('#232426',.62),wel=P.paint('#121315',.45),INK='#e8eaea',W=88.74,D=210.82,h=C.H/2,ZS=74,by=[60,-27];
 const yt=z=>z<ZS?h:h-10*Math.pow((z-ZS)/(D/2-ZS),2),U=k.face(root,'top',0,u(h),0),L=k.face(root,'front',u(-W/2),0,0),bay=by.map(y=>rr(73.5,83,5.5,0,y));
 const on=(o,x,z,d=0)=>{const g=G(),a=z<ZS?0:Math.atan(20*(z-ZS)/Math.pow(D/2-ZS,2));put(root,g,x,yt(z),z);g.rotation.x=-Math.PI/2+a;put(g,o,0,0,d);return g};
 {const g=G(),TF=k.face(g,'top',0,u(h),0),R=9,O=rr(W,D,R),top=12.4;
  // foot part with the recess for the connections, middle part, sloping top
  const N=[[-W/2,67],[-W/2+8.5,67],[-W/2+8.5,8],[-W/2,8]],i=O.findIndex((p,j)=>{const q=O[(j+1)%O.length];return Math.abs(p[0]+W/2)<.01&&Math.abs(q[0]+W/2)<.01&&Math.abs(p[1]-q[1])>50}),dn=O[i][1]>0;
  const lo=[...O.slice(0,i+1),...(dn?N:N.slice().reverse()),...O.slice(i+1)];
  put(TF,pl(lo,14.5,blk),0,0,-2*h);put(TF,P.holed(O,bay,2*h-14.5-top,blk),0,0,-2*h+14.5);
  const n=O.length,rs=(d,f)=>rr(W-2*d,D-2*d,R-d).map(p=>[u(p[0]),u(f(-p[1])),u(-p[1])]);
  const dense=r=>{const o=[];r.forEach((p,j)=>{const q=r[(j+1)%r.length],m=Math.max(1,Math.round(Math.abs(p[2]-q[2])/u(5)));for(let e=0;e<m;e++)o.push(p.map((v,c)=>v+(q[c]-v)*e/m))});return o};
  const fix=(d,f)=>dense(rs(0,()=>0)).map((p,j)=>{const x=p[0]/s*0+p[0]/u(1),z=p[2]/u(1),X=x*(W-2*d)/W,Z=z*(D-2*d)/D;return [u(X),u(f(Z)),u(Z)]});
  const A=fix(0,()=>h-top),B=fix(0,z=>yt(z)-1),E=fix(.35,z=>yt(z)-.3),F=fix(1,z=>yt(z));for(const [a,b] of [[A,B],[B,E],[E,F]])g.add(SHLoft(k,[a,b],blk));
  const w=z=>{const c=D/2-R;return z<=c?W/2-1:W/2-R+Math.sqrt(Math.max(0,R*R-(z-c)*(z-c)))-1};
  // flat top with the two openings, then the slope in narrow strips
  {const o=[[-W/2+1,-ZS],[W/2-1,-ZS],[W/2-1,D/2-R],...[1,2,3,4,5].map(q=>[W/2-R+(R-1)*Math.cos(q*Math.PI/10),D/2-R+(R-1)*Math.sin(q*Math.PI/10)]),...[1,2,3,4,5].map(q=>[-W/2+R-(R-1)*Math.sin(q*Math.PI/10),D/2-R+(R-1)*Math.cos(q*Math.PI/10)])];put(TF,P.holed(o,bay,.8,blk),0,0,-.8)}
  const v=[],ix=[],m=26;for(let j=0;j<=m;j++){const z=ZS+(D/2-1-ZS)*j/m;for(const q of [-1,1])v.push(u(q*w(z)),u(yt(z)),u(z))}for(let j=0;j<m;j++)ix.push(2*j,2*j+2,2*j+1,2*j+1,2*j+2,2*j+3);const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();g.add(k.mesh(ge,blk));
  part('body',put(root,g,0,0,0),{zoom:7})}
 // slots
 {const g=G();by.forEach((y,n)=>{const e=G();
   for(const x of [-36.6,36.6])put(e,bx(.4,82.4,48,wel),x,0,-26.5);for(const q of [-41.3,41.3])put(e,bx(73,.4,48,wel),0,q,-26.5);put(e,rb(73,82.4,.4,5,wel),0,0,-50);
   C.slot({e,put,rb,bx,cy,pl,rg,P,rr,wel,GOLD,HOLE,NI});
   const t=P.text(String(n+1),{h:C.nh||4.6,color:INK,w:400});if(C.nr)t.rotation.z=C.nr;put(e,t,...C.np);put(g,e,0,y,0)});part('slots',put(U,g,0,0,0),{zoom:7})}
 // lights: charging on the left, error on the right, power below
 {const led=(x,z,c)=>on((()=>{const g=G();g.add(cy(1.05,.06,HOLE,{seg:20}));g.add(P.flat(cy(.82,.1,P.ink(c||'#3a3c3e'),{seg:20})));return g})(),x,z,.05),X=-31,zs=[82,87.3],grp=(l,c)=>{const g=G();l.forEach(p=>g.add(led(p[0],p[1],c)));return g};
  const two=(a,b)=>{const g=G();root.add(g);g.add(a,b);k.extra('sto',a,true);k.extra('sto',b);return g},ch=zs.map(z=>[X,z]);
  part('lp',two(grp([[X,92.6]],C.pw),grp([[X,92.6]],'#ff2a2a')),{zoom:3});part('lc',two(grp(ch,'#35e05a'),grp(ch,'#ffa21c')),{zoom:3});const er=grp(zs.map(z=>[X+7.4,z]));root.add(er);part('le',er,{zoom:3});
  zs.forEach((z,i)=>on(P.text(String(i+1),{h:3,color:INK,w:500}),X+3.7,z,.08));
  const a=P.text('SBC',{h:4.2,color:INK,w:400}),b=P.text(C.n,{h:4.2,color:INK,w:700}),w=G();put(w,a,-5.7,0,0);put(w,b,5.4,0,0);on(w,28,91,.08)}
 // left side: two charger connectors, recess with DC and network, reset and storage
 {const f=P.paint('#1a1b1d',.6);for(const [n,z] of [[1,-84],[2,2]]){const g=G();g.add(rg(10.6,9.3,.7,NI));g.add(cy(9.3,.15,wel,{seg:48}));put(g,cy(6.7,.8,P.dk('#0f1011',.8),{seg:48}),0,0,.1);if(n==1)g.userData.a=1;part('link'+n,put(L,g,z,5.3,.05),{zoom:4})}
  const y0=-h+7,I=put(L,G(),0,0,-8.45);put(I,bx(59,14.4,.3,f),-37.5,-h+7.25,.1);
  {const g=G();g.add(cy(6,1.2,NI2,{seg:6}));put(g,rg(4.6,3.3,8,NI),0,0,1);for(let q=0;q<7;q++)put(g,rg(4.75,4.5,.4,NI2),0,0,2+q);put(g,cy(3.4,.2,HOLE),0,0,3);put(g,cy(1,5.6,GOLD,{seg:20}),0,0,2);part('dc',put(I,g,-45,-h+7,.3),{zoom:3})}
  {const g=G();g.add(P.holed(rr(16,13.4,.4),[rr(12.6,9.4,.2)],6.4,NI,.12));put(g,bx(12.6,9.4,.2,HOLE),0,0,0);for(let i=0;i<8;i++)put(g,bx(.45,.3,4.6,GOLD),(i-3.5)*1.02,3.4,3.4);put(g,bx(5.6,2.6,.2,HOLE),0,-4.8,6.3);part('rj',put(I,g,-16.2,-h+7,.3),{zoom:3});
   for(const [id,x,c] of [['ls',-5.6,'#d9a21b'],['ll',5.6,'#35b34a']])part(id,put(I,rb(3.2,2.2,.4,.4,P.dk(c,.35),.1),-16.2+x,-h+2,6.7),{zoom:2.6})}
  const y1=-h+7;put(L,P.outline(22,7.4,3.7,0,0,.25),64.5,y1,.05);L.children[L.children.length-1].material=P.ink('#4a4c4f');
  for(const [id,z,t,tx,ty] of [['reset',57,'reset',47,2.6],['stor',72,'storage',86.5,-2.4]]){const g=G();g.add(cy(2.4,.1,HOLE,{seg:28}));put(g,cy(1.7,.14,P.paint('#2a2b2d'),{seg:24}),0,0,0);part(id,put(L,g,z,y1,.02),{zoom:2.8});put(L,P.text(t,{h:2.6,color:INK,w:400}),tx,y1+ty,.05)}}
 P.backlight(root)};
// shared text of both guides. C: n, H, page numbers
const SBC2=C=>{const g=C.pg,url=`https://pubs.shure.com/view/guide/SBC${C.n}/en-US.pdf`;
const controls=[
{id:'slots',n:'Two charging slots',g:'top',what:C.fits,use:'Do not put in a transmitter that has AA batteries. Switch transmitters off first: they can turn on by themselves once full.',spec:[['Charge time','1 hour for 50%, 3 hours for 100%'],['Charge current',C.amp],...C.fs],p:[g.ctl,g.save,g.chg,g.spec],k:'laden opladen batterij accu zender transmitter'},
{id:'lp',n:'Power light',g:'led',what:'Shows that the charger is on. There is no power switch.',spec:[['White',C.white],['Red','Storage mode'],['Flashing white','Firmware is being updated']],p:C.n==220?[6,9]:[5,9],k:'led lamp stroom'},
{id:'lc',n:'Charging lights 1 and 2',g:'led',what:'One light per slot.',spec:[['Red','Charging'],['Green','Full'],['Amber','Storage mode: battery ready to put away'],['Flashing red','Storage mode: almost ready']],p:[6,g.chg,9],k:'led lamp laden vol'},
{id:'le',n:'Error lights 1 and 2',g:'led',what:'Flash amber when a battery does not charge properly. Look at the charging light next to it as well.',spec:[['Flashing','Charging stopped: dirty contacts, wrong temperature or worn-out battery'],['Flashing, charging light red','Battery too warm, stops at 80%'],['Flashing, charging light green','Full, but the battery is too warm or too cold'],['On at 4 chargers','Too many chargers linked, 4 is the limit']],p:[6,9],k:'storing fout error led'},
{id:'dc',n:'Power input',g:'side',what:'Connect the PS60 power supply here.',use:'Turn the lock nut tight by hand, never with pliers. Connect this cable before you put the plug in the mains.',spec:[['Power',C.pow]],p:[6,g.spec],k:'voeding stroom adapter DC'},
{id:'rj',n:'Network port',g:'side',what:'Connect to a network to see the batteries and change settings in Wireless Workbench. Control systems such as AMX or Crestron can use it too.',spec:[['Speed','10/100 Mbps'],['Address','Automatic (DHCP) or manual'],['Control port','TCP 2202']],p:[6,g.wwb,g.ctrl,g.net],k:'netwerk ethernet LAN RJ45 AMX Crestron'},
{id:'ls',n:'Network speed light (amber)',g:'side',what:'Shows the speed.',spec:[['Off','10 Mbps'],['On','100 Mbps']],p:6,k:'led lamp netwerk snelheid'},
{id:'ll',n:'Network status light (green)',g:'side',what:'Shows the network connection.',spec:[['Off','No connection'],['On','Connected'],['Flashing','Data is moving']],p:6,k:'led lamp netwerk link'},
...[1,2].map(n=>({id:'link'+n,n:`Charger connector ${n}`,g:'side',what:'Links chargers side by side. Up to 4 share one power supply and one network cable.',use:'Take the plug out first. Put the screws in, line the chargers up and tighten with the Allen wrench, not too tight.'+(C.n==220?' You can mix SBC220 and SBC240 chargers. A rubber cover sits in the hole.':' The SBC240 guide says to link SBC240 chargers only. The SBC220 guide allows a mix of both.'),p:[C.n==220?6:6,7,8],k:'koppelen link schroef inbus rubber'})),
{id:'reset',n:'Reset button',g:'side',what:'Hold it to put the factory settings back, the network settings too.',use:'All lights flash and go out while the charger restarts. It then charges normally and gets its IP address automatically.',p:[C.n==220?6:5,10],k:'herstellen fabrieksinstellingen'},
{id:'stor',n:'Storage button',g:'side',what:'Hold it for 3 seconds to bring the batteries to the best voltage for storage, 3.8 V.',use:'Hold it again to go back to normal charging.',p:[6,C.n==220?10:9],k:'opslag bewaren storage mode'},
{id:'body',n:'Housing',g:'top',what:'Molded plastic. Three mounting points on the bottom let you hang it upright on a wall. The guide has no drawing of the bottom, so it is not on the model.',spec:[['Size',C.size],['Weight','0.45 kg without batteries'],['In use',C.temp]],p:g.body,k:'ophangen muur maat gewicht'}];
Guide({title:'SBC'+C.n,maker:'Shure',intro:C.intro,example:'storage, red light, link chargers',
 manual:{name:`SBC${C.n} guide (PDF)`,url,date:C.date},sources:[{n:`Shure product page of the SBC${C.n}: photos, used for shape, colors and positions`,url:'https://www.shure.com/en-US/products/accessories/sbc'+C.n},...(C.src||[])],
 dist:13,center:[0,0,0],floor:-C.H/2*.045,extras:[{id:'sto',n:'Lights in storage mode',on:false}],
 views:{front:{n:'Overview',az:-40,el:32,d:13},top:{n:'Top',az:0,el:88,d:13.5},leds:{n:'Front',az:-12,el:42,d:11},side:{n:'Connections',az:-90,el:6,d:12.5}},
 groups:[{id:'top',n:'Slots'},{id:'led',n:'Lights'},{id:'side',n:'Left side'}],
 start:{n:'Tap any part',what:'Drag to turn the charger. Tap a part to read what it does.'},controls,build:build(C),
 tasks:[
 {n:'Connect and start the charger',say:'aansluiten, stroom, power, install, setup',steps:['Connect the DC cable to the power input and turn the lock nut tight by hand.','Put the charger in place, then the plug in the mains.','The power light turns white.'],c:['dc','lp'],p:6},
 {n:'Charge a transmitter or battery',say:'opladen, laden, charge, accu, batterij, bodypack, handheld',steps:['Switch the transmitter off.','Put the transmitter or the battery in a slot.','The charging light of that slot turns red.','Green means full. Half full takes 1 hour, full takes 3 hours.'],c:['slots','lc'],p:[g.chg,g.spec]},
 {n:'Put batteries away for longer than 8 days',say:'storage mode, opslag, bewaren, 3.8 V, long term',steps:['Hold storage for 3 seconds until the power light turns red.','Wait. This can take hours. A charging light that flashes red means almost ready.','Amber means ready. Take the batteries out and keep them at 10 to 25 °C.','Hold storage again to go back to normal charging.','Repeat this every 6 months.'],c:['stor','lp','lc'],p:C.n==220?10:[9,10]},
 {n:'Find out why a battery does not charge',say:'error light, amber flashing, storing, laadt niet, knippert oranje',steps:['Check that the contacts of the battery are clean and undamaged.','Check the temperature. Below 0 or above 60 °C it stops.','Is the charging light red? The battery is too warm and stops at 80%. Let it cool below 45 °C.','Still wrong? The battery may be worn out. Replace it.'],c:['le','lc'],p:9},
 {n:'Link chargers together',say:'koppelen, meer laders, share power, one power supply, side by side',steps:['Take the plug out of the mains.','Put the screws into the charger connectors.','Line the chargers up and tighten the screws with the Allen wrench. Do not overtighten.','Link 4 chargers at most.','Connect the power supply and the network cable to one of them.'],c:['link1','link2','dc','rj'],p:7},
 {n:'Watch the batteries on a computer',say:'Wireless Workbench, netwerk, monitoring, battery health, cycles, conditie accu',steps:['Connect the network port to the network of your computer.','Open Wireless Workbench and choose the network.','Open the charger in the Inventory tab.','Its panel shows charge, health, number of cycles and temperature.'],c:['rj','ll'],p:[10,11]},
 {n:'Give the charger a fixed IP address',say:'manual IP, DHCP, vast adres, netwerk instellen',steps:['Open the panel of the charger in Wireless Workbench.','Click the gear icon.','Set the IP mode and the IP address.'],c:['rj'],p:11},
 {n:'Charge with the network off',say:'power save mode, energie besparen, netwerk uit',steps:['Take the plug out of the mains.','Hold storage while you put the plug back.','Release it when the charging and error lights flash amber.','It lasts until you switch the charger off.'],c:['stor','lc','le'],p:7},
 {n:'Mount it upright on a wall',say:'ophangen, muur, wall mount, vertical',steps:['Use 3 screws, size #6 with a round or pan head, in a hard surface.','Turn the charger so that the two mounting points are on top.','Charge only loose batteries in this position, no transmitters.'],c:['body','slots'],p:C.n==220?12:[11,12]},
 {n:'Reset the charger',say:'reset, factory settings, fabrieksinstellingen, IP address',steps:['Hold reset until all lights flash and go out.','The charger restarts with an automatic IP address.'],c:['reset'],p:10}],
 modelNote:'The 3D model follows the size in the guide and Shure’s photos and drawings. It shows full batteries (green), or the storage mode.',
 unsure:['The depth and the small steps inside the slots are simplified. The photos do not show how deep they are.',...(C.un||[])],
 gaps:['The bottom and the right side are not in any picture, so they are plain on the model.','Shure’s logo is left off on purpose.']})};
function SBC240_GUIDE(){SBC2({n:'240',H:65.25,pw:'#ffffff',np:[-30.5,-34.6,-1.1],nr:0,pg:{ctl:6,save:7,chg:8,spec:12,wwb:10,ctrl:11,net:13,body:[11,12,13]},date:'version 2.2, 2021-E',
 intro:'Charger with two slots and a network connection, for Axient Digital ADX1, ADX2 and ADX2FD transmitters. Turn the model and tap a part.',
 fits:'Put a transmitter with its Shure battery, or a loose battery, in each slot. You can mix them.',fs:[['Batteries','SB910, SB920'],['Transmitters','ADX1, ADX2, ADX2FD']],amp:'1.25 A at most',white:'On',pow:'15 V, 3.33 A at most',size:'65.25 x 88.74 x 210.82 mm',temp:'-18 to 50 °C',
 slot:({e,put,rb,P,rr,wel,HOLE,bx})=>{const o=[[-27,38.4],[30,38.4],[33,35.4],[33,-20],[27.5,-20],[27.5,-27],[30,-29],[30,-35],[26,-38.4],[-20,-38.4],[-20,-29],[-33.6,-29],[-33.6,-3],[-27,-3]];
  put(e,P.holed(rr(73.5,83,5.5),[o],1.2,wel,.25),0,0,-2.7);
  put(e,rb(13,38,44,1.6,wel,.5),24,19.4,-48);put(e,rb(9,17,31,1.4,wel,.5),13.5,9,-48);put(e,rb(40,6,31,1.4,wel,.5),-6,31,-48);put(e,rb(7,30,31,1.4,wel,.5),-24,19,-48);put(e,rb(10,8,37,1.2,wel,.4),-28,-1,-48);
  put(e,rb(66,30,20,2,wel,.6),0,-22,-48);put(e,rb(62,20,.3,2,P.paint('#0b0c0d',.4)),0,-21,-27.9);put(e,rb(7,9,38,1,wel,.4),30.5,-22,-48)}})}
function SBC220_GUIDE(){SBC2({n:'220',H:66.31,pw:'#ffffff',np:[-30.6,-35.4,-.98],pg:{ctl:6,save:7,chg:8,spec:13,wwb:10,ctrl:12,net:14,body:[12,13]},date:'version 6.0, 2025-H',
 intro:'Charger with two slots and a network connection, for ULX-D, QLX-D, Axient Digital and in-ear bodypacks with SB900 batteries. Turn the model and tap a part.',
 fits:'Put a transmitter or receiver with its Shure battery, or a loose battery, in each slot. You can mix them.',fs:[['Batteries','SB900 series'],['Fits','AD1, AD2, QLXD1, QLXD2, ULXD1, ULXD2, P9RA, P9RA+, P10R, P10R+'],['P3RA and P9HW','Only when switched on, with Auto Off disabled'],['Does not fit','UR5']],amp:'0.75 A at most',white:'Batteries are charging',pow:'15 V, 4 A at most',size:'66.31 x 88.74 x 210.82 mm',temp:'0 to 45 °C',
 un:['In Shure’s photo of the SBC220 the power light looks green. The guide says white. The model follows the guide.'],
 slot:({e,put,rb,bx,cy,P,rr,wel,GOLD,HOLE,NI})=>{put(e,P.holed(rr(73.5,83,5.5),[rr(70.5,80,4.4)],1.2,wel,.25),0,0,-2.7);
  put(e,rb(10,7.4,1.2,1.2,wel,.2),-31,-35.6,-2.3);
  // back part: raised block with a slot for the linking screw, two guide rails
  put(e,P.holed(rr(70,52,2,0,14),[[[-10.8,22.5],[9,22.5],[9,-7.5],[-21,-7.5],[-21,.6],[-21,14.4],[-10.8,14.4]].reverse()],26,wel,.4),0,0,-48);
  for(const x of [-26.9,26.9])put(e,rb(4.4,50,34,1,wel,.4),x,14.6,-48);
  // front trough for the battery, bulge for the handheld
  put(e,P.holed(rr(70,29,2,0,-26.6),[rr(66,17,1.6,0,-23.2)],22,wel,.4),0,0,-48);put(e,cy(19,.4,P.paint('#0c0d0e',.4),{seg:48}),0,-24,-37);put(e,cy(9,.5,P.paint('#26282a',.5),{seg:40}),0,-24.6,-36.9);
  for(let i=0;i<4;i++)put(e,rb(.9,5,.6,.2,GOLD),(i-1.5)*1.9,-3.4,-21.6);for(let i=0;i<5;i++)put(e,rb(.9,5,.6,.2,GOLD),(i-2)*1.9,-14.6,-25.7)}})}
