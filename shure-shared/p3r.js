// Shure P3R (PSM300) bodypack: display, practice panel, 3D model and guide. Pages: PSM300 guide, 36 pages. The digit is drawn as in the drawing on p. 10 and Shure's product photo.
const R3_SET={gc:{n:'Group and channel',p:[10,11]},scan:{n:'Scan',p:[11,16]},sync:{n:'Sync',p:[17,18]},mode:{n:'Stereo or MixMode',p:[12,21,22]},batt:{n:'Battery light',p:[11,12]}};
const SEG7=(g,ch,x,y,w,h,t,on,off)=>{const M={0:63,1:6,2:91,3:79,4:102,5:109,6:125,7:7,8:127,9:111,A:119,B:124,C:57,D:94,E:121,F:113}[ch]??0,s=h*.14,P=yy=>s*(1-(yy-y)/h),b=(i,x0,y0,x1,y1)=>{const c=M>>i&1?on:off;if(!c)return;g.strokeStyle=c;g.lineWidth=t;g.lineCap='butt';g.beginPath();const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),k=t*.62/l;g.moveTo(x+P(y0+dy*k)+x0+dx*k,y0+dy*k);g.lineTo(x+P(y1-dy*k)+x1-dx*k,y1-dy*k);g.stroke()},m=y+h/2,e=y+h;b(0,0,y,w,y);b(1,w,y,w,m);b(2,w,m,w,e);b(3,0,e,w,e);b(4,0,m,0,e);b(5,0,y,0,m);b(6,0,m,w,m)};
const R3B=[['g','Green: about 5 to 7 hours left.'],['a','Amber: about 1 to 3 hours left.'],['r','Red: 30 minutes to 1 hour left.'],['r','Red and flashing: the batteries are empty.']];
class R3Sim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:R3_SET,hello:'The display shows one digit: the group or the channel.'});Object.assign(this,{gr:1,cc:1,sh:'g',ed:0,mix:0,knob:0,fl:0,b:0,tx:1,ear:1,bl:0})}
 get blinks(){return !!(this.on&&(this.ed||this.fl||this.b==3||!this.ear))}
 tick(){this.bl=this.bl?0:1}
 open(go){this.on=1;this.ed=0;this.say={gc:'Press group or channel to see it. Hold the button to change it.',scan:'Press scan for a free channel, or hold it for a group scan.',sync:'Scan first if the transmitter must take over your frequency. Then press sync on the transmitter.',mode:'Hold group while you switch the bodypack on. That starts MixMode.',batt:R3B[this.b][1]}[go]||this.c.hello}
 press(a){const nm={g:'Group',c:'Channel'},v=q=>q=='g'?this.gr:'0123456789ABCDEF'[this.cc];
  if(a=='power'||a=='powerg'){if(a=='power'&&this.on){this.on=this.ed=this.fl=this.mix=0;this.ev.off=1;this.say='The bodypack is off. Next time it starts in stereo.';return}if(a=='powerg'&&this.on){this.say='The bodypack is already on. Switch it off first.';return}this.on=1;this.ed=0;this.sh='g';this.mix=a=='powerg'?1:0;this.ev.pw=1;this.say=this.mix?'MixMode is on: the dot lights up. The MixMode knob now mixes channel 1 and channel 2.':'The bodypack is on, in stereo.';return}
  if(a=='batt'){this.b=(this.b+1)%4;this.ev.b=1;this.say=R3B[this.b][1];return}
  if(a=='ear'){this.ear=this.ear?0:1;this.say=this.ear?'The earphones are connected.':'No earphones: the bodypack goes to power-save mode. The battery light slowly fades on and off.';return}
  if(a.startsWith('mx:')){this.knob=Math.max(-3,Math.min(3,this.knob+ +a.slice(3)));this.ev.mx=this.knob;const q=this.knob;this.say=this.mix?(q<0?'More of channel 1.':q>0?'More of channel 2.':'Channel 1 and 2 are equally loud.'):(q<0?'The balance goes to the left.':q>0?'The balance goes to the right.':'Left and right are in balance.');return}
  if(!this.on){this.say='The bodypack is off. Turn the volume knob to switch it on.';return}
  if(a=='tx'){this.tx=this.tx?0:1;this.say=this.tx?'The blue light is on: the transmitter is on the same group and channel.':'No signal: the blue light is off.';return}
  if(a=='group'||a=='channel'){const q=a[0];if(this.ed==q){if(q=='g')this.gr=this.gr%9+1;else this.cc=this.cc%15+1;this.tx=0;this.fl=0;this.ev['set'+q]=v(q);this.say=`${nm[q]} ${v(q)}. The transmitter must have the same one.`}else{this.ed=0;this.sh=q;this.ev['show'+q]=1;this.say=`${nm[q]} ${v(q)}. Hold the button to change it.`}return}
  if(a=='grouph'||a=='channelh'){const q=a[0];this.sh=q;this.ed=q;this.ev['ed'+q]=1;this.say='The digit flashes. Press the same button to go to the next one.';return}
  if(a=='scan'||a=='scanh'){this.ed=0;const G=a=='scanh';if(G)this.gr=this.gr%9+1;this.cc=this.cc%15+1;this.sh=G?'g':'c';this.fl=1;this.tx=0;this.ev.scan=G?2:1;this.say=(G?'Group scan: finds the group with the most free channels and takes its first free channel.':'Channel scan: finds the best channel in this group.')+' The blue light flashes. Now sync.';return}
  if(a=='sync'){this.ed=0;if(this.fl){this.fl=0;this.ev.sync=2;this.say='The transmitter now uses the group and channel of this bodypack.'}else{this.gr=1;this.cc=2;this.ev.sync=1;this.say='The blue light was not flashing, so the bodypack now uses the group and channel of the transmitter.'}this.tx=1}}
 digit(g,x,y,w,h){const on=this.on&&!(this.ed&&this.bl);SEG7(g,on?(this.sh=='g'?String(this.gr):'0123456789ABCDEF'[this.cc]):' ',x,y,w,h,h*.13,'#c6ea2e','#171b10');g.fillStyle=this.on&&this.mix?'#c6ea2e':'#171b10';g.beginPath();g.arc(x+w+h*.17,y+h,h*.075,0,7);g.fill()}
 draw(g,W,H){g.fillStyle='#050606';g.fillRect(0,0,W,H);const h=H*.62;this.digit(g,W/2-h*.3,H*.18,h*.5,h)}
 lights(){const s=this;return{on:s.on,btn:{},led:s.on?{rf:s.fl?(s.bl?'':'b'):s.tx?'b':'',bat:(s.b==3||!s.ear)&&s.bl?'':R3B[s.b][0]}:{}}}
}
const R3_PANEL=bt=>`<div class="r"><div class="g"><b>Press</b><div class="r">${bt('group','group')+bt('channel','channel')+bt('scan','scan')}</div></div></div><div class="r"><div class="g"><b>Hold</b><div class="r">${bt('grouph','group','Hold group')+bt('channelh','channel','Hold channel')+bt('scanh','scan','Hold scan')}</div></div></div><div class="r"><div class="g"><b>MixMode knob</b><div class="r">${bt('mx:-1','⟲','MixMode knob left')+bt('mx:1','⟳','MixMode knob right')}</div></div></div><div class="leds"><span><i data-l="bat"></i>Battery</span><span><i data-l="rf"></i>RF</span></div>`;
const R3_EXTRA=S=>[['power',S.on?'Turn the volume knob to off':'Turn the volume knob to on',!S.on],['powerg','Hold group and switch on'],['sync','Press sync on the transmitter, windows in line'],['tx',S.tx?'No signal':'Signal again',!S.tx],['ear',S.ear?'Unplug the earphones':'Plug the earphones in',!S.ear],['batt','Next battery light']];
const R3_TASKS=[
 {n:'Find a free channel and sync',p:[16,17],s:[['Press scan.',S=>!!S.fl],['Press sync on the transmitter (button below the display).',S=>S.ev.sync==2]]},
 {n:'Switch to MixMode and hear more of channel 1',p:[21,22],s:[['Switch the bodypack off.',S=>!!S.ev.off],['Hold group and switch on.',S=>!!S.mix],['Turn the MixMode knob to the left.',S=>!!S.mix&&S.knob<0]]},
 {n:'Set group 3 by hand',p:10,s:[['Hold group until the digit flashes.',S=>S.ed=='g'],['Press group until you see 3.',S=>S.gr==3]]},
 {n:'See which channel is set',p:11,s:[['Press channel.',S=>!!S.ev.showc]]},
 {n:'Use the frequency of the transmitter',p:18,s:[['Do not scan. Press sync on the transmitter.',S=>S.ev.sync==1]]}];
