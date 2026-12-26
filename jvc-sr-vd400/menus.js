/* Menus of the JVC SR-VD400 and SR-VDA300, from JVC's instructions LPT0789-001B (92 pages) and LPT0788-001C (80 pages). PDF page = printed page in both.
   P(a,b): a = page in the manual of the SR-VD400, b = page in the manual of the SR-VDA300. * factory setting. v value that the manual shows as an example. a = what OK does. */
const IDS=['400','300'],FILE={400:'LPT0789-001B.pdf',300:'LPT0788-001C.pdf'},PGS={400:92,300:80},NM={400:'SR-VD400',300:'SR-VDA300'},urlOf=m=>'https://manuals.jvckenwood.com/download/files/'+FILE[m];
const pagesOf=(l,m)=>{const a=l&&l.ab?l.ab[m=='400'?0:1]:l;return [...new Set([a].flat().filter(Boolean))].sort((x,y)=>x-y)},P2=(a,b)=>({ab:[a,b]});
const I=(n,p,what,o,x={})=>({n,p,what,o,...x}),ONLY=(m,i)=>({...i,m}),AN='Only for S-VHS and VHS.';
const FUN=[
{n:'VIDEO FUNCTION',t3:'FUNCTION SET/VIDEO (VHS)',p:P2(56,49),items:[
 I('V. CALIBRATION',P2(56,49),'Checks the tape when you play it or start to record, and adjusts for the best picture.','*ON|OFF',{n3:'V, CALIBRATION',x:AN,w:'While it checks, about the first 7 seconds are not recorded. Press REC and PAUSE first, wait, and then press PLAY.'}),
 I('PICTURE CONTROL',P2(56,49),'Look of the picture during playback.','*AUTO|EDIT|SOFT|SHARP',{x:'EDIT is for copying tapes, SOFT is for worn tapes with noise and SHARP is for cartoons. '+AN,w:'It shows NORM instead of AUTO when V. CALIBRATION is OFF.'}),
 I('DIGITAL R3',P2(56,49),'Sharpens the edges in the picture.','*ON|OFF',{x:AN,w:'Set it to OFF when you play a tape here to copy it.'}),
 I('VIDEO STABILIZER',P2(56,49),'Takes away up and down shaking when you play a tape from another recorder.','ON|*OFF',{x:'It works only for tapes recorded in EP mode.',w:'Set it to OFF again after you watched the tape.'})]},
{n:'AUDIO FUNCTION',p:P2(57,50),items:[
 ONLY('400',I('STD AUDIO REC MODE',57,'Sound that is recorded in STD mode.','STANDARD|*PCM&STANDARD',{x:'STANDARD records MP2 sound and gives more room to the picture. PCM&STANDARD adds PCM sound.'})),
 ONLY('400',I('DV AUDIO REC',57,'Which sound channels are recorded from a DV camcorder with four channels.','*AUDIO1|AUDIO2|1+2MIX')),
 I('OPTICAL OUT',P2(57,50),'What goes out of the optical sound output.','*Dolby D|2CH-PCM|STREAM',{o3:'*Dolby D|2CH-PCM',x:'Dolby D is for a device with a Dolby Digital decoder. 2CH-PCM is for a device without one.'}),
 I('2ND AUDIO REC',P2(57,50),'Records the second language (SAP) of a TV program.','ON|*OFF',{w:'With ON, the main sound of a program with SAP is not recorded.'})]},
{n:'IN/OUT FUNCTION',p:P2(58,51),items:[
 I('TV OUTPUT 1',P2(58,51),'Changes the format of high definition pictures for the monitor.','*720to1080|NO CONV.|ALLto480i',{x:'720to1080 changes 720p to 1080i. NO CONV. changes nothing. ALLto480i makes everything 480i.',w:'The S-VIDEO and VIDEO outputs give no picture from a high definition or 480p tape, unless you choose ALLto480i.'}),
 I('TV OUTPUT 2',P2(58,51),'Shape of your monitor.','*WIDE 16:9|NORMAL 4:3',{o3:'*WIDE16:9|NORM4:3'}),
 I('FRONT AUX F-1',P2(58,51),'Which video connector on the front you use for input F-1.','*VIDEO|S-VIDEO'),
 I('REAR AUX L-1',P2(58,51),'Which video connector on the rear you use for input L-1.','*VIDEO|S-VIDEO'),
 I('REAR AUX L-2',P2(58,51),'Which video connector on the rear you use for input L-2.','*VIDEO|S-VIDEO')]},
{n:'ADDITIONAL',p:P2(59,52),items:[
 I('AUTO SP→EP TIMER',P2(59,52),'Changes a timer recording from SP to EP by itself when the tape is too short.','ON|*OFF',{x:AN,w:'If you set more than one recording, the later ones may not fit on the tape.'}),
 I('AUTO TIMER',P2(59,52),'Goes to timer standby by itself when you switch the recorder off.','ON|*OFF'),
 I('SUPERIMPOSE',P2(59,52),'Shows texts about what the recorder does over the picture.','*ON|OFF',{w:'Set it to OFF when you play a tape here to copy it, or the texts are recorded too.'}),
 I('GRAY BACK',P2(59,52),'Shows a gray screen when there is no signal.','*ON|OFF'),
 I('POWER SAVE',P2(59,52),'Uses less power while the recorder is off. The display then shows no clock.','ON|*OFF',{n3:'POWER SAVE MODE',w:'The recorder needs more time to start.'}),
 ONLY('300',I('FRONT DISPLAY',52,'What the ring of lines on the front display shows.','*TAPE RUN|A. LEVEL|OFF',{x:'TAPE RUN shows the time left on the inside and the place on the tape on the outside. A. LEVEL shows the sound level, right on the inside and left on the outside.'})),
 I('S-VHS MODE',P2(60,53),'Records in S-VHS or in VHS quality on S-VHS and D-VHS tapes.','*ON|OFF',{x:'A VHS tape always gets VHS quality, unless you use S-VHS ET.'}),
 I('AV COMPU-LINK',P2([60,69],53),'How the REMOTE PAUSE/AV COMPULINK connector works.','*ON|OFF',{x:'ON is for JVC equipment with AV COMPULINK. OFF makes it a REMOTE PAUSE connector.'}),
 ONLY('400',I('S-VHS ET',61,'Records on a VHS tape in S-VHS quality.','ON|*OFF',{x:'The S-VHS lamp on the display lights. V. CALIBRATION must be ON.'})),
 ONLY('400',I('DISPLAY',61,'Switches the front display off. Only : stays on.','*ON|OFF'))]}];
