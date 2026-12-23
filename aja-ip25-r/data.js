/* AJA IP25-R: every setting of the web page, from the manual v2.0. Read by the guide and by the working web page (ui.js).
   n name, k key of the part on the page, w what it does, p page, o choices, a = what must be opened first (actions of ui.js). */
const IP25_PAT=['Black','Color Bars 100%','Color Bars 75%','Color Bars SMPTE','Linear Ramp','Slant Ramp','Zone Plate','Quad Border','Circle'];
const IP25_FMT=(()=>{const r=['23.98','24','25','29.97','30','50','59.94','60'],o=[];for(const [k,n] of [['HD','1080p'],['2K','2Kp'],['UHD','UHDp'],['4K','4Kp']])for(const f of r)o.push([n+f,k,f]);for(const f of ['50','59.94','60'])o.push(['1080i'+f,'HD',f],['720p'+f,'HD',f]);return o})();
const IP25_MENUS=(()=>{const I=(n,k,w,p,o,...a)=>({n,k,w,p,o,a}),VP='p:Video Preview',IC='p:IP Config',PR='p:Presets',SY='p:System Settings',rx='mode:rx',tx='mode:tx',ed=(k,m=rx)=>[m,IC,'t:0','edit:'+k];
 const T=[
 ['Video Preview','The picture of the output that you choose with the tabs below, and where it comes from.',[27,28],[
  I('Picture','pv','Shows the chosen output. The unit has one preview, so two people who look at the same time see the same picture.',27,'Only shows',VP),
  I('Video, Audio, ANC','ps','Shows which receiver feeds the output, and the bit rate.',27,'Only shows',VP)]],
 ['Pipeline','One path for each output. The signal goes from left to right. Blue is active, grey is not.',[49,50],[
  I('Output tabs','tabs','Choose the output that you want to set. What you set works at once.',50,'Receive: HDMI 1, HDMI 2, SDI 1 to 4. Transmit: HDMI 1, HDMI 2, IP 1 to 4',VP),
  I('Device Map','map','Shows the front and the back of the unit. Inputs in use are blue, the output is light yellow.',50,'Only shows',VP),
  I('Input','in','Click an input symbol to choose the source.',50,'A button',VP),
  I('Output','out','Click the output symbol to set color and HDR.',50,'A button',VP),
  I('TSG','ntsg','The test picture. In Receive mode it goes to all SDI and HDMI outputs at once. In Transmit mode only to the chosen output.',56,'On, Off',VP),
  I('VIDEO, AUDIO and ANC','naud','The switch turns this part of the signal on or off.',50,'On, Off',VP),
  I('TIMING','ntim','Puts the picture or sound in step with the PTP clock and can delay it. Without it the delay is as short as possible, but nothing is put in step.',58,'On, Off. Only in Transmit mode',tx,VP,'o:i1')]],
 ['Configure','The panel on the right. It shows the settings of the part that you click in the pipeline.',[50,51],[
  I('Audio Follows Video','afv','On: the sound comes from the same source as the picture. Off: you choose the sound apart.',51,'On, Off',VP,'n:in'),
  I('Source','src','Choose the source.',52,'Receive: IP 1 to 6. Transmit: SDI 1 to 4',VP,'n:in'),
  I('Video Format','vf','The format of the signal that comes in.',52,'Only shows',VP,'n:out'),
  I('Color Space','cs','How the color is sent. An IP output has no RGB.',[53,54,55],'Follow input, YCbCr 4:2:2, RGB 4:4:4',VP,'n:out'),
  I('Colorimetry','col','The color range that the output reports. BT.709 also sets Transfer to SDR.',[53,54,55],'Follow input, BT.709, BT.2020',VP,'n:out'),
  I('Transfer','tr','The brightness curve that the output reports: normal or HDR.',[53,54,56],'Follow input, SDR, PQ, HLG',VP,'n:out'),
  I('HDMI Metadata','meta','Sends your own HDR brightness values to the monitor.',56,'On, Off',VP,'o:h1','n:out'),
  I('DM Lum min and max','dm','The darkest and brightest value of the monitor on which the picture was made.',56,'Min: 0 to 1 cd/m², in steps of 0.00002',VP,'o:h1','n:out'),
  I('Max CLL','cll','The brightest point in the program.',56,'1 to 65535 cd/m²',VP,'o:h1','n:out'),
  I('Max FALL','fall','The highest average brightness of a picture in the program.',56,'1 to 65535 cd/m²',VP,'o:h1','n:out'),
  I('Test Pattern','pat','Choose the test picture.',57,IP25_PAT.join(', '),VP,'n:tsg'),
  I('Format Filters','fil','Makes the list of formats below shorter.',57,'59/29/23, 60/30/24, 50/25, HD, 2K, UHD, 4K',VP,'n:tsg'),
  I('Video Format of the test','tf','The format of the test picture.',57,'All formats on p. 60',VP,'n:tsg'),
  I('Data Overlay','ov','Puts the name, date, time and IP address of the unit in the test picture.',57,'On, Off',VP,'n:tsg'),
  I('Video Delay','vd','Delays the picture by whole frames.',58,'0 to 12 frames',tx,VP,'o:i1','n:timing'),
  I('Maintain A/V Sync','avs','On: the sound moves with the picture when you delay it.',58,'On, Off',tx,VP,'o:i1','n:timing'),
  I('Audio Delay','ad','Moves the sound compared with the picture. It can only go earlier when the picture is delayed.',59,'In milliseconds',tx,VP,'o:i1','n:timing')]],
 ['IP Config','The network streams. Inputs in Receive mode, Outputs in Transmit mode.',[37,38,39,40,41],[
  I('Receiver Classification','rc','How much time there may be between the two copies of a stream.',38,'A: Low-Skew (10ms) and higher classes',rx,IC,'t:0'),
  I('SDP or Multicast view','view','Two ways to fill in the same streams. SDP: you paste the address of a small file from the sender. Multicast: you type every address.',[38,42],'Two buttons',IC,'t:0'),
  I('IP Signal Indicator','dot','Blue: a good signal. Grey: nothing or off. Yellow: almost too much data. Red: a double signal or too much data.',41,'Only shows',IC,'t:0'),
  I('PL','pl','The payload number. It must be the same at the sender and the receiver.',[40,43],'Only shows',IC,'t:0','view:1'),
  I('Enable (Primary)','en','Turns the stream on.',[41,42],'On, Off',IC,'t:0'),
  I('SDP','sdp','The address of the SDP file. Paste it or type it, and press Enter.',42,'Your own text',rx,IC,'t:0','view:0'),
  I('Multicast IP and Port','ip','The network address and port of the stream.',40,'Your own address',IC,'t:0','view:1'),
  I('Tools','tools','Import or export an SDP file, look at the SDP, or reset the stream.',41,'Three buttons',IC,'t:0'),
  I('Enable 2022-7','en2','Uses a second copy of the stream through Media 2, so that the picture stays when one line fails. The primary stream must be on.',[41,42],'On, Off',IC,'t:0'),
  I('Edit','edit','Opens a window with all settings of the stream.',[41,42],'A button',IC,'t:0'),
  I('Generate','gen','Fills in the addresses of all outputs at once, each a step higher than the one before.',40,'Opens a window',tx,IC,'t:0'),
  I('Status','ist','The details of the stream that you clicked.',[38,39],'Only shows',IC,'t:0')]],
 ['Edit window','Opens with Edit in the list of streams. Each kind of stream has its own window.',[42,43,44,45,46],[
  I('Multicast IP, Port, Payload','eip','The address, port and number of the stream.',43,'Your own values',...ed('v.0')),
  I('Source IP (SSM)','essm','The address of the sender. Only for networks that use it.',43,'Your own address',...ed('v.0')),
  I('Match','ematch','Untick a line, and the unit ignores that line when it looks for the stream. Handy to find a fault.',43,'On, Off',...ed('v.0')),
  I('Restore SDP','ersdp','Reads the SDP file again and puts its values back.',43,'A button',...ed('v.0')),
  I('Video Configuration','evc','Format, colors, pixels and HDR as read from the SDP. You can also choose them yourself.',43,'Four lists',...ed('v.0')),
  I('Channel Grouping','egr','Divides 16 sound channels over streams. Single Flow: one stream. 4 x 4: four streams of 4 channels. 2 x 8: two streams of 8.',[44,46],'Single Flow, 4 X 4, 2 X 8',...ed('a.0.0')),
  I('Packet Interval','epi','How much time of sound goes in one packet. With 1 ms, Single Flow holds 8 channels at most.',[44,46],'1ms, 125us',...ed('a.0.0')),
  I('Number of Channels','ech','The number of sound channels in the stream.',[44,46],'Up to 16',...ed('a.0.0')),
  I('Packing Mode','epm','How the picture is put into packets. General fits most equipment. Block uses fixed sizes.',45,'General (GPM), Block (BPM)',...ed('v.0',tx)),
  I('Multi Line, Single Line','eml','Multi Line spreads the packets over the whole frame. Single Line sends them in the rhythm of normal SDI.',45,'Multi Line, Single Line',...ed('v.0',tx))]],
 ['Global Ctrl','Control from a system on the network.',[46,47,48],[
  I('NMOS Enable','nm','Lets a control system with NMOS find and control the unit.',47,'On, Off',IC,'t:1'),
  I('Discovery Mode','dm2','How the unit looks for an NMOS registry.',47,'mDNS is shown, the other choices are not in the manual',IC,'t:1'),
  I('Enable Host','host','The network ports that NMOS may use.',47,'Media 1, Media 2, Control',IC,'t:1'),
  I('Discovered Registries','reg','The registries that were found.',47,'Only shows',IC,'t:1'),
  I('Ember+ Enable','emb','Lets a control system with Ember+ control the unit.',48,'On, Off',IC,'t:1'),
  I('Ember+ Port','embp','The port for Ember+.',48,'Your own number',IC,'t:1')]],
 ['PTP','The shared clock of the network.',[48,49],[
  I('Status','pst','Shows if the unit follows the PTP clock, and the counters.',48,'Only shows',IC,'t:2'),
  I('Domain Number','pdom','The number of the PTP group on your network. Do not use 0 and 127.',49,'1 to 126',IC,'t:2'),
  I('Preferred Time Transmitter','ppt','Choose which clock to follow.',49,'auto, or a clock from the list',IC,'t:2'),
  I('Cancel and Apply','papp','Apply uses your changes. Cancel puts the old values back.',49,'Two buttons',IC,'t:2'),
  I('Reset Counts','prst','Sets the counters to zero.',49,'A button',IC,'t:2')]],
 ['Presets','Twenty places to keep all settings. A preset only works in the mode, Receive or Transmit, in which you saved it.',[28,29],[
  I('Preset list','plist','Click a preset to choose it. Click the name to change it, and press Enter.',28,'1 to 20',PR),
  I('Save','psave','Keeps all settings of now in the chosen preset.',28,'A button',PR),
  I('Recall','precall','Loads the chosen preset. What you had set is lost if you did not save it.',[28,29],'A button',PR),
  I('Import, Export, Delete','pie','Loads a preset file, saves one on your computer, or empties the place.',29,'Three buttons',PR)]],
 ['System','The first tab of System Settings.',30,[
  I('System Name','name','The name of the unit on the network.',30,'Your own text',SY,'st:0'),
  I('Use for Title','title','Shows the name at the top of the page.',30,'On, Off',SY,'st:0'),
  I('Resources','res','Links to the pages of AJA, and the versions of the unit.',30,'Product, Support, About',SY,'st:0'),
  I('Factory Settings','fac','Sets everything back to the factory values. You cannot undo it.',30,'Reset',SY,'st:0'),
  I('Support Log','log','Makes a file for AJA’s help desk.',30,'Download',SY,'st:0'),
  I('System Restart','boot','Starts the unit again.',30,'Restart',SY,'st:0'),
  I('Product Mode','pm','Receive: from the network to SDI and HDMI. Transmit: from SDI to the network and HDMI. The unit starts again after a change.',[30,37],'2110 Input to SDI, SDI Input to 2110',SY,'st:0'),
  I('Restore Default Routes','rdr','Connects the inputs and outputs as from the factory. You cannot undo it.',30,'Apply',SY,'st:0')]],
 ['Network','The addresses of the three network ports.',[35,36,37],[
  I('Media 1 and 2 on or off','non','Turns a media port on or off. The dot is blue when it works, white when it is on without a link, and grey when it is off.',35,'On, Off',SY,'st:1'),
  I('Mode','nmode','DHCP: the network gives the address. Static: you type it. Without a DHCP server the unit takes an address that starts with 169.254.',35,'Static, DHCP',SY,'st:1'),
  I('Speed','nspd','The speed of the media port. It must match your SFP module and the switch.',[6,36],'10G, 25G, 25G FEC74, 25G FEC108',SY,'st:1'),
  I('IP Address, Subnet Mask, Gateway','nip','The address of the port. Ask your network manager for the values.',36,'Your own address',SY,'st:1'),
  I('DNS','ndns','The name servers. With Static, fill in the first one, or names of computers do not work.',36,'Your own address',SY,'st:1'),
  I('LLDP','nll','The name and port of the network switch at the other end.',[36,37],'Only shows',SY,'st:1'),
  I('Ping IP Address','nping','Tests if another address on the network answers.',37,'On, Off',SY,'st:1'),
  I('Cancel and Apply','napp','Apply uses your changes. Cancel puts the old values back.',35,'Two buttons',SY,'st:1')]],
 ['Firmware','The software in the unit.',[31,32],[
  I('Installed and Safeboot','fin','The software in use, and the spare software.',31,'Only shows',SY,'st:2'),
  I('Browse and Submit','fup','Browse chooses the file from AJA. Submit starts the update. Do not take the power away until it is ready.',31,'Two buttons',SY,'st:2')]],
 ['Statistics','What goes over the network ports.',[32,33],[
  I('Network Status','sst','Bit rates, and packets that arrived damaged. Red means that there were faults. The round arrow sets a counter to zero.',[32,33],'Only shows',SY,'st:3'),
  I('PCAP Capture','pcap','Records the headers of the network packets for a network specialist. It records no picture or sound.',33,'Size up to 200 MB, time up to 30 minutes',SY,'st:3')]],
 ['Around the page','The parts that stay in view on every page.',[26,33,34],[
  I('Device Info','info','Name, serial number, software version and IP address.',33,'Only shows'),
  I('Alarms','alarm','Shows what is wrong. Red is an alarm, yellow a warning.',34,'Only shows'),
  I('Network','nlist','The other AJA units on the network.',34,'Only shows')]]];
 return T.map(([id,what,p,L])=>({id,n:id,what,p,items:L.map(i=>({n:i.n,go:id+'/'+i.k,p:i.p,what:i.w,opts:i.o,a:i.a}))}))})();
