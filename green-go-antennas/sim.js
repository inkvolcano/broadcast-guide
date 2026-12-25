/* Practice antenna: works like the sections The user interface, Quick start guide and The setup menu say. */
(()=>{const S=SR0(),t=SRTREE(),E=GGMenu(t,S);S.pm='Open';
 const TI={'DECT Pool':'Pool ID '+SRPOOL,Join:'Join DECT Pool',Create:'Create DECT Pool'},sync=()=>{if(S.scr!='menu')return;const n=S.path[S.path.length-1];S.list={title:TI[n]||E.title(),root:!S.path.length,sel:S.sel,rows:E.lines().map(r=>r=='Pool Mode'?`Pool Mode (${S.pm})`:r)}};
 const home=()=>{S.scr='main';S.msg=null;S.edit=null},open=(p,s)=>{S.scr='menu';S.path=p;S.sel=s;S.edit=null;S.msg=null};
 const act=a=>{a={up:'b1',left:'b1','l-':'b1',down:'b3',right:'b3','l+':'b3',ok:'b2',pull:'b2'}[a]||a;
  if(a=='home')return home();if(a=='exit'||(a=='back'&&S.scr=='menu')){if(a=='exit'||!E.back())home();return}
  if(S.scr=='main'){if(a=='b1')open(['Config'],1);if(a=='b2')open([],1);if(a=='b3')open(['DECT Pool'],1);return}
  if(S.scr=='disc'){if(a=='b2'||a=='back')open(['DECT Pool'],1);return}
  if(a=='b1'||a=='b3')return E.turn(a=='b1'?-1:1);
  if(a=='b2'){const x=E.cur();if(S.path.join('/')=='DECT Pool/Pool Mode'&&x){if(x.n=='Open'){S.pm='Open';open(['DECT Pool'],1);S.msg=['Pool Mode: Open',x.w,'pool-mode']}else{S.pm=x.n.replace('Discoverable: ','')+' found';S.disc={'5 Minutes':'5:00','15 Minutes':'15:00','1 Hour':'60:00'}[x.n.slice(14)];S.pm='Discoverable';S.scr='disc'}return}if(x&&x.n=='No'){E.back();return}if(!E.ok())home()}};
 const say=()=>S.scr=='menu'?(E.cur()||S.msg?E.say():[E.title(),S.path.length?'Exit goes back one level.':'Exit leaves the setup menu.','the-setup-menu']):S.scr=='disc'?['The pool can be found','All antennas of the pool show this, and their logo blinks green. Beltpacks without a pairing ask to join. Choose Open in Pool Mode to stop it. In this copy the time stands still, and Select goes back to the pool menu.','setup-a-stride-wireless-system']:['Main screen','Name of the antenna, network address, configuration and pool. The buttons open the menu that stands above them. On the device you hold a button for about a second here.','the-user-interface'];
 const D={w:1060,h:520,max:440,key:'stride',label:'E-ink display of the Stride antenna',arrows:1,S,color:'#16191b',url:GGURL('stride'),say,act,draw:(c,W,H)=>{sync();srDraw(c,W,H,S)},go(g){if(g=='home')return home();S.scr='menu';E.go(g)},
  note:'Drawn after the pictures in the manual, with the same example names and numbers. How a setting looks while you change it is not pictured: here the value changes in its line.',
  keys:()=>{const l=S.scr=='main'?['Config','Menu','Pool']:['▲ Up','Select','▼ Down'];return `<div class="enc">${l.map((t,i)=>`<button data-a="b${i+1}">${t}</button>`).join('')}</div>${S.scr=='main'?'':'<div class="enc"><button data-a="exit">Left + right<small>leaves the menu</small></button></div>'}`}};
 GGSim({devs:{stride:D}})})();
