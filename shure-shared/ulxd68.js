// Shure ULXD6 (boundary) and ULXD8 (gooseneck base) desk transmitters: 3D models and guides. No display. Pages: ULXD6-8 guide 11.0 (2025-H), 22 pages.
// Model, millimetres. Shape: Shure's photos and the drawings on p. 5 to 8. Back (-z) = the end with the charge connector, front (+z) = towards the person who speaks. y = 0 is the table.
const DESK=C=>k=>{
 const s=.075,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const {W,L,H,F,ins}=C,root=k.group(null,0,u(-H/2),0),sl=(H-F)/L,yt=z=>H-(z+L/2)*sl,tilt=Math.atan(sl);
 const on=(par,o,x,d,e=0)=>{const g=G(),z=d-L/2;put(par,g,x,yt(z),z);g.rotation.x=-Math.PI/2+tilt;put(g,o,0,0,e);return g};
 const shell=(m,ink)=>{const g=G(),ring=(d,y,r)=>rr(W-2*d,L-2*d*C.lz,r).map(p=>[u(p[0]),u(y(-p[1])),u(-p[1])]),a=ins;
  const R=[[2.2,()=>.8,9],[.5,()=>2.2,10],[0,()=>4,10.4],[.4,()=>6,10.4],[a*.55,z=>yt(z)*.45,10.4],[a*.9,z=>yt(z)*.75,10.4],[a,z=>yt(z)-4.2,10.4],[a+.5,z=>yt(z)-2.2,10],[a+1.7,z=>yt(z)-.8,9.2],[a+3.6,z=>yt(z)-.12,8],[a+5.4,z=>yt(z),7]];
  for(let i=1;i<R.length;i++)g.add(SHLoft(k,[ring(...R[i-1]),ring(...R[i])],m));
  const e=a+5.4,cap=pl(rr(W-2*e,L-2*e*C.lz,7).map(p=>[p[0],p[1]/Math.cos(tilt)]),.05,m);on(g,cap,0,L/2,-.05);
  const B=k.face(g,'bottom',0,u(.8),0);put(B,pl(rr(W-4.4,L-4.4*C.lz,9),.2,m),0,0,-.2);
  // battery door, slot for the hook of the charger
  {const o=P.outline(W*.72,L*.62,3,0,2,.35);o.material=P.ink('#4a4c4e');put(B,o,0,0,.03)}for(const x of [-W*.33,W*.33])put(B,bx(.5,9,.05,HOLE),x,-L/2+11,.02);return g};
 const blk=P.paint('#26282a',.55),wht=P.paint('#8e8e8a',.65),a=G(),b=G();root.add(a);
 {const w=G();a.add(w,b);w.add(shell(wht));b.add(shell(blk));k.extra('blk',w,true);k.extra('blk',b);
  if(C.grille)for(const [par,m,hc] of [[w,'#c9c9c5','#2a2c2e'],[b,'#1c1e20','#050606']]){// microphone end: a seam and a field of small holes
   on(par,bx(W-2*ins-1,.45,.06,P.paint(hc,.8)),0,105.8,.02);const pts=[];let r=0;for(let y=109;y<L-5;y+=1.55,r++)for(let x=-28;x<=28;x+=1.8){const X=x+(r%2?.9:0),lim=y<122?C.gw:C.gw-(y-122)*.5;if(Math.abs(X)<=lim)pts.push([X,-y])}
   const geo=new T.CircleGeometry(u(.66),8),I=new T.InstancedMesh(geo,P.paint(hc,.9),pts.length),M=new T.Matrix4;pts.forEach((p,i)=>{M.makeTranslation(u(p[0]),u((p[1]+119)/Math.cos(tilt)),0);I.setMatrixAt(i,M)});on(par,I,0,119,.08)}
  part('body',a,{zoom:7})}
 // mute button with its light ring
 {const g=G(),d=C.bd;const bt=(par,m)=>{on(par,cy(C.ring?5.1:6,.5,m,{seg:40}),0,d,.02);on(par,rg(C.ring?5.4:6.6,C.ring?5.1:6,.1,HOLE,),0,d,.02)},w=G(),e=G();g.add(w,e);bt(w,P.paint('#b4b4b0',.5));bt(e,P.paint('#1e2022',.45));k.extra('blk',w,true);k.extra('blk',e);part('mute',put(root,g,0,0,0),{zoom:3});
  if(C.ring){const l=G(),x=G(),y=G();l.add(x,y);on(x,P.flat(rg(6.9,5.3,.14,P.ink('#35e05a'))),0,d,.05);on(y,P.flat(rg(6.9,5.3,.14,P.ink('#ff2a2a'))),0,d,.05);root.add(l);k.extra('mut',x,true);k.extra('mut',y);part('led',l,{zoom:3})}}
 // low-battery light with its sign
 {const g=G();on(g,cy(1.05,.1,HOLE,{seg:20}),C.lx,C.ld,.05);const o=P.flat(P.outline(4.6,2.2,.4,0,0,.22));o.material=P.ink('#8d9294');on(g,o,C.lx,C.ld-3.9,.08);part('low',put(root,g,0,0,0),{zoom:3})}
 // back: IR window and charge connector
 {const K=k.face(root,'right',0,0,u(-L/2+C.bz)),g=G();g.rotation.x=0;const c=G();c.add(rb(12.6,6,.6,.8,HOLE));put(c,P.holed(rr(10.6,4.2,.6),[rr(8.8,2.6,.4)],.7,NI,.1),0,0,.2);put(c,bx(7.4,.8,.7,P.dk('#1a1b1d')),0,.3,.2);part('usb',put(K,c,0,C.cy,0),{zoom:3});
  put(g,rb(6.6,8.6,.5,1,P.dk('#0b0c0d',.25),.15),0,0,0);part('ir',put(K,g,-13,C.cy-3.4,1.1),{zoom:3});put(K,bx(8,7,.8,HOLE),0,4.2,-.1)}
 // bottom: power button, feet, screw place
 {const B=k.face(root,'bottom',0,u(.6),0),sx=W*.32;for(const x of [-sx,sx])for(const y of [L/2-10,-L/2+22])put(B,cy(3.6,.9,P.dk('#0c0d0e',.9),{seg:28}),x,y,0);const g=G();g.add(rg(3.4,2.7,.4,HOLE));g.add(cy(2.6,.7,P.paint('#3a3c3f',.5),{seg:28}));part('pow',put(B,g,-W*.17,L/2-10,0),{zoom:3});put(B,bx(8,13,.1,HOLE),0,L/2-10,0);
  const d=G();const d1=pl(rr(W*.7,L*.6,3),.25,P.paint('#7c7c79',.7)),d2=pl(rr(W*.7,L*.6,3),.25,P.paint('#1f2123',.7));d.add(d1,d2);k.extra('blk',d1,true);k.extra('blk',d2);part('batt',put(B,d,0,2,-.05),{zoom:4})}
 if(C.neck){// gooseneck microphone MX410: collar, stem, flexible part, microphone with windscreen
  const g=G(),N=on(root,g,0,C.nd,0),lean=G();N.rotation.x=0;N.position.y=u(yt(C.nd-L/2));g.rotation.x=-Math.PI/2+.05;put(g,cy(10,3.2,k.mat('#c9cccd',{metalness:.9,roughness:.25}),{seg:48}),0,0,0);
  const mk=m=>{const q=G();put(q,cy(9.8,15,m,{seg:48,top:7}),0,0,3.2);put(q,cy(3.9,138,m,{seg:32}),0,0,20);return q},w=mk(wht),e=mk(blk);g.add(w,e);k.extra('blk',w,true);k.extra('blk',e);
  // bend: short links along an arc
  const R=62,z0=158,fl=(m)=>{const q=G();for(let i=0;i<=26;i++){const t=i/26*.62,l=G();l.add(cy(4.5,1.1,m,{seg:28}));put(q,l,0,-R*(1-Math.cos(t)),z0+R*Math.sin(t));l.rotation.x=t}return q};
  const f=fl(P.dk('#8b8f91',.4)),f2=fl(P.dk('#2a2c2e',.5));g.add(f,f2);k.extra('blk',f,true);k.extra('blk',f2);const mic=G(),t=.62;put(g,mic,0,-R*(1-Math.cos(t)),z0+R*Math.sin(t));mic.rotation.x=t;
  const mm=m=>{const q=G();q.add(cy(5,8,m,{seg:32,top:6.4}));put(q,cy(6.4,26,m,{seg:32}),0,0,8);return q},mw=mm(wht),mb=mm(blk);mic.add(mw,mb);k.extra('blk',mw,true);k.extra('blk',mb);
  const foam=P.matt('#3a3c3f'),fo=P.matt('#e4e4e0'),wind=m=>{const p=[];for(let i=0;i<=20;i++){const v=i/20;p.push(new T.Vector2(u(v<.55?9.6+2.2*Math.sin(v/.55*Math.PI/2):11.8*Math.sqrt(Math.max(0,1-Math.pow((v-.55)/.45,2)))),u(v*38)))}const o=k.mesh(new T.LatheGeometry(p,40),m);o.rotation.x=Math.PI/2;return put(G(),o,0,0,24),(()=>{const q=G();put(q,o,0,0,24);return q})()},fw=wind(fo),fb=wind(foam);mic.add(fw,fb);k.extra('blk',fw,true);k.extra('blk',fb);
  part('neck',N,{zoom:9});
  const l=G(),x=P.flat(rg(7.3,4.2,2.2,P.ink('#35e05a'))),y=P.flat(rg(7.3,4.2,2.2,P.ink('#ff2a2a')));l.add(x,y);const lh=G();put(root,lh,0,yt(C.nd-L/2),C.nd-L/2);lh.add(l);l.rotation.x=-Math.PI/2+.05;x.position.z=y.position.z=u(18.2);k.extra('mut',x,true);k.extra('mut',y);part('led',lh,{zoom:3})}
 P.backlight(root)};
