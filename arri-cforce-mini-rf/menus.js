/* ARRI cforce mini RF buttons and lights, from the user manual. p = page. s = how menu.html opens it: a:<action> or l:<light> */
const CFMENU=(()=>{
const i=(go,n,at,p,what,s,o={})=>({go,n,at,p,what,s,...o});
const tabs=[
{n:'Upper button',p:14,items:[
 i('axis','Motor axis','Press the upper button short',[14,20],'Chooses what this motor drives. It must match the lens ring that the gear sits on.','a:axis',{opts:'Focus, iris, zoom',k:'fiz focus iris zoom assign'}),
 i('cal','Motor calibration','Hold the upper button for 3 seconds',[14,20],'The motor looks for both ends of the lens by itself. A short press on the same button stops it. You can also start it from the hand unit.','a:cal',{warn:'The gear turns. Keep your fingers away from it.',k:'calibrate end stops'}),
 i('flip','Flip screen','Open System info, then press the upper button short',14,'Turns the text on the display upside down, for a motor that hangs the other way around.','a:flip',{k:'rotate upside down'})]},
{n:'Lower button',p:14,items:[
 i('rf','Radio channel','Press the lower button short',[14,16,17,28],'Opens the Radio menu. Press again until you see the channel you need. The motor sets it by itself after 3 seconds.','a:rf',{opts:'OFF, 0 to 13, Client',k:'rf wireless frequency'}),
 i('off','Radio OFF','In the Radio menu',17,'The radio is off, but the motor still is the master of the wired devices.','a:off',{k:'wired master'}),
 i('client','Client','In the Radio menu',[17,24],'The radio is off and another device is the master. The motor then works like a cforce motor without radio. Choose this with an ALEXA Mini, ALEXA Mini LF, UMC-4 or AMC-1.','a:client',{k:'master alexa mini umc-4 amc-1'}),
 i('info','System info','Hold the lower button for 3 seconds',[14,15],'Shows the firmware version.','a:info',{k:'version software sup'}),
 i('region','Region settings','Hold the lower button for 6 seconds',[14,15,16,20],'Radio rules differ per country. Press short to step through the regions. Choose World when yours is not listed.','a:region',{opts:'Australia AU, Canada CA, China CN, Egypt EG, Europe EU, Hong Kong HK, India IN, Japan JP, New Zealand NZ, Philippines PH, Singapore SG, South Africa ZA, South Korea KR, Taiwan TW, Thailand TH, UAE AE, USA US, World WORLD',warn:'If the camera is the master and has its own radio with a region setting, turn off the radio of the motor.',k:'country code'})]},
{n:'Lights',p:18,items:[
 i('lu','Light of the upper button','Upper button',18,'Shows how the motor is doing.','l:0',{opts:'solid green: ready. Green flashing: passive. Green and red flashing: no motor master. Yellow flashing: calibrating. Green and yellow flashing: needs calibration. Solid yellow: calibration timeout. Solid red: supply below 10 V',k:'led status color'}),
 i('ll','Light of the lower button','Lower button',18,'Shows how the radio is doing.','l:7',{opts:'solid green: ready and connected. Yellow and red flashing: another master uses this channel. Solid red: starting up or a hardware fault. Red flashing: update',k:'led status color'}),
 i('timeout','Display goes dark','After 3 seconds',14,'The main screen turns off after 3 seconds. That is normal.','a:dark',{k:'screen off sleep'})]}
];
return {title:'Buttons and lights',frame:'menu.html',intro:'Try the two buttons and see what the lights mean. ARRI’s manual only pictures the FOCUS screen, so the copy tells you in words what the other screens are for.',tabs}})();
