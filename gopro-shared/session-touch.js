/* What the status screen copy of the HERO5 Session and HERO Session says and does. P(printed page) gives the sheet of the PDF. */
const A=V==5,Q=(a,b)=>[...new Set((A?a:b).map(n=>(n>>1)+1))],MB=A?'Menu button':'Info/Wireless button',SB='Shutter button',OK=A?'the check mark':'DONE',NP='The manual does not picture this screen.';
const T={
off:['Camera off','Press the '+SB+' to turn the camera on and record at once. Press the '+MB+' to turn on the status screen.',Q([9,11],[12,13])],
status:['Status screen','At the top: the mode, the time left on the card, wireless and the battery. Below: resolution, frame rate, field of view and Voice Control. The picture in the manual cuts off a bit at the left and right.',Q([10],[])],
info:['Status information','The status screens show these facts one after the other. '+NP,Q([],[13]),['Video resolution, frames per second and field of view','Time lapse photo resolution, field of view and interval','Space left on the card for each mode','Protune, Spot Meter, wireless and battery']],
menu:['Menu','Press the '+MB+' again and again to go through the items. Press the '+SB+' to choose one. The manual does not give the order and does not picture the items. In this copy the '+SB+' opens Camera Settings.',Q([15,19,22,28,62],[30,29,36,58,104]),A?['Camera Settings','Enter Photo Mode','Voice Control','Connection Settings','Exit Menu']:['Camera Settings','Enter Photo Mode','App, RC or App & RC: wireless','Turn Camera Off and Turn WiFi Off, when wireless is on','Exit']],
video:['Camera Settings, Video','The light field is the one you change. The '+SB+' changes the mode, the '+MB+' goes to the next field.',Q([15],[30])],
tl:['Camera Settings, '+(A?'Time Lapse':'Time Lapse photos'),A?'TL-PH is Time Lapse Photo, 0.5s is the interval, 10MP the photo size and W the wide view.':'8MP is the photo size, W the ultra wide view and 0.5 SEC the interval.',Q([15,49],[30,50])],
tlf:['Capture mode field','The '+SB+' now changes the capture mode.',Q([15,20],[]),['Time Lapse Photo','Time Lapse Video','Night Lapse Photo']],
int05:['Interval field','The '+SB+' now changes the time between two photos.',Q([],[31,50])],
int1:['Interval of 1 second','Go to DONE with the '+MB+' and press the '+SB+' to keep the setting.',Q([],[31])],
photo:['Camera Settings, Photo','The manual has no picture of this one.',Q([15,18],[26,27]),A?['Photo','Burst','Night']:['Single','Burst']],
field:['Next field','Each press of the '+MB+' goes to the next field. The '+SB+' changes it. The last one is '+OK+': press the '+SB+' there to keep your settings. '+NP,Q([15],[31])],
rec:['Recording video','The red status lights blink. Press the '+SB+' to stop. The camera then beeps and turns itself off. '+NP,Q([11,17],[18,19])],
tlrec:['Recording a time lapse','The red status lights blink. Press the '+SB+' to stop. The camera then turns itself off. '+NP,Q([11],[24,25])],
enter:['Photo Mode','Choose Enter Photo Mode in the menu. Then each press of the '+SB+' takes a photo. The camera stays on until you choose Exit Photo Mode. '+NP,Q([18,19],[27])],
voice:['Voice Control','Choose Voice Control in the menu, change it to On with the '+SB+', go to the check mark and press the '+SB+'. '+NP,Q([22],[]),['On','Off']],
conn:A?['Connection Settings','Choose Connection Settings in the menu. '+NP,Q([28,29,72],[]),['Turn On Connection or Turn Off Connection','Connect New Device','Camera Info: the camera name and password']]:['Wireless','Press the Info/Wireless button until you see the option. '+NP,Q([],[36,56,57,58,59]),['App: the GoPro app','RC: a GoPro remote','App & RC','Add New: one more remote or phone','Turn Camera Off','Turn WiFi Off']],
reset:A?['Restore factory settings','Go to Exit Menu and hold the '+SB+' for 8 seconds. Go to Yes with the '+MB+' and press the '+SB+'. '+NP,Q([62],[])]:['Reset the wireless name and password','With the camera off, hold the Info/Wireless button for about 8 seconds. Go to Yes and press the '+SB+'. '+NP,Q([],[60])]};
const X=Sim({state:structuredClone(SCR.DEF),draw:SCR.lcd,ratio:3.5,url:p=>MAN+'#page='+p,buttons:[['shutter',SB],['holds','Hold '+SB],['menu',MB],['holdm','Hold '+MB]],acts:['holds','menu','holdm'],
 note:'Practice copy of the status screens that the manual shows, dot by dot. This is not a touch screen: use the two camera buttons.',
 text:S=>T[S.scr=='none'?S.nk:S.scr],gestures:()=>[],swipe(){},zones:()=>[],
 act(a){const {S,go,none,tell}=X,s=S.scr=='none'?S.nk:S.scr,no=k=>none(T[k][0],k,{rec:false}),tag=()=>tell(['HiLight Tag added','The '+MB+' marks this moment in your video, so you can find it again.',Q([17],[20])]);
  if(a=='off')return go('off',{rec:false});
  if(a=='holds')return s=='off'?none(T.tlrec[0],'tlrec',{rec:true}):tell(['Hold the '+SB,A?'With the camera off, this starts a time lapse. In Photo mode it takes 5 photos per second.':'With the camera off, this starts Time Lapse photos. If the camera does not respond, hold it for about 8 seconds to turn it off.',Q([11,18],[24,99])]);
  if(a=='holdm')return A?tell(['Hold the '+MB,'If the camera does not respond, hold this button for about 8 seconds until it turns off. Your media and settings stay.',Q([72],[])]):s=='off'?no('reset'):S.rec?tag():(go('off'),tell(['Back to off','Holding the Info/Wireless button for 3 seconds leaves the status and wireless screens.',Q([],[13,57])]));
  if(a=='shutter'){if(s=='off')return none(T.rec[0],'rec',{rec:true});if(S.rec){go('off',{rec:false});return tell(['Recording stopped','The camera saves the file and turns itself off.',Q([11],[19])])}
   if(s=='status'||s=='info'||s=='menu')return go('video');if(s=='video')return go('tl');if(s=='tl')return no('photo');if(s=='photo')return go('video');
   if(s=='tlf')return tell(['Next capture mode','On the camera this shows the next one of the three. The manual pictures only TL-PH.',Q([15,20],[])]);
   if(s=='int05')return go('int1');if(s=='int1')return tell(['More intervals','The camera goes on up to 60 seconds. The manual pictures only 0.5 and 1 second.',Q([],[31,50])]);
   if(s=='field'){A?go('status'):no('info');return tell(['Settings kept','With '+OK+' chosen, the '+SB+' keeps your settings.',Q([15],[31])])}
   if(s=='enter')return tell(['Photo taken','The camera beeps for each photo.',Q([19],[27])]);return tell(T[s])}
  if(S.rec)return s=='rec'?tag():tell(T.tlrec);if(s=='off')return A?go('status'):no('info');if(s=='status'||s=='info')return no('menu');if(s=='tl')return go(A?'tlf':'int05');if(s=='menu'){go('off');return tell(['Exit','Going on past the last item, you get to Exit. It also shows the software version.',Q([73],[104])])}return no('field')},
 goto(a){const {go,none}=X;if(LCDX[a]||a=='off')return go(a,{rec:false});if(T[a])none(T[a][0],a,{rec:/rec$/.test(a)})}
});
