/* What the touch screen copy says and does. P(n) turns a printed page into the sheet of the PDF. */
const MAN='https://static.gopro.com/assets/blta2b8522e5372af40/blt58994dc5c9a8e580/6a144dcaa924ef7755edc65e/M1Series_UM_en-US_REVB.pdf',P=(...a)=>[...new Set(a.map(n=>(n>>1)+1))];
const T={
capture:S=>S.rec?['Recording','The red timer shows that the camera is recording. Press the Shutter button to stop. Press the Mode button to mark this moment with a HiLight Tag.',P(16,47)]:S.mode=='video'?['Capture screen, Video','The shortcuts are at the sides, the mode button is at the bottom. Tap the picture for the Capture Mode Carousel, or swipe.',P(19,20,21,35)]:['Capture screen, Photo','Press the Shutter button for a photo. Tap the mode button at the bottom to choose a sub mode.',P(25)],
off:['Camera off','Press the Mode button to turn the camera on.',P(16)],
modes:S=>['Capture Mode Carousel, '+{video:'Video',photo:'Photo',pov:'Sport POV'}[S.mode],{video:'Standard video in resolutions up to 8K.',photo:'Sub modes: Single, Interval and Burst.',pov:'Wide view and strong stabilization for first-person action.'}[S.mode]+' The manual pictures only this part of the carousel. The other modes are in the list on this page.',P(21,22,23)],
manage:['Manage Modes','Swipe to a mode and tap it to add it to the carousel or remove it. Press and hold a mode, then drag it to change the order.',P(21,26),['Hidden at first: Open Gate, Looping, Dive, Night Effects, Subject Tracking, Vlog and Endurance','Plus sign at the top right: make your own mode','Three dots: settings, restore or duplicate the mode']],
set:S=>S.mode=='video'?['Settings of Video','Tap a value to change it. The arrow at the top left saves. The manual\'s picture ends at the bottom of this screen. The settings further down are in the list on this page.',P(27,28)]:['Settings of Photo','Tap a sub mode. The manual\'s picture ends at the bottom of this screen. The settings further down are in the list on this page.',P(25)],
more:['Three dots','Options for this mode.',P(26),['Plus sign: make a duplicate of the mode','Round arrow: restore the original settings']],
dash:['Dashboard','Blue tiles are on. Swipe right for the SD card, left for connections, Preferences and audio. Press the Mode button to go back.',P(51)],
sd:['SD card status','The size of the card and how much of your media is already in the GoPro cloud.',P(54,55)],
dev:['Connections and Preferences','Connect another device, or open Preferences.',P(52,59)],
audio:['Audio Controls','Each audio device has its own tile. Without other devices the camera microphones record the main track. Tap a tile for Gain Trim and a live level.',P(45,46),['Main Track: Bluetooth or wireless device','Track 2: USB device','Track 3: camera microphones']],
exp:S=>S.lk?['Locked exposure','The lock in the square confirms it. The cross cancels.',P(44)]:S.off?['Auto exposure','The exposure now follows the area in the brackets. Drag them to another area.',P(43)]:['Spot Meter','You held the middle of the screen, so the exposure follows the middle. Drag the brackets to use another area.',P(43)],
evc:['EV Comp','Up is brighter, down is darker, up to 2 stops each way. This copy has three positions because the manual does not give the steps.',P(33,44)],
play:['Playback','Your last shot. Swipe left or right for other files.',P(48,49)],
pov:['Sport POV','Wide view and strong stabilization for first-person action. It has no sub modes.',P(23)],
zoom:['Zoom','A slider sets the zoom. At 2x zoom the video still has 4K quality.',P(29)],
lens:['Digital Lens','How much of the scene you see.',P(31),['Linear: wide view without fisheye effect, with a toggle for Horizon Lock','Wide: for everyday shots and selfies','SuperView: extra wide and tall']],
ratio:['Aspect Ratio','The shape of the picture.',P(28),['16:9: widescreen for phone, TV and YouTube','9:16: vertical, for social media','4:3: tall, more freedom when you reframe']],
res:['Resolution and Frame Rate','A higher resolution gives a better picture. A higher frame rate suits fast action and slow motion.',P(28)],
timer:['Delay Timer','Takes the shot 3 or 10 seconds after you press the Shutter button.',P(30)],
output:['Output','How photos are processed and saved.',P(28),['Standard','SuperPhoto','RAW']],
mp:['Megapixel','The size of the photo.',P(28),['50MP','12MP']],
fs:['Front Display','What the front screen shows.',P(18),['Full Screen: live picture, cropped to fill the screen','Actual Screen: live picture without cropping','Status Only: camera status without a picture','Screen Off']],
pair:['Connect Device','The camera searches for Bluetooth devices in range. Put your device in pairing mode, then tap it in the list. Known devices connect again by themselves.',P(52)],
prefs:['Preferences','The manual describes these groups. Each setting is explained in the list on this page.',P(59,60,61,62,63,64,65),['Set Up Cloud Upload','Wireless Connections','General','GPS','Audio + Voice Control','Displays','Date + Time','Regional','About','Regulatory','Reset']],
sdm:['Manage SD Card','Deletes media from the card. The options depend on what is already in the cloud.',P(55)],
cloud:['Set up Auto Upload','Backs up your media with a GoPro subscription. The options depend on the upload status.',P(55,56)],
track:['Track settings','Set Gain Trim for this track and watch its level live. You can also make this device the main track.',P(46)],
gallery:['Media Gallery','All videos and photos on the card. Swipe up to scroll and tap one to see it full screen. Tap Select to choose files.',P(49,50)]};
const TT={voice:['Voice Control','Turns voice commands on or off.',P(40,51)],beeps:['Beeps','Turns the sounds of the camera on or off.',P(51)],leds:['LEDs','Turns the status lights on or off.',P(51)],quik:['QuikCapture','When this is on, the Shutter button turns the camera on and records at once.',P(17,51)],lock:['Screen Lock','Locks the touch screen so you do not tap it by accident.',P(51)],orient:['Orientation','Locks the screen to the way you hold the camera now.',P(51)],mod:['Lens Mods','Auto Detect, or press and hold to choose the attached Lens Mod yourself.',P(51)]};
const PL={bin:['Delete','Removes the file from the SD card.',P(48)],vol:['Sound','Turns the sound on or off during playback.',P(49)],info:['Info','Shows the mode and settings of this shot.',P(48)],playb:['Play and pause','Resumes or pauses playback.',P(48)],tag:['HiLight Tag','Adds or removes a tag, so you can find this moment again.',P(49)],scan:['Slider','Tap and swipe to go through videos and burst photos.',P(49)]};
const EX={'16:9':['16:9','Widescreen, for phone, TV and YouTube.',P(28)],'9:16':['9:16','Vertical, for social media.',P(28)],'4:3':['4:3','Tall picture. Gives more freedom when you reframe.',P(28)],Single:['Single','One photo at a time.',P(23)],Interval:['Interval','A series of photos at set times.',P(23,25)],Burst:['Burst','Up to 60 photos in 1 second.',P(23)]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k],shut=S=>Object.assign(S,{rec:false});
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.rear,ratio:1.62,url:p=>MAN+'#page='+p,buttons:[['shutter','Shutter button'],['mode','Mode button'],['hold','Hold Mode button']],
 note:'Practice copy of the screens that the manual shows. The numbers on it (3H:30, 100%, 64.4 GB) are the ones in the manual\'s pictures. The background scene is our own drawing.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),
 gestures(S){const s=S.scr;return S.rec||s=='off'?[]:s=='capture'?[['left','Swipe left'],['right','Swipe right'],['down','Swipe down'],['up','Swipe up'],['press','Press and hold']]:s=='modes'?[...(S.mode!='photo'?[['left','Swipe left']]:[]),...(S.mode!='pov'?[['right','Swipe right']]:[])]:['dash','sd','dev','audio'].includes(s)?[...(s!='audio'?[['left','Swipe left']]:[]),...(s!='sd'?[['right','Swipe right']]:[])]:[]},
 swipe(d,real){const {S,go,none,tell}=X,s=S.scr,o=['pov','video','photo'],p=['sd','dash','dev','audio'];if(s=='off'||S.rec)return;const q=d=='left'?1:d=='right'?-1:0;
  if(real&&s=='exp'&&!S.lk)return go('exp',{off:1});
  if(s=='capture'){if(q){S.mode=o[o.indexOf(S.mode)+q]||S.mode;return S.mode=='pov'?none('Sport POV','pov'):go('capture')}if(d=='down')return go('dash');if(d=='up')return go('play');if(d=='press')return go('exp',{lk:0,off:0})}
  if(s=='modes'&&q&&o[o.indexOf(S.mode)+q])return go('modes',{mode:o[o.indexOf(S.mode)+q]});
  if(p.includes(s)&&p[p.indexOf(s)+q]&&q)return go(p[p.indexOf(s)+q]);
  if(s=='play'&&q)tell(['Next file','Swiping left or right goes through the files on the card.',P(48)])},
 zones(S){const {go,none,tell}=X_(),r=.06,c=(x,y,l,f,q=r)=>[x-q,y-q*1.62,q*2,q*3.24,l,f],s=S.scr,N=(k,n)=>()=>none(n||get(k,S)[0],k),v=S.mode=='video';
  if(s=='capture')return S.rec?[]:[...(S.brk?[c(.5,.51,'Brackets, turn Exposure Control off',()=>{S.brk=0;S.ev=0;tell(['Exposure Control off','The camera measures the whole picture again and EV Comp returns to its default.',P(44)])},.08)]:[c(.5,.51,'Open the Capture Mode Carousel',()=>go('modes'),.16)]),c(.085,.37,v?'Zoom':'Delay Timer',N(v?'zoom':'timer')),c(.085,.635,'Digital Lens',N('lens')),c(.916,.37,v?'Aspect Ratio':'Output',N(v?'ratio':'output')),c(.916,.635,v?'Resolution and Frame Rate':'Megapixel',N(v?'res':'mp')),[.32,.78,.36,.21,'Mode button at the bottom, opens the settings',()=>go('set')]];
  if(s=='modes')return [[.333,.085,.334,.125,'Manage Modes',N('manage')],c(.5,.51,'Use this mode',()=>S.mode=='pov'?none('Sport POV','pov'):go('capture'),.125),...(S.mode!='pov'?[c(.238,.51,'Mode on the left',()=>X.swipe('right'))]:[]),...(S.mode!='photo'?[c(.762,.51,'Mode on the right',()=>X.swipe('left'))]:[])];
  if(s=='set'){const row=(y,a,k)=>a.map((t,i)=>[.07+i*.29,y,.278,.14,t,()=>{S[k]=t;tell(EX[t]||null)}]);return [[.03,.02,.12,.18,'Back, keep the changes',()=>go('capture')],[.85,.02,.13,.18,'Three dots',()=>tell(T.more)],...(v?[...row(.43,['16:9','9:16','4:3'],'ratio'),...row(.815,['1080','4K','8K'],'res')]:row(.41,['Single','Interval','Burst'],'sub'))]}
  if(s=='dash')return SCR.TILES.map(([k,n],i)=>[...SCR.tile(i),n+(k=='display'?'':S.dash[k]?', on':', off'),()=>{if(k=='display')return none('Front Display','fs');S.dash[k]=!S.dash[k];tell(TT[k])}]);
  if(s=='sd')return [[.512,.265,.441,.287,'Manage SD Card',N('sdm')],[.512,.593,.441,.287,'Setup Auto Upload',N('cloud')]];
  if(s=='dev')return [[.047,.265,.441,.615,'Connect Device',N('pair')],[.512,.265,.441,.615,'Preferences',N('prefs')]];
  if(s=='audio')return [[.047,.265,.441,.615,'Main Track',N('track')],[.512,.265,.441,.615,'Track 2',N('track')]];
  if(s=='exp')return [[.03,.02,.12,.18,'Cancel',()=>go('capture',{brk:0,lk:0,ev:0})],[.85,.02,.13,.18,'Confirm',()=>go('capture',{brk:1})],...(S.lk?[]:[c(.916,.88,'EV Comp',()=>go('evc'))])];
  if(s=='evc')return [[.045,.075,.152,.29,'Brighter',()=>go('evc',{ev:Math.min(2,S.ev+2)})],[.045,.655,.152,.29,'Darker',()=>go('evc',{ev:Math.max(-2,S.ev-2)})],c(.5,.51,'Back to the brackets',()=>go('exp'),.09)];
  if(s=='play')return [c(.083,.115,'Media Gallery',N('gallery')),c(.915,.115,'Info',()=>tell(PL.info)),c(.915,.405,'Sound',()=>tell(PL.vol)),c(.083,.67,'Delete',()=>tell(PL.bin)),c(.915,.67,'HiLight Tag',()=>tell(PL.tag)),c(.5,.51,'Play or pause',()=>tell(PL.playb),.08),[.1,.83,.8,.14,'Slider',()=>tell(PL.scan)]];
  return []},
 act(a){const {S,go,none,tell}=X;
  if(a=='off')return go('off',{rec:false});
  if(a=='hold')return go('off',{rec:false,brk:0});
  if(a=='shutter'){if(S.scr=='off'){if(S.dash.quik){S.q=1;return go('capture',{rec:true,mode:'video'})}return tell(['QuikCapture is off','The Shutter button starts the camera only when QuikCapture is on. It is a tile on the Dashboard.',P(17,51)])}
   if(S.rec){S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The camera counts down 5 seconds and turns itself off. In that time you can press Shutter to record again, press Mode for the capture screen, or hold Mode to turn off at once.',P(17)])}return go('capture')}
   if(S.mode=='photo'){go('capture');return tell(['Photo','In Single, each press takes one photo.',P(23)])}S.mode='video';return go('capture',{rec:true})}
  if(S.scr=='off'){if(S.mode=='pov')S.mode='video';return go('capture')}if(S.rec)return tell(['HiLight Tag added','The Mode button marks this moment, so you can find it again.',P(47)]);if(S.scr=='play')return tell(PL.tag);if(S.mode=='pov')S.mode='video';go('capture')},
 goto(a){const {S,go,none,tell}=X,[k,m]=a.split('.');shut(S);if(['video','photo'].includes(m))S.mode=m;else if(S.mode=='pov'||['capture','exp','zoom','ratio','res'].includes(k))S.mode='video';
  if(k=='tile'){go('dash');return tell(TT[m])}if(k=='pl'){go('play');return tell(PL[m])}if(k=='exp')return go('exp',{lk:m=='lock'?1:0,off:0});if(['capture','modes','set','dash','sd','dev','audio','evc','play'].includes(k))return go(k);if(T[k])none(get(k,S)[0],k)}
});
function X_(){return window.SIM||{}}
X.swipe=d=>X.act('do:'+d);
