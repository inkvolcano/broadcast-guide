/* Voice menus of the BP-6000 (manual pp. 19-26) and the BP-4000 / BP-5000 (manual pp. 20-28). Used by the page and by the practice beltpack.
   Order of the menus: charts on p. 20 and p. 21. Order of the choices: the numbered steps of each menu. */
const BP_LEVELS=['1','2','3','4','5'];
function BP_MENU(id){const b6=id=='b6',P=(a,b)=>b6?a:b,on=b6?'Audiocom':'RTS and Audiocom';return [
 ...(b6?[]:[{n:'Mode',p:22,o:['RTS','Audiocom','Clear-Com'],d:'RTS',what:'Sets which kind of party line system the beltpack works with. After you leave the menu the lights blink to show the mode: three times for RTS, six for Audiocom, nine for Clear-Com.'}]),
 {n:'Talk Mode',p:P(21,23),o:['Switched','Off','On','Momentary'],d:'Switched',what:'How the TALK button works. Switched: a short press, under 400 milliseconds, turns talk on or off, and a longer press does not latch. On: always on, and a mic kill signal cannot turn it off. Off: never on. Momentary: on only while you hold it.'},
 {n:'Mic Gain',p:P(22,24),o:BP_LEVELS,d:'4',what:'How loud your microphone goes out on the line. 1 is the lowest, 5 the highest. Each step is 3 dB. At 4, a dynamic microphone at -45 dBu gives 0 dBu on the line.',pp:P([11,22],[11,24])},
 {n:'Sidetone Adjust',p:P(22,24),o:BP_LEVELS,d:'1',what:'How loud you hear your own voice in your headset. 1 is the softest, 5 the loudest.'},
 {n:'Incoming Call Beep',p:P(23,25),o:['Off','On'],d:'Off',what:'Plays a beep in the headset when a call comes in.'},
 {n:'Channel Lock',p:P(23,25),o:['Channel 1','Channel 2','Off'],d:id=='b4'?'Channel 1':'Off',only:b6?'':'RTS',what:id=='b4'?'Chooses which channel the beltpack works on. This is how you change channels on the BP-4000, which has no Chan button.':'Keeps the beltpack on one channel. With channel 1 locked it works only on channel 1. Off gives access to both.'},
 {n:'Power',p:P(24,26),o:['Channel 1','Channel 2'],d:'Channel 1',only:b6?'Audiocom':'RTS',what:'Which channel the beltpack takes its power from. Spreading the beltpacks over both channels lets you use more of them on one party line.'},
 {n:'Mic Kill',p:P(24,26),o:['On','Off'],d:'On',only:on,what:'Whether this beltpack obeys a mic kill signal, which turns off microphones that were left on. With Off it ignores the signal.'},
 {n:'Send Mic Kill',p:P(25,27),o:['No','Yes'],d:'No',only:on,what:'Sends a 24 kHz signal down the party line that turns off microphones that were left on. The signal goes out only after you have left the menu properly.'},
 {n:'LEDs',p:P(25,27),o:['On','DIM'],d:'On',what:'Normal or dimmed lights.'+(b6?' In DIM the call lights also stay solid instead of blinking.':'')},
 {n:'Factory Reset',p:P(26,28),o:['No','Yes'],d:'No',what:'Puts every setting back to the factory settings once you leave the menu with Yes chosen. The lights then blink to show the mode.'}]}
function BP_TABS(){const tab=(id,m)=>({m,n:'Voice menu',p:id=='b6'?[19,20]:[20,21],what:'There is no display. You hear each menu and choice in the headset. Hold TALK and CALL together for three seconds to open the menu. CALL goes to the next menu, TALK to the next choice. Hold both for three seconds again to leave and keep your changes.',
  items:BP_MENU(id).map(x=>({n:x.n,go:x.n,at:x.only?'Only in '+x.only+' mode':'',what:x.what,opts:x.o.map(o=>o==x.d?o+' (default)':o).join(', '),p:x.pp||x.p}))});
 return [tab('b6',['b6']),tab('b5',['b5']),tab('b4',['b4'])]}
