// Shure SBC210 portable charger for two batteries: 3D model and guide. No display. Pages: SBC210 guide 3.1 (2025-H), 7 pages.
// Model, millimetres. Size: guide (44 x 86 x 116). Shape: Shure's photo and the drawing on p. 3. Front = the side with the door.
const build=k=>{
 const s=.07,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const root=k.group(null,0,0,0),al=P.matt('#26282a'),fr=P.paint('#232426',.62),wel=P.paint('#0f1011',.5),W=86,H=44,D=116,Fz=D/2,F=k.face(root,'left',0,0,u(Fz));
 al.emissive=new T.Color('#1d1f21').convertSRGBToLinear();
 const oc=(w,h,c)=>[[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c],[-w/2+c,-h/2],[w/2-c,-h/2]];
 const cap=(a,b,r,n=12)=>{const t=Math.atan2(b[1]-a[1],b[0]-a[0]),o=[];for(let i=0;i<=n;i++)o.push([b[0]+r*Math.cos(t-Math.PI/2+i/n*Math.PI),b[1]+r*Math.sin(t-Math.PI/2+i/n*Math.PI)]);for(let i=0;i<=n;i++)o.push([a[0]+r*Math.cos(t+Math.PI/2+i/n*Math.PI),a[1]+r*Math.sin(t+Math.PI/2+i/n*Math.PI)]);return o};
 const OX=1.4,OW=63.4,op=rr(OW,34,.6,OX,1);
 // housing: extruded middle, end piece at the back with the DC input on the right side
 {const g=G(),B=k.face(g,'left',0,0,u(Fz));put(B,P.holed(oc(W-.6,H-.6,2.2),[op],88,al,.15),0,0,-102);put(B,P.holed(oc(W,H,2.6),[rr(4,4,1)],14,al,.4),0,0,-D);put(B,bx(W-2,H-2,.6,HOLE),0,0,-102.3);
  const U=k.face(g,'top',0,u(H/2-.3),0);for(const x of [-32,32])for(const z of [36,-46]){put(U,cy(2.9,.06,HOLE,{seg:28}),x,-z,.16);put(U,cy(2.3,.12,P.dk('#3a3c3f',.5),{seg:28}),x,-z,.16);put(U,cy(1,.15,HOLE,{seg:6}),x,-z,.16)}part('body',put(root,g,0,0,0),{zoom:7})}
 {const R=k.face(root,'rear',u(W/2),0,0),g=G();g.add(rg(6.4,5.2,.3,P.dk('#101113',.6)));g.add(cy(5.2,.1,HOLE,{seg:40}));put(g,rg(3.6,2.6,.3,NI2),0,0,.05);put(g,cy(.9,.3,NI,{seg:20}),0,0,.05);part('dc',put(R,g,49,2,.02),{zoom:3.4})}
 // charging module: front frame
 {const g=G(),sc=[[-37.2,17],[37.8,17],[-37.2,-17],[37.8,-17]];put(g,P.holed(oc(W,H,2.6),[op,...sc.map(([x,y])=>rr(5,5,2.5,x,y)),rr(9,7.2,.4,38.2,6.3)],13.6,fr,.35),0,0,-13.6);
  for(const x of [-W/2,W/2])put(g,bx(1.2,9.6,13,HOLE),x,1,-7);part('mod',put(F,g,0,0,0),{zoom:6});
  const q=G();sc.forEach(([x,y])=>{put(q,cy(2.4,.3,P.dk('#1b1c1e',.5)),x,y,-3);put(q,rg(2.2,1.2,1.4,P.dk('#2c2e31',.4),{seg:6}),x,y,-3);put(q,cy(1.2,.2,HOLE,{seg:6}),x,y,-2.6)});part('scr',put(F,q,0,0,0),{zoom:5})}
 // lights: on the left and mirrored on the right
 {const l=(x,y,c)=>{const g=G();g.add(cy(1.35,.06,HOLE,{seg:22}));g.add(P.flat(cy(1.1,.12,P.ink(c),{seg:22})));return put(F,g,x,y,.03)};const a=G(),b=G();F.add(a);F.add(b);a.add(l(-35.2,9.2,'#ffffff'),l(37.8,-10.5,'#ffffff'));part('pwr',a,{zoom:4});
  const g1=G(),g2=G();b.add(g1,g2);g1.add(l(-35.2,5.4,'#ff2a2a'),l(37.8,-6.7,'#ff2a2a'));g2.add(l(-35.2,5.4,'#35e05a'),l(37.8,-6.7,'#35e05a'));k.extra('full',g1,true);k.extra('full',g2);part('chg',b,{zoom:4})}
 // lock slide
 {const g=G();g.add(rb(8.4,6.6,2.2,.3,P.dk('#1b1c1e',.5),.15));for(const x of [-2.6,-.9,.8,2.5])put(g,bx(.8,5,.5,P.dk('#0c0d0e',.6)),x,0,2.3);part('lock',put(F,g,38.2,6.3,-1.6),{zoom:3})}
 // bays
 {const g=G(),Q=[[[-16.1,3.9],[-6.1,-6.4]],[[8.8,4],[18.6,-5.9]]];put(g,P.holed(op,Q.map(([a,b])=>cap(a,b,9)),2,wel,.1),0,0,-12);put(g,bx(OW,34,.3,HOLE),OX,1,-60);
  Q.forEach(([a,b])=>{const w=cap(a,b,9);put(g,P.holed(cap(a,b,9.6),[w],46,wel),0,0,-58);const c=[a[0]+11.4,a[1]+4.4];put(g,rg(7.4,4,.5,P.dk('#26282a',.5)),c[0],c[1],-9.9);put(g,cy(4,.3,HOLE),c[0],c[1],-9.9)});
  for(const [x,y] of [[-20.3,-9.9],[4.6,-9.6]]){put(g,bx(2.6,6,.2,HOLE),x,y,-9.9);put(g,rb(1.1,4.2,1.4,.4,NI,.2),x,y,-9.8)}
  for(let i=0;i<17;i++){const b=bx(3,2.7,1.2,P.dk('#2c2e31',.6));b.rotation.y=.5;put(g,b,OX-28.8+i*3.6,16.2,-2.4)}for(const x of [-30,30.4])put(g,cy(1.2,4,NI2),x+OX*.4,16.2,-4);
  part('bay',put(F,g,0,0,0),{zoom:5});
  const e=G(),pm=P.paint('#26282b',.75);Q.forEach(([a,b])=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=G();put(e,q,m[0],m[1],0);q.rotation.z=t;put(q,pl(cap([-7.1,0],[7.1,0],8.2),44,pm,1),0,0,-49);
    put(q,P.holed(cap([-7.1,0],[7.1,0],7.4),[rr(5,4.4,.2,1,-7.4)],.6,pm,.2),0,0,-5.2);put(q,rb(5,3.6,.5,.3,GOLD,.1),1,-5.8,-4.9);put(q,cy(2.6,.8,GOLD,{seg:32}),7.4,0,-4.8);put(q,rg(2.9,2.7,.2,HOLE),-6.6,0,-4.6);put(q,rb(16,2.2,.9,.4,pm,.2),0,6.4,-4.8);put(q,rb(12,6,.3,.4,P.paint('#1c1d1f',.8),.1),0,3,-4.7)});
  part('batt',put(F,e,0,0,0),{zoom:4});k.extra('bat',e)}
 // door, folded down
 {const g=G(),d=k.face(g,'top',0,u(-16.4),u(Fz)),L=32;put(d,P.holed(rr(62.4,L,.6,OX,-L/2),[rr(1,1,.2,OX,-1)],2.6,al,.25),0,0,-2.6);for(const x of [-12.4,12.4]){put(d,pl(cap([x-4.2+OX,-15],[x+4.2+OX,-15],7.6),1.4,al,.2),0,0,0);put(d,P.holed(cap([x-4.2+OX,-15],[x+4.2+OX,-15],7.4),[cap([x-4.2+OX,-15],[x+4.2+OX,-15],6.8)],.3,P.dk('#0c0d0e',.6)),0,0,1.4);put(d,cy(1,.7,P.dk('#0c0d0e',.6)),x+OX,-15,1.4)}
  put(d,pl([[OX-10,-L+.4],[OX-6,-L-4],[OX+6,-L-4],[OX+10,-L+.4]],2.2,fr,.2),0,0,-2.4);put(d,cy(1.4,1,NI2),OX-29.5,-1,-1);part('door',put(root,g,0,0,0),{zoom:5})}
 P.backlight(root)};
