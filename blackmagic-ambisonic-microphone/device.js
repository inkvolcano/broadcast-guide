/* Blackmagic Ambisonic Microphone. Facts: its manual (PDF page = printed page) and Blackmagic's technical specifications page. */
{
const WEB='https://www.blackmagicdesign.com/products/blackmagicambisonicmicrophone',R={ref:{t:'Technical specifications',n:'Technical specifications',u:WEB+'/techspecs'}},MT={m:['mount']};
const C=[],A=(id,n,label,g,what,p,x={})=>C.push({id,n,label,g,what,...(p?{p}:R),...x});
A('caps','108 microphones','','ball','Small digital microphones, spread evenly over the ball. Together they record sound from every direction, also from above and below.',[2],{spec:[['Resolution','7th order ambisonic, 64 channels'],['Frequency range','20 Hz to 20 kHz'],['Loudest sound','130 dB SPL'],['Sample rate','48 kHz, 32-bit']],go:'fmt',k:'capsules mic 7th order spatial 3d audio immersive'});
A('shell','Metal ball','','ball','Light, faceted aluminum body. A processor inside turns the 108 signals into 64 ambisonic channels.',0,{spec:[['Size','4.25 in (108 mm)'],['Weight','16.47 oz (467 g)'],['Working temperature','0 to 40 °C']],warn:'Keep it out of direct sunlight in hot places (manual, page 5).',k:'aluminium housing cooling'});
A('ring','White ring: the front','','ball','Marks the front of the microphone. Point it at the scene in front of you.',[5,7],{use:'Mounted upright, sideways or upside down, the ring always points at the subject. Only in the endfire position does the top point at the subject.',go:'ori',k:'direction orientation richting voorkant'});
A('arrow','Arrows to the front','','ball','One arrow on top and one near the mounting thread. Both point to the front.',[5,7],{use:'In the endfire position, turn the microphone until the arrow on top points to the ground.',go:'ori',k:'direction orientation'});
A('screws','Housing screws','','ball','Hold the two halves of the ball together. There is nothing inside for you to repair.',[23],{k:'torx open'});
A('plate','Connection plate','','under','Holds the mounting thread, the USB-C port and the status light.',[4]);
A('thread','Mounting thread','1/4-20','under','For the microphone mount that comes with it, or for a stand. The small hole takes a pin, so the microphone cannot turn loose.',[4],{spec:[['Thread','1/4"-20, stainless steel, with pin lock']],k:'tripod statief pin lock'});
A('usb','USB-C port','','under','One cable for sound and power. Connect it to a Mac, iPhone or iPad.',[4,5],{use:'The threaded hole beside the port takes the screw of the locking cable that comes with it.',spec:[['Connector','USB-C, locking'],['Protocol','USB 2.0, no driver needed'],['Power','From the USB port']],go:'mic',k:'connect cable voeding aansluiten computer'});
A('led','Status light','','under','Shows whether the microphone has power and is in use.',[4,5,19],{pos:[['White','It has power'],['Green','Active and ready to record'],['Red','Some programs use it for recording or on air']],use:'The specifications page also names yellow as a tally color. The manual does not explain it.',go:'setup:led',k:'lampje led tally brightness'});
A('mtop','Top of the mount','','mount','Screws into the thread under the microphone. The pin next to it goes into the small hole.',0,{...MT,spec:[['Thread','1/4"-20 with pin lock']]});
A('collar','Ratcheting collar','','mount','Tightens the mount to the microphone. The specifications page names it, but the manual does not describe how to use it.',0,MT);
A('tele','Telescopic tube','','mount','Slides out of the stem, to put the microphone higher.',0,{...MT,spec:[['Pushed in','5.2 in (132 mm)'],['Pulled out','8.08 in (205 mm), as in this model']],k:'height longer hoogte'});
A('nut','Friction nut','','mount','Clamps the telescopic tube at the height you want.',0,MT);
A('stem','Stem','','mount','Fits a rod clamp for 19 mm studio rods, for example on top of a camera.',0,{...MT,spec:[['Diameter','0.75 in (19 mm)'],['Weight of the mount','3.14 oz (89 g)']],use:'The manual (page 4) says a 15 mm rail clamp and the URSA Cine EVF mount. The specifications page says 19 mm, which matches its size.',k:'rod clamp camera ursa cine immersive 15mm 19mm'});
A('mbase','Thread under the mount','','mount','For a small tripod or a microphone stand.',[4],{...MT,spec:[['Thread','3/8"-16 with pin lock']],use:'The drawing on the specifications page calls it 1/4-20. The manual and the list on that same page say 3/8-16.',k:'tripod stand statief'});
const it=(n,go,what,p,opts,x)=>({n,go,what,p,opts,...x}),REC='Record tab',PLAY='Playback tab';
const tabs=[
 {n:'Record',p:[7,8,9,10,11,12],what:'Blackmagic Ambisonic Recorder, a program for Mac.',items:[
  it('Microphone','mic','The microphone that is connected to the computer.',[5],'',{at:REC}),
 it('Orientation','ori','Tells the program how the microphone is mounted, so the sound plays back the right way up.',[7],'Upright, Left, Right, Inverted, Endfire',{at:REC}),
  it('Soundfield','field','Shows where the sound comes from. Strong sound is red, then yellow and green. The middle is the front, the edges are the back.',[8],'',{at:REC}),
  it('Soundfield, second view','heads','The same, drawn around a listener seen from the side, the rear and the top.',[9],'',{at:REC}),
  it('Heatmap switch','heat','Turns the drawing off. This saves power on a MacBook without its charger.',[8],'On, Off',{at:REC}),
  it('Levels, waveform','wave','One meter for all channels, and a waveform of the last 30 seconds. Parts that were too loud turn red.',[9],'',{at:REC}),
  it('Levels, VU meters','vu','A meter for each of the 64 channels. Channel 0 is the sound from all around. Channels 1 to 63 add direction.',[10],'',{at:REC}),
  it('Trim','trim','Makes the recording louder, digitally. It does not make it cleaner. With sudden loud sounds, keep it at 0 dB.',[9],'',{at:REC}),
  it('Clip Clear','clip','A red warning appears when the sound was too loud. Click Clip Clear to remove it.',[9],'',{at:REC}),
  it('Audio Format','fmt','How precisely the direction of the sound is recorded.',[11],'1st, 3rd, 5th, 7th order ambisonic',{at:REC}),
  it('Bit Depth','bit','32-bit float can still save sound above 0 dBFS. 24-bit gives smaller files, but sound above 0 is lost.',[11],'32-bit float, 24-bit fixed',{at:REC}),
  it('File Format','file','CAF is Apple\'s own format. WAV works on more systems, such as Windows.',[11],'CAF, WAV',{at:REC}),
  it('Filename and Destination','name','The name of the recording and the folder it goes to.',[11],'',{at:REC}),
  it('Camera, Reel, Scene, Take and Notes','meta','Extra details that are saved with the recording, such as the height of the microphone and the distance to the subject.',[11],'',{at:REC}),
  it('Record button','rec','Starts the recording. Click it again to stop.',[6,12],'',{at:REC}),
  it('Marker button','mark','Marks a moment in the recording, to find it later.',[12],'',{at:REC}),
  it('Timecode','tc','The time of day from the clock of the computer. With a timecode generator connected, it shows EXT.',[12],'',{at:REC})]},
 {n:'Playback',p:[13,14],what:'Listen to the recordings and correct the direction.',items:[
  it('Recordings','list','All recordings in the same folder. Right click for Remove Clip, which keeps the file on the disk, and Reveal in Finder.',[13],'',{at:PLAY}),
  it('Playback Orientation','yaw','Turns the sound a little when the microphone was not pointed quite right. Drag the globe or the sliders.',[13],'Yaw, Pitch, Roll',{at:PLAY}),
  it('File Details','details','Name, length, format, date and the details you typed in.',[14],'',{at:PLAY}),
  it('Play, skip and loop','play','Skip back goes to the start of the clip, or to the clip before it. Loop has three steps: this clip, all clips, off.',[14],'',{at:PLAY})]},
 {n:'Microphone Setup',p:[18,19],what:'Blackmagic Microphone Setup, a program for Mac and Windows.',items:[
  it('Name','setup:name','Gives the microphone its own name. Type it and click Set.',[19]),
  it('Software','setup:ver','Shows the version of the software inside the microphone.',[19]),
  it('Save Diagnostic Log','setup:log','Saves a file for Blackmagic\'s support department, when they ask for it.',[19]),
  it('Status Indicators','setup:led','Brightness of the status light.',[19],'High (default), Medium, Low, Off'),
  it('Factory Reset','setup:reset','Puts everything back to the factory settings.',[19]),
  {n:'USB Audio',what:'Only for developers. After a command in Terminal, the program gets a setting for all 108 separate microphone channels. The manual does not picture it.',p:[20]}]},
 {n:'DaVinci Resolve',p:[15,16,17],what:'Settings in DaVinci Resolve 21.2.2 or later, to work with the recordings.',items:[
  {n:'Enable Ambisonics',at:'Preferences, Video and Audio I/O, Immersive Audio',what:'Turn it on. For Apple Vision Pro, also turn on Enable Apple Spatial Audio Format.',p:[15]},
  {n:'Audio Track Type',at:'File, New Timeline',what:'Choose Ambisonics 7th order.',p:[16]},
  {n:'Bus Format',at:'Fairlight, Bus Format',what:'Set it to Ambisonic 7th order.',p:[16]},
  {n:'Monitoring',at:'Bus menu below the picture',what:'Binaural for headphones, 2.0 for speakers.',p:[17]}]}];
const K=(n,say,steps,p,x={})=>({n,say,steps,p,...x});
const tasks=[
 K('Connect the microphone','aansluiten, plug in, usb, power on, no driver',['Connect the USB-C cable to the microphone and to a Mac, iPhone or iPad.','The status light turns white: it has power.','Start Blackmagic Ambisonic Recorder, or choose the microphone in the audio settings of Blackmagic Camera.','The status light turns green: it is ready.'],[4,5],{c:['usb','led']}),
 K('Point it the right way','orientation, front, welke kant, direction, voorkant',['Look for the white ring and the arrows.','Point the ring at the scene in front of you.','Choose the matching Orientation in the program.'],[5,7],{c:['ring','arrow'],go:'ori'}),
 K('Mount it on top of a camera like a shotgun','endfire, horizontal, lying down, ursa cine immersive, camera mount',['Point the top of the microphone at the subject.','Turn it until the arrow on top points to the ground.','Choose Endfire in the program.'],[7],{c:['arrow'],go:'ori'}),
 K('Put it on a stand or tripod','statief, tripod, stand, mount',['Screw the mount into the thread under the microphone.','Screw a small tripod or stand into the thread under the mount.'],[4],{c:['thread','mbase'],m:['mount']}),
 K('Start and stop a recording','record, opnemen, start, stop',['Open the Record tab.','Click the round red button.','Click it again to stop.'],[6,12],{go:'rec'}),
 K('Make a recording louder','gain, volume, level, too quiet, te zacht, harder, trim',['Turn Trim up when the sound is too quiet and will stay about as loud.','Leave Trim at 0 dB when sudden loud sounds can come.'],[9],{go:'trim'}),
 K('Fix clipping or distortion','too loud, red, distortion, oversturing, te hard, lower gain, clip',['Turn Trim down.','Set Bit Depth to 32-bit float. It can still save peaks above 0 dBFS.','Click Clip Clear to remove the warning.'],[9,11],{go:'clip'}),
 K('See where a sound comes from','heatmap, direction, waar komt geluid vandaan, soundfield',['Look at the Soundfield. The middle is the front, the edges are the back.','Click the second icon to see it around a listener.'],[8,9],{c:['caps'],go:'field'}),
 K('Make smaller files','file size, disk full, kleinere bestanden, storage',['Set Bit Depth to 24-bit.','Watch the level: above 0 dBFS the sound is lost.'],[11],{go:'bit'}),
 K('Record for Windows or other programs','wav, caf, compatible, file format',['Set File Format to WAV.'],[11],{go:'file'}),
 K('Match the timecode with cameras','sync, tijdcode, jam sync, external timecode, nanolockit',['On a Mac: connect the timecode generator with USB-C, or to the headset socket with the right TRRS cable.','The timecode display shows EXT.','On an iPhone or iPad: unplug the microphone, connect the Ambient NanoLockit and choose Ambient Device in the timecode settings.','When EXT appears, unplug it and connect the microphone again.'],[12],{go:'tc'}),
 K('Correct the direction afterwards','rotate, turn, yaw pitch roll, richting corrigeren, wrong direction',['Open the Playback tab and choose the recording.','Play it and move Yaw, Pitch or Roll until the heatmap is right.'],[13,14],{go:'yaw'}),
 K('Loop a recording','repeat, herhalen, playback',['Click the loop button once for this recording.','Click it again for all recordings.','Click it a third time to turn it off.'],[14],{go:'play'}),
 K('Save battery on a MacBook','accu, power, laptop, performance',['Turn off Heatmap in the top right corner of Soundfield.'],[8],{go:'heat'}),
 K('Dim or turn off the light','led brightness, dark room, lampje uit, status light',['Open Blackmagic Microphone Setup.','Under Status Indicators, choose Medium, Low or Off.'],[19],{c:['led'],go:'setup:led'}),
 K('Update the software','firmware, new version, bijwerken',['Install the newest Blackmagic Microphone software on your computer.','Connect the microphone with USB-C.','Start Blackmagic Microphone Setup, click the settings icon and follow the steps on the screen.'],[19],{c:['usb'],go:'setup:ver'}),
 K('Mix the recording in DaVinci Resolve','edit, fairlight, monteren, ambisonics timeline, headphones',['In Preferences, Video and Audio I/O, turn on Enable Ambisonics.','Make a new timeline with audio track type Ambisonics 7th order.','In Fairlight, Bus Format, choose Ambisonic 7th order.','In the bus menu, choose Binaural for headphones or 2.0 for speakers.'],[15,16,17]),
 K('Go back to factory settings','reset, fabrieksinstellingen',['Open Blackmagic Microphone Setup.','Click Factory Reset.'],[19],{go:'setup:reset'})];
Guide({title:'Blackmagic Ambisonic Microphone',maker:'Blackmagic Design',intro:'Records the sound from all around at once, with 108 small microphones in one ball. You decide later what the listener hears from which side.',
 manual:{url:'https://documents.blackmagicdesign.com/UserManuals/BlackmagicMicrophoneManual.pdf',name:'Blackmagic Ambisonic Microphone manual (PDF)',date:'printed date December 2027, file of 23 December 2026'},
 sources:[{n:'Technical specifications, with the drawing and sizes that the model is built from',url:WEB+'/techspecs'},{n:'Product page',url:WEB}],example:'heatmap, trim, tripod',
 start:{n:'Pick a part',what:'Drag to turn the microphone. Tap a part to read what it does. The white ring is the front.'},
 groups:[{id:'ball',n:'Microphone',zoom:7},{id:'under',n:'Underneath',zoom:5},{id:'mount',n:'Mount',zoom:6,...MT}],controls:C,tasks,build:AMB_BUILD,
 dist:25,floor:-5.95,views:{main:{n:'Front',az:-24,el:12,d:25},ball:{n:'Ball',az:-20,el:14,d:8.6,t:[0,3.4,0]},side:{n:'Side',az:90,el:6,d:25},rear:{n:'Rear',az:180,el:6,d:25},under:{n:'Underneath',az:180,el:-46,d:8.4,t:[0,3,0]}},
 models:[{id:'mount',n:'On its mount'},{id:'mic',n:'Microphone only',over:{dist:8.4,floor:-2.1,views:{main:{n:'Front',az:-24,el:12,d:8.4},under:{n:'Underneath',az:0,el:-52,d:8},conn:{n:'Connections',az:0,el:-84,d:4.6,t:[0,-1.6,-.25]},top:{n:'Top',az:0,el:70,d:8},side:{n:'Side',az:90,el:6,d:8.4},rear:{n:'Rear',az:180,el:6,d:8.4}}}}],
 menus:{title:'Working copy of the programs',intro:'Blackmagic Ambisonic Recorder and Microphone Setup, as in the manual and on the product page. Move the test sound and watch the heatmap and the meters. The microphone itself has no buttons.',frame:'menu.html',tabs},
 modelNote:'Built from Blackmagic\'s own drawing, pictures and sizes. The place of all 108 microphones was measured in four of those pictures.',
 gaps:['The manual prints December 2027 on its cover. The file itself is from 23 December 2026.','The manual and the specifications page disagree about the rod clamp (15 or 19 mm) and about the thread under the mount (3/8-16 or 1/4-20). Both are given.','Not every screw is in the model: only the six that show in the pictures. The line where the two halves meet is only drawn on the side where a picture shows it.','The manual does not number the microphones, or say how far Trim goes. The working copy stops at 16.0 dB, the highest value in the official pictures.','The test sound and its loudness are ours. The heatmap is worked out from its direction, and the 64 meters from the usual ambisonic formulas, so they show how it works and are no measurement.','The manual does not say what happens when you use a name twice. The working copy adds a number.','The windscreen and the kit are not in the model: Blackmagic gives no drawing of them.','The maker\'s logo is left out.']});
}
