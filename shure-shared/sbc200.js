// Shure SBC200 charger with two slots: 3D model and guide. No display. Pages: SBC200 guide 4.0 (2025-H), 9 pages.
// Model, millimetres. Size: guide (66 x 99 x 165). Shape: Shure's photo and the drawings on p. 5, 6 (slot from above) and 7. y = 0 is the table, front (+z) = the slope with the lights.
const build=k=>{
 const s=.052,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,rb,HOLE,NI,NI2,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const root=k.group(null,0,u(-33),0),blk=P.paint('#212224',.72),wel=P.paint('#141517',.45),INK='#e8eaea',W=99,D=165,H=66,CR=52.5,FY=51;
 // y of the top face: + = to the back. d = distance from the back edge
 const by=d=>D/2-d,arc=(cx,cy0,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cx+r*Math.cos(t),cy0+r*Math.sin(t)]});
 const slot=c=>[...arc(0,c+29.6,12.2,10,170,14),...arc(-21.4,c+34.4,2.6,90,150,4),[-24.6,c+27.6],...arc(-35,c+20.6,5.6,90,180,6),...arc(-34,c-.6,6.4,180,255,6),[-26,c-8.4],[-24.2,c-12],...arc(-20.4,c-18.4,3.6,180,270,5),...arc(20.4,c-18.4,3.6,270,360,5),[24.2,c-12],[26,c-8.4],...arc(34,c-.6,6.4,285,360,6),...arc(35,c+20.6,5.6,0,90,6),[24.6,c+27.6],...arc(21.4,c+34.4,2.6,30,90,4)];
 const cs=[by(44),by(110)],U=k.face(root,'top',0,u(H),0);
 {const g=G(),TF=k.face(g,'top',0,u(H),0),o=[...arc(W/2-4,-CR,0,0,0,0).slice(0,0),[-W/2,-CR],[W/2,-CR],...arc(W/2-4,D/2-4,4,0,90,5),...arc(-W/2+4,D/2-4,4,90,180,5)];
  put(TF,P.holed(o,cs.map(slot),42,blk,.3),0,0,-42);
  // front: tapering skirt, thin edge, sloping lid
  const R=(y,w,zb,zf,r)=>[...[[-w,zb],[w,zb]],...arc(w-r,zf-r,r,0,90,5),...arc(-w+r,zf-r,r,90,180,5)].map(p=>[u(p[0]),u(y),u(p[1])]);
  g.add(SHLoft(k,[R(1,46.4,60,79.4,5),R(45.6,49,60,82,5)].map(r=>r.slice().reverse()),blk));const L=k.face(g,'front',0,0,0);
  put(k.face(g,'bottom',0,u(1),0),pl(R(0,46.4,60,79.4,5).map(p=>[p[0]/u(1),p[2]/u(1)]),.4,blk),0,0,0);
  g.add(SHLoft(k,[R(45.4,49.5,CR,82.5,4),R(FY,49.5,CR,82.5,4)].map(r=>r.slice().reverse()),blk));put(g,bx(96,.5,.4,HOLE),0,45.3,81.9);
  const v=[],ix=[],pr=[[CR,H,W/2],[78.5,FY+15/30*4,W/2],[80.6,FY+.95,W/2-1.2],[82.5,FY,W/2-4]];pr.forEach(([z,y,w])=>v.push(u(-w),u(y),u(z),u(w),u(y),u(z)));for(let i=0;i<3;i++)ix.push(2*i,2*i+2,2*i+1,2*i+1,2*i+2,2*i+3);
  const n=v.length/3;for(const q of [-1,1]){const b=v.length/3;v.push(u(q*W/2),u(H),u(CR),u(q*W/2),u(FY+2),u(78.5),u(q*W/2),u(FY-.2),u(78.5),u(q*W/2),u(FY-.2),u(CR));q>0?ix.push(b,b+1,b+2,b,b+2,b+3):ix.push(b,b+2,b+1,b,b+3,b+2)}
  let ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge=ge.toNonIndexed();ge.computeVertexNormals();g.add(k.mesh(ge,blk));
  put(g,bx(W-.4,23,8,blk),0,35.4,56.4);                                             // fills the step between the parts
  put(g,bx(W-1,24,17,blk),0,12.1,-D/2+8.9);
  part('body',put(root,g,0,0,0),{zoom:7})}
 // slots
 {const g=G();cs.forEach((c,n)=>{const e=put(g,G(),0,c,0);put(e,rb(80,64,.4,3,wel),0,0,-40);
   const wall=slot(0);const lo=P.holed(rr(84,68,2,0,2),[wall],1,wel);put(e,lo,0,0,-42.2);
   // wings: shelves for the bodypack, bowl for the handheld, plate with contacts
   for(const x of [-1,1]){put(e,rb(17,26,20,3,wel,.6),x*31.4,9.8,-40);put(e,rb(8,20,29,2,wel,.6),x*20.4,28,-40)}
   put(e,rb(46,10,17,2,wel,.6),0,-16,-40);put(e,cy(13.4,14.5,wel,{seg:64}),0,0,-40);put(e,rg(13.4,12.4,2,wel),0,0,-25.6);put(e,cy(12.2,.4,P.paint('#1f2123',.5),{seg:64}),0,0,-25.4);
   put(e,rb(24,9,20,1.4,wel,.4),0,19,-40);put(e,rb(3.6,5,.5,.5,GOLD,.1),0,20.2,-20);put(e,P.text('+',{h:3.6,color:'#8b8f91',w:500}),-7,20.2,-19.9);put(e,P.text('–',{h:3.6,color:'#8b8f91',w:500}),8,-17,-22.9);
   for(let i=0;i<5;i++)put(e,rb(1.5,6.4,.7,.3,GOLD,.1),(i-2)*2.3,11.4,-24.4);put(e,rb(16,8.4,15,1,wel,.3),0,11.4,-40);put(e,rb(1.4,6,.5,.3,GOLD,.1),0,-17,-22.9)});part('slots',put(U,g,0,0,0),{zoom:7})}
 // lights on the slope
 {const a=Math.atan((H-FY)/(D/2-CR)),S=G();put(root,S,0,(H+FY)/2+.35,(CR+D/2)/2+.2);S.rotation.x=-Math.PI/2+a;const Y=[4.2,-2.6],X=[-6.2,0,6.2];
  const led=(x,y,c)=>{const g=G();g.add(cy(1.35,.06,HOLE,{seg:22}));g.add(P.flat(cy(1.1,.1,P.ink(c||'#3a3c3e'),{seg:22})));return put(g,G(),0,0,0),put(S,g,x,y,.25)};
  const col=(i,on)=>{const g=G();Y.forEach(y=>g.add(led(X[i],y,on)));return S.add(g),g};
  const st=(i,c,ex)=>{const w=G();S.add(w);const off=col(i,null),on=col(i,c);w.add(off,on);k.extra(ex,off,true);k.extra(ex,on);return w};
  // check: green unless "charging" or "warning" is shown
  const w=G();S.add(w);const g0=col(0,'#6fe03a');w.add(g0);const gr=G();gr.add(w);S.add(gr);const o0=col(0,null);gr.add(o0);o0.position.z-=u(.1);k.extra('chg',g0,true);
  part('ok',gr,{zoom:3});part('red',st(1,'#ff2a2a','chg'),{zoom:3});part('warn',col(2,null),{zoom:3});
  const i=P.ink(INK),y=.8,ln=(x,yy,ww,h,r)=>{const b=P.flat(bx(ww,h,.03,i));b.rotation.z=r||0;put(S,b,x,yy,.3)};
  ln(X[0]-.6,y-.25,1.1,.42,-.8);ln(X[0]+.45,y+.1,2,.42,.95);
  put(S,P.flat(P.outline(4,1.9,.3,0,0,.25)),X[1],y,.3);S.children[S.children.length-1].material=i;for(const q of [-1.1,-.3,.5])ln(X[1]+q-.1,y,.5,1.1);ln(X[1]+2.2,y,.35,.8);
  const t=k.mesh(new T.ShapeGeometry(k.shape([[-1.1,-.9],[1.1,-.9],[0,1]].map(p=>p.map(u)))),i);put(S,P.flat(t),X[2],y,.32)}
 // connectors on both sides that link chargers
 for(const [id,f] of [['lr','rear'],['ll','front']]){const F=k.face(root,f,u(f=='rear'?W/2:-W/2),0,0),g=G();cs.forEach(c=>{const x=f=='rear'?c:-c,q=G();q.add(rg(9.4,8.2,.9,NI2));q.add(cy(8.2,.6,P.dk('#0f1011',.7),{seg:40}));put(q,rg(4.4,3,1,NI),0,0,.4);put(q,cy(3,.2,HOLE),0,0,.7);if(f=='front')put(q,rg(3,2.4,2.4,NI),0,0,.4);put(g,q,x,42,0);for(const [yy,w] of [[29.9,1],[29,0]])for(const d of w?[0]:[-1.4,0,1.4])put(g,P.flat(bx(w?3.8:1,.35,.03,P.ink('#9a9ea0'))),x,yy,.05),g.children[g.children.length-1].position.x+=u(d)});part(id,put(F,g,0,0,.02),{zoom:4.5})}
 P.backlight(root)};
