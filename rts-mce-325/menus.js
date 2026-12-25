/* Settings and buttons of the MCE-325 (a) and RM-325 (b), used by the page and the practice copy. p = PDF page. */
const M3_MAN={a:'https://products.telex.com/download/98221',b:'https://products.rtsintercoms.com/download/98274'};
const A3=[
 {n:'Buttons',what:'What the eight buttons do in normal use.',p:33,items:[
  {k:'talk',n:'1 TALK and 2 TALK',what:'Tap to keep the channel open for talking, tap again to stop. Hold to talk only while you hold.',p:33},
  {k:'listen',n:'1 LISTEN and 2 LISTEN',what:'Tap to listen to the channel, tap again to stop.',p:33},
  {k:'call',n:'CALL',what:'Press CALL, then hold the TALK button of the channel you want to call.',p:35},
  {k:'pm',n:'PANEL MIC',what:'Light on: microphone on the front panel. Light off: microphone of the headset.',p:34},
  {k:'sp',n:'SPKR ON',what:'Switches the speaker on the rear jack on or off.',p:34},
  {k:'mic',n:'MIC ON',what:'Switches your microphone on or off. Tap to keep it, hold for a moment only.',p:[33,34]},
  {k:'off',n:'Talk-off',what:'Press CALL three times quickly, then press TALK of a channel. All microphones on that channel go off.',p:35},
  {k:'four',n:'Four channels',what:'With switch DS3 inside set to On, each of the four top buttons talks and listens on its own channel.',p:[21,33]}]},
 {n:'Setup mode',what:'Hold CALL for 5 seconds. Seven lights flash and the words under the buttons apply. Press a button to open that setting. CALL takes you back, and CALL again ends setup.',p:35,items:[
  {k:'id',n:'Channel ID',what:'The LISTEN light flickers when someone talks on that channel.',opts:['Off (factory)','On'],p:36},
  {k:'l4',n:'4-Ch Listen',what:'For four-channel use, set per channel button.',opts:['Button talks and listens (factory)','Listen always on','Listen always off'],p:36},
  {k:'mono',n:'Mono',what:'Sound in the headphones.',opts:['Stereo (factory)','Mono'],p:36},
  {k:'cd',n:'Call Disable',what:'Stops call signals in and out, per channel.',opts:['Calls work (factory)','Calls off'],p:36},
  {k:'lock',n:'Button Lock',what:'Fixes a button, so that nobody can change it. Works for all buttons except CALL.',opts:['Not locked (factory)','Locked on','Locked off'],p:37},
  {k:'latch',n:'Latch Disable',what:'With latching off, the button works only while you hold it. For the channel buttons and MIC ON.',opts:['Tap keeps it on (factory)','Only while you hold it'],p:37},
  {k:'inst',n:'Instant Mic',what:'The microphone goes on by itself when you press TALK. Set per TALK button.',opts:['Off (factory)','On'],p:37}]},
 {n:'Lights in setup',what:'The light above a button shows its setting.',p:[36,37],items:[
  {k:'ls',n:'Short flash',what:'Half on, half off. This is the factory setting.',p:36},
  {k:'ll',n:'Long flash',what:'On for 90% of the time. This is the second setting.',p:36},
  {k:'lo',n:'Light off',what:'Third setting, only for 4-Ch Listen and Button Lock.',p:[36,37]}]},
 {n:'Reset',what:'Back to the factory settings.',p:37,items:[{k:'reset',n:'Reset',what:'Hold 1 TALK for about 2 seconds while you switch on the power.',p:37}]}];
const B3=[
 {n:'Buttons',what:'What the three buttons do.',p:[7,8],items:[
  {k:'talk',n:'1 TALK and 2 TALK',what:'Tap to talk hands free, tap again to stop. Or hold the button while you talk. The light is green while you can talk.',p:7},
  {k:'call',n:'CALL',what:'Tap CALL: the red light flashes for about 30 seconds. Hold the TALK button of the channel until someone answers.',p:8},
  {k:'call2',n:'CALL while you talk',what:'When a TALK light is already on, just hold CALL.',p:8},
  {k:'off',n:'Talk Off',what:'Switch both TALK lights off, tap CALL three times quickly and press TALK. All microphones on that channel go off.',p:[7,8]},
  {k:'in',n:'A call comes in',what:'The red light flashes. If a TALK light flashes too, press it to talk.',p:8}]},
 {n:'Switches inside',what:'Eight small switches (S4), under the top cover. Changing them is work for a technician.',p:[9,10],items:[
  {k:'s1',n:'S4-1: send calls',what:'On stops this station from sending call signals.',opts:['Off (factory)','On'],p:10},
  {k:'s5',n:'S4-5: channel 1, S4-2: channel 2',what:'On makes TALK work only while you hold it.',opts:['Off (factory)','On'],p:10},
  {k:'s4',n:'S4-4: channel 1, S4-3: channel 2',what:'On switches the TALK button off.',opts:['Off (factory)','On'],p:10},
  {k:'s6',n:'S4-6: send talk-off',what:'Off stops this station from sending talk-off.',opts:['On (factory)','Off'],p:10},
  {k:'s8',n:'S4-8: receive talk-off',what:'Off keeps your microphone on when others send talk-off.',opts:['On (factory)','Off'],p:10}]},
 {n:'Jumpers inside',what:'Small bridges on the circuit board.',p:9,items:[
  {k:'w1',n:'W1 and W2: listen',what:'Listening on channel 1 (W1) and channel 2 (W2).',opts:['Pins 1 and 2: on (factory)','Pins 2 and 3: off'],p:9},
  {k:'w3',n:'W3 and W4: program sound',what:'Program sound in the left (W3) and right (W4) headphone.',opts:['Pins 1 and 2: on (factory)','Pins 2 and 3: off'],p:9},
  {k:'w5',n:'W5: stereo or mono',what:'Stereo puts channel 1 left and channel 2 right.',opts:['Pins 1 and 2: stereo (factory)','Pins 2 and 3: mono'],p:9},
  {k:'x2',n:'X2: power',what:'Which channel powers the station.',opts:['Pins 2 and 3: channel 1 (factory)','Pins 1 and 2: channel 2'],p:9},
  {k:'x3',n:'X3: CARB MIC jack',what:'What the jack on the front is for.',opts:['Pins 1 and 2: carbon headset (factory)','Pins 2 and 3: remote microphone switch'],p:9}]}];
const M3_TABS=id=>(id=='a'?A3:B3).map(t=>({...t,items:t.items.map(x=>({...x,go:x.k}))}));
