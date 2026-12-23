/* What the status screen copy of the Fusion says and does. PG(printed page) gives the sheet of the PDF. */
const SB='Shutter button',MB='Mode button',NP='The manual does not picture this screen.',END='At the end, go to DONE with the '+MB+' and press the '+SB+'.';
const T={
off:['Camera off','Press the '+MB+' to turn the camera on. Or press the '+SB+' to turn on and record video at once.',PG([15,24])],
main:['Status screen, Video mode','This is the screen the manual shows, with the resolution and frame rate in the middle.',PG(16),['Top: the mode, Protune, Voice Control, wireless and GPS. The last four show only when they are on','Middle: resolution and frames per second, and the length of the video','Below: time left on the card with the least space, and the battery']],
photo:['Photo mode','Photo, Burst or Night: the one you chose in Settings. Press the '+SB+' to take photos. '+NP,PG([17,41])],
lapse:['Time Lapse mode','Time Lapse Video, Time Lapse Photo or Night Lapse Photo: the one you chose in Settings. Press the '+SB+' to start and to stop. '+NP,PG([17,44])],
set:['Settings, the wrench','Press the '+SB+' to go into Settings. One more press of the '+MB+' brings you back to Video. '+NP,PG([17,18])],
mv:['Settings, Video','The dark bar is the item you change. The '+SB+' goes to the next group. The '+MB+' goes down to the next line.',PG(18),['Capture mode: Video','Resolution and frames per second: 5.2K 30','PT is Protune']],
mp:['Settings, Photo','The dark bar is at the top: the '+SB+' goes to the next group.',PG(18),['Capture mode: Photo','PT is Protune','RAW is RAW Format']],
cp:['Capture mode: Photo','The '+SB+' now changes the capture mode.',PG(18)],
cb:['Capture mode: Burst','The '+SB+' goes to the next capture mode. The '+MB+' goes down to Rate.',PG([18,19])],
rate:['Burst rate','30/1 is 30 photos in 1 second. The '+SB+' goes to the next choice.',PG([19,42]),['30 photos in 1, 2, 3 or 6 seconds','10 photos in 1, 2 or 3 seconds','5 photos in 1 second','3 photos in 1 second']],
night:['Capture mode: Night','For dim and dark places. The shutter stays open longer. '+NP,PG([20,41,42]),['Shutter: Auto, 2, 5, 10, 20 or 30 seconds','Protune']],
ml:['Settings, Time Lapse','The '+MB+' goes down to the capture mode and its settings. '+NP,PG([21,44,47,48,49]),['Time Lapse Photo: Interval, Protune','Time Lapse Video: Resolution, Interval','Night Lapse Photo: Shutter, Protune, Interval']],
conn:['Connections','Everything about wireless. '+NP,PG([14,33,34,57]),['Turn On, then Yes: turns on wireless','Cam Info: the name and password of the camera','Band: 5 GHz or 2.4 GHz','Reset: a new password']],
voice:['Voice Control','Press the '+MB+' and then the '+SB+' to turn it on or off. '+NP,PG([28,31]),['On or off','Voice Control Language']],
pref:['Preferences','Settings for the whole camera. '+NP,PG([9,13,53,54,55,58]),['Beep Volume, LED, Status Screen Light','Date, Time, Video Format','Format, Reset, About']],
field:['Next line','Each press of the '+MB+' goes one line down. The '+SB+' changes that line. '+END+' '+NP,PG(19)],
rec:['Recording video','The status lights blink. Press the '+SB+' to stop. Press the '+MB+' to add a HiLight Tag. The screen is the one that the manual shows for Video mode.',PG([26,27])],
qrec:['Recording with QuikCapture','The camera turned itself on and records video. Press the '+SB+' to stop: it then turns itself off.',PG(24)],
tlrec:['Recording a time lapse','The status lights blink for each photo. Press the '+SB+' to stop. '+NP,PG([25,26])]};
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.lcd,ratio:1,url:p=>MAN+'#page='+p,buttons:[['mode',MB],['hold','Hold '+MB],['shutter',SB],['holds','Hold '+SB]],acts:['holds'],
 note:'Practice copy of the status screens that the manual shows, dot by dot. This is not a touch screen: use the two camera buttons.',
 text:S=>S.scr=='main'&&S.rec?T[S.q?'qrec':'rec']:T[S.scr=='none'?S.nk:S.scr],gestures:()=>[],swipe(){},zones:()=>[],
 act(a){const {S,go,none,tell}=X,s=S.scr=='none'?S.nk:S.scr,off=()=>go('off',{rec:false,q:false}),no=(k,x={})=>none(T[k][0],k,{rec:false,q:false,...x}),SETS=['mv','mp','cp','cb','rate','night','ml','conn','voice','pref','field'];
  if(a=='off'||a=='hold'&&s!='off'){off();return tell(['Camera off','Hold the '+MB+' for 2 seconds to turn the camera off. If it does not respond, hold it for 8 seconds: it turns off and starts again. All settings stay.',PG([15,57])])}
  if(a=='hold')return go('main');
  if(a=='holds'){if(s=='off')return no('tlrec',{rec:true,q:true});if(SETS.includes(s)){go('main',{rec:true,q:false});return tell(['Out of Settings and recording','Holding the '+SB+' leaves Settings and starts to record at once.',PG(19)])}return tell(['Hold the '+SB,'This does something in two cases: with the camera off it starts a time lapse, and in Settings it leaves the menu and starts to record.',PG([19,25])])}
  if(a=='shutter'){
   if(s=='off')return go('main',{rec:true,q:true});
   if(S.rec){const q=S.q;q?off():s=='tlrec'?no('lapse'):go('main',{rec:false});return tell(['Recording stopped',q?'The camera beeps and turns itself off.':'The camera beeps and the status lights flash quickly.',PG(q?[24,25]:26)])}
   if(s=='main')return go('main',{rec:true,q:false});if(s=='photo')return tell(['Photo taken','The camera beeps and the status lights flash.',PG(26)]);if(s=='lapse')return no('tlrec',{rec:true});
   const N={set:'mv',mv:'mp',mp:'ml',ml:'conn',conn:'voice',voice:'pref',pref:'mv',cp:'cb',cb:'night',night:'cp'}[s];if(N)return LCDX[N]?go(N):no(N);
   if(s=='field'){go('main');return tell(['Done','With DONE chosen, the '+SB+' keeps your settings and leaves the menu.',PG(19)])}return tell(T[s])}
  if(a=='mode'){if(s=='off')return go('main');if(S.rec)return s=='main'?tell(['HiLight Tag added','Pressing the '+MB+' while you record marks this moment.',PG(27)]):tell(T.tlrec);
   if(s=='main')return no('photo');if(s=='photo')return no('lapse');if(s=='lapse')return no('set');if(s=='set')return go('main');if(s=='mp')return go('cp');if(s=='cb')return go('rate');return no('field')}},
 goto(a){const {go,none}=X;if(a=='rec')return go('main',{rec:true,q:false});if(LCDX[a]||a=='off')return go(a,{rec:false,q:false});if(T[a])none(T[a][0],a,{rec:/rec$/.test(a),q:false})}
});