function SBC210_GUIDE(){
const url='https://pubs.shure.com/view/guide/SBC210/en-US.pdf';
const controls=[
{id:'bay',n:'Two charging bays',g:'front',what:'One SB900-series battery goes in each bay.',use:'Line the battery up with the guide slot and push it in. Charging starts when the door is closed and locked.',spec:[['Charge time','1 hour for 50%, 3 hours for 100%'],['Battery temperature','0 to 60 °C']],p:[3,4,6],k:'laden opladen batterij accu slot'},
{id:'batt',x:'bat',n:'Batteries',g:'front',what:'SB900-series batteries in the bays, as in Shure’s photo.',spec:[['Type','Rechargeable lithium-ion, SB900 series']],p:5,k:'accu SB900'},
{id:'door',n:'Door',g:'front',what:'Closes both bays. The charger only works with the door closed and locked.',use:'Close it and slide the lock to the left. To open, slide the lock to the right.',p:[3,4],k:'deur klep'},
{id:'lock',n:'Lock slide',g:'front',what:'Left locks the door, right releases it.',p:[3,4],k:'slot vergrendeling schuif'},
{id:'pwr',n:'Power light',g:'led',what:'White: the power supply is connected. Off: check the cable and the mains.',p:[3,4,5],k:'led lamp stroom'},
{id:'chg',n:'Charge status lights',g:'led',what:'Each bay has its own light.',spec:[['Red','Charging'],['Green','Full'],['Amber','Stopped early, at 75% or more, because the battery is too warm'],['Off','Battery the wrong way round, or below 3.0 V']],p:[3,4,5],k:'led lamp rood groen oranje'},
{id:'dc',n:'Input for the power supply',g:'case',what:'Connect the PS51 power supply here.',spec:[['Power','5.5 V DC, 2.72 A']],p:[3,4,6],k:'voeding stroom adapter DC'},
{id:'mod',n:'Charging module',g:'case',what:'The front with the two bays is one module, type SBC-AX. You can take it out and also use it in an AXT900 rack charger.',p:[3,4,5],k:'module SBC-AX AXT900'},
{id:'scr',n:'Four mounting screws',g:'case',what:'Hold the charging module in the housing.',p:[3,5],k:'schroeven'},
{id:'body',n:'Housing',g:'case',what:'Cast and extruded aluminum.',spec:[['Size','44 x 86 x 116 mm'],['Weight','425 g'],['In use','-18 to 40 °C']],p:6,k:'maat gewicht'}];
Guide({title:'SBC210',maker:'Shure',intro:'Small desktop charger for two SB900-series batteries. Turn the model and tap a part.',example:'red light, open door, replace module',
 manual:{name:'SBC210 guide (PDF)',url,date:'version 3.1, 2025-H'},sources:[{n:'Shure product page of the SBC210: photo, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/sbc210'}],
 dist:12,center:[0,0,.6],floor:-1.72,extras:[{id:'bat',n:'Batteries in the bays',on:true},{id:'full',n:'Lights: full',on:false}],
 views:{front:{n:'Overview',az:-26,el:18,d:12},face:{n:'Front',az:0,el:8,d:9},side:{n:'Right side',az:62,el:14,d:12},top:{n:'Top',az:0,el:80,d:12}},
 groups:[{id:'front',n:'Bays and door'},{id:'led',n:'Lights'},{id:'case',n:'Housing and power'}],
 start:{n:'Tap any part',what:'Drag to turn the charger. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Connect the power',say:'aansluiten, stroom, PS51, power supply',steps:['Connect the cable of the PS51 power supply to the input.','Put the power supply in the mains.','The power light turns white.'],c:['dc','pwr'],p:4},
 {n:'Charge a battery',say:'opladen, laden, charge, accu, SB900',steps:['Line the battery up with the guide slot and push it into the bay.','Close the door and slide the lock to the left.','The light turns red while it charges and green when it is full.'],c:['bay','door','lock','chg'],p:[4,5]},
 {n:'Take a battery out',say:'verwijderen, remove, uitnemen, openen',steps:['Slide the lock to the right and open the door.','Take the battery out.'],c:['lock','door','bay'],p:4},
 {n:'Solve a battery that does not charge',say:'laadt niet, led uit, light off, deep discharge, leeg, storing, troubleshooting',steps:['Is the power light off? Check the PS51 and the mains.','Is the charge light off? Push the battery in all the way, the right way round.','A nearly empty battery (below 3.0 V) gets a weak current first, with a red light. If that fails within 30 minutes, the light goes out. Use another battery.','Amber? The battery is too warm. Let it cool below 45 °C.'],c:['pwr','chg','bay'],p:5},
 {n:'Replace the charging module',say:'module wisselen, SBC-AX, vervangen, change module',steps:['Take out the power cable and the batteries.','Remove the 4 screws and pull the module out.','Slide the new module in. Mind the direction of the guide rails.','Put the 4 screws back.'],c:['scr','mod','dc'],p:5}],
 modelNote:'The 3D model follows the size in the guide and Shure’s photo, with the door open.',
 unsure:['The power input is drawn once, small, on page 3. Its exact shape is our reading.','The guide does not say which charge light belongs to which bay.'],
 gaps:['The outside of the door, the back and the bottom are not in any clear picture.','Shure’s logo is left off on purpose.']})}
