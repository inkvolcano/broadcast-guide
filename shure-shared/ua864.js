// Shure UA864 wall-mounted active directional antenna, 3D model and guide. No display. Pages: UA864 guide, 10 pages.
// Model, millimetres: 176 x 176 x 51 (guide p. 7). Back: Shure's photo, 0.124 mm per point (1500 points wide). Mounting plate: Shure's photo, corrected for the camera angle.
const build=k=>{
 const s=.034,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:5,...q});
 const root=k.group(null,0,0,0),m=.124,wh=k.mat('#8d8e8b',{roughness:.55,metalness:0}),gr=k.mat('#3f4446',{roughness:.7,metalness:0}),gr2=k.mat('#3c4143',{roughness:.75,metalness:0}),fl=k.mat('#33383a',{roughness:.8,metalness:0}),W=P.ink('#e4e7e7'),
  bx_=x=>(x-715)*m,by=y=>(717-y)*m,bp=a=>a.map(([x,y])=>[bx_(x),by(y)]),ccw=p=>{let a=0;p.forEach((q,i)=>{const n=p[(i+1)%p.length];a+=q[0]*n[1]-n[0]*q[1]});return a<0?p.slice().reverse():p};
 // front cover: top and bottom curve back, sides are straight
 {const ring=(w,h,r,z)=>{const o=[],R=Math.min(r,h/2);[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].forEach(([a,b,d])=>{for(let i=0;i<=10;i++){const t=(d+i*9)*Math.PI/180;o.push([u(a*(w/2-R)+Math.cos(t)*R),u(b*(h/2-R)+Math.sin(t)*R),u(z)])}});return o};
  const g=G(),L=[[176,176,26,0],[176,176,26,13],[176,173.4,25,18],[176,169.4,23.5,23],[176,164,22,27.6],[176,157,20,31.4],[175.6,150,18,33.8],[174.6,145,16.5,34.8],[172.6,142,15.5,35]];
  g.add(SHLoft(k,L.map(a=>ring(...a)),wh));put(g,pl(ccw(ring(172.6,142,15.5,0).map(p=>[p[0]/s,p[1]/s])),.3,wh,.02),0,0,34.72);part('cover',put(root,g,0,0,0),{zoom:9})}
 // back housing
 const R=k.face(root,'right',0,0,0);
 {const g=G(),o=rr(176,176,26),full=[];
  // outline with two cut-outs for the connector ports
  const cut=(p,a,b,c,d)=>p; const q=[];const arc=(cx,cy,a0)=>{for(let i=0;i<=10;i++){const t=(a0+i*9)*Math.PI/180;q.push([cx+Math.cos(t)*25.5,cy+Math.sin(t)*25.5])}};
  arc(62,62,0);q.push([bx_(1197),87.5],[bx_(1197),by(57)],[bx_(870),by(57)],[bx_(870),87.5]);arc(-62,62,90);arc(-62,-62,180);arc(62,-62,270);q.push([87.5,by(640)],[bx_(1362),by(640)],[bx_(1362),by(312)],[87.5,by(312)]);
  put(g,pl(ccw(q),16,gr,6.2),0,0,-5.2);
  const LR=bp([[160,118],[305,118],[305,1215],[160,1215]]),PK=bp([[615,36],[808,36],[808,310],[615,310]]),CH=bp([[385,745],[378,660],[388,590],[415,530],[460,475],[520,435],[600,417],[680,420],[740,435],[800,450],[870,447],[930,420],[975,380],[1000,330],[1005,265],[970,262],[945,230],[945,92],[1105,92],[1105,240],[1090,262],[1062,268],[1050,340],[1045,400],[1075,440],[1118,447],[1118,118],[1275,118],[1275,385],[1335,385],[1335,552],[1275,552],[1275,1215],[1118,1215],[1118,500],[1040,505],[960,520],[890,528],[840,515],[800,490],[760,475],[720,480],[680,495],[610,497],[550,520],[510,550],[480,590],[450,650],[438,745]]);
  const top=[];[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].forEach(([a,b,d])=>{for(let i=0;i<=8;i++){const t=(d+i*11.25)*Math.PI/180;top.push([a*68.5+Math.cos(t)*11,b*68.5+Math.sin(t)*11])}});
  put(g,P.holed(top,[ccw(LR),ccw(PK),ccw(CH)],4.2,gr2,.7),0,0,10.8);put(g,bx(24,3.4,2.6,gr2),bx_(711),by(155),11.2);put(g,rb(150,150,.05,14,fl),0,0,10.86);
  part('back',put(R,g,0,0,0),{zoom:9});
  // cover screws
  const h=G();for(const [x,y] of [[101,99],[1326,96],[101,1325],[1329,1325]]){put(h,cy(4,6,gr2,{seg:36}),bx_(x),by(y),9);put(h,cy(3.4,.12,HOLE,{seg:30}),bx_(x),by(y),15)}part('cscr',put(R,h,0,0,0),{zoom:9})}
 // cover over the electronics
 {const Lp=d=>ccw(bp([[350-d,745-d],[752+d,745-d],[752+d,970-d],[836+d,970-d],[836+d,1172+d],[541-d,1172+d],[541-d,962+d],[350-d,962+d]])),g=G();put(g,pl(Lp(3),.12,HOLE,.02),0,0,14.96);put(g,pl(Lp(-1),.5,gr2,.3),0,0,14.96);const p=rb(13,33,1.1,4,gr2,.5);put(g,p,bx_(687),by(979),15.3);part('elec',put(R,g,0,0,0),{zoom:6})}
 // posts
 {const g=G(),mt=k.mat('#c3c7c9',{metalness:.85,roughness:.35});for(const [x,y] of [[222,267],[1203,265],[222,1062],[1206,1062]]){const X=bx_(x),Y=by(y);put(g,cy(2.4,5,mt,{seg:30}),X,Y,10.8);put(g,cy(3.9,1.8,mt,{seg:40,top:3.6}),X,Y,15.4)}part('post',put(R,g,0,0,0),{zoom:9})}
 // connector plates in the two ports
 const bL=(cx,cy_,rot)=>{const g=G();put(g,P.holed(rr(40,14,1),[rr(12.4,12.4,6.1)],2.4,gr2,.3),0,0,0);g.rotation.x=0;const o=G();o.add(g);return o};
 // local frame of a port: z = out of the housing, y = away from the wall side
 const port=(x,y,dir)=>{const o=G();R.add(o);const M=new T.Matrix4();const z=dir==1?new T.Vector3(0,1,0):new T.Vector3(1,0,0),yy=new T.Vector3(0,0,1),xx=new T.Vector3().crossVectors(yy,z);M.makeBasis(xx,yy,z);o.applyMatrix4(M);o.position.set(u(x),u(y),u(9.6));return o};
 const PT=[port(bx_(1032),by(74),1),port(bx_(1346),by(470),2)];
 PT.forEach((o,i)=>part('p'+(i+1),put(o,bL(),0,0,0),{zoom:4}));
 // cable with connector, in port 2 or port 1
 {const blk=P.dk('#141516',.5),sl=k.mat('#b9bcbc',{roughness:.6}),mk=(pts,wh0,wh1,o,ex,pos)=>{const g=G(),v=pts.map(([x,y,z])=>new T.Vector3(u(bx_(x)),u(by(y)),u(z||12.8))),c=new T.CatmullRomCurve3(v),tube=(c2,r,mt,n=90)=>g.add(new T.Mesh(new T.TubeGeometry(c2,n,u(r),16),mt));tube(c,2.5,blk);const sp=[];for(let i=0;i<=12;i++)sp.push(c.getPointAt(wh0+(wh1-wh0)*i/12));tube(new T.CatmullRomCurve3(sp),2.9,sl,30);R.add(g);part('cable',g,{zoom:6});k.extra('po',g,ex);
   const b=G();put(b,cy(4.2,15,blk,{seg:30,top:3.3}),0,0,-3.4);b.children[0].rotation.x=0;const t=G();t.add(cy(3.2,20,blk,{seg:30,top:4}));put(b,t,0,0,-22);put(b,cy(6.8,1.6,NI2,{seg:40}),0,0,-2);put(b,cy(7,2.6,NI,{seg:6}),0,0,2.4);put(b,P.bnc(15),0,0,4.6);o.add(b);part('bnc',b,{zoom:4});k.extra('po',b,ex)};
  const A=[[412,752],[410,690],[425,610],[465,545],[525,490],[600,462],[680,455],[760,460],[830,472]];
  mk([...A,[900,474],[1000,474],[1100,472],[1200,470]],.62,.8,PT[1],true);
  mk([...A,[895,470],[950,440],[1000,390],[1024,330],[1032,270],[1032,220]],.62,.8,PT[0],false);
  // clips over the cable
  const cl=G();put(cl,rb(6.4,6.6,1.2,1.2,gr2,.3),bx_(840),by(465),14.2);const q=put(cl,rb(5.4,9.6,1.2,1.2,gr2,.3),bx_(487),by(543),14.2);q.rotation.z=.75;R.add(cl);const n=put(R,rb(10,7,.9,2,gr2,.4),bx_(411),by(776),15.3)}
 // edge with switch and lights (slanting face at the bottom)
 {const E=G();E.position.set(0,u(-86.3),u(-9.1));E.rotation.x=Math.PI*.75;root.add(E);put(E,rb(126,8.8,1.7,.8,gr,.25),0,.3,-1.62);const X=x=>(715-x)*m,tx=(t,x,y,h=1.7,o={})=>put(E,P.text(t,{h,color:'#eef0f0',w:500,...o}),X(x),y,.22);
  const lg=G(),ol=G();[['–20',599],['–10',554],['0',509],['+10',464],['RF',419]].forEach(([t,x],i)=>{const g=i==4?ol:lg;put(g,rg(1.3,1,.12,fl),X(x),-1.5,.08);put(g,cy(1.05,.1,HOLE,{seg:24}),X(x),-1.5,.1);if(i<4)tx(t,x,1.3)});tx('GAIN (dB)',676,1.3);tx('RF OVERLOAD',433,1.3,1.7,{align:'left'});part('gled',put(E,lg,0,0,0),{zoom:3.4});part('oled',put(E,ol,0,0,0),{zoom:3});
  const w=G();put(w,rb(21.6,4.6,.1,.3,HOLE,.02),0,0,.08);put(w,rb(5.2,6,2.8,.5,gr,.4),-6.4,.5,.1);for(let i=0;i<4;i++)put(w,cy(.45,.25,gr2,{seg:14}),-6.4+i*4.1,3.7,.1);part('gain',put(E,w,X(909),-.6,0),{zoom:3})}
 // mounting plate, a hand behind the antenna
 {const g=G(),z0=-62,mt=P.paint('#242628',.7),key=(x,y)=>{const o=[];for(let i=0;i<=20;i++){const a=(-60+i*15)*Math.PI/180;o.push([x+Math.cos(a)*4.4,y+5.6+Math.sin(a)*4.4])}o.push([x-2.4,y-7]);o.push([x-1.7,y-8.4]);o.push([x+1.7,y-8.4]);o.push([x+2.4,y-7]);return ccw(o)},slot=(x0,y0,x1,y1,r)=>{const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0)/2-r,cx=(x0+x1)/2,cy_=(y0+y1)/2,o=[];for(const e of [1,-1])for(let i=0;i<=10;i++){const t=(e==1?-90:90)+i*18,q=t*Math.PI/180,px=e*l+Math.cos(q)*r,py=Math.sin(q)*r;o.push([cx+px*Math.cos(a)-py*Math.sin(a),cy_+px*Math.sin(a)+py*Math.cos(a)])}return ccw(o)};
  const S=[[-12.4,43.8,-24.3,26.8],[9,21.6,-2.2,4.6],[21.2,27.4,21,1.2],[21.2,-7.4,21.4,-22.5],[-4.6,-20,9.6,-37.9],[-24.9,-42.2,-11.9,-59.7],[21.8,-38.7,22.2,-62],[-37,-6,-37,-22]],op=ccw([[28,15.2],[50,15.2],[58,12],[63,5],[63.4,-39],[50.2,-39],[50,-8],[46,-4.3],[28,-.8]]);
  const out=ccw([[-54,57],[-4,57],[-4,36],[22,36],[22,30],[36,30],[37,57],[70,57],[70,-64],[-54,-64],[-54,10],[-47,8],[-46,26],[-54,31]]);
  put(g,P.holed(out,[...S.map(a=>slot(...a,2.6)),op],2.4,mt,.3),0,0,0);
  for(const a of S){const r=P.holed(slot(...a,4.3),[slot(...a,3)],1.2,mt,.2);put(g,r,0,0,2.4)}
  put(g,P.holed(ccw([[26.4,17],[51,17],[60,13.5],[65,6],[65,-41],[48.6,-41],[48.4,-9],[45,-6],[26.4,-2.4]]),[op],13,mt,.2),0,0,1);
  // raised corners with keyhole slots
  for(const [x,y,h] of [[-61,49,31],[61,49,30],[-61,-49,28],[61,-49,27]]){const kx=x<0?-60:62;put(g,P.holed(ccw([[kx-8,y-h/2],[kx+8,y-h/2],[kx+8,y+h/2],[kx-8,y+h/2]]),[key(x,y)],2.4,mt,.3),0,0,14);const c=put(g,bx(2,h-.8,14.4,mt),x<0?-53:55,y,7.2);put(g,bx(15.6,2,14.4,mt),kx,y+h/2-1.4,7.2)}
  put(g,bx(2,97,14,mt),69,-3,7);
  // spring tab
  put(g,bx(24,15,2.2,mt),9,44,3.4);{const t=put(g,bx(24,12,2.2,mt),9,55.4,8.4);t.rotation.x=.95}{const t=put(g,bx(24,7,2.2,mt),9,61.6,12.2);t.rotation.x=-.5}
  part('plate',put(root,g,0,0,z0-14),{zoom:9});k.extra('mp',g)}
 P.backlight(root)};
