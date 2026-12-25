/* What the touch screen copy of the GoPro HERO (2018) says and does. P(printed pages) gives the sheets of the PDF. */
const NP='The manual does not picture this screen.',FOVS=['Wide (default): the most of the scene, with a fisheye look','Medium: closer to the center','Narrow: the least of the scene'];
const T={
capture:['Main screen, Video','At the top are the wireless status, the time left on the card and the battery. At the bottom are the camera mode and its settings. The icons at the right are the advanced settings. The manual does not explain the button at the left.',P(14)],
off:['Camera off','Press the Mode button to turn the camera on. With QuikCapture on, the Shutter button turns it on and records at once.',P(12,20)],
modes:['Capture modes','Tap a mode. Swipe up to see the rest of the list: Time Lapse Photo comes after these four.',P(16,17)],
photo:['Photo','One photo of 10 megapixels. Hold the Shutter button for 4 photos per second, up to 30 photos. '+NP,P(42,43),FOVS],
burst:['Burst','10 photos of 10 megapixels in 1 second, for fast action. '+NP,P(44),FOVS],
lapsev:['Time Lapse Video','A video made of one picture every 0.5 seconds, in 1080p and without sound. '+NP,P(45,46),FOVS],
lapsep:['Time Lapse Photo','A series of photos, one every 0.5 seconds. '+NP,P(45,46),FOVS],
res:['Resolution','Tap 1440 or 1080. The camera then returns to the main screen.',P(17,38,40),['1440p: picture shape 4:3, 60 or 30 fps, Wide only','1080p: picture shape 16:9, 60 or 30 fps, Wide, Medium or Narrow']],
fps:['FPS, frames per second','More frames suit fast action and slow motion. '+NP,P(38,40),['60 or 30 (NTSC)','50 or 25 (PAL)']],
fov:['FOV, field of view','How much of the scene you see. The choices depend on the resolution. '+NP,P(39,40),FOVS],
adv:['Advanced settings, Auto Low Light','Tap the round button to turn it on. The camera then lowers the frame rate in dim light. Swipe down to go back to the main screen.',P(17,18,41)],
st:['Video Stabilization','Makes the picture steadier. In Wide, the picture is cropped 10%. '+NP,P(41),['On (default), Off']],
wdr:['Wide Dynamic Range','More detail in dark and bright areas of a photo. For the Photo mode only. '+NP,P(43),['Off (default), On']],
exp:S=>S.x?['Locked exposure','The exposure stays at this level until you cancel it. Tap the check mark at the lower right to confirm.',P(48)]:['Auto exposure','The camera bases the exposure on the area in the brackets. Drag them or tap another area. Tap Auto Exposure to change it to Locked Exposure.',P(47,48)],
rec:['Recording','The camera beeps and the status lights flash. Press the Shutter button to stop. Press the Mode button to add a HiLight Tag. '+NP,P(23,24)],
media:['Your media','Swiping right shows the files on the card. '+NP,P(28,29),['Scroll through the small pictures','Tap a file for full screen','Add a HiLight Tag','Save a video frame as a photo','Swipe down to leave']],
menu:['Connect and Preferences','Swiping down opens these menus. '+NP,P(15,25,36,50,55),['Connect: Wireless Connections, Auto Upload, Name & Password, Reset Connections','Preferences: all camera settings','A button for Voice Control','A button that locks the touch display']],
prefs:['Preferences','Tap a setting, then tap a new option. '+NP,P(50,51,52,53),['Date and time','Beep Volume','LED','Default Mode','Auto Off','Screensaver','Brightness','Auto-Rotation','Language','Video Format','QuikCapture','On Camera Voice Control','HDMI Output','Format SD Card','About This GoPro','Camera Defaults and Factory Reset']]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k],DRAWN=['off','capture','modes','res','adv','exp'],ORDER=['capture','photo','burst','lapsev','lapsep'];
const X=Sim({state:{...structuredClone(SCR.DEF)},draw:(g,w,h,S)=>SCR.rear(g,w,h,S),ratio:1.5,url:p=>MAN+'#page='+p,acts:['sholdoff'],buttons:[['shutter','Shutter button'],['mode','Mode button'],['sholdoff','Hold Shutter 3 s'],['hold','Hold Mode 2 s']],
 note:'Practice copy of the screens that the manual shows. The numbers on it are those in the manual\'s pictures, and they do not change. The background scene is our own drawing.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),
 gestures(S){const s=S.scr;return S.rec||s=='off'?[]:s=='capture'?[['left','Swipe left'],['right','Swipe right'],['down','Swipe down'],['press','Press and hold']]:s=='modes'?[['up','Swipe up']]:s=='adv'||['media','menu','prefs'].includes(S.nk)&&s=='none'?[['down','Swipe down']]:[]},
 swipe(d){const {S,go,none}=X,s=S.scr;if(s=='off'||S.rec)return;
  if(s=='capture'){if(d=='left')return go('adv');if(d=='right')return none(T.media[0],'media');if(d=='down')return none(T.menu[0],'menu');if(d=='press')return go('exp',{x:0})}
  else if(s=='modes'&&d=='up')return none(T.lapsep[0],'lapsep');
  else if(d=='down'&&(s=='adv'||s=='none'))go('capture')},
 zones(S){const {go,none,tell}=SIM,s=S.scr,{RY,BAR,DV,RX}=SCR,no=k=>none(get(k,S)[0],k),E=[...DV,1];
  if(s=='capture')return [[0,BAR,DV[0],1-BAR,'Camera mode',()=>go('modes')],...[['res','Resolution'],['fps','Frames per second'],['fov','Field of view']].map(([k,n],i)=>[E[i],BAR,E[i+1]-E[i],1-BAR,n,()=>k=='res'?go(k):no(k)]),[0,.4,.13,.2,'Button at the left',()=>tell(['Button at the left','The manual shows this button but does not say what it does. To see your files, swipe right.',P(14,15)])],[.87,.34,.13,.32,'Advanced settings',()=>tell(['Advanced settings','These icons stand for Video Stabilization and Auto Low Light. Swipe left to change them.',P(14,15,17,19)])]];
  if(s=='modes')return [['Video',()=>go('capture')],['Photo',()=>no('photo')],['Burst',()=>no('burst')],['Time Lapse Video',()=>no('lapsev')]].map(([n,f],i)=>[0,RY[i],1,.25,n,f]);
  if(s=='res')return ['1440','1080'].map((n,i)=>[RX[i]-.12,.76,.24,.23,n,()=>{go('capture');tell([n+' chosen','The camera returns to the main screen. This copy keeps the numbers of the manual\'s picture.',P(17)])}]);
  if(s=='adv')return [[.42,.7,.16,.28,'Auto Low Light on or off',()=>tell(['Auto Low Light','This button turns the setting on and off. It is on when the camera is new. The manual pictures one state only, and it does not say which.',P(18,41)])],[.32,.72,.1,.2,'The other advanced setting',()=>no('st')]];
  if(s=='exp'){const [a,b]=S.x?SCR.LE:SCR.AE;return [[.02,.83,.16,.17,'Cancel',()=>go('capture')],[.2,.83,.6,.17,S.x?'Locked Exposure':'Auto Exposure, change to locked',()=>S.x?tell(T.exp(S)):go('exp',{x:1})],[.83,.83,.16,.17,'Confirm',()=>{go('capture');tell(['Exposure Control is on','It turns off when you choose another capture mode or restart the camera. To cancel it yourself, press the screen until the square appears and tap the cross.',P(49)])}],[a-.11,b-.165,.22,.33,S.x?'Locked area':'Metering area',()=>tell(T.exp(S))]]}
  return []},
 act(a){const {S,go,tell,none}=X,R=s=>none(T.rec[0],'rec',{rec:true,...s});
  if(a=='off'||a=='hold')return go('off',{rec:false,q:0});
  if(a=='sholdoff'){if(S.scr=='off')return R({q:1});if(S.rec)return;return tell(['Hold the Shutter button','With the camera off, this starts time lapse photos. In the Photo mode it takes 4 photos per second, up to 30.',P(21,42)])}
  if(a=='shutter'){if(S.scr=='off')return R({q:1});
   if(S.rec){S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The recording is saved and the camera turns itself off.',P(20,21)])}return go('capture')}
   if(S.scr=='none'&&['photo','burst'].includes(S.nk))return tell([get(S.nk,S)[0]+' taken','Swipe right on the main screen to see your files.',P(23,28)]);return R({})}
  if(S.scr=='off')return go('capture');
  if(S.rec||S.scr=='none'&&S.nk=='media')return tell(['HiLight Tag added','The Mode button marks a moment while you record or play back a video, so you can find it again.',P(24)]);
  const i=ORDER.indexOf(S.scr=='none'?S.nk:S.scr);if(i<0)return go('capture');const n=ORDER[(i+1)%5];n=='capture'?go(n):none(T[n][0],n);tell(['Mode button: '+(i==4?'Video':T[n][0]),'Each press goes to the next capture mode. This copy follows the order of the map on printed page 19.',P(18,19)])},
 goto(a){const {S,go,none}=X,[k,m]=a.split('.');Object.assign(S,{rec:false,q:0});
  if(k=='exp')return go('exp',{x:m=='lock'?1:0});if(DRAWN.includes(k))return go(k);if(T[k])none(get(k,S)[0],k,{rec:k=='rec'})}
});
