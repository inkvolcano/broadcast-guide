/* Roland VC-1-DMX: the switches of the unit and the settings of the computer program VC-1-DMX Tool (version 2.1).
   Page numbers: 1 to 6 = Owner's Manual, 101 to 120 = manual of the program (its page + 100).
   A line has either choices (o), a slider (min, max) or neither. at = value in the manual's picture of the window. lock = the manual prints no range, so the slider does not move here.
   low = the lower end of the slider is not printed. */
window.VC1DMX=(()=>{
 const B='https://static.roland.com/assets/media/pdf/',OM=B+'VC-1-DMX_eng01_W.pdf',TM=B+'VC-1-DMX_Tool_v210_eng01_W.pdf',pages={};
 const pg=(id,n,p,what,items)=>pages[id]={id,n,p:[].concat(p),what,items:items.map(([n,p,what,x])=>({n,p:[].concat(p),what,...x}))};
 const sl=(min,at,max,x)=>({min,at,max,...x}),lock=at=>({at,lock:1}),AR=[['Whole Screen',1,1,'The average of the whole picture.',116],['Left / Right Half',2,1,'The left or the right half of the picture.',117],['Upper / Lower Half',1,2,'The upper or the lower half of the picture.',117],['Row',1,4,'One of four rows.',117],['Column',8,1,'One of eight columns.',117],['Split 4',2,2,'One of four parts, two by two.',117],['Split 8',4,2,'One of eight parts, four by two.',117],['Split 32',8,4,'One of 32 parts, eight by four.',117]];
 pg('dip','SETTING switches',[2,4],'Eight small switches on the front. Up is OFF, down is ON. Use the tip of a thin pen.',[
  ['SW 1/2',4,'How fast the light follows the picture. Both OFF: sudden changes also go out. Only 2 ON: sudden changes do not go out. Only 1 ON: smooth changes. Both ON: slow changes.'],
  ['SW 3/4',[4,118],'Chooses one of the four DMX maps in the unit. Each map has its own settings for all channels. Both OFF: map 1. Only 4 ON: map 2. Only 3 ON: map 3. Both ON: map 4.'],
  ['SW 5',4,'Beat flash. ON: the lights flash in time with the beat of the sound.'],['SW 6',4,'Brightness of the beat flash. OFF: standard. ON: double.'],
  ['SW 7',[4,106],'Colour of the beat flash. OFF: a set colour, which you choose in the computer program. ON: a colour that matches the picture.'],
  ['SW 8',[4,106],'What happens when there is no sound. OFF: the unit keeps following the picture and the lights stay on. ON: it stops following the picture and the lights go off.']]);
 pg('main','Main window',[104,108,109],'The first window of the program: brightness, tempo, sound level and the settings of all 512 DMX channels.',[
  ['Connect',108,'Starts the connection between the computer and the unit.'],
  ['Master Dimmer',109,'Brightness of the lights.',sl(0,255,255)],
  ['All Color',109,'On: the Master Dimmer changes the values of all colours. Off: it only sets the channels with the data type Master Dimmer.'],
  ['Tempo (BPM)',[109,114],'Tempo for the channels with the data type Rotate Speed. You can set it by hand when Auto (Audio) is off.',sl(20,120,250)],
  ['Auto (Audio)',109,'On: the unit finds the tempo in the sound by itself. Off: you set the tempo.'],
  ['Analog Input',110,'Level of the sound from the AUDIO IN sockets in the AUDIO OUT sockets.',sl(0,100,100,{low:1})],
  ['HDMI Input',110,'Level of the sound from HDMI IN in the AUDIO OUT sockets. The sound on HDMI THRU does not change.',sl(0,100,100,{low:1})],
  ['Analog Output',110,'Level of the AUDIO OUT sockets. If the red light of a meter comes on, the sound may be too loud. Then turn a slider or the source down.',sl(0,100,100,{low:1})],
  ['SETTING Switch Status',111,'Shows how the switches on the unit are set. You cannot change them here.'],
  ['DMX Ch.',[112,115],'The channel that you set, 1 to 512. Use the arrows or click a number in the map. For a range, click the first one and click the last one with Shift held down.'],
  ['Undo',112,'Takes back the last change in the map.'],['Redo',112,'Does the change again.'],
  ['Copy',112,'Copies the settings of the chosen channels. Ctrl + C does the same, and Ctrl + X cuts them.'],
  ['Paste',112,'Puts the copied settings on the chosen channel. Ctrl + V does the same.'],
  ['Area Index Increment',[112,113],'On: the area number goes up by this number when you paste, for example from part 1 to part 2. A negative number makes it go down. It never goes below 1 or above the last area.'],
  ['Clear',113,'Sets the chosen channels to Fixed Value 0. The Delete key does the same.']]);
 const mid=[['Value Offset','is added to the value that comes in'],['Value Gain','multiplies the value that comes in'],['Channel','the MIDI channel']],col=n=>[n,114,`How strong ${n.toLowerCase()} is in the chosen part of the picture.`,{c:1}],pk=(n,k)=>[`${n} (Pickup ${k} Color)`,114,`Finds the ${k==3?'three':'four'} main colours in the chosen part of the picture, as red, green${k==3?' and blue':', blue and white'}. This channel gets the ${n.toLowerCase()} value.`,{c:1}];
 pg('type','Data type of a channel',[113,114,115],'What a DMX channel sends out. Choose the type that fits what this channel does in your lamp.',[
  ['Fixed Value',114,'Always the same value.',{s:[['Value','the value that goes out']]}],['Master Dimmer',[109,114],'The value of the Master Dimmer slider.'],
  ...['Red','Green','Blue','Amber','Yellow','Purple','Cyan','White'].map(col),
  ['MIDI (Note)',114,'How hard a note is played on the MIDI device. When the note stops, the value is 0.',{s:[...mid,['Note Number','the note']]}],['MIDI (CC)',114,'The value of a MIDI control change, for example from a slider or a pedal.',{s:[...mid,['Control Change','the number of the control']]}],
  ...['Red','Green','Blue'].map(n=>pk(n,3)),...['Red','Green','Blue','White'].map(n=>pk(n,4)),
  ['Rotate Speed',[109,114],'A value that follows the tempo, for example for the turning speed of a lamp.',{s:[['Min. Speed','the value at the slowest tempo, 20 BPM'],['Max. Speed','the value at the fastest tempo, 250 BPM']]}],
  ['Audio Filter',[107,114,115],'Follows how loud one part of the sound is, for example only the bass. The value is 0 up to Min Level, then it rises, and it is 255 from Max Level on. If you set Min Level higher than Max Level, it is 255 between the two and 0 outside them.',{s:[['Channel','Left, L+R or Right'],['Filter No','one of the 15 filters'],['Min Level','the sound level where the light starts'],['Max Level','the sound level where the light is at its brightest']]}]]);
 pg('area','Part of the picture',[116,117],'The part of the picture that a colour channel looks at. The chosen part is white. Click a number to choose another part.',[...AR.map(a=>[a[0],a[4],a[3]]),
  ['Ratio',114,'How much of the measured value goes out. 1.000 is all of it.',sl(0,1,1,{low:1})],['Audio Link',114,'The strength of the colour then also follows the sound. It came with version 2.1 of the program.']]);
 pg('file','File menu',104,'Loads and saves the DMX map as a file on the computer.',[['Load DMX Map',104,'Loads the channel settings from a file.'],['Save DMX Map',104,'Saves the channel settings as a file.'],['Quit',104,'Closes the program.']]);
 pg('adv','Advanced Settings',[105,106,107],'Settings for the whole unit. You open this window with the menu Advanced.',[
  ['Color Range',105,'The range of colour values in the picture that comes in. Some video devices do not send values below 16 or above 235. Set it to fit your device.',lock('16-255')],
  ['Color Gain',105,'Multiplies the measured colour values.',lock('x1.0')],['Color Enhance',105,'Makes the measured colours stronger.'],
  ['Master Dimmer: Default Value',105,'The Master Dimmer value when the unit is switched on.',sl(0,255,255)],['Tempo: Default Value (BPM)',106,'The tempo when the unit is switched on.',sl(20,120,250)],
  ['Threshold (dB)',106,'Below this level the sound counts as silent. Used when switch 8 is ON.',lock('-60')],['Judge Time (msec)',106,'How long it must be silent before the lights go off. Used when switch 8 is ON.',lock('2000')],
  ['DMX Ch. Min.',106,'The first channel that goes off when it is silent.',sl(1,1,512)],['DMX Ch. Max.',106,'The last channel that goes off when it is silent.',sl(1,512,512)],
  ...['Red','Green','Blue'].map(n=>['Beat Flash Color: '+n,106,`How much ${n.toLowerCase()} is in the beat flash. Used when switch 5 is ON and switch 7 is OFF.`,sl(0,255,255)]),
  ['Master Dimmer Control Ch.',[106,118],'The MIDI channel for the Master Dimmer and for changing the DMX map.',sl(1,1,16,{midi:1,f:'Ch. '})],['Master Dimmer CC No.',106,'The number of the MIDI control that changes the Master Dimmer.',sl(0,7,127,{midi:1})],
  ['Note Release Time',106,'How long the light stays on after a MIDI note stops. The unit of this number is not printed.',lock('2')],['Sensitivity',106,'How sensitive the AUDIO IN sockets are.',lock('+0 dB')],
  ['Video Format',106,'Shows the format of the picture on HDMI IN.'],['Firmware Version',106,'Shows the version of the software in the unit.'],
  ['Backup',107,'Saves all settings and the DMX map in one file.'],['Restore',107,'Loads all settings from that file. Useful to set more units the same way.'],['Factory Reset: Execute',107,'Puts all settings back to how they came from the factory.']]);
 const HZ=['20Hz','40Hz','63Hz','100Hz','160Hz','250Hz','400Hz','630Hz','1kHz','1.6kHz','2.5kHz','4kHz','6.3kHz','10kHz','16kHz','20kHz'];
 pg('filt','Audio Filter Settings',107,'Fifteen filters. Each one listens to one range of tones. A channel with the data type Audio Filter uses one of them. You open this window with the menu Advanced.',[
  ['Low',107,'The lowest tone that the filter listens to.'],['High',107,'The highest tone that the filter listens to.']]);
 const mp=(m,cc)=>['DMX map '+m,118,`These messages choose map ${m}: control change ${cc}, or a program change that ends in ${m}, such as ${m}, 1${m} or 2${m}, up to 12${m}.`];
 pg('midi','Change the map with MIDI',118,'A MIDI device on MIDI IN can choose the DMX map, for example a keyboard, a computer or a foot switch.',[mp(1,80),mp(2,81),mp(3,82),mp(4,85)]);
 return {pages,OM,TM,AR,HZ,url:p=>p>100?TM+'#page='+(p-100):OM+'#page='+p,label:p=>p>100?'Software manual page '+(p-100):'page '+p,
  opts(q){if(q.lock)return `${q.at} in the manual’s picture. The manual prints no range.`;if(q.min==null)return '';return `${q.f||''}${q.min} to ${q.max}. In the manual’s picture: ${q.at}.`+(q.low?' The lowest value is not printed, 0 is only used in this practice copy.':q.midi?' The range is that of the MIDI standard.':'')}};
})();
