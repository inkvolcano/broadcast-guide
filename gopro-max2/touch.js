/* What the touch screen copy says and does. P(n) turns a printed page into the sheet of the PDF. */
const MAN='https://static.gopro.com/assets/blta2b8522e5372af40/blte32e2783ff44e36a/68c27e50d9e51a0e3481b803/MAX2_UM_en-US_REVA.pdf',P=(...a)=>[...new Set(a.map(n=>(n>>1)+1))];
const T={
capture:S=>S.rec?['Recording','The red timer shows that the camera is recording. Press the Shutter button to stop. Press the Mode button to mark this moment with a HiLight Tag.',P(15,39)]:S.mode=='video'?['Capture screen, Video','Four round shortcuts, and the center button with the active preset. Tap any of them, or swipe. The blue mark at the top means that you are in 360 mode.',P(16,17)]:['Capture screen, Photo','Press the Shutter button for a photo. Tap the center button for the list of presets.',P(22)],
off:['Camera off','Press the Mode button to turn the camera on.',P(14)],
modes:['Changing the capture mode','Swipe left or right on the capture screen. The manual pictures the modes around Video: Time Lapse on the left, POV and Selfie on the right. It does not show where Photo is in this row.',P(20,21)],
pre:S=>['Photo presets','Tap a preset to use it. The sliders beside it open its settings. The two arrows at the top right let you hide presets or change the order.'+(S.sc?'':' Swipe up for the rest of the list.'),P(22,29)],
dash:['Dashboard','Blue is on. Swipe right for the SD card, left to pair devices and open Preferences. Press the Mode button to go back.',P(54)],
sd:['SD card status','The size of the card and how much of your media is already in the GoPro cloud.',P(55)],
dev:['Pair devices and Preferences','Pair another device, or open Preferences.',P(59)],
exp:S=>S.lk?['Locked exposure','The lock in the square confirms it. The cross cancels.',P(42)]:S.off?['Auto exposure','The exposure now follows the area in the brackets. Drag them to another area. Tap inside them to lock.',P(41,42)]:['Spot Meter','You held the middle of the screen, so the exposure follows the middle. Drag the brackets to use another area. Tap inside them to lock.',P(40,42)],
evc:['EV Comp','Slide up for brighter, down for darker, up to 2 stops each way. This copy has three positions because the manual does not give the steps on this slider.',P(41)],
play:['Playback','Your last shot. Swipe left or right for the other files.',P(47,48)],
media:['Media Gallery','All videos and photos on the card. Tap one to see it full screen. The globe marks 360 content.',P(49)],
lapse:['Time Lapse','The manual shows only its icon beside Video. It has these presets:',P(21),['TimeWarp: stabilized time lapse while you move','Star Trails (360): light trails in the sky','Light Painting (360): draw with a moving light','Vehicle Lights (360): light trails of cars','Time Lapse: for a camera that stands still','Night Lapse: for low light']],
pov:['POV','Plays back 360 footage from your point of view.',P(20)],
selfie:['Selfie','Records 360 footage that keeps you in the picture during playback.',P(21)],
timer:['Timer','Starts the shot 3 or 10 seconds after you press the Shutter button.',P(27,30)],
one:['Single Lens Exposure','On: only the lens that you see on the screen sets the exposure of your 360 video. Off (default): both lenses do.',P(34,43)],
every:['Interval Photo','Takes a photo again and again at a fixed time.',P(25,31),['From 0.5 to 120 seconds']],
vset:['Video settings','Scroll through the settings and tap one to change it. Each one is explained in the list on this page.',P(23,24,32),['Profile','Resolution','Frame Rate','Timer, Duration and Scheduled Capture','Shortcuts','Protune','Restore, at the bottom of the list']],
pset:['Photo settings','Scroll through the settings and tap one to change it. Each one is explained in the list on this page.',P(23,25,32),['Output: Standard, HDR or RAW','Interval Photo','Burst Rate, in the Burst preset','Night Shutter, in the Night Photo preset','Timer, Duration and Scheduled Capture','Shortcuts','Protune']],
vpre:['Video presets','The center button opens the list of presets. The manual pictures this list for Photo only.',P(22)],
make:['Create New Preset','Choose your settings, then an icon and a name. You can pick a name from the list or type your own.',P(28)],
order:['Hide and reorder presets','Hide the presets you do not use, or hold and drag them into another order.',P(29),['Restore all presets of this mode: also from this list']],
pair:['Pair Device','The camera starts to look for Bluetooth devices. Put the other device in pairing mode first. Wireless Connections must be on.',P(51)],
prefs:['Preferences','The manual describes these groups. Each setting is explained in the list on this page.',P(60,61,62,63,64,65),['Set Up Auto Upload','Wireless Connections','General','GPS','Voice Control','Displays','Regional','Date + Time','About','Regulatory','Reset']],
sdm:['Manage SD Card','Deletes media from the card. The options depend on what is already in the cloud.',P(55)],
cloud:['Set up Auto Upload','Backs up your media with a GoPro subscription. The options depend on the upload status.',P(55,56)]};
const TT={voice:['Voice Control','Turns voice commands on or off. Hold the tile to change its settings.',P(35,54)],beeps:['Camera Beeps','Turns the sounds of the camera on or off. Hold the tile to change its settings.',P(54)],quik:['QuikCapture','When this is on, the Shutter button turns the camera on and records at once. The manual says that it is on by default, but its picture shows it off.',P(15,54)],lock:['Screen Lock','Locks the touch screen so that you or drops of water do not tap it by accident.',P(45,54)],orient:['Orientation Lock','Locks the screen in landscape or portrait. Turn the camera the way you want it, then tap this tile.',P(44,54)],cam:['Camera Mode','Switches between 360 and Single Lens. The manual pictures the screens in 360 mode only, so this copy stays there.',P(18,54)]};
const LV=['Lens Selector','In 360 mode the camera always records with both lenses. This button only chooses which view you see on the screen.',P(18,30)];
const PL={bin:['Delete','Removes the file from the SD card.',P(47)],vol:['Sound','Turns the sound on or off during playback.',P(48)],info:['Info','Shows the mode and settings of this shot.',P(47)],playb:['Play and pause','Resumes or pauses playback.',P(47)],swap:['Switch lens view','Changes between the two lens views when you watch 360 content.',P(47)],scan:['Slider','Scans through your videos, bursts and time lapse photos.',P(47)],sel:['Select','Tap the files you want, then delete them together. Tap a file again to take it out of the selection.',P(49,50)]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k];
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.rear,ratio:1.712,url:p=>MAN+'#page='+p,buttons:[['shutter','Shutter button'],['mode','Mode button'],['hold','Hold Mode 3 s']],
 note:'Practice copy of the screens that the manual shows. The numbers on it (9H:59, 100%, 5.6K, 30) are the ones in the manual\'s pictures. The background scene is our own drawing.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),
 gestures(S){const s=S.scr;return S.rec||s=='off'?[]:s=='capture'?[['left','Swipe left'],['right','Swipe right'],['down','Swipe down'],['up','Swipe up'],['press','Press and hold'],['other',S.mode=='video'?'Show Photo mode':'Show Video mode']]:s=='pre'?[S.sc?['down','Swipe down']:['up','Swipe up']]:['dash','sd','dev'].includes(s)?[...(s!='dev'?[['left','Swipe left']]:[]),...(s!='sd'?[['right','Swipe right']]:[])]:s=='play'?[['left','Swipe left'],['right','Swipe right']]:[]},
 swipe(d,real){const {S,go,none,tell}=X,s=S.scr,p=['sd','dash','dev'],q=d=='left'?1:d=='right'?-1:0;if(s=='off'||S.rec)return;
  if(real&&s=='exp'&&!S.lk)return go('exp',{off:1});
  if(s=='capture'){if(d=='other')return go('capture',{mode:S.mode=='video'?'photo':'video',brk:0});if(q)return S.mode=='video'?go('modes'):tell(['Another mode','Swiping left or right changes the mode. The manual does not show which modes are beside Photo.',P(20)]);if(d=='down')return go('dash');if(d=='up')return go('play');if(d=='press')return go('exp',{lk:0,off:0})}
  if(s=='pre'&&(d=='up'||d=='down'))return go('pre',{sc:d=='up'?1:0});
  if(p.includes(s)&&q&&p[p.indexOf(s)+q])return go(p[p.indexOf(s)+q]);
  if(s=='play'&&q)tell(['Next file','Swiping left or right goes through the files on the card.',P(47)])},
 zones(S){const {go,none,tell}=SIM,r=SCR.R,c=(x,y,l,f,q=r)=>[x-q,y-q*1.712,q*2,q*3.424,l,f],s=S.scr,N=(k,x)=>()=>none(get(k,{...S,...x})[0],k),v=S.mode=='video',lv=c(.11,.805,'Lens Selector',()=>tell(LV));
  if(s=='capture')return S.rec?[]:[...(S.brk?[c(.5,.42,'Brackets, turn Exposure Control off',()=>{S.brk=0;S.ev=0;tell(['Exposure Control off','The camera measures the whole picture again and EV Comp returns to its default.',P(42)])},.1)]:[]),c(.11,.475,'Timer',N('timer')),c(.89,.475,v?'Single Lens Exposure':'Interval Photo',N(v?'one':'every')),lv,c(.89,.805,'Settings',N(v?'vset':'pset')),[.232,.68,.536,.25,'Center button, presets',()=>v?none('Video presets','vpre'):go('pre',{sc:0})]];
  if(s=='modes')return [c(.5,.5,'Video, use this mode',()=>go('capture'),.11),c(.284,.505,'Time Lapse',N('lapse'),.06),c(.712,.505,'POV',N('pov'),.06),c(.887,.505,'Selfie',N('selfie'),.06)];
  if(s=='pre')return [...(S.sc?[]:[[.02,.02,.14,.22,'Back',()=>go('capture')],[.84,.02,.15,.22,'Hide and reorder presets',N('order')]]),...SCR.PRE.flatMap(([n],i)=>{const y=SCR.row(i,S.sc);return y<-.1||y>.92?[]:[[.037,Math.max(0,y),.694,Math.min(.283,1-y,.283+y),n,()=>go('capture',{pre:n})],[.75,Math.max(0,y),.212,Math.min(.283,1-y,.283+y),'Settings of '+n,N('pset')]]}),...(S.sc?[[.037,SCR.row(3,1),.925,.283,'Create New Preset',N('make')]]:[])];
  if(s=='dash')return [...SCR.TILES.map(([k,n],i)=>[...SCR.tile(i),n+(S.dash[k]?', on':', off'),()=>{S.dash[k]=!S.dash[k];tell(TT[k])}]),[.036,.6,.453,.283,'Orientation',()=>tell(TT.orient)],[.51,.6,.453,.283,'Camera Mode',()=>tell(TT.cam)]];
  if(s=='sd')return [[.51,.284,.453,.282,'Manage SD Card',N('sdm')],[.51,.6,.453,.283,'Setup Auto Upload',N('cloud')]];
  if(s=='dev')return [[.036,.284,.453,.6,'Pair Device',N('pair')],[.51,.284,.453,.6,'Preferences',N('prefs')]];
  if(s=='exp')return [[.02,.02,.14,.22,'Cancel',()=>go('capture',{brk:0,lk:0,ev:0})],[.84,.02,.15,.22,'Confirm',()=>go('capture',{brk:1})],...(S.lk?[]:[c(S.off?.284:.47,.4,'Brackets, lock the exposure',()=>go('exp',{lk:1,off:0}),.11)]),lv,c(.89,.805,'EV Comp',()=>go('evc'))];
  if(s=='evc')return [[.816,.065,.148,.29,'Brighter',()=>go('evc',{ev:Math.min(2,S.ev+2)})],[.816,.645,.148,.29,'Darker',()=>go('evc',{ev:Math.max(-2,S.ev-2)})],c(.47,.4,'Back to the brackets',()=>go('exp'),.11)];
  if(s=='play')return [c(.084,.158,'Media Gallery',()=>go('media')),c(.917,.155,'Info',()=>tell(PL.info)),c(.5,.44,'Play or pause',()=>tell(PL.playb)),...[['bin','Delete',.11],['swap','Switch lens view',.37],['scan','Slider',.63],['vol','Sound',.89]].map(([k,n,x])=>c(x,.805,n,()=>tell(PL[k])))];
  if(s=='media')return [[.01,.02,.14,.22,'Back to playback',()=>go('play')],[.86,.02,.13,.22,'Select files',()=>tell(PL.sel)],...[...Array(6).keys()].map(i=>[(i%3)/3,i<3?.253:.68,.33,i<3?.42:.32,'Open this file',()=>go('play')])];
  return []},
 act(a){const {S,go,tell}=X;
  if(a=='off')return go('off',{rec:false});
  if(a=='hold')return go('off',{rec:false,brk:0});
  if(a=='shutter'){if(S.scr=='off'){if(S.dash.quik){S.q=1;return go('capture',{rec:true,mode:'video'})}return tell(['QuikCapture is off','The Shutter button starts the camera only when QuikCapture is on. It is a tile on the Dashboard.',P(15,54)])}
   if(S.rec){S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The recording is saved and the camera turns itself off.',P(15)])}return go('capture')}
   if(S.mode=='photo'){go('capture');return tell(['Photo','The camera takes a photo. In this picture the timer is set to 3 seconds, so it waits first.',P(15,27)])}return go('capture',{rec:true})}
  if(S.rec)return tell(['HiLight Tag added','The Mode button marks this moment, so you can find it again.',P(39)]);if(S.scr=='play')return tell(['HiLight Tag added','The Mode button also adds a tag during playback.',P(39)]);go('capture')},
 goto(a){const {S,go,none,tell}=X,[k,m]=a.split('.');S.rec=false;S.mode=m=='photo'||['pset','every','pre','make','order'].includes(k)?'photo':'video';
  if(k=='tile'){go('dash');return tell(TT[m])}if(k=='pl'){go('play');return tell(PL[m])}if(k=='lens'){go('capture');return tell(LV)}if(k=='exp')return go('exp',{lk:m=='lock'?1:0,off:0});if(k=='pre')return go('pre',{sc:0});if(['capture','modes','dash','sd','dev','evc','play','media'].includes(k))return go(k);if(T[k])none(get(k,S)[0],k)}
});