// ---------- model, millimetres. Size: guide (110 x 64 x 21). Origin: middle of the case. Positions: Shure's photos of the front (closed, open) and the side.
const build=k=>{
 const s=.055,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI}=P,rr=P.rr,INK='#e9ecec',G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const blk=P.paint('#1c1d1f',.8),in_=P.dk('#141517',.7),root=k.group(null,0,0,0),X=x=>(x-728)*.1458,Y=y=>55.3-(y-48)*.1458,F=k.face(root,'left',0,0,0),Z0=2.9;
 // outline: half width w, top y1, bottom y0, corner radius at the top rt and bottom rq
 const out=(w,y0,y1,rt,rq,N=9)=>{const a=[];for(const [cx,cy_,r,q] of [[w-rt,y1-rt,rt,0],[-w+rt,y1-rt,rt,1],[-w+rq,y0+rq,rq,2],[w-rq,y0+rq,rq,3]])for(let i=0;i<=N;i++){const t=(q+i/N)*Math.PI/2;a.push([cx+Math.cos(t)*r,cy_+Math.sin(t)*r])}return a};
 const ring=(p,z)=>p.map(q=>[u(q[0]),u(q[1]),u(z)]),PR=[[2.9,0,0],[5.6,.15,.1],[7.2,.8,.4],[8.4,2.2,.8],[9.4,5,1.2],[10.1,8.4,1.7],[10.45,12,2.2]];
 const shell=(par,y0,y1,rt,rq,top,from=0)=>{const R=PR.slice(from).map(([z,a,b])=>ring(out(32-a,y0+(top?0:b),y1-(top?b:0),rt,rq),z)),g=G();g.add(SHLoft(k,R,blk));const [z,a,b]=PR[PR.length-1];put(g,pl(out(32-a,y0+(top?0:b),y1-(top?b:0),rt,rq),.05,blk),0,0,z-.05);par.add(g);return g};
 const cut=(y,mt)=>{const L=PR.map(([z,a])=>[-32+a,z]),p=[...L,...L.slice().reverse().map(q=>[-q[0],q[1]])],o=k.ext(k.shape(p.map(q=>[u(q[0]),u(-q[1])])),u(.3),mt,0);o.rotation.x=-Math.PI/2;const g=G();g.add(o);put(root,g,0,y,0)};
 // front head
 shell(F,-.7,55.3,11,.05,1);cut(-.7,blk);put(F,P.text('SHURE',{h:5.4,color:'#050506',w:700}),X(728),Y(130),10.52);
 // back half with the battery bay
 const O=out(32,-54.7,55.3,11,15),bay=rr(56,30.6,2,X(733),Y(641));put(F,P.holed(O,[bay],9.7,blk,.12),0,0,-7);
 F.add(SHLoft(k,[[-7,0],[-8.2,.4],[-9.2,1.2],[-10,2.4],[-10.4,4]].map(([z,a])=>ring(out(32-a,-54.7+a,55.3-a,Math.max(4,11-a),Math.max(4,15-a)),z)),blk));put(F,pl(out(28,-50.7,51.3,7,11),.1,blk),0,0,-10.45);put(F,rb(57,31.6,.2,2,in_),X(733),Y(641),-6.95);
 // seam between the halves
 put(F,P.holed(out(32.03,-54.73,55.33,11,15),[out(31.4,-54.1,54.7,10.4,14.4)],.3,HOLE),0,0,2.65);
 // strip with the digit, buttons and window
 {put(F,rb(58,13.6,3.4,1,blk,.3),0,Y(483)+.4,Z0);for(const x of [542,913])put(F,rb(4.4,10.4,.2,.4,HOLE),X(x),Y(476),6.32);put(F,rb(42,11.6,.7,1.6,P.dk('#292b2e',.6),.2),X(726),Y(483),6.2);const Z=6.95,lab=(t,x,y,h=1.42,w=500)=>put(F,P.text(t,{h,color:INK,w}),X(x),Y(y),Z+.04);
  lab('group',672,455);lab('channel',722,455);lab('sync',782,454);lab('scan',839,454);lab('(1-9)',673,509,1.3);lab('(1-F)',723,509,1.3);lab('MixMode',628,517,1.35,600);put(F,P.flat(pl([[-.55,-.4],[.55,-.4],[0,.5]],.03,P.ink(INK))),X(633),Y(508),Z);
  {const g=G();g.add(rb(7,6.8,.3,.4,P.dk('#08090a',.3),.1));const S0=new R3Sim,d=k.screen(u(6.4),u(6.2),320,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;for(const q in r)if(q!='blinks')S0[q]=r[q]}c.fillStyle='#050606';c.fillRect(0,0,CW,CH);S0.digit(c,CW*.34,CH*.17,CH*.32,CH*.64);P.setLights(S0.lights())});put(g,d,0,0,.34);part('lcd',put(F,g,X(619),Y(481),Z-.1),{zoom:2.6})}
  for(const [id,x] of [['group',672],['channel',723],['scan',840]]){const g=G();g.add(cy(2.35,.08,HOLE,{seg:40}));put(g,cy(1.85,.75,P.dk('#26282a',.5),{top:1.75,seg:40}),0,0,.05);part(id,put(F,g,X(x),Y(483),Z-.03),{press:.012,zoom:2.6})}
  {const w=new T.MeshPhysicalMaterial({color:'#1c0605',roughness:.2,metalness:0,envMapIntensity:.6});w.color.convertSRGBToLinear();part('ir',put(F,rb(9.1,5.2,.35,.35,w,.05),X(783),Y(481),Z-.1),{zoom:2.6})}}
 // two AA batteries, the other way round from each other
 {const g=G(),spr=(x,y,q)=>{for(let i=0;i<4;i++){const r=rg(4.6-i*.6,4.1-i*.6,.5,NI);r.rotation.y=Math.PI/2;const w=G();w.add(r);put(F,w,x+q*i*.75,y,-.6)}};for(const [y,q] of [[591,1],[690,-1]]){const x=X(q>0?733:721),c=cy(7.1,48,P.dk('#2b2d30',.45),{seg:44});c.rotation.y=Math.PI/2;const w=G();w.add(c);put(g,w,x-24,Y(y),0);const e=cy(7.12,9,k.mat('#a98a4d',{metalness:.7,roughness:.4}),{seg:44});e.rotation.y=Math.PI/2;const v=G();v.add(e);put(g,v,q>0?x+15:x-24,Y(y),0);const n=cy(2.7,1.1,NI,{seg:28});n.rotation.y=Math.PI/2;const t=G();t.add(n);put(g,t,q>0?x+24:x-25.1,Y(y),0);put(g,P.text('AA  1.5 V',{h:3,color:'#d8dbdc',w:600}),x-q*6,Y(y),7.16);spr(q>0?-26.6:26.9,Y(y),q)}part('batt',put(F,g,0,0,-.6),{zoom:5})}
 // door, open. Origin at the hinge; y goes up when closed
 {const g=G(),t=G(),hy=-53.4;const d=G(),fr=[];put(t,P.holed(out(32,-1.3,53.2-.5,.6,15),[out(29.6,1.1,50.4,.4,12.6)],4.4,blk,.12),0,0,0);
  {const R=PR.slice(1).map(([z,a,b])=>ring(out(32-a,-1.3+b,52.7,.05,15),z-Z0));d.add(SHLoft(k,R,blk));const [z,a,b]=PR[PR.length-1];put(d,pl(out(32-a,-1.3+b,52.7,.05,15),.05,blk),0,0,z-Z0-.05);t.add(d)}
  put(t,pl(out(31,-.6,52.2,.4,14),.3,in_),0,0,3);put(t,rb(36,24,1.1,1.6,P.dk('#1e2022',.6),.3),0,25,1.9);
  for(const q of [-1,1]){const h=G();h.add(rb(3.6,7,1.5,.4,blk,.3));put(h,rb(3.6,1.6,3,.4,blk,.3),0,3.2,-1.6);put(t,h,q*27,50.4,-2.6);put(t,rb(5.4,5,3.6,.5,blk,.3),q*18.3,1.2,-1.2)}
  // the pad and floor face the bodypack, so mirror them to the inside
  part('door',t,{zoom:8.5});t.rotation.x=1.95;put(g,t,0,hy,Z0+.6);root.add(g)}
 // top: knob, antenna, lights, earphone socket
 const U=k.face(root,'top',0,u(55.3),0),at=(id,g,x,z,q)=>part(id,put(U,g,x,-z,-.1),{zoom:3.6,...q});
 {const g=G(),M=P.dk('#17181a',.5);put(g,cy(6.7,12.2,M,{top:5.2,seg:64}),0,0,0);put(g,cy(4.4,.15,P.dk('#0e0f10',.6),{seg:48}),0,0,12.15);const d=G(),W=P.ink('#d3d7d8'),l=bx(.8,.1,11,W);l.rotation.x=-.123;put(d,l,0,-5.98,6.2);put(d,bx(.8,1.6,.1,W),0,-4.6,12.25);d.rotation.z=.75;g.add(d);at('vol',g,.5,1.2,{turn:1,zoom:4})}
 {const g=G(),B=P.dk('#131416',.55);put(g,cy(3.5,11.6,B,{top:1.8,seg:32}),0,0,0);put(g,cy(1.15,92,B,{seg:16}),0,0,11);put(g,cy(1.75,10.7,B,{seg:20}),0,0,92.3);put(g,k.mesh(new T.SphereGeometry(u(1.75),18,12),B),0,0,103);at('ant',g,-14.7,.4,{zoom:9})}
 {const lamp=(id,x,f)=>{const g=G(),M=P.ink('#3a3d40').clone(),a=P.flat(bx(2,2.9,1.4,M)),b=P.flat(bx(2,7,1.6,M));put(g,a,0,-9.75,-1.35);put(g,b,0,-6.8,-.55);P.lit.push(L=>a.material.color.copy(b.material.color.copy(P.C({b:'#3aa0ff',g:'#a4dc2a',a:'#ffae22',r:'#ff3a30'}[L.led?.[f]]||(f=='rf'?'#1d2d3d':'#2c351a')))));part(id,put(U,g,x,0,0),{zoom:3})};lamp('blt',-8,'bat');lamp('rf',9.4,'rf')}
 {const g=G();g.add(rg(4.1,2.9,.5,P.dk('#0e0f10',.5)));put(g,rg(2.9,1.8,.4,NI),0,0,0);put(g,cy(1.85,.1,HOLE),0,0,.15);at('hp',g,18.6,.4,{zoom:3})}
 // MixMode knob on the right side, with the cone that runs into the front
 {const q=k.face(root,'rear',0,0,0),y=26.2,z=3.8,c=cy(.2,16,blk,{top:6.6,seg:56});c.rotation.y=Math.PI/2;put(F,(()=>{const w=G();w.add(c);return w})(),16.4,y,z);const g=G(),M=P.dk('#1b1c1e',.55);g.add(cy(6.2,.4,HOLE,{seg:48}));put(g,cy(5.7,1.8,M,{top:5.5,seg:56}),0,0,.3);const d=G();put(d,bx(5.6,1.5,.12,HOLE),-2.9,0,2.06);for(const a of [2.6,3.68])put(d,bx(.5,2.6,.5,M),Math.cos(a)*4.9,Math.sin(a)*4.9,2);g.add(d);part('mix',put(q,g,-z,y,u(32.2)/u(1)),{turn:1,zoom:3.6})}
 // wire belt clip
 {const w=[[31,2.6,-7.4],[32.7,2.4,-6.4],[33,4.6,-5.7],[33,16,-5.6],[33,28,-5.7],[32.9,30,-7],[32.6,29.9,-11.6],[32.2,28.6,-13.8],[31,14,-13.4],[29.6,-4,-12.6],[28.6,-13,-12.5],[27,-21,-14.4],[24.6,-25,-15.4],[20,-26.2,-15.6]].map(p=>new T.Vector3(...p.map(u))),c=new T.CatmullRomCurve3([...w,...w.slice().reverse().map(v=>new T.Vector3(-v.x,v.y,v.z))],false,'catmullrom',.3),g=G();g.add(k.mesh(new T.TubeGeometry(c,240,u(.75),10),P.dk('#101112',.3)));part('clip',put(F,g,0,0,0),{zoom:7})}
 P.backlight(root);P.setLights(new R3Sim().lights())};