const FN=m=>({n:'FUNCTION SET UP',p:P2(55,48),what:'Picture, sound, connections and other settings.',s:FUN.map(g=>({...g,items:g.items.filter(i=>!i.m||i.m==m).map(i=>({...i,n:m=='300'&&i.n3||i.n,o:m=='300'&&i.o3||i.o}))}))});
const CLK=(m,n,n3)=>I(m=='300'?n3:n,P2([10,11,12],[10,11,12]),'Sets the clock.','',{a:'end'});
const MENUS={400:[FN('400'),
 {n:'TUNER SET UP',p:13,what:'Channels of the built-in TV tuner.',s:[
  {n:'TUNER SET',p:13,items:[I('BAND',[13,14],'Aerial TV or cable TV.','',{v:'TV'}),I('AUTO CH SET',13,'Finds the channels by itself.','',{a:'scan'}),I('MANUAL CH SET',14,'Adds or skips channels one by one.','',{a:'end'})]},
  {n:'CABLE SET UP',p:16,items:[],what:'Lets the recorder change channels on a cable box, with the controller on CABLE BOX.'},{n:'DBS SET UP',p:19,items:[],what:'Lets the recorder change channels on a satellite receiver.'}]},
 {n:'INITIAL SET UP',p:10,what:'Clock, guide channels, JLIP and i.LINK.',s:[
  {n:'CLOCK SET',p:10,items:[I('AUTO CLOCK SET',[10,11],'Sets the clock from the signal of a TV channel.','',{a:'end'}),I('MANUAL CLOCK SET',12,'Sets the clock by hand.','',{a:'end'}),I('AUTO CLOCK',[9,10],'Keeps the clock right by itself.','*ON|OFF')]},
  {n:'GUIDE CHANNEL',p:36,items:[],what:'Links guide channel numbers to your own channel numbers, for timer codes.'},
  {n:'OTHER',p:62,items:[I('JLIP ID',65,'Number of this recorder for control over JLIP, from 1 to 99.','',{v:'1',num:1}),I('LINC',62,'Makes the control link to a device on i.LINK.','*AUTO|OFF',{x:'Choose OFF if a DV camcorder does not work on i.LINK.'}),I('RESET NUMBER',62,'Gives the i.LINK devices new numbers. Connect them again one by one afterwards.','',{a:'reset'})]}]}],
300:[{n:'Password SET UP',p:46,what:'Password for a PRO HD recording. The SR-VD400 needs it to play the tape.',s:[{n:'Password SET UP',flat:1,p:46,items:[
  I('Password',46,'Switches the password on or off.','Enabled|Disabled',{w:'Set it before you record. A tape can hold only one password.'}),I('Lock number',46,'The password: a number from 0 to 65534.','',{v:'0'}),I('[P]',46,'Only for service.','',{a:'svc'})]}]},FN('300'),
 {n:'TUNER SET UP',p:13,what:'Channels of the built-in TV tuner.',s:[{n:'TUNER SET UP',flat:1,p:13,items:[I('BAND',[13,14],'Aerial TV or cable TV.','',{v:'CATV'}),I('AUTO CHANNEL SET UP',13,'Finds the channels by itself.','',{a:'scan'}),I('MANUAL CHANNEL SET',14,'Adds or skips channels one by one.','',{a:'end'}),I('GUIDE CHANNEL SET',36,'Links guide channel numbers to your own channel numbers, for timer codes.','',{a:'end'}),I('CABLE BOX SET UP',16,'Lets the recorder change channels on a cable box.','',{a:'end'}),I('DBS RECEIVER SET UP',19,'Lets the recorder change channels on a satellite receiver.','',{a:'end'})]}]},
 {n:'INITIAL SET UP',p:10,what:'Clock and JLIP number.',s:[{n:'INITIAL SET UP',flat:1,p:10,items:[I('CLOCK SET UP',[10,11,12],'Sets the clock by itself or by hand.','',{a:'end'}),I('JLIP ID SET UP',55,'Number of this recorder for control over JLIP, from 1 to 99.','',{a:'end'})]}]}]};
const optText=o=>o.split('|').map(x=>x[0]=='*'?x.slice(1)+' (factory setting)':x).join(', '),valOf=i=>i.o?i.o.split('|').find(x=>x[0]=='*')?.slice(1)||i.o.split('|')[0]:i.v||'';
const menuTabs=m=>MENUS[m].map(t=>({n:t.n,what:t.what,p:pagesOf(t.p,m),items:t.s.flatMap(s=>s.items.length?s.items.map(i=>({n:i.n,at:s.flat?'':s.n,what:[i.what,i.x,i.v?`The manual shows ${i.v}.`:''].filter(Boolean).join(' '),p:pagesOf(i.p,m),warn:i.w,opts:i.o?optText(i.o):'',go:t.n+'>'+s.n+'>'+i.n})):[{n:s.n,at:'',what:s.what,p:pagesOf(s.p,m),opts:'',go:t.n+'>'+s.n}])}));
