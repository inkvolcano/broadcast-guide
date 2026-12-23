/* DIP switches of the Encore beltpacks. on/off = what the position does, d = factory position (1 = ON). RS-701: quick guide 399G034, RS-702/703: 399G054C. */
const ENCSW=id=>{const two=id!='rs701',A=two?' channel A':'',P=two?2:1,ch=(c,n)=>[
  {n:'Min volume'+n,on:'Silent at lowest volume',off:'Not silent at lowest volume',d:1,what:'Decides if you still hear something with the volume wheel fully down.'}];
 const L=[{n:'Mic type',on:'Dynamic microphone',off:'Electret microphone',d:1,what:'Match this to the microphone of your headset.'},
  {n:'Headset output level',on:'High',off:'Low',d:0,what:'Sets how loud the headset output is.'},...ch('A',A),
  {n:'LEDs on/off',on:'Lights work normally',off:'All lights stay dark',d:1,what:'Switches all lights on the top off, for work in the dark.'},
  {n:'Call-on-talk'+A,on:'Talk also sends a call',off:'Talk sends no call',d:0,what:'Sends a call signal by itself when Talk is on.'},
  {n:'Talk latch'+A,on:'A tap keeps Talk on',off:'Talk works only while you hold it',d:1,what:'Decides if Talk can stay on after a tap.'}];
 if(two)L.push(...ch('B',' channel B'),
  id=='rs703'?{n:'RTS or Clear-Com',on:'RTS',off:'Clear-Com',d:0,what:'Matches the beltpack to the type of line. Use ON for a standard RTS line.',warn:'Switch the power off and on again after you change it.'}:{n:'Not used on the RS-702',d:0,what:'This switch only has a function on the RS-703.'},
  {n:'Call-on-talk channel B',on:'Talk also sends a call',off:'Talk sends no call',d:0,what:'Sends a call signal by itself when Talk is on.'},
  {n:'Talk latch channel B',on:'A tap keeps Talk on',off:'Talk works only while you hold it',d:1,what:'Decides if Talk can stay on after a tap.'});
 return L.map((q,i)=>({...q,no:i+1,p:q.on?P:'3 (datasheet)'}))};