function UA864_GUIDE(){const url='https://pubs.shure.com/view/guide/UA864/en-US.pdf',controls=[
{id:'gain',n:'Gain switch',label:'GAIN (dB)',g:'edge',what:'Four positions. 0 is the normal one, +10 is for long cables, –10 and –20 weaken the signal.',use:'The switch also shows how the antenna is turned. With the switch at the bottom it picks up vertical transmitters.',spec:[['0 dB','Cable of 10 to 50 feet (3 to 15 m)'],['+10 dB','Cable of 50 feet (15 m) or more'],['–10, –20 dB','Strong signal, or other transmitters nearby']],p:[1,5,7],k:'versterking schakelaar pad boost'},
{id:'gled',n:'Gain lights',label:'–20, –10, 0, +10',g:'edge',what:'Show which gain is set. They need voltage from the receiver.',p:5,k:'led lamp versterking'},
{id:'oled',n:'RF OVERLOAD light',label:'RF OVERLOAD',g:'edge',what:'Warns that the signal is too strong.',use:'First check that the transmitter is not too close to the antenna. Then choose a lower gain.',spec:[['Turns on at','–15 dBm']],p:[5,7],k:'led lamp overbelasting te sterk'},
{id:'bnc',n:'Antenna connector',g:'conn',what:'Runs to the receiver or splitter, which must send voltage up the cable. Without it the antenna and its lights do not work.',use:'If your receiver gives no voltage, use a Shure UABIAST power supply in the cable.',spec:[['Connector','BNC, 50 Ω'],['Power','10 to 15 V DC, 75 mA'],['Cable','50 Ω with low loss, such as RG-8U']],p:[4,5,6],k:'BNC kabel coax bias voeding'},
{id:'p1',n:'Port 1',g:'conn',what:'Opening at the side across from the gain switch. The connector fits here.',p:4,k:'poort doorvoer kabel'},
{id:'p2',n:'Port 2',g:'conn',what:'Opening at the other side. The same connector fits here.',p:4,k:'poort doorvoer kabel'},
{id:'cable',n:'Cable in the back',g:'conn',what:'Lies in a groove that leads to both ports, so you can choose where the connector comes out.',p:4,k:'kabel groef'},
{id:'cover',n:'Front cover',g:'mnt',what:'White cover that you may paint and turn, so several antennas look the same.',use:'Take it off before painting. Use paint without metal.',p:[1,4,5],k:'kap verven schilderen draaien'},
{id:'cscr',n:'Cover screws (4)',g:'mnt',what:'Hold the front cover. Keep paint out of these holes.',p:[4,5],k:'schroeven kap'},
{id:'post',n:'Mounting posts (4)',g:'mnt',what:'Go into the keyhole slots of the mounting plate. Then slide the antenna until it locks.',p:[3,4],k:'ophangen pennen'},
{id:'plate',n:'Mounting plate',g:'mnt',what:'Screw it to a wall, a ceiling or a standard junction box. A cable from inside the wall goes through the large opening.',use:'For a junction box, use at least two screws. Do not over-tighten them.',spec:[['Screws','#8 or #6, with flat and lock washers']],p:[2,3,4],k:'montageplaat muur plafond inbouwdoos'},
{id:'elec',n:'Cover at the back',g:'mnt',what:'The cable starts here. The guide does not describe this part.',p:4},
{id:'back',n:'Housing',g:'mnt',what:'Holds the antenna. It may be mounted on metal.',use:'Not for permanent use outside. Keep it dry.',spec:[['Size','176 x 176 x 51 mm'],['Weight','487 g, Z versions 454 g'],['UA864US, UA864LO','470 to 698 MHz, 100 degrees'],['UA864HI','530 to 790 MHz, 95 degrees'],['UA864A','650 to 952 MHz, 90 degrees'],['UA864Z16, Z17, Z18','1240 to 1260, 1492 to 1525, 1785 to 1805 MHz, 70 degrees']],p:[1,6,7],k:'behuizing maat gewicht frequentie band'}];
Guide({title:'UA864',maker:'Shure',intro:'Flat antenna with a built-in amplifier, for on a wall or ceiling. For Shure wireless receivers. Turn the model and tap a part.',example:'gain, mounting, paint, orientation',
 manual:{name:'UA864 guide (PDF)',url},sources:[{n:'Shure product page of the UA864: photos of the front, the back and the mounting plate',url:'https://www.shure.com/en-US/products/accessories/ua864'}],
 dist:15,center:[0,0,0],floor:-3.4,extras:[{id:'po',n:'Connector in port 1',on:false},{id:'mp',n:'Mounting plate',on:false}],
 views:{front:{n:'Front',az:-30,el:12,d:14},back:{n:'Back',az:200,el:8,d:14},bs:{n:'Back, straight on',az:180,el:0,d:12.5},edge:{n:'Switch and lights',az:0,el:-84,d:3.6,t:[.2,-2.9,-.1]},side:{n:'Side',az:-80,el:8,d:14}},
 groups:[{id:'edge',n:'Switch and lights'},{id:'conn',n:'Cable'},{id:'mnt',n:'Housing and mounting'}],start:{n:'Tap any part',what:'Drag to turn the antenna. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Set the right gain',say:'versterking, gain, dB, kabelverlies, lange kabel, cable loss',steps:['Start at 0 dB. That suits most rooms with 10 to 50 feet (3 to 15 m) of cable.','Choose +10 dB for a cable of 50 feet or more.','Choose –10 or –20 dB when the signal is strong and you want less from other transmitters.','Watch the RF meter of the receiver.'],c:['gain','gled'],p:5},
 {n:'Solve the overload light',say:'overload, te sterk, vervorming, storing, rf overload',steps:['Check that the transmitter is not too close to the antenna.','Then set the gain to –10 or –20 dB.'],c:['oled','gain'],p:5},
 {n:'Turn it the right way',say:'orientatie, polarisatie, draaien, handheld, bodypack, boundary, vertical, horizontal, richting',steps:['Handheld and bodypack transmitters: mount both antennas with the switch at the bottom.','Boundary microphones: mount both a quarter turn from that.','Both kinds: mount one antenna each way.'],c:['gain'],p:[1,2]},
 {n:'Mount it on a wall or ceiling',say:'ophangen, monteren, muur, plafond, wall, ceiling, mount, inbouwdoos',steps:['Hold the mounting plate where you want it and mark the holes.','Drill the holes and screw the plate on, with washers.','Put a cable from inside the wall through the opening and connect it.','Put the four posts in the keyhole slots and slide the antenna until it locks.'],c:['plate','post','bnc'],p:[2,3,4]},
 {n:'Bring the cable out at another side',say:'kabel, poort, port 1, port 2, connector verplaatsen, route cable',steps:['Take the connector out of its port.','Lay the cable in the groove to the other port and put the connector there.'],c:['bnc','cable','p1','p2'],p:4},
 {n:'Turn or paint the cover',say:'verven, schilderen, kleur, paint, color, rotate cover, kap',steps:['Take out the four screws at the back.','Take off the cover. Do not touch the parts inside.','Turn it, or paint it with paint that has no metal in it. Keep paint out of the screw holes.','Let the paint dry fully and screw the cover back on.'],c:['cscr','cover'],p:[4,5]},
 {n:'Place the antennas',say:'plaatsen, afstand, placement, opstellen, diversity',steps:['Keep two antennas at least 4 feet (1.2 m) apart.','Keep a free line to the transmitter, also above the audience.','Use antennas for the same frequencies as the receiver.'],c:['back'],p:2},
 {n:'Find out why it does not work',say:'geen ontvangst, lampjes uit, no signal, no light, werkt niet, bias',steps:['Check that the receiver or splitter gives 10 to 15 V DC on its antenna input.','If it does not, put a Shure UABIAST in the cable.','Check the cable for sharp bends and kinks.'],c:['bnc','gled'],p:[5,6]}],
 modelNote:'The 3D model follows Shure’s photos, scaled to the size on page 7. It shows the switch as it is in the photo.',
 unsure:['The depth of the grooves and pockets in the back is estimated from the photos.','The mounting plate is worked out from one photo taken at an angle, so its sizes are approximate.'],
 gaps:['The guide does not say which end of the switch is –20 dB, or what color the lights have. Set it by the lights. They stay off on the model.','Shure’s logo is left off on purpose.']})}
