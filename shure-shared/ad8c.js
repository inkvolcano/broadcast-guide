// Shure AD8C antenna combiner: menus, practice panel, 3D model and guide. Pages: ADPSM guide v2.2, 95 pages.
const AC_NP=['Automatic','Unterminated'],AC_SET={
 root:{n:'Menu',p:62,what:'The two menus.',it:['comb','dev']},
 comb:{n:'Combiner Settings',p:62,what:'How the signals are combined.',it:['cs','ipt']},
 cs:{n:'Combiner Setting',p:62,what:'One combiner for 8 transmitters, or two separate ones for 4 transmitters each.',f:[{l:'Combiner Setting',o:['8:1','2x 4:1'],v:'2x 4:1',d:['All 8 inputs go to output A + B.','Inputs 1 to 4 go to output A, inputs 5 to 8 to output B.']}]},
 ipt:{n:'Input Port Termination',p:[13,62],what:'The combiner closes unused inputs by itself.',use:'Set an input to Unterminated if there is an AD221 before it.',f:[1,2,3,4,5,6,7,8].map(i=>({l:'Input '+i,o:AC_NP}))},
 dev:{n:'Device Configuration',p:62,what:'Settings of the combiner itself.',it:['did','net','netb','lock','fan','disp','dcm','up','reset','about']},
 did:{n:'Device ID',p:62,what:'A name for the combiner.',f:[{l:'Device ID',t:1}]},
 net:{n:'Network Configuration',p:[62,63],what:'The network addresses.',use:'In Auto you can only look at them.',f:[{l:'Interface Mode',o:['Auto','Manual']},{l:'IP Address',t:1},{l:'Subnet Mask',t:1},{l:'Gateway',t:1},{l:'MAC Address',t:1}]},
 netb:{n:'Network Browser',p:63,what:'Shows the Shure devices on the network.',info:['Show','Refresh','Flash All','F.W. Version']},
 lock:{n:'Locks',p:63,what:'Stops changes by accident.',f:[{l:'Power Switch',o:['Unlocked','Locked']},{l:'Front Panel',o:['Unlocked','Locked']}]},
 fan:{n:'Fan',p:63,what:'Cooling. Auto starts the fan when the combiner gets warm.',f:[{l:'Fan Mode',o:['Auto','On']},{l:'Temperature',t:1}]},
 disp:{n:'Display',p:[62,63],what:'Brightness, and when the display goes dark.',use:'Any button or the wheel wakes it.',f:[{l:'Brightness',t:1},{l:'Invert',t:1},{l:'Display Sleep',o:['10 s','30 s','60 s'],v:'…'}]},
 dcm:{n:'DC Module Status',p:64,what:'Shows if the DC module works. Only on the DC version.'},
 up:{n:'User Presets',p:64,what:'Keeps your settings, so you can bring them back later.',info:['Restore User Preset','Save User Preset','Delete User Preset']},
 reset:{n:'Factory Reset',p:64,what:'Brings back all factory settings.'},
 about:{n:'About',p:64,what:'Shows details of the device.'}
};
class AcSim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:AC_SET,hello:'The home screen shows how the inputs and outputs are combined. Push the control wheel for the menus.',txsay:()=>'',
  locked:S=>{if(S.on&&S.vals.lock0=='Locked'){S.say='The power switch is locked. You can change that in Locks.';return true}},
  press:(S,a)=>{if(/^f\d$/.test(a)){S.say='The guide does not say what this button does here. It lights up when it does something.';return true}if(!S.path.length&&(a=='push'||a=='enter')){S.enter('root');return true}},
  boot:S=>{S.say=S.on?S.c.hello:'The combiner is off.'}})}
 get two(){return this.vals.cs0=='2x 4:1'}
 draw(g,W,H){g.fillStyle='#050607';g.fillRect(0,0,W,H);if(!this.on)return;const fg='#eef3f6',q={bg:'#050607',fg};
  if(this.path.length){const s=this.S,p=[].concat(s.p)[0],L={t:s.n,p,cur:this.cur,ed:this.ed,foot:`Words from the guide, p. ${p}. No picture.`,...q};
   if(s.it)return this.card(g,W,H,{...L,lines:s.it.map(i=>AC_SET[i].n+'  ▸'),sel:1});if(s.f)return this.card(g,W,H,{...L,sel:1,lines:s.f.map((f,i)=>[f.l,this.val(i)||'…'])});return this.card(g,W,H,{...L,lines:s.info||[s.what.split('. ')[0].replace(/\.$/,'')]})}
  if(!this.two)return this.card(g,W,H,{...q,t:'Combiner Setting  8:1',p:62,lines:['In: 1 to 8','Out: A + B'],foot:'The guide shows no picture of this home screen.'});
  g.save();g.scale(W/1236,H/460);g.fillStyle=g.strokeStyle=fg;const T=(t,x,y)=>PIX(g,t,x,y,6,{h:7});T('Out',42,122);T('In',42,310);
  for(const [x0,n,l] of [[230,1,'A'],[748,5,'B']]){T(l,x0+150,104);T(l,x0+150,384);g.lineWidth=5;g.beginPath();g.moveTo(x0,258);g.lineTo(x0,216);g.lineTo(x0+336,216);g.lineTo(x0+336,258);for(const d of [112,224]){g.moveTo(x0+d,258);g.lineTo(x0+d,216)}g.moveTo(x0+168,216);g.lineTo(x0+168,180);g.moveTo(x0+158,192);g.lineTo(x0+168,178);g.lineTo(x0+178,192);g.stroke();for(let i=0;i<4;i++){const x=x0+i*112;g.lineWidth=4;g.beginPath();g.arc(x,324,35,0,7);g.stroke();T(n+i,x-15,299)}}
  g.restore()}
 lights(){return{on:this.on,btn:{},led:{}}}
}
const AC_PANEL=bt=>`<div class="r"><div class="g"><b>FUNCTION</b><div class="r">${[1,2,3,4].map(i=>bt('f'+i,'F'+i)).join('')}</div></div></div><div class="r">${bt('enter','ENTER')+bt('exit','EXIT')}</div><div class="r"><div class="g"><b>CONTROL</b><div class="r">${bt('wheel:-1','⟲','Wheel left')+bt('push','PUSH')+bt('wheel:1','⟳','Wheel right')}</div></div></div>`;
const AC_EXTRA=S=>[['power',S.on?'Switch off':'Switch on',!S.on]];
const AC_TASKS=[
 {n:'Combine 8 transmitters to one antenna',p:62,s:[['Push the control wheel and choose Combiner Settings.',S=>S.id=='comb'],['Choose Combiner Setting.',S=>S.id=='cs'],['Push, choose 8:1 and press ENTER.',S=>S.vals.cs0=='8:1'&&!S.old]]},
 {n:'Set input 2 for an AD221 before it',p:[13,62],s:[['Choose Combiner Settings, then Input Port Termination.',S=>S.id=='ipt'],['Go to Input 2 and push.',S=>S.id=='ipt'&&S.cur==1&&!!S.ed],['Choose Unterminated and press ENTER.',S=>S.vals.ipt1=='Unterminated'&&!S.old]]},
 {n:'Lock the power switch',p:63,s:[['Choose Device Configuration, then Locks.',S=>S.id=='lock'],['Set Power Switch to Locked and press ENTER.',S=>S.vals.lock0=='Locked'&&!S.old]]}];
