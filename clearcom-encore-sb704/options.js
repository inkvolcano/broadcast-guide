/* The option switches of the SB-704: behind the access panel (24) and on the rear (4). Manual 810346Z, PDF pages 13 to 15.
   All are up as shipped, except the headset limiter (HS), which is down (on). Terminations are on. */
const ABCD=['A','B','C','D'];
const M4=[
 {id:'hs',n:'HS Lim',ch:[''],d:1,on:'The limiter protects your hearing',off:'The headset can get very loud',what:'Limits the highest level in the headset.',use:'Leave it on, unless you need a very high volume.',p:13},
 {id:'int',n:'Program Interrupt',ch:['B','C','D'],on:'Talk interrupts the program on this channel',off:'The program keeps playing while you talk',what:'Makes your voice replace the program sound on a channel (IFB).',use:'Channel A has no interrupt. A jumper inside (J10) can make a call signal interrupt the program instead of Talk.',p:[13,29]},
 {id:'ac',n:'Auto-Call',ch:ABCD,on:'Talk also sends a call signal',off:'Talk sends no call signal',what:'Sends a call signal whenever Talk is on for this channel.',p:[12,13]},
 {id:'al',n:'Auto-Talk/Listen',ch:ABCD,on:'Talk also switches Listen on',off:'Listen only changes when you press it',what:'Switches Listen on whenever Talk is on for this channel.',p:[11,13]},
 {id:'ld',n:'Talk Latch Disable',ch:ABCD,on:'Talk only works while you hold it',off:'A quick press keeps Talk on',what:'Stops the Talk button of a channel from staying on.',p:[11,14]},
 {id:'po',n:'Program On/Off',ch:ABCD,on:'The channel hears the main program',off:'The channel does not get the main program',what:'Sends the main program input to a channel.',use:'It does not change the four program inputs on the Auxiliary connector: they always go to their channel.',p:14},
 {id:'ll',n:'Line Length',ch:ABCD,up:'Short',dn:'Long',on:'For cables over 122 m (400 ft)',off:'For cables under 122 m (400 ft)',what:'Matches the null circuit of a channel to the cable length.',use:'If you cannot get a good null, try the other position.',p:14}];
const M4S=Object.fromEntries(M4.flatMap(g=>g.ch.map(c=>[g.id+c,{g,c}])));
