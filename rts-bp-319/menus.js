/* What you can set on the BP-319 (a) and BP-351 (b), from the manual. p = printed page. */
const BP3_MODES=[[0,0],[1,0],[0,1],[1,1]];
const BP3_SET={
 talk:{n:'Talk on and off',p:[5],what:'Tap Talk and your microphone stays on, tap again to switch it off. Hold Talk to speak only while you hold it.'},
 call:{n:'Send a call signal',p:[5],what:'Hold Call until someone answers. The light is red as long as you hold it.'},
 chan:{n:'Choose the channel',p:[5],m:['b'],what:'Each press of Chan switches between channel 1 and 2. The yellow light next to the number shows which one is on.'},
 mode:{n:'Change the mode',p:[6,7],what:'With both lights off, press Talk and Call together and let go. The Call light turns red and beeps in the headset count the mode. Each press of Call goes to the next mode. Talk takes the mode and leaves.',o:['1 beep = Mic Kill off, call beeps off','2 beeps = Mic Kill on, call beeps off (at every power-on)','3 beeps = Mic Kill off, call beeps on','4 beeps = Mic Kill on, call beeps on']},
 kill:{n:'Mic Kill',p:[7],what:'When it is on, a Mic Kill signal from the intercom channel switches your microphone off.'},
 beep:{n:'Audible Call Alert',p:[7],what:'When it is on, you also hear a beep in the headset when a call comes in on your channel.'},
 jp:{n:'Channel of the BP-319',p:[3,9],m:['a'],what:'A jumper inside sets the channel. JP3 on pins 1 and 2 is channel 1, on pins 2 and 3 is channel 2. It leaves the factory on pins 2 and 3.'},
 side:{n:'Own voice in the headset (sidetone)',p:[5,8],what:'A small screw control inside. You reach it through the hole of a belt clip screw. Tap Talk to switch your microphone on, speak and turn the control.'},
 gain:{n:'Microphone gain',p:[8],what:'A small screw control inside, R156. You reach it through the hole of a belt clip screw. Clockwise is louder.'}};
const BP3_TABS=id=>[['Buttons','What the buttons on the top do.',[5],['talk','call','chan']],['Modes','Four modes switch two functions on or off.',[6,7],['mode','kill','beep']],['Inside','Controls and jumpers inside the case.',[7,8,9],['side','gain','jp']]].map(([n,what,p,l])=>({n,what,p,items:l.filter(i=>!BP3_SET[i].m||BP3_SET[i].m.includes(id)).map(i=>({n:BP3_SET[i].n,what:BP3_SET[i].what,opts:BP3_SET[i].o,p:BP3_SET[i].p,go:i}))}));
