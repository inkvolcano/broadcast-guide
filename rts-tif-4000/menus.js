/* Data of the TIF-4000 from the tables of the manual. PDF page = printed page + 4. */
/* Table 5: 64 passwords. The place in the list is the binary value of SW1 (1) to SW6 (32), on = 1. */
const TF_PW='4788 7777 4687 1058 1484 7033 5907 0935 3780 1450 6927 8303 8336 6080 2957 5851 9599 8206 4740 4573 8830 0620 3339 9850 7356 9146 9991 3881 4240 1063 8632 4234 0851 0674 0015 6294 9954 1079 9030 0166 9556 8054 6293 6611 6367 1529 2756 8313 1656 7642 1653 1603 4373 3574 4764 3868 5719 3927 6857 5487 3252 0401 6409 4343'.split(' ');
const TF_RING={1:[0,0],2:[1,0],4:[0,1],8:[1,1]},TF_LEN={4:[0,0],3:[1,0],2:[0,1],1:[1,1]};
/* Settings of the three switches on each card, S201, S202 and S203 */
const TF_ROWS=[
 {k:'auto',n:'Auto-answer',o:[[0,'Off'],[1,'On']],w:'S201, 1',p:[13]},{k:'ring',n:'Ring signal on keypanels',o:[[0,'Off'],[1,'On']],w:'S201, 2',p:[13]},{k:'pw',n:'Password required',o:[[0,'Off'],[1,'On']],w:'S201, 3',p:[14]},{k:'dup',n:'Full duplex',o:[[0,'All the time'],[1,'Only with audio']],w:'S201, 8',p:[16]},
 {k:'rc',n:'Rings before it answers',o:[[1,'1'],[2,'2'],[4,'4'],[8,'8']],w:'S202, 1 and 2',p:[17]},{k:'pulse',n:'Dialing',o:[[0,'DTMF'],[1,'Pulse']],w:'S202, 3',p:[17]},{k:'p2p',n:'Point-to-point seize',o:[[0,'Off'],[1,'On']],w:'S202, 4',p:[17]},{k:'otd',n:'One touch dial',o:[[0,'Off'],[1,'On']],w:'S202, 5',p:[17]},{k:'fast',n:'Fast seize',o:[[0,'Off'],[1,'On']],w:'S202, 6',p:[18]},{k:'half',n:'Forced full duplex',o:[[0,'Allowed'],[1,'Never']],w:'S202, 7',p:[16,18]},{k:'duck',n:'Audio ducking',o:[[0,'Off'],[1,'On']],w:'S202, 8',p:[18]}];
const TF_TABS=()=>[
 {n:'Switches on the card, S201',what:'Eight small switches on each card, for the settings people change most. Set them before you put the card in the frame.',p:[13,14,15,16],items:[
  {n:'1, auto-answer',what:'Down: the card answers by itself after the number of rings set with S202. Up: the line rings until someone answers on a keypanel or presses Select.',p:[13],go:'auto'},
  {n:'2, ring signal',what:'Down: keypanels that are set up to receive it make an audible ring when the line rings.',p:[13],go:'ring'},
  {n:'3, password',what:'Down: after an automatic answer the caller must first enter a password on the phone.',p:[14],go:'pw'},
  {n:'4 to 7, address',what:'The address of the intercom port, in binary. Switch 4 counts 1, switch 5 counts 2, switch 6 counts 4 and switch 7 counts 8. Down counts, up does not. Set the address before you put the card in the frame.',p:[14,15,16],go:'port'},
  {n:'8, full duplex',what:'Open: full duplex all the time. Closed: only while there is audio. It works only while S202-7 is off.',p:[16],go:'dup'}]},
 {n:'Switches on the card, S202',what:'You reach them by taking the card out of the frame.',p:[17,18],items:[
  {n:'1 and 2, ring count',what:'About 1, 2, 4 or 8 rings before the card answers. No effect unless auto-answer is on.',p:[17],go:'rc'},
  {n:'3, dialing',what:'Off: DTMF tones. On: pulse dialing.',p:[17],go:'pulse'},
  {n:'4, point-to-point seize',what:'On: the line is taken as soon as someone presses the talk key for this line.',p:[17],go:'p2p'},
  {n:'5, one touch dial',what:'On: when the line is free, the card dials the number in memory 1 as soon as any keypanel closes a point-to-point talk key to it.',p:[17],go:'otd'},
  {n:'6, fast seize',what:'On, together with auto-answer: the card answers at the start of the first ring. The keypanels then do not ring.',p:[18],go:'fast'},
  {n:'7, duplex',what:'Off, as it leaves the factory: full duplex as set with S201-8. On: never forced into full duplex.',p:[16,18],go:'half'},
  {n:'8, audio ducking',what:'On: helps to stop feedback between the intercom and the telephone.',p:[18],go:'duck'}]},
 {n:'Switches on the card, S203',what:'The password.',p:[18,21],items:[
  {n:'1 to 6, password',what:'Pick one of 64 fixed codes. Switch 6 must match a chip on the card, so only 32 codes fit your card: open (off) for the chip that the manual calls M-985-0, closed (on) for the M-982-02.',p:[18,21],go:'code'},
  {n:'7 and 8, length',what:'Use all four digits of the code, or only the first 3, 2 or 1.',p:[18],go:'len'}]},
 {n:'Call in from a phone',what:'What a caller hears and can press.',p:[26,27,28],items:[
  {n:'Beeps',what:'No password: one beep when the card is ready. With a password: two beeps ask for it, one beep means right, two beeps mean wrong. After three wrong tries the card hangs up. Three beeps: the intercom is off or absent.',p:[27],go:'call'},
  {n:'Keys 1 to 7',what:'Turn talk and listen of that key on or off. Key 1 is on by itself after an automatic answer.',p:[26,28],go:'call'},
  {n:'Key 8',what:'Turns talk and listen on or off for keys 8 to 15, the panels that ring.',p:[26,28],go:'call'},
  {n:'Key 0',what:'Turns everything off, without hanging up.',p:[27,28],go:'call'},
  {n:'* and then 1 to 8',what:'Turns only listening on or off.',p:[28],go:'call'},
  {n:'* and then #',what:'Hangs up. More reliable than waiting for the phone system to pass it on.',p:[27,28],go:'call'},
  {n:'Key 9',what:'Programming mode, to give keys another assignment. The manual advises against it, because the caller gets no feedback. *9 leaves it, *0 leaves it and turns all keys off.',p:[28]}]},
 {n:'Dial out from a keypanel',what:'T is the talk key that is programmed to this line. PHONE is the 4 on the keypad.',p:[23,24,25],items:[
  {n:'Dial a number',what:'Press the listen key. Enter PHONE, PGM, T and leave the talk key latched. Dial. Turn the talk key off for a moment to leave dial mode.',p:[24]},
  {n:'KP-12 or KP-32 with a phone key',what:'Tap the phone key. Tap SEL to pick MAN DIAL. Dial with the intercom keys. Tap SEL to pick END DIAL.',p:[24]},
  {n:'# and *',what:'PGM dials #. CLR dials *, but you must press it twice.',p:[24]},
  {n:'Hang up',what:'PHONE, CLR, T.',p:[24]},{n:'Dial the last number again',what:'In dial mode: CLR, 0, 0.',p:[25]},{n:'Speed dial',what:'In dial mode: CLR and a two-digit code. There are 24 memories.',p:[25]},{n:'Store a speed dial number',what:'After dialing, before you leave dial mode: CLR, PGM and two digits. A number can have up to 25 digits, and *99 makes a pause.',p:[25]}]}];
