/* Roland P-20HD menu, from the Reference Manual (version 2.0 and later), pages 59 to 75. Used by the guide and by the practice panel.
   @ id|title|page|what|at       one menu page. The id starts with the main menu it belongs to; at = which of the similar pages this one stands for
   - Name|values|what|page|when  when = "Item:a,b" (only for those values of another line)
   values: a,b*,c (* = default that the manual states; b~ = only shown so in a picture of the manual)   r:min:start:max:step:unit (start 5* or 5~ or empty; min INF = silent)
   f:min:start:max (a frequency in Hz)   >id opens a page   EXEC   INFO:text */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),OF='Off*,On',LV='r:INF:0*:10:0.1:dB',CH='LIVE IN 1,LIVE IN 2';
const d=(s,v,m='*')=>s.split(',').map(x=>x==v?x+m:x).join(',');
const EDID='Internal*,SVGA (800 x 600),XGA (1024 x 768),WXGA (1280 x 800),FWXGA (1366 x 768),SXGA (1280 x 1024),SXGA+ (1400 x 1050),UXGA (1600 x 1200),Full HD (1920 x 1080),WUXGA (1920 x 1200),720/59.94p,1080/59.94i,1080/59.94p';
const pic=p=>`- Brightness|r:-64:0*:63:1:|Lighter or darker.|${p}
- Contrast|r:-64:0*:63:1:|More or less difference between light and dark.|${p}
- Saturation|r:-64:0*:63:1:|Stronger or paler colours.|${p}
- Red|r:-64:0*:63:1:|More or less red.|${p}
- Green|r:-64:0*:63:1:|More or less green.|${p}
- Blue|r:-64:0*:63:1:|More or less blue.|${p}`;
const pct=(n,a,s,b,w)=>`- ${n}|r:${a}:${s}*:${b}:0.1:%|${w}|63`;
const COL='White*,Yellow,Cyan,Green,Magenta,Red,Blue,Black',LAB='Off*,Red,Orange,Yellow,Lime,Green,Blue,Navy,Violet',SPD='x1,x2,x4,x8,x16,x32,x64,x128';
const title=(n,def,w)=>`- Import ${n} Title|EXEC|Takes a picture from a USB drive to show over the ${w} picture. BMP or PNG, 480 x 270 pixels. Anything larger is cut to that size.|60
- ${n} Title|Off,${n=='REPLAY'?'REPLAY*':'LIVE*'},Imported|What is shown over the ${w} picture: nothing, a ready-made text, or your own title.|60
- ${n} Title: Position|${d('Left Top,Right Top,Left Bottom,Right Bottom',def)}|Corner in which the title stands.|60
- ${n} Title: Offset H|r:0:0*:200:1:|Moves your own title sideways.|60|${n} Title:Imported
- ${n} Title: Offset V|r:0:0*:200:1:|Moves your own title up or down.|60|${n} Title:Imported`;
const vin=i=>`@ vin.${i}|LIVE IN ${i}|62|The picture on the INPUT ${i} socket.|LIVE IN 1 and 2
- Status|INFO:No Signal|Shows what comes in, such as the format and the size.|62
- Input Source|HDMI*,Black,White,Gray,Green,Blue|The HDMI socket, or a plain colour instead.|62
- Flicker Filter|${OF}|Reduces flicker in the picture.|62
- EDID|${EDID}|What the unit tells the connected device about the formats it accepts. Internal offers them all.|62
- Zoom|r:10:100*:1000:0.1:%|Size of the picture.|62
- Scaling Type|Full*,Letterbox,Crop,Dot by Dot|How the picture is made to fit. Full fills the screen and may change the shape. Letterbox shows everything in its own shape. Crop fills the screen in its own shape and cuts off the rest. Dot by Dot does not scale.|63
- Manual Size H|r:-2000:0*:2000:1:|Makes the picture wider or narrower.|63
- Manual Size V|r:-2000:0*:2000:1:|Makes the picture taller or lower.|63
- Position H|r:-1920:0*:1920:1:|Moves the picture sideways.|63
- Position V|r:-1200:0*:1200:1:|Moves the picture up or down.|63
${pic(63)}`;
const eq=p=>`- EQ|${OF}|Turns the equalizer on. It makes treble, middle and bass louder or softer.|${p}
- Hi Gain|r:-15:0*:15:0.1:dB|More or less treble.|${p}
- Hi Freq|f:1000:10000*:20000|Where the treble band lies.|${p}
- Mid Gain|r:-15:0*:15:0.1:dB|More or less of the middle tones.|${p}
- Mid Freq|f:20:500*:20000|Where the middle band lies.|${p}
- Mid Q|r:0.5:1*:16:0.1:|Width of the middle band.|${p}
- Lo Gain|r:-15:0*:15:0.1:dB|More or less bass.|${p}
- Lo Freq|f:20:100*:2000|Where the bass band lies.|${p}`;
const DL=p=>`- Delay|r:0:0*:95:0.1:ms|Makes the sound later, so that it matches the picture.|${p}`;
const ain=(i,n,w)=>`@ ain.${i}|${n}|65|The sound from ${w}.|LIVE IN 1, LIVE IN 2 and AUDIO IN
- Level|${LV}|Volume of this input.|65
- Mute|${OF}|On silences this input.|65
${DL(65)}
- HPF 75Hz|${OF}|Cuts very low sounds, below 75 Hz.|65
${i=='a'?'- Send To|LIVE IN Bus*,Input Bus|Where the sound goes. LIVE IN Bus: it is recorded together with the video, for example speech. Input Bus: it is mixed with the final output, for example commentary during a replay.|65\n':''}- Gate|${OF}|Cuts out soft background noise.|65
- Gate: Threshold|r:-80:-50*:0:1:dB|Sound softer than this is removed.|65
- Gate: Release|r:30:860*:5000:10:ms|Time until the sound is fully gone after it drops below the threshold.|65
- Compressor|${OF}|Makes loud sounds softer, so the level is more even.|65
- Compressor: Threshold|r:-50:-8*:0:1:dB|Sound louder than this is pressed down.|65
- Compressor: Ratio|${d('1.00:1,1.12:1,1.25:1,1.40:1,1.60:1,1.80:1,2.00:1,2.50:1,3.20:1,4.00:1,5.60:1,8.00:1,16.0:1,INF:1','2.50:1')}|How strongly it is pressed down.|65
- Compressor: Attack|r:0:3*:100:0.1:ms|Time until the compressor starts working.|65
- Compressor: Release|r:30:250*:5000:10:ms|Time until the compressor lets go.|65
- Compressor: Makeup Gain|r:-40:0*:40:1:dB|Final level after the compressor.|65
${eq(65)}`;
const bus=(i,n,s)=>`@ ain.${i}|${n}|66|Volume of the ${n=='REPLAY'?'played video':'live picture'} in the mixes.|LIVE IN Bus and REPLAY
- Level|${LV}|Volume.|66
- Mute|${OF}|On silences it.|66
- Preview Send|r:INF:${s}*:10:0.1:dB|How loud this goes to the preview mix.|66
- Preview Mute|${OF}|On silences it in the preview mix.|66`;
const out=(i,n,w,st)=>`@ aout.${i}|${n}|67|${w}
- Level|${LV}|Volume of this mix.${i=='m'?' Same setting as an expression pedal set to AUDIO OUTPUT LEVEL.':''}|67
- Mute|${OF}|On silences this mix.|67
${DL(67)}
- Limiter|${OF}|Stops the sound from going above a set level.|67
- Limiter: Threshold|r:-40:-6*:0:${st}:dB|The level that the limiter guards.|67
${i=='m'?eq(67):''}`;
const pal=(i,n)=>`@ pl.${i}|${n}|61|What happens between clips when ${i=='c'?'the clip list':'this palette'} plays as a playlist.|CLIP LIST and PALETTE 1 to 8
- Duration|INFO:|Total length of the clips in this list.|61
- Transition: Time|r:0:1*:5:0.1:sec|How long the change between two clips takes.|61
- Transition: Type|Black Fade*,White Fade|Fade through black or white between two clips.|61`;
const ASG='N/A*,INPUT SELECT,REC Start,REC Stop,Mark IN,Mark OUT,MAKE CLIP,Select Prev Clip,Select Next Clip,AUTO PLAY CLIP,AUTO PLAY PLAYLIST,Add BOOKMARK,Jump to Prev BOOKMARK,Jump to Next BOOKMARK,Jump to Top,Jump to End';
const ctl=i=>`@ ctl.${i}|Ctl/Exp ${i}|69|What a footswitch or pedal on the CTL/EXP ${i} socket does.|Ctl/Exp 1 and 2
- Ctl/Exp Type|Off*,Ctl A & Ctl B,Exp|Ctl A & Ctl B is for a footswitch, Exp for an expression pedal.|69
- Ctl A Assign|${ASG}|Job of footswitch A.|69|Ctl/Exp Type:Ctl A & Ctl B
- Ctl B Assign|${ASG}|Job of footswitch B. A single pedal on a mono cable works as B.|69|Ctl/Exp Type:Ctl A & Ctl B
- Exp Assign|N/A*,Speed Control,LIVE IN ▶ REPLAY,REPLAY ▶ LIVE IN,AUDIO OUTPUT LEVEL|Job of the pedal: playback speed, switching between live and replay, or volume.|69|Ctl/Exp Type:Exp
- Exp Calibration|INFO:[Enter]|Teaches the unit how far your pedal moves. Do this the first time you use it.|69`;
const RC=(p,tm,ch)=>`- Remote Control|Off*,PC,Switcher|PC: a computer controls the unit with commands. Switcher: playback works together with a Roland video switcher.|${p}
- Target Model|${tm}|The Roland switcher that it works with.|${p}|Remote Control:Switcher
${ch}
- Host/Remote|Host*,Remote|Host: a replay on this unit makes the switcher change picture. Remote: the switcher starts the clip.|${p}|Remote Control:Switcher
- Time Offset at Play Start|r:0:0*:200:1:ms|Waits this long before the switcher starts its change, after playback has started.|${p}|Host/Remote:Host
- Time Offset at Play End|r:-200:0*:${p==70?0:200}:1:ms|Shifts the change back, so that it ends together with the clip.|${p}|Host/Remote:Host`;
const clip=(i,n,pl)=>`@ ${i}|${n}|74|Settings of one clip ${pl?'in a palette':'in the clip list'}. Choose the clip and push VALUE.
- Name|INFO:|Name of the clip, at most 10 characters.|74
- In Position|INFO:|Start of the clip. To move it, play to the new point and press MARKER IN while this menu is open.|74
- Out Position|INFO:|End of the clip. To move it, play to the new point and press MARKER OUT while this menu is open.|74
- Duration|INFO:|Length of the clip.|74
- Update Thumbnail|EXEC|Makes the picture you are at now the small picture of the clip.|74
- Color|${LAB}|Colour label of the clip.|74
${pl?'':'- Add to PALETTE|EXEC|Puts the clip in a palette. Press the pad with the number of the palette.|74\n'}- Move to|EXEC|Moves the clip to another place in the list.|74
- Delete|EXEC|${pl?'Takes the clip out of the palette. It stays in the clip list.':'Deletes the clip.'}|74
- Export (mp4)|EXEC|Saves the clip as an MP4 file on the SD card or a USB drive, in the folder P-20HD_Export.|74
- Ref Info|INFO:[Enter]|Shows in which palettes this clip is used.|74`;
const LK=[['All','All controls in this list.'],['REC Button','The REC button.'],['AUDIO OUT Knob','The AUDIO OUT knob.'],['INPUT/OUTPUT Section','The two lines below.'],['INPUT SELECT Button','INPUT SELECT.'],['OUTPUT SELECT Buttons','OUTPUT LIVE IN and REPLAY.'],['SPEED Control Section','The two lines below.'],['SPEED Lever','The SPEED lever.'],['SPEED RANGE Button','SPEED RANGE.'],['AUTO PLAY Section','The two lines below.'],['CLIP Button','AUTO PLAY CLIP.'],['PLAYLIST Button','AUTO PLAY PLAYLIST.'],['Pad Section','The six lines below.'],['STILL Button','STILL.'],['AUDIO Button','AUDIO.'],['CLIP LIST Button','CLIP LIST.'],['PALETTE Button','PALETTE.'],['Pads','The pads 1 to 8.'],['Page Buttons','< and >.'],['MARKER Section','The six lines below.'],['LIVE IN Button','MARKER LIVE IN.'],['DELETE Button','MARKER DELETE.'],['Mark IN Button','MARKER IN.'],['Mark OUT Button','MARKER OUT.'],['BOOKMARK Button','BOOKMARK.'],['MAKE CLIP Button','MAKE CLIP.'],['Transport Control Section','The six lines below.'],['Marker Jump Buttons','The buttons to the previous and next bookmark.'],['Play/Pause Buttons','Play and pause.'],['JOG Button','JOG.'],['SHUTTLE Button','SHUTTLE.'],['JOG/SHUTTLE Wheel','Turning the dial.'],['JOG/SHUTTLE Push Button','Pressing the dial.']];
const src=`
@ prj|Project|59|Projects hold your recording, clips, palettes, stills and sounds.
- New|>prj.new|Makes a new project.|59
- Open|EXEC|Shows the list of projects to open one.|59
- Project Settings|>prj.set|Opens the settings of this project.|59
- Project Utility|EXEC|Shows the list of projects to open, delete or export one.|59
- Import Project|>prj.imp|Brings back a project that was saved as an archive.|59
@ prj.new|New Project|59|Makes a new project.
- Project Name|INFO:|Name of the project. It starts as the date and time.|59
- Priority|Resolution,Frame Rate*|Resolution keeps the picture sharp. Frame Rate keeps fast motion smooth, for example in sport.|59
- Cancel|EXEC|Goes back without making a project.|15
- Create|EXEC|Makes the project.|15
@ prj.set|Project Settings|59|Settings of the project that is open.
- Project Name|INFO:|Name of the project.|59
- Priority|INFO:|Shows whether this project puts resolution or frame rate first. You choose that when you make the project.|59
- Default Clip Length|r:1:7*:60:0.1:sec|Length of a clip that you make with MAKE CLIP.|59
- Auto Marker|Off*,${N(1,60,i=>i+'min').join(',')}|Sets a bookmark by itself, each time after this many minutes of recording.|59
- Playback Audio Source|REPLAY*,LIVE IN|Sound during a replay: that of the replay or that of the live picture.|59
- Time-Shift Delay Time|r:1:5*:60:1:sec|How far behind the live picture the time-shift playback runs.|59
- JOG Speed|Normal*,High|Step per notch in jog mode. Normal is 1 frame. High is 18 frames, or 9 when Priority is Resolution.|59
- [JOG] + Dial|Normal,High*|The same, when you turn the dial while holding JOG.|59
- SHUTTLE Speed|${d(SPD,'x64')}|Highest speed in shuttle mode.|60
- [SHUTTLE] + Dial|${d(SPD,'x128')}|Highest speed when you turn the dial while holding SHUTTLE.|60
- Speed Range Upper|r:50:100*:100:1:%|Playback speed with the SPEED lever at the top.|60
- Speed Range Lower|r:0:0*:50:1:%|Playback speed with the SPEED lever at the bottom.|60
${title('LIVE IN','Left Top','live')}
${title('REPLAY','Right Top','replay')}
@ prj.u|Project Utility|60|What you can do with the project that you chose.
- Open|EXEC|Opens the project.|60
- Delete|EXEC|Deletes the project.|60
- Export Rec Data (mp4)|>exp|Saves the whole recording as an MP4 file. The clip times go with it as EDL and FCPXML files, for editing software.|60
- Export Project|>exp|Saves the whole project as one archive file (.pav).|60
@ exp|Export|43|Where to save it. The files go to the folder P-20HD_Export.
- Export to SD Card|EXEC|Saves on the SD card.|43
- Export to USB Memory|EXEC|Saves on the USB drive.|43
@ prj.imp|Import Project|59|Brings an archived project (.pav) back into the unit.
- Import from SD Card|INFO:[Enter]|Shows the archives on the SD card.|44
- Import from USB Memory|INFO:[Enter]|Shows the archives on the USB drive.|44
@ tr|Transition|61|The change between the live picture and the replay. You set both directions apart.
${[['LIVE IN ▶ REPLAY','Normal'],['REPLAY ▶ LIVE IN','Reverse']].map(([n,v])=>`- ${n}: Time|r:0:1*:5:0.1:sec|How long the change takes.|61
- ${n}: Type|Mix*,Wipe|Mix blends the pictures. Wipe slides an edge across.|61
- ${n}: Wipe Pattern|Horizontal*,Vertical,Upper Left,Upper Right,Lower Left,Lower Right,H-Center,V-Center|Shape of the wipe.|61
- ${n}: Wipe Direction|${d('Normal,Reverse',v)}|Direction of the wipe.|61`).join('\n')}
@ pl|Playlist|61|Changes between clips when a list plays.
- CLIP LIST|>pl.c|Settings for the clip list.|61
${N(1,8,i=>`- PALETTE ${i}|>pl.${i}|Settings for palette ${i}.|61`).join('\n')}
${pal('c','CLIP LIST')}
${N(1,8,i=>pal(i,'PALETTE '+i)).join('\n')}
@ pad|Pad|61|Jobs for all clips at once, and the colour of the pads.
- STILL|>pad.s|All stills.|61
- AUDIO|>pad.a|All sounds.|61
- CLIP LIST|>pad.c|The whole clip list.|61
- PALETTE|>pad.p|The palette that is chosen now.|61
@ pad.s|STILL|61|All stills.
- Clear All|EXEC|Deletes all stills.|61
@ pad.a|AUDIO|62|All sounds.
- Clear All|EXEC|Deletes all sounds.|62
@ pad.c|CLIP LIST|62|The whole clip list.
- Create Thumbnails|EXEC|Makes small pictures for clips that have none.|62
- Clear All|EXEC|Deletes all clips in the clip list. They disappear from the palettes too.|62
@ pad.p|PALETTE|62|The palette that is chosen now.
- Create Thumbnails|EXEC|Makes small pictures for clips that have none.|62
- Clear All|EXEC|Empties this palette. The clips stay in the clip list.|62
- Pad Color|Yellow,Green,Magenta,Red,Blue,Orange|Colour of the lit pads. From the factory palettes 2, 4, 6 and 8 are magenta and 1, 3, 5 and 7 are blue.|62
@ mk|Marker|62|All bookmarks in the recording.
- 01 and on|EXEC|Shows the list. Choose a bookmark and push VALUE to jump to it.|62
@ vin|Video Input|62|Everything about the pictures that come in.
- LIVE IN 1|>vin.1|Settings of INPUT 1.|62
- LIVE IN 2|>vin.2|Settings of INPUT 2.|62
- PinP|>vin.p|Settings of the picture in picture.|62
- SPLIT|>vin.s|Settings of the split screen.|62
${vin(1)}
${vin(2)}
@ vin.p|PinP|63|A small picture inside a large one.
- Background Ch|${d(CH,'LIVE IN 1')}|The large picture.|63
- Window Ch|${d(CH,'LIVE IN 2')}|The small picture.|63
${[pct('Window Pos H',-100,-25,100,'Moves the small picture sideways.'),pct('Window Pos V',-100,-25,100,'Moves the small picture up or down.'),'- Window Aspect|1:1,3:2,4:3,16:9*|Shape of the small picture.|63',pct('Window Size',10,40,100,'Size of the small picture.'),pct('Window Crop H',0,0,100,'Cuts off the sides of the small picture.'),pct('Window Crop V',0,0,100,'Cuts off its top and bottom.'),pct('View Pos H',-100,0,100,'Moves what you see inside the small picture sideways.'),pct('View Pos V',-100,0,100,'Moves what you see inside it up or down.'),pct('View Zoom',100,100,1000,'Zooms in inside the small picture.')].join('\n')}
- Border Color|${COL}|Colour of the edge of the small picture.|63
- Border Width|Off,1*,2,3,4,5,6,7,8|Width of the edge.|63
@ vin.s|SPLIT|63|Two pictures side by side or one above the other.
- Pattern|V-Center*,H-Center,V-Stretch,H-Stretch|How the screen is split. Center cuts the middle out of each picture, Stretch squeezes the whole picture.|63
${pct('Center',0,50,100,'Place of the dividing line.')}
- A-Ch (Left/Upper)|${d(CH,'LIVE IN 1')}|Picture on the left or at the top.|63
- B-Ch (Right/Lower)|${d(CH,'LIVE IN 2')}|Picture on the right or at the bottom.|63
${pct('A-Center',-25,0,25,'Moves the left or upper picture.')}
${pct('B-Center',-25,0,25,'Moves the right or lower picture.')}
- Border Color|${COL}|Colour of the line between them.|63
- Border Width|Off,1*,2,3,4,5,6,7,8|Width of the line.|63
@ vout|Video Output|64|Everything about the pictures that go out.
- MAIN OUTPUT|>vout.m|Settings of OUTPUT MAIN.|64
- PREVIEW OUTPUT|>vout.p|Settings of OUTPUT PREVIEW.|64
@ vout.m|MAIN OUTPUT|64|The final picture.
- Status|INFO:Not Connected|Shows whether a screen is connected.|64
- Output Format|1080/59.94p*,1080/59.94i,720/59.94p|Size and rhythm of the picture. With Frame Rate on 50Hz these are 50p, 50i and 50p.|64
- Color Space|RGB(0-255),RGB(16-235),YPbPr*|How the colours are sent. Match it with your screen when the colours are wrong.|64
- DVI-D/HDMI|HDMI*,DVI-D|Kind of signal on this socket.|64
- Flip Horizontal|${OF}|Mirrors the picture.|64
${pic(64)}
@ vout.p|PREVIEW OUTPUT|64|The picture for the operator, with the menu.
- Status|INFO:Not Connected|Shows whether a screen is connected.|64
- Output Assign|Main,Preview*,Replay|What this socket shows: the final picture, the same view as the display on the unit, or the replay.|64
- Color Space|RGB(0-255),RGB(16-235),YPbPr*|How the colours are sent.|64
- DVI-D/HDMI|HDMI*,DVI-D|Kind of signal on this socket.|64
${pic(64)}
@ ain|Audio Input|65|Everything about the sound that comes in.
- LIVE IN 1|>ain.1|Sound of INPUT 1.|65
- LIVE IN 2|>ain.2|Sound of INPUT 2.|65
- AUDIO IN|>ain.a|Sound of the AUDIO IN sockets.|65
- LIVE IN Bus|>ain.b|Sound of the live picture.|65
- REPLAY|>ain.r|Sound of the played video.|65
- AUDIO PLAYER|>ain.p|Sound files on the pads.|65
${ain(1,'LIVE IN 1','the HDMI socket INPUT 1')}
${ain(2,'LIVE IN 2','the HDMI socket INPUT 2')}
${ain('a','AUDIO IN','the AUDIO IN sockets')}
${bus('b','LIVE IN Bus','INF')}
${bus('r','REPLAY','0')}
@ ain.p|AUDIO PLAYER|66|The sound files that you play with the pads.
- Level|${LV}|Volume.|66
- Mute|${OF}|On silences it.|66
@ aout|Audio Output|66|Everything about the sound that goes out.
- Output Assign|>aout.a|Which mix each socket carries.|66
- Main Bus|>aout.m|The main mix.|66
- Preview Bus|>aout.p|The preview mix, for the operator.|66
@ aout.a|Output Assign|66|Which mix each socket carries.
- PREVIEW OUT|Main,Preview*|Sound on the HDMI socket OUTPUT PREVIEW.|66
- AUDIO OUT|Main*,Preview|Sound on the AUDIO OUT sockets.|66
- PHONES OUT|Main,Preview*|Sound in the headphones.|66
${out('m','Main Bus','The main mix.',1)}
${out('p','Preview Bus','The preview mix.',.1)}
@ arec|Audio Rec Level|67|The sound that goes into the recording.
- Level|${LV}|Volume of the sound in the recording.|67
- Mute|${OF}|On records without sound.|67
@ sd|SD Card/USB Memory|68|The memory card, the USB drive and your settings files.
- SD Card: Eject|EXEC|Makes it safe to take the card out. Always do this first.|68
- SD Card: Format|EXEC|Prepares a new card. This erases everything on it.|68
- SD Card: Speed Test|INFO:[Exec]|Measures how fast the card writes. As a rule of thumb you need at least 20 MB per second.|68
- USB Memory: Eject|INFO:[Exec]|Makes it safe to pull out the USB drive.|68
- Load Settings|>sd.l|Brings back settings from a file.|68
- Save Settings|>sd.s|Saves the settings over an existing file.|68
- Save Settings As|>sd.a|Saves the settings in a new file.|68
@ sd.l|Load Settings|41|Brings back settings from a file.
- Load from SD Card|EXEC|Shows the files on the SD card.|41
- Load from USB Memory|INFO:[Enter]|Shows the files on the USB drive.|41
@ sd.s|Save Settings|40|Saves the settings over an existing file.
- Save to SD Card|EXEC|Shows the files on the SD card.|40
- Save to USB Memory|INFO:[Enter]|Shows the files on the USB drive.|40
@ sd.a|Save Settings as|40|Saves the settings in a new file (.p20).
- Save to SD Card|>sd.n|On the SD card.|40
- Save to USB Memory|INFO:[Enter]|On the USB drive.|40
@ sd.n|Save to SD Card|40|Name of the new file.
- File Name|INFO:|Name of the file, at most 20 characters.|40
- Cancel|EXEC|Goes back without saving.|40
- Save|EXEC|Saves the file.|40
@ ann|Annotation|68|Drawing on the picture with a pen tablet or pen display.
- Switch|${OF}|Turns drawing on. The drawing buttons appear on the screen at OUTPUT PREVIEW.|68
- Cursor Display|Off,On,Auto*|Shows the pen cursor. Auto hides it on a pen display and shows it with a pen tablet.|68
- Calibration|INFO:[Exec]|Corrects the place of the pen on a pen display. You click four crosses with the pen.|68|Switch:On
@ ctl|Ctl/Exp|69|Footswitches and expression pedals.
- Ctl/Exp 1|>ctl.1|The CTL/EXP 1 socket.|69
- Ctl/Exp 2|>ctl.2|The CTL/EXP 2 socket.|69
${ctl(1)}
${ctl(2)}
@ rs|RS-232|70|Control by a computer or a Roland switcher through the RS-232 socket.
- Baudrate|9600bps*,38400bps|Speed of the connection. Both devices must use the same.|70
${RC(70,'V-60HD*,V-80HD,V-160HD,VR-6HD,VR-120HD','- Input Channel|Ch5,Ch6*|Input of the V-60HD on which this unit is connected.|70|Target Model:V-60HD\n- Input Channel (other switchers)|Input1~,Input2,Input3,Input4,Input5,Input6,Input7,Input8|Input of the switcher on which this unit is connected. The choice changes with the model.|58|Target Model:V-80HD,V-160HD,VR-6HD,VR-120HD')}
@ lan|LAN|70|Network connection.
- IP Setting|Off*,Using DHCP,Manually|Using DHCP gets an address by itself. With Manually you fill it in.|70
- IP Address|INFO:---.---.---.---|Address of this unit in the network.|70
- Subnet Mask|INFO:---.---.---.---|Subnet mask of the network.|70
- Gateway|INFO:---.---.---.---|Default gateway of the network.|70
- MAC Address|INFO:|Fixed hardware address of the unit.|70
- User ID|INFO:|Name for signing in from a computer, 4 to 8 characters.|70
- Password|INFO:|Password for signing in from a computer, 8 to 12 characters.|70
- Reset|EXEC|Clears the user ID and password.|70
- FTP|${OF}|On lets a computer copy files from and to the folder P-20HD_Export.|70
- Directory|SD Card*,USB Memory|Which memory the computer sees.|70|FTP:Off
- Status|INFO:Offline|Shows whether a computer is connected through FTP.|70
${RC(71,'V-80HD*,V-160HD,VR-6HD,VR-120HD','- Input Channel|Input1*,Input2,Input3,Input4,Input5,Input6,Input7,Input8|Input of the switcher on which this unit is connected. The choice changes with the model.|71|Remote Control:Switcher')}
- Destination IP Address|INFO:---.---.---.---|Address of the switcher.|71|Remote Control:Switcher
- Destination Password|INFO:|Password of the switcher.|71|Remote Control:Switcher
- Start, Stop|INFO:[Exec]|Starts or stops the connection with the switcher.|71|Remote Control:Switcher
@ sys|System|72|Settings of the unit itself.
- Frame Rate|59.94Hz~,50Hz|Rhythm of all pictures. Match it with your cameras.|72
- Date & Time Settings|>sys.t|Sets the clock.|72
- Startup Project|Off,On*|On opens the last project by itself when the unit starts.|72
- Start Playing at SPEED Lever Speed|${OF}|Off: play always starts at normal speed. On: it starts at the speed of the SPEED lever.|72
- Input Select Customize|>sys.i|Which pictures INPUT SELECT can choose.|72
- Panel Lock|>sys.l|Which buttons and knobs the panel lock blocks.|72
- Recording Time Display|Elapsed Time*,Recording Date and Time|Shows time since the start of the recording, or the time of day at which it was recorded.|72
- OSD Remaining Time Display|Off,On*|Shows in the replay picture how much of the clip is left.|73
- LED Dimmer|1,2,3,4,5,6,7,8*|Brightness of the lights on the panel.|73
- LCD Dimmer|1,2,3,4,5,6,7,8*|Brightness of the display.|73
- Date Display|${OF}|Shows the date beside the clock.|73
- Time Display Format|Hour:Min*,Hour:Min:Sec,Hour:Min am/pm,Hour:Min:Sec am/pm|How the clock is shown.|73
- Test Pattern|Off*,75%ColorBar,100%ColorBar,Ramp,Step,Hatch|A test picture for setting up screens.|73
- Test Tone|Off*,-20dB@1kHz,-10dB@1kHz,0dB@1kHz|A test sound for setting up the volume.|73
- Auto Off (20min.)|${OF}|On switches the unit off after 20 minutes without use, without picture and sound coming in, without screens and without network.|73
- Shutdown|EXEC|Turns the unit off from the menu. Useful when you switch the power with a power strip.|73
- Factory Reset|EXEC|Puts all settings back to those of a new unit. Projects stay.|73
- Version|INFO:2.00.001|Version of the software in the unit.|73
- Licenses|INFO:[Enter]|Licences of the open-source software in the unit.|73
@ sys.t|Date & Time Settings|72|Sets the clock.
- Date|INFO:|Year, month and day.|72
- Time|INFO:|Hour, minute and second.|72
- Time Zone|INFO:Asia/Tokyo|City in your time zone. You choose it from a long list of cities (page 73).|72
- Date Format|Month / Day / Year,Day / Month / Year,Year / Month / Day*|Order in which the date is shown.|72
- Cancel|EXEC|Goes back and keeps the old values.|9
- Set|EXEC|Sets the clock.|9
@ sys.i|Input Select Customize|72|Which pictures INPUT SELECT can choose.
${['LIVE IN 1','LIVE IN 2','PinP','SPLIT'].map(n=>`- ${n}|Enable*,Disable|Disable skips ${n} when you press INPUT SELECT.|72`).join('\n')}
@ sys.l|Panel Lock|72|Which controls are blocked. Hold VALUE and MENU for three seconds to lock or unlock.
${LK.map(([n,w])=>`- ${n}|Off~,On|${w}|72`).join('\n')}
${clip('clip','CLIP LIST')}
${clip('clip.p','PALETTE',1)}
@ still|STILL|75|Settings of one still. Press STILL, choose the place and push VALUE.
- Import|EXEC|Takes a picture from a USB drive. BMP or PNG, 1920 x 1080 pixels.|75
- Name|INFO:|Name of the still.|75
- File|INFO:|Name of the file.|75
- Alpha Channel|INFO:|Shows whether the picture has see-through parts.|75
- On/Off|Latch*,Momentary|Latch: press once to show, again to hide. Momentary: it shows only while you hold the pad.|75
- In Transition|Off*,Wipe,Slide,Fade|How the still appears.|75
- In Transition: Time|r:0:0.5*:1:0.1:sec|How long that takes.|75
- In Transition: Direction|Left*,Right,Up,Down|Direction in which it appears. Has no effect with Fade.|75
- Out Transition|Off*,Wipe,Slide,Fade|How the still disappears.|75
- Out Transition: Time|r:0:0.5*:1:0.1:sec|How long that takes.|75
- Out Transition: Direction|Left,Right*,Up,Down|Direction in which it disappears. Has no effect with Fade.|75
- Swap with|EXEC|Changes places with another still.|75
- Delete|EXEC|Deletes the still.|75
- Color|${LAB}|Colour label of the still.|75
@ audio|AUDIO|75|Settings of one sound file. Press AUDIO, choose the place and push VALUE.
- Import|EXEC|Takes a sound file from a USB drive. WAV, stereo, 16 bit, 48 or 44.1 kHz.|75
- Name|INFO:|Name of the sound.|75
- File|INFO:|Name of the file.|75
- Duration|INFO:|Length of the sound.|75
- Level|${LV}|Volume of this sound.|75
- On/Off|Latch*,Momentary|Latch: press once to play, again to stop. Momentary: it plays only while you hold the pad.|75
- Offset|r:0:0*:10:0.1:sec|Skips the first part of the file.|75
- Fade In|r:0:0*:10:0.1:sec|Starts softly. 0 is Off.|75
- Fade Out|r:0:0*:10:0.1:sec|Ends softly. 0 is Off.|75
- Loop|${OF}|On repeats the sound.|75
- Swap with|EXEC|Changes places with another sound.|75
- Delete|EXEC|Deletes the sound.|75
- Color|${LAB}|Colour label of the sound.|75`;
const pages={};let c;const mk=x=>x.replace(/[*~]$/,'');
for(const l of src.split('\n')){if(!l.trim())continue;const f=l.slice(2).split('|');
 if(l[0]=='@'){if(pages[f[0]])throw Error('twice '+f[0]);c=pages[f[0]]={id:f[0],n:f[1],p:+f[2],what:f[3],at:f[4]||'',items:[]};continue}
 const o={n:f[0],what:f[2],p:+f[3]};let r=f[1];if(r==null||!(o.p>8&&o.p<76)||!o.what||f.length>5)throw Error('menu line '+l);
 if(f[4]){const i=f[4].lastIndexOf(':');o.when=[f[4].slice(0,i),f[4].slice(i+1).split(',')]}
 const st=x=>{if(x=='')return;const v=/^INF/.test(x)?-80.1:parseFloat(x);if(x.endsWith('*'))o.def=v;else o.pic=v};
 if(r[0]=='>'){o.t='enter';o.to=r.slice(1)}else if(r=='EXEC')o.t='exec';else if(r.startsWith('INFO:')){o.t='info';o.v=r.slice(5)}
 else if(r.startsWith('r:')){const q=r.split(':');Object.assign(o,{t:'range',inf:q[1]=='INF',min:q[1]=='INF'?-80.1:+q[1],max:+q[3],step:+q[4],u:q.slice(5).join(':')});st(q[2])}
 else if(r.startsWith('f:')){const q=r.split(':');Object.assign(o,{t:'range',hz:1,min:+q[1],max:+q[3],u:'Hz'});st(q[2])}
 else{const a=r.split(','),i=a.findIndex(x=>/[*~]$/.test(x));o.t='opt';o.o=a.map(mk);if(i>=0)o[a[i].endsWith('*')?'def':'pic']=o.o[i];if(i<0){o.pic=o.o[0];o.no=1}}
 if(c.items.some(x=>x.n==o.n))throw Error('twice: '+c.id+' '+l);c.items.push(o)}
