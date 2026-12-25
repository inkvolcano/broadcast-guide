/* What you set on the BP300 (a), BP300L (b) and BP317 (c). p = page of the manual of that model. */
const B3_SET={
 mic:{n:'Microphone on and off',m:'ab',p:[5,13],what:'Set the MIC switch to ON and your hands are free. Set it back to OFF when you have finished, so that no noise goes onto the line.'},
 mic3:{n:'Microphone on and off',m:'c',p:[4,11],what:'The MIC switch has three positions. ON stays on, (ON) is on only while you hold it, the middle is off.'},
 push:{n:'Short messages',m:'a',p:[5,13],what:'Hold the MIC ON button and speak. The microphone is off again when you let go.'},
 call:{n:'Send a call signal',m:'b',p:[5,13],what:'Press CALL. All units on the selected channel get your signal. When someone calls you, the button flashes 2 to 5 times a second.'},
 ch:{n:'Choose the channel',m:'ab',p:[5,13],what:'Set the CH switch to 1 or 2. You talk and listen on that channel.'},
 vol:{n:'Set the volume',m:'abc',p:[13],q:[11],what:'Turn VOLUME all the way to the left before you plug in the headset. Then turn it up until you hear the others well.'},
 side:{n:'Own voice in the headset (sidetone)',m:'ab',p:[6,24],what:'You set it with a small screw control on the circuit board. It goes from 20 dB lower to full on. On cases with the optional hole in the side you can reach it with a screwdriver.'}};
const B3P=(x,id)=>id=='c'&&x.q||x.p,B3_TABS=id=>[{n:'Switches and buttons',what:'This beltpack has no menus. Everything is a switch, a button or a knob.',p:id=='c'?[11]:[13],items:Object.entries(B3_SET).filter(([,x])=>x.m.includes(id)).map(([k,x])=>({n:x.n,what:x.what,p:B3P(x,id),go:k}))}];