// ---------- model, millimetres. Size: guide (44 x 482 x 385). Positions: Shure's photos of the front and of both backs, 2892 and 2880 points wide.
const build=k=>{
 const s=.0245,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE}=P,W=404,H=44,D=385,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q}),INK='#e8ebec',BK='#1b1d1f',m=.16667,mb=.1502;
 const black=P.paint('#121314',.75),face=P.paint('#232527',.6),gloss=P.dk('#060708',.3),white=k.mat('#d3d7d9',{roughness:.6,metalness:.05}),root=k.group(null,0,0,0),fx=X=>(X-1446)*m,fy=Y=>(133-Y)*m,rx=X=>(X-1440)*mb,ry=Y=>(150-Y)*mb,top=P.matt('#2b2d2f');
 put(root,rb(W,H-1,D-13,1.2,top,.4),0,0,-D/2+3);
 {const t=k.face(root,'top',0,u(H/2-.4),0);for(const X of [435,1080,1737,2420])put(t,P.screw(2.6,.7),(1440-X)*mb,D/2-13,0);for(const q of [1,-1])for(let i=0;i<4;i++)put(t,rb(9,17,.12,3,HOLE),q*(W/2-3),D/2-60-i*78,.1)}
 for(const q of [1,-1]){const g=k.group(root,u(q*212.4),0,u(-D/2+3)),l=k.frame(u(22),u(40),u(6),u(4.4),u(6),black);l.rotation.y=-Math.PI/2;l.position.x=u(3);g.add(l);part('rloop',g,{zoom:7})}
 const ear=q=>{const h=k.group(root,0,0,u(D/2-13)),x0=201,x1=241,w=x1-x0,cx=(x0+x1)/2;if(q<0)h.scale.x=-1;const slot=y=>rr(11,7.4,3.6,233-cx,y),big=[];for(let i=0;i<=30;i++){const a=-Math.PI/2+.55+i/30*(Math.PI*2-1.1);big.push([217.4-cx+Math.cos(a)*6.4,Math.sin(a)*6.4])}put(h,P.holed(rr(w,H-.4,1.4),[slot(15.6),slot(-15.6),big],3,black,.4),cx,0,0);part('ears',h,{zoom:6,at:[u(cx),0,u(3)]});const l=k.frame(u(27),u(41),u(5.4),u(5),u(7),black);l.rotation.y=-Math.PI/2;const g=k.group(root,u(q*203.4),0,u(D/2+3));l.position.x=u(2.7);g.add(l);part('floop',g,{zoom:6})};ear(1);ear(-1);
 const F=k.face(root,'left',0,0,u(D/2-10));put(F,rb(402,H-1.4,4,.8,face,.4),0,0,0);const Z=4.4;
 for(const [a,b] of [[239,784],[1528,2651]])put(F,rb(fx(b)-fx(a),32,.6,.6,gloss,.1),(fx(a)+fx(b))/2,0,3.8);
 const fp=(id,g,X,Y,q,dz=0)=>part(id,put(F,g,fx(X),fy(Y),Z+dz),q),lab=(t,X,Y,h,o={})=>put(F,P.text(t,{h,color:INK,w:500,...o}),fx(X),fy(Y),Z+.1-(Y<30?.35:0)),L=(t,X,Y,h,w)=>put(F,P.text(t,{h,color:INK,w,align:'left'}),fx(X),fy(Y),Z+.1-(Y<30?.35:0));
 L('SHURE',252,15,3.2,700);L('AD',252,62,3.7,300);L('8C',291,62,3.7,700);L('AXIENT DIGITAL PSM',251,165,2.2,700);L('Antenna Combiner',251,185,2.2,400);L('470-960 MHz',251,206,2.2,400);
 lab('FUNCTION',2211,17,2.1,{w:400});lab('CONTROL',2434,17,2.1,{w:400});lab('POWER',2594,17,2.1,{w:400});
 {const w=122.6,h=32.2,X0=-w/2+.6,X1=w/2-.6,Y0=-h/2+.6,Y1=h/2-.6,clip=(p,f,g)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],A=f(a),B=f(b);if(A)o.push(a);if(A!=B)o.push(g(a,b))});return o},cv=(v)=>(a,b)=>[v,a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])],ch=v=>(a,b)=>[a[0]+(b[0]-a[0])*(v-a[1])/(b[1]-a[1]),v],hs=[];
  for(let c=-8;c<=8;c++)for(let r=-5;r<=5;r++){const x=c*8.54,y=r*4.63+(c%2?2.315:0);let p=[[x-5.5,y],[x-3,y-1.85],[x+3,y-1.85],[x+5.5,y],[x+3,y+1.85],[x-3,y+1.85]];p=clip(p,q=>q[0]>=X0,cv(X0));if(p.length>2)p=clip(p,q=>q[0]<=X1,cv(X1));if(p.length>2)p=clip(p,q=>q[1]>=Y0,ch(Y0));if(p.length>2)p=clip(p,q=>q[1]<=Y1,ch(Y1));if(p.length>2){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);if(Math.max(...xs)-Math.min(...xs)>1&&Math.max(...ys)-Math.min(...ys)>.6)hs.push(p)}}
  const g=G();g.add(rb(w,h,.1,.4,HOLE));put(g,P.holed(rr(w,h,.4),hs,1.2,P.dk('#24272a',.55)),0,0,.1);fp('grill',g,1157,132,{zoom:7},-.5)}
 fp('light',rb(7,9.4,.3,.6,k.mat('#b9bcbe',{roughness:.5}),.1),1580,138,{zoom:3});
 {const g=G();g.add(rb(11.4,23,1,1,P.dk('#0b0c0d',.4),.2));put(g,rb(7,17.4,.1,.4,HOLE),0,0,1);const r=G();r.add(rb(5.6,15,2.4,.5,P.dk('#1b1c1e',.45),.4));put(r,P.text('I',{h:2.6,color:INK,w:600}),0,3.9,2.5);put(g,r,0,0,.8);P.lit.push(L=>r.rotation.x=L.on?-.13:.13);fp('power',g,2594,132,{zoom:3.6})}
 {const S0=new AcSim,w=(2128-1682)*m,h=27.6,g=k.screen(u(w),u(h),1236,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;for(const n in r)if(n!='two')S0[n]=r[n]}S0.draw(c,CW,CH);P.setLights(S0.lights())}),q=k.group(F,u(fx(1905)),u(fy(143)),u(Z+.08));q.add(g);part('lcd',q,{zoom:4.4})}
 [67,111,155,200].forEach((Y,i)=>{const b=P.button(9.4,4.2,'',{r:.5,d:1.1,m:P.dk('#3a3d40',.5)});put(b,P.flat(bx(6,.6,.05,P.ink('#76797c'))),0,0,1.14);fp('f'+(i+1),b,2211,Y,{press:.03,zoom:3.2})});
 fp('enter',P.button(11.2,6.2,'ENTER',{h:2.1,r:.6,off:'#1f5a38',c:'#35c47a',on:L=>L.on}),2314,74,{press:.03,zoom:3.2});fp('exit',P.button(11.2,6.2,'EXIT',{h:2.1,r:.6,off:'#5f2030',c:'#e2405e',on:L=>L.on}),2314,192,{press:.03,zoom:3.2});lab('PUSH –',2324,133,2.2,{w:400});
 fp('wheel',P.grip(11.2,17,{n:64,cap:'#35393c'}),2445,132,{turn:1,press:1,zoom:4});put(F,bx(.5,32,.1,P.dk('#4c5053')),fx(2532),0,Z);
 // back
 const R=k.face(root,'right',0,0,u(-D/2+3)),RZ=.55,con=(id,g,X,Y,q,z=0)=>part(id,put(R,g,rx(X),ry(Y),RZ+z),q),tag=(t,X,Y,h=2,o={})=>{const q=put(R,P.text(t,{h,color:BK,w:400,...o}),rx(X),ry(Y),RZ+.1);if(o.rot)q.rotation.z=o.rot;return q};
 put(R,pl([[99,30],[878,30],[878,175],[893,205],[1000,205],[1010,175],[1010,28],[2783,28],[2783,288],[662,288],[662,70],[181,70],[181,288],[99,288]].map(([X,Y])=>[rx(X),ry(Y)]).reverse(),.5,white,.1),0,0,0);
 for(let i=0;i<5;i++)put(R,rb(2.6,i>3?17:20.4,.12,1,HOLE,.02),rx(899+i*23.5),ry(i>3?107:118),0);{const g=rb(19,22,.02,.4,P.dk('#0d0e0f',.8));part('vent',put(R,g,rx(944),ry(118),-.02),{zoom:4})}
 {const a=P.iec('in');a.scale.setScalar(.93);con('acin',a,298,170);k.extra('dc',a,true);const f=put(R,rb(10.8,22.6,.2,.9,P.dk('#1f2022',.5),.05),rx(298)+11.2,ry(170),RZ+2.7);part('fuse',f,{zoom:3.6});k.extra('dc',f,true);const o=P.iec('out');o.scale.setScalar(.94);con('acout',o,538,170);k.extra('dc',o,true);
  const bw=G();{const q=P.iec1();q.scale.setScalar(.8);bw.add(q)}con('acin',bw,258,170);k.extra('dc',bw);
  const d=G();d.add(rb(46,29,3.4,2.4,P.dk('#17181a',.55),.6));for(const q of [-14.4,14.4])put(d,P.screw(2.6,.8,'#4b4e50'),q,0,3.4);put(d,cy(8.4,.2,HOLE,{seg:48}),0,0,3.35);put(d,rg(9.2,8.4,1,P.dk('#1c1d1f',.5)),0,0,3.2);for(const [x,y] of [[-1.2,4.1],[2.8,2],[3.5,-2.5],[-.2,-4.3]])put(d,cy(.9,2,k.mat('#c9a85a',{metalness:.9,roughness:.3}),{seg:18}),x,y,3.4);put(d,bx(1,6.4,1.2,P.dk('#1c1d1f',.5)),-3.2,.4,3.4);con('dcin',d,500,170,{zoom:4});k.extra('dc',d)}
 tag('AC Power',158,175,2.2,{rot:Math.PI/2});tag('Input: 100-240 V AC ~ 50/60 Hz 0.76A',290,41,1.35);tag('max. (5.76A max. outlet loaded)',290,57,1.35);tag('Output: 100-240V AC ~',545,41,1.35);tag('5A max. 50/60 Hz UNSW',545,57,1.35);
 {put(R,rb(21,27.4,.5,.5,k.mat('#8e9294',{metalness:.7,roughness:.4}),.1),rx(791),ry(159),RZ-.2);const port=(Y,f)=>{const g=P.rj45(16.2,12.6,'#b9bdbf','#b9bdbf');if(f)g.rotation.z=Math.PI;con('net',g,791,Y,{zoom:3.6},.25)};port(114);port(204,1)}
 // coloured bands with room for the output labels
 for(const [a,b,o,c] of [[1068,1708,1388,'#a6d64a'],[1972,2615,2293,'#24262a']])put(R,P.flat(pl([[a,145],[o-62,145],[o-44,190],[o-30,203],[o+30,203],[o+44,190],[o+62,145],[b,145],[b,265],[a,265]].map(([X,Y])=>[rx(X),ry(Y)]).reverse(),.06,P.ink(c))),0,0,RZ+.02);
 [[1068,8],[1281,7],[1496,6],[1708,5],[1972,4],[2186,3],[2400,2],[2615,1]].forEach(([X,n])=>{con('in',P.bnc(15.4),X,198,{zoom:3.6},.06);tag('input',X-10,276,2);tag(''+n,X+24,276,2,{w:700})});
 for(const [id,X,t] of [['outB',1388,'B'],['outAB',1838,''],['outA',2293,'A']]){con(id,P.bnc(15.4),X,106,{zoom:3.6},.06);tag('output',X-(t?12:0),186,2);tag(t||'A + B',X+(t?33:3),t?186:210,2,{w:700})}
 tag('B',970,240,6.4,{w:600});tag('A',2696,238,6.4,{w:600});
 P.backlight(root);P.setLights(new AcSim().lights())};