function P3R_GUIDE(){
const controls=[
{id:'vol',n:'Volume knob and power switch',g:'top',what:'Turn it to switch the bodypack on or off and to change the volume.',warn:'Start softly. Loud sound can damage your ears for good.',p:[3,11],try:[['Switch','power']],k:'aan uit on off'},
{id:'hp',n:'Earphone socket',g:'top',what:'Connect your earphones here.',use:'Without earphones the bodypack goes to power-save mode.',spec:[['Connector','3.5 mm jack, stereo'],['Power','40 mW + 40 mW'],['Lowest impedance','4 Ω']],p:[11,12,26],try:[['Plug in or out','ear']],k:'headphone oortjes'},
{id:'blt',n:'Battery light',g:'top',what:'Shows how full the batteries are.',pos:[['Green','5 to 7 hours left'],['Amber','1 to 3 hours left'],['Red','30 minutes to 1 hour left'],['Red, flashing','Empty'],['Slowly fading','Power-save mode']],p:[11,12],try:[['Next color','batt']],go:'batt',k:'power LED accu'},
{id:'rf',n:'Signal light',g:'top',what:'Blue when the bodypack gets a transmitter on the same group and channel.',use:'It flashes after a scan. Then sync sends the frequency to the transmitter.',p:[11,17],try:[['Signal on or off','tx']],k:'RF LED'},
{id:'ant',n:'Antenna',g:'top',what:'Receives the signal of the P3T transmitter.',spec:[['Reach','90 m']],p:[11,24]},
{id:'mix',n:'MixMode knob',g:'side',what:'Mixes channel 1 and channel 2, or sets the left and right balance.',pos:[['In MixMode, left','More of channel 1'],['In MixMode, right','More of channel 2'],['In stereo','Left and right balance']],use:'In MixMode it does nothing while the transmitter is set to mono.',p:[11,21,22],try:[['Left','mx:-1'],['Right','mx:1']],go:'mode',k:'balance balans own voice'},
{id:'lcd',n:'Display',label:'MixMode',g:'door',what:'Shows the group or the channel. The dot lights up in MixMode.',p:[10,21],k:'screen digit'},
{id:'group',n:'Group button',label:'group',g:'door',what:'Press to see the group. Hold to change it, then press to go to the next one.',use:'Hold it while you switch on to start in MixMode.',p:[10,21],try:[['Press','group'],['Hold','grouph']],go:'gc',k:'frequency'},
{id:'channel',n:'Channel button',label:'channel',g:'door',what:'Press to see the channel. Hold to change it, then press to go to the next one.',p:11,try:[['Press','channel'],['Hold','channelh']],go:'gc',k:'frequency'},
{id:'ir',n:'Infrared window',label:'sync',g:'door',what:'Copies the group and channel between the bodypack and the transmitter.',use:'Hold it 6 to 11 cm in front of the window of the transmitter.',p:[11,17,23],try:[['Press scan','scan'],['Press sync on the transmitter','sync']],go:'sync',k:'IR koppelen'},
{id:'scan',n:'Scan button',label:'scan',g:'door',what:'Looks for a free frequency.',pos:[['Press','Best channel in this group'],['Hold','Group with the most free channels']],p:[11,16],try:[['Press','scan'],['Hold','scanh']],go:'scan',k:'search frequency'},
{id:'batt',n:'Battery compartment',g:'door',what:'Holds two AA batteries. Put them in opposite ways round.',spec:[['Bodypack','110 x 64 x 21 mm, 98 g without batteries']],p:[10,11,15,26],go:'batt',k:'accu'},
{id:'door',n:'Battery door',g:'door',what:'Covers the batteries, the display and the buttons.',p:10},
{id:'clip',n:'Belt clip',g:'back',what:'Hooks the bodypack on a belt or a guitar strap.',p:5,k:'riem'}];
const it=(go,what,opts)=>({n:R3_SET[go].n,p:R3_SET[go].p,go,what,opts}),op='Open the door.';
Guide({title:'PSM300 P3R',maker:'Shure',intro:'Light bodypack receiver for in-ear monitors, from Shure’s PSM300 range. It works with the P3T transmitter. Turn the model, tap a control and try it out.',example:'MixMode, sync, battery',
 manual:{name:'PSM300 guide (PDF)',url:'https://pubs.shure.com/view/guide/PSM300/en-US.pdf'},
 sources:[{n:'Shure product page of the P3R: photos of the front, open and closed, and of the side, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/in-ear-monitoring/psm300/p3r'}],
 dist:20,center:[0,.6,0],floor:-4.9,
 views:{front:{n:'Front',az:24,el:12,d:20,t:[0,1.2,0]},face:{n:'Straight on',az:0,el:0,d:14,t:[0,-.2,.5]},keys:{n:'Buttons behind the door',az:0,el:8,d:4.6,t:[0,-.7,.4]},bay:{n:'Batteries',az:12,el:20,d:7.5,t:[0,-1.8,.3]},top:{n:'Top',az:18,el:52,d:6.4,t:[0,3,0]},side:{n:'MixMode knob',az:62,el:8,d:8,t:[1,1.2,0]},back:{n:'Back',az:200,el:8,d:14,t:[0,.4,0]}},
 groups:[{id:'top',n:'Top'},{id:'side',n:'Side'},{id:'door',n:'Behind the battery door'},{id:'back',n:'Back'}],
 start:{n:'Tap any control',what:'Drag to turn the bodypack. Tap a button or connector to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Find a free frequency and sync',say:'scan, pair, koppelen, vrije frequentie, storing, interference, first setup',steps:['Switch the transmitter off.','Press scan. In a busy place, hold it for a group scan first.','Switch the transmitter on and hold the windows 6 to 11 cm apart.','Press sync on the transmitter while the blue light flashes.'],c:['scan','ir','rf'],go:'scan',p:[16,17]},
 {n:'Hear more of yourself (MixMode)',say:'more me, balance, own voice, eigen stem, balans, hold group',steps:['Set the transmitter to STEREO-MX.','Switch the bodypack off. Hold group and switch it on.','The dot lights up. Turn the MixMode knob.'],c:['vol','group','mix','lcd'],go:'mode',p:[21,22]},
 {n:'Go back to stereo',say:'MixMode off, stereo aan, MixMode uit',steps:['Switch the bodypack off and on again.'],c:['vol','lcd'],go:'mode',p:21},
 {n:'Set the group and channel by hand',say:'frequency, frequentie instellen, tune, manual',steps:[op,'Hold group until the digit flashes. Press until you see the right one.','Do the same with channel.'],c:['group','channel','lcd'],go:'gc',p:[10,11,18]},
 {n:'Join a transmitter that is already in use',say:'extra receiver, second musician, tweede ontvanger, meerdere',steps:['Do not scan.','Hold the windows together and press sync on the transmitter.'],c:['ir','rf'],go:'sync',p:18},
 {n:'Change the batteries',say:'batterij, accu, AA, vervangen, replace',steps:[op,'Put in two new AA batteries, in opposite ways.','Close the door.'],c:['door','batt'],go:'batt',p:[10,15]},
 {n:'See how long the batteries last',say:'battery status, hours left, hoe lang nog, accu',steps:['Look at the battery light: green, amber or red.'],c:['blt'],go:'batt',p:[11,12]},
 {n:'Fix no sound or very soft sound',say:'geen geluid, silent, te zacht, low output, hoor niets',steps:['Check that the bodypack is on, the volume is up and the earphones are plugged in.','Is the blue light on? If not, sync again.','One input in use? Set the transmitter to MONO.'],c:['vol','hp','rf','mix'],p:23},
 {n:'Fix sound that drops out',say:'hapert, uitval, dropouts, bereik, range',steps:['Keep the transmitter antenna in sight.','Scan for a free channel and sync again.'],c:['scan','ant'],go:'scan',p:23}],
 menus:{title:'Working display',intro:'A copy of the display and buttons you can operate. This bodypack has no menus. The display and lights on the 3D model follow along.',frame:'menu.html',tabs:[{n:'Settings',p:10,items:[it('gc','Together they set the frequency. The transmitter must have the same ones.','Group 1 to 9, channel 1 to F'),it('scan','Press for a channel scan, hold for a group scan.'),it('sync','Copies the group and channel by infrared.'),it('mode','Hold group while you switch on for MixMode. Off and on again brings back stereo.','Stereo, MixMode'),it('batt','Green, amber, red, or flashing red.')]}]},
 modelNote:'The 3D model follows the size and drawing in the guide, and Shure’s product photos. The battery door is open, so you can see all buttons.',
 unsure:['The photos do not show the back. The belt clip follows the photo of the side, and its shape across the back is our reading.','Shure’s photos do not show the earphone socket. Its place comes from the drawing on p. 10.','The inside of the door follows that same drawing.'],
 gaps:['The guide does not say if the display shows the group or the channel after you switch on. The panel starts with the group.','The guide does not say how you leave the changing of a group or channel. In the panel, press another button.','The groups and channels that a scan or sync finds here are examples.','Shure’s logo is left off on purpose.']})}
