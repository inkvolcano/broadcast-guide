// Shure P9T (PSM 900) half-rack transmitter: menus, practice panel, 3D model and guide. The home screen is copied from Shure's product photo; the guide gives the menus as text.
const KEEP={v:'KEEP',t:1};
const T9_SET={
 root:{n:'Menu',p:[8,9],what:'The menus of the transmitter.',it:['radio','audio','util']},
 radio:{n:'RADIO',p:[9,10],what:'Frequency and power.',f:[{l:'G',v:'01',t:1},{l:'CH',v:'01',t:1},{l:'MHz, steps of 1 MHz',v:470,min:470,max:505,step:1,big:1},{l:'MHz, steps of 25 kHz',v:150,min:0,max:975,step:25,pad:3},{l:'RF POWER',o:['10mW','50mW','100mW'],v:'50mW'}]},
 audio:{n:'AUDIO',p:10,what:'Mono or stereo, and the input.',f:[{l:'MODE',o:['STEREO/MX','MONO'],d:['Sends both channels. Use this for stereo and for MixMode.','Sends one mono signal to the bodypack.']},{l:'INPUT',o:['LINE +4 dBu','AUX -10 dBV'],d:['For line level.','For aux level.']}]},
 util:{n:'UTILITIES',p:[10,11],what:'Name, display, lock and reset.',it:['name','disp','con','cust','lock','rx','reset']},
 name:{n:'EDIT NAME',p:10,what:'Changes the name on the display. A sync copies it to the bodypack.',f:[{l:'EDIT NAME',v:'LEAD VOX',t:1}]},
 disp:{n:'DISPLAY',p:10,what:'Changes what the display shows.'},
 con:{n:'CONTRAST',p:10,what:'Changes the contrast of the display.'},
 cust:{n:'CUSTOM GROUP',p:10,what:'Makes your own groups of frequencies.'},
 lock:{n:'LOCK PANEL',p:[10,11],what:'Locks the front panel.',use:'To unlock, press exit, choose OFF and press enter.',f:[{l:'LOCK PANEL',o:['OFF','MENU+LEVEL','MENU ONLY','MENU+SWITCH','ALL'],d:['Everything works.','Locks the menu and the level buttons.','Locks only the menu.','Locks everything except the level buttons, also RF and power.','Locks everything, also RF and power.']}]},
 rx:{n:'RX SETUP',p:11,what:'Settings that a sync also changes on the bodypack.',use:'KEEP leaves a setting as it is.',f:['LOCK','V LIMIT','LIM VAL','MODE','BAL MX','BAL ST','HIBOOST'].map((l,i)=>i==3?{l,o:['KEEP','ST','MX'],d:['Not changed.','Stereo.','MixMode.']}:{l,...KEEP})},
 reset:{n:'RESET SYSTEM',p:11,what:'Puts all settings back to the factory settings.',f:[{l:'RESET SYSTEM',o:['NO','YES'],d:['Leaves everything as it is.','Resets the settings.']}]}
};
class T9Sim extends MenuSim{
 constructor(){super({n:1,multi:0,SET:T9_SET,hello:'The home screen. Press enter for the menus.'});Object.assign(this,{lv:5,rf:1,syn:0,lkp:0})}
 rows(){const s=this.S;return[...(s.f||[]).map((f,i)=>({f,i})),...(s.it||[]).map(id=>({id}))]}
 enter(id){this.path.push(id);this.cur=0;this.ed=0;const s=this.S;this.ev['at:'+id]=1;this.say=`${s.n}: ${s.what}${s.use?' '+s.use:''} (p. ${[].concat(s.p)[0]})`}
 open(go){this.on=1;this.path=[];this.syn=0;this.lkp=0;if(this.old){this.vals=this.old;this.old=null}if(go=='home'){this.say=this.c.hello;return}if(go=='sync')return this.press('sync');if(!T9_SET[go])return;const p=this.chain(go);this.path=p.slice(0,-1);this.enter(go)}
 desc(){const r=this.rows()[this.cur];if(r)this.say=r.id?`${T9_SET[r.id].n}: ${T9_SET[r.id].what} Press enter to open it.`:r.f.t?`${r.f.l}. The practice panel does not change this value.`:`${r.f.l}. Turn the menu wheel to change it.`}
 press(a){const L=this.vals.lock0;
  if(a=='power'||a=='rf'){if(this.on&&(L=='ALL'||L=='MENU+SWITCH')){this.say='The switches are locked. Press exit to unlock the panel.';return}
   if(a=='power'){this.on=this.on?0:1;this.path=[];this.syn=0;if(this.old){this.vals=this.old;this.old=null}this.say=this.on?this.c.hello:'The transmitter is off.';return}if(this.on){this.rf=this.rf?0:1;this.ev.rf=this.rf;this.say=this.rf?'The radio signal is on. The sign above the switch is blue.':'The radio signal is off. The transmitter sends nothing.';return}}
  if(!this.on){this.say='The transmitter is off. Use the power switch.';return}
  if(a=='up'||a=='down'){if(L=='ALL'||L=='MENU+LEVEL'){this.say='The level buttons are locked.';return}this.lv=Math.max(0,Math.min(8,this.lv+(a=='up'?1:-1)));this.ev.lv=this.lv;this.say=this.lv==8?'The red CLIP lights are on: too loud. Turn it down.':this.lv>5?'At the average level the top two yellow lights should flicker. This is right.':'The level is a bit low. The green lights should stay on and the top yellow ones flicker.';return}
  if(a=='sync'){this.path=[];if(this.old){this.vals=this.old;this.old=null}this.syn=1;this.say='Hold the infrared window of the bodypack in front of the dark red window.';return}
  if(a=='hold'){if(this.syn!=1){this.say='Press sync first.';return}this.syn=2;this.ev.sync=1;this.say='SYNC SUCCESS. The level lights flash.';return}
  if(this.syn){if(a=='exit'||a=='enter'){this.syn=0;this.say=this.c.hello}return}
  if(L!='OFF'&&!this.lkp&&!this.path.length){if(a=='exit'){this.path=['root','util','lock'];this.cur=0;this.lkp=1;this.say='Choose OFF with the menu wheel and press enter.'}else this.say='The menu is locked. Press exit to unlock the panel.';return}
  if(!this.path.length){if(a=='enter')this.enter('root');return}
  const R=this.rows(),r=R[this.cur];
  if(a=='exit'){if(this.old){this.vals=this.old;this.old=null;this.say='Cancelled. The old value is back.';return}if(this.lkp){this.lkp=0;this.path=[];this.say='Still locked.';return}const was=this.path.pop();this.cur=Math.max(0,this.S?this.rows().findIndex(x=>x.id==was):0);this.say=this.S?this.S.n+'.':this.c.hello;return}
  if(!r)return;
  if(a=='push'){this.cur=(this.cur+1)%R.length;return this.desc()}
  if(a=='enter'){if(this.old){const w=this.old,id=this.id;this.old=null;if(id=='radio'&&(w.radio2!=this.vals.radio2||w.radio3!=this.vals.radio3))this.vals.radio0=this.vals.radio1='--';this.ev['save:'+id]=1;this.say='Saved.';if(id=='lock'){this.path=[];if(this.vals.lock0=='OFF'){if(this.lkp)this.ev.unlock=1;this.say='Unlocked.'}else this.say='Locked. To unlock, press exit.';this.lkp=0}if(id=='reset'&&this.vals.reset0=='YES'){const k=new T9Sim;this.vals=k.vals;this.path=[];this.say='All settings are back to the start.'}return}if(r.id)return this.enter(r.id);return this.desc()}
  if(a.startsWith('wheel:')){const d=+a.slice(6);if(r.id){this.cur=Math.max(0,Math.min(R.length-1,this.cur+d));return this.desc()}const f=r.f,k=this.id+r.i;if(f.t)return this.desc();this.old??={...this.vals};const v=this.vals[k];this.vals[k]=f.o?f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(v)+d))]:Math.max(f.min,Math.min(f.max,v+d*f.step));this.say=(f.d?.[f.o.indexOf(this.vals[k])]||f.l+'.')+' Press enter to save or exit to cancel.'}}
 // the glass in the photo: 850 x 370
 draw(g,W,H){const bg=this.on?'#8fae38':'#3f4a26',fg='#1d230f',v=this.vals;g.fillStyle=bg;g.fillRect(0,0,W,H);if(!this.on)return;const q={bg,fg};
  if(this.syn)return this.card(g,W,H,{...q,t:'Sync',p:7,lines:this.syn==2?['SYNC SUCCESS']:['Hold the bodypack in front of the','infrared window']});
  if(this.path.length){const s=this.S,p=[].concat(s.p)[0],R=this.rows();return this.card(g,W,H,{...q,t:s.n,p,foot:`Words from the guide, p. ${p}. No picture.`,sel:R.length>0,cur:this.cur,ed:!!this.old,lines:R.length?R.map(({f,i,id})=>id?T9_SET[id].n+'  ▸':[f.l,f.pad?String(v[this.id+i]).padStart(f.pad,'0'):v[this.id+i]]):[s.what.split('. ')[0].replace(/\.$/,'')]})}
  g.save();g.scale(W/850,H/370);g.fillStyle=fg;const w=9.2,h=7.8,T=(t,x,y)=>PIX(g,t,x,y,w,{w,h}),R=(t,y)=>T(t,832-PIX.w(t,w),y);
  PIX(g,'LEAD VOX',18,34,w,{w,h,sp:3.2});PIX(g,'LEAD VOX',18+w,34,w,{w,h,sp:3.2});T(v.radio2+'.'+String(v.radio3).padStart(3,'0')+'MHz',20,124);R('TV'+(21+Math.floor((v.radio2-470)/8)),124);T('G'+v.radio0+' CH'+v.radio1,20,204);R(v.radio4,204);T('16dB '+(v.audio1[0]=='L'?'LINE':'AUX'),82,284);R(v.audio0=='MONO'?'MONO':'ST',284);g.restore()}
 lights(){const on=this.on;return{on,rf:on&&this.rf,lv:on?this.syn==2?8:this.lv:0,ent:on?1:0,btn:{enter:on&&!!this.old},led:on?{rf:this.rf?'b':'',clip:this.lv==8?'r':''}:{}}}
}
const T9_PANEL=bt=>`<div class="r"><div class="g"><b>level</b><div class="r">${bt('down','▼','Level down')+bt('up','▲','Level up')}</div></div><div class="g"><b>menu</b><div class="r">${bt('wheel:-1','◀','Turn the menu wheel left')+bt('push','push')+bt('wheel:1','▶','Turn the menu wheel right')}</div></div></div><div class="r">${bt('enter','enter')+bt('exit','exit')+bt('sync','sync')+bt('rf','RF')+bt('power','power')}</div><div class="leds"><span><i data-l="rf"></i>RF</span><span><i data-l="clip"></i>Clip</span></div>`;
const T9_EXTRA=S=>[['hold','Hold a bodypack in front of the infrared window']];
const T9_TASKS=[
 {n:'Sync a bodypack',p:'7',s:[['Press sync.',S=>S.syn==1],['Hold the bodypack in front of the window (button below the display).',S=>!!S.ev.sync]]},
 {n:'Set the input to aux level',p:10,s:[['Press enter and choose AUDIO.',S=>S.id=='audio'],['Push the wheel to go to INPUT, turn it to AUX and press enter.',S=>S.vals.audio1[0]=='A'&&!S.old&&!!S.ev['save:audio']]]},
 {n:'Set the power to 10 mW',p:10,s:[['Press enter and choose RADIO.',S=>S.id=='radio'],['Push the wheel to go to RF POWER, turn it to 10mW and press enter.',S=>S.vals.radio4=='10mW'&&!S.old&&!!S.ev['save:radio']]]},
 {n:'Lock everything and unlock it again',p:'10, 11',s:[['Choose UTILITIES, then LOCK PANEL.',S=>S.id=='lock'],['Choose ALL and press enter.',S=>S.vals.lock0=='ALL'&&!S.old],['Press exit, choose OFF and press enter.',S=>!!S.ev.unlock]]}];
