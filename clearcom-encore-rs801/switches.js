/* DIP switches of the RS-801-IM, quick reference guide 399G258. on/off = what the position does, d = factory position (1 = ON). */
const SW8=[{n:'Mic type',on:'Dynamic microphone',off:'Electret microphone',d:1,what:'Match this to the microphone of your headset.'},
 {n:'Headset output level',on:'High',off:'Low',d:0,what:'Sets how loud the headset output is.'},
 {n:'Min volume',on:'Silent at lowest volume',off:'Not silent at lowest volume',d:1,what:'Decides if you still hear something with the volume wheel fully down.'},
 {n:'LEDs on/off',on:'Lights work normally',off:'All lights stay dark',d:1,what:'Switches all lights on the top off, for work in the dark.'},
 {n:'Call-on-talk',on:'Talk also sends a call',off:'Talk sends no call',d:0,what:'Sends a call signal by itself when Talk is on.'},
 {n:'Talk latch',on:'A tap keeps Talk on',off:'Talk works only while you hold it',d:1,what:'Decides if Talk can stay on after a tap.'}].map((q,i)=>({...q,no:i+1,p:1}));
/* the RS-802-IM datasheet names these settings, but not which switch does what */
const SET8=[['Microphone','Electret or dynamic headset'],['Lowest volume','A minimum level or silent, for each channel'],['Lights','On or off'],['Call on Talk','For channel A and channel B'],['Talk latch','For channel A and channel B']];