function SBC200_GUIDE(){
const url='https://pubs.shure.com/view/guide/SBC200/en-US.pdf';
const link=(id,n,z)=>({id,n,g:'side',what:'Links chargers side by side. The linked chargers share the power.',use:'Take the plug out first. Put the screws in, line the chargers up and tighten with the Allen wrench, not too tight.',p:[6,7],k:'koppelen link schroef inbus power pass-through'});
const controls=[
{id:'slots',n:'Two charging slots',g:'top',what:'Put a transmitter with its Shure battery, or a loose SB900-series battery, in each slot.',use:'Put a loose battery in with the slotted side down.',spec:[['Charge time','1 hour for 50%, 3 hours for 100%'],['Charge current','0.75 A'],['Works with','ULXD1, ULXD2, QLXD1, QLXD2, AD1, AD2, P9RA, P10R, P3RA']],p:[4,7,8],k:'laden opladen batterij accu zender SB900'},
{id:'ok',n:'Ready lights (check mark)',g:'led',what:'Tell you that a battery is ready to use. There are two of each light, for two slots.',spec:[['Green','Charged, 99 to 100%'],['Green, and red as well','Charging, 90 to 99%']],p:7,k:'led lamp groen vol klaar'},
{id:'red',n:'Charging lights (battery sign)',g:'led',what:'Red: the battery is charging and is below 90%.',p:7,k:'led lamp rood laden'},
{id:'warn',n:'Warning lights (triangle)',g:'led',what:'Yellow: the battery can’t be charged.',use:'It may be too hot or too cold. Let it get to a normal temperature.',p:7,k:'led lamp geel storing waarschuwing'},
link('lr','Charger connectors, right side'),link('ll','Charger connectors, left side'),
{id:'body',n:'Housing',g:'top',what:'There is no power switch. The input for the PS60 power supply is on the bottom, with a channel for the cable. The bottom is not on the model.',use:'Turn the lock nut of the cable tight by hand, never with pliers. Press the cable into the channel, then put the plug in the mains.',spec:[['Size','66 x 99 x 165 mm'],['Weight','284 g'],['Power','15 V DC, 3.33 A at most']],p:[5,8],k:'voeding stroom adapter DC input maat gewicht'}];
Guide({title:'SBC200',maker:'Shure',intro:'Charger with two slots for SB900-series batteries and the transmitters that use them, such as ULX-D and QLX-D. Turn the model and tap a part.',example:'lights, yellow triangle, link chargers',
 manual:{name:'SBC200 guide (PDF)',url,date:'version 4.0, 2025-H'},sources:[{n:'Shure product page of the SBC200: photos, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/sbc200'}],
 dist:14,center:[0,0,0],floor:-1.72,extras:[{id:'chg',n:'Lights while charging',on:false}],
 views:{front:{n:'Overview',az:34,el:38,d:13},top:{n:'Top',az:0,el:88,d:13},leds:{n:'Lights',az:0,el:40,d:10},side:{n:'Right side',az:90,el:6,d:12}},
 groups:[{id:'top',n:'Slots'},{id:'led',n:'Lights'},{id:'side',n:'Sides'}],
 start:{n:'Tap any part',what:'Drag to turn the charger. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Connect the charger',say:'aansluiten, stroom, power, PS60, install, setup',steps:['Connect the DC cable to the input on the bottom and turn the lock nut tight by hand.','Press the cable into the channel.','Put the charger in place, then the plug in the mains.','The lights come on when you put a battery in.'],c:['body'],p:5},
 {n:'Charge a transmitter or battery',say:'opladen, laden, charge, accu, batterij, bodypack, handheld',steps:['Put the transmitter, or a loose battery with the slotted side down, in a slot.','Red battery sign: charging.','Green check mark only: full. That takes 3 hours, half full 1 hour.'],c:['slots','red','ok'],p:[7,8]},
 {n:'Find out what the yellow light means',say:'warning, triangle, driehoek, geel, laadt niet, storing, not charging',steps:['The battery can’t be charged.','It may be too hot or too cold. Let it get to a normal temperature and try again.'],c:['warn'],p:7},
 {n:'Link chargers to one power supply',say:'koppelen, meer laders, share power, side by side, 4 chargers',steps:['Take the plug out of the mains.','Put the screws into the connector on the side.','Line the chargers up and tighten with the Allen wrench. Do not overtighten.','Link 4 chargers at most.','Connect the DC cable to the input of any of them.'],c:['lr','ll'],p:6}],
 modelNote:'The 3D model follows the size and drawings in the guide and Shure’s photo. The slots follow the top view on page 6.',
 unsure:['The depth of the slots and the shapes inside are simplified. The guide shows them only from above.','The guide does not say which row of lights belongs to which slot.'],
 gaps:['The bottom and the back are not in any clear picture, so they are plain on the model.','Shure’s logo is left off on purpose.']})}
