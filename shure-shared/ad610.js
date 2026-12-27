// Shure AD610 ShowLink access point: 3D model and guide. No display. Pages: AD610 guide 4.4 (2026-J), 16 pages.
// Model, millimetres. Size: guide (190 x 102 x 47, without antennas; the 190 includes the scanning antenna). Shape: Shure's photo of the underside and the drawings on p. 4, 8 and 9.
// Upright: +y up, front (+z) = the smooth side, -x = the narrow side with the lights, back = the side with the 1/4 inch thread.
const build=k=>{
 const s=.045,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const root=k.group(null,0,u(6),0),blk=P.paint('#222427',.65),pla=P.paint('#1d1e20',.6),gry=P.paint('#4d4f52',.55),INK='#d9dcdc',H=82.5;
 // cross-section, seen with the front up. d = inset
 const sec=d=>{const a=[[-51+d,9.6-d*.35],[-34.8+d*.35,22.6-d],[7.3-d*.3,22.6-d],[10.4-d*.3,20.5-d],[37-d*.2,20.5-d]];for(let i=1;i<16;i++){const t=Math.PI/2-i/16*Math.PI/2;a.push([37+(14-d)*Math.cos(t),(20.5-d)*Math.pow(Math.sin(t),.8)])}a.push([51-d,0]);return [...a,...a.slice(0,-1).reverse().map(p=>[p[0],-p[1]])]};
 const ring=(d,y)=>sec(d).map(p=>[p[0],y,p[1]]),skin=(L,m)=>{const g=G();g.add(P.skin(L.map(q=>ring(...q)).reverse(),m));return g};
 // flat cap across the section; up = 1 faces up
 const lid=(d,y,m,up,hl=[])=>{const f=k.face(root,up?'top':'bottom',0,u(y),0),pts=sec(d).map(p=>[p[0],up?-p[1]:p[1]]);return [f,P.holed(up?pts:pts.slice().reverse(),hl,.6,m)]};
 // body
 {const g=G();g.add(skin([[1.1,H-18],[1.1,-H+22]],blk));const F=k.face(g,'left',0,0,u(21.4));for(const x of [-34,9.2,34])put(F,bx(.35,123,.12,HOLE),x,1,x==34?-2.2:0);part('body',put(root,g,0,0,0),{zoom:8})}
 // end caps
 {const g=G();g.add(skin([[1,-H+24],[0,-H+22.6],[0,-H+14],[.8,-H+13],[3.2,-H+.4],[3.6,-H],[3.7,-H+1.8]],gry));part('capb',put(root,g,0,0,0),{zoom:7})}
 {const g=G();g.add(skin([[3.5,H-2.6],[3.4,H],[2.9,H-.5],[.8,H-10],[0,H-10.6],[0,H-18.6],[1,H-19.6]],gry));put(root,g,0,0,0);const [f,l]=lid(3.6,H-2.4,P.paint('#1b1c1e',.7),1);put(f,l,0,0,0);
  // rim of the top cap with small notches, as drawn
  for(const [x,z,r] of [[-18,19.6,0],[0,19.6,0],[-18,-19.6,0],[0,-19.6,0],[-47.2,0,Math.PI/2]]){const b=bx(5,3,2.6,HOLE);b.rotation.y=r;put(root,b,x,H-1.3,z)}}
 // blocks at the back that keep it clear of the wall
 {const g=G(),B=k.face(g,'right',0,0,u(-20.8));for(const y of [-H+31,H-27])for(const x of [30.5,-30])put(B,(()=>{const q=G();q.add(rb(17,13.6,5.2,1.6,pla,.7));put(q,cy(1.7,.1,HOLE),0,0,5.2);return q})(),x,y,-1.6),put(B,bx(46,6,2,pla),0,y,.5);part('feet',put(root,g,0,0,0),{zoom:6})}
 // 1/4 inch thread in a plate
 {const B=k.face(root,'right',0,0,u(-21.4)),g=G();g.add(P.holed(rr(21,25,2),[rr(6.4,6.4,3.2)],1.2,k.mat('#55585b',{metalness:.7,roughness:.5}),.2));g.add(cy(3.3,.15,HOLE));for(const h of [.4,.8])put(g,rg(3.3,2.8,.25,NI2),0,0,h);for(const x of [-1,1])for(const y of [-1,1])put(g,P.screw(1.5,.5,'#7d8184'),x*7.6,y*9.6,1);part('quarter',put(B,g,13.7,-3,0),{zoom:3})}
 // narrow side with print and lights
 {const S=k.face(root,'front',u(-49.9),0,0),tx=(t,h,x,y,w=400)=>{const m=P.text(t,{h,color:INK,w});m.rotation.z=-Math.PI/2;put(S,m,x,y,.06)},top=H-19.6;
  tx('SHURE',5,5,top-17,700);tx('AD610',3.6,5,top-39);tx('ShowLink Access Point',2,-4.4,top-18);
  const icon=(kind,y)=>{const g=G(),i=P.ink(INK),ln=(x,yy,w,h,a=0)=>{const b=P.flat(bx(w,h,.03,i));b.rotation.z=a;put(g,b,x,yy,0)};
   if(kind=='net')g.add(P.net(INK,.62));
   if(kind=='pow'){const a=[];for(let q=0;q<=26;q++){const t=.65+Math.PI/2+q/26*(Math.PI*2-1.3);a.push([Math.cos(t)*1.3,Math.sin(t)*1.3])}for(let q=1;q<a.length;q++)ln((a[q][0]+a[q-1][0])/2,(a[q][1]+a[q-1][1])/2,.36,.26,Math.atan2(a[q][1]-a[q-1][1],a[q][0]-a[q-1][0]));ln(0,1.1,.26,1.5)}
   if(kind=='dat')for(const q of [-1,1]){ln(0,q*.6,2.2,.26);ln(q*.75,q*.6+.4,1,.26,-q*.8);ln(q*.75,q*.6-.4,1,.26,q*.8)}
   g.rotation.z=-Math.PI/2;put(S,g,-4.8,y,.06)};
  [['data',72.5,'#2f9bff','dat'],['pwr',83,'#35e05a','pow'],['eth',93,'#35e05a','net']].forEach(([id,d,c,ic])=>{const y=top-d,g=G();g.add(rg(1.7,1.2,.3,HOLE));g.add(P.flat(cy(1.25,.3,P.ink(c),{seg:20})));part(id,put(S,g,1.2,y,.05),{zoom:2.6});icon(ic,y)});
  // M6 thread in the bottom cap, on the sloping side
  const g=G();g.add(P.holed(rr(9.4,9.4,1.6),[rr(6,6,3)],.7,gry,.15));g.add(cy(3.1,.12,HOLE));put(g,rg(3.05,2.6,.25,NI2),0,0,.35);const t=P.text('M6',{h:1.9,color:INK,w:600});t.rotation.z=-Math.PI/2;put(g,t,6,1,.05);const w=G();w.add(g);g.rotation.x=.2;part('m6',put(S,w,0,-H+6.4,-.95),{zoom:3})}
 // antennas: base with an SMA nut, swivel joint, cone, rod
 const ant=bend=>{const g=G(),m=P.paint('#1b1c1e',.75);g.add(cy(3.6,2.2,GOLD,{seg:6}));put(g,cy(4.6,16,m,{seg:32}),0,0,2);for(const z of [5,7])put(g,rg(4.75,4.5,.3,HOLE),0,0,z);const a=G();
   put(a,rb(6.4,9.4,14,2.6,m,.5),0,0,1);const pin=cy(1.3,8,k.mat('#3a3c3f',{metalness:.5,roughness:.5}),{seg:20});const pg=G();pg.add(pin);pin.position.z=u(-4);pg.rotation.y=Math.PI/2;put(a,pg,0,0,4);
   put(a,cy(4.8,52,m,{seg:32,top:3.2}),0,0,14);for(const z of [30,32.6,35])put(a,rg(4.45-(z-14)*.03,4,.25,HOLE),0,0,z);put(a,cy(2.35,28,m,{seg:24}),0,0,66);put(a,cy(2.75,6.4,m,{seg:24}),0,0,94);put(a,cy(2.75,1.1,m,{seg:24,top:1.7}),0,0,100.4);
   if(bend)a.rotation.x=Math.PI/2;put(g,a,0,0,17.4);return g};
 {const up=k.face(root,'top',0,u(H-2),0),A=G(),B=G();for(const x of [-24.5,23]){put(A,ant(0),x,0,0);put(B,ant(1),x,0,0)}const g=G();g.add(A,B);part('ants',put(up,g,0,0,0),{zoom:9});k.extra('hor',A,true);k.extra('hor',B)}
 // underside: x to the right, front up (as in the photo)
 {const D=k.face(root,'bottom',0,u(-H),0),oc=d=>[[-42+d,9.5-d*.4],[-37+d*.4,15.3-d],[-14.5,15.3-d],[-12.5,18.6-d],[-2.6,18.6-d],[-.6,15.3-d],[7-d*.4,15.3-d],[12.5-d,9-d*.4],[12.5-d,-8+d*.4],[7-d*.4,-12.8+d],[-.6,-12.8+d],[-2.6,-18+d],[-12.5,-18+d],[-14.5,-12.8+d],[-37+d*.4,-12.8+d],[-42+d,-8+d*.4]].map(p=>[-p[0],p[1]]);
  const E=G();E.scale.set(1,1,1);D.add(E);const X=x=>x;
  const flip=pts=>pts.map(p=>[-p[0],p[1]]);
  const f=P.paint('#141517',.62),hl=flip(oc(0)).reverse();
  put(E,P.holed(sec(3.6).slice().reverse(),[hl],1.4,f,.2),0,0,-1.2);put(E,pl(flip(oc(-.4)),.4,f),0,0,-1.5);put(E,P.holed(flip(oc(1.6)),[flip(oc(2.6)).reverse()],.5,f,.1),0,0,-1.1);
  for(const [x,y] of [[-40,12.6],[-40,-12.4],[17.2,13.2],[17.2,-12.3]]){put(E,cy(3.2,.2,HOLE),x,y,.2);put(E,P.screw(2.4,1,'#3a3c3f'),x,y,.2)}
  // power
  {const g=G();g.add(rg(7.8,6.9,.6,f));put(g,cy(5.6,.8,NI2,{seg:40}),0,0,.2);put(g,cy(5.2,1.8,NI,{seg:6}),0,0,.9);put(g,rg(4,2.7,5.4,NI),0,0,2.4);for(const z of [3.4,4.4,5.4,6.4])put(g,rg(4.15,3.9,.35,NI2),0,0,z);put(g,cy(2.75,.2,HOLE),0,0,2.5);put(g,cy(.95,4,GOLD,{seg:20}),0,0,2.6);part('dc',put(E,g,-30.2,0,-1),{zoom:3})}
  put(E,P.text('15VDC 600mA',{h:1.45,color:INK,w:500}),-28.6,11,-1.02);
  {const g=G(),i=P.ink(INK),l=(x,y,w,h)=>put(g,P.flat(bx(w,h,.03,i)),x,y,0);l(-4.2,.35,2.4,.22);for(const x of [-5.1,-4.2,-3.3])l(x,-.35,.55,.22);l(1.4,0,1,.2);l(3,0,1.4,.2);l(4.7,0,.9,.2);l(6.2,0,1.2,.2);l(6.2,0,.2,1.2);put(g,P.flat(cy(.45,.03,i,{seg:20})),3.2,0,0);put(g,P.flat(rg(1,.8,.03,i)),3.2,0,0);put(E,g,-27.6,8.6,-1.02)}
  {const g=G();g.add(rg(2.3,1.4,.4,f));put(g,cy(1.4,.1,HOLE),0,0,.05);put(g,cy(.85,.3,P.dk('#6a5240',.6),{seg:20}),0,0,.05);part('reset',put(E,g,-26.8,-9.4,-1),{zoom:2.4})}
  put(E,P.text('reset',{h:2.1,color:INK,w:500}),-20.6,-8.7,-1.02);put(E,P.net(INK,.62),7.4,.2,-1.02);
  // locking Ethernet socket
  {const g=G(),b=P.dk('#101113',.6);g.add(cy(11.8,1,f,{seg:48}));put(g,rg(11.3,9.6,2.2,NI,),0,0,.6);put(g,cy(9.7,.3,b),0,0,.6);put(g,cy(8.6,1.4,b,{seg:48}),0,0,.7);put(g,P.rj45(13.2,10.6,'#141517','#141517'),0,-.6,1.5);for(const x of [-1,1])put(g,rb(1.5,4,1,.4,NI2,.1),x*7.6,.2,1.9);
   put(g,rb(10.4,6,.9,2.6,NI,.25),0,14,1.8);put(g,rb(4,4,.9,.5,NI,.1),0,10.6,1.5);put(g,P.text('PUSH',{h:2.1,color:'#3a3d40',w:500}),0,13.4,2.75);
   for(const [x,y] of [[-10.1,10.8],[9.9,-9.9]]){put(g,cy(3.3,.5,f),x,y,0);put(g,P.screw(2.8,1.3,'#26282a'),x,y,.4)}
   part('rj',put(E,g,-7.6,0,-1),{zoom:3.4})}
  // scanning antenna
  {const g=G(),m=P.paint('#1f2022',.7);g.add(cy(15.4,.6,HOLE,{seg:64}));put(g,cy(14.8,13,m,{seg:64,top:14.4}),0,0,0);put(g,cy(14.4,10.6,m,{seg:64,top:11.8}),0,0,13);put(g,cy(11.8,1.4,m,{seg:64,top:10.6}),0,0,23.6);put(g,rg(8.6,8.4,.06,P.paint('#101113',.8)),0,0,25);part('scan',put(E,g,32.2,0,0),{zoom:4})}
 }
 P.backlight(root)};
