// Shure SBRC rack charger for eight batteries: menus, practice panel, 3D model and guide. Pages: SBRC guide, 16 pages.
const BR_SET={
 util:{n:'Utility Menu',p:10,what:'Network and display settings of the charger.',it:['ip','gw','sub','mac','bri','inv','fan','sto','fw','sn','did']},
 ip:{n:'IP Mode',p:10,what:'How the charger gets its network address. Automatic is for a network that hands out addresses (DHCP).',use:'With Manual you fill in the IP address, the gateway (GW) and the subnet (Sub) yourself.',ok:1,f:[{l:'IP Mode',o:['Automatic','Manual']}]},
 gw:{n:'GW Address',p:10,what:'Shows the gateway address.',use:'You change it in IP Mode, with Manual.',info:['Gateway address']},
 sub:{n:'Subnet',p:11,what:'Shows the subnet.',use:'You change it in IP Mode, with Manual.',info:['Subnet']},
 mac:{n:'MAC',p:11,what:'Shows the fixed network number of this charger.',info:['MAC address']},
 bri:{n:'Brightness',p:11,what:'How bright the display is.',f:[{l:'Brightness',o:['Low','Medium','High'],v:'Medium'}]},
 inv:{n:'Display Invert',p:11,what:'Swaps the display between white text on dark and dark text on light.',f:[{l:'Display Invert',o:['Off','On']}]},
 fan:{n:'Fan',p:11,what:'Speed of the cooling fan. Automatic starts it only when the charger gets too warm.',use:'Low is quiet, High cools most. Both run all the time.',f:[{l:'Fan',o:['Automatic','Low Speed','High Speed']}]},
 sto:{n:'Storage Mode',p:[11,12],what:'Brings all batteries to 3.8 volts, the best level for storing them.',use:'With Off the batteries charge until they are full.',f:[{l:'Storage Mode',o:['OFF','Store at 3.8 V']}]},
 fw:{n:'Firmware',p:12,what:'Shows the firmware version.',info:['Firmware version']},
 sn:{n:'Serial Number',p:12,what:'Shows the serial number.',info:['Serial number']},
 did:{n:'Device ID',p:12,what:'A name of eight characters, shown on the network and in Wireless Workbench.',use:'SET starts, the arrows change a character, SET goes to the next one until none is marked.',info:['Eight characters']},
 mon:{n:'Monitoring Menu',p:9,what:'Details of one battery.',it:[]}
};
const BR_MON=[['Time to Full','How long until the battery is full.',9],['Charge Status','The charge as a percentage and in mAh.',9],['Battery Health','How much a full battery still holds, compared with a new one.',9],['Cycle Count','How many full charges and discharges the battery has had. Half a charge counts as half.',9],['Batt. Temp.','The temperature in °C and °F, with Normal, Cold, Warm or Hot.',9],['Network Status','Active: other devices are on the network. Inactive: there are none.',10]];
class BrSim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:BR_SET,txsay:()=>'',hello:'Home screen: the charge level of the eight batteries. Use the arrows to choose a battery.',boot:S=>{S.mp=-1;S.ask=0;S.say=S.on?S.c.hello:'The charger is off.'}});this.bay=1;this.mp=-1;this.ask=0;this.ident=0}
 get store(){return this.vals.sto0!='OFF'}
 open(go){this.mp=-1;this.ask=0;this.ident=0;if(go=='mon'){this.on=1;this.path=[];this.mp=0;return this.tell()}super.open(go);const s=this.S;if(s?.f)this.edit()}
 tell(){const m=BR_MON[this.mp];this.ev['mon'+this.mp]=1;this.say=`Battery ${this.bay}, ${m[0]}: ${m[1]} (p. ${m[2]})`}
 edit(){this.ed=1;this.old={...this.vals}}
 press(a){if(a=='power')return super.press(a);if(!this.on){this.say='The charger is off. Switch it on first.';return}this.ident=0;
  if(a=='both'){this.ask=0;this.mp=-1;if(this.old){this.vals=this.old;this.old=null}this.ed=0;if(this.path.length){this.path=[];this.say=this.c.hello;this.ev.left=1}else this.enter('util');return}
  if(a=='hold'){this.ident=1;this.ev.ident=1;this.say='The charger shows itself in Wireless Workbench (Hardware Identify, p. 7).';return}
  const d=a=='up'?-1:a=='down'?1:0;
  if(this.mp>=0){if(d){this.mp=Math.max(0,Math.min(BR_MON.length-1,this.mp+d));this.tell()}else{this.mp=-1;this.say=this.c.hello;this.ev.home=1}return}
  if(!this.path.length){if(d){this.bay=Math.max(1,Math.min(8,this.bay+d));this.say=`Battery ${this.bay} is chosen. Its white light is on. Press SET for details.`}else{this.mp=0;this.tell()}return}
  if(this.ask){if(d){this.ask=d<0?1:2;this.say=this.ask==1?'OK saves the change.':'Cancel throws the change away.';return}const ok=this.ask==1;this.ask=0;if(ok)this.done();else{this.vals=this.old;this.old=null;this.ed=0;this.path.pop();this.cur=BR_SET.util.it.indexOf('ip');this.say='Cancelled. The old value is back.'}return}
  if(d)return this.turn(d);const id=this.id;
  if(id=='util'){this.enter(this.S.it[this.cur]);if(this.S.f)this.edit();return}
  if(this.S.ok){this.ask=1;this.say='Choose OK to save or Cancel with the arrows, then press SET.';return}
  if(this.S.f)return this.done();this.path.pop();this.cur=BR_SET.util.it.indexOf(id);this.say='Utility Menu.'}
 done(){const id=this.id;this.save();this.path.pop();this.cur=BR_SET.util.it.indexOf(id);this.say=id=='sto'&&this.store?'Saved. The lights flash red until the batteries are at 3.8 volts, then they turn amber. That can take hours. The panel shows the end.':'Saved.'}
 draw(g,W,H){const inv=this.vals.inv0=='On',a='#2c55b4',b='#e8f0ff',bg=inv?b:a,fg=inv?a:b;g.fillStyle=this.on?bg:'#141a26';g.fillRect(0,0,W,H);if(!this.on)return;const q={bg,fg};
  if(this.mp>=0){const m=BR_MON[this.mp];return this.card(g,W,H,{...q,t:`Battery ${this.bay}`,p:m[2],lines:BR_MON.map(x=>x[0]=='Time to Full'&&this.store?'Time to 3.8 V':x[0]),cur:this.mp,sel:1,foot:`Words from the guide, p. ${m[2]}. No picture there.`})}
  if(this.path.length){const s=this.S,p=[].concat(s.p)[0],L={...q,t:s.n,p,cur:this.cur,sel:1,ed:this.ed,foot:`Words from the guide, p. ${p}. No picture there.`};
   if(s.it)return this.card(g,W,H,{...L,lines:s.it.map(i=>{const e=BR_SET[i];return [e.n,e.f?this.vals[i+'0']:'']})});
   if(s.f)return this.card(g,W,H,{...L,lines:[[s.f[0].l,this.val(0)],...(this.ask?[(this.ask==1?'► ':'   ')+'OK',(this.ask==2?'► ':'   ')+'Cancel']:[])],cur:this.ask?this.ask:0});
   return this.card(g,W,H,{...L,sel:0,lines:s.info})}
  const u=W/126,v=H/66;for(let i=0;i<8;i++){const x=Math.round((i<4?3:62)*u),y=Math.round((2+(i%4)*16.2)*v),on=this.bay==i+1;g.fillStyle=fg;if(on)g.fillRect(x-1.6*u,y-1*v,9.4*u,15.4*v);g.fillStyle=on?bg:fg;PIX(g,String(i+1),x,y,1,{w:Math.round(1.25*u),h:Math.round(1.8*v)});g.fillStyle=g.strokeStyle=fg;
   if(this.store){PIX(g,'Rdy',x+15*u,y,1,{w:Math.round(1.2*u),h:Math.round(1.8*v)});continue}
   g.lineWidth=1.1*u;g.strokeRect(x+14*u,y+1*v,27*u,11*v);g.fillRect(x+41*u,y+4*v,2.4*u,5*v);for(let n=0;n<5;n++)g.fillRect(x+(16+n*4.9)*u,y+2.8*v,3.7*u,7.4*v)}}
 lights(){const led={};for(let i=1;i<=8;i++){led['c'+i]=!this.on?'':this.store?'a':'g';led['w'+i]=this.on&&(this.ident||this.bay==i)?'w':''}return{on:this.on,btn:{},led}}
}
const BR_PANEL=bt=>`<div class="leds">${[1,2,3,4,5,6,7,8].map(i=>`<span>${i} <i data-l="c${i}"></i><i data-l="w${i}"></i></span>`).join('')}</div><div class="r">${bt('up','▲','Up')+bt('set','SET')+bt('down','▼','Down')}</div><div class="r">${bt('both','Hold ▲ and ▼')+bt('hold','Hold SET 1 s')}</div>`;
const BR_EXTRA=S=>[['power',S.on?'Switch off':'Switch on',!S.on]];
const BR_TASKS=[
 {n:'See how healthy battery 3 is',p:9,s:[['Press the down arrow until 3 is marked.',S=>S.bay==3],['Press SET.',S=>S.bay==3&&S.mp>=0],['Go down to Battery Health.',S=>S.bay==3&&S.mp==2],['Press SET to go back.',S=>S.ev.home&&S.mp<0]]},
 {n:'Prepare the batteries for storage',p:[11,12],s:[['Hold both arrows.',S=>S.path[0]=='util'],['Go down to Storage Mode and press SET.',S=>S.id=='sto'],['Choose Store at 3.8 V and press SET.',S=>S.store&&!S.old],['Hold both arrows to leave.',S=>!S.path.length]]},
 {n:'Let the fan always run at low speed',p:11,s:[['Hold both arrows.',S=>S.path[0]=='util'],['Go down to Fan and press SET.',S=>S.id=='fan'],['Choose Low Speed and press SET.',S=>S.vals.fan0=='Low Speed'&&!S.old]]},
 {n:'Use a manual IP address',p:10,s:[['Hold both arrows.',S=>S.path[0]=='util'],['Choose IP Mode and press SET.',S=>S.id=='ip'],['Choose Manual and press SET.',S=>S.vals.ip0=='Manual'&&S.ask],['Choose OK and press SET.',S=>S.vals.ip0=='Manual'&&!S.old]]}];
