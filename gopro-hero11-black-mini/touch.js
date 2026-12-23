/* What the status screen copy says and does. P(n) turns a printed page into the sheet of the PDF. */
const MAN='https://www.lensrentals.com/product-assets/27f43d6a-e37f-4cc4-84e4-981274f3d132/HERO11Black-Mini_UM_en-US_REVC.pdf',P=(...a)=>[...new Set(a.map(n=>(n>>1)+1))];
const NM=['Video','Max Lens Video','TimeWarp','Max Lens TimeWarp','Star Trails','Light Painting','Vehicle Light Trails','Time Lapse','Night Lapse'];
const WHAT=['Normal video. This is the mode the camera starts with.','Video with the Max Lens Mod on the camera. Without it the picture is distorted.','Speeds up time while you move. The camera stabilizes it.','TimeWarp with the Max Lens Mod on the camera. Without it the picture is distorted.','Trails of light from the stars. Put the camera on a tripod.','Brush strokes with a moving light. Put the camera on a tripod.','Trails of light from passing cars. Put the camera on a tripod.','One frame at a fixed interval, with a camera that stands still.','A time lapse for the dark. The camera sets the shutter by itself. Not for a camera that moves.'];
const PMODE=[[22],[22],[22],[22],[23],[23],[23],[23],[23]];
/* the settings of each mode, in the order of the manual */
const STEPS=[['aspect','res','lens','fps'],['aspect','res','lens','fps','lock'],['aspect','res','lens','speed'],['aspect','res','lens','speed','lock'],...Array(3).fill(['aspect','res','trail','shut']),['aspect','res','lens','intv'],['aspect','res','lens','shut','intn']];
const T={
off:['Camera off','Press Status/Pair to turn the camera on. Hold it for 3 seconds to turn it on in pairing mode. The Shutter button turns it on and records at once.',P(17,20)],
capture:['Capture screen','Time left on the card, the battery, and the mode with its settings. Press the Shutter button to record. Press Status/Pair for the settings.',P(19,59)],
capo:S=>['Capture screen, '+NM[S.m],'The camera is ready to record in this mode. The manual pictures the capture screen in Video only.',P(19)],
rec:['Recording','The screen shows the recording time. Press the Shutter button to stop. Press Status/Pair to add a HiLight Tag.',P(19,30)],
menu:S=>[['Settings','The capture mode and its settings.',P(59,60)],['Beeps','Turns the sounds of the camera on or off.',P(21,63)],['Pair','Connects the camera to the GoPro Quik app or another device.',P(14,63)],['Format SD','Erases the SD card.',P(9,63)],['Factory Reset','Puts all settings back and clears the connections. Files on the SD card stay.',P(45,63)],['About','Shows the software version and serial number.',P(16,63)]].map(t=>[t[0],t[1]+' Press the Shutter button to open it, or Status/Pair for the next one.',t[2]])[S.i],
mode:S=>['Mode: '+NM[S.m],WHAT[S.m]+' Status/Pair shows the next mode, the Shutter button locks it in.',P(...PMODE[S.m],59,60)],
aspect:S=>['Aspect ratio '+SCR.ASP[S.a],['Widescreen, for TVs and editing programs.','Taller: shows more of the scene.','The tallest and widest view, for zooming in and cropping later.'][S.a]+' Status/Pair shows the next one, the Shutter button locks it in.',P(61,62,68),['16:9','4:3','8:7']],
res:['Resolution','The detail of the video. Only sizes that fit the aspect ratio are offered. The manual pictures 5.3K only.',P(61,64,65),['5.3K','4K','2.7K','1080p']],
lens:['Lens','How wide the picture is. Which lenses you can pick depends on resolution and frame rate. The manual pictures WIDE only.',P(61,69),['HyperView, 12 mm: the widest, with a fisheye effect','SuperView, 16 mm','Wide, 16-34 mm','Linear, 19-39 mm: no fisheye effect','Linear + Horizon Lock or Leveling, 19-33 mm: also keeps the horizon level']],
fps:['Frames per second','Higher values are for fast action and slow motion. The manual pictures 60 only.',P(61,66,70,71,72),['240 or 200: 2.7K and 1080p, 16:9','120 or 100: 4K, 2.7K, 1080p','60 or 50','30 or 25','24']],
lock:['Horizon Lock','Keeps the picture level, even if the camera turns. For Max Lens Video and Max Lens TimeWarp.',P(27,61)],
speed:['Speed','How much faster the video plays.',P(26,76),['Auto (default)','2x or 5x for short activities','10x, 15x or 30x for longer ones']],
trail:['Trail Length','The length of the light trails.',P(26,61),['Max','Long','Short']],
shut:S=>['Shutter','How long the shutter stays open. Choose a longer time for a darker scene.',P(26,80),S.m==5?['0.5, 1 or 2 seconds']:S.m==8?['Auto','2, 5, 10, 15, 20 or 30 seconds']:['0.5, 1, 2, 5, 10 or 30 seconds']],
intv:['Interval','How often the camera takes a frame.',P(26,78),['0.5 (default), 1, 2, 5, 10, 30 or 60 seconds','2, 5 or 30 minutes','1 hour']],
intn:['Interval, Night Lapse','How often the camera takes a shot.',P(27,81),['Auto (default): follows the shutter','4, 5, 10, 15, 20, 30 or 60 seconds','2, 5, 30 or 60 minutes']],
beeps:['Beeps','Status/Pair switches between Beeps On and Beeps Off. The Shutter button locks it in. You set the volume in the app.',P(21)],
pairing:['Pairing mode','The camera waits for the app or another device. Pressing any button stops it.',P(14)],
fmt:['Format SD','The camera shows a cross and a check mark. Status/Pair goes from the cross to the check mark. The Shutter button confirms. With the cross you go back.',P(9),['This erases everything on the card']],
fac:['Factory Reset','The camera shows a cross and a check mark. Status/Pair goes from the cross to the check mark. The Shutter button confirms. With the cross you go back.',P(45)],
about:['About','The software version and serial number. Press the Shutter button to go back to the capture screen.',P(16)],
lang:['First setup: language','Press Status/Pair until you see your language, then press the Shutter button. The manual pictures English only.',P(12)],
eng:S=>['First setup: confirm the language',(S.y?'The check mark is chosen. Press the Shutter button to confirm.':'The cross is chosen. Press Status/Pair to go to the check mark. The Shutter button goes back.'),P(12,13)],
terms:S=>['First setup: terms of use',(S.y?'Press the Shutter button to agree.':'With the cross chosen, the Shutter button goes back.')+' The text on the first line is longer than the screen.',P(13)],
agree:['First setup: terms of use','You must agree to the terms to use the camera. Press the Shutter button.',P(13)],
app:['First setup: the app','Start the GoPro Quik app on your phone and follow the steps there. The screen also shows this in moving text.',P(13)],
upgrade:['Message: SD card rating','The card is slower than V30 or UHS-3, or has worn out. Press the Shutter button for the check mark.',P(44)]};
const get=(k,S)=>typeof T[k]=='function'?T[k](S):T[k];
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.top,ratio:2,url:p=>MAN+'#page='+p,buttons:[['shutter','Shutter button'],['mode','Status/Pair button'],['hold','Hold Status/Pair 3 s']],
 note:'Practice copy of the status screens that the manual shows. The numbers on it (1H:59, 4K 60 SV) are the ones in the manual\'s pictures and do not change with your choices.',
 text:S=>S.scr=='none'?get(S.nk,S):get(S.scr,S),gestures:()=>[],swipe(){},zones:()=>[],
 act(a){const {S,go,none,tell}=X,s=S.scr=='none'?S.nk:S.scr,N=k=>none(get(k,S)[0],k),home=()=>{S.rec=false;return S.m?N('capo'):go('capture')},step=k=>['aspect','res','lens','fps'].includes(k)?go(k):N(k),next=()=>{const L=STEPS[S.m],j=L.indexOf(s)+1;return j<L.length?step(L[j]):home()};
  if(a=='off')return go('off',{rec:false,q:0});
  if(s=='off'){if(a=='hold')return N('pairing');if(a=='shutter'){S.q=1;S.rec=true;return N('rec')}return home()}
  if(a=='hold')return go('off',{rec:false,q:0});
  const sh=a=='shutter';
  if(s=='rec'){if(!sh)return tell(['HiLight Tag added','It marks this moment, so that you and the app can find it. You cannot remove a tag.',P(30)]);S.rec=false;if(S.q){S.q=0;go('off');return tell(['QuikCapture stopped','The video is saved and the camera turns itself off.',P(20)])}return home()}
  if(s=='capture'||s=='capo'){if(sh){S.rec=true;S.q=0;return N('rec')}return go('menu',{i:0})}
  if(s=='menu'){if(!sh){const e=S.i==5;go('menu',{i:(S.i+1)%6});return e&&tell(['Back to Settings','The manual does not say what comes after About. This copy starts again.',P(63)])}return S.i?N(['','beeps','pairing','fmt','fac','about'][S.i]):go('mode')}
  if(s=='mode')return sh?go('aspect'):go('mode',{m:(S.m+1)%9});
  if(s=='aspect')return sh?next():go('aspect',{a:(S.a+1)%3});
  if(STEPS[S.m].includes(s)){if(sh)return next();const t=get(s,S);return tell(['Other options','Status/Pair shows the next option. The manual does not picture them, so this copy does not change.',t[2],t[3]])}
  if(s=='lang')return sh?go('eng',{y:0}):0;if(s=='eng')return sh?go(S.y?'terms':'lang',{y:S.y?1:0}):go('eng',{y:S.y?0:1});if(s=='terms')return sh?(S.y?N('app'):go('agree')):go('terms',{y:S.y?0:1});if(s=='agree')return sh?go('terms',{y:1}):0;
  if((s=='beeps'||s=='fmt'||s=='fac')&&!sh)return;home()},
 goto(a){const {S,go,none}=X,[k,m]=a.split('.');S.rec=k=='rec';if(k=='menu')return go('menu',{i:+m||0});if(k=='mode_')return go('mode',{m:+m||0});if(k=='capture')S.m=0;if(k=='shut'&&m)S.m=+m;if(['aspect','res','lens','fps'].includes(k))S.m=0;
  const own={lock:1,speed:2,trail:4,intv:7,intn:8,shut:4};if(k in own&&!STEPS[S.m].includes(k))S.m=own[k];if(['capture','aspect','res','lens','fps','lang','eng','terms','agree','upgrade'].includes(k))return go(k);if(T[k])none(get(k,S)[0],k)}
});
