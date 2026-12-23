/* What the working status screen of the HERO3+ and HERO3 says and does. */
const NP='The manual does not picture this screen.',ICO='This is the symbol from the menu chart. The manual does not picture the rest of the screen.',PWR=x([14],[8],[12],[12],[8]),WP=x([29,52],[16],[29,49],[28,46],[17]);
const T={
off:()=>['Camera off','Press the '+MB+' to turn the camera on. The red lights flash three times and you hear three beeps.',PWR],
home:()=>['Status screen, Video','This is the example in the manual. At the top: the mode and the field of view, W for wide. Then the resolution and frame rate, and the number of files. At the bottom: the time and the battery. A new camera starts at '+x('1080p SuperView, 30 fps','960p, 60 fps','1440p, 48 fps','1080p, 30 fps','960p, 30 fps')+'.',x([10,13],[6,8],[8,11],[8,11],[6,8])],
tile:S=>S.lvl=='modes'?[MN[S.ic][0]+' mode',MN[S.ic][1]+' Press the '+SB+(S.ic=='set'?' to open them. ':'. ')+ICO,uq([...MN[S.ic][2],...MAP])]:[IT[S.ic][0],IT[S.ic][1]+(S.ic=='exit'?'':' '+(['cap','stup','air'].includes(S.ic)?'Press the '+SB+' to open it. ':'')+ICO),uq([...IT[S.ic][2],...MAP]),IT[S.ic][3]],
rec:S=>['Recording: '+MN[S.m][0],(S.m=='lapse'?'The camera counts down and the lights flash with every photo.':'The camera beeps once and the status lights flash.')+' Press the '+SB+' to stop.'+(BLK&&S.m=='video'?' The '+MB+' takes a photo while you film.':'')+' '+NP,uq([...MN[S.m][2],...(BLK&&S.m=='video'?x([35],[],[34]):[])])],
tvv:()=>['Playback',MN.play[1]+' The '+MB+' goes to the next file, the '+SB+' opens it.',MN.play[2]]};
const X=Sim({state:structuredClone(SCR.DEF),ratio:.8,url:p=>MAN+'#page='+p,
 draw(g,w,h,S){SCR.lcd(g,w,h,S)},
 buttons:[['power',MB],['holdp','Hold '+MB],['shutter',SB],['holds','Hold '+SB],['wbtn',WB]],acts:['holdp','holds','wbtn'],
 note:'Practice copy of the status screen, dot by dot, and of the symbols in the menu chart. This is not a touch screen: use the camera buttons.',
 text:S=>(T[S.tk||S.scr]||T.off)(S),swipe(){},gestures:()=>[],zones:()=>[],
 act(a){const S=X.S,on=S.scr!='off',list=S.lvl=='modes'?SCR.MODES:SCR.LIST(S.lvl,S.pt);
  if(a=='off')return X.go('off',{...SCR.DEF,tk:'off'});
  if(a=='holdp'){if(!on)return X.tell(T.off());X.go('off',{...SCR.DEF,tk:'off'});return X.tell(['Camera off','Hold the '+MB+x('',' for 2 seconds',' for 2 seconds',' for 2 seconds',' for 2 seconds')+'. The lights flash and you hear seven beeps.',PWR])}
  if(a=='wbtn'){if(!on)return X.tell(['Camera off','The manual presses this button with the camera on.',WP]);if(!S.air){X.go(S.scr,{air:true});return X.tell([WL+' on',x('Press the button.','Press the button.','The manual says press on one page, and hold until the blue lights flash on another.','The manual says press on one page, and hold until the blue lights flash on another.','Press the button.')+' The blue light blinks. The camera uses the mode that you used last.'+(V=='S'?'':' Press again for the '+WL+' menu.'),V=='PS'||V=='W'?uq([...WP,...IT.wifi[2]]):WP])}
   if(V=='S')return X.go(S.scr,{air:false}),X.tell([WL+' off','The same button turns it off again.',WP]);return item('air','wifi')}
  if(a=='power'){if(!on)return mode('video');if(S.rec)return S.m=='video'&&BLK?X.tell(['Photo while you film','The '+MB+' takes a photo and the video goes on.',x([35],[],[34])]):X.tell(T.rec(S));
   const n=list[(list.indexOf(S.lvl=='modes'?S.m:S.ic)+1)%list.length];return S.lvl=='modes'?mode(n):item(S.lvl,n)}
  if(a=='holds'){if(!on)return X.tell(T.off());if(S.lvl!='modes'){mode('set');return X.tell(['Settings closed','Hold the '+SB+' for 2 seconds to leave the settings from any point.',NAV])}
   if(S.cont&&S.m=='photo')return X.tell(['Photos while you hold','The camera keeps taking photos until you let go.',IT.cont[2]]);
   return X.tell(['Hold the '+SB,'In the settings, holding it for 2 seconds closes the menu. With One Button on, it stops the recording and opens the One Button menu.',uq([...NAV,...IT.one[2]])])}
  if(a=='shutter'){if(!on)return X.tell(['Camera off','Turn the camera on first with the '+MB+'.',PWR]);
   if(S.rec){mode(S.m);return X.tell(['Recording stopped','The red lights flash three times and the camera beeps three times.',MN[S.m][2]])}
   if(S.lvl=='modes'){if(S.m=='set')return item('set','res');if(S.m=='photo')return S.cont?X.tell(['Hold the button','With Continuous Photo on, hold the '+SB+' to keep taking photos.',IT.cont[2]]):X.tell(['Photo taken','The camera beeps twice and the red lights flash.',MN.photo[2]]);
    if(S.m=='burst')return X.tell(['Burst taken',x('30','10','30','10','3')+' photos in 1 second. The lights flash and the camera beeps several times.'+x('',' The screen shows BUSY until the photos are saved.','','',' The screen shows BUSY until the photos are saved.'),MN.burst[2]]);return X.go('none',{rec:true,tk:'rec'})}
   if(S.ic=='exit'){if(S.lvl=='set')return mode('set');item(S.lvl=='pro'?'cap':'set',{cap:'cap',stup:'stup',air:'air',pro:'pt'}[S.lvl]);return X.tell(['Menu closed','You left the menu. The manual does not say which screen comes next. This copy goes back one step.',IT.exit[2]])}
   if(S.ic=='cap'||S.ic=='stup'||S.ic=='air')return item(S.ic,SCR.LIST(S.ic)[0]);
   if(S.ic=='pt'){if(V=='PB'){S.pt=true;return item('pro','wb')}X.go('tile',{pt:!S.pt});return X.tell(['Protune is '+(S.pt?'on':'off'),S.pt?'White Balance now shows in the Capture Settings, after Protune.':'White Balance is hidden again.',uq([...IT.pt[2],...IT.wb[2],...MAP])])}
   if(S.ic=='cont'){X.go('tile',{cont:!S.cont});return X.tell(['Continuous Photo is '+(S.cont?'on':'off'),S.cont?'In Photo mode, hold the '+SB+' to keep taking photos.':'Photo mode takes one photo again.',IT.cont[2],IT.cont[3]])}
   return X.tell(['Open: '+IT[S.ic][0],'The '+SB+' opens this setting, the '+MB+' goes through the choices, and the '+SB+' selects one. '+NP,uq([...NAV,...IT[S.ic][2]]),IT[S.ic][3]])}},
 goto(a){const D={...SCR.DEF};if(a=='rec')return X.go('none',{...D,rec:true,tk:'rec'});if(a=='tvv')return X.go('none',{...D,tk:'tvv'});if(MN[a]){Object.assign(X.S,D);return mode(a)}
  if(IT[a]){const l=['set','cap','pro','stup','air'].find(l=>!(l=='cap'&&V=='W')&&!(l=='pro'&&V!='PB')&&SCR.LIST(l,true).includes(a));if(!l)return;Object.assign(X.S,D,{pt:SCR.PRO.includes(a)});return item(l,a)}}});
function mode(m){const h=m=='video';X.go(h?'home':'tile',{m,ic:m,lvl:'modes',rec:false,tk:h?'home':'tile'})}
function item(l,k){X.go('tile',{m:'set',lvl:l,ic:k,rec:false,tk:'tile'})}
