/* What the working copy of the status screen does. pic = the picture from the manual */
const MODES=[['video','vid','Video',12,'Press Shutter/Select to start recording. The screen shows the resolution, the field of view (W is wide), the number of videos and the time left.'],['photo','pho','Photo',13,'Press Shutter/Select to take a photo. The screen shows the photo size, the number of photos and how many still fit.'],['burst','bur','Burst',14,'Press Shutter/Select to take 10 photos in 1 second.'],['tl','lap','Time Lapse',15,'Press Shutter/Select to start taking photos and again to stop.'],['timer','tim','Self Timer',16,'Press Shutter/Select. The camera takes a photo after 10 seconds. Press again to stop the countdown.']],
 V0={};for(const m of [...MAIN,...MORE])V0[m[0]]=DF(m);
const X=Sim({state:{scr:'off',m:0,l:'main',i:0,h:0,v:{...V0},rec:false},ratio:.8,url:PG,draw:H2LCD,acts:['holds'],buttons:[['power','Power/Mode'],['off','Hold Power/Mode'],['shutter','Shutter/Select'],['holds','Hold Shutter/Select']],zones:()=>[],swipe(){},gestures:()=>[],
 note:'Practice copy with the pictures from the manual. The numbers on the screens are those of the pictures and do not change. The manual shows a setting only as a symbol, so the list of choices stands below the screen.',
 text(S){const L=S.l=='main'?MAIN:MORE,m=L[S.i];
  if(S.scr=='off')return ['Camera off','Press Power/Mode to turn the camera on. The red light flashes 3 times and the camera beeps 3 times.',[10]];
  if(S.scr=='mode'){const q=MODES[S.m];return S.rec?[S.m?'Taking photos':'Recording','The red lights flash. Press Shutter/Select to stop.',[q[3]]]:[q[2],q[4],[q[3]]]}
  if(S.scr=='set')return ['Settings','Press Shutter/Select to open the settings, or Power/Mode to go to the next mode.',[17]];
  if(S.scr=='item'){const o=OP(m);return [m[1],m[3]+(o.length?' Press Shutter/Select to choose, or Power/Mode for the next setting.':m[0]=='exit'?'':' Press Shutter/Select to open it.'),[m[2]],o.length?o.map((c,j)=>c+(j==DF(m)?' (default)':'')+(j==S.v[m[0]]?', chosen':'')):null]}
  if(S.scr=='opt')return [m[1]+': '+OP(m)[S.h],'Power/Mode goes through the list. Shutter/Select chooses.',[m[2]],OP(m).map((c,j)=>(j==S.h?'▶ ':'')+c)];
  if(S.scr=='dl'||S.scr=='da')return [S.scr=='dl'?'Delete the last file?':'Delete all files?','NO is highlighted. Press Shutter/Select to cancel, or Power/Mode to go to YES.',[25]];
  if(S.scr=='yes')return [S.h==1?'Delete the last file: YES':'Delete all files: YES','Press Shutter/Select to delete. The manual does not show the screen with YES highlighted.',[25]];
  if(S.scr=='d1')return ['Date','The month is highlighted. Shutter/Select opens the list of months, Power/Mode goes to the next field: day, year, hour, minute.',[28]];
  return ['Time','The hour is highlighted. Set it in the same way as the date.',[28]]},
 act(a){const S=X.S,L=S.l=='main'?MAIN:MORE,m=L[S.i],home=()=>{S.l='main';S.i=0;S.m=S.v.mode;S.rec=false;X.go('mode')};
  if(a=='off'){S.rec=false;return X.go('off')}
  if(a=='holds'){if(S.scr=='mode'&&S.v.one){S.rec=false;return X.go('set')}return X.tell(['Hold Shutter/Select','In One Button Mode, hold it for 2 seconds to stop and go to the settings. Now it does nothing special.',[23]])}
  if(a=='power'){if(S.scr=='off'){S.m=S.v.mode;S.rec=!!S.v.one;return X.go('mode')}
   if(S.scr=='mode'){if(S.rec)return X.tell(['Still busy','Stop with Shutter/Select first. Holding Power/Mode turns the camera off.',[10,12]]);if(S.m<4){S.m++;return X.go('mode')}return X.go('set')}
   if(S.scr=='set'){S.m=0;return X.go('mode')}
   if(S.scr=='item'){if(m[0]=='exit')return home();S.i=(S.i+1)%L.length;return X.go('item')}
   if(S.scr=='opt'){S.h=(S.h+1)%m[4].length;return X.go('opt')}
   if(S.scr=='dl'||S.scr=='da')return X.go('yes');if(S.scr=='yes')return X.go(S.h==1?'dl':'da');
   if(S.scr=='d1')return X.go('d2');if(S.scr=='d2')return X.go('d1')}
  if(a=='shutter'){if(S.scr=='off')return X.tell(['Camera off','Turn the camera on first with Power/Mode.',[10]]);
   if(S.scr=='mode'){if(S.v.one)return X.tell(['One Button Mode is on','The Shutter button does nothing now. Hold it for 2 seconds to go to the settings, or hold Power/Mode to turn the camera off.',[22,23]]);if(S.m==0||S.m==3){S.rec=!S.rec;return X.go('mode')}return X.tell([MODES[S.m][2],['','The camera beeps once, the light flashes and it takes one photo.','The camera takes 10 photos in 1 second and beeps 10 times.','','The camera beeps and flashes during the countdown and takes one photo.'][S.m],[MODES[S.m][3]]])}
   if(S.scr=='set'){S.l='main';S.i=0;return X.go('item')}
   if(S.scr=='item'){if(m[0]=='more'){S.l='more';S.i=0;return X.go('item')}if(m[0]=='date')return X.go('d1');if(m[0]=='exit')return X.tell(['EXIT','The manual says to press Power/Mode here.',[29]]);S.h=S.v[m[0]];return X.go('opt')}
   if(S.scr=='opt'){if(m[0]=='del'){if(S.h==1)return X.go('dl');if(S.h==2)return X.go('da');return X.go('item')}S.v[m[0]]=S.h;return X.go('item')}
   if(S.scr=='dl'||S.scr=='da')return X.go('item');
   if(S.scr=='yes'){const l=S.h==1;S.h=0;X.go('item');return X.tell([l?'Last file deleted':'All files deleted',l?'You are back in the settings.':'The red lights blink until the camera has formatted the card.',[25]])}
   if(S.scr=='d1')return X.tell(['List of months','Choose 1 to 12 with Power/Mode and press Shutter/Select. The manual does not show this list.',[28]]);
   if(S.scr=='d2')return X.tell(['List of hours','Choose with Power/Mode and press Shutter/Select. The manual does not show this list.',[28]])}},
 goto(a){const S=X.S;S.rec=false;if(X.S.v.one)S.v.one=0;const j=MODES.findIndex(m=>m[0]==a);if(j>=0){S.m=j;return X.go('mode')}for(const [l,L] of [['main',MAIN],['more',MORE]]){const i=L.findIndex(m=>m[0]==a);if(i>=0){S.l=l;S.i=i;return X.go('item')}}X.go(a)}});
{const d=X.draw,go=X.go,f=()=>{const S=X.S,m=(S.l=='main'?MAIN:MORE)[S.i];S.pic={off:'',mode:S.rec&&!S.m?'rec':MODES[S.m][1],set:'set',item:m[0],opt:m[0],dl:'dl',da:'da',yes:'del',d1:'d1',d2:'d2'}[S.scr]};X.draw=()=>{f();d()};X.go=(s,x={})=>{Object.assign(X.S,{scr:s},x);f();go(s,x)}}