for(const q of Object.values(pages))for(const o of q.items){if(o.t=='enter'&&!pages[o.to])throw Error('no page '+o.to);if(o.when&&!q.items.some(x=>x.n==o.when[0]&&o.when[1].every(v=>x.o.includes(v))))throw Error('when '+q.id+' '+o.n)}
const cats=['prj','tr','pl','pad','mk','vin','vout','ain','aout','arec','sd','ann','ctl','rs','lan','sys'];
/* values as the pictures write them: 100.0%, 1.0sec, 0.0dB, -6dB, 0ms */
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return v;if(o.inf&&v<=-80.05)return '-INFdB';if(/^Fade/.test(o.n)&&v==0)return 'Off';if(o.hz)return v>=1000?(v/1000).toPrecision(3)+'kHz':v>=100?v.toFixed(0)+'Hz':v.toPrecision(3)+'Hz';return (o.step<1?v.toFixed(1):String(v))+o.u};
const start=o=>o.def!=null?` Default: ${fmt(o,o.def)}.`:!o.no&&o.pic!=null?` The manual prints no default; its picture shows ${fmt(o,o.pic)}.`:o.n=='Pad Color'?'':' The manual prints no default.';
window.P20MENU={pages,cats,fmt,LK:LK.map(x=>x[0]),opts:o=>o.t=='opt'?(o.o.length>16?o.o.slice(0,3).join(', ')+' … '+o.o.at(-1):o.o.join(', '))+'.'+start(o):o.t=='range'?`${fmt(o,o.min)} to ${fmt(o,o.max)}.`+start(o):o.t=='exec'?'Push VALUE to run it':''};
}