const DESKG=C=>{const url='https://pubs.shure.com/view/guide/ULXD6-ULXD8/en-US.pdf',v=C.neck,men=v?'GOOSENECK':'BOUNDARY',ir=t=>`On the receiver: IR PRESETS > ${men} > ${t}.`,sy='Press SYNC and hold the infrared windows of the transmitter and the receiver towards each other, until the receiver window turns red. SYNC SUCCESS! appears.';
const controls=[
{id:'mute',n:'Mute button',g:'top',what:'Mutes the microphone or switches it on again. You can change what the button does.',spec:[['Toggle (standard)','Press to mute, press again to talk'],['Push-to-Talk','Hold to talk'],['Push-to-Mute','Hold to mute'],['Disabled','Does nothing']],p:[6,12,13],k:'mute active dempen aan uit spreken push to talk'},
{id:'led',n:v?'Mute light':'Mute light (ring)',g:'top',what:'Shows whether the microphone is on or muted.',use:v?'This is the light at the bottom of the gooseneck. Models with a red ring near the top (R in the name) use red for on, and off or flashing for muted.':'',spec:[['Green / red','On / muted (standard)'],['Red / off','On / muted'],['Red / flashing red','On / muted']],p:[6,14],k:'led lamp groen rood'},
{id:'low',n:'Low-battery light',g:'top',what:'Warns you when the battery runs out.',spec:[['Off','More than 30 minutes left'],['Red','Less than 30 minutes left'],['Green','In a docking station'],['Amber','No battery, or it is in the wrong way']],p:6,k:'led lamp batterij leeg'},
...(v?[{id:'neck',n:'Gooseneck microphone',g:'top',what:'The base takes Microflex gooseneck microphones of 5, 10 and 15 inches. You order it separately.',use:'Put the plug into the base and turn the collar, as the drawing on page 7 shows.',spec:[['Models','MX405, MX410, MX415'],['Connector','6 pins'],['On the model','A 10 inch microphone']],p:[4,5,6,7,18],k:'microfoon zwanenhals MX410'}]:[]),
{id:'pow',n:'Power button',g:'under',what:'On the bottom. Press to switch on, hold to switch off.',use:'Does nothing when the power lock is on.',p:[6,13],k:'aan uit stroom power'},
{id:'batt',n:'Battery door',g:'under',what:'Takes one Shure rechargeable battery or two AA batteries.',use:'A small screw to the right of the batteries can lock the door.',spec:[['Shure SB900C','Up to 11 hours 30 minutes'],['AA alkaline',v?'Up to 8 hours 20 minutes':'Up to 8 hours 40 minutes']],p:v?[7,8,18]:[7,8,16,17],k:'batterij accu AA klep'},
{id:'ir',n:'Infrared window',g:'back',what:'Hold it towards the infrared window of the receiver to copy the settings (IR sync).',p:[6,11],k:'IR sync koppelen pairing'},
{id:'usb',n:'Charge connector',g:'back',what:'Fits in the docking stations and takes the USB power supply SBC10-USB-A. Charging a Shure battery takes about 3 hours.',p:[6,8,9],k:'laden usb opladen dock'},
{id:'body',n:'Housing',g:'top',what:v?'Base for a gooseneck microphone, with the transmitter inside.':'Flat microphone and transmitter in one. The microphone is behind the holes at the front.',spec:[['Size (guide)',C.size],['Weight',C.kg],['Transmit power','1, 10 or 20 mW, depends on the region'],['Colors','Black or white']],p:v?[4,18]:[4,17],k:'maat gewicht microfoon'}];
const steps=(t,o)=>[ir(t),o,'Press ENTER to save.',sy];
Guide({title:C.t,maker:'Shure',intro:C.intro,example:'mute, push to talk, battery, sync',
 manual:{name:'ULXD6 and ULXD8 guide (PDF)',url,date:'version 11.0, 2025-H'},sources:[{n:`Shure product page of the ${C.t}: photo, used for shape, colors and positions`,url:'https://www.shure.com/en-US/products/wireless-systems/ulx-d_digital_wireless/'+C.t.toLowerCase()},{n:'Shure product page of the SBC250: photos of the transmitter in the docking station',url:'https://www.shure.com/en-US/products/accessories/sbc250'}],
 dist:C.dist,center:C.center,floor:-C.H/2*.075,extras:[{id:'mut',n:'Muted',on:false},{id:'blk',n:'Black version',on:false}],views:C.views,
 groups:[{id:'top',n:'Top'},{id:'back',n:'Back'},{id:'under',n:'Bottom'}],
 start:{n:'Tap any part',what:'Drag to turn the transmitter. Tap a part to read what it does.'},controls,build:DESK(C),
 tasks:[
 {n:'Mute or unmute the microphone',say:'dempen, mute, stil, microfoon uit, aan',steps:['Press the mute button.','Green light: on. Red light: muted. This is the standard setting.'],c:['mute','led'],p:[6,12]},
 {n:'Make it push-to-talk',say:'push to talk, knop vasthouden, spreken, button behavior, push to mute',steps:steps('MUTE BUTTON BEHAVIOR','Choose Push-to-Talk, Push-to-Mute, Toggle or Disabled.'),c:['mute','ir'],p:[11,12,13]},
 {n:'Link it to a receiver',say:'koppelen, pair, IR sync, frequentie, frequency, zender',steps:['Set the receiver. Check the battery type in IR PRESETS as well.','Press SYNC on the receiver.','Hold the infrared windows towards each other until the receiver window turns red.','SYNC SUCCESS! appears.'],c:['ir'],p:[7,11]},
 {n:'Put in batteries',say:'batterij, accu, AA, wisselen, SB900C, battery',steps:['Open the battery door on the bottom.','Put in one Shure battery or two AA batteries. For AA, turn the rubber piece to hold them.','Close the door until it clicks.','Set the battery type on the receiver, then sync: '+ir('BATTERY')],c:['batt','ir'],p:7},
 ...(v?[{n:'Attach the gooseneck microphone',say:'zwanenhals, microfoon monteren, MX410, connect',steps:['Line the plug up with the socket and put it in.','Turn the collar tight.'],c:['neck'],p:[6,7]}]:[{n:'Place it well on the table',say:'plaatsen, positie, tafel, placement, sound quality, feedback',steps:['Put it on a large flat surface.','Keep it away from surfaces that reflect sound, above it or next to it.','The drawing on page 7 shows the distances for the cardioid and the omnidirectional version.'],c:['body'],p:7}]),
 {n:'Reduce rumble and table noise',say:'high pass, low cut, laag filter, gerommel, vibration, airco',steps:steps('HIGH PASS','Switch the filter on. It lowers sound below 150 Hz.'),c:['ir'],p:[11,13]},
 {n:'Change the transmit power',say:'RF power, zendvermogen, bereik, range, mW',steps:steps('RF POWER','Choose 1 mW (33 m), 10 mW (100 m, typical) or 20 mW (over 100 m). 20 mW empties the battery sooner.'),c:['ir'],p:[11,13]},
 {n:'Lock the power button',say:'vergrendelen, lock, blokkeren, power lock',steps:steps('POWER LOCK','Switch the lock on.'),c:['pow','ir'],p:[11,13]},
 {n:'Choose how it starts when taken from the charger',say:'initial state, dock, uit lader, muted, start',steps:steps('INITIAL STATE FROM CHARGER','Choose Active, Muted or Off.'),c:['usb','mute'],p:[11,14]},
 {n:'Match the level with another transmitter',say:'gain, offset, te zacht, harder, louder, quiet, volume',steps:steps(v?'GN OFFSET':'BN OFFSET','Raise the softer transmitter until it matches the louder one.'),c:['ir'],p:[11,14]},
 {n:'Encrypt the sound',say:'encryption, versleutelen, afluisteren, secure, beveiligen',steps:['On the receiver: DEVICE UTILITIES > ENCRYPTION > ON (Auto).','Press ENTER.','Do an IR sync with the transmitter.'],c:['ir'],p:14},
 {n:'Reset it to factory settings',say:'reset, fabrieksinstellingen, herstellen, start over',steps:['Switch the transmitter off.','Hold the mute button while you switch it on.'],c:['mute','pow'],p:14}],
 modelNote:C.note,unsure:C.un,
 gaps:['The settings are made on the receiver or in Wireless Workbench, so there is no practice panel here. The guides of the ULXD4, ULXD4D and ULXD4Q receivers have one.','Shure’s logo is left off on purpose.']})};
