// Every numbered setting of the Ki Pro GO2, in our own words. Manual v5.0r1, p. 24 to 43.
// c: 'config' or 'media'. o: choices, d: default (index), t: num, text, info, act. nd: the manual gives no default.
const KPU_TABS=[
 ['Channels and inputs','config',29],['Monitoring and overlay','config',30],['Outputs, sync and levels','config',31],['Timecode','config',33],['Network','config',34],['Clock, screen and FUNC','config',35],['Info, presets and reset','config',36],
 ['Codec and clip names','media',38],['Where clips are saved','media',39],['Clip length and number','media',40],['Folders and network storage','media',40],['Playback','media',42],['Format media','media',42]];
const CHS=['Channel 1','Channel 2','Channel 3','Channel 4'],PORTS=['USB Port 1','USB Port 2','USB Port 3','USB Port 4','USB Port 5','SMB'],SRC=['SDI 1','SDI 2','SDI 3','SDI 4','HDMI 1','HDMI 2','HDMI 3','HDMI 4'];
const KPU_PARAMS=[
 // ---- config
 ...[1,2,3,4].flatMap(i=>[
  {id:i+'.0',n:'Enable Channel '+i,g:0,p:i>1?[29,30]:29,o:['Disable','Enable'],d:1,w:'Switches recording channel '+i+' on or off. Switch off the channels you do not need.'},
  {id:i+'.1',n:'Video Input '+i,g:0,p:i>1?[29,30]:29,o:SRC,d:i-1,w:'Which of the eight video inputs channel '+i+' records. One input may go to several channels.'},
  {id:i+'.2',n:'Audio Input '+i,g:0,p:30,o:['Follows Video','Analog'],d:0,w:'The first two channels of sound inside the video signal, or the two XLR inputs on the back.'}]),
 {id:'5.0',n:'Loss of Video',g:0,p:30,o:['Record Last Frame','Record Black'],d:0,w:'What is recorded when the picture disappears during a recording: the last good picture as a still, or black. This applies to all four channels.'},
 {id:'6.0',n:'SDI Monitor Channel',g:1,p:30,o:[...CHS,'All Channels'],d:4,w:'What the SDI Monitor output shows: one channel, or all four in quarters.'},
 {id:'6.1',n:'HDMI Monitor Channel',g:1,p:30,o:[...CHS,'All Channels'],d:4,w:'The same choice for the HDMI Monitor output.'},
 {id:'6.2',n:'UI Monitor Channel',g:1,p:[10,30],o:[...CHS,'All Channels'],d:4,w:'The same choice for the screen on the front.'},
 {id:'6.3',n:'Headphone Audio',g:1,p:30,o:CHS,d:0,w:'The channel you hear on headphones and on the RCA outputs, and see on the meters.'},
 {id:'6.4',n:'Super Out',g:1,p:31,o:['Off','SDI Monitor','HDMI Monitor','SDI/HDMI Monitor'],d:0,w:'Puts timecode, record or play state, audio meters and storage on the monitor outputs. SDI outputs 1 to 4 always stay clean.'},
 {id:'6.5',n:'Screen Overlay Opacity',g:1,p:31,o:['100%','75%','50%','25%'],d:1,w:'How dark the bars behind the text are, on the front screen and with Super Out.'},
 {id:'6.6',n:'Time Code Size',g:1,p:31,o:['Normal TC Size','Large TC Size'],d:0,w:'The size of the timecode shown with Super Out.'},
 {id:'7.0',n:'3G SDI Level',g:2,p:31,o:['Level B','Level A'],d:0,w:'The kind of 3G-SDI signal on the outputs. Change it if the next device shows no picture.'},
 {id:'7.1',n:'HDMI/EDID Override',g:2,p:31,o:['Auto','YCbCr','RGB'],d:0,w:'Auto agrees the signal with the connected screen. YCbCr forces 10-bit 4:2:2 and RGB forces 8-bit.'},
 {id:'7.2',n:'Inter/PsF Override',g:2,p:[31,32],o:['Auto','PsF','Interlaced'],d:0,w:'Clips are always recorded progressive. This tells the recorder how to convert other sources. Auto takes 23 and 24 frames as PsF, and 25, 29 and 30 as interlaced.'},
 {id:'7.3',n:'Progressive Playback',g:2,p:32,o:['Progressive','Interlaced'],d:0,w:'Plays progressive clips as they are, or as interlaced video.'},
 {id:'7.4',n:'Genlock Source',g:2,p:32,o:['Freerun','Ref In',...CHS],d:2,w:'What the recorder runs in step with: its own clock, the REF LOOP input or the signal of one channel. For looking at pictures alone you do not need this.'},
 {id:'7.5',n:'Analog Audio',g:2,p:32,o:['+24dBu','+18dBu','+15dBu','+12dBu'],d:0,w:'The level of the analog sound. +24 is usual for professional gear in the USA, +18 in Europe, +15 in Germany and +12 for consumer gear.',x:'This works with the switch on the back set to LINE.'},
 {id:'8.0',n:'Timecode In',g:3,p:33,o:['Timecode Value','Time of Day',...CHS,'LTC on Audio In'],d:0,w:'Where the timecode in the clips comes from: a start hour you choose, the clock, the SDI signal of a channel, or timecode on the right XLR input.',x:'For LTC on Audio In, set the switch on the back to LINE.'},
 {id:'8.1',n:'Timecode Value',g:3,p:33,t:'num',a:[0,23,1],d:0,f:v=>String(v).padStart(2,'0')+':00:00:00',r:'00:00:00:00 to 23:00:00:00, per hour. Default: 00:00:00:00',w:'The hour at which the timecode of each clip starts. It is also used when the chosen channel has no timecode.'},
 {id:'8.2',n:'Timecode Value Type',g:3,p:33,o:['NDF','DF'],d:0,w:'Non-drop or drop-frame. Drop-frame skips some numbers, so 29.97 and 59.94 stay equal to the real time.'},
 {id:'9.0',n:'IP Address Type',g:4,p:[21,34],o:['DHCP','Static Addr'],d:0,w:'DHCP gets an address from the network. With Static Addr you fill in 9.1 to 9.3 yourself.',x:'Without a DHCP server it takes an address that starts with 169.254 after 40 seconds. After choosing a static address, switch the unit off and on.'},
 {id:'9.1',n:'IP Address',g:4,p:34,t:'text',d:'10.65.76.65',w:'The address you type in a browser to open the web page. With DHCP you can read it here.'},
 {id:'9.2',n:'Subnet Mask',g:4,p:34,t:'text',nd:1,w:'Needed with a static address.'},
 {id:'9.3',n:'Default Gateway',g:4,p:[34,49],t:'text',nd:1,w:'The router address.',x:'Without a correct gateway other AJA units are not listed on the web page.'},
 {id:'9.4',n:'System Name',g:4,p:34,t:'text',d:'AJA Ki Pro GO2',w:'The name on the screen, the network and the web page.'},
 {id:'9.5',n:'MAC Address',g:4,p:34,t:'info',d:'(shown on the unit)',w:'The hardware address of the network port. Read only.'},
 {id:'10.0',n:'Date/Time',g:5,p:35,t:'info',d:'month / day / year / hour / minute',w:'Sets the clock. Turn the knob through each part and finish with SAVE.'},
 {id:'10.1',n:'Time Zone',g:5,p:35,o:['GRASS VALLEY','LOS ANGELES','DENVER','MEXICO CITY','DALLAS','CHICAGO','DETROIT','WASH DC','NEW YORK','MONTREAL','BOSTON','CARACAS','BUENOS AIRES','RIO DE JANEIRO','AZORES','LISBON','LONDON (GMT)','MADRID','PARIS','AMSTERDAM','ROME','BERLIN','VIENNA','ATHENS','HELSINKI','CAIRO','TEL AVIV','BEIRUT','KUWAIT','JEDDA','MOSCOW','TEHRAN','ABU DHABI','KABUL','NEW DELHI','COLOMBO','DHAKA','BANGKOK','HANOI','SINGAPORE','JAKARTA','HONG KONG','BEIJING','MANILA','TAIPEI','SEOUL','TOKYO','GUAM','SYDNEY','AUCKLAND','HONOLULU','ANCHORAGE','SEATTLE'],d:0,w:'The time zone of the clock, chosen by city.'},
 {id:'10.2',n:'Daylight Savings',g:5,p:35,o:['On','Off'],d:0,w:'Adds one hour to the clock.'},
 {id:'10.3',n:'FUNC Button',g:5,p:[12,35],o:['Disabled','Playback Media Source'],d:1,w:'What the FUNC button does: open 34.0 Playback Media Source, or nothing.'},
 {id:'10.4',n:'Screen Dimmer',g:5,p:36,t:'num',a:[1,60,1],nd:1,f:v=>v+' min',r:'1 to 60 minutes',w:'How long the screen waits before it dims itself.'},
 {id:'10.5',n:'Screen Brightness',g:5,p:36,t:'num',a:[1,8,1],d:6,f:v=>''+v,r:'1 (dim) to 8 (bright). Default: 6',w:'The brightness of the screen and of the lit buttons.'},
 {id:'11.0',n:'Serial Number',g:6,p:36,t:'info',d:'(shown on the unit)',w:'Read only.'},
 {id:'11.1',n:'Software Version',g:6,p:36,t:'info',d:'5.0',w:'Read only.'},
 {id:'12.0',n:'Recall Preset',g:6,p:36,t:'num',a:[1,20,1],d:1,nd:1,cf:'Recall this preset?',f:v=>'Preset '+v,r:'Preset 1 to 20',w:'Loads settings you stored before. They replace all present settings.'},
 {id:'12.1',n:'Store Preset',g:6,p:36,t:'num',a:[1,20,1],d:1,nd:1,cf:'Store this preset?',f:v=>'Preset '+v,r:'Preset 1 to 20',w:'Stores the present settings under a number. The screen shows Complete when it worked.'},
 {id:'99.0',n:'Factory Reset',g:6,p:36,t:'act',cf:'Restore factory settings?',w:'Puts the settings back as they left the factory. Network addresses, system name, date and time, and presets stay.'},
 // ---- media
 {id:'20.0',n:'Video Encoder',g:7,p:[38,61],o:['H.264','H.265'],d:1,w:'The codec of all recordings. H.265 needs a lower bit rate: up to 15 Mb/s, against 25 Mb/s for H.264.'},
 ...[1,2,3,4].flatMap(i=>{const a=19+2*i,P=q=>i>1?[q,39]:q;return [
  {id:a+'.0',n:`Channel ${i} Clip Name`,g:7,p:P(38),t:'text',max:20,d:'Clip',w:'The first part of the file name, up to 20 characters. The recorder adds the channel, clip and segment number.',x:'Not allowed: _ . / \\ : * ? " < > | % ( ) +'},
  {id:a+'.1',n:`Channel ${i} Encode Quality`,g:7,p:i>1?[38,39,61]:[38,61],o:['Low','Med-Low','Medium','Med-High','High'],d:2,w:'The picture quality, and with it the size of the files. The bit rate also depends on the format and frame rate.'},
  {id:a+'.2',n:`Channel ${i} Encode Bit Depth`,g:7,p:P(38),o:['8-bit','10-bit'],d:0,w:'The number of colour steps.',x:'AJA advises 8-bit, because many other programs cannot read 10-bit.'},
  {id:a+'.3',n:`Channel ${i} Encode Sampling`,g:7,p:39,o:['4:2:0','4:2:2'],d:0,w:'How much colour detail is stored.',x:'AJA advises 4:2:0, because it works in most other programs.'},
  {id:a+'.4',n:`Channel ${i} Encode B-frames`,g:7,p:[39,60],o:['0','1 frame','2 frames','3 frames','4 frames'],d:0,w:'How many B-frames the codec uses. B-frames are pictures described from the ones before and after them.'},
  {id:a+1+'.0',n:`Channel ${i} Primary Rec Dest`,g:8,p:39,o:PORTS,d:i-1,w:'Where the clips of this channel go: a USB port or network storage (SMB).'},
  {id:a+1+'.1',n:`Channel ${i} Backup Rec Dest`,g:8,p:[27,39],o:['None',...PORTS],d:0,w:'Records a second copy of the same clip in another place. The file name ends in _bak.'}]}).sort((a,b)=>a.id-b.id),
 {id:'29.0',n:'Record Minutes (max)',g:9,p:40,t:'num',a:[5,240,1],d:240,f:v=>v+' min',r:'5 to 240 minutes. Default: 240',w:'The longest a file may become. After that the recorder goes on in a new file with the next segment number.',x:'On FAT32 a new file also starts at 4 GB.'},
 {id:'29.1',n:'Record Type',g:9,p:40,o:['mp4','mov'],d:0,w:'The kind of file.'},
 {id:'31.0',n:'Clip Number',g:9,p:[37,40],t:'num',a:[1,9999,1],d:1,f:v=>String(v).padStart(4,'0'),r:'1 to 9999. Default: 1',w:'The number in the file name. It goes up by one after every recording.'},
 ...[1,2,3,4,5].map(i=>({id:'32.'+(i-1),n:`USB Port ${i} Media Path`,g:10,p:40,t:'text',max:15,nd:1,w:'The folder on the media where clips are saved, up to 15 characters.',x:'No dots.'})),
 {id:'32.5',n:'SMB Server and Share',g:10,p:[40,41],t:'text',nd:1,w:'The path to a shared folder on network storage: //server/volume/folder, or an IP address without the slashes in front.',x:'The folder must already exist, and you need the right to read and write in it.'},
 {id:'32.6',n:'SMB Network Record Path',g:10,p:41,max:15,t:'text',nd:1,w:'A folder inside the shared folder, up to 15 characters. If you leave it empty, the recorder makes a folder called AJA.'},
 {id:'32.7',n:'SMB Dialect',g:10,p:41,o:['Auto','SMB 3.1.1','3.0.2','3.0','2.1','2.0'],d:0,w:'The version of the network protocol. Auto starts with the safest one. Choose one yourself if connecting takes two minutes or more.'},
 {id:'32.8',n:'Domain',g:10,p:41,t:'text',nd:1,w:'The Windows domain of the server, or empty.'},
 {id:'32.9',n:'Domain Username',g:10,p:41,t:'text',nd:1,w:'The user name for the server, or empty.'},
 {id:'32.10',n:'Domain Password',g:10,p:41,t:'text',nd:1,w:'The password for the server. You see it only while you enter it.'},
 {id:'34.0',n:'Playback Media Source',g:11,p:[28,42],o:PORTS,d:0,w:'Which media you play clips from. The FUNC button opens this setting directly.',x:'If the network storage is slow, sound and picture can drift apart.'},
 {id:'34.1',n:'Playback Type',g:11,p:[28,42],o:['All','Clip'],d:0,w:'All goes on with the next clip on the same media. Clip stops after one.'},
 {id:'34.2',n:'Loop Playback',g:11,p:[29,42],o:['On','Off'],d:0,w:'Starts again at the end: with the same clip, or with the first clip when Playback Type is All.'},
 ...[1,2,3,4,5].map(i=>({id:'35.'+i,n:`Format USB Port ${i} Media`,g:12,p:42,t:'act',cf:'Format USB '+i+'?',w:'Erases everything on this media and formats it as exFAT.'})),
 {id:'35.6',n:'Format All USB Media',g:12,p:43,t:'act',cf:'Format all USB media?',w:'Erases and formats every USB media that is plugged in.'}
];
KPU_PARAMS.forEach(p=>p.c=KPU_TABS[p.g][1]);
// alarms: name, meaning, page
const KPU_ALARMS=[
 ['Media Unformatted','The media has never been formatted, or its format is not recognised.'],['Media Low','Only 10% of the media is left.'],['Media Full','Only 1% is left. Recording goes on until the media is completely full.'],['Dropped Frames','The media is too slow. A recording stops. Copy your clips and format the media, or use faster media.'],['Input Format Changed','The signal was lost or changed during a recording.'],['No Video Input','There is no picture on the input, so nothing is recorded.'],['Genlock Missing','Genlock is set to an input or to Ref In, but there is no signal.'],['Recording will end','The maximum recording time is reached in four minutes.'],['Recording minutes max reached','The recording stopped because the time was up.'],['Recording failed','Something went wrong. The message says what.'],['SMB Share Unsupported','The network storage cannot be used.'],['SMB Share Too Slow','The network storage cannot keep up. A recording stops; in playback sound and picture drift apart.'],['SMB Share Not Mounted','The network storage is not connected.'],['SMB Share Destination Insecure','The storage uses SMB 1.0, which is not safe. Use version 2.0 or higher.'],['SMB Storage Low','The network storage is 90% full.'],['SMB Storage Full','The network storage is full. Make room to continue.']].map(a=>[...a,25]).concat([['SMB Share Failed to Mount','Check the login and the connection settings.',26],['SMB Share Write Protected','The recorder may not write in the shared folder. Check the server settings or the login.',26]]);
