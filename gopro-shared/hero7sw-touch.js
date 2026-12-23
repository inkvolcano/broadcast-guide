/* What the touch screen copy of the HERO7 Silver and HERO7 White says and does.
   Q(pages in the Silver manual, pages in the White manual) gives the pages of the PDF of this camera. */
const A=SCR.A,Q=(a,b)=>PG(A?a:b),NP='The manual does not picture this screen.',ON='The manual does not show what the button looks like when it is on.';
const T={
capture:S=>({video:['Capture screen, Video','At the top are the recording time left on the card, the capture mode and the battery. The round buttons are '+(A?'4K, short clips, slow motion and Touch Zoom.':'short clips, slow motion and Touch Zoom.'),Q([13,15,16,17,19,20],[13,15,16,18,19])],photo:['Capture screen, Photo','The round buttons are burst, photo timer and Touch Zoom. Press the Shutter button for a photo.',Q([23,24,25,27],[22,23,24,26])],lapse:['Capture screen, Time Lapse','The camera takes a frame every 0.5 seconds. The video plays 15 times faster than normal.',Q([29,30],[27,28])]}[S.fam]),
off:['Camera off','Press the Mode button to turn the camera on. With QuikCapture on, the Shutter button turns it on and records at once.',Q([10,21],[10,20])],
modes:['Changing the capture mode','Swipe left or right for the next mode. There are three: Time Lapse Video, Video and Photo.',Q([11,14],[11,14])],
clipr:['Recording a short clip','The red border shows how much time is left. The camera stops by itself. You can also stop it with the Shutter button.',Q([17],[17])],
vrec:['Recording','Press the Shutter button to stop. Press the Mode button to add a HiLight Tag. The screen goes to sleep after 1 minute; tap it to wake it up. The manual pictures the recording screen for short clips only.',Q([15,16,22],[15,16,21])],
lrec:['Recording a time lapse','Press the Shutter button to stop. '+NP,Q([29],[27])],
zoom:S=>['Touch Zoom','Use the slider to zoom. Tap anywhere to leave it. The zoom stays until you change it, switch modes or turn the camera off.'+(S.fam=='video'?' You can also change it while recording.':''),{video:Q([20,21],[19]),photo:Q([27],[26]),lapse:Q([30],[28])}[S.fam]],
timer:['Photo Timer','Choose 3 seconds for a selfie or 10 seconds for a group. Then press the Shutter button. The timer stays on until you tap it off.',Q([25,26],[24,25])],
count:['Countdown','The camera beeps and the front status light blinks, faster and faster until it takes the photo.',Q([26],[25])],
exp:S=>S.x?['Locked exposure','The exposure stays as it is until you cancel it. The check mark confirms, the cross cancels.',Q([32,33],[30,31])]:['Auto exposure','The exposure follows the area in the brackets. Drag them to another area, or tap inside them to lock the exposure.',Q([31,32],[29,30])],
play:['Playback','Your last shot. Swipe left or right for the other files.',Q([38,39],[37,38])],
media:['Media Gallery','Everything on the card. Swipe up for more. Tap a file to see it full screen.',Q([40],[39])],
dash:['Dashboard','The four round buttons turn functions on and off. The icons at the top show '+(A?'GPS, ':'')+'the GoPro app and Auto Upload: white is on, gray is off.',Q([48,49],[47,48])],
prefs:['Preferences','The manual describes these groups in words. '+NP,Q([50,51,52,53],[49,50,51,52]),['Connections','Defaults: capture mode, clip length, video resolution','General','Voice Control','Touch Screen','Regional','About','Reset','GoPro Plus, after you have signed up']],
defs:['Defaults','Preferences > Defaults. '+NP,Q([15,18,50],[15,17,49]),['Mode: the capture mode after you turn the camera on','Clip Length: 15 seconds (default) or 30','Video Resolution: 1440p (default) or 1080p']]};
const TT={voice:['Voice Control','Turns Voice Control on or off. The icon has a small cross when it is off.',Q([34,48],[32,47])],beeps:['Camera Beeps','Turns the beeps on or off. Set the volume in Preferences > General > Beep Volume.',Q([48,51],[47,49])],quik:['QuikCapture','Turns QuikCapture on or off. It is on when the camera is new.',Q([21,48],[20,47])],lock:['Screen Lock','Locks or unlocks the touch screen.',Q([48],[47])]};
const PL={bin:['Delete','Deletes this file from the card.',Q([38],[37])],gauge:['Playback speed','Slow motion or normal speed.',Q([38],[37])],scan:['Slider','Goes through a video, burst or time lapse.',Q([38],[37])],tag:['HiLight Tag','Adds or removes a HiLight Tag.',Q([38],[37])],vol:['Volume','The volume of the playback.',Q([39],[38])],pause:['Pause','Stops the playback. A play button starts it again.',Q([38],[37])],sel:['Select files','Tap the files to delete, then tap the delete button.',Q([41],[40])]};
const OPT={'4k':['4K','Turns 4K on. It uses more power and more space on the card. '+ON,Q([16],[])],clip:['Short clip','The camera now stops by itself after 15 seconds. Press the Shutter button to start. Change it to 30 seconds in Preferences > Defaults > Clip Length. '+ON,Q([17,18],[16,17])],snail:['Slow motion','Records 60 frames per second, to play back at half speed. '+(A?'4K turns off by itself. ':'')+ON,Q([19],[18])],stackp:['Burst','15 photos in 1 second when you press the Shutter button. '+ON,Q([24],[23])]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k],DRAWN=['off','capture','modes','clipr','zoom','timer','count','exp','play','media','dash'];
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.rear,ratio:1.5,url:p=>MAN+'#page='+p,buttons:[['shutter','Shutter button'],['mode','Mode button'],['hold','Hold Mode 3 s']],
 note:'Practice copy of the screens that the manual shows. The numbers on it (1H:36, 999+, 100%) are the ones in the manual\'s pictures. The background scene is our own drawing.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),
 gestures(S){const s=S.scr;return S.rec||s=='off'?[]:s=='capture'||s=='modes'?[...(S.fam!='photo'?[['left','Next mode at the right']]:[]),...(S.fam!='lapse'?[['right','Next mode at the left']]:[]),...(s=='capture'?[['down','Swipe down'],['up','Swipe up'],['press','Press and hold']]:[])]:s=='play'?[['left','Swipe left'],['right','Swipe right']]:[]},
 swipe(d){const {S,go,tell}=X,s=S.scr,q=d=='left'?1:d=='right'?-1:0;if(s=='off'||S.rec)return;
  if((s=='capture'||s=='modes')&&q){const n=SCR.FAM[SCR.FAM.indexOf(S.fam)+q];return n?go(n=='video'?'modes':'capture',{fam:n,clip:0}):tell(['Last mode','There are three capture modes: Time Lapse Video, Video and Photo.',Q([11],[11])])}
  if(s=='capture'){if(d=='down')return go('dash');if(d=='up')return go('play');if(d=='press')return go('exp',{x:0})}
  if(s=='play'&&q)tell(['Next file','Swiping left or right goes through the files on the card.',Q([38],[37])])},
 zones(S){const {go,none,tell}=SIM,s=S.scr,{XL,XR,Y2,BY,TX}=SCR,r=SCR.R,c=(x,y,l,f,q=r)=>[x-q,y-q*1.5,q*2,q*3,l,f],back=k=>[.02,.03,.17,.21,'Back',()=>go(k)];
  const act={zoom:()=>go('zoom'),timer:()=>go('timer'),clip:()=>{S.clip=15;tell(OPT.clip)}},NM={'4k':'4K',clip:'Short clip',snail:'Slow motion',zoom:'Touch Zoom',stackp:'Burst',timer:'Photo timer'};
  if(s=='capture')return S.rec?[]:SCR.B7[S.fam].map(([n,x])=>c(x,BY,NM[n],act[n]||(()=>{if(n=='snail'||n=='4k')S.clip=S.clip;tell(n=='4k'&&S.fam=='lapse'?['4K time lapse','Records the time lapse video in 4K. Touch Zoom then turns off by itself. '+ON,Q([30],[])]:OPT[n])})));
  if(s=='modes')return [c(.496,.467,'Use this mode',()=>go('capture'),.108)];
  if(s=='clipr')return [c(.866,BY,'Touch Zoom',()=>tell(['Touch Zoom while recording','You can also change the zoom while you record.',Q([20],[19])]))];
  if(s=='zoom')return [[.02,.05,.7,.9,'Leave the zoom',()=>go('capture')],[XR-.075,.08,.15,.83,'Zoom slider',()=>tell(['Zoom slider','Slide it to choose how much you zoom. Then tap anywhere to leave.'+(S.fam=='video'?(A?' 4K and slow motion turn off':' Slow motion turns off')+' when you zoom.':''),T.zoom(S)[2]])]];
  if(s=='timer')return [['10 seconds',10],['3 seconds',3],['No timer',0]].map(([n,t],i)=>c(TX,SCR.SL[i],n,()=>{go('capture',{tm:t});if(t)tell(['Timer of '+t+' seconds','Press the Shutter button to start the countdown.',Q([25,26],[24,25])])},.06));
  if(s=='count')return [c(.5,.5,'The camera takes the photo',()=>{go('capture',{fam:'photo'});tell(['Photo taken','Swipe up to see it. The timer stays on until you tap it off.',Q([26,38],[25,37])])},.12)];
  if(s=='exp'){const [a,b]=S.x?SCR.LE:SCR.AE;return [c(XL,Y2,'Cancel',()=>go('capture')),c(XR,Y2,'Confirm',()=>{go('capture');tell(['Exposure Control is on','It turns off when you switch modes or restart the camera. To turn it off yourself, press the screen until a square appears and tap the cross.',Q([31,33],[29,31])])}),S.x?c(a,b,'Locked exposure',()=>tell(T.exp(S)),.09):c(a,b,'Brackets, lock the exposure',()=>go('exp',{x:1}),.09)]}
  if(s=='play')return [c(.13,.143,'Media Gallery',()=>go('media')),c(.861,.143,'Volume',()=>tell(PL.vol)),c(.496,.465,'Pause',()=>tell(PL.pause)),...[['bin','Delete'],['gauge','Playback speed'],['scan','Slider'],['tag','HiLight Tag']].map(([k,n],i)=>c(SCR.PX[i],BY,n,()=>tell(PL[k])))];
  if(s=='media')return [back('play'),[.8,.03,.18,.21,'Select files',()=>tell(PL.sel)],...[0,1].map(i=>[i*.502,.265,.49,.53,'Open this file',()=>go('play')])];
  if(s=='dash')return [...SCR.TILES.map(([k,n],i)=>c(SCR.DX[i],.44,n,()=>tell(TT[k]))),[.087,.645,.822,.195,'Preferences',()=>none(T.prefs[0],'prefs')]];
  return []},
 act(a){const {S,go,tell,none}=X;
  if(a=='off'||a=='hold')return go('off',{rec:false,q:0,clip:0,tm:0});
  if(a=='shutter'){if(S.scr=='off'){S.q=1;S.fam='video';return none(T.vrec[0],'vrec',{rec:true})}
   if(S.rec){S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The recording is saved and the camera turns itself off.',Q([21],[20])])}return go('capture',{clip:0})}
   if(S.scr=='count')return;if(S.fam=='photo'){if(S.tm)return go('count');go('capture');return tell(['Photo taken','Swipe up to see it.',Q([23,38],[22,37])])}
   if(S.fam=='lapse')return none(T.lrec[0],'lrec',{rec:true});return S.clip?go('clipr',{rec:true}):none(T.vrec[0],'vrec',{rec:true})}
  if(S.scr=='off')return go('capture');
  if(S.rec)return tell(['HiLight Tag added','The Mode button marks this moment, so you can find it again.',Q([22],[21])]);if(S.scr=='play')return tell(['HiLight Tag added','The Mode button also adds a tag during playback.',Q([22],[21])]);
  if(S.scr=='capture'){go('capture',{fam:SCR.FAM[(SCR.FAM.indexOf(S.fam)+1)%3],clip:0});return tell(['Mode button','With the camera on, the Mode button switches between Video, Photo and Time Lapse Video. The manual does not give the order.',Q([11],[11])])}go('capture')},
 goto(a){const {S,go,none,tell}=X,[k,m]=a.split('.');Object.assign(S,{rec:false,q:0,clip:0,tm:0,fam:SCR.FAM.includes(m)?m:k=='timer'||m=='stackp'?'photo':k=='lrec'?'lapse':'video'});
  if(k=='tile'){go('dash');return tell(TT[m])}if(k=='pl'){go('play');return tell(PL[m])}if(k=='opt'){go('capture',{clip:m=='clip'?15:0});return tell(OPT[m])}if(k=='exp')return go('exp',{x:m=='lock'?1:0});if(k=='clipr')return go('clipr',{rec:true,clip:15});
  if(DRAWN.includes(k))return go(k);if(T[k])none(get(k,S)[0],k,{rec:/rec$/.test(k)})}
});