function AD610_GUIDE(){
const url='https://pubs.shure.com/view/guide/AD610/en-US.pdf';
const WB='Wireless Workbench (Shure’s free computer program)';
const controls=[
{id:'ants',n:'Two 2.4 GHz antennas',g:'rf',what:'They send and receive the ShowLink remote control signal. You can take them off.',use:'Set both upright. The swivel joint lets you do that in every mounting position.',spec:[['Connector','2 x SMA, 50 Ω'],['Frequencies','2.40 to 2.4835 GHz, 16 channels'],['Range','150 m typical, 500 m outdoors in line of sight'],['Optional','AXT644 directional patch antenna']],p:[4,8,12],k:'antenne bereik SMA'},
{id:'scan',n:'Scanning antenna',g:'rf',what:'It checks the 2.4 GHz band all the time and finds the best channel. When there is interference, the access point moves to a clear channel.',use:'You do not set this here. You can turn channel agility off in Wireless Workbench to find a fault.',spec:[['Sensitivity','-106 dBm, typical']],p:[5,6,12],k:'channel agility kanaal storing wifi'},
{id:'data',n:'ShowLink data light (blue)',g:'led',what:'Shows whether linked devices talk to the access point.',spec:[['On','Linked, no data being sent'],['Flashing','Sending data. Faster means more activity']],p:4,k:'led lamp blauw'},
{id:'pwr',n:'Power light',g:'led',what:'Its color tells you where the power comes from.',spec:[['Green','On, power over the network cable (PoE)'],['Amber','On, power from the external supply'],['Flashing red','Answers the flash command sent from a distance']],p:4,k:'led lamp stroom voeding identify'},
{id:'eth',n:'Ethernet light (green)',g:'led',what:'Shows the network connection.',spec:[['On','Connected, no traffic'],['Flashing','Connected, flashes along with the data traffic']],p:4,k:'led lamp netwerk'},
{id:'rj',n:'Ethernet connector',g:'con',what:'Network connection. The same cable can power the access point.',use:'Use a Cat 5 cable to a port with Power over Ethernet, for example on an Axient receiver or a Shure switch.',spec:[['Speed','10/100 Mbps'],['Power','PoE Class 1, 36 to 57 V'],['Address','Automatic (DHCP) or manual']],p:[5,6,12,13],k:'netwerk PoE stroom RJ45 LAN'},
{id:'dc',n:'Connector for the external power supply',g:'con',what:'Power when the network has no PoE.',use:'Plug in the supply and tighten its locking ring. You still need the network cable for control.',spec:[['Voltage','15 V DC, 600 mA'],['Supply','PS43']],p:[5,7,12],k:'voeding adapter stroom'},
{id:'reset',n:'Reset button',g:'con',what:'Puts the factory settings back.',use:'It sets the address mode to DHCP, turns channel agility on, sets the device ID to AD610 and clears the list of linked devices.',p:[5,7],k:'herstellen fabrieksinstellingen'},
{id:'quarter',n:'1/4"-20 thread',g:'mnt',what:'For mounting on a wall.',use:'A qualified person must do this, with fixings that suit the wall.',p:[4,5,8],k:'muur wandmontage schroefdraad mount'},
{id:'m6',n:'M6 x 1.0 thread',g:'mnt',what:'For a safety cable.',p:5,k:'veiligheidskabel safety'},
{id:'feet',n:'Blocks on the back',g:'mnt',what:'You see them in the drawings, on the side with the 1/4" thread. The guide does not explain them.',p:[4,8],k:'achterkant steun'},
{id:'capb',n:'Bottom end cap',g:'mnt',what:'Holds the connectors, the reset button and the M6 thread.',p:[4,5]},
{id:'body',n:'Housing',g:'mnt',what:'Extruded aluminum. One access point controls up to 24 Axient devices that have ShowLink.',spec:[['Size','190 x 102 x 47 mm, without antennas'],['Weight','464 g, without antennas'],['Protection','IPX3'],['In use','-18 to 60 °C']],p:[6,11,12],k:'capaciteit maat gewicht'}];
Guide({title:'AD610',maker:'Shure',intro:'ShowLink access point. It lets you change the settings of Axient transmitters from a distance while they are in use. Turn the model and tap a part.',example:'antenna, reset, PoE, power light',
 manual:{name:'AD610 guide (PDF)',url,date:'version 4.4, 2026-J'},sources:[{n:'Shure product page of the AD610: two photos, used for the underside and the colors',url:'https://www.shure.com/en-US/products/accessories/ad610'}],
 dist:17,center:[0,1.6,0],floor:-4.6,extras:[{id:'hor',n:'Antennas turned for lying flat',on:false}],
 views:{front:{n:'Overview',az:-35,el:12,d:20.5},side:{n:'Lights',az:-80,el:2,d:12},under:{n:'Connectors',az:0,el:-80,d:8.5},back:{n:'Back',az:-148,el:8,d:17}},
 groups:[{id:'led',n:'Lights'},{id:'con',n:'Connections'},{id:'rf',n:'Antennas'},{id:'mnt',n:'Housing and mounting'}],
 start:{n:'Tap any part',what:'Drag to turn the access point. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Power it over the network cable',say:'PoE, stroom, voeding, aansluiten, connect, install',steps:['Connect a Cat 5 network cable to the Ethernet connector.','Connect the other end to a port with Power over Ethernet (Class 1).','The power light turns green.'],c:['rj','pwr'],p:[4,6]},
 {n:'Power it without PoE',say:'external power supply, PS43, adapter, geen PoE, amber',steps:['Connect the power supply and tighten its locking ring.','Put the plug in a mains socket.','Connect a network cable as well, for the control.','The power light turns amber.'],c:['dc','rj','pwr'],p:[4,7]},
 {n:'Place it for the best range',say:'bereik, positie, antenne, ophangen, microphone stand, coverage',steps:['Put it where it can see the devices: high up on a microphone stand or a wall.','Set both antennas upright.','Keep it away from other 2.4 GHz equipment.','Walk the area with the ShowLink Test in the receiver menu.'],c:['ants','quarter'],p:[6,8]},
 {n:'Link a transmitter to it',say:'koppelen, pair, IR sync, ShowLink, zender',steps:['Do an IR sync between the transmitter and the receiver.','Within range, an access point with room takes control by itself.','The ShowLink icon shows on the home screens of both.'],c:['body','data'],p:[3,6]},
 {n:'Set a fixed IP address',say:'manual IP, DHCP, vast adres, network, netwerk',steps:['Open '+WB+'.','Open the properties of the access point.','Set the IP address mode to manual and type the address and subnet mask.'],c:['rj'],p:[7,10]},
 {n:'Make transmitters prefer one access point',say:'preferred access point, voorkeur, two theaters, priority, strict',steps:['In the properties of the AD610 in Wireless Workbench, set a preferred access point ID.','On the receiver, choose that ID: channel menu > Advanced > Preferred Access Point.','Choose Priority (goes there first) or Strict (goes nowhere else).','Not linked yet? Do an IR sync.'],c:['body'],p:[10,11]},
 {n:'Raise the transmit power',say:'high power, zendvermogen, more range, vermogen, 18 dBm',steps:['Open the properties of the access point in Wireless Workbench.','Click the Settings arrow and choose Network.','Choose Normal (8 dBm) or High (18 dBm) and click Apply.','Check the local rules first. Channel 26 only works at Normal.'],c:['ants'],p:11},
 {n:'Connect an ADX5D receiver through it',say:'network mode, host ID, client ID, ADX5D, camera receiver',steps:['Update the AD610 and use the newest Wireless Workbench.','Connect it to a PoE port (Class 1).','Right-click the device in Wireless Workbench and open the device properties.','Set a ShowLink network host ID.','Set the matching client ID on the ADX5D.'],c:['rj'],p:[9,10]},
 {n:'Reset it to factory settings',say:'reset, fabrieksinstellingen, wissen, herstellen, start over',steps:['Press the reset button on the bottom.','The address mode goes back to DHCP and the list of linked devices is empty.'],c:['reset'],p:7},
 {n:'Find out which access point is which',say:'identify, flash, welke, knipperen, rood',steps:['Send the flash command from the network.','The power light flashes red.'],c:['pwr'],p:4}],
 modelNote:'The 3D model follows the size and drawings in the guide, and Shure’s photos of the underside. The lights show a linked access point that gets power over the network.',
 unsure:['Shure’s photos show only the underside. The sides, back and top come from line drawings.','The drawings of the 1/4" plate and of the print on the narrow side differ within the guide (p. 4 and 8). We follow p. 4 for the print.','The guide gives no size for the antennas. We measured them in the drawings.'],
 gaps:['The guide does not show the screens of Wireless Workbench, so there is no practice panel.','Shure’s logo is left off on purpose.']})}
