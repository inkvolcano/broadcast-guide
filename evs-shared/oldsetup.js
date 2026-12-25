/* The setup and configuration screens of the older EVS servers (XT3, XS, XT2, XTnano; Multicam 11 and 12) as a practice copy.
   The screens themselves are in screens.js of each guide, copied from the pictures in that server's configuration manual. The explanations here are in our own words.
   EVSOLD.mount({...}) runs the practice screen (menu.html). EVSOLD.tabs() makes the settings lists for menus.tabs (device.js). Both need window.SCR and window.SCRPG. */
const EVSOLD=(()=>{
/* setting: [what it does, the values you can step through] */
const H={
"s1:Field rate":["Pictures or fields per second. Together with Resolution this is your video standard.", "50.00Hz|59.94Hz"],
"s1:Resolution":["The picture format. 1080p needs a license.", "525i|625i|720p|1080i|1080p"],
"s1:Codec":["How the video is compressed. The choice depends on the video standard and on your licenses."],
"s1:Bitrate (Mbps)":["How many megabits per second the recording uses. Higher gives more quality and less recording time."],
"s1:Horizontal Res.":["How many pixels wide the picture is recorded."],
"s1:LTC Timecode":["The timecode that comes in, and its state: OK, BAD, LOST or DRIFT. You can only read it here."],
"s1:Sync PC Time to TC":["Sets the clock of the server to the timecode. It does so every 15 minutes.", "Yes|No"],
"s1:Genlock":["The kind of reference signal, its state (OK or BAD), and whether the server corrects shifted pictures (Resync) or not (Studio).", "Blackburst|Tri-Sync"],
"s1:SD":["Shifts the timing of the main SD output in small steps, to line it up with other equipment."],
"s1:HD to SD SDI":["Shifts the SD outputs against the HD outputs."],
"s1:Vertical interp.":["Mixes two lines in slow motion and still pictures, so that they look calmer.", "No|Yes"],
"s1:Four Lines":["Mixes four lines instead of two.", "No|Yes"],
"s1:IP Address":["The network address of the PC LAN connection."],
"s1:Subnet Mask":["Belongs to the PC LAN address."],
"s1:Default Gateway":["The router address for the PC LAN connection."],
"c1:Inputs":["How many record channels you use. The disk space is divided again when you change it."],
"c1:Outputs":["How many play channels you use."],
"c1:Base config":["The way the server works, for example Multicam LSM (with the LSM remote) or Spotbox (controlled by other systems). The choice depends on your licenses."],
"c1:SLSM Rec":["Turns on recording from a super motion camera, and says which type it is."],
"c1:3D":["Records and plays 3D video. Needs a license.", "No|Yes"],
"c1:3G/Dual":["For 3D and 1080p: one 3G-SDI cable, or two HD-SDI cables (Dual)."],
"rs422":["Says what is connected to this RS422 port, such as an LSM remote (EVS Remote) or IPDirector (EVS IPDP)."],
"chan":["One line per channel: its name (24 characters at most), the device that controls it, a second device, how those two share control, and which of them writes on the picture."],
"c2:Audio connectors":["Says which sound connectors are on the back. The server does not check this, so it must match the real panel."],
"c2:Number of tracks":["Mono sound tracks for each video channel.", "4 Monos|8 Monos|16 Monos"],
"c2:Audio full scale":["The highest level of the analog outputs, from 10 to 30 dB. The head room is 4 dB lower."],
"c2:Sample rate conv.":["Converts the sample rate of digital (AES/EBU) inputs. With No, you must keep the signals in sync yourself.", "Yes|No"],
"c2:Mon":["Chooses the channel and the track that you hear on this audio monitoring output."],
"c3:*":["Routes a sound input to each track of each recorder. E is embedded in the SDI signal. 1-01 is input 1, track 1."],
"c4:*":["Routes the tracks to the sound inside the SDI outputs."],
"c5:*":["Routes the tracks to the digital (AES/EBU) outputs. D 01 is digital output 1."],
"c6:*":["Routes the tracks to the analog outputs. A 01 is analog output 1."],
"c7:Loop recording":["Yes records without end: the oldest pictures are overwritten.", "Yes|No"],
"c7:Clip capacity":["Global shares the space for clips between all recorders. Per channel gives each recorder its own share.", "Global|Per channel"],
"c7:IN":["The part of the disk space for this recorder, and whether it records in a loop."],
"c7:OUT":["Makes mixes in a playlist possible on one channel. Needs a license.", "No|Yes"],
"c8:CAM":["The timecodes stored with this recorder: LTC always, plus one of your choice (User). Primary TC is the one you work with and see on screen."],
"c8:Decoding":["Reads extra data packets (SMPTE 334M, such as captions) from the input."],
"c8:Encoding":["Puts the SMPTE 334M data back into the output."],
"c8:Custom 1":["Your own choice of data packets to read."],
"c8:Custom 2":["Your own choice of data packets to read."],
"c9:Lines":["The picture lines in which the timecode is written."],
"c9:HancLTC":["Puts timecode (HANC LTC) into the HD output. No writes nothing new, In keeps what came in."],
"c9:HancVITC":["Puts timecode (HANC VITC) into the HD output."],
"c9:Userbits":["Also writes the user bits."],
"c9:D-VITC":["Puts timecode (D-VITC) into the SD output."],
"c9:CleanVBI":["Clears the hidden lines at the top of the picture before new timecode goes in."],
"n1:Speed":["Turns the XNet connection on, or off.", "No Relay 1485|Off"],
"n1:Net Name":["The name of this server on the network, 8 characters at most."],
"n1:Net Number":["The number of this server on the network, from 1 to 29. Every server needs its own number."],
"n1:Type":["Client sees only its own clips. Master sees the clips of all servers. Server does that too and manages the network. A network has one Server.", "Client|Master|Server"],
"n1:High Priority":["Gives this play channel priority when it plays clips from another server."],
"n1:IP Address":["The addresses of the two gigabit network ports. They must be in different networks."],
"n1:Subnet Mask":["The subnet masks of the two gigabit ports."],
"n1:Default Gateway":["The router addresses for the two gigabit ports."],
"v1:Layout":["How the sources are divided over the multiviewer screen."],
"v1:box":["The source in each part of the multiviewer: a recorder (REC), a program output (PGM) or nothing."],
"v1:Audio Monitoring from video":["The channel whose sound goes to the multiviewer output."],
"v1:left-right tracks":["The pair of tracks that you hear.", "1/2|3/4|5/6|7/8|9/10|11/12|13/14|15/16"],
"v1:Aspect ratio - Videos":["How the picture is fitted in HD."],
"v1:- SD downconverted":["How the picture is fitted in SD."],
"v1:Db15 output":["The signal type of the analog multiviewer output.", "RGB|YUV|CVBS"],
"v1:HD   output format":["The format of the HD multiviewer output.", "720p|1080i"],
"v1:Genlock Error":["Shows a warning over the picture when the reference signal is not correct.", "Yes|No"],
"v1:Disk Error":["Shows !Raid over the picture when a disk stops working. You can keep working with one broken disk.", "Yes|No"],
"v1:Network error":["Shows !Net over the picture when the network fails.", "Yes|No"],
"v1:Clip name":["Which name of the clip is shown over the picture.", "Name|VarID"],
"v1:Char OUT J4":["The monitoring output on connector J4: SD or HD. J1 gives composite video.", "HD|SD"],
"v1:OUT B J3":["The second output on connector J3: SD or HD.", "SD|HD"],
"v1:Aspect ratio":["The picture shape on the SD outputs that are made from HD."],
"v1:SD Edge Enh.":["How much the SD picture made from HD is sharpened, from 0 to 100."],
"v1:REC HD->SD Low latency":["Keeps the SD copy of a recorder from being delayed.", "Yes|No"],
"Id Type":["Which clip number other systems use to find clips.", "ID LSM|UmID"],
"FFW/REW speed":["The speed for forward and rewind when another system controls the server, from 2 to 50 times."],
"Use guardband":["Lets the other system also play the extra material after the end of a clip.", "No|Yes"],
"List Remote CAM":["Lets the other system use the recorders of another server on the network.", "No|Yes"],
"SONY Parallel Status":["Reports the state over the Sony connection when several controllers share a channel.", "Yes|No"],
"p2:Default PL":["The playlist that Edit Rec uses."],
"p2:Edit audio Fade":["The sound transition at the start and end of a clip.", "No|V-Fade|µMix"],
"p2:Serial Sony LTC":["Always the timecode of the playlist. You cannot change it."],
"p2:Serial Sony VITC":["The timecode that the Sony controller gets as VITC: that of the playlist or that of the clips.", "Edit Tc|User Tc"],
"p2:Insert TC in SDI":["Puts timecode into the output while the playlist plays."],
"p2:User TC of created clips":["The timecode stored with clips that Edit Rec makes."],
"p2:EE":["Shows the live input on the output while recording.", "Yes|No"],
"p2:Stop Behavior":["What you see when the channel stops: black (PB) or the live input (EE).", "PB|EE"],
"p2:OSD on Output":["Writes information over the output.", "Yes|No"],
"p2:Display sel":["What is written over the output: timecode, status, name or a mix of these.", "Tc Status Name|Name|TC|TC Status|TC Name|Status|Status Name"],
"p2:TC H-Pos":["Where the timecode stands from left to right, 0 to 9."],
"p2:Name H-Pos":["Where the name stands from left to right, 0 to 15."],
"p2:TC V-Pos":["Where the timecode stands from top to bottom, 0 to 11."],
"p2:Name V-Pos":["Where the name stands from top to bottom, 0 to 11."],
"p4:Uniqueness":["Whether the clip name (VarID) is unique on this server or on the whole network.", "Local|Global"],
"p4:Length":["The length of the clip name: always 8, or up to 32.", "32|8"],
"p4:Format":["How the clip name is written.", "ASCII|Binary"],
"p4:Port":["The servers that a VDCP controller on this port can see, by their network number."],
"g1:TTL GPIs set as GPIs":["Uses the four free GPI lines as inputs or as outputs.", "In|Out"],
"g1:in":["One line per GPI input: the channel or device it works on, the port, what it does, and a delay."],
"g1:out":["One line per GPI output: what sends it, whether it is a pulse or a level, how much earlier it goes, and how long it lasts."],
"g1:Tally":["Turns tally on, so that the server knows which camera is on air."],
"g1:Add Clip to PL":["The playlist, 10 to 99, that collects the tally clips."],
"g1:Clips guardbands":["Extra material before and after the tally clips, 0 to 250 seconds."],
"Cue number on OSD":["Shows the number of a cue point over the picture.", "Yes|No"],
"Keyword info":["Shows the keywords of the clip over the picture.", "No|Yes"],
"OSD on outputs":["Writes information over the picture of the play channels.", "Yes|No"],
"OSD on inputs":["Writes information over the picture of the recorders.", "Yes|No"],
"Background":["Puts a dark gray background behind the text on the picture.", "No|Yes"],
"Audio meters":["Shows sound meters over the picture.", "Yes|No"],
"DB Adjust":["Shifts the level that the meters show."],
"Style":["How the sound meters look.", "Light Bars|Glowing Boxes|Dark Boxes|Light Boxes|Dark Bars"],
"Thickness":["How thick the sound meters are.", "Thin|Medium|Thick"],
"Automake clip for cam A":["When you mark a clip on another camera, also makes the clip on this camera.", "Yes|No"],
"Automake clip for cam B":["When you mark a clip on another camera, also makes the clip on this camera.", "Yes|No"],
"Make clip rem. trains":["When you control a recording of another server and make a clip: only on the cameras that you control, or on all cameras.", "Ctrled Cams|All Cams"],
"Guardbands":["Extra material that is kept before and after each clip, 0 to 60 seconds."],
"Default clip duration":["The length of a clip when you set only its start or only its end."],
"Autoname clips":["Gives each new clip a name by itself, from the field that you choose here."],
"Clip post-roll":["How long a clip keeps playing after its end when Post-Roll is on."],
"Mark cue points":["Takes the time of a cue point from the live input, or from the picture that you play.", "Live|Playback"],
"Preroll":["How far before a cue point you start when you call it up."],
"Record trains OUTs":["Play through or freeze when you reach an end point in the recording.", "Play Through|Freeze"],
"Default copy/move":["Copies clips over XNet (SDTI) or over the gigabit network."],
"Freeze on cue points":["Freezes the picture on each cue point.", "No|Yes"],
"Protocol Receive page":["The page for clips made by other systems."],
"Playlist Receive page":["The page for clips that come with a copied playlist."],
"Timeline Receive page":["The page for clips that the timeline makes."],
"Video effect duration":["The length of a transition in a playlist, up to 20 seconds."],
"Audio locked to video":["Yes gives picture and sound transitions the same length.", "Yes|No"],
"Wipe type":["The direction of a wipe.", "Vert. L>R|Vert. R>L"],
"Default playlist speed":["The speed for clips in a new playlist."],
"Insert in playlist":["Puts a new clip before or after the active clip.", "Before|After"],
"Confirm Ins/Del clips":["Asks before a clip goes into or out of a playlist.", "No|Yes"],
"Advanced audio editing":["Lets you give the sound its own transitions in a playlist.", "No|Yes"],
"Extend split transition":["Where a transition grows when you make only its picture or sound longer."],
"Swap audio tracks":["Swaps the sound tracks by itself or by hand in split audio editing.", "Auto|Manual"],
"Playlist loop":["Plays the playlist again and again.", "No|Yes"],
"Playlist auto fill":["Which camera angles go in when you fill a playlist."],
"Fade to/from color":["The color of a fade.", "Black|White"],
"Load playlist":["In a mode with 2 or 3 program outputs: always load the playlist as program and preview, or only on the chosen output.", "Always|Conditional"],
"Mono per group":["How many mono sound channels each sound track of the timeline has."],
"Protect pages":["Clips on these pages cannot be deleted by accident."],
"Clip edit by network":["Lets operators on other servers change your clips.", "No|Yes"],
"Confirm delete clips/playlists":["Asks before a clip or playlist is deleted."],
"Keyword files":["The list of keywords that you can give to clips."],
"Keyword mode":["Shows the keywords as a list on the remote, or lets you type their numbers.", "List|Numeric"],
"Push Target":["Where PUSH can send clips: servers on XNet (SDTI) or on the gigabit network.", "Gigabit|SDTI"],
"Push Target 1":["The server that gets the clips when you press PUSH."],
"Push Target 2":["A second server that gets the clips when you press PUSH."],
"Push Mode":["Sends the clip only (Short), or with its extra material (Long).", "Short|Long"],
"Push Receive page":["The page for clips that others push to you."],
"Audio slow motion":["Keeps the sound on when you do not play at normal speed.", "No|Yes"],
"Lipsync value (ms)":["Shifts sound against picture. A plus value means that the picture is ahead of the sound."],
"Aux track output":["Which sound outputs play the extra sound track of a playlist."],
"Effect duration for take":["The length of the transition when you use TAKE with program and preview."],
"Fast jog":["How fast the jog wheel goes in fast jog, from 1 to 20 times."],
"PGM Speed/Var max":["The speed for the PGM Speed and Var Max functions of the lever, from 1 to 400 percent."],
"Lever engage mode":["What happens when you touch the lever: jump to its speed at once (Direct), or not."],
"Second lever range":["The second speed range of the lever.", "-100% <-> +100%|0 <-> +200%|-200% <-> +200%|0 <-> +400%|-400% <-> +400%"],
"Recall clip toggle":["Pressing an F key again steps through the cameras of a clip.", "Yes|No"],
"Record key":["The RECORD key starts recording and goes to live, or only goes to live.", "Start REC + Live|Live"],
"Pointing device":["The pointing device on the server.", "Tablet|Touch Screen"],
"VGA & Remote sync":["Keeps the clip page on the monitor and on the remote the same."],
"Call channel VGA":["Lets you choose on the monitor which program output a clip goes to.", "No|Yes"],
"PGM/PRV mode":["Puts the choice for program and preview under the A key of the remote.", "Yes|No"],
"Internal loop mode":["What is recorded again in loop mode.", "Video+Audio|Video only"],
"Grab image":["Saves a still picture to an XFile each time you press MARK.", "No|Yes"],
"Browse button":["What the BROWSE key does.", "Browse|Sort TC"],
"Default XFile":["The XFile station that gets clips and pictures."],
"Authorize cam mapping":["Lets you call up a camera of another server as if it were one of yours."],
"Cam C":["The network camera that stands in for this camera."],
"Cam D":["The network camera that stands in for this camera."],
"Hypermotion":["Lets the LSM remote control a hypermotion camera.", "No|Yes"],
"Recorder":["The recorder that takes the pictures of the hypermotion camera.", "CAM A|CAM B|CAM C|CAM D"],
"Remote mode":["Controls only the hypermotion camera, or also the play channel."],
"o5:Port":["The port that controls the hypermotion camera."],
"Dial Speed":["How far the camera recording jumps per step of the jog, 10 to 1000 times."],
"Paint/target transition":["How long a drawing or target takes to appear, up to 5 seconds."],
"Set colour for":["Chooses what the color below is for: the line of a wipe or split, or the cursor.", "Wipe Split|Cursor"],
"Colour":["The color of the cursor or of the line.", "White|Black|Custom"],
"Custom Y":["Your own color, Y value, 0 to 255."],
"Custom U":["Your own color, U value, 0 to 255."],
"Custom V":["Your own color, V value, 0 to 255."],
"Split screen tracking":["Follows the pictures by itself in split screen.", "No|Yes"],
"Paint/target OSD mon.":["Shows the paint and target functions on the SD or HD output.", "SD|HD"],
"Offside line":["Opens the offside line menu with SHIFT + D on the remote.", "No|Yes"],
"External offside":["Uses the Epsio computer for the offside line instead of the server itself.", "No|Yes"],
"o6:IP address":["The network address of the Epsio computer."],
"Default tool":["The Epsio tool that is ready when you open the menu.", "Offside|Arrow|Circle|Graphics"],
"Auto mark":["Sets a cue point each time you open the Epsio menu on the remote.", "No|Yes"]
};
const PAL=['#000','#000080','#008000','#008080','#800000','#800080','#808000','#c0c0c0','#808080','#0000ff','#00ff00','#00ffff','#ff0000','#ff00ff','#ffff00','#fff'];
const TAB={s:['Server',1],c:['Channels',2],n:['Network',3],v:['Monitoring',4],p:['Protocol',5],g:['GPI',6],o:['Operation',7]};
const NAME={setup:'Setup screen',exp:'Export configuration lines',imp:'Import configuration lines',raid:'RAID configuration',opt:'Options codes',m1:'Monitoring, page 1',m3:'Monitoring, page 3: timecode',m4:'Monitoring, page 4: timecode of the recorders',m5:'Monitoring, page 5: logs',x1:'XNet monitoring, page 1',x2:'XNet monitoring, page 2'};
const cfg=p=>/^[scnvpgo]\d$/.test(p),has=p=>p in SCR,ORDER=['setup','exp','imp','raid','opt'];
const count=p=>{const t=(SCR[p]?.r[2]||[]).map(r=>r[1]).join(' ').match(/\d\/(\d)/);return t?+t[1]:1};
const name=p=>cfg(p)?`${TAB[p[0]][0]} tab, page ${p[1]} of ${count(p)}`:NAME[p];
const pages=()=>[...ORDER.filter(has),...Object.keys(TAB).flatMap(t=>[1,2,3,4,5,6,7,8,9].map(n=>t+n).filter(has)),...['m1','m2','m3','m4','m5','x1','x2'].filter(has)];
const label=k=>({chan:'Channel line',rs422:'RS422 port','c2:Mon':'Mon #1 to #4','c3:*':'Inputs','c4:*':'Embedded outputs','c5:*':'Digital AES/EBU outputs','c6:*':'Analog outputs','c7:IN':'Recorders (IN1 and on)','c7:OUT':'Mix on one channel','c8:CAM':'CAMA and on','v1:box':'Sources in the layout','v1:left-right tracks':'Audio monitoring tracks','v1:- SD downconverted':'Aspect ratio, SD downconverted','v1:HD   output format':'HD output format','v1:Aspect ratio':'Aspect ratio of the SD outputs','s1:SD':'SD phase','p4:Port':'VDCP visibility','g1:in':'GPIs IN','g1:out':'GPIs OUT','g1:TTL GPIs set as GPIs':'TTL GPIs'})[k]||k.replace(/^[scnvpgo]\d:/,'');
/* extra search words */
const KW={'s1:Resolution':'video format hd sd 1080i 720p','s1:Codec':'compression dnxhd prores mjpeg','s1:Bitrate (Mbps)':'quality recording time','s1:Genlock':'reference sync black burst','s1:LTC Timecode':'clock','s1:IP Address':'network ip','c1:Inputs':'record channels cameras','c1:Outputs':'play channels','c1:SLSM Rec':'super slow motion camera','rs422':'remote control serial port','chan':'camera name controller','c2:Mon':'listen headphones','c2:Number of tracks':'sound tracks','c7:Loop recording':'endless overwrite','n1:Net Number':'xnet duplicate number','n1:Type':'xnet server master client','v1:Disk Error':'!raid warning','v1:Network error':'!net warning','v1:Genlock Error':'!gkv warning','OSD on outputs':'text on screen remove','OSD on inputs':'text on screen remove','Guardbands':'handles extra material','Default clip duration':'clip length','Confirm delete clips/playlists':'delete question','Protect pages':'protect clips lock delete','Audio slow motion':'sound in slow motion mute','Lipsync value (ms)':'audio delay sync','PGM Speed/Var max':'lever speed slow motion','Second lever range':'lever reverse','Push Target 1':'send clip other server','g1:in':'trigger contact','g1:out':'trigger contact','Offside line':'soccer football'};
/* settings lists for the guide */
const pre='C';
const SAY={setup:'The first screen after the server has started. Tap a line or a tool.',exp:'Export: SPACE puts a cross in front of the lines you want, TAB goes to the folder, ENTER saves.',imp:'Import: choose the folder or the line on the left, and the place on the server on the right.',raid:'The top part is what you ask for: which disks, how many raids and spares. The lower part shows how the disks are now. Only disks from EVS work.',opt:'The licenses on this server. ALT + U reads a license file from a USB key, ALT + F from the server itself.',m1:'Page 1 shows the version, the serial number and the number of clips. The commands are at the bottom: TAB chooses one, ENTER runs it.',m3:'Page 3 shows if the reference and the timecode are good, and when a jump in the timecode counts.',m4:'Page 4 shows the timecode of every recorder.',m5:'Page 5 chooses how much each part of the software writes to its log.',x1:'The servers on the XNet network, in the order of the cables. Red text means that more than 90% of the network is in use.',x2:'Errors on the network per server. CpLk and Frm must not go up while everything is connected.'};
const tabs=o=>{const seen={},P=id=>o.pg?.[id];
 return Object.keys(TAB).filter(t=>has(t+'1')).map(t=>{const items=[];
  for(let n=1;n<10;n++){const id=t+n;if(!has(id))continue;for(const s of SCR[id].s||[]){const k=s[3];if(seen[k]||!H[k])continue;seen[k]=1;const p=SCRPG[k];items.push({n:label(k),what:H[k][0],p:p?pre+p:P(id),go:id,at:name(id),...(H[k][1]?{opts:H[k][1].split('|').join(', ')}:{}),...(KW[k]?{k:KW[k]}:{})})}}
  return{n:TAB[t][0]+' tab',p:P(t+'1'),what:o.what?.[t]||`Tab ${TAB[t][1]} of the configuration window.`,items}})};

/* the first screen; pg = printed page per subject in this server's manual (see PGS) */
const PGS={xt:{setup:6,launch:12,edit:13,rename:14,expimp:15,exp:[15,16],imp:[17,18],move:20,copy:20,fac:22,pw:23,lan:25,date:26,vga:28,raid:[28,29,30],opt:[31,34,35],hw:[37,38],reb:40,boot:37,clear:41,touch:41,kw:42,log:43,keys:49},
 xs:{setup:6,launch:12,edit:13,rename:15,exp:16,imp:16,move:20,copy:21,fac:23,pw:24,lan:26,date:27,vga:28,raid:29,opt:[32,35],hw:38,reb:41,boot:38,clear:42,touch:42,kw:42,log:44,keys:50},
 nano:{setup:6,launch:11,edit:12,rename:14,exp:15,imp:15,move:20,copy:20,fac:22,pw:23,lan:25,date:26,vga:28,raid:28,opt:[31,33],hw:36,reb:39,boot:36,clear:40,log:40,keys:46}};
const CP=v=>Array.isArray(v)?v.map(x=>pre+x):v?pre+v:undefined;
const TT={m:['Import configuration lines','Reads configuration lines from a USB key or from a folder on the server.','imp','restore load settings'],p:['Export configuration lines','Saves configuration lines to a USB key or to a folder on the server.','exp','backup save settings'],f:['Assign server facility name','Gives the server its own name.','fac','rename server'],k:['Import/export keyword files','Copies keyword lists from or to a USB key.','kw','metadata'],x:['Export log files','Puts the log files and a list of your configuration lines in a zip on a USB key, for EVS support. Then it asks if the logs on the server can go.','log','support error problem'],o:['Options codes management','Shows the licenses on the server and adds new ones.','opt','license code activate feature'],h:['Hardware check','Checks the boards and the disks. After you replace a broken disk, you also repair the RAID here.','hw','test diagnose broken disk rebuild'],r:['RAID configuration','Shows the disks, and lets you choose how they protect each other.','raid','storage disk spare'],l:['Set LAN PC address','Sets the network address of the server.','lan','ip network dhcp'],t:['Set date and time','Sets the clock of the server.','date','clock'],c:['Clear video disks','Deletes all clips and recordings, also the protected ones. The command can be undone until you restart the server.','clear','erase delete format empty wipe'],i:['Touch Screen calibration','Lines up a touch screen, if one is connected and its license is there.','touch',''],e:['Default to VGA','Switches the VGA connector between a normal computer monitor and black and white composite video.','vga','black screen no picture monitor'],b:['Reboot','Restarts the server. Press B, then RIGHT ARROW and ENTER.','boot','restart'],w:['Enable password for technical settings','Asks for a password before anyone can change the technical settings.','pw','lock protect security']};
const setupTab=k=>{const P=PGS[k],T=text0('setup'),it=(n,what,p,go,at,q,x)=>({n,what,p:CP(P[p]),go,at,...(q?{k:q}:{}),...x});
 return{n:'Setup screen',p:CP(P.setup),what:'The first screen after the server has started. You see it with a monitor and keyboard on the server.',items:[
  it('Configuration lines','Sixteen complete setups that you can start. Up and down choose a line, ENTER starts it.','launch','setup','left, ENTER','preset start launch run'),
  it('Start by itself','F7 on a line makes it start by itself the next time, after 5 seconds. The line turns black. Press a key within those 5 seconds to stop it.','launch','setup','F7','automatic start boot'),
  it('Edit a line','Opens the configuration window of that line.','edit','s1','F8','change settings'),
  it('Rename a line','Gives a line another name.','rename','setup','CTRL+F1','name'),
  it('Move, copy or delete a line','Changes the list of lines.','copy','setup','CTRL with a key','remove duplicate',{opts:'Move CTRL+arrows, copy CTRL+C, paste CTRL+V, delete CTRL+DEL'}),
  ...Object.keys(TT).filter(l=>T.includes(`(${l})`)||T.includes(`(${l.toUpperCase()})`)).map(l=>{const [n,w,p,q]=TT[l],go=TOOL[l];return it(n,w,p,go&&has(go)?go:'setup',l.toUpperCase(),q)})]}};
const text0=p=>SCR[p].r.map(r=>r.map(x=>x[1]).join('')).join('\n');
const TOOL={m:'imp',p:'exp',r:'raid',o:'opt'};

function mount(o){
 const $=i=>document.getElementById(i),g=$('c').getContext('2d'),HB=$('h'),K=document.querySelector('.k'),CW=10,CH=20;
 const fresh=()=>({p:'setup',line:0,f:-1,v:{},msg:o.hello||'This is the first screen after the server has started. Tap a line or a tool. F8 opens the settings of the chosen line.'});
 let S=fresh();
 const text=(p,y)=>{const a=Array(80).fill(' ');for(const [x,s] of SCR[p].r[y])[...s].forEach((c,i)=>a[x+i]=c);return a.join('')};
 const spots=()=>SCR[S.p].s||[];
 const val=s=>S.v[S.p+s[0]+':'+s[4]]??text(S.p,s[0]).substr(s[4],s[5]);
 const LINEBG=()=>{for(let y=2;y<18;y++)for(const r of SCR.setup.r[y])if(r[0]<35&&r[3]==2)return y;return 2};const base=LINEBG();
 const seg={'─':[1,1,0,0],'│':[0,0,1,1],'┌':[0,1,0,1],'┐':[1,0,0,1],'└':[0,1,1,0],'┘':[1,0,1,0],'├':[0,1,1,1],'┤':[1,0,1,1],'┬':[1,1,0,1],'┴':[1,1,1,0],'┼':[1,1,1,1],'═':[2,2,0,0],'║':[0,0,2,2],'╔':[0,2,0,2],'╗':[2,0,0,2],'╚':[0,2,2,0],'╝':[2,0,2,0]};
 const glyph=(c,x,y,f)=>{g.fillStyle=f;const q=seg[c];if(!q){g.fillText(c,x*CW+CW/2,y*CH+CH/2+1);return}const X=x*CW,Y=y*CH,mx=X+CW/2,my=Y+CH/2,d=q.includes(2);for(const e of d?[-2,2]:[0]){if(q[0])g.fillRect(X,my+e-.7,CW/2+(d?2:.7),1.4);if(q[1])g.fillRect(mx-(d?2:.7),my+e-.7,CW/2+(d?2:.7),1.4);if(q[2])g.fillRect(mx+e-.7,Y,1.4,CH/2+(d?2:.7));if(q[3])g.fillRect(mx+e-.7,my-(d?2:.7),1.4,CH/2+(d?2:.7))}};
 const put=(x,y,s,f,b)=>{if(b!=null){g.fillStyle=PAL[b];g.fillRect(x*CW,y*CH,s.length*CW+.5,CH+.5)}[...s].forEach((c,i)=>{if(c!=' ')glyph(c,x+i,y,PAL[f])})};
 let hot;const add=(x,y,w,h,a,n)=>hot.push({x,y,w,h,a,n});
 function draw(){hot=[];g.setTransform(2,0,0,2,0,0);g.fillStyle='#000';g.fillRect(0,0,800,500);g.font='17px "DejaVu Sans Mono",Consolas,Menlo,"Roboto Mono",monospace';g.textAlign='center';g.textBaseline='middle';
  const w=g.measureText('M').width;if(w>10.2)g.font=`${17*10/w}px "DejaVu Sans Mono",Consolas,Menlo,"Roboto Mono",monospace`;
  SCR[S.p].r.forEach((row,y)=>row.forEach(([x,s,f,b])=>{if(S.p=='setup'&&y>1&&y<18&&x<36){if(b==2){b=1;f=15}}put(x,y,s,f,b)}));
  if(S.p=='setup'){const y=2+S.line,t=text('setup',y).slice(4,29);put(4,y,t,14,2);for(let i=0;i<16;i++)add(0,2+i,30,1,'line:'+i,'Configuration line '+(i+1)+': '+(text('setup',2+i).slice(4,36).trim()||'empty'));for(let q=2;q<18;q++){const t=text('setup',q).slice(38).trim(),k=t.match(/\((\w)\)/);if(k)add(38,q,42,1,'tool:'+k[1].toLowerCase(),t.replace(/[()]/g,''))}[['Enter','enter',0,14],['F8','f8',15,12]].forEach(([n,k,x,w])=>add(x,24,w,1,'key:'+k,n))}
  if(cfg(S.p)){const t=text(S.p,1);[...t.matchAll(/(\d)\.[A-Z]+/g)].forEach(m=>{const k=Object.keys(TAB).find(k=>TAB[k][1]==m[1]);if(has(k+'1'))add(m.index,1,m[0].length,1,'go:'+k+'1',TAB[k][0]+' tab')});
   spots().forEach((s,i)=>{const [y,x,w,k,vx,vw]=s,n=S.v[S.p+y+':'+vx];if(n!=null)put(vx,y,n.padEnd(Math.max(vw,n.length)),7,0);if(S.f==i){g.strokeStyle='#ff0';g.lineWidth=2;g.strokeRect(x*CW-2,y*CH+1,Math.max(w,vx!=null&&n!=null?vx-x+n.length:0)*CW+4,CH-2)}add(x,y,w,1,'set:'+i,label(k))});
   const b=text(S.p,24);for(const [q,k,n] of [['F3:Basic','f3','Basic or Advanced'],['Esc:Quit','esc','Quit'],['PgUp/PgDn','pgdn','Next page']]){const i=b.indexOf(q);if(i>=0)add(i,24,q.length+(k=='f3'?9:k=='pgdn'?12:0),1,'key:'+k,n)}}
  if(/^(exp|imp|raid|opt)$/.test(S.p)){const b=S.p=='opt'?23:24,t=text(S.p,b),i=t.toLowerCase().indexOf('<esc>');if(i>=0)add(i,b,9,1,'key:esc','Quit');const e=t.indexOf('ENTER:');if(e>=0)add(e,24,14,1,'key:enter','ENTER')}
 }
 const PP={...PGS[o.k],...o.pg},page=p=>PP[p]?` (${/^[mx]\d/.test(p)?'configuration manual 14.00, page':'configuration manual, page'} ${[].concat(PP[p])[0]})`:'';
 const go=p=>{if(!has(p))return;S.p=p;S.f=-1;S.msg=(({...SAY,...o.say})[p]||(cfg(p)?`${name(p)}. Tap a setting to read what it does.`:name(p)+'.'))+(cfg(p)?'':page(p))};
 const step=(i,back)=>{const s=spots()[i];if(!s)return;const [q,vs]=H[s[3]],v=vs?vs.split('|'):null,p=SCRPG[s[3]],same=S.f==i;S.f=i;let t='';
  if(v&&s[4]!=null&&same){const c=v.findIndex(x=>x.toLowerCase()==val(s).trim().toLowerCase()),n=v[(c+(back?-1:1)+v.length)%v.length];S.v[S.p+s[0]+':'+s[4]]=n;t=` Now: ${n}.`}
  else if(v&&s[4]!=null)t=' Tap it again, or press SPACE, for the next value.';
  S.msg=`${label(s[3])}: ${q}${p?` (page ${p})`:''}${t}`};
 const act=a=>{const [k,v]=a.split(/:(.*)/);
  if(k=='go')return go(v);if(k=='line'){S.line=+v;S.msg=`Configuration line ${+v+1}. ENTER starts the server with it. F8 opens its settings.`;return}
  if(k=='tool'){if(has(TOOL[v]))go(TOOL[v]);else if(TT[v])S.msg=`${TT[v][0]}: ${TT[v][1]}${page(TT[v][2])}`;return}
  if(k=='set')return step(+v);
  if(k=='key'){if(v=='esc'){if(S.p!='setup')go('setup');return}
   if(v=='up'||v=='down'){S.line=(S.line+(v=='up'?15:1))%16;return}
   if(v=='f8')return go('s1');
   if(v=='enter'){if(S.p=='setup'){if(has('m1')){go('m1');S.msg='The server now runs this line. '+S.msg}else S.msg='ENTER starts Multicam with this line. The screens of the running server are not in this copy.'}else S.msg=S.p=='exp'?'ENTER saves the lines with a cross in the folder on the right.':'ENTER replaces the lines with a cross on the server.';return}
   if(v=='f3'){S.msg='F3 switches between Basic and Advanced. Basic hides the settings that you need less often. This copy shows each page as the manual pictures it.'+page('keys');return}
   if(v=='alta'){S.msg='ALT + A applies your changes. In this copy nothing is saved.'+page('keys');return}
   if(v=='tab'){const n=spots().length;if(n){S.f=(S.f+1)%n;const i=S.f;S.f=-1;step(i)}return}
   if(v=='space'){if(S.f<0)S.msg='First choose a setting: tap it or press TAB.';else{const s=spots()[S.f];if(H[s[3]][1])step(S.f);else S.msg='The manual gives no short list of values for this one. '+label(s[3])+': '+H[s[3]][0]}return}
   if(v=='pgdn'||v=='pgup'){const L=pages().filter(q=>q[0]==S.p[0]&&/\d/.test(q)),i=L.indexOf(S.p),n=L[i+(v=='pgdn'?1:-1)];if(n)go(n);else S.msg=v=='pgdn'?'This is the last page that the manual pictures here.':'This is the first page.';return}
   if(v=='mon')return go('m1');if(v=='xn')return go('x1')}
 };
 const KEYS=()=>{const p=S.p;if(p=='setup')return[['Up','up'],['Down','down'],['ENTER','enter'],['F8','f8']];if(cfg(p))return[['TAB','tab'],['SPACE','space'],['PgUp','pgup'],['PgDn','pgdn'],['F3','f3'],['ALT+A','alta'],['ESC','esc']];if(/^[mx]/.test(p))return[['PgUp','pgup'],['PgDn','pgdn'],...(has('m1')?[['SHIFT+F5','mon']]:[]),...(has('x1')?[['SHIFT+F4','xn']]:[]),['Stop','esc']];return[...(p=='exp'||p=='imp'?[['ENTER','enter']]:[]),['ESC','esc']]};
 $('pg').innerHTML=pages().map(p=>`<option value="${p}">${name(p)}</option>`).join('');$('pg').onchange=e=>{go(e.target.value);ui()};
 const post=()=>parent!=window&&parent.postMessage({sim:{h:Math.ceil(document.body.getBoundingClientRect().height),state:{}}},'*');
 function ui(){draw();const A=document.activeElement,f=A?.dataset?.a,where=HB.contains(A)?HB:K.contains(A)?K:null;HB.innerHTML='';
  for(const q of hot){const b=document.createElement('button');b.dataset.a=q.a;b.setAttribute('aria-label',q.n);b.style.cssText=`left:${q.x/.8}%;top:${q.y*4}%;width:${q.w/.8}%;height:${q.h*4}%`;HB.append(b)}
  K.innerHTML=KEYS().map(([n,a])=>`<button data-a="key:${a}">${n}</button>`).join('');if(where)[...where.children].find(b=>b.dataset.a==f)?.focus({preventScroll:true});
  $('m').textContent=S.msg;$('pg').value=S.p;post()}
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(b){act(b.dataset.a);ui()}});
 addEventListener('message',e=>{const d=e.data?.guide;if(!d||e.source!=parent)return;if(d.go)go(d.go);else if(d.act=='reset')S=fresh();else if(d.act)act(d.act);ui()});
 addEventListener('resize',post);if(location.hash.length>1)go(location.hash.slice(1));ui();window.OLD={act:a=>{act(a);ui()},S:()=>S,hot:()=>hot,pages};
}
return{tabs,setupTab,mount,H,name,pages,PGS};
})();
