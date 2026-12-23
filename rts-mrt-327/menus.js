/* What the front panel of the MRT-327 does, from section 1 and 3 of the manual. p = page of the PDF. */
const MRT_TABS=()=>[
 {n:'Buttons',what:'Channel, panel mic and speaker stay in or come out with every tap.',p:[4,10],items:[
  {n:'CHANNEL 1-2',what:'Out is channel 1, in is channel 2. You talk and listen on the channel you pick.',p:[4,10],go:'ch'},
  {n:'CALL',what:'Hold it to send a call signal to all stations on the channel. The call light is on while you hold it.',p:[4,10],go:'call'},
  {n:'PANEL MIC',what:'In: the optional microphone in the front panel. Out: the microphone of the headset.',p:[4,10],go:'pm'},
  {n:'SPKR ON',what:'In: sound also goes to the speaker jack on the back. Out: speaker off.',p:[4,10],go:'sp'},
  {n:'MIC ON',what:'Hold it to talk and let go to stop. Or tap it once to keep the microphone on, and tap again to turn it off.',p:[10],go:'mic'}]},
 {n:'Lights',what:'Both lights are in the buttons row.',p:[4],items:[
  {n:'Call light on',what:'You are holding CALL.',p:[10],go:'call'},{n:'Call light flashes',what:'Someone calls on the channel you have picked. Turn the microphone on and answer.',p:[4,10],go:'in'},{n:'Mic light on',what:'Your microphone is on.',p:[4,10],go:'mic'}]},
 {n:'Talk-off',what:'Another station can switch your microphone off.',p:[4,5],items:[{n:'Talk-off signal comes in',what:'A 24 kHz signal on the line turns the microphone of the MRT-327 off.',p:[4,5],go:'off'}]},
 {n:'Sound settings',what:'Two trimmers and one knob.',p:[4,7,10],items:[
  {n:'Volume',what:'Loudness of the headphones and of the outside speaker.',p:[4,10],go:'vol'},
  {n:'Sidetone',what:'With a headset: how loud you hear your own voice. With a speaker and panel microphone: turn it until the feedback is gone.',p:[4,10],go:'side'},
  {n:'Speaker muting',what:'The speaker gets softer while your microphone is on: 6 dB from the factory. Trimmer R32 inside sets it between 4 and 30 dB. Counterclockwise is more muting.',p:[5,7],go:'dim'}]}];
