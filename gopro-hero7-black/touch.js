/* What the touch screen copy of the HERO7 Black says and does. P() takes the printed pages of the manual. */
const T={
capture:S=>({video:['Capture screen, Video','On the left are the buttons for short clips and for the capture mode. Tap the settings at the bottom to change them. The magnifier is Touch Zoom.',P(16,17,18,19)],photo:['Capture screen, Photo','On the left are the photo timer and the capture mode. Press the Shutter button for a photo.',P(32,33,36)],lapse:['Capture screen, Time Lapse','This is Time Lapse Video. The button at the lower left holds the four time lapse modes.',P(38,39)]}[S.fam]),
off:['Camera off','Press the Mode button to turn the camera on. With QuikCapture on, the Shutter button turns it on and records at once.',P(13,22)],
modes:['Changing the capture mode','Swipe left or right for the next mode. There are three: Time Lapse, Video and Photo.',P(14,17,18)],
list:['Video modes','Choose Video for normal recording. Looping keeps recording over the oldest part.',P(19,25)],
set:S=>[{video:'Video settings',photo:'Photo settings',lapse:'Time Lapse Video settings'}[S.fam],'Tap a setting to change it. The arrow goes back.',S.fam=='video'?P(20,29,30,31):S.fam=='photo'?P(36,37):P(39,40)],
res:['Resolution and frame rate','The box at the upper right switches between 4:3 and 16:9. Frame rates that work with the resolution are white, the others are gray. The screen also says which stabilization you get.',P(21,29,91),['4K: 60, 30, 24','4K 4:3: 30, 24','2.7K: 120, 60, 30, 24','2.7K 4:3: 60, 30, 24','1440p: 120, 60, 30, 24','1080p: 240, 120, 60, 30, 24','960p: 240, 120','720p: 240, 60','With PAL: 200, 100, 50, 25 in place of 240, 120, 60, 30']],
clip:['Short clips','Choose 15 or 30 seconds, then press the Shutter button. The cross turns it off.',P(26)],
clipr:['Recording a short clip','The red border shows how much time is left. The camera stops by itself. You can also stop it with the Shutter button.',P(27)],
vrec:['Recording','Press the Shutter button to stop. Press the Mode button to add a HiLight Tag. The manual pictures the recording screen for short clips only.',P(18,24)],
lrec:['Recording a time lapse','Press the Shutter button to stop. The manual does not picture this screen.',P(18,38)],
zoom:S=>['Touch Zoom','Use the slider to zoom. Tap anywhere to leave it. The zoom stays until you change it, switch modes or turn the camera off.',S.fam=='photo'?P(35):P(28,29)],
timer:['Photo Timer','Choose 3 seconds for a selfie or 10 seconds for a group. Then press the Shutter button.',P(33,34)],
count:['Countdown','The camera beeps and the front status light blinks, faster and faster until it takes the photo.',P(34)],
exp:S=>S.x?['Locked exposure','The exposure stays as it is until you cancel it. The check mark confirms, the cross cancels.',P(45,46)]:['Auto exposure','The exposure follows the area in the brackets. Drag them to another area, or tap inside them to lock the exposure.',P(44,45)],
play:['Playback','Your last shot. Swipe left or right for the other files.',P(52,53)],
media:['Media Gallery','Everything on the card. Swipe up for more. Tap a file to see it full screen.',P(54)],
dash:['Dashboard','The four round buttons turn functions on and off. The icons at the top show GPS, the GoPro app and Auto Upload: white is on, gray is off.',P(65,66)],
prefs:['Preferences','The manual describes these groups in words. Each setting is in the list on this page.',P(67,68,69,70),['Connections','General','Voice Control','Touch Screen','Regional','About','Input/Output','Reset','GoPro Plus, after you have signed up']],
pmodes:['Photo modes','The capture mode button opens this list. The manual pictures the list for Video only.',P(14,32),['Photo: one photo, or hold the Shutter button for more','Burst: up to 30 photos in 1 second','Night: a longer shutter time for dark scenes']],
lmodes:['Time Lapse modes','The capture mode button opens this list. The manual pictures the list for Video only.',P(14,38),['TimeWarp Video: time lapse while you move','Time Lapse Video: for a camera that stands still','Time Lapse Photo: a series of photos','Night Lapse Photo: a series of photos in the dark']],
loop:['Looping','Records in a loop and keeps only the last part. The camera starts with 5 minutes.',P(25,31,101),['5 minutes (default)','20, 60 or 120 minutes','MAX: until the card is full']],
fov:S=>S.fam=='video'?['Field of view','How much of the scene you see. Not every choice works with every resolution and frame rate.',P(30,93,94,95),['SuperView: the most','Wide (default)','Linear: no fisheye effect']]:S.fam=='photo'?['Field of view','How much of the scene you see. The options are on the right side of the screen, with a live preview.',P(36,105),['Wide (default)','Linear: no fisheye effect']]:['Field of view','Time Lapse and TimeWarp videos are always Wide. Time lapse photos can also be Linear.',P(39)],
ll:['Auto Low Light','Lowers the frame rate when there is not enough light. It works at 50 and 60 frames per second.',P(30,101)],
st:['Stabilization','On by default. The camera chooses HyperSmooth, standard or no stabilization from the resolution and frame rate, and says which.',P(31,97,98,99,100,101)],
pt:['Protune','Manual control of color, white balance, ISO, shutter, sharpness and sound. With Protune on, the settings menu becomes longer: swipe up to see everything.',P(30,112)],
sup:['SuperPhoto','The camera chooses the best processing for each photo. It does not work with RAW or Protune.',P(37,102,103),['Off (default)','Auto','HDR On']],
raw:['RAW','Saves each photo as a .jpg and a .gpr file. SuperPhoto must be off, the field of view Wide, and the zoom off.',P(37,105,106)],
tres:['Resolution','For TimeWarp and Time Lapse Video.',P(39,108),['4K, 16:9','2.7K, 4:3','1440p, 4:3','1080p, 16:9']],
int:['Interval','How often the camera takes a picture.',P(40,109),['0.5 (default), 1, 2, 5, 10, 30 or 60 seconds']],
speed:['TimeWarp speed','How much faster the video plays. The default is 10x.',P(38,39,107),['2x or 5x: short activities','10x, 15x or 30x: longer activities']],
wb:['White Balance','Lower values look warmer. Native gives a file with little color correction.',P(113),['Auto (default)','2300K, 2800K, 3200K, 4000K, 4500K, 5500K, 6000K, 6500K','Native']],
iso:['ISO Minimum and Maximum','The range for the sensitivity to light. A higher ISO is brighter, with more noise.',P(114),['Minimum: 100 (default)','Maximum: 1600 (default for video), 3200 (default for photos)','Values: 100, 200, 400, 800, 1600, 3200, 6400']],
shut:['Shutter','How long the shutter stays open. The default is Auto.',P(115),['Video: Auto, or 1 divided by the frame rate, times 1, 2, 4, 8 or 16','Photo: Auto, 1/125, 1/250, 1/500, 1/1000, 1/2000']],
evc:['EV Comp','Makes the picture brighter or darker, from -2.0 to +2.0. In video it works only when Shutter is on Auto.',P(116)]};
const TT={voice:['Voice Control','Turns the spoken commands on or off, such as "GoPro take a photo".',P(48,65)],beeps:['Camera Beeps','Turns the sounds of the camera on or off. The volume is in Preferences.',P(65,67)],quik:['QuikCapture','On by default. The Shutter button then turns the camera on and records at once.',P(22,23,65)],lock:['Screen Lock','Turns the lock of the touch screen on or off.',P(65)]};
const PL={bin:['Delete','Removes the file from the SD card.',P(53)],slow:['Playback speed','Plays the video in slow motion or at normal speed.',P(53)],scan:['Slider','Scans through your videos, bursts and time lapse photos.',P(53)],vol:['Volume','Sets the playback volume.',P(53)],tag:['HiLight Tag','Adds or removes a HiLight Tag.',P(24,53)],pause:['Pause','Pauses the video. Another button resumes it.',P(53)],sel:['Select files','Tap the files you want, then the bin to delete them together. Tap a file again to take it out of the selection.',P(54)]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k],DRAWN=['capture','modes','list','set','res','clip','clipr','zoom','timer','exp','play','media','dash'];
const SK={'RES | FPS':'res',FOV:'fov','Low Light':'ll',Stabilization:'st',Protune:'pt',SuperPhoto:'sup',RAW:'raw',RES:'tres',Interval:'int'};
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.rear,ratio:1.5,url:p=>MAN+'#page='+p,buttons:[['shutter','Shutter button'],['mode','Mode button'],['hold','Hold Mode 3 s']],
 note:'Practice copy of the screens that the manual shows. The numbers on it (1H:55, 100%, 1440, 60) are the ones in the manual\'s pictures. The background scene is our own drawing.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),
 gestures(S){const s=S.scr;return S.rec||s=='off'?[]:s=='capture'?[['left','Swipe left'],['right','Swipe right'],['down','Swipe down'],['up','Swipe up'],['press','Press and hold']]:s=='modes'?[...(S.fam!='photo'?[['left','Swipe left']]:[]),...(S.fam!='lapse'?[['right','Swipe right']]:[])]:s=='play'?[['left','Swipe left'],['right','Swipe right']]:[]},
 swipe(d){const {S,go,tell}=X,s=S.scr,q=d=='left'?1:d=='right'?-1:0;if(s=='off'||S.rec)return;
  if((s=='capture'||s=='modes')&&q){const n=SCR.FAM[SCR.FAM.indexOf(S.fam)+q];return n?go('modes',{fam:n,clip:0}):tell(['Last mode','There are three capture modes: Time Lapse, Video and Photo.',P(14)])}
  if(s=='capture'){if(d=='down')return go('dash');if(d=='up')return go('play');if(d=='press')return go('exp',{x:0})}
  if(s=='play'&&q)tell(['Next file','Swiping left or right goes through the files on the card.',P(52)])},
 zones(S){const {go,none,tell}=SIM,s=S.scr,{XL,XR,Y1,Y2,CX,LY}=SCR,r=SCR.R,c=(x,y,l,f,q=r)=>[x-q,y-q*1.5,q*2,q*3,l,f],back=(k,l='Back')=>[.02,.03,.17,.21,l,()=>go(k)];
  if(s=='capture'){if(S.rec)return [];const f=S.fam;return [...(f=='video'?[c(XL,Y1,'Short Clips',()=>go('clip'))]:f=='photo'?[c(XL,Y1,'Photo Timer',()=>go('timer'))]:[]),c(XL,Y2,'Capture mode',()=>f=='video'?go('list'):f=='photo'?none(T.pmodes[0],'pmodes'):none(T.lmodes[0],'lmodes')),c(XR,Y2,'Touch Zoom',()=>go('zoom')),[.25,.67,.5,.24,'Capture settings',()=>go('set')]]}
  if(s=='modes')return [c(.496,.467,'Use this mode',()=>go('capture'),.108)];
  if(s=='list')return [[.06,SCR.MR[0],.88,.212,'Video, use this mode',()=>go('capture')],[.06,SCR.MR[1],.88,.212,'Looping',()=>none(T.loop[0],'loop')]];
  if(s=='set')return [back('capture'),...SCR.SET[S.fam].slice(1).map(([n],i)=>[CX[i%3]-.15,LY[i/3|0]-.06,.3,.27,n,()=>{const k=SK[n];if(k=='res')return go('res');if(k=='ll'||k=='st'){S[k]=S[k]?0:1;return tell([get(k,S)[0]+(S[k]?': Auto':': Off'),...get(k,S).slice(1)])}none(get(k,S)[0],k)}])];
  if(s=='res')return [back('set'),c(.87,.135,'Aspect ratio 4:3',()=>tell(['Aspect ratio','Tap this box to switch between 4:3 and 16:9. The manual pictures the 4:3 list only.',P(21,29,92)]),.06),[.1,.42,.35,.31,'1440, the chosen resolution',()=>tell(['Resolution','The blue line shows that the row below holds resolutions. 1440 is chosen.',P(21)])],[.55,.42,.35,.31,'60, the chosen frame rate',()=>tell(['Frame rate','60 frames per second is chosen. Higher values are for fast action and slow motion. The manual does not picture the list of frame rates.',P(21,29,91)])],...['4K 4:3','2.7K 4:3','1440','960'].map((n,i)=>[SCR.RX[i]-.1,.79,.2,.17,n,()=>tell(T.res)])];
  if(s=='clip')return [c(XL,SCR.SL[0],'30 seconds',()=>{go('capture',{clip:30});tell(['Clip of 30 seconds','Press the Shutter button to record it.',P(26,27)])},.06),c(XL,SCR.SL[1],'15 seconds',()=>{go('capture',{clip:15});tell(['Clip of 15 seconds','Press the Shutter button to record it.',P(26,27)])},.06),c(XL,SCR.SL[2],'No clip',()=>go('capture',{clip:0}),.06)];
  if(s=='zoom')return [[.02,.05,.7,.9,'Leave the zoom',()=>go('capture')],[XR-.075,.08,.15,.83,'Zoom slider',()=>tell(['Zoom slider','Slide it to choose how much you zoom. Then tap anywhere to leave.',S.fam=='photo'?P(35):P(28,29)])]];
  if(s=='timer')return [c(XL,SCR.SL[0],'10 seconds',()=>{go('capture',{tm:10});tell(['Timer of 10 seconds','Press the Shutter button to start the countdown.',P(33,34)])},.06),c(XL,SCR.SL[1],'3 seconds',()=>{go('capture',{tm:3});tell(['Timer of 3 seconds','Press the Shutter button to start the countdown.',P(33,34)])},.06),c(XL,SCR.SL[2],'No timer',()=>go('capture',{tm:0}),.06)];
  if(s=='count')return [c(.5,.5,'The camera takes the photo',()=>{go('capture',{fam:'photo',tm:0});tell(['Photo taken','Swipe up to see it.',P(34,52)])},.12)];
  if(s=='exp'){const [a,b]=S.x?SCR.LE:SCR.AE;return [c(XL,Y2,'Cancel',()=>go('capture')),c(XR,Y2,'Confirm',()=>{go('capture');tell(['Exposure Control is on','It turns off when you switch modes or restart the camera. To turn it off yourself, press the screen until a square appears and tap the cross.',P(44,45,46)])}),S.x?c(a,b,'Locked exposure',()=>tell(T.exp(S)),.09):c(a,b,'Brackets, lock the exposure',()=>go('exp',{x:1}),.09)]}
  if(s=='play')return [c(.13,.143,'Media Gallery',()=>go('media')),c(.861,.143,'Volume',()=>tell(PL.vol)),c(.496,.465,'Pause',()=>tell(PL.pause)),...[['bin','Delete'],['slow','Playback speed'],['scan','Slider'],['tag','HiLight Tag']].map(([k,n],i)=>c(SCR.PX[i],Y2,n,()=>tell(PL[k])))];
  if(s=='media')return [back('play'),[.8,.03,.18,.21,'Select files',()=>tell(PL.sel)],...[0,1].map(i=>[i*.502,.265,.49,.53,'Open this file',()=>go('play')])];
  if(s=='dash')return [...SCR.TILES.map(([k,n],i)=>c(SCR.DX[i],.44,n,()=>tell(TT[k]))),[.087,.645,.822,.195,'Preferences',()=>none(T.prefs[0],'prefs')]];
  return []},
 act(a){const {S,go,tell,none}=X;
  if(a=='off'||a=='hold')return go('off',{rec:false,q:0,clip:0,tm:0});
  if(a=='shutter'){if(S.scr=='off'){S.q=1;S.fam='video';return none(T.vrec[0],'vrec',{rec:true})}
   if(S.rec){S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The recording is saved and the camera turns itself off.',P(22)])}return go('capture',{clip:0})}
   if(S.scr=='count')return;if(S.fam=='photo'){if(S.tm)return go('count');go('capture');return tell(['Photo taken','Swipe up to see it.',P(32,52)])}
   if(S.fam=='lapse')return none(T.lrec[0],'lrec',{rec:true});return S.clip?go('clipr',{rec:true}):none(T.vrec[0],'vrec',{rec:true})}
  if(S.scr=='off')return go('capture');
  if(S.rec)return tell(['HiLight Tag added','The Mode button marks this moment, so you can find it again.',P(24)]);if(S.scr=='play')return tell(['HiLight Tag added','The Mode button also adds a tag during playback.',P(24)]);
  if(S.scr=='capture'){go('capture',{fam:SCR.FAM[(SCR.FAM.indexOf(S.fam)+1)%3],clip:0,tm:0});return tell(['Mode button','With the camera on, the Mode button switches between Video, Photo and Time Lapse. The manual does not give the order.',P(14)])}go('capture')},
 goto(a){const {S,go,none,tell}=X,[k,m]=a.split('.');Object.assign(S,{rec:false,q:0,clip:0,tm:0,fam:SCR.FAM.includes(m)?m:['timer','sup','raw','pmodes'].includes(k)?'photo':['tres','int','speed','lrec','lmodes'].includes(k)?'lapse':'video'});
  if(k=='tile'){go('dash');return tell(TT[m])}if(k=='pl'){go('play');return tell(PL[m])}if(k=='exp')return go('exp',{x:m=='lock'?1:0});if(k=='clipr')return go('clipr',{rec:true,clip:15});
  if(k=='ll'||k=='st'){S[k]=1;go('set');return tell(T[k])}
  if(DRAWN.includes(k))return go(k);if(T[k])none(get(k,S)[0],k)}
});
