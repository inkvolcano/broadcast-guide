/* What the touch screen copy says and does. P(n) turns a printed page into the sheet of the PDF. */
const MAN='https://static.gopro.com/assets/blta2b8522e5372af40/blt5746f0817192c74e/68d4faef911e5d128655a6a3/LITHERO_UM_en-US_REVA.pdf',P=(...a)=>[...new Set(a.map(n=>(n>>1)+1))];
const RS={video:['4K30/25','1080p30/25 Battery Saver'],slomo:['4K60/50','1080p60/50 Battery Saver'],v43:['UHD 4K, 4:3','1440p, 4:3'],photo:['12 megapixels, 4:3']};
const T={
capture:S=>S.rec?['Recording','The red time shows that the camera is recording. Press the Shutter button to stop.',P(15)]:[{slomo:'Capture screen, Slo-Mo',video:'Capture screen, Video',v43:'Capture screen, 4:3 Video',photo:'Capture screen, Photo'}[S.m],{slomo:'Records at 60 or 50 frames per second, so you can play the video at half speed.',video:'Widescreen video, 16:9. It fills the screen of a TV or phone.',v43:'Taller 4:3 video with a wide view. Good for filming from your own point of view.',photo:'Press the Shutter button for a photo. The manual does not picture this screen, so the number of photos left is not shown here.'}[S.m]+(S.m=='video'||S.m=='slomo'?' Tap the name at the bottom to change the setting.':''),P(14,18,19),RS[S.m]],
off:['Camera off','Press the Power/Mode button to turn the camera on. The Shutter button turns it on and records at once.',P(12,16)],
modes:['Changing the capture mode','Swipe left or right until you see the mode you want, then press the Shutter button. The Power/Mode button also changes the mode.',P(17)],
dash:['Dashboard','Blue is on. Swipe right for the SD card, left for devices and Preferences. The cross closes it.',P(36)],
sd:['SD card status','Blue is already in the GoPro cloud, white is not, gray is other data. Below it: Manage SD Card and cloud upload.',P(37,38)],
dev:['Devices and Preferences','Connect another device, or open Preferences.',P(39)],
play:['Playback','Your last shot. Swipe left or right for the other files. Swipe down to go back.',P(26)],
set:S=>['Setting of '+SCR.NAME[S.m],'Tapping the name swaps between these two. Battery Saver uses a lower resolution, so you can record longer.',P(19),RS[S.m]],
sdm:['Manage SD Card','Deletes media by hand. The camera always asks first.',P(34,38),['Only the media that is already in the GoPro cloud','All media, in the cloud or not','Other data on the card']],
cloud:['Cloud upload','What this button does depends on the camera.',P(38),['Setup Auto Upload: not set up yet','Start Upload: there is new media on the card','Cloud Upload, in gray: nothing to upload, or no network']],
pair:['Connect Device','The camera looks for devices, such as the Waterproof Shutter Remote. Put the other device in pairing mode first.',P(29)],
prefs:['Preferences','The manual describes these groups. Each setting is explained in the list on this page.',P(40,41,42,43,44),['Auto Upload, after you have set it up','Connections','General','Voice Control','Display','Regional','Date/Time','Camera Info','Regulatory','Reset']]};
const TT={lock:['Screen Lock','Turns the lock of the touch screen on or off.',P(36)],orient:['Orientation Lock','Turn the camera the way you want it, then tap this button. The screen stays in that position.',P(25,36)],voice:['Voice Control','Turns the spoken commands on or off, such as "GoPro, capture".',P(22,36)],beeps:['Camera Beeps','Turns the sounds of the camera on or off. The volume is in Preferences.',P(36,41)],leds:['LEDs On/Off','Turns the LEDs on or off.',P(36)],saver:['Screen Saver','Turns the screen saver on or off. The time is in Preferences.',P(36,42)]};
const PL={bin:['Delete','Removes the file from the SD card.',P(26)],vol:['Volume','Sets the playback volume.',P(26)]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k];
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.rear,ratio:1.3,url:p=>MAN+'#page='+p,buttons:[['shutter','Shutter button'],['mode','Power/Mode button'],['hold','Hold Mode 3 s']],
 note:'Practice copy of the screens that the manual shows. The numbers on it (9H:59, 100%, 64.4 GB) are the ones in the manual\'s pictures. The background scene is our own drawing.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),
 gestures(S){const s=S.scr;return S.rec||s=='off'?[]:s=='capture'?[['left','Swipe left'],['right','Swipe right'],['down','Swipe down'],['up','Swipe up']]:s=='modes'?[...(S.m!='photo'?[['left','Swipe left']]:[]),...(S.m!='slomo'?[['right','Swipe right']]:[])]:['dash','sd','dev'].includes(s)?[...(s!='dev'?[['left','Swipe left']]:[]),...(s!='sd'?[['right','Swipe right']]:[]),['up','Swipe up']]:s=='play'?[['left','Swipe left'],['right','Swipe right'],['down','Swipe down']]:[]},
 swipe(d){const {S,go,tell}=X,s=S.scr,p=['sd','dash','dev'],q=d=='left'?1:d=='right'?-1:0;if(s=='off'||S.rec)return;
  if((s=='capture'||s=='modes')&&q){const n=SCR.M[SCR.M.indexOf(S.m)+q];return n?go('modes',{m:n}):tell(['Last mode','There are four modes: Slo-Mo, Video, 4:3 Video and Photo.',P(18)])}
  if(s=='capture')return d=='down'?go('dash'):d=='up'?go('play',{pause:1}):0;
  if(p.includes(s)){if(d=='up')return go('capture');if(q&&p[p.indexOf(s)+q])return go(p[p.indexOf(s)+q])}
  if(s=='play'){if(d=='down')return go('capture');if(q)tell(['Next file','Swiping left or right goes through the files on the card.',P(26)])}},
 zones(S){const {go,none,tell}=SIM,s=S.scr,N=k=>()=>none(get(k,S)[0],k),i=SCR.M.indexOf(S.m),x=[.02,.02,.17,.22,'Close',()=>go('capture')];
  if(s=='capture')return S.rec?[]:[...(i?[[.02,.86,.27,.14,SCR.NAME[SCR.M[i-1]],()=>go('modes',{m:SCR.M[i-1]})]]:[]),...(['video','slomo'].includes(S.m)?[[.33,.86,.34,.14,'Change the setting of '+SCR.NAME[S.m],N('set')]]:[]),...(i<3?[[.72,.86,.27,.14,SCR.NAME[SCR.M[i+1]],()=>go('modes',{m:SCR.M[i+1]})]]:[])];
  if(s=='modes')return [[.375,.25,.25,.33,'Use this mode',()=>go('capture')]];
  if(s=='play')return [[0,0,.13,.15,'Delete',()=>tell(PL.bin)],[.87,0,.13,.15,'Volume',()=>tell(PL.vol)],[.4,.37,.2,.26,S.pause?'Pause':'Resume',()=>{go('play',{pause:S.pause?0:1});tell(S.pause?['Playing','The blue bar shows how far the video is.',P(26)]:['Paused','Tap again to go on.',P(26)])}]];
  if(s=='dash')return [x,...SCR.TILES.map(([k,n],i)=>[...SCR.tile(i),n+(S.dash[k]?', on':', off'),()=>{S.dash[k]=!S.dash[k];tell(TT[k])}])];
  if(s=='sd')return [x,[.052,.605,.435,.295,'Manage SD Card',N('sdm')],[.515,.605,.437,.295,'Cloud upload',N('cloud')]];
  if(s=='dev')return [x,[.052,.27,.9,.295,'Connect Device',N('pair')],[.052,.605,.9,.295,'Preferences',N('prefs')]];
  return []},
 act(a){const {S,go,tell}=X;
  if(a=='off'||a=='hold')return go('off',{rec:false,q:0});
  if(a=='shutter'){if(S.scr=='off'){S.q=1;return go('capture',{rec:true,m:S.m=='photo'?'video':S.m})}
   if(S.rec){S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The recording is saved and the camera turns itself off.',P(16)])}return go('capture')}
   if(S.m=='photo'){go('capture');return tell(['Photo taken','Swipe up to see it.',P(13,15)])}return go('capture',{rec:true})}
  if(S.scr=='off')return go('capture');if(S.rec)return tell(['Power/Mode button','The manual does not say what this button does during a recording. The Shutter button stops it.',P(15)]);
  if(S.scr=='capture')return go('modes',{m:SCR.M[(SCR.M.indexOf(S.m)+1)%4]});go('capture')},
 goto(a){const {S,go,none,tell}=X,[k,m]=a.split('.');S.rec=false;if(SCR.M.includes(m))S.m=m;else if(k=='set')S.m='video';
  if(k=='tile'){go('dash');return tell(TT[m])}if(k=='pl'){go('play');return tell(PL[m])}if(['capture','modes','dash','sd','dev','play'].includes(k))return go(k);if(T[k])none(get(k,S)[0],k)}
});
