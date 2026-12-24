/* Data of the TIF-2000A from the tables of the manual. PDF page = printed page. */
/* Table 5: 64 passwords. The place in the list is the binary value of SW1 (1) to SW6 (32), on = 1. */
const TF_PW='4788 7777 4687 1058 1484 7033 5907 0935 3780 1450 6927 8303 8336 6080 2957 5851 9599 8206 4740 4573 8830 0620 3339 9850 7356 9146 9991 3881 4240 1063 8632 4234 0851 0674 0015 6294 9954 1079 9030 0166 9556 8054 6293 6611 6367 1529 2756 8313 1656 7642 1653 1603 4373 3574 4764 3868 5719 3927 6857 5487 3252 0401 6409 4343'.split(' ');
const TF_RING={1:[0,0],2:[1,0],4:[0,1],8:[1,1]},TF_LEN={4:[0,0],3:[1,0],2:[0,1],1:[1,1]};
/* Settings of the rear switch S201 and the two switches inside, S202 and S203 */
const TF_ROWS=[
 {k:'auto',n:'Auto-answer',o:[[0,'Off'],[1,'On']],w:'Back 1',p:[11]},{k:'ring',n:'Ring signal on keypanels',o:[[0,'Off'],[1,'On']],w:'Back 2',p:[11]},{k:'pw',n:'Password required',o:[[0,'Off'],[1,'On']],w:'Back 3',p:[12]},{k:'dup',n:'Full duplex',o:[[0,'All the time'],[1,'Only with audio']],w:'Back 8',p:[12]},
 {k:'rc',n:'Rings before it answers',o:[[1,'1'],[2,'2'],[4,'4'],[8,'8']],w:'S202, 1 and 2',p:[14,15]},{k:'pulse',n:'Dialing',o:[[0,'DTMF'],[1,'Pulse']],w:'S202, 3',p:[14]},{k:'p2p',n:'Point-to-point seize',o:[[0,'Off'],[1,'On']],w:'S202, 4',p:[15]},{k:'otd',n:'One touch dial',o:[[0,'Off'],[1,'On']],w:'S202, 5',p:[15]},{k:'fast',n:'Fast seize',o:[[0,'Off'],[1,'On']],w:'S202, 6',p:[16]},{k:'half',n:'Forced full duplex',o:[[0,'Allowed'],[1,'Never']],w:'S202, 7',p:[12,16]},{k:'duck',n:'Audio ducking',o:[[0,'Off'],[1,'On']],w:'S202, 8',p:[16]}];
const TF_TABS=()=>[
 {n:'Switches on the back',what:'Eight small switches, S201, for the settings people change most.',p:[11,12,13],items:[
  {n:'1, auto-answer',what:'Down: the unit answers by itself after the number of rings set inside. Up: the line rings until someone answers on a keypanel or presses Select.',p:[11],go:'auto'},
  {n:'2, ring signal',what:'Down: keypanels that are set up to receive it make an audible ring when the line rings.',p:[11],go:'ring'},
  {n:'3, password',what:'Down: after an automatic answer the caller must first enter a password on the phone.',p:[12],go:'pw'},
  {n:'4 to 7, address',what:'The address of the intercom port, in binary. Switch 4 counts 1, switch 5 counts 2, switch 6 counts 4 and switch 7 counts 8. Down counts, up does not.',p:[12,13,14],go:'port'},
  {n:'8, full duplex',what:'Up: full duplex all the time. Down: only while there is audio. It works only while inside switch S202-7 is off.',p:[12],go:'dup'}]},
 {n:'Switches inside, S202',what:'You reach them by taking off the top cover.',p:[14,15,16],items:[
  {n:'1 and 2, ring count',what:'About 1, 2, 4 or 8 rings before the unit answers. No effect unless auto-answer is on.',p:[14,15],go:'rc'},
  {n:'3, dialing',what:'Off: DTMF tones. On: pulse dialing.',p:[14],go:'pulse'},
  {n:'4, point-to-point seize',what:'On: the line is taken as soon as someone presses the talk key for this unit.',p:[15],go:'p2p'},
  {n:'5, one touch dial',what:'On: when the line is free, the unit dials the number in memory 1 as soon as any keypanel closes a point-to-point talk key to it.',p:[15],go:'otd'},
  {n:'6, fast seize',what:'On, together with auto-answer: the unit answers at the start of the first ring. The keypanels then do not ring.',p:[16],go:'fast'},
  {n:'7, duplex',what:'Off, as it leaves the factory: full duplex as set with switch 8 on the back. On: never forced into full duplex.',p:[12,16],go:'half'},
  {n:'8, audio ducking',what:'On: helps to stop feedback between the intercom and the telephone.',p:[16],go:'duck'}]},
 {n:'Switches inside, S203',what:'The password.',p:[16,18],items:[
  {n:'1 to 6, password',what:'Pick one of 64 fixed codes. Switch 6 must match a chip on the board, so only 32 codes fit your unit: off for the chip M-985-01, on for the chip M-982-02.',p:[16,18],go:'code'},
  {n:'7 and 8, length',what:'Use all four digits of the code, or only the first 3, 2 or 1.',p:[16],go:'len'}]},
 {n:'Call in from a phone',what:'What a caller hears and can press.',p:[24,25,26],items:[
  {n:'Beeps',what:'No password: one beep when the unit is ready. With a password: two beeps ask for it, one beep means right, two beeps mean wrong. After three wrong tries the unit hangs up. Three beeps: the intercom is off or absent.',p:[25],go:'call'},
  {n:'Keys 1 to 7',what:'Turn talk and listen of that key on or off. Key 1 is on by itself after an automatic answer.',p:[24,26],go:'call'},
  {n:'Key 8',what:'Turns talk and listen on or off for keys 8 to 15, the panels that ring.',p:[24,26],go:'call'},
  {n:'Key 0',what:'Turns everything off, without hanging up.',p:[25,26],go:'call'},
  {n:'* and then 1 to 8',what:'Turns only listening on or off.',p:[26],go:'call'},
  {n:'* and then #',what:'Hangs up. More reliable than waiting for the phone system to pass it on.',p:[25,26],go:'call'},
  {n:'Key 9',what:'Programming mode, to give keys another assignment. The manual advises against it, because the caller gets no feedback. *9 leaves it, *0 leaves it and turns all keys off.',p:[26]}]},
 {n:'Dial out from a keypanel',what:'T is the talk key that is programmed to this unit. PHONE is the 4 on the keypad.',p:[21,22,23],items:[
  {n:'KP-32: dial a number',what:'Press the listen key. Enter PHONE, PGM, T and leave the talk key latched. Dial. Turn the talk key off for a moment to leave dial mode.',p:[22]},
  {n:'KP-12 or KP-32 with a phone key',what:'Tap the phone key. Tap SEL to pick MAN DIAL. Dial with the intercom keys. Tap SEL to pick END DIAL.',p:[22]},
  {n:'# and *',what:'PGM dials #. CLR dials *, but you must press it twice.',p:[22]},
  {n:'Hang up',what:'PHONE, CLR, T.',p:[22]},{n:'Dial the last number again',what:'In dial mode: CLR, 0, 0.',p:[23]},{n:'Speed dial',what:'In dial mode: CLR and a two-digit code. There are 24 memories.',p:[23]},{n:'Store a speed dial number',what:'After dialing, before you leave dial mode: CLR, PGM and two digits. A number can have up to 25 digits, and *99 makes a pause.',p:[23]}]}];
