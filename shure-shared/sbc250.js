// Shure SBC250 docking station for two ULXD6 or ULXD8 desk transmitters: 3D model and guide. No display. Pages: SBC250 guide 5.0 (2021-E), 14 pages.
// Model, millimetres. Size: guide p. 11. Shape: Shure's photos and the drawing on p. 6. y = 0 is the table, front (+z) = the low edge with the lights.
const build=k=>{
 const s=.045,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const W=191,D=215,H=62.5,root=k.group(null,0,u(-H/2),0),sl=.205,tilt=Math.atan(sl),INK='#e8eaea',blk=P.paint('#242527',.6),wel=P.paint('#141517',.5),
  yt=z=>{const a=28.5+(D/2-z)*sl,w=3;return -w*Math.log(Math.exp(-a/w)+Math.exp(-H/w))+.02},yf=z=>27.5+(81-z)*.03;
 const on=(par,o,x,z,d=0)=>{const g=G();put(par,g,x,yt(z),z);g.rotation.x=-Math.PI/2+tilt;put(g,o,0,0,d);return g};
 // rings: same number of points each, long sides cut in short pieces so that the bend of the top shows
 const ring=(w,l,r,cz,y)=>{const p=rr(w,l,r,0,-cz),o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=Math.hypot(a[0]-b[0],a[1]-b[1])>40?30:1;for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return o.map(q=>[u(q[0]),u(typeof y=='function'?y(-q[1]):y),u(-q[1])])};
 const OW=169,OL=152,OZ=5;
 {const g=G(),o=(d,y)=>ring(W-2*d,D-2*d,7-d*.6,0,y),i=(d,y)=>ring(OW-2*d,OL-2*d,3,OZ,y);
  const L=[ring(W-9,D-9,5,0,2),ring(W-8,D-8,5,0,3),ring(W-8,D-8,5,0,z=>yt(z)-9),o(.6,z=>yt(z)-9.4),o(0,z=>yt(z)-8.6),o(0,z=>yt(z)-1.6),o(.5,z=>yt(z)-.5),o(1.8,z=>yt(z)),i(0,z=>yt(z))];
  for(let n=1;n<L.length;n++)g.add(SHLoft(k,[L[n-1],L[n]],blk));
  const t=[i(0,z=>yt(z)),i(.7,z=>yt(z)-.5),i(1.4,z=>yf(z))];for(let n=1;n<3;n++)g.add(SHLoft(k,[t[n-1],t[n]],n==1?P.paint('#050606'):wel));
  put(k.face(g,'bottom',0,u(2),0),pl(rr(W-9,D-9,5),1,blk),0,0,-1);
  for(const x of [-78,78])for(const z of [-90,88])put(k.face(g,'bottom',0,u(2),0),cy(6,2,P.dk('#0c0d0e',.9),{seg:32}),x,z,0);
  part('body',put(root,g,0,0,0),{zoom:7})}
 // dock: ribbed floor, back panel with two niches, step, USB plug and hook in each
 {const g=G(),F=G(),fl=Math.atan(.03);put(g,F,0,yf(OZ),OZ);F.rotation.x=-Math.PI/2+fl;F.add(pl(rr(OW-2.4,OL-2.4,3),1,wel));
  const rib=P.paint('#4a4d50',.45);for(let i=0;i<23;i++)put(F,rb(1.3,124,1.5,.5,rib,.25),(i-11)*6.95,-12,0);
  const t=G();put(g,t,0,yt(-60),-60);t.rotation.x=-Math.PI/2+tilt;const z0=-60,Y=z=>-(z-z0)/Math.cos(tilt),n=(x,r)=>[[x-r,-13],[x-r+3,-1],[x-r+7,3],[x+r-7,3],[x+r-3,-1],[x+r,-13]],pan=[[-83.6,-13],...n(-43,33),...n(43,33),[83.6,-13],[83.6,Y(-69.6)],[-83.6,Y(-69.6)]];
  put(t,pl(pan,36,P.paint('#1a1b1d',.45),.4),0,0,-38);
  const sh=P.paint('#54585b',.25);
  for(const x of [-43,43]){const q=G();put(g,q,x,0,0);const st=k.face(q,'left',0,0,u(-63.4));put(st,pl([[-31,28],[31,28],[24,44],[-24,44]],10,sh,.8),0,0,0);
   const us=G();put(us,P.holed(rr(12,4.5,.5),[rr(11.2,3.7,.3)],17,NI,.12),0,0,0);put(us,bx(11.2,1.7,16,P.dk('#e6e6e2',.6)),0,-.9,8);for(const e of [-2.7,2.7]){const h=k.face(us,'top',0,u(2.27),0);put(h,bx(2.2,1.9,.05,HOLE),e,-11.5,.02)}
   part('usb'+(x<0?1:2),put(q,us,0,48.4,-61.5),{zoom:3});
   put(st,rb(12,3.4,17.5,.4,rib,.2),0,37.4,0);put(st,rb(5.4,9,1.6,.3,rib,.2),0,33,15.9)}
  part('dock',put(root,g,0,0,0),{zoom:7})}
 // lights on the front strip
 {const led=(par,x,c)=>{const g=G();g.add(cy(1.7,.06,HOLE,{seg:22}));g.add(P.flat(cy(1.4,.12,P.ink(c||'#4a4d50'),{seg:22})));on(par,g,x,92,.05);return g};
  [-37,41].forEach((x,n)=>{const g=G();root.add(g);for(let i=0;i<5;i++)led(g,x+(i-2)*6.5,(n?i<3:1)?'#a4e03a':0);part('l'+(n+1),g,{zoom:3})});
  const p=G();root.add(p);led(p,80,'#a4e03a');part('lp',p,{zoom:3});on(root,P.text('power',{h:3.4,color:INK,w:600}),80,98.5,.06)}
 // front face: id and reset
 {const F=k.face(root,'left',0,0,u(D/2-4));for(const x of [-82,82])put(F,bx(1.6,16.5,.1,HOLE),x,10.6,.02);
  for(const [id,x,t] of [['id',-68,'id'],['reset',69,'reset']]){const g=G();g.add(rg(2.7,2,.3,HOLE));g.add(cy(2.1,.1,HOLE));if(id=='id')put(g,cy(1.9,.7,P.dk('#9a9da0',.5),{seg:26}),0,0,0);part(id,put(F,g,x,12.6,.02),{zoom:2.8});put(F,P.text(t,{h:3.2,color:INK,w:600}),x,7.2,.06)}}
 // back: network port and mains inlet with switch, order as in the drawing
 {const K=k.face(root,'right',0,0,u(-D/2+4)),r=G();r.add(P.holed(rr(16,13.4,.4),[rr(12.6,9.4,.2)],1,NI,.12));put(r,bx(12.6,9.4,.2,HOLE),0,0,.1);for(let i=0;i<8;i++)put(r,bx(.45,.3,.6,GOLD),(i-3.5)*1.02,3.4,.5);put(r,bx(5.6,2.6,.2,HOLE),0,-4.8,1);part('eth',put(K,r,44,30,.02),{zoom:3});
  for(const [id,x,c] of [['ls',-5.6,'#d9a21b'],['ll',5.6,'#35b34a']])part(id,put(K,rb(3.2,2.2,.3,.4,P.dk(c,.35),.1),44+x,25,1.05),{zoom:2.6});
  const f=G();put(f,rb(46,29,1.6,2,P.dk('#101112',.6),.4),0,0,0);
  {const q=G(),o=[[-10,-12],[10,-12],[10,12],[-10,12]];q.add(pl([[-6,-11.5],[9,-11.5],[9,11.5],[-6,11.5],[-9.5,7.5],[-9.5,-7.5]],.3,HOLE));for(const [x,y] of [[-3.6,0],[2.6,6.6],[2.6,-6.6]])put(q,bx(5.4,1.9,4,NI),x,y,.6);part('ac',put(f,q,-10,0,1.6),{zoom:3.2})}
  {const q=G();q.add(rb(13,24,.5,.8,HOLE,.1));const b=put(q,rb(11,21,2.4,.8,P.dk('#26282a',.5),.6),0,0,.3);b.rotation.x=.12;put(q,bx(.8,3.6,.1,P.ink('#f0f0f0')),0,5.6,4.1).rotation.z=Math.PI/2;const w=rg(1.9,1.3,.1,P.ink('#f0f0f0'));put(q,w,0,-5.6,2.3);part('sw',put(f,q,11.5,0,1.6),{zoom:3.2})}
  put(K,f,-45,30,.02)}
 P.backlight(root)};