// ---------- model, millimetres. Size: guide p. 15 (44 x 483 x 366). Positions: Shure's photos of front (2999 points) and back (1600 points).
const build=k=>{
 const s=.0245,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q}),W=400,H=44,D=366,INK='#e8ebec',m=.16105,mb=.2675,fx=X=>(X-1502)*m,fy=Y=>(213-Y)*.163,rx=X=>(X-800)*mb,ry=Y=>(86-Y)*mb;
 const black=P.paint('#151617',.7),face=P.paint('#202224',.55),al=P.paint('#3b3c3e',.5),al2=P.paint('#444648',.45),dk=P.dk('#141516',.45),scr=()=>P.screw(2.6,.6,'#1a1b1d'),root=k.group(null,0,0,0);
 {const g=G();put(g,rb(W,H-1,D-13,1.2,P.matt('#2b2d2f'),.4),0,0,-D/2+3);part('body',put(root,g,0,0,0),{zoom:7})}
 for(const q of [1,-1]){const g=k.group(root,u(q*208),0,u(-D/2+3)),l=k.frame(u(26),u(41),u(6),u(5),u(6),black);l.rotation.y=-Math.PI/2;l.position.x=u(3);g.add(l);part('rloop',g,{zoom:7})}
 const ear=q=>{const h=k.group(root,0,0,u(D/2-13)),x0=200,x1=241.5,w=x1-x0,cx=(x0+x1)/2;if(q<0)h.scale.x=-1;put(h,P.holed(rr(w,H-.4,1.4),[rr(10.4,7.6,3.7,232.4-cx,15.8),rr(10.4,7.6,3.7,232.4-cx,-15.8)],3,black,.4),cx,0,0);put(h,cy(9.2,1.2,P.dk('#1a1b1d',.5),{seg:48}),214.4,-1,3);part('ears',h,{zoom:6,at:[u(cx),0,u(3)]});const g=k.group(root,u(q*204.4),0,u(D/2+3)),l=k.frame(u(28),u(42),u(5.4),u(5),u(7),black);l.rotation.y=-Math.PI/2;l.position.x=u(2.7);g.add(l);part('floop',g,{zoom:6})};ear(1);ear(-1);
 const F=k.face(root,'left',0,0,u(D/2-10));put(F,rb(W,H-1,3,.8,dk,.3),0,0,0);const Z=3;
 const at=(g,X,Y,z=0)=>put(F,g,fx(X),fy(Y),Z+z),L=(t,X,Y,h,w)=>at(P.text(t,{h,color:INK,w,align:'left'}),X,Y,4.15);
 // display panel
 {at(rb((618-262)*m,43,4,.8,face,.4),440,213);L('SBRC',278,143,3.1,600);L('Rack Mount Charger',278,288,2.6,600);
  const S0=new BrSim,w=157*m,h=81*.163,g=k.screen(u(w),u(h),628,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;for(const n in r)if(n!='store')S0[n]=r[n]}S0.draw(c,CW,CH);P.setLights(S0.lights())}),q=G();q.add(rb(173*m,95*.163,.5,.7,dk,.2));put(q,g,0,0,.6);part('lcd',at(q,408,216,4),{zoom:4})}
 for(const [id,Y,t] of [['up',163,'▲'],['set',216,'SET'],['down',269,'▼']]){const g=G();put(g,rb(7.8,5.4,.8,.8,P.paint('#d9dbda',.5),.2),0,0,0);put(g,rb(6.6,4.2,1.1,.5,P.dk('#1a1b1d',.5),.2),0,0,0);if(t=='SET')put(g,P.text(t,{h:2,color:'#fff',w:700}),0,0,1.35);else{const a=P.flat(pl([[-1.7,-1.1],[1.7,-1.1],[0,1.3]],.05,P.ink('#fff')));if(id=='down')a.rotation.z=Math.PI;put(g,a,0,0,1.14)}part(id,at(g,543,Y,4),{press:.03,zoom:3})}
 // four modules with two bays each, as in Shure's photo
 const MX=[[622,1150],[1155,1680],[1687,2210],[2215,2743]],led={};MX.forEach(([a,b],n)=>{const g=G(),c=(a+b)/2,w=(b-a)*m,X=x=>(x-c)*m,Y=y=>fy(y);
  const plate=h=>put(g,h?P.holed(rr(w,43,.8),h,4,al,.3):rb(w,43,4,.8,al,.3),0,0,0);
  for(const [x,y] of [[a+25,106],[b-27,106],[a+25,319],[b-27,319]]){put(g,cy(2.2,.1,HOLE,{seg:24}),X(x),Y(y),4.0);put(g,cy(1.5,.5,P.dk('#2c2e30',.4),{seg:6}),X(x),Y(y),3.8)}
  if(n<2){plate();const dx=(684+1084)/2-886+c;put(g,rb(400*m+.6,219*.163+.6,.1,.4,HOLE,.02),X(dx),Y(216),4);put(g,rb(400*m,140*.163,.5,.3,al2,.1),X(dx),Y(256),4.05);put(g,rb(400*m,37*.163,.2,.3,HOLE,.05),X(dx),Y(167),4.05);
   for(const q of [-88,88]){const o=G();put(o,cy(4.6,1,P.dk('#232527',.4),{seg:40}),-2.6,-.8,0);const r=rb(9,3.4,1.2,1,P.dk('#2e3033',.4),.3);r.rotation.z=-.6;put(o,r,2.4,0,.2);put(g,o,X(dx+q),Y(168),4.1)}
   put(g,rb(3,37*.163,.6,.3,al2,.1),X(dx),Y(168),4.1);const fl=pl([[-32.2,3.4],[32.2,3.4],[32.2,-2.4],[14.6,-2.4],[12.6,-3.9],[-12.6,-3.9],[-14.6,-2.4],[-32.2,-2.4]].reverse(),2,al2,.3);put(g,fl,X(dx),Y(130),4.1);put(g,rb(50*m,42*.163,1.6,.4,P.dk('#2b2d30',.45),.2),X(dx+225),Y(173),4);for(let i=0;i<3;i++)put(g,bx(.4,4.6,.2,HOLE),X(dx+218+i*9),Y(173),5.7)}
  else if(n==2){plate();for(const y of [161,276]){const o=G(),pr=[[-33.6,-5.2],[-33.6,5.2],[-30.6,8.4],[30.6,8.4],[33.6,5.2],[33.6,-5.2],[30.6,-8.4],[-30.6,-8.4]],f=(e,z)=>pr.map(p=>[u(p[0]*(1-e*.19)),u(p[1]*(1-e*.42)),u(z)]);const M=P.matt('#36393b');M.emissive=new T.Color('#1d1f21').convertSRGBToLinear();o.add(SHLoft(k,[f(0,0),f(0,9)],M));o.add(SHLoft(k,[f(0,9),f(1,16)],M));put(o,pl(pr.map(p=>[p[0]*.81,p[1]*.58]).reverse(),.1,M),0,0,15.95);put(g,o,X(1956),Y(y),4)}}
  else{const hs=[2369,2596].map(x=>{const o=[];for(let i=0;i<=16;i++){const t=Math.PI-i/16*Math.PI;o.push([Math.cos(t)*14.4,3.4+Math.sin(t)*9.6])}return [...o,[14.4,-1],[12.4,-3],[12.4,-14],[-12.4,-14],[-12.4,-3],[-14.4,-1]].map(p=>[p[0]+X(x),p[1]+Y(213)])});plate(hs);
   [2369,2596].forEach(x=>{const o=G();put(o,bx(31,29,.3,HOLE),0,-1,.2);const ar=[];for(let i=0;i<=16;i++){const t=Math.PI-i/16*Math.PI;ar.push([Math.cos(t)*10.4,1.6+Math.sin(t)*6.8])}put(o,pl([...ar,[10.4,-9],[-10.4,-9]],3,P.dk('#2b2d30',.45),.5),0,0,.2);put(o,rb(16.4,12.4,3.4,1.4,P.dk('#1c1e20',.45),.4),0,-1.4,.2);put(o,rb(19.4,6.6,4.6,.5,al2,.5),0,-10.6,.4);put(o,rb(19,4.2,3.6,.4,P.paint('#3a3c3e'),.3),0,-15.8,.4);const t=pl([[-1.7,-.9],[1.7,-.9],[0,1]],.06,P.dk('#2a2c2e'));put(o,t,0,-10.2,5.02);put(g,o,X(x),Y(213),0)})}
  part('mod'+(n+1),put(F,g,fx(c),0,Z),{zoom:4});
  const l=(id,x,y,key)=>{const q=G();part(id,at(P.lamp(1,Q=>Q.led?.[key]),x,y,4.06),{zoom:3})},o=n==2?2:n==3?3:0;
  const lx=a+34+o,rgx=b-37+o*0,e=n*2+1;(led.w??=G());(led.c??=G());put(led.w,P.lamp(1,Q=>Q.led?.['w'+e]),fx(lx),fy(151),0);put(led.c,P.lamp(1,Q=>Q.led?.['c'+e]),fx(lx),fy(175),0);put(led.c,P.lamp(1,Q=>Q.led?.['c'+(e+1)]),fx(rgx),fy(255),0);put(led.w,P.lamp(1,Q=>Q.led?.['w'+(e+1)]),fx(rgx),fy(279),0)});
 part('lc',put(F,led.c,0,0,Z+4.06),{zoom:5});part('lw',put(F,led.w,0,0,Z+4.06),{zoom:5});
 // back
 const R=k.face(root,'right',0,0,u(-D/2+3)),RZ=.1,tag=(t,X,Y,h,o={})=>{const q=put(R,P.text(t,{h,color:INK,w:600,...o}),rx(X),ry(Y),RZ+.1);if(o.rot)q.rotation.z=o.rot;return q};put(R,rb(W-2,H-2,.4,1,P.paint('#2a2c2e',.65),.1),0,0,-.35);
 tag('SBRC',77,35,2.8);tag('AC Power',173,90,2.6,{rot:Math.PI/2});tag('Input: 100-240 V ~ 50/60 Hz 2.5A max.',250,158,1.7);
 {const f=G();put(f,P.outline(35.6,30.8,2,0,0,.4),0,0,.02);put(f,rb(33,29,1.6,2,dk,.4),0,0,0);const q=G();q.add(pl([[-6.4,-11.6],[8.4,-11.6],[8.4,11.6],[-6.4,11.6],[-9.8,7.6],[-9.8,-7.6]],.3,HOLE));for(const [x,y] of [[2,7],[-3,0],[2,-7]])put(q,bx(5.4,1.9,3.6,NI),x,y,.4);part('ac',put(f,q,-5.6,0,1.6),{zoom:3.2});const w=G();w.add(rb(11.4,24,.4,.6,HOLE,.1));const r=G();r.add(rb(9.6,20.6,2.4,.8,P.dk('#26282a',.5),.5));put(r,bx(.7,3.6,.1,P.ink('#f0f0f0')),0,5.6,2.45);put(r,rg(1.8,1.25,.1,P.ink('#f0f0f0')),0,-5.6,2.4);put(w,r,0,0,.4);P.lit.push(Q=>r.rotation.x=Q.on?-.12:.12);part('sw',put(f,w,9.8,0,1.6),{zoom:3.2});put(R,f,rx(251),ry(90),RZ)}
 put(R,rb(31*mb,138*mb,.12,.5,P.paint('#dfe1e0',.7),.02),rx(453),ry(86),RZ);{const t=P.text('serial number',{h:1.8,color:'#8a8e90',w:500});t.rotation.z=Math.PI/2;put(R,t,rx(454),ry(114),RZ+.2)}
 {const n=G();put(n,P.outline(84*mb,89*mb,1,0,0,.4),0,0,.02);n.children[0].material=P.ink('#e2e4e3');put(R,n,rx(518),ry(110.5),RZ);const b=P.flat(pl(rr(84*mb,22*mb,.6),.06,P.ink('#e2e4e3')));put(R,b,rx(518),ry(145),RZ+.04);put(R,P.net('#1a1c1e',.9),rx(517),ry(145),RZ+.14);const j=G();j.add(P.holed(rr(16.6,15.4,.4),[rr(12.8,10.6,.2,0,1)],1.6,NI,.12));put(j,bx(12.8,10.6,.2,HOLE),0,1,.1);for(let i=0;i<8;i++)put(j,bx(.45,.3,1,GOLD),(i-3.5)*1.1,5.2,.5);put(j,bx(6,2.6,.2,HOLE),0,-5,1.6);part('eth',put(R,j,rx(517),ry(103),RZ),{zoom:3});
  for(const [id,X,c] of [['ls',494,'#d9a21b'],['ll',541,'#35b34a']])part(id,put(R,rb(3.2,2.4,.3,.4,P.dk(c,.35),.1),rx(X),ry(119)-1.6,RZ+1.62),{zoom:2.6})}
 {const v=G();for(const x0 of [642,1102]){const o=P.outline(388*mb,97*mb,2,0,0,.25);o.material=P.ink('#5d6062');put(v,o,rx(x0+185),ry(85),.02);const I=new T.InstancedMesh(new T.CircleGeometry(u(1.85),18),HOLE,100),M=new T.Matrix4;let i=0;for(let c=0;c<20;c++)for(let r=0;r<5;r++){M.makeTranslation(u(rx(x0+c*19.45)),u(ry(47+r*19.2)),u(.04));I.setMatrixAt(i++,M)}v.add(I)}part('vent',put(R,v,0,0,RZ),{zoom:5})}
 P.backlight(root);P.setLights(new BrSim().lights())};