const build=k=>{
 const s=.05,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,rr=P.rr,INK='#e9ecec',G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.2,...q});
 const W=197,H=42,D=177,blk=P.paint('#1d1e1f',.85),frm=P.paint('#242526',.6),bay=P.dk('#323436',.6),blu=P.paint('#47545c',.55),chr=k.mat('#8b8c8d',{metalness:.95,roughness:.3}),root=k.group(null,0,0,0),m=.05173,X=x=>(x-1904)*m,X2=x=>x*m,Y=y=>(405-y)*m;
 put(root,rb(W-3,H-1.6,D-12,.8,blk,.3),0,-.2,-(D-12)/2);
 {const t=k.face(root,'top',0,u(H/2-1),0);put(t,rb(W-22,D-14,1.4,.8,blk,.4),0,0,-.4);for(const x of [-1,1])for(const y of [-1,1])put(t,cy(1.6,.1,HOLE),x*(W/2-6),y*(D/2-13),.05)}
 for(const q of [1,-1]){const e=k.face(root,q>0?'rear':'front',u(q*(W/2-1.5)),0,0);put(e,rb(D-10,H-1,1.5,.8,blk,.4),0,0,0);const c=G();c.add(cy(5,.1,HOLE));put(c,rg(5,3.6,.9,P.dk('#2a2b2c',.6)),0,0,0);put(e,c,q*(D/2-24),0,1.5)}
 const F=k.face(root,'left',0,0,u(D/2-8)),Z=8,at=(id,g,x,y,z=Z,q)=>part(id,put(F,g,x,y,z),q),lab=(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:600,...c}),x,y,Z+.45);
 put(F,rb(W,H,8,1.2,frm,.5),0,0,-.2);
 {const w=(3766-42)*m,h=604*m,x=(X(42)+X2(1862))/2,y=Y(430);put(F,rb(w+.8,h+.8,.1,1.6,HOLE),x,y,Z-.15);put(F,rb(w,h,.25,1.4,blu,.08),x,y,Z)}
 const cell=(a,b,mt=bay)=>put(F,rb(b-a,498*m,.12,.5,mt,.05),(a+b)/2,Y(468),Z+.24);cell(X(51),X2(495));cell(X2(890),X2(1198));cell(X2(1212),X2(1520));cell(X2(1535),X2(1843));
 {const w=new T.MeshPhysicalMaterial({color:'#1d0507',roughness:.18,metalness:0,envMapIntensity:.6});w.color.convertSRGBToLinear();at('irwin',rb(363*m,498*m,.14,.5,w,.05),X2(691.5),Y(468),Z+.24,{zoom:3.4})}
 put(F,P.text('SHURE',{h:3.7,color:INK,w:700,align:'left'}),X(65),Y(76),Z-.1);put(F,P.text('PSM900 Transmitter P9T',{h:2.7,color:INK,w:400,align:'left'}),X(635),Y(80),Z-.1);
 {const o=P.outline(430*m,65*m,.7,0,0,.14);o.material=P.ink('#121313');put(F,o,X2(1620),Y(70),Z-.17)}
 for(const [t,x] of [['level',X(205)],['L',X(410)],['R',X(547)],['menu',X2(212)],['sync',X2(695)],['volume',X2(1051)],['power',X2(1686)]])lab(t,x,Y(181),2.3);
 // lit keys with a black window
 const cap=(id,x,y,c,off,inner)=>{const g=G(),M=P.dk(c,.35),w=214*m,h=144*m;g.add(rb(w+.6,h+.6,.2,.6,HOLE));g.add(P.flat(rb(w,h,1.5,.5,M,.35)));put(g,rb(w*.76,h*.66,.2,.3,P.dk('#070808',.35)),0,0,1.45);put(g,inner,0,0,1.72);P.lit.push(L=>{M.color.copy(P.C(L.ent?c:off));inner.traverse(o=>o.material&&o.material.color.copy(P.C(L.ent?inner.userData.c:'#4b5350')))});at(id,g,x,y,Z+.3,{press:.03,zoom:3.4})};
 const tri=d=>{const g=G();g.userData.c='#a6e8b4';g.add(P.flat(pl(d>0?[[-2.3,-1.3],[2.3,-1.3],[.6,1.3],[-.6,1.3]]:[[-2.3,1.3],[-.6,-1.3],[.6,-1.3],[2.3,1.3]],.04,P.ink('#fff'))));return g},wd=(t,c)=>{const g=G();g.userData.c=c;g.add(P.text(t,{h:2.3,color:'#fff',w:500}));return g};
 cap('up',X(210),Y(340),'#087a33','#0c2b18',tri(1));cap('down',X(210),Y(537),'#087a33','#0c2b18',tri(-1));cap('enter',X(1762),Y(338),'#087a33','#0c2b18',wd('enter','#58d67c'));cap('exit',X(1762),Y(535),'#a30f27','#320c12',wd('exit','#ff7d86'));
 {const g=G(),cy0=Y(465);for(const x of [X(412),X(551)])[259,319,377,435,494,553,612,671].forEach((y,i)=>put(g,P.lamp(.95,L=>L.lv>=8-i?(i==0?'r':i<4?'y':'g'):'','#4a4e50'),x-X(481),Y(y)-cy0,0));put(g,P.text('CLIP',{h:1.9,color:INK,w:600}),0,Y(259)-cy0,.12);at('lvl',g,X(481),cy0,Z+.36,{zoom:3.4})}
 {const g=G();g.add(rb(882*m,395*m,.5,1.2,P.dk('#0a0b0a',.3),.15));const S0=new T9Sim,d=k.screen(u(846*m),u(368*m),1020,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;Object.assign(S0,r)}S0.draw(c,CW,CH);P.setLights(S0.lights())});put(g,d,0,0,.55);at('lcd',g,X(1129),Y(438),Z+.3,{zoom:3.8})}
 const knob=(r,h,mark)=>{const g=G(),M=P.dk('#1c1d1e',.6);g.add(cy(r+.6,.25,HOLE));put(g,cy(r,h,M,{top:r*.94,seg:64}),0,0,.2);put(g,cy(r*.82,.2,P.dk('#242526',.6),{seg:56}),0,0,h+.2);if(mark){const b=bx(.7,r*.62,.12,P.ink('#eef0f0'));b.rotation.z=.95;put(g,b,-Math.sin(.95)*r*.6,Math.cos(.95)*r*.6,h+.42)}return g};
 at('wheel',knob(183*m,12.5),X2(222),Y(436),Z+.3,{turn:1,press:1,zoom:4});at('vol',knob(133*m,10,1),X2(1045),Y(363),Z+.3,{turn:1,zoom:3.6});
 at('sync',(()=>{const g=P.button(256*m,176*m,'sync',{h:3,r:.7,off:'#f0f2f2',w:600});return g})(),X2(695),Y(563),Z+.4,{press:.03,zoom:3.4});
 {const g=G();g.add(rg(78*m,38*m,1.2,P.dk('#161718',.45)));g.add(cy(39*m,.1,HOLE));at('phones',g,X2(1045),Y(600),Z+.3,{zoom:3.4});put(F,P.phones(INK,.72),X2(1161),Y(613),Z+.45)}
 const rock=(id,x,mk,on)=>{const g=G();g.add(rb(202*m,420*m,.6,.6,P.dk('#111213',.6),.1));const r=G();r.add(rb(94*m,300*m,3.2,.8,P.dk('#1a1b1c',.45),.5));const i=P.ink('#f0f2f2');if(mk)put(r,P.flat(cy(.95,.04,i)),0,5,3.22);else{put(r,P.flat(bx(.42,3.4,.03,i)),0,5,3.22);put(r,P.flat(k.mesh(new T.RingGeometry(u(.95),u(1.3),30),i)),0,-2.6,3.22)}g.add(r);P.lit.push(L=>r.rotation.x=on(L)?-.12:.12);at(id,g,X2(x),Y(461),Z+.3,{press:.02,zoom:3.8})};
 rock('rf',1367,1,L=>L.rf);rock('power',1690,0,L=>L.on);
 {const g=G(),i=P.ink(INK),b=P.ink('#5d6a72');put(g,P.flat(pl([[-.5,-1.7],[.5,-1.7],[.22,.6],[-.22,.6]],.03,i)),0,0,0);put(g,P.flat(cy(.45,.03,i)),0,.7,0);for(const r of [1.2,2.1,3])for(const q of [0,Math.PI])g.add(P.flat(k.mesh(new T.RingGeometry(u(r-.17),u(r+.17),24,1,q-.6,1.2),b)));P.lit.push(L=>b.color.copy(P.C(L.rf?'#3a9cf0':'#5d6a72')));put(F,g,X2(1367),Y(176),Z+.42)}
 // back
 const R=k.face(root,'right',0,0,u(-D/2+5)),n=.1088,BX=x=>(x-905)*n,BY=y=>(1366-y)*n,z=2.5,bt=(id,g,x,y,q)=>part(id,put(R,g,BX(x),BY(y),z),{zoom:3.6,...q}),tx=(t,x,y,h,c={})=>put(R,P.text(t,{h,color:'#c9cdce',w:400,...c}),BX(x),BY(y),z+.09);
 put(R,rb(W-12,H-3,2.5,.4,P.paint('#1c1d1e',.9),.1),0,-.6,0);put(R,rb(W-21,5,5,.8,blk,.4),0,H/2-2.5,-.2);for(const q of [-1,1]){put(R,rb(6.6,H-3,5,.8,blk,.4),q*(W/2-3.3),-1.3,-.2);put(R,rb(14,5,5,.8,blk,.4),q*(W/2-11.5),H/2-5.4,-.2)}
 tx('PSM900 Transmitter P9T',380,1264,2.6);tx('15V 550 mA',244,1346,1.7);tx('−  ⊙  +',244,1323,2.2);tx('DC INPUT',245,1507,2.6);tx('L-LOOP OUT-R',752,1507,2.6);tx('LEFT/CH.1 IN',1056,1507,2.6);tx('RIGHT/CH.2 IN',1346,1507,2.6);tx('SHURE',1511,1263,3,{w:700});tx('www.shure.com',1525,1295,1.8);
 put(R,rb(226*n,110*n,.1,1,P.paint('#c9cccc',.9)),BX(460),BY(1387),z);
 {const g=G(),h=cy(5.6,2.6,chr,{seg:6});g.add(h);put(g,rg(4.7,3,3.2,chr),0,0,2.4);put(g,cy(3.05,.1,HOLE),0,0,3);put(g,cy(.8,2.2,NI),0,0,3);bt('dcin',g,245,1413)}
 for(const x of [675,846]){const g=G(),h=cy(7.7,1.8,P.dk('#141516',.45),{seg:6});h.rotation.z=.2;g.add(h);put(g,rg(5,3.3,1.6,chr),0,0,1.6);put(g,cy(3.35,.1,HOLE),0,0,2.2);bt('loop',g,x,1374)}
 for(const [x,sc] of [[1061,[[-10,10.1],[9.6,-9.6]]],[1339,[[-10,10.1],[9.6,-9.6]]]]){const g=P.xlrf(sc);put(g,cy(3.5,.08,HOLE),0,0,2.64);put(g,rb(9.6,5.8,.5,1.8,k.mat('#a9abac',{metalness:.75,roughness:.4}),.2),0,13.2,1.75);put(g,P.text('PUSH',{h:1.8,color:'#3c3f41',w:500}),0,12.7,2.32);bt('in',g,x,1375)}
 {const g=G();g.add(cy(7.6,1.6,chr,{seg:6}));put(g,P.bnc(15),0,0,1.2);bt('ant',g,1570,1433)}
 {const g=G(),i=P.ink('#c9cdce');put(g,P.flat(pl([[-.45,-1.5],[.45,-1.5],[.2,.5],[-.2,.5]],.03,i)),0,0,0);for(const r of [1.1,1.9,2.7])for(const q of [0,Math.PI])g.add(P.flat(k.mesh(new T.RingGeometry(u(r-.15),u(r+.15),24,1,q-.6,1.2),i)));put(R,g,BX(1678),BY(1497),z+.05)}
 P.backlight(root);P.setLights(new T9Sim().lights())};