function SBC250_GUIDE(){const url='https://pubs.shure.com/view/guide/SBC250/en-US.pdf';
const controls=[
{id:'dock',n:'Two charging docks',g:'top',what:'Slide a ULXD6 or ULXD8 transmitter with a Shure rechargeable battery onto the USB plug.',use:'Transmitters switch off when the docking station loses power. On a wall, move ULXD6 microphones straight up and down, so the plug does not bend.',spec:[['15 minutes','1 hour of use'],['1 hour','50% charged'],['3 hours','Full']],p:[4,5,6,7,8],k:'laden opladen lader batterij accu zender'},
...[1,2].map(n=>({id:'usb'+n,n:`Charge connector ${n} (USB)`,g:'top',what:'Charges the transmitter and passes its settings to the network.',p:[6,7],k:'usb stekker laden'})),
...[1,2].map(n=>({id:'l'+n,n:`Charge level lights, dock ${n}`,g:'top',what:'Five lights show how full the battery is.',spec:[['1 light flashing','Less than 10%'],['1 light','More than 10%'],['2 lights','More than 25%'],['3 lights','More than 50%'],['4 lights','More than 75%'],['5 lights','100%']],use:n==1?'The model shows a full battery here.':'The model shows a battery that is more than half full here.',p:7,k:'led lampjes batterij vol percentage'})),
{id:'lp',n:'Power light',g:'top',what:'On when the docking station is on.',p:6,k:'led lamp stroom'},
{id:'id',n:'ID button',g:'front',what:'Press it to find this docking station in Wireless Workbench. Its light and its icon on the screen flash.',p:7,k:'identificeren zoeken knipperen'},
{id:'reset',n:'Reset button',g:'front',what:'Resets the docking station or the transmitters in it. What it does depends on when you hold it.',spec:[['Hold while you switch on','Resets the docking station. The charge lights stay green.'],['Hold 5 seconds','Resets the docked transmitters. Their mute lights flash.']],p:7,k:'herstellen fabrieksinstellingen'},
{id:'sw',n:'Power switch',g:'back',what:'Switches the docking station on or off. Transmitters go off with it.',p:[6,7],k:'aan uit schakelaar'},
{id:'ac',n:'Mains inlet',g:'back',what:'Connect the power cable here.',spec:[['Connector','IEC'],['Voltage','100 to 240 V AC, 50/60 Hz'],['Current','0.35 A at most']],p:[6,7,12],k:'stroom voeding kabel IEC'},
{id:'eth',n:'Network port',g:'back',what:'Connect to a network to see the batteries and change transmitter settings from a computer.',spec:[['Speed','10/100 Mbps'],['Control port','TCP 2202, for AMX or Crestron']],p:[6,8,10,12],k:'netwerk ethernet LAN RJ45 AMX Crestron'},
{id:'ls',n:'Network speed light (amber)',g:'back',what:'Shows the speed.',spec:[['Off','10 Mbps'],['On','100 Mbps']],p:6,k:'led lamp netwerk snelheid'},
{id:'ll',n:'Network status light (green)',g:'back',what:'Shows the network connection.',spec:[['Off','No connection'],['On','Connected'],['Flashing','Active']],p:6,k:'led lamp netwerk link'},
{id:'body',n:'Housing',g:'top',what:'Stands on a table. With the URT3 tray, sold separately, it goes in a rack or on a wall.',spec:[['Size','215 x 191 x 62.5 mm'],['Weight','2.7 kg'],['Works from','0 to 45 °C']],p:[4,12],k:'maat gewicht rack muur URT3'}];
Guide({title:'SBC250',maker:'Shure',intro:'Docking station with a network connection for two ULXD6 or ULXD8 desk microphones. Turn the model and tap a part.',example:'charge, reset, lights, network',
 manual:{name:'SBC250 guide (PDF)',url,date:'version 5.0, 2021-E'},sources:[{n:'Shure product page of the SBC250: photos, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/sbc250'}],
 dist:15,center:[0,0,0],floor:-H250/2*.045,views:{front:{n:'Overview',az:-22,el:42,d:16.5},top:{n:'Docks',az:0,el:62,d:15},back:{n:'Back',az:168,el:14,d:14}},
 groups:[{id:'top',n:'Top'},{id:'front',n:'Front edge'},{id:'back',n:'Back'}],start:{n:'Tap any part',what:'Drag to turn the docking station. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Charge the microphones',say:'laden, opladen, batterij, accu, charge, dock',steps:['Switch the docking station on at the back.','Slide each transmitter with a Shure rechargeable battery onto its USB plug.','Five lights mean the battery is full, after about 3 hours.'],c:['sw','dock','l1','l2'],p:[6,7,8]},
 {n:'See how full a battery is',say:'batterijniveau, percentage, lampjes, battery level, health, cycles',steps:['Count the lights of that dock.','For health, charge cycles and temperature, open the Inventory tab in Wireless Workbench.'],c:['l1','l2'],p:[7,9]},
 {n:'Change microphone settings from the computer',say:'instellingen, mute knop, frequentie, wireless workbench, settings, properties',steps:['Dock the transmitters and connect the network.','In Wireless Workbench, find the docking station, right-click it and choose Properties.','Select one or more transmitters.','Change the settings and click Apply.'],c:['eth','dock'],p:10},
 {n:'Connect it to a computer',say:'netwerk, IP adres, DHCP, network, aansluiten',steps:['Connect a shielded Cat 5 cable or better.','Leave the address on Automatic. Without a DHCP server it uses an address that starts with 169.254.','Open Wireless Workbench and choose the network it is on.','The docking station shows in the Inventory tab.'],c:['eth'],p:8},
 {n:'Find this docking station among others',say:'welke, identify, zoeken, flash, id',steps:['Press the ID button.','The light and the icon in Wireless Workbench flash.','For one transmitter, hold its mute button. Its icon flashes.'],c:['id'],p:[7,9]},
 {n:'Reset the docking station',say:'fabrieksinstellingen, reset, herstellen, factory',steps:['Switch it off.','Hold the reset button while you switch it on.','The charge lights stay green. The IP address is automatic again.'],c:['reset','sw'],p:7},
 {n:'Reset the microphones',say:'zender resetten, transmitter reset, fabrieksinstellingen',steps:['Put the transmitters in the docks.','Hold the reset button for 5 seconds.','Their mute lights flash.'],c:['reset','dock'],p:7},
 {n:'Update the microphones',say:'firmware, update, software, bijwerken',steps:['Dock the transmitters and connect the network.','Open Shure Update Utility and look for updates.','Download them and click Send Updates.'],c:['eth','dock'],p:11},
 {n:'Put it in a rack or on the wall',say:'rack, muur, wand, monteren, URT3, mount',steps:['Use the Shure URT3 tray.','Rack: turn the ears so that the holes face forward.','Wall: turn the ears so that the holes lie flat against the wall.'],c:['body'],p:[4,5]}],
 modelNote:'The 3D model follows the size in the guide, Shure’s photos and the drawing on page 6. The docks are empty, as in Shure’s photo.',
 unsure:['The height of the network port and the mains inlet. The guide only draws the connectors above the back edge, so left and right are known.','The depth of the docks is estimated from the photo.'],
 gaps:['The guide does not say what the lights do when a battery is worn out or too warm.','Shure’s logo is left off on purpose.']})}
const H250=62.5;