function ULXD6_GUIDE(){DESKG({t:'ULXD6',W:61.83,L:133,H:34.28,F:21,ins:4,lz:.55,grille:1,gw:26,ring:1,bd:91.2,lx:20.9,ld:23.5,bz:1.6,cy:16.5,dist:11,center:[0,0,0],kg:'241 g with AA batteries',size:'113.94 x 61.83 x 34.28 mm',
 intro:'Flat wireless table microphone from the ULX-D range. It works with ULX-D receivers, and with QLX-D. Turn the model and tap a part.',
 views:{front:{n:'Overview',az:-32,el:42,d:15},top:{n:'Top',az:0,el:88,d:15},back:{n:'Back',az:172,el:14,d:10.5},under:{n:'Bottom',az:180,el:-80,d:15}},
 note:'The 3D model follows Shure’s photo from above and the drawings in the guide. The width and height come from the guide.',
 un:['The guide gives a length of 113.94 mm. Shure’s photo shows a longer shape at the same width, about 133 mm, and the photos in the docking station agree. The model follows the photos.','The slope of the top and the small details of the back and bottom come from line drawings.']})}
function ULXD8_GUIDE(){DESKG({t:'ULXD8',W:78.27,L:136.94,H:40.77,F:24,ins:9,lz:.5,neck:1,nd:26,bd:97,lx:19,ld:13,bz:1.5,cy:19,dist:21,center:[0,6.5,0],kg:'293 g with AA batteries',size:'136.94 x 78.27 x 40.77 mm',
 intro:'Wireless base for a gooseneck microphone on a table or lectern, from the ULX-D range. It works with ULX-D receivers, and with QLX-D. Turn the model and tap a part.',
 views:{front:{n:'Overview',az:-34,el:22,d:30},top:{n:'Base',az:-20,el:58,d:24},back:{n:'Back',az:172,el:10,d:29},under:{n:'Bottom',az:180,el:-72,d:25}},
 note:'The 3D model follows the size in the guide, Shure’s photos and the drawings. It shows a 10 inch gooseneck microphone, which you order separately.',
 un:['The slope of the top and the small details of the back and bottom come from line drawings.','The size of the gooseneck microphone is measured from the photo.']})}