function T9_GUIDE(){
const lv=[['Green','Should stay on'],['Top two yellow','Should flicker at the average level'],['Red, CLIP','Too loud']];
const controls=[
{id:'up',n:'Level up',label:'level',g:'lev',what:'Makes the sound louder.',p:8,try:[['Press','up']],k:'gain input'},
{id:'down',n:'Level down',label:'level',g:'lev',what:'Makes the sound softer.',p:8,try:[['Press','down']],k:'gain input'},
{id:'lvl',n:'Level lights',label:'L, R',g:'lev',what:'Show the sound level at the inputs.',pos:lv,use:'Still red? Turn the source down, or set the input to LINE in the AUDIO menu.',p:[7,8],try:[['Louder','up'],['Softer','down']],go:'audio',k:'meter clip'},
{id:'lcd',n:'Display',g:'menu',what:'Shows the name, frequency, TV channel, group and channel, power, level, input and mode.',pos:[['ST','Stereo or MixMode'],['TV','TV channel of this frequency']],p:8,k:'screen LCD'},
{id:'enter',n:'Enter button',label:'enter',g:'menu',what:'Opens the menus and saves a new value. It flashes when there is something to save.',p:8,try:[['Press','enter']]},
{id:'exit',n:'Exit button',label:'exit',g:'menu',what:'Cancels a change and goes back. When the panel is locked, press it to unlock.',p:[8,10],try:[['Press','exit']]},
{id:'wheel',n:'Menu wheel',label:'menu',g:'menu',what:'Push it to go to the next item. Turn it to change a value.',p:8,try:[['Turn left','wheel:-1'],['Push','push'],['Turn right','wheel:1']],k:'knob dial'},
{id:'sync',n:'Sync button',label:'sync',g:'sy',what:'Copies settings between the transmitter and a bodypack by infrared.',use:'Hold the windows of both together, then press sync.',p:[7,9,19],try:[['Press sync','sync'],['Hold the bodypack in front','hold']],go:'sync',k:'pair IR'},
{id:'irwin',n:'Infrared window',g:'sy',what:'The dark red window around the sync button. Hold the window of the bodypack in front of it.',p:[7,9],try:[['Press sync','sync'],['Hold the bodypack in front','hold']]},
{id:'vol',n:'Headphone volume',label:'volume',g:'m',what:'Sets the volume of the headphones. It does not change the outputs on the back.',p:9,k:'monitor'},
{id:'phones',n:'Headphone socket',g:'m',what:'Connect headphones here to listen along.',spec:[['Connector','3.5 mm jack']],p:9},
{id:'rf',n:'RF switch',g:'pow',what:'Switches the radio signal on or off. Set it to off while you change settings or set up several systems.',p:9,try:[['Switch','rf']],k:'mute antenna zender uit'},
{id:'power',n:'Power switch',label:'power',g:'pow',what:'Switches the transmitter on or off.',p:9,try:[['Switch','power']],go:'lock'},
{id:'dcin',n:'Power input',label:'DC INPUT',g:'back',what:'Connect the supplied power adapter here.',spec:[['Power','15 V DC, 415 mA typical'],['Size','42 x 197 x 177 mm'],['Weight','850 g']],p:[9,22]},
{id:'loop',n:'Loop outputs',label:'L-LOOP OUT-R',g:'back',what:'Send the sound of the inputs on to other gear, such as another transmitter, floor monitors or a recorder.',use:'The level and input settings do not change this sound.',spec:[['Connector','6.35 mm (1/4 inch) TRS, connected straight to the inputs']],p:[9,19,23]},
{id:'in',n:'Audio inputs',label:'LEFT/CH.1 IN, RIGHT/CH.2 IN',g:'back',what:'The sound for the transmitter. For mono, use one of the two.',use:'For MixMode, connect the performer’s own sound to CH.1 and the band to CH.2.',spec:[['Connector','XLR or 6.35 mm (1/4 inch) TRS, balanced'],['Pins','1 ground, 2 plus, 3 minus'],['Most it can take','+29.2 dBu on LINE, +12.2 dBu on AUX']],p:[9,19,22,23],go:'audio',k:'line in mix'},
{id:'ant',n:'Antenna output',g:'back',what:'Connect the supplied antenna here. In a rack, use a front or remote mounting kit.',spec:[['Connector','BNC, 50 Ω'],['Power','10, 50 or 100 mW, depends on the region']],p:[9,22],go:'radio'}];
const it=id=>{const q=T9_SET[id];return{n:q.n,p:q.p,go:id,what:q.what+(q.use?' '+q.use:''),opts:q.f?.filter(f=>f.o).map(f=>(q.f.length>1?f.l+': ':'')+f.o.join(', ')).join('. ')||undefined}};
const op='Press enter to open the menus.',A=['enter','wheel'];
Guide({title:'PSM 900 P9T',maker:'Shure',intro:'Half-rack transmitter for one stereo in-ear monitor mix, from Shure’s PSM 900 range. Turn the model, tap a control and try it out.',example:'sync, level, lock',
 manual:{name:'PSM 900 guide (PDF)',url:'https://pubs.shure.com/view/guide/PSM900/en-US.pdf',date:'version 10.6, 2026-L'},
 sources:[{n:'Shure product page of the P9T: photos, used for shape, colours, positions and the home screen',url:'https://www.shure.com/en-US/products/in-ear-monitoring/psm900/p9t'}],
 dist:20,center:[0,0,0],floor:-1.1,
 views:{front:{n:'Front',az:-24,el:20,d:16.5},face:{n:'Straight on',az:0,el:0,d:12.5,t:[0,0,4.4]},left:{n:'Level and display',az:0,el:4,d:7.4,t:[-2.3,0,4.4]},right:{n:'Wheel, sync, switches',az:0,el:4,d:7.4,t:[2.6,0,4.4]},back:{n:'Back',az:156,el:20,d:16.5},backf:{n:'Back, straight on',az:180,el:0,d:12.5,t:[0,0,-4.4]}},
 groups:[{id:'lev',n:'Level'},{id:'menu',n:'Display and menu'},{id:'sy',n:'Sync'},{id:'m',n:'Headphones'},{id:'pow',n:'Switches'},{id:'back',n:'Back'}],
 start:{n:'Tap any control',what:'Drag to turn the transmitter. Tap a button or connector to read what it does. The buttons also work: the display reacts.'},controls,build,
 tasks:[
 {n:'Match the input level',say:'too loud, clip, vervorming, distortion, line, aux, gain, te hard, te zacht',steps:['Change the level until the top two yellow lights flicker.','Red light on? Press the level down button.','Still wrong? Set INPUT in the AUDIO menu to LINE or AUX.'],c:['up','down','lvl'],go:'audio',p:[7,8,10]},
 {n:'Set up the system',say:'scan, sync, pair, koppelen, vrije frequentie, interference, storing',steps:['Set the RF switch to off and switch the unit on.','Press scan on the bodypack. It shows SYNC NOW.','Hold the windows together and press sync on the transmitter.','Set the RF switch to on.'],c:['rf','sync','irwin'],go:'sync',p:[6,7]},
 {n:'Set up several systems',say:'group scan, meerdere systemen, coordinate',steps:['Switch all units on, with RF off.','Hold scan on one bodypack for two seconds.','Sync it with the first transmitter.','Press scan again and sync the next one. Repeat for all.','Sync every performer’s bodypack with its own transmitter, without pressing scan.','Switch RF on.'],c:['rf','sync'],go:'sync',p:17},
 {n:'Set the frequency by hand',say:'MHz, frequentie instellen, group, channel, tune',steps:[op,'Choose RADIO.','Push the wheel to the group, channel or MHz and turn it.','Press enter, then sync the bodypack.'],c:A,go:'radio',p:[9,10]},
 {n:'Set the transmit power',say:'RF power, zendvermogen, range, bereik',steps:[op,'Choose RADIO, then RF POWER.','Choose 10, 50 or 100 mW and press enter.'],c:A,go:'radio',p:[10,22]},
 {n:'Send mono',say:'one input, mono source, enkel signaal',steps:[op,'Choose AUDIO, then MODE.','Choose MONO and press enter.'],c:[...A,'in'],go:'audio',p:[6,10]},
 {n:'Give the performer their own mix (MixMode)',say:'more me, own voice, eigen stem, balans',steps:['Connect the performer’s own sound to CH.1 and the band to CH.2.','Keep MODE on STEREO/MX.','Set the bodypack to MixMode.'],c:['in','enter'],go:'audio',p:19},
 {n:'Set up a bodypack through the sync',say:'RX SETUP, limiter, lock bodypack, ontvanger instellen',steps:[op,'Choose UTILITIES, then RX SETUP.','Change only what you need. KEEP leaves a setting as it is.','Sync the bodypack.'],c:[...A,'sync'],go:'rx',p:11},
 {n:'Lock the front panel',say:'vergrendelen, slot, unlock, ontgrendelen',steps:[op,'Choose UTILITIES, then LOCK PANEL.','Choose what to lock and press enter.','To unlock, press exit, choose OFF and press enter.'],c:[...A,'exit'],go:'lock',p:[10,11]},
 {n:'Name the transmitter',say:'label, naam geven, edit name',steps:[op,'Choose UTILITIES, then EDIT NAME.','A sync copies the name to the bodypack.'],c:A,go:'name',p:10},
 {n:'Go back to the factory settings',say:'reset, fabrieksinstellingen, default',steps:[op,'Choose UTILITIES, then RESET SYSTEM.','Choose YES and press enter.'],c:A,go:'reset',p:11}],
 menus:{title:'Working menus',intro:'A copy of the front panel you can operate. Press enter for the menus, or choose a setting in the list to jump to it. The display on the 3D model follows along.',frame:'menu.html',tabs:[{n:'RADIO',p:9,items:[{...it('radio'),n:'G, CH, MHz and RF POWER'}]},{n:'AUDIO',p:10,items:[{...it('audio'),n:'MODE and INPUT'}]},{n:'UTILITIES',p:[10,11],items:T9_SET.util.it.map(it)}]},
 modelNote:'The 3D model follows the size in the guide, its drawings, and Shure’s product photos.',
 unsure:['How far the knobs, buttons and connectors stick out is read from the photos.','The rack ears from the box are not on the model.','The holes in the top and the underside are not visible in the sources.'],
 gaps:['The home screen is a copy of Shure’s product photo, with the values in that photo. The guide gives the menus as text, so the panel shows those words on a plain card, not a copy of the real screen.','The guide gives no range for the level. In the practice panel the level buttons change only the lights, not the number.','The guide does not name the values of most RX SETUP settings, or the choices under DISPLAY, CONTRAST and CUSTOM GROUP.','The frequencies here are those of the G6 band, 470 to 506 MHz. Other versions have other bands and power levels (guide p. 25).','The lock also keeps RF and power on. If a switch is off when you unlock, the unit follows the switch (guide p. 11).','Shure’s logo is left off on purpose.']})}