function SBRC_GUIDE(){const S=BR_SET,url='https://pubs.shure.com/view/guide/SBRC/en-US.pdf',B=['up','set','down'],um='Hold both arrows to open the utility menu.';
const controls=[
{id:'lcd',n:'Display',g:'front',what:'Shows the charge level of the eight batteries, and the menus.',spec:[['CALC','Working out the time to full'],['COLD, WARM, HOT','Battery temperature'],['Recovery','Saving a battery that was run down too far'],['Error','Press SET for more']],p:[6,8,9],k:'scherm screen'},
{id:'up',n:'Up arrow',g:'front',what:'Goes up in a list or changes a value.',use:'Hold it together with the down arrow to open or close the utility menu.',p:[6,7,10],try:[['Press','up'],['Hold both arrows','both']],k:'pijl omhoog'},
{id:'set',n:'SET button',label:'SET',g:'front',what:'Opens the chosen item and saves a setting.',use:'Hold it for 1 second to find this charger in Wireless Workbench.',p:7,try:[['Press','set'],['Hold 1 s','hold']],k:'enter ok identify'},
{id:'down',n:'Down arrow',g:'front',what:'Goes down in a list or changes a value.',use:'Hold it together with the up arrow to open or close the utility menu.',p:[6,7,10],try:[['Press','down'],['Hold both arrows','both']],k:'pijl omlaag'},
...[1,2,3,4].map(n=>({id:'mod'+n,n:`Module ${n}, bays ${n*2-1} and ${n*2}`,label:`module ${n}`,g:'front',what:'Holds two batteries. Slide a battery in until it locks.',use:'You can swap the module for another type. Take out the batteries and unplug the charger first.',spec:[['SBC-AX','SB900 series'],['SBM910','SB910'],['SBM910M','SB910M'],['SBM920','SB920, SB920A'],['Charge time','1 hour for 50%, 3 hours for 100%']],p:[4,5,6,8,14],k:'laden opladen batterij accu bay'})),
{id:'lc',n:'Charge lights 1 to 8',g:'front',what:'One light per battery.',spec:[['Green','Full'],['Red','Charging'],['Flashing red','Storage mode: on the way to 3.8 volts'],['Amber','Storage mode: ready. Else an error, press SET'],['Flashing amber','Too warm (stops at 80%), too hot or too cold']],p:[6,7],k:'led lamp vol laden storing'},
{id:'lw',n:'Selection lights (white)',g:'front',what:'The white light shows which battery you have chosen on the display.',p:[6,9],k:'led lamp wit gekozen'},
{id:'ac',n:'Mains inlet',label:'AC Power',g:'back',what:'Connect the mains cable here. The inlet locks.',spec:[['Voltage','100 to 240 V AC, 50/60 Hz'],['Current','1.8 A at 90 V']],p:[6,15],k:'stroom voeding kabel IEC'},
{id:'sw',n:'Power switch',g:'back',what:'Switches the charger on or off.',p:6,try:[['Flip it','power']],k:'aan uit schakelaar'},
{id:'eth',n:'Network port',g:'back',what:'Connect to a network to follow the batteries in Wireless Workbench.',p:6,go:'ip',k:'netwerk ethernet LAN RJ45'},
{id:'ls',n:'Network speed light (amber)',g:'back',what:'Shows the speed.',spec:[['Off','10 Mbps'],['On','100 Mbps']],p:6,k:'led lamp netwerk snelheid'},
{id:'ll',n:'Network status light (green)',g:'back',what:'Shows the connection.',spec:[['Off','No connection'],['On','Connected'],['Flashing','Data is moving']],p:[6,7],k:'led lamp netwerk link'},
{id:'vent',n:'Fan openings',g:'back',what:'Air for the cooling fan. Clean the screen when needed and keep it free.',p:[7,14],go:'fan',k:'ventilator koeling lucht'},
{id:'ears',n:'Rack ears',g:'case',what:'Screw the charger into a 19-inch rack here. It takes one rack space.',spec:[['Size','44 x 483 x 366 mm (H x W x D)'],['Weight','4.4 kg without batteries and modules']],p:[3,4,15],k:'rack mount maat gewicht'},
{id:'floop',n:'Front brackets',g:'case',what:'Stand out in front of the panel. The guide does not describe them.',p:6},
{id:'rloop',n:'Rear brackets',g:'case',what:'You see them in Shure’s photo. The guide does not describe them.',p:6},
{id:'body',n:'Housing',g:'case',what:'Steel, with extruded aluminum.',spec:[['Works from','-18 to 63 °C'],['Batteries charge from','0 to 60 °C']],p:[14,15],k:'kast'}];
const it=id=>{const q=S[id];return{n:q.n,p:q.p,go:id,what:q.what+(q.use?' '+q.use:''),opts:q.f?q.f[0].o.join(', '):undefined}};
Guide({title:'SBRC',maker:'Shure',intro:'Rack charger for eight Shure batteries, with modules you can swap, a display and a network connection. Turn the model, tap a part and try the buttons.',example:'storage mode, fan, amber light',
 manual:{name:'SBRC guide (PDF)',url,date:BR_DATE},sources:[{n:'Shure product page of the SBRC: photos of the front and back, used for shape, colors, positions and the home screen',url:'https://www.shure.com/en-US/products/accessories/sbrc'}],
 dist:17,center:[0,0,0],floor:-.75,views:{front:{n:'Front',az:-22,el:18,d:16.5},face:{n:'Straight on',az:0,el:0,d:12.5},ctl:{n:'Display and buttons',az:0,el:3,d:5.6,t:[-3.8,0,4.5]},bays:{n:'Charging bays',az:0,el:4,d:8.6,t:[1.2,0,4.5]},back:{n:'Back',az:180,el:3,d:14}},
 groups:[{id:'front',n:'Front'},{id:'back',n:'Back'},{id:'case',n:'Case'}],start:{n:'Tap any control',what:'Drag to turn the charger. Tap a part to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Charge batteries',say:'laden, opladen, accu, batterij, charge',steps:['Slide the battery into a bay until it locks.','Red: charging. Green: full.','Full takes about 3 hours, half about 1 hour.'],c:['mod1','lc'],p:[7,8,14]},
 {n:'See the health or temperature of a battery',say:'gezondheid, conditie, cycles, health, temperatuur, mAh, time to full',steps:['Choose the battery number with the arrows. Its white light turns on.','Press SET.','Go through the screens with the arrows.','Press SET to go back.'],c:[...B,'lw'],go:'mon',p:9},
 {n:'Prepare batteries for storage',say:'opslaan, bewaren, storage mode, 3.8 volt, lang niet gebruiken',steps:[um,'Go to Storage Mode and press SET.','Choose Store at 3.8 V and press SET.','Take the batteries out when the lights are amber. It can take several hours.','Set it to Off again to charge normally.'],c:[...B,'lc'],go:'sto',p:[11,12]},
 {n:'Solve an amber light',say:'oranje, storing, error, laadt niet, not charging, warm, hot, cold',steps:['Flashing: the battery is too warm, too hot or too cold. Let it reach a normal temperature.','On: there is an error. Choose the battery and press SET to read it.','Clean the contacts and push the battery all the way in.','Replace the battery if the error comes back.'],c:['lc','set'],go:'mon',p:[7,13,14]},
 {n:'Save a battery that is completely empty',say:'recovery, deep discharge, leeg, diep ontladen',steps:['Put it in a bay. The charger starts by itself with a low current and shows Recovery.','After 30 minutes without success it shows Recovery Failed. Replace the battery.'],c:['mod1','lcd'],p:13},
 {n:'Make the fan quieter',say:'ventilator, fan, noise, lawaai, geluid, stil, koelen',steps:[um,'Go to Fan and press SET.','Choose Automatic or Low Speed and press SET.'],c:[...B,'vent'],go:'fan',p:11},
 {n:'Set the network address',say:'IP adres, netwerk, DHCP, manual, subnet, gateway',steps:[um,'Go to IP Mode and press SET.','Choose Automatic or Manual and press SET.','For Manual, fill in IP, GW and Sub.','Choose OK and press SET.'],c:[...B,'eth'],go:'ip',p:[10,11]},
 {n:'Find this charger in Wireless Workbench',say:'identify, welke, zoeken, knipperen',steps:['Hold SET for 1 second.'],c:['set'],p:7},
 {n:'Name the charger',say:'naam, device ID, hernoemen, rename',steps:[um,'Go to Device ID and press SET.','Change a character with the arrows, press SET for the next one.','Keep pressing SET until no character is marked.'],c:B,go:'did',p:12},
 {n:'Change the display',say:'helderheid, brightness, invert, contrast, scherm',steps:[um,'Go to Brightness or Display Invert and press SET.','Choose a value and press SET.'],c:[...B,'lcd'],go:'bri',p:11},
 {n:'Swap a charging module',say:'module wisselen, SBM910, SBM920, SBC-AX, andere batterij',steps:['Switch off, unplug the charger and take out the batteries.','Take out the four screws and pull the module out.','Slide the new one in along the rails until it is flush.','Put the screws back.'],c:['mod1','sw','ac'],p:5},
 {n:'Charge with the display and network off',say:'energy efficiency, energie besparen, stroom besparen',steps:['Hold the up arrow while you switch the charger on.','The lights and display flash for 10 seconds.','The first white light stays on at half brightness.','To go back, switch off, wait 5 seconds and switch on.'],c:['up','sw'],p:14}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[{n:'Utility Menu',p:10,items:S.util.it.map(it)},{n:'Monitoring Menu',p:9,items:BR_MON.map(m=>({n:m[0],p:m[2],go:'mon',what:m[1]}))}]},
 modelNote:'The 3D model follows the size in the guide and Shure’s photos. It has the three kinds of module of the photo of the front.',
 unsure:['The guide and the photo do not say which module is which, so the model does not name them.','How far the modules and handles stick out is read from the photos.','The guide describes the fan twice, with different names: Low Speed, High Speed and Automatic, and also Always on. The panel has the first three.'],
 gaps:['The guide only pictures the home screen. The other screens show the words of the guide, without values.','In the panel the storage mode jumps straight to the end. In reality it can take hours.','The guide does not give the order of the utility menu. The panel follows the order of the text.','Shure’s logo is left off on purpose.']})}
const BR_DATE='version 6.0, 2025-H';
