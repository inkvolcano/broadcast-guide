/* What the front panels do. The SSA-424 and SSA-424A have their own page lists: Q(page SSA-424, page of the SSA-424A PDF). */
const SSA_TABS=id=>{if(id=='c')return SSA3_TABS();const B=id=='b',Q=(a,b)=>B?b:a,N=B?'SSA-424A':'SSA-424';return [
 {n:'2-wire line',what:'The 2W CHAN SEL switch tells the unit what is on the 2-wire connector. Pick your system.',p:Q([6,9,10],[6,10,11]),items:[
  {n:'RTS TW, channel 1',what:'Position 1. Use a standard TW cable.',p:Q([9],[10]),go:'a:ch:1',opts:'1'},
  {n:'RTS TW, channel 2',what:'Position 2. One half of the unit links one channel. To link both channels of one cable, split it with a TW-5W.',p:Q([9],[10]),go:'a:ch:2',opts:'2'},
  {n:'Clear-Com',what:'Position 2. Use a standard Clear-Com 3-pin cable.',p:Q([10],[11]),go:'a:ch:2',opts:'2'},
  {n:'Audiocom',what:'Position BAL. Use a 1-channel cable. Split a 2-channel cable with a JB-2 junction box.',p:Q([9],[11]),go:'a:ch:3',opts:'BAL'},
  {n:'Nothing connected',what:'Either OFF position.'+(B?' Also put a dummy load on the 2-wire connector.':''),p:Q([9],[10,11]),go:'a:ch:0',opts:'OFF'}]},
 {n:'4-wire level',what:'The 4W LEVEL REF SEL switch matches the unit to the level of your 4-wire system.',p:Q([7],[9,10]),items:[
  {n:'ADAM, ADAM CS or Zeus',what:'Set it to +8dB.',p:Q([7],[9]),go:'a:ref:3',opts:'+8dB'},
  {n:'Another system, level known',what:'Pick the position closest to the level of that system.',p:Q([7],[10]),opts:'-10, 0, +4, +8, +12 dB'},
  {n:'Another system, level not known',what:B?'Start with +8dB.':'Start with +4dB.',p:Q([7],[10]),go:B?'a:ref:3':'a:ref:2',opts:B?'+8dB':'+4dB'}]},
 {n:'Listen levels',what:'Two trimmers for each half, next to the meters. Fine-tune them while people talk.',p:Q([6,15],[6,17]),items:[
  {n:'Top trimmer, TO 4W',what:'How loud the 2-wire people are for the 4-wire side.',p:Q([15],[17]),go:'a:talk:2'},
  {n:'Bottom trimmer, TO 2W',what:'How loud the 4-wire people are for the 2-wire side.',p:Q([15],[17]),go:'a:talk:4'},
  {n:'Still too loud or too soft',what:'4-wire side: try another 4W LEVEL REF SEL position. 2-wire side, other than Audiocom, TW and Clear-Com: change the level at that system.',p:Q([15],[17])}]},
 {n:'Mode switches inside',what:'Four small switches on the circuit board. S301 is for System B, S302 for System A. Take off six screws at the back and the top cover to reach them.',p:Q([16],[19]),items:B?[
  {n:'Full duplex',what:'Both sides can talk at the same time.',p:19,go:'mode:0',opts:'All open',def:'Yes'},
  {n:'Half duplex',what:'One side talks at a time. The 4-wire side goes first.',p:19,go:'mode:1',opts:'1 closed'},
  {n:'Tone test',what:'Turns off the part that holds back tones, so a test tone gets through.',p:19,go:'mode:2',opts:'4 closed'}]:[
  {n:'1: half and full duplex',what:'The unit switches between the two by itself. Good in noisy places and against feedback.',p:16,go:'mode:0',opts:'All off',def:'Yes'},
  {n:'2: switched full duplex',what:'Goes to full duplex 3 to 9 seconds after talk starts on the 4-wire line, and back 60 to 90 seconds after it ends. The manual prefers this for many jobs, such as fast teamwork.',p:16,go:'mode:1',opts:'1 on'},
  {n:'3: locked full duplex',what:'As 2, but it stays in full duplex until the power goes off.',p:16,go:'mode:2',opts:'1 and 4 on'},
  {n:'4: half and full duplex, more sensitive',what:'As 1, with higher sensitivity.',p:16,go:'mode:3',opts:'3 on'}]},
 {n:'Call signals',what:'Only with the call signal option card inside.',p:Q([5,11,13],[5,12,15]),items:[
  {n:'Call comes in from the 2-wire line',what:'The power light flashes. The meters help to see which line it is.',p:Q([7,15],[9,17]),go:'call'},
  {n:'Send a call to the 2-wire line',what:'Close a contact between pins 4 and 8 of the AUX connector.',p:Q([11,13],[13,15])},
  {n:'Clear-Com',what:'Put a jumper between pins 3 and 8 of the cable plug, or a switch. Without it, call signals do not work. Other systems do not need the jumper.',p:Q([11,13],[13,15])}]}]};
const SSA3_TABS=()=>[
 {n:'Buttons',what:'Two buttons for each system.',p:11,items:[
  {n:'Channel Select',what:'Out is channel 1, in is channel 2. Clear-Com needs channel 2.',p:[5,11],go:'a:ch'},
  {n:'Test',what:'Hold it while you null that 2-wire line. You hear what is left of the test signal in the headset.',p:11,go:'a:test'}]},
 {n:'Null the line',what:'Take away the echo of your own signal. Do this for each 2-wire line.',p:11,items:[
  {n:'1. Start position',what:'to RTS, from RTS, Low and Med in the middle, Duck fully clockwise, Hi fully counterclockwise, Volume at 10 o\'clock.',p:11,go:'a:pre'},
  {n:'2. Hold Test',what:'With the tone, just listen. With the voice test, say "ahhh" into the microphone.',p:11,go:'a:test'},
  {n:'3. Turn Med, then Hi, then Low',what:'Turn each one until the sound in the headset is softest.',p:11,go:'a:med'},
  {n:'4. Let go of Test',what:'Now set the levels.',p:11}]},
 {n:'Levels',what:'Two trimmers for each system.',p:11,items:[
  {n:'to RTS',what:'Level towards the 2-wire line.',p:11,go:'a:to'},{n:'from RTS',what:'Level from the 2-wire line.',p:11,go:'a:fr'},
  {n:'How to set them',what:'Let two people talk on the 4-wire side and two on the 2-wire side. Turn the trimmers until everyone hears everyone about equally loud.',p:11},
  {n:'Duck',what:'Only if you get feedback with both sides open. Turn it a very small amount counterclockwise.',p:11,go:'a:duck',opts:'0 to 30 dB'}]},
 {n:'Back switches',what:'One for each 2-wire line.',p:[8,11],items:[
  {n:'Unbalanced',what:'Out. For RTS TW and Clear-Com.',p:[5,8],opts:'Out'},{n:'Balanced',what:'In. For Audiocom.',p:[5,8,9],go:'s101',opts:'In'}]},
 {n:'Jumpers inside',what:'On the circuit board.',p:9,items:[
  {n:'Test signal',what:'W2 is a test tone. W3 is your own voice through the headset microphone.',p:9,opts:'W2, W3'},
  {n:'Clear-Com call light',what:'With the option card: move W103 (System A) or W203 (System B) to 2,3. Then put a jumper on J103 pins 7 and 20 (A) or 12 and 25 (B).',p:9,opts:'2,3'}]}];
if(typeof module!='undefined')module.exports=SSA_TABS;
