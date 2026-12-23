/* The eight option switches and two termination switches on the rear of the MS-702. Manual 810342Z, PDF page 14. All option switches are OFF (up) as standard, both terminations ON. */
const MSOPT=[
 {n:'Mom Talk A',on:'Talk A works only while you hold it',off:'A quick press keeps Talk A on',what:'Turns the latch of Talk button A off.'},
 {n:'Mom Talk B',on:'Talk B works only while you hold it',off:'A quick press keeps Talk B on',what:'Turns the latch of Talk button B off.'},
 {n:'Call On Talk A',on:'Talk A also sends a call',off:'Talk A sends no call',what:'Puts a call signal on channel A when you talk. It can start functions on other stations that react to a call.'},
 {n:'Call On Talk B',on:'Talk B also sends a call',off:'Talk B sends no call',what:'Puts a call signal on channel B when you talk. It can start functions on other stations that react to a call.'},
 {n:'Intrpt Annc',on:'Announcements are not heard on the intercom',off:'The microphone stays on the intercom',what:'Takes your microphone off the intercom lines while you hold Announce.'},
 {n:'Intrpt Ext. IFB',on:'IFB keys take the microphone off the intercom',off:'The microphone stays on the intercom',what:'For use with a Clear-Com IFB system on the Hot Mic output. You can then cue talent without being heard on the intercom.'},
 {n:'Long Line A',on:'For a long cable on channel A',off:'Normal cable length',what:'Set it ON if the cable of channel A gets close to 305 m (1,000 ft) or longer. The sidetone null depends on it.'},
 {n:'Long Line B',on:'For a long cable on channel B',off:'Normal cable length',what:'Set it ON if the cable of channel B gets close to 305 m (1,000 ft) or longer. The sidetone null depends on it.'}];
