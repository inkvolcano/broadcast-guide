/* What the working screens of the HERO (2014), HERO+ and HERO+ LCD say and do. Q(H,P,L) takes the printed pages of each manual. */
const HH=V=='H',L=V=='L',Q=(a,b,c)=>PG(HH?a:L?c:b),SB='Shutter/Select button',MB='Power/Mode button',TB='Settings/Tag button',NP='The manual does not picture this screen.',SM=HH?'Settings':'Setup';
const MN={video:'Video',photo:'Photo',burst:'Burst',lapse:'Time Lapse',play:'Playback',setup:SM};
const ICO='This is the symbol from the menu map in the manual. The manual does not picture the rest of the status screen for this mode.';
/* settings behind the wrench (HERO) or the gears: name, text, pages, options */
const ST={
res:['Resolution','More lines give more detail. All choices are Ultra Wide.',Q([26,27],[],[]),['1080p, 30 or 25 frames per second','720p, 60 or 50 frames per second','720p SuperView, 60 or 50 frames per second (default)']],
spot:['Spot Meter','Sets the exposure from one spot in the middle of the picture.',Q([28],[],[]),['Off (default)','On']],
wifi:['Wireless','Connects the camera to the app or to a remote.',Q([],[35,36],[42,43]),L?['Off (default)','GoPro App','Wi-Fi Remote Control','Wi-Fi Reset Settings']:['Off (default)','GoPro App','REM CTRL','RESET Wi-Fi']],
tdisp:['Touch Display','Saves the battery.',Q([],[],[43]),['Touch Display On/Off: On (default) or Off','Sleep: 1 minute (default), 2 minutes, 3 minutes or Never']],
updown:[HH?'Upside Down':'Orientation','Turns the picture for a camera that hangs upside down.',Q([28],[37],[44]),['Up (default)','Down']],
rabbit:['QuikCapture','With this on, the '+SB+' turns the camera on and records at once.',Q([29],[38],[45]),HH?['On (default)','Off']:['Off (default)','On']],
ntsc:['NTSC/PAL','Sets the frame rates for the TV system of your region.',Q([30],[],[]),['NTSC (default): most of North America','PAL: most other regions']],
tv:['Video Format','Sets the frame rates for the TV system of your region.',Q([],[39],[46]),['NTSC (default): most of North America','PAL: most other regions']],
led:['LEDs','Chooses which status lights work.',Q([30],[39],[46]),['Both On (default)','Both Off','Front On','Rear On']],
beep:['Beeps','The camera sounds.',Q([30],[39],[46]),HH?['100% (default)','70%','Off']:['On (default)','Off']],
date:['Date/Time','Set by itself when you connect the camera to GoPro\'s software'+(HH?'':' or app')+'. Here you set it by hand.',Q([31],[40],[47])],
bin:['Delete','Deletes the last file, or everything. All/Format erases the whole card.',Q([31],[40],[47]),['Last','All/Format']],
exit:['EXIT','Press the '+SB+' here to leave the settings.',Q([25],[17,19],[21,23])]};
const T={
off:()=>['Camera off','Press the '+MB+' to turn the camera on. '+(HH?'QuikCapture is on when the camera is new, so the '+SB+' also turns it on and records at once.':'With QuikCapture on, the '+SB+' also turns it on and records at once.'),Q([14,15],[11,12,38],[11,12,45])],
home:()=>['Status screen, Video',HH?'At the top: the mode, the field of view and Spot Meter. Then the resolution and frame rate, the counter, and at the bottom time and battery.':'At the top: the mode, the field of view and Spot Meter. Then the resolution and frame rate and the number of files. At the bottom: the time left on the card, the battery and wireless.',Q([17],[15],[15])],
tile:S=>({photo:['Photo mode','The '+SB+' takes one photo. '+ICO,Q([19,22],[18,22],[22,26])],burst:['Burst mode','The '+SB+' takes 10 photos in 2 seconds. '+ICO,Q([19,23],[18,23],[22,27])],lapse:['Time Lapse mode','The '+SB+' starts a series of photos, one every 0.5 seconds'+(HH?'':' unless you change it')+'. '+ICO,Q([19,24],[19,24],[23,28])],play:['Playback mode','Press the '+SB+' to see your videos and photos on the touch display. '+ICO,Q([],[],[23,31,33])],setup:[SM+' mode','Press the '+SB+' to open the settings. '+ICO,Q([19,25],[19,35],[23,42])]}[S.ic]||[ST[S.ic][0],ST[S.ic][1]+(S.ic=='exit'?'':' Press the '+SB+' to open it, or the '+MB+' for the next setting.'),[...new Set([...Q([19],[19],[23]),...ST[S.ic][2]])],ST[S.ic][3]]),
fps60:()=>['Video settings: frames per second','The dark bar is the setting you change. The '+SB+' changes the value, the '+MB+' goes to the next setting, the '+TB+' leaves the menu.',Q([],[17,18],[20,22])],
fps30:()=>['Video settings: 30 frames per second','The '+SB+' changed 60 to 30. To keep it, go to another setting with the '+MB+'.',Q([],[17],[20])],
spot:()=>['Video settings: Spot Meter','Next come the interval for Looping and Exit.',Q([],[17,31],[20,38]),['Off (default)','On']],
inter:()=>['Video settings: interval','In Video mode this is for Looping, which records over the oldest part. '+NP,Q([],[18,32],[22,39]),['Off (default)','5, 20, 60 or 120 minutes','Max: until the card is full']],
vexit:()=>['Video settings: Exit','The last item. Press the '+TB+' to leave. '+NP,Q([],[17,18],[21,22])],
pset:S=>[MN[S.m]+' settings',NP+' The menu map shows these items:',S.m=='lapse'?Q([],[19,33,34],[23,40,41]):Q([],[18,34],[22,41]),S.m=='lapse'?['Interval: 0.5 (default) to 60 seconds','Spot Meter: Off (default) or On','Exit']:['Spot Meter: Off (default) or On','Exit']],
rec:S=>['Recording '+(S.m=='lapse'?'a time lapse':'video'),'The status lights flash. Press the '+SB+' to stop.'+(HH||S.m=='lapse'?'':' The '+TB+' adds a HiLight Tag.')+' The manual does not picture the status screen while recording.',S.m=='lapse'?Q([24],[24],[28]):Q([21],[20,21],[24,25])],
opt:S=>[ST[S.ic][0]+': options','The '+MB+' goes through the options and the '+SB+' chooses one. '+NP,[...new Set([...ST[S.ic][2],...Q([25],[36],[42])])],ST[S.ic][3]],
view:S=>['Touch display','You see what the camera sees. This picture follows GoPro\'s product photo, with our own scene. '+(S.m=='video'?'':'The photo shows Video mode only. ')+'Tap the mode icon to change the mode. Tap the settings icon for the settings; no official picture shows where it is. After 1 minute the display goes to sleep.',Q([],[],[16,17])],
modes:()=>['Camera modes on the touch display','Tap a mode. The small triangle marks the mode you are in.',Q([],[],[18,19])],
vset:()=>['Video settings on the touch display','Tap a setting again and again to go through its values. Tap the down arrow for more settings, and Exit to leave.',Q([],[],[17,19,36,37])],
vmore:()=>['More video settings','The arrow goes on to the other settings. '+NP,Q([],[],[19,22,38,39]),['Spot Meter: Off (default) or On','Interval for Looping: Off (default), 5, 20, 60, 120 minutes or Max']],
gallery:()=>['Playback on the touch display',NP+' The up and down arrows go through the thumbnails. Tap one to open it.',Q([],[],[31]),['Play','Three dots, then the grid: back to the thumbnails','Exit: leaves Playback']],
clip:()=>['Cut a short clip',NP+' Play the video and pause where the clip starts. Tap the three dots, then the scissors.',Q([],[],[32,33]),['5 (default), 15 or 30 seconds','Still: saves the picture as a photo','Save: makes a new file']],
tset:()=>['Setup on the touch display',NP,Q([],[],[23,42,43,44,45,46,47]),SCR.SET.filter(i=>i!='exit').map(i=>ST[i]?.[0]).filter(Boolean)],
wreset:()=>['Reset the wireless name and password',L?'Setup > Wireless > down arrow > Wi-Fi Reset Settings > Reset. The password is then goprohero. '+NP:'In Setup, open Wireless. Go to Reset Wi-Fi and press the '+SB+', then go to Reset and press it again. The password is then goprohero. '+NP,Q([],[36],[43])]};
const none=(k,x={})=>X.go('none',{tk:k,...x}),show=(k,x={})=>X.go(k,{tk:k,...x});
const RS=[['720 SuperView',60],['720',60],['1080',60]];
const X=Sim({state:structuredClone(SCR.DEF),ratio:L?(4/3+.06+.8):.8,url:p=>MAN+'#page='+p,
 draw(g,w,h,S){if(!L)return SCR.lcd(g,w,h,S);g.fillStyle='#2b3134';g.fillRect(0,0,w,h);const a=h*4/3;g.save();g.beginPath();g.rect(0,0,a,h);g.clip();SCR.touch(g,a,h,S);g.restore();g.save();g.translate(w-h*.8,0);SCR.lcd(g,h*.8,h,S);g.restore()},
 buttons:[['power',MB],['holdp','Hold '+MB],['shutter',SB],['holds','Hold '+SB],...(HH?[]:[['tag',TB],['holdt','Hold '+TB]])],acts:['holdp','holds','tag','holdt'],
 note:L?'Practice copy. Left: the touch display on the back. Right: the status screen on the front. Only screens that GoPro shows are drawn.':'Practice copy of the status screen, dot by dot, and of the symbols in the menu map. This is not a touch screen: use the camera buttons.',
 text:S=>(T[S.tk||S.scr]||T.off)(S),swipe(d){if(d=='mode')show('modes',{t:'modes',scr:X.S.scr});if(d=='set')tset()},
 gestures:S=>L&&S.t=='view'&&!S.rec?[['mode','Tap the mode icon'],['set','Tap the settings icon']]:[],
 zones(S){if(!L)return [];const W=(4/3)/(4/3+.86),z=(x,y,w,h,n,f)=>[x*W,y,w*W,h,n,f];
  if(S.t=='view'&&!S.rec)return [z(0,0,.2,.14,'Mode icon',()=>X.go(S.scr,{t:'modes',tk:'modes'}))];
  if(S.t=='modes')return ['video','photo','burst','lapse',0,'play','setup','x'].map((m,i)=>m&&z(i%4/4,(i/4|0)/2,.25,.5,m=='x'?'Exit':MN[m],()=>m=='x'?mode(S.m):mode(m))).filter(Boolean);
  if(S.t=='vset')return [z(0,.34,.66,.33,'Resolution',()=>{const r=(S.r+1)%3;X.go(S.scr,{r,f:'60'});X.tell(['Resolution: '+SCR.RES[r],'Each tap goes to the next value. The manual does not give the order of the values.',Q([],[],[19,36])])}),z(0,.67,.66,.33,'Frames per second',()=>{if(S.r!=2)return X.tell(['Frames per second','At 720p the camera only has 60 frames per second, or 50 with the video format PAL.',Q([],[],[36])]);X.go(S.scr,{f:S.f=='60'?'30':'60'});X.tell(['Frames per second: '+S.f,'60 is for fast action, 30 for places with little light.',Q([],[],[36,37])])}),z(.66,0,.34,.33,'Exit',()=>mode('video')),z(.66,.34,.34,.33,'Up arrow',()=>X.tell(['Up arrow','This is already the top of the list.',Q([],[],[17])])),z(.66,.67,.34,.33,'Down arrow',()=>X.go(S.scr,{t:'none',tk:'vmore'}))];return []},
 act(a){const S=X.S,on=S.scr!='off',i=SCR.MODES.indexOf(S.m),tile=S.scr=='tile'&&SCR.SET.includes(S.ic);
  if(a=='off')return show('off',{t:'off',m:'video',rec:false});
  if(a=='holdp')return on?(show('off',{t:'off',m:'video',rec:false}),X.tell(['Camera off','Hold the '+MB+' for 2 seconds. You hear seven beeps.'+' Hold it for 8 seconds to turn off a camera that does not respond.',Q([14,45],[11,50],[11,57])])):X.tell(T.off());
  if(a=='power'){if(!on)return mode('video');if(S.rec)return X.tell(T.rec(S));
   if(S.tk=='opt')return X.tell(['Next option','The '+MB+' goes through the options. '+NP,Q([25],[36],[42]),ST[S.ic][3]]);
   if(tile)return tileTo(SCR.SET[(SCR.SET.indexOf(S.ic)+1)%SCR.SET.length]);
   if(S.scr=='fps60'||S.scr=='fps30')return show('spot',{t:T0()});if(S.scr=='spot')return none('inter',{t:T0()});if(S.tk=='inter')return none('vexit');if(S.tk=='vexit')return show('fps60');
   if(S.tk=='pset')return X.tell(T.pset(S));return mode(SCR.MODES[(i+1)%SCR.MODES.length])}
  if(a=='holds'){if(!on)return rec('lapse');if(HH&&(tile||S.tk=='opt')){mode('video');return X.tell(['Back to the camera','Holding the '+SB+' for 2 seconds leaves the Settings menu at any time.',Q([25],[],[])])}return X.tell(['Hold the '+SB,'With the camera off and QuikCapture on, this starts Time Lapse photos.'+(HH?' In the Settings menu it takes you back.':''),Q([15,25,29],[12,38],[12,45])])}
  if(a=='shutter'){if(!on)return rec('video');if(S.rec){const m=S.m,q=S.q;if(q){show('off',{t:'off',rec:false,q:0,m:'video'});return X.tell(['Recording stopped','You started with QuikCapture, so the camera also turns itself off.',Q([29],[39],[45])])}mode(m,{rec:false});return X.tell(['Recording stopped','The status lights flash three times and you hear three beeps.',m=='lapse'?Q([24],[24],[28]):Q([21],[20],[24])])}
   if(tile){if(S.ic=='exit')return mode('video');return none('opt',{t:T0()})}if(S.tk=='opt')return tileTo(S.ic);
   if(S.scr=='fps60')return show('fps30',{t:T0()});if(S.scr=='fps30')return show('fps60',{t:T0()});if(S.scr=='spot'||S.tk=='inter'||S.tk=='pset')return X.tell(['Next value','The '+SB+' goes to the next value of this setting. '+NP,Q([],[17],[20])]);if(S.tk=='vexit')return mode('video');
   if(S.m=='setup')return tileTo(SCR.SET[0]);if(S.m=='play')return X.go(S.scr,{t:'none',tk:'gallery'});if(S.m=='photo')return X.tell(['Photo taken','The camera beeps twice and the counter goes up by one.',Q([22],[22],[26])]);if(S.m=='burst')return X.tell(['Burst taken','10 photos in 2 seconds, with a row of beeps.',Q([23],[23],[27])]);return rec(S.m,1)}
  if(HH)return;const tag=()=>X.tell(['HiLight Tag added','It marks this moment, so you find it again in GoPro\'s app and software.',Q([],[21],[25])]);
  if(a=='holdt')return on&&!S.rec?X.tell(['Wireless on or off',L?'Hold the '+TB+' until the wireless screen appears. To turn wireless off, hold it until the blue lights blink fast.':'Holding the '+TB+' turns wireless on or off.',Q([],[25],[29])]):X.tell(S.rec?T.rec(S):T.off());
  if(a=='tag'){if(!on)return X.tell(T.off());if(S.rec)return S.m=='video'?tag():X.tell(T.rec(S));if(S.scr=='none'||LCDX[S.scr])return mode(['play','setup'].includes(S.m)?'video':S.m);if(S.m=='video')return show('fps60',{t:T0()});if(S.m=='play'||S.m=='setup')return mode('video');return none('pset',{t:T0()})}},
 goto(a){if(a=='off')return X.act('off');if(MN[a])return mode(a);if(ST[a]&&SCR.SET.includes(a))return X.go('tile',{ic:a,m:'setup',rec:false,tk:'tile',t:T0()});if(['fps60','spot'].includes(a))return show(a,{m:'video',rec:false,t:T0()});if(a=='rec')return rec('video');if(a=='lrec')return rec('lapse');if(a=='pset')return none('pset',{m:'lapse',rec:false,t:T0()});if(a=='inter')return none('inter',{m:'video',rec:false,t:T0()});if(a=='modes'||a=='vset')return X.go('home',{t:a,m:'video',rec:false,tk:a});if(T[a])X.go(L?'home':'none',{t:T0(),m:'video',rec:false,tk:a})}});
function T0(){return L?'none':'off'}
function mode(m,x={}){X.go(m=='video'?'home':'tile',{m,ic:m=='video'?'':m,t:L?(m=='play'||m=='setup'?'none':'view'):'off',rec:false,q:0,tk:m=='video'?'home':'tile',...x});if(L&&X.S.t=='view')X.go(X.S.scr,{tk:m=='video'?'view':'tile'})}
function tileTo(ic){X.go('tile',{ic,m:'setup',tk:'tile',t:T0()})}
function tset(){const S=X.S;if(S.m=='video')return X.go('home',{t:'vset',tk:'vset'});return X.go(S.scr,{t:'none',tk:'pset'})}
function rec(m,man){X.go('none',{m,rec:true,q:man?0:1,tk:'rec',t:L?(m=='video'?'view':'none'):'off'})}