function AD8C_GUIDE(){
const S=AC_SET,url='https://pubs.shure.com/view/guide/ADPSM/en-US.pdf',B=['wheel','enter'],cm='Push the control wheel and choose Combiner Settings.',dm='Push the control wheel and choose Device Configuration.',F=i=>({id:'f'+i,n:`Function button F${i}`,g:'ctl',what:'Its use depends on the menu. It lights up when it does something.',p:[12,61],try:[['Press','f'+i]],k:'FUNCTION knop'});
const out=(id,l,what)=>({id,n:`Output ${l}`,label:`output ${l}`,g:'back',what,spec:[['Connector','BNC, 50 Ω']],use:'Connect a Shure antenna without its own amplifier, for the same frequencies.',p:[13,62,85],go:'cs',k:'antenne antenna RF'});
const controls=[
{id:'lcd',n:'Display',g:'ctl',what:'Shows which inputs go to which output, and the menus.',p:[11,62],k:'screen'},
{id:'wheel',n:'Control wheel',label:'CONTROL',g:'ctl',what:'Turn it to choose, push it to open or change something.',p:[12,61],try:[['Left','wheel:-1'],['Push','push'],['Right','wheel:1']],k:'draaiknop encoder'},
{id:'enter',n:'ENTER button',label:'ENTER',g:'ctl',what:'Saves a change.',p:[12,62],try:[['Press','enter']]},
{id:'exit',n:'EXIT button',label:'EXIT',g:'ctl',what:'Cancels a change and goes back one screen.',p:[12,62],try:[['Press','exit']],k:'back terug'},
F(1),F(2),F(3),F(4),
{id:'power',n:'Power switch',label:'POWER',g:'ctl',what:'Switches the combiner on or off.',use:'You can lock it in the menu Locks.',p:[12,63],try:[['Flip it','power']],go:'lock',k:'aan uit'},
{id:'light',n:'Window beside the display',g:'ctl',what:'The guide does not name this white window. On the ADTQ transmitter the same window is the light sensor.',p:[11,10]},
{id:'grill',n:'Grille',g:'case',what:'Air opening. Keep it free.',p:[13,4],go:'fan'},
{id:'in',n:'Inputs 1 to 8',label:'input 1',g:'back',what:'Connect the antenna outputs of the transmitters here.',use:'Inputs 1 to 4 belong to A, inputs 5 to 8 to B.',spec:[['Connector','BNC, 50 Ω'],['Highest level','36 dBm (4 W) peak, 27 dBm (0.5 W) average'],['Range','AD8C 470 to 960 MHz, AD8CX 960 to 1260 MHz']],p:[13,85,86],go:'ipt',k:'RF ingang'},
out('outA','A','Inputs 1 to 4 together, when the combiner is set to 2x 4:1.'),out('outAB','A + B','All 8 inputs together, when the combiner is set to 8:1.'),out('outB','B','Inputs 5 to 8 together, when the combiner is set to 2x 4:1.'),
{id:'vent',n:'Air openings',g:'back',what:'Warm air leaves here. Keep them free.',p:13,go:'fan',k:'fan ventilator'},
{id:'net',n:'Network ports',g:'back',what:'Two ports to control the combiner over the network.',pos:[['Green light','There is a connection. It flashes with the traffic'],['Amber light, flashing','1 Gbps']],p:12,go:'net',k:'ethernet RJ45 netwerk'},
{id:'acin',n:'Mains input',label:'AC Power',g:'back',what:'Connects the mains cable.',spec:[['Voltage','100 to 240 V AC, 50/60 Hz'],['Connector','IEC, locking']],p:[12,85],k:'power stroom voeding'},
{id:'fuse',n:'Fuse',g:'back',off:['dc'],what:'Fuse of the mains input.',spec:[['Type','T5A']],p:85,k:'zekering'},
{id:'acout',n:'Mains output',g:'back',off:['dc'],what:'Passes the mains on to the next device.',spec:[['Most current','5 A']],p:[12,85],k:'cascade doorlussen'},
{id:'dcin',n:'DC input',g:'back',x:'dc',what:'Only on the DC version. Keeps the combiner on when the mains fails.',spec:[['Voltage','10.9 to 14.8 V DC, 3.3 A at most (p. 85)']],warn:'Shure’s separate AD8C guide gives another range: 12 to 48 V DC, 4 A at most. Ask Shure before you connect more than 14.8 V.',p:[12,85],go:'dcm',k:'battery backup accu 12 V'},
{id:'ears',n:'Rack ears',g:'case',what:'Screw the combiner into a 19-inch rack here.',spec:[['Size','44 x 482 x 385 mm'],['Weight','3.8 kg, DC version 3.9 kg']],p:[16,85],k:'rack mount'},
{id:'floop',n:'Front brackets',g:'case',what:'Part of the rack ears. The guide does not describe them.',p:11},
{id:'rloop',n:'Rear brackets',g:'case',what:'You see them in Shure’s photos. The guide does not describe them.',p:12}];
const it=id=>{const q=S[id];return{n:q.n,p:q.p,go:id,what:q.what+(q.use?' '+q.use:''),opts:id=='ipt'?'Automatic, Unterminated':q.info?q.info.join(', '):q.f?.filter(f=>f.o).map(f=>(q.f.length>1?f.l+': ':'')+f.o.join(', ')).join('. ')||undefined}};
Guide({title:'AD8C',maker:'Shure',intro:'Antenna combiner from Shure’s Axient Digital PSM range. It joins the signals of up to eight in-ear transmitters, so you need fewer antennas. Turn the model, tap a control and try it out.',example:'8:1, input, lock',
 manual:{name:'Axient Digital PSM guide (PDF)',url,date:'version 2.2, 2026-E'},sources:[{n:'Shure AD8C guide (PDF), used for a second look at the drawings and the DC voltage',url:'https://pubs.shure.com/view/guide/AD8C/en-US.pdf'},{n:'Shure product page of the AD8C: photos of the front and of both backs, used for shape, colors, positions and the home screen',url:'https://www.shure.com/en-US/products/accessories/ad8c'}],
 dist:17,center:[0,0,0],floor:-.75,extras:[{id:'dc',n:'DC version',on:false}],
 views:{front:{n:'Front',az:-22,el:18,d:16.5},face:{n:'Straight on',az:0,el:0,d:14},ctl:{n:'Display and buttons',az:0,el:3,d:7.4,t:[3,0,4.6]},back:{n:'Back',az:180,el:3,d:14},pw:{n:'Power and network',az:180,el:3,d:7,t:[3.6,0,-4.6]},ant:{n:'Inputs and outputs',az:180,el:3,d:8.6,t:[-1.7,0,-4.6]}},
 groups:[{id:'ctl',n:'Display and controls'},{id:'back',n:'Back'},{id:'case',n:'Case'}],
 start:{n:'Tap any control',what:'Drag to turn the combiner. Tap a part to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Connect up to 8 transmitters to one antenna',say:'8:1, combine, samenvoegen, one antenna, single antenna',steps:['Connect the transmitters to inputs 1 to 8.','Connect the antenna to output A + B.',cm,'Set Combiner Setting to 8:1 and press ENTER.'],c:['in','outAB',...B],go:'cs',p:[13,62]},
 {n:'Use two antennas, each for 4 transmitters',say:'2x 4:1, split, two groups, twee antennes',steps:['Connect the transmitters to inputs 1 to 4 (A) and 5 to 8 (B).','Connect the antennas to output A and output B.',cm,'Set Combiner Setting to 2x 4:1 and press ENTER.'],c:['in','outA','outB',...B],go:'cs',p:[13,62]},
 {n:'Use an AD221 together with the AD8C',say:'chain, cascade, termination, unterminated, more transmitters, 16',steps:['Best order: transmitters, AD8C, AD221, antenna.','Is the AD221 before the AD8C? Set that input to Unterminated in Input Port Termination.'],c:['in',...B],go:'ipt',p:[13,62]},
 {n:'Make up for the signal that the combiner loses',say:'insertion loss, RF power, compensation, verlies, bereik, range',steps:['ADTQ and ADTD transmitters send with more power by themselves.','For reference: 4:1 loses 8 dB and 8:1 loses 12 dB, typically.'],c:['in','outA'],go:'cs',p:[23,86]},
 {n:'Set the network address',say:'IP address, netwerk, manual, wireless workbench',steps:[dm,'Choose Network Configuration.','Leave Interface Mode on Auto, or choose Manual and fill in the addresses.'],c:['net',...B],go:'net',p:[62,63]},
 {n:'Find it among other devices',say:'identify, flash, network browser, zoeken',steps:[dm,'Choose Network Browser, then Flash All.'],c:['net',...B],go:'netb',p:63},
 {n:'Lock the front panel or the power switch',say:'vergrendelen, slot, lock',steps:[dm,'Choose Locks.','Change the lock and press ENTER.'],c:[...B,'power'],go:'lock',p:63},
 {n:'Keep it cool',say:'fan, ventilator, temperature, warm, heet, noise, lawaai',steps:[dm,'Choose Fan. On lets it run all the time, Auto only when it gets warm.','Keep the air openings free.'],c:['vent','grill',...B],go:'fan',p:[13,63]},
 {n:'Save your settings and bring them back',say:'user preset, opslaan, laden, recall',steps:[dm,'Choose User Presets.','Choose Save User Preset or Restore User Preset.'],c:B,go:'up',p:64},
 {n:'Keep it on when the mains fails',say:'DC module, backup, accu, redundant power',steps:['You need the DC version.','Connect the DC supply. Check it in DC Module Status.'],c:['dcin',...B],go:'dcm',p:[12,64]},
 {n:'Go back to the factory settings',say:'reset, fabrieksinstellingen, default',steps:[dm,'Choose Factory Reset.'],c:B,go:'reset',p:64}],
 menus:{title:'Working menus',intro:'A copy of the display and buttons you can operate. Turn and push the control wheel, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[{n:'Combiner Settings',p:62,items:['cs','ipt'].map(it)},{n:'Device Configuration',p:62,items:S.dev.it.map(it)}]},
 modelNote:'The 3D model follows the size and drawings in the guide, and Shure’s product photos.',
 unsure:['How far the knobs and connectors stick out is read from the photos.','The photos do not show the sides or the underside, so they are plain here.'],
 gaps:['Copied from Shure’s photo: the home screen for 2x 4:1. The guide has no picture of the home screen for 8:1, or of the menus. We show those with the words of the guide.','Where the guide gives no values, the panel shows three dots.','The guide does not say how a locked front panel is unlocked. In the panel the buttons keep working.','The drawing of the back in the guide has more air openings than Shure’s photos. The model follows the photos.','Shure’s logo is left off on purpose.']})}
