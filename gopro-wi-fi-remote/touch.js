/* What the working copy of the remote's screen says and does */
const MODE=['mdef','mvideo','mphoto','mburst','mlapse'],SYM=' This is the symbol from the manual. The manual does not show the rest of this screen.',
T={off:['Remote off','Press the Power/Mode button to turn the remote on.',[3,8]],
batt:['Battery level','The remote shows its own battery level while it turns on and while it charges. After that it shows the cameras.',[3]],
one:['Connected to one camera','The remote shows the same as the status screen of the camera. This is the example in the manual.',[4]],
five:['Connected to several cameras','The remote shows how many cameras are connected, the mode and the battery. This is the example in the manual, with 5 cameras.',[4]],
mdef:['Default modes','Sets every camera to the mode it starts in.'+SYM,[4]],mvideo:['Video mode','Sets all cameras to video.'+SYM,[4]],mphoto:['Photo mode','Sets all cameras to photo.'+SYM,[4]],mburst:['Burst mode','Sets all cameras to burst.'+SYM,[4]],mlapse:['Time Lapse mode','Sets all cameras to time lapse.'+SYM,[4]],
conn:['Connecting','The remote looks for a camera that is also in connection mode. Let go of the Shutter/Select button when you see this screen.',[10,12]],
ok:['Connected','You see this screen on the camera and on the remote.',[10,12]],more:['Connect another camera?','Press the Shutter/Select button for YES and put the next camera in connection mode. Otherwise choose NO.',[10,12]],
fail:['Not connected','The connection did not work. Repeat the steps.',[10,12]]};
const X=Sim({state:{scr:'off',n:1},ratio:.8,url:p=>MAN+'#page='+p,draw:RLCD,buttons:[['power','Power/Mode'],['shutter','Shutter/Select'],['pair','Hold Shutter/Select and press Power/Mode']],acts:['pair'],
 note:'Practice copy of the pictures in the manual. The example with 5 cameras uses the mode list of the HERO3 Silver. Other cameras have another list.',
 text:S=>T[S.scr],swipe(k){const q={n1:'one',n5:'five',ok:'ok',bad:'fail',more:'more',no:'one'}[k];if(q)X.go(q)},zones:()=>[],gestures:S=>S.scr=='batt'||S.scr=='one'||S.scr=='five'||MODE.includes(S.scr)?[['n1','With one camera'],['n5','With 5 cameras']]:S.scr=='conn'?[['ok','A camera is found'],['bad','No camera is found']]:S.scr=='ok'?[['more','Go on']]:S.scr=='more'?[['no','Choose NO']]:[],
 act(a){const S=X.S,s=S.scr;
  if(a=='off')return X.go('off');
  if(a=='pair')return s=='off'?X.go('conn'):X.tell(['Turn the remote off first','The remote only goes into connection mode when you turn it on while you hold the Shutter/Select button.',[8,10,12]]);
  if(a=='power'){if(s=='off')return X.go('batt');if(s=='one')return X.tell(['Next mode','The remote works like the buttons on the camera, so the camera goes to its next mode. The screens then depend on the camera.',[4]]);
   if(s=='five'||MODE.includes(s))return X.go(MODE[(MODE.indexOf(s)+1)%MODE.length]);if(s=='more')return X.tell(['Choose YES or NO','The manual does not say which button goes to NO.',[10]]);if(s=='fail')return X.tell(T.fail);return X.tell(T[s])}
  if(a=='shutter'){if(s=='off')return X.tell(T.off);if(s=='more')return X.go('conn');if(s=='one'||s=='five')return X.tell(['Start or stop','Starts or stops recording on '+(s=='one'?'the camera':'all connected cameras')+'. The manual does not show the screen while recording.',[4]]);return X.tell(T[s])}},
 goto(a){if(T[a])X.go(a)}});
