/* What the working copy of the status screen does */
const MODES=[['video','Video','Press Shutter/Select to start recording and again to stop. The camera beeps once at the start and 3 times when the file is saved.'],['timer','10 second timer','Press Shutter/Select. The camera takes a photo after 10 seconds.'],['photo','Single photo','Press Shutter/Select to take a photo. The camera beeps and the red light flashes.'],['triple','Triple shot','Press Shutter/Select to take 3 photos in 2 seconds.'],['every','Photo every X seconds','The camera symbol blinks. Press Shutter/Select to start and again to stop. The default is a photo every 2 seconds.']],
 DATE=[['Y',9,30,'Year','Y09 is 2009, up to Y30 for 2030.'],['',1,12,'Month','01 is January.'],['d',1,31,'Day',''],['H',0,23,'Hour','H00 is 12 a.m. and H23 is 11 p.m.'],['',0,59,'Minutes','']],Z2=n=>String(n).padStart(2,'0');
const D0={};for(const m of MENU)D0[m[0]]=0;
const X=Sim({state:{scr:'off',m:0,i:0,v:{...D0},ask:0,ds:0,dt:[9,1,1,0,0],rec:false},ratio:.747,url:p=>MAN+'#page='+p,draw:HDLCD,buttons:[['power','Power/Mode'],['off','Hold Power/Mode'],['shutter','Shutter/Select']],
 note:'Practice copy. The symbols come from the manual and the order of the settings from GoPro\'s menu chart. 004 is the number of files on the card, as an example. The manual gives the order video, timer, photo, but not the order of the last two modes.',
 zones:()=>[],swipe(d){const S=X.S;if(d=='wait'){S.ask=0;X.go('menu')}},gestures:S=>S.ask?[['wait','Do nothing for 5 seconds']]:[],
 text(S){if(S.scr=='off')return ['Camera off','Press Power/Mode to turn the camera on. It beeps 3 times.',[1]];
  if(S.scr=='mode'){const m=MODES[S.m];return S.rec?[S.m?'Taking photos':'Recording','The red light blinks. Press Shutter/Select to stop.',[1]]:[m[1],m[2],[1]]}
  if(S.scr=='set')return ['Settings','Press Shutter/Select to open the settings, or Power/Mode to go to the next mode.',[1]];
  if(S.scr=='date'){const d=DATE[S.ds];return [d[3],(d[4]?d[4]+' ':'')+'Power/Mode changes the number. Shutter/Select goes to the next step.',[2]]}
  const m=MENU[S.i];if(S.ask)return [m[1]+'?','The sign blinks. Press Shutter/Select again to delete, or do nothing.',[2]];
  return [m[1],m[3]+(m[4].length>1?' Shutter/Select changes it, Power/Mode saves it and goes on.':m[0]=='dat'?' Press Shutter/Select to set it.':''),[m[2]],m[4].length>1?m[4].map((c,j)=>`${c[0].trim()}: ${c[1]}${j?'':' (default)'}${j==S.v[m[0]]?', chosen':''}`):null]},
 act(a){const S=X.S;
  if(a=='off'){S.rec=false;S.ask=0;return X.go('off')}
  if(a=='power'){if(S.rec)return X.tell(['Still recording','Stop with Shutter/Select first. Holding Power/Mode turns the camera off.',[1]]);
   if(S.scr=='off'){S.m=[0,2,3,4][S.v.def];S.rec=!!S.v.one;return X.go('mode')}if(S.scr=='mode'){if(S.m<4){S.m++;return X.go('mode')}return X.go('set')}if(S.scr=='set'){S.m=0;return X.go('mode')}
   if(S.scr=='date'){const d=DATE[S.ds];S.dt[S.ds]=S.dt[S.ds]>=d[2]?d[1]:S.dt[S.ds]+1;return X.go('date')}
   S.ask=0;S.i=(S.i+1)%MENU.length;return X.go('menu')}
  if(a=='shutter'){if(S.scr=='off')return X.tell(['Camera off','Turn the camera on first with Power/Mode.',[1]]);
   if(S.scr=='mode'){if(S.v.one)return X.tell(['One Button Mode is on','The Shutter button does nothing now. On the camera, hold it for 3 seconds to open the settings and turn One Button Mode off.',[1]]);if(S.m==0||S.m==4){S.rec=!S.rec;return X.go('mode')}return X.tell([MODES[S.m][1],['','The camera counts down and beeps, and takes one photo.','The camera takes one photo.','The camera takes 3 photos in 2 seconds.'][S.m],[1]])}
   if(S.scr=='set'){S.i=0;return X.go('menu')}
   if(S.scr=='date'){if(S.ds<4){S.ds++;return X.go('date')}S.ds=0;return X.go('set')}
   const m=MENU[S.i];if(m[0]=='dat'){S.ds=0;return X.go('date')}if(m[0]=='esc'){S.m=0;return X.go('mode')}
   if(m[4].length<2){if(!S.ask){S.ask=1;return X.go('menu')}S.ask=0;X.go('menu');return X.tell([m[0]=='last'?'Last file deleted':'Card formatted','The red light blinks while the camera does this.',[2]])}
   S.v[m[0]]=(S.v[m[0]]+1)%m[4].length;return X.go('menu')}},
 goto(a){const S=X.S;S.rec=false;S.ask=0;const i=MENU.findIndex(m=>m[0]==a),j=MODES.findIndex(m=>m[0]==a);if(i>=0){S.i=i;return X.go('menu')}if(j>=0){S.m=j;return X.go('mode')}X.go(a)}});
/* the signs on the screen for each state */
{const sg=S=>{if(S.scr=='off')return null;if(S.scr=='set')return {t:'SEt'};if(S.scr=='date')return {t:DATE[S.ds][0]+Z2(S.dt[S.ds]),s:String(S.ds+1)};
 const r=MENU[2][4][S.v.res][0][1],m=MENU[S.i];if(S.scr=='menu')return {t:m[4][S.v[m[0]]][0],s:m[0]=='res'?r:'',i:[...(m[0]=='exp'&&S.v.exp?['spot']:[]),...(m[0]=='last'||m[0]=='all'?['del']:[])],blink:S.ask?'t':''};
 return {t:'004',s:r,i:[['video','timer','photo','triple','photo'][S.m],'bat',...(S.v.exp?['spot']:[])],blink:S.m==4||(S.v.up&&S.m!=1)?'i':''}};
 const d=X.draw,f=()=>X.S.lcd=sg(X.S);const go=X.go,tl=X.tell;X.draw=()=>{f();d()};X.go=(s,x={})=>{Object.assign(X.S,{scr:s},x);f();go(s,x)};
 /* slow blinking, not for people who asked for less motion */
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let on=1;setInterval(()=>{const S=X.S,l=S.lcd;if(!l?.blink&&on)return;on=l?.blink?!on:1;const q=l&&!on?{...l,...(l.blink=='t'?{t:'   '}:{i:l.i.slice(1)})}:l,c=document.querySelector('canvas');HDLCD(c.getContext('2d'),c.width,c.height,{lcd:q})},600)}}
