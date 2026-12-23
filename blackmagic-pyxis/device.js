/* Blackmagic PYXIS 6K and 12K, with L, EF or PL mount.
   Source: Blackmagic PYXIS manual, August 2026. Printed page numbers equal PDF page numbers. */
{
const AF=['6k','6kef'],K6=['6k','6kef','6kpl'],K12=['12k','12kef','12kpl'],L=['6k','12k'],EF=['6kef','12kef'],PL=['6kpl','12kpl'];
const C=(id,n,g,p,what,o={})=>({id,n,g,p:[p].flat(),what,...o});
const controls=[
 C('screen','Touchscreen','side',[45,51,77],'Shows the picture and is the main way to change settings. Tap a value at the top to change it.',{pos:[['Tap','Chooses where to focus'],['Double tap','Zooms in and out'],['Swipe up or down','Hides or shows all text and meters'],['Swipe right','Opens the slate for clip notes']]}),
 C('iris','Iris button','side',44,'Sets the lens opening automatically to an average exposure for the shot.',{use:'To set it by hand, turn the settings wheel or tap iris on the screen.'}),
 C('focus','Focus button','side',44,'Focuses automatically. By default it uses the centre of the picture, or the spot you tapped.',{m:['6kpl','12k','12kef','12kpl'],pos:[['Press once','Auto focus'],['Press twice','Moves the focus spot back to the centre']],warn:'Needs a compatible lens, and the lens itself must be set to auto focus.'}),
 C('focus','Focus button','side',[44,54],'Focuses automatically. By default it uses the centre of the picture, or the spot you tapped.',{m:AF,pos:[['Press once','Auto focus'],['Press twice','Moves the focus spot back to the centre'],['Press and hold','Pauses continuous autofocus until you let go']],warn:'Needs a compatible lens, and the lens itself must be set to auto focus.'}),
 C('wheel','Settings wheel','side',44,'Changes the lens iris, or whatever you picked with the ISO, white balance or shutter button.',{pos:[['Turn up','Closes the iris'],['Turn down','Opens the iris'],['Press','Closes the selection menu']],use:'Together with the focus zoom button it sets how far the picture is enlarged.'}),
 C('still','Still button','side',45,'Saves one Blackmagic RAW frame to the stills folder, also while recording or playing. A camera icon confirms it.'),
 C('rec','Record button','side',[45,88],'Starts and stops recording.',{label:'REC',pos:[['Press','Start or stop'],['Hold for 2 seconds','Turns pre-record on or off for the next clip']]}),
 C('iso','ISO button','side',[45,70],'Press, then turn the settings wheel to set how sensitive the camera is to light.',{m:K6,label:'ISO',spec:[['Range','100 to 25,600 in 1/3 stop steps'],['Native ISO','400 and 3,200']],use:'If you can choose between ISO 1,000 and 1,250, close the iris one stop and take 1,250. It uses the higher native ISO and gives a cleaner picture.'}),
 C('iso','ISO button','side',[45,70],'Press, then turn the settings wheel to set how sensitive the camera is to light.',{m:K12,label:'ISO',spec:[['Range','100 to 25,600 in 1/3 stop steps']]}),
 C('wb','White balance button','side',[45,71],'Press, then turn the settings wheel to match the colour of the light.',{label:'WB',pos:[['Press','Then choose with the settings wheel'],['Hold for 3 seconds','Auto white balance, measured in the white square in the picture']],use:'Fill the square with a white or grey card.'}),
 C('shutter','Shutter button','side',[45,67],'Press, then turn the settings wheel to change the shutter angle or speed. The screen also suggests up to three flicker free values.',{label:'S'}),
 C('f1','Function button 1','side',[45,108],'Shortcut you can set yourself. As delivered it switches false color.',{label:'F1',use:'Change it on page 4 of the Setup menu. A button can recall a value or switch something on and off.'}),
 C('f2','Function button 2','side',[45,108],'Shortcut you can set yourself. As delivered it switches the display LUT.',{label:'F2',use:'Change it on page 4 of the Setup menu.'}),
 C('f3','Function button 3','side',[45,108],'Shortcut you can set yourself. As delivered it switches the frame guides.',{label:'F3',use:'Change it on page 4 of the Setup menu.'}),
 C('fzoom','Focus zoom button','side',[45,77],'Enlarges the picture to 1:1 pixels so you can check focus. Press again to go back.',{use:'Pinch or turn the settings wheel to change the zoom, and drag to look around.'}),
 C('hfr','HFR button','side',45,'Switches between the project frame rate and your chosen off speed rate, for slow or fast motion.',{label:'HFR',use:'Set the off speed rate first in the frame rate menu.',warn:'Works only while recording is stopped.'}),
 C('prev','Skip back button','side',[46,79],'Jumps to the start of the clip, or to the clip before it.',{use:'With an EF lens the two skip buttons can also open and close the iris.'}),
 C('play','Play button','side',[46,78],'Starts and stops playback of recorded clips.'),
 C('next','Skip forward button','side',[46,79],'Jumps to the end of the clip, or to the next clip.',{use:'With an EF lens the two skip buttons can also open and close the iris.'}),
 C('menu','Menu button','side',[46,81],'Opens the dashboard with the Record, Monitor, Audio, Setup, Presets and LUTs tabs.',{label:'MENU'}),
 C('lock','Lock switch','side',46,'Locks the touchscreen so nothing changes by accident.',{label:'LOCK',pos:[['Right','Touchscreen locked'],['Left','Touchscreen unlocked']],use:'The real buttons keep working while the screen is locked.'}),

 C('mic','3.5 mm microphone jack','rear',47,'Stereo microphone or line input. It also accepts LTC timecode on its left channel.',{use:'Feed timecode from a line level output.',warn:'A microphone will sound too quiet if the input is set to line level.'}),
 C('phones','Headphone jack','rear',47,'Listen while you record or play back. Plugging in headphones mutes the speaker.',{spec:[['Connector','3.5 mm stereo']]}),
 C('power','Power switch','rear',[9,47],'Turns the camera on and off.',{label:'OFF ON',pos:[['Right','On'],['Left','Off']]}),
 C('battery','Battery slot','rear',[9,47],'Holds one optional BP-U battery. When a power adapter is also connected, the camera uses the adapter.',{use:'Contacts towards the bottom, press against the top of the slot, then slide down until it clicks.'}),
 C('release','Battery release button','rear',[9,48],'Hold it down and slide the battery up to take it out.'),
 C('usb','Rear USB-C port','rear',[12,48],'Records straight to a USB-C flash disk or connects a phone for mobile internet. Also used for software updates and as a webcam connection.',{m:K6,label:'USB'}),
 C('usb','Rear USB-C port','rear',[12,48],'Records straight to a USB-C flash disk or connects a phone for mobile internet. Also used for software updates and as a webcam connection.',{m:K12,label:'USB',use:'On the PYXIS 12K a PYXIS Monitor or URSA Cine EVF also works on this port.'}),
 C('sdi','12G-SDI output','rear',[48,141],'Sends the picture to an SDI monitor or recorder.',{label:'SDI OUT',spec:[['Connector','BNC'],['Picture','HD and Ultra HD up to 60 frames per second']],use:'Choose 1080p or 2160p on page 5 of the SDI tab in the Monitor menu.'}),
 C('ref','Reference and timecode input','rear',[48,107],'Locks the camera to a studio reference signal, or takes in timecode. It detects by itself which of the two is connected.',{label:'REF IN / TC IN',spec:[['Connector','BNC'],['Reference','For example tri-level sync']],use:'For a reference signal, first set Reference Source to External on page 3 of the Setup menu. EXT on screen means timecode is locked, INT means the camera keeps counting by itself.'}),
 C('eth','Ethernet port','rear',48,'Network connection for file transfer, streaming and remote control.',{m:K6,label:'ETHERNET',spec:[['Speed','1G Ethernet'],['Address','DHCP as delivered'],['File access','SMB, FTP or web browser']]}),
 C('eth','Ethernet port','rear',48,'Network connection for file transfer, streaming and remote control.',{m:K12,label:'ETHERNET',spec:[['Speed','10G Ethernet'],['Address','DHCP as delivered'],['File access','SMB, FTP or web browser']]}),
 C('dc','12V DC power input','rear',[8,48,49],'Input for the supplied power adapter. The plug locks, so it can’t be pulled out by accident.',{m:K6,label:'+12V',spec:[['Voltage','11 to 19.5 V'],['Current','5.5 A']],use:'Line up the red dots and push until it clicks. Pull back the sleeve to take it out.',warn:'Too much voltage from a home-made supply can damage the camera for good. Take the battery out when you use one.'}),
 C('dc','12V DC power input','rear',[8,48,49],'Input for the supplied power adapter. The plug locks, so it can’t be pulled out by accident.',{m:K12,label:'+12V',spec:[['Voltage','12 to 18 V'],['Current','7.9 A']],use:'Line up the red dots and push until it clicks. Pull back the sleeve to take it out.',warn:'Too much voltage from a home-made supply can damage the camera for good. Take the battery out when you use one.'}),

 C('cards','CFexpress card slots 1 and 2','cards',[10,47],'Two slots for CFexpress Type B cards, behind a rubber cover.',{use:'Lift the tabs at the top and bottom of the cover, pull it back and move it to the right. Push a card in until it locks. Push again to eject it.',warn:'Use only cards Blackmagic recommends. Some are slower at writing than at reading.'}),

 C('vf','Viewfinder USB-C port','front',43,'Gives power and HD video to a PYXIS Monitor, URSA Cine EVF, PYXIS Pro Handle or PYXIS Pro Grip.',{label:'VIEWFINDER'}),
 C('xlr','Mini XLR audio input','front',[43,101],'Balanced input for a professional microphone, line audio or timecode.',{label:'CH.1',spec:[['Phantom power','48 V, switched in the Audio menu'],['Normal XLR','With an XLR to mini XLR adapter cable']],warn:'Plug the cable in before you turn phantom power on, and turn it off when you no longer need it.'}),
 C('lens','L-mount','front',[6,43],'Takes L-mount lenses and lets the camera control compatible ones.',{m:L,use:'Line up the dots, press the lens flat and turn it clockwise until it clicks. Hold the locking button and turn until the dot is at 7 o’clock to take it off.',warn:'Keep the dust cap on when no lens is attached.'}),
 C('lens','Locking EF mount','front',[6,43],'Takes EF lenses and lets the camera control compatible ones. A ring locks the lens tightly in place.',{m:EF,use:'Line up the dots, turn the lens clockwise until it clicks, then turn the lock ring clockwise.',warn:'Keep the dust cap on when no lens is attached.'}),
 C('lens','PL mount','front',[7,43],'Takes PL cinema lenses. Four pins at 12 o’clock read lens data from lenses with Cooke /i Technology.',{m:PL,use:'Turn the locking ring counterclockwise to open it, line up a notch of the lens with the pin, and turn the ring clockwise.',warn:'Hold the lens when you open the ring. It comes straight out without turning.'}),

 C('plate','Side plate','body',46,'Replaceable plate for accessories. The standard plate is fitted here. An SSD plate for a USB-C disk is supplied.',{spec:[['Threads','One 3/8 inch, two 1/4 inch']]}),
 C('top','Top mounting points','body',49,'Screw threads for a handle and other accessories.',{spec:[['3/8 inch','3'],['1/4 inch','6']]}),
 C('under','Bottom mounting points','body',50,'Screw threads for a tripod head and other accessories.',{spec:[['3/8 inch','2'],['1/4 inch','7']]})
];

const S=(n,at,p,what,opts,m)=>({n,at,what,opts,p:[p].flat(),m});
const menus={title:'Menus',intro:'Tap a value on the screen to change it, or press MENU for the dashboard. In the dashboard, swipe left or right for more pages.',tabs:[
 {n:'On screen',p:51,items:[
  S('Monitor icon','top left',51,'Opens quick switches for zebra, focus assist, frame guides, grids, safe area, false color and screen brightness.'),
  S('Autofocus mode','monitor icon, or swipe left from the right edge',[52,53],'How the camera focuses. Single focuses once where you tap, Continuous keeps a spot sharp, Object follows a subject you tap, and Face finds up to three faces.','AF-S (default), AF-C, Object detect, Face detect',AF),
  S('Focus box colour','on the picture',[56,57],'Tells you how the focus is doing.','Blue: in focus. Yellow: adjusting. White: idle or paused. Red: focus lost',AF),
  S('Focus assist','monitor icon',57,'Highlights what is in focus. High levels help with faces but can distract on foliage or brick.'),
  S('Zebra','monitor icon',58,'Draws stripes over areas brighter than the level you choose. A second setting marks middle gray.','Up to 100%. Middle gray, or one stop over it'),
  S('Frame guides','monitor icon',[58,59],'Shows the edges of another picture shape. Tap the ratio to type your own.','2.35:1, 2.39:1, 2.4:1, 2:1, 1.85:1, 16:9, 14:9, 4:3, 1:1, 4:5, 9:16, custom'),
  S('Grids','monitor icon',[61,62],'Framing aids. Thirds can be combined with one of the others. The horizon lines turn blue when the camera is level.','Thirds, Horizon, Crosshair, Dot'),
  S('Safe area guides','monitor icon',63,'Marks the part of the picture that viewers will always see.'),
  S('False color','monitor icon',[63,64],'Colours the picture by brightness. Pink suits lighter skin, green suits darker skin, and red means overexposed.'),
  S('Screen brightness','monitor icon',65,'Brightness of the touchscreen.'),
  S('FPS','top bar',[65,66],'Project frame rate, which the SDI output follows, plus a separate off speed rate. With off speed on, sound is no longer in sync.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Shutter','top bar',[67,68],'Shutter angle or speed. Tap a suggested flicker free value, or double tap the current value to type one. Auto exposure can set it for you.','5 to 360 degrees. Auto: Shutter, Shutter + Iris, Iris + Shutter'),
  S('Iris','top bar',69,'Lens opening on lenses the camera can control.','Manual. Auto: Iris, Iris + Shutter, Shutter + Iris'),
  S('Duration display','top centre',70,'Clip length, red while recording. Tap it to see timecode.'),
  S('ISO','top bar',[70,71],'Sensitivity to light, with presets and a slider.','100 to 25,600'),
  S('White balance and tint','top bar',[71,72],'Matches the colour of the light. AWB measures a white or grey card.','5600K, 3200K, 4000K, 4500K, 6500K, custom. Tint -50 to +50'),
  S('Power','top right',73,'Shows adapter or battery charge. Tap it to switch between percentage and volts. The bar turns red at 20%.'),
  S('LUT icon','top left',74,'White when a display LUT is active, blue when it is also stored in the file.'),
  S('Histogram','bottom left',74,'Spread from shadows (left) to highlights (right). Lights beside it show clipping per colour.'),
  S('Record button','bottom',[74,75],'Tap to start and stop. A flashing ! means frames were dropped because the card is too slow.'),
  S('Storage indicator','bottom',[75,76],'Recording time left. It turns red at about 5 minutes and blinks at 2. Hold a card name to record there, or tap to open the media pool, where the storage icon leads to formatting.'),
  S('Audio meters','bottom right',[76,77],'Levels for channels 1 to 4. Tap to change input, headphone and speaker volume. Keep peaks in the upper green part.'),
  S('Playback controls','after pressing play',[78,80],'Play, skip and loop. Hold a skip button to wind at 2x, then tap for up to 16x.')]},
 {n:'Record',p:81,items:[
  S('Codec and quality','page 1',82,'How strongly Blackmagic RAW is compressed. Ratios keep the data rate steady, Q settings keep quality steady.','For example 3:1, 5:1, 8:1, 12:1, Q0, Q1, Q3, Q5'),
  S('Resolution','page 1',83,'Picture size of the recording.','',K6),
  S('Resolution and sensor area','page 1',83,'The top row picks the resolution, the row below picks how much of the sensor is used. A smaller area allows faster frame rates.','12K, 9K, 8K, 4K. Area: 3:2, 16:9, 17:9, 2.4:1, 6:5',K12),
  S('Project frame rate','page 2',84,'Frame rate of the finished clip.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Off speed recording and frame rate','page 2',84,'Lets the sensor run at a different rate, for slow or fast motion.','On, Off, sensor frame rate'),
  S('Dynamic range','page 2',85,'Look of the picture. Film keeps the most detail for grading, Video is ready to use.','Film, Extended Video, Video'),
  S('Gamut compression','page 2',85,'Softens very strong colours near clipping. Turned off, colours stay more saturated but LED light can cause coloured edges.','On (default), Off'),
  S('Apply LUT in file','page 2',85,'Opens the Blackmagic RAW clip with your LUT already on. It can still be switched off in editing.','On, Off'),
  S('Timelapse','page 3',86,'Records one frame at a set interval and saves the result as a single clip.','2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes'),
  S('Proxy recording','page 3',87,'Also records a small copy of each clip, for example for Blackmagic Cloud.','On (default), Off'),
  S('Preferred media for recording','page 3',87,'Which card or disk is filled first.','CFexpress 1, CFexpress 2, USB-C, Fullest'),
  S('If card drops frame','page 3',87,'What happens when the card is too slow.','Alert, Stop recording'),
  S('Vertical recording','after page 3',88,'Marks clips as upright or sideways for playback. Auto follows how you hold the camera when recording starts.','Auto, Lock Horizontal, Lock Vertical'),
  S('Pre-record','after page 3',[88,89],'Adds the seconds before you pressed record to the clip. Auto keeps it always on.','Clip by clip (hold REC for 2 seconds), Auto')]},
 {n:'Monitor',p:90,what:'Separate tabs for the LCD, the SDI output and the USB-C output.',items:[
  S('Clean feed','page 1, per output',90,'Removes text and overlays from that output, except the recording light.','On, Off'),
  S('Display 3D LUT','page 1, per output',91,'Shows the active LUT on that output.','On, Off'),
  S('Zebra, focus assist, frame guide, grid, safe area guide, false color','page 1, per output',91,'Switches each overlay on or off for that output.','On, Off'),
  S('Status text','page 2, per output',92,'Hides or shows text and meters. Guides and zebra stay visible.','On, Off'),
  S('Anamorphic desqueeze','page 2',92,'Corrects the picture from anamorphic lenses on the outputs and notes the amount in the clip. If a normal lens looks stretched, turn it off.'),
  S('Display','page 2, LCD and USB-C',93,'Shows either the histogram and audio meters, or the codec and resolution.','Meters, Codec and resolution'),
  S('Display status text for','page 2, SDI',93,'Chooses camera values, or reel, scene, take and timecode for a director.','Cinematographer, Director'),
  S('Display upload status','page 2',94,'Shows how uploads to Blackmagic Cloud are going.','On, Off'),
  S('Highlight zebra','page 3, all outputs',95,'Brightness where the stripes for highlights appear.','75% to 100% in 5% steps'),
  S('Skin tone zebra','page 3, all outputs',95,'A second set of stripes to help expose faces.','None, mid gray, mid gray plus one stop'),
  S('Focus assist type, color and level','page 3, all outputs',95,'Marks sharp areas with stronger edges or coloured lines.','Peaking, Colored lines. White, black, red, green, blue'),
  S('Frame guides and safe area guide','page 4, all outputs',96,'Shape of the guides and size of the safe area. Most broadcasters ask for 90%.'),
  S('Guide opacity and color','page 4, all outputs',96,'How dark the area outside the guides is, and the guide colour.','25%, 50%, 75%, 100%'),
  S('Grids','page 4, all outputs',96,'Which framing aids are shown.','Thirds, Horizon, Crosshair, Dot'),
  S('Screen brightness','page 5, LCD',97,'Brightness of the touchscreen.'),
  S('SDI output','page 5, SDI',97,'Picture size on the SDI output. Ultra HD is offered only when you record at such a size.','1080p, 2160p'),
  S('3G-SDI output','page 5, SDI',97,'Signal type for older SDI equipment, at 50 frames per second and up in 1080p.','Level A, Level B'),
  S('Brightness, focus chart, smooth motion','page 5, USB-C',98,'Settings for a connected monitor or viewfinder: brightness, a test picture for adjusting the eyepiece, and less judder up to 30 frames per second.')]},
 {n:'Audio',p:98,items:[
  S('Channel source','page 1, channels 1 to 4',[99,100],'What each channel records. If channels 1 and 2 both use the 3.5 mm jack, both must be line or both mic.','Camera left, right or mono. XLR line or mic. 3.5 mm left, right or mono, line or mic. USB left or right. None'),
  S('Channel level','page 1',100,'Recording level. Keep peaks below 0 dBFS.'),
  S('Pad XLR -20dB','page 1',101,'Lowers the XLR input further, for loud places.','On, Off'),
  S('+48 volt phantom power','page 1',101,'Sends 48 V to microphones that need it. After turning it off, wait a few minutes before plugging in anything else.','On, Off'),
  S('Solo and mute','page 1',101,'Changes only what you hear in the headphones, not the recording.'),
  S('Mono monitoring','page 2',102,'Mixes all channels to both ears, handy with a one-ear headset.','On, Off'),
  S('Audio meters','page 2',102,'VU shows average loudness, PPM holds the peaks.','VU or PPM, at -18 or -20 dBFS'),
  S('Headphones and speaker volume','page 2',103,'Volume of the headphone jack and the built-in speaker.')]},
 {n:'Setup',p:103,items:[
  S('Name, camera letter, hardware ID','page 1',[103,105],'The camera’s own name, the start of each file name, and its unique number.'),
  S('Language, date and time','page 1',[103,104],'Menu language, and the clock by hand or automatic over a network.','13 languages'),
  S('Shutter measurement','page 2',105,'Shows shutter as an angle or a speed.','Shutter angle, Shutter speed'),
  S('Flicker free shutter based on','page 2',105,'Mains frequency where you film.','50Hz, 60Hz'),
  S('Blackmagic Cloud clip uploads','page 2',106,'Which files go to Blackmagic Cloud when you are signed in.','Proxies only, Originals and proxies'),
  S('Drop frame timecode','page 2',106,'Keeps timecode in step with the clock at 29.97 and 59.94.','On, Off'),
  S('Use as webcam','page 2',106,'Lets a computer use the camera over USB-C in Teams or Zoom.','On, Off'),
  S('Lens stabilization','page 2',106,'For stabilized lenses without their own switch. Turn it off if you plan to use gyro stabilization in DaVinci Resolve.','On, Off'),
  S('ATEM camera ID','page 3',107,'Number of this camera on an ATEM switcher, so tally goes to the right camera.','1 to 99'),
  S('Color bars','page 3',107,'Sends test bars to every output, to check a connection.','On, Off'),
  S('Reference source','page 3',107,'Locks the picture to the camera’s own clock or to the reference input. Do not change it during a show, because the outputs can drop out briefly.','Internal, External'),
  S('Reference timing','page 3',107,'Fine adjustment of the timing.','Lines, Pixels'),
  S('Set function button','page 4',[108,109],'Gives F1, F2 and F3 a job. Preset recalls a value, Toggle switches something on and off for the outputs you choose.','Preset, Toggle, then the setting'),
  S('PYXIS Monitor buttons','page 5',[110,111],'The same for the three buttons on a connected PYXIS Monitor.'),
  S('URSA Cine EVF','page 6',111,'Button jobs, and on which screens the focus zoom appears.'),
  S('PYXIS Pro Handle','page 7',112,'Jobs for the zoom rocker and two function buttons on the handle.'),
  S('PYXIS Pro Grip','page 8',113,'What the rocker on the grip controls.','Zoom, iris, focus'),
  S('Zoom demand','page 9',[114,115],'Rocker direction, four buttons and speed dial of the optional zoom handle.','Normal, Reverse'),
  S('Focus demand direction','page 10',115,'Wheel direction of the optional focus handle.','Normal, Reverse'),
  S('AF transition speed','page 11',116,'How fast focus moves from one point to the next.','1 (slowest) to max',AF),
  S('Linear focus and angle','page 11',116,'Makes the focus ring respond the same whether you turn it fast or slow. The angle sets how far you turn from near to far.','On, Off, angle'),
  S('Auto dim display','page 11',116,'Dims the touchscreen when you don’t use it, to save the battery.'),
  S('EVF LED, brightness and tally color range','page 11',[116,117],'Tally lights on a connected monitor, handle or viewfinder.','On, Off. Low, Medium, High. Red, green and yellow, or red and green'),
  S('Playback','page 11',117,'Plays one clip or all matching clips. Looping follows this too.','Single clip, All clips'),
  S('Stream, platform, server, key, quality','page 12',[117,118],'Streams straight from the camera to the internet.','YouTube RTMP, YouTube SRT (beta), X, Twitch',K12),
  S('Stream, platform, server, key, quality','page 12',[117,118],'Streams straight from the camera to the internet.','YouTube RTMP, YouTube SRT (beta), X, Twitch, Blackmagic Cloud Stream Router',K6),
  S('Stream information, LUT, low latency','page 13',118,'Shows stream details on the outputs, adds a LUT to the stream, or shortens the delay. Low latency off is more stable on a weak connection.','On, Off'),
  S('Import and delete stream settings','page 13',119,'Loads or removes a settings file for a Blackmagic Streaming Decoder.'),
  S('Network connection, priority and settings','page 14',119,'Network through the Ethernet port, a USB adapter or a phone, and which one is used first.','DHCP, Static IP'),
  S('Remote control','page 15',120,'Lets the Blackmagic Camera app control or only watch the camera. Needs a password, and a certificate when used over a network.','On, Off. Control and monitor, Monitor'),
  S('Bluetooth','page 16',[121,123],'Wireless control from an iPad, up to 30 feet. Turn it off when you don’t use it, for security.','On, Off, disconnect, clear paired devices'),
  S('Factory reset','page 17',125,'Erases all settings, LUTs and presets. Export presets first and recalibrate the motion sensor afterwards.'),
  S('Motion sensor calibration','page 17',126,'Resets the horizon meter. Keep the camera still for about five seconds.'),
  S('Pixel recalibration','page 17',126,'Repairs bright dots in the picture. Put the lens cap on first. Takes about a minute.'),
  S('LCD white balance calibration','page 17',126,'Adjusts the touchscreen until two grey patches look neutral.')]},
 {n:'Presets',p:127,items:[
  S('Add, load, update and edit','bottom buttons',[127,129],'Saves all current settings under a name, brings them back, overwrites or renames them. There is room for 12.'),
  S('Manage','bottom buttons',129,'Copies presets to and from a card or USB-C disk, for example to set up several cameras the same way.','Import, Export'),
  S('Delete','bottom buttons',130,'Removes the selected preset.')]},
 {n:'LUTs',p:130,items:[
  S('Load','bottom buttons',[131,132],'Makes a look active. Turn on Display 3D LUT in the Monitor menu to see it.','Film Look, Film to Extended Video, Rec 2020 Hybrid Log Gamma, Rec 2020 PQ Gamma, Film to Video, or your own'),
  S('Manage','bottom buttons',[130,131],'Copies LUTs to and from a card or USB-C disk. Up to 10 files in .cube format with 17 or 33 points.','Import, Export'),
  S('Delete','bottom buttons',132,'Removes the selected LUT.')]},
 {n:'Slate',p:133,what:'Swipe right on the main picture to open the slate. In standby the notes go with the next clip, in playback with the clip you are watching.',items:[
  S('Reel, scene and shot type','Clip',134,'Reel numbers count up by themselves. A letter after the scene number marks the shot.','Scene 1 to 9999. WS, MS, MCU, CU, BCU, ECU'),
  S('Take','Clip',[135,136],'Take number, by hand or automatic with A. It returns to 1 when the scene or shot changes.','P/U, VFX, SER'),
  S('Good take, interior or exterior, day or night','Clip',136,'Tags that make clips easy to find later.'),
  S('Project name, camera, director, operator','Project',137,'Details that stay the same for the whole project. Reset data clears them.'),
  S('Lens data','Lens data',[137,139],'Lens model, iris, focal length, distance and filter. Many lenses fill this in themselves. Type the focal length for manual lenses if you want gyro stabilization.')]}
]};
const gaps=[
 'It says the Setup menu has fifteen pages (page 103) but describes seventeen.',
 'Page 73 puts the WB button on top of the camera. The drawings and the button list show it on the left side.',
 'It does not say where the built-in microphones, the speaker or the small light beside the power switch are, or what that light means.',
 'It names menu pages for only the first three pages of the Record menu. Vertical recording and pre-record come after those without a page number.',
 {t:'The dual native ISO values are given for the PYXIS 6K only.',m:K12},
 'The optional PYXIS Monitor, URSA Cine EVF, Pro Handle, Pro Grip and the SSD side plate are described in the manual but not modelled here.',
 'Drawn from Blackmagic’s official drawings and photos: all outside shapes. Not documented, so only an indication on the model: the depth of the ports, the battery slot and the card slots, the inside of the lens mount, and the exact grip pattern on the EF and PL lock rings.'];

/* 3D model. 1 unit = half an inch (12.7 mm), measured from Blackmagic's dimension drawings (4.17 wide, 4.69 high; 5.94 deep with L mount,
   7.17 with EF, 7.48 with PL) and square-on photos and drawings. -x = lens, +z = side with the touchscreen, y 0 = centre of the lens. */
let openings=()=>{};
function build(k,model){
 const T=k.T,PI=Math.PI,q=PI/2,K=model.startsWith('12k')?'12K':'6K',mt=model.endsWith('ef')?'ef':model.endsWith('pl')?'pl':'l';
 const body=k.mat('#0b0c0d',{roughness:.52,metalness:0}),dark='#070809',pit='#020303',ink='#e9eceb',btnM='#0d0e0f',st=k.mat('#a8afb2',{metalness:.85,roughness:.26}),gold=k.mat('#b98f35',{metalness:.8,roughness:.3});
 const lerp=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),V=(...a)=>new T.Vector3(...a);
 const dscrew=r=>{const g=new T.Group;g.add(k.cyl(r,.05,'#1a1d1f',{top:r*.92,seg:40}),k.ring(r*1.16,r*1.02,.015,pit));const s=new T.Shape;for(let i=0;i<24;i++){const a=i/24*2*PI,e=r*(.42+.1*Math.cos(a*6));s[i?'lineTo':'moveTo'](Math.cos(a)*e,Math.sin(a)*e)}k.put(g,k.ext(s,.004,'#000000',0),0,0,.05);return g};
 const oct=(w,h,cw,ch,r)=>{const P=[[w-cw,h],[w,h-ch],[w,-h+ch],[w-cw,-h],[-w+cw,-h],[-w,-h+ch],[-w,h-ch],[-w+cw,h]],o=[[0,h]],d=(a,b)=>Math.min(r,Math.hypot(b[0]-a[0],b[1]-a[1])*.45);P.forEach((p,i)=>{const a=P.at(i-1),b=P[(i+1)%8],to=e=>{const l=Math.hypot(e[0]-p[0],e[1]-p[1]);return[p[0]+(e[0]-p[0])*d(p,e)/l,p[1]+(e[1]-p[1])*d(p,e)/l]},s=to(a),e=to(b);for(let n=0;n<=6;n++){const t=n/6,m=(1-t)**2,u=2*t*(1-t),v=t*t;o.push([m*s[0]+u*p[0]+v*e[0],m*s[1]+u*p[1]+v*e[1]])}
   if(i<7){const l=Math.hypot(b[0]-p[0],b[1]-p[1]),x=d(p,b)/l,f=[b[0]+(p[0]-b[0])*x,b[1]+(p[1]-b[1])*x];for(let n=1;n<16;n++)o.push([lerp(e[0],f[0],n/16),lerp(e[1],f[1],n/16)])}});o.push([0,h]);return o};
 const surf=(rs,mat,flip)=>{const m=rs[0].length,v=[],ix=[];rs.forEach(r=>r.forEach(p=>v.push(p.x,p.y,p.z)));for(let i=0;i<rs.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;flip?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;return o};
 const sh=(pts,holes=[])=>{const s=k.shape(pts);holes.forEach(h=>s.holes.push(new T.Path(h.map(a=>new T.Vector2(...a)))));return s};
 // honeycomb grille texture
 const comb=(()=>{const e=document.createElement('canvas');e.width=96;e.height=168;const g=e.getContext('2d');g.fillStyle='#1b1e20';g.fillRect(0,0,96,168);g.fillStyle='#000';for(const [x,y]of[[0,0],[96,0],[48,84],[0,168],[96,168]]){g.beginPath();for(let i=0;i<6;i++){const a=i*PI/3+q;g.lineTo(x+Math.cos(a)*46,y+Math.sin(a)*46)}g.fill()}const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,roughness:.7,metalness:.2,side:T.DoubleSide})})();
 const grille=(pts,s=3.2)=>{const g=new T.ShapeGeometry(k.shape(pts)),p=g.attributes.position,u=[];for(let i=0;i<p.count;i++)u.push(p.getX(i)*s,p.getY(i)*s/1.75);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return new T.Mesh(g,comb)};

 /* Body: an eight-sided tube. Top and bottom reach forward, the middle of the back reaches backward and is a little narrower */
 const pw=(t,l)=>{for(let i=1;i<l.length;i++)if(t<=l[i][0])return lerp(l[i-1][1],l[i][1],cl((t-l[i-1][0])/(l[i][0]-l[i-1][0])));return l.at(-1)[1]};
 const mid=z=>1-cl((Math.abs(z)-2.35)/.6),fx=(y,z)=>-5.1-mid(z)*pw(Math.abs(y),[[0,0],[3.6,0],[4.0,.32],[4.55,.08]]),bx=(y,z)=>{const a=pw(Math.abs(y),[[0,5.54],[2.83,5.54],[3.48,5.03],[5,5.03]]);return Math.max(a,lerp(5.03,pw(Math.abs(y),[[0,5.03],[3.7,5.05],[4.09,5.47],[4.57,5.28]]),mid(z)))},waist=(z,y)=>z*(1-.052*cl((2.75-Math.abs(y))/.55)*cl(Math.abs(z)-3));
 const mk=(o,x,w)=>o.map(([z,y])=>V(typeof x=='function'?x(y,z):x,y,w?waist(z,y):z)),O=oct(4.17,4.55,1.17,.91,.22),Oi=oct(3.86,3.92,1.06,.62,.18),On=oct(3.98,4.2,1.1,.75,.2);
 // sharp edges where faces meet at more than 35 degrees
 const crease=o=>{const g=o.geometry.toNonIndexed(),p=g.attributes.position,n=[],M=new Map,key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*500)).join();for(let i=0;i<p.count;i+=3){const a=V().fromBufferAttribute(p,i),b=V().fromBufferAttribute(p,i+1).sub(a),c=V().fromBufferAttribute(p,i+2).sub(a),f=b.cross(c);n.push(f);for(let e=0;e<3;e++){const h=key(i+e);M.has(h)?M.get(h).push(f):M.set(h,[f])}}
  const N=[];for(let i=0;i<p.count;i++){const f=n[i/3|0],s=V(),u=f.clone().normalize();if(f.length()<1e-9){N.push(0,1,0);continue}M.get(key(i)).forEach(b=>{if(b.length()>1e-9&&b.clone().normalize().dot(u)>.82)s.add(b)});s.normalize();N.push(s.x,s.y,s.z)}g.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.geometry=g;return o};
 const A=k.scene;A.add(surf([mk(Oi,-5.02),mk(Oi,(y,z)=>fx(y,z)+.02),mk(On,fx),mk(O,(y,z)=>fx(y,z)+.3),mk(O,-4.8)],body));
 A.add(surf([mk(O,4.5),mk(O,y=>lerp(4.62,4.55,cl((Math.abs(y)-2.6)/1.2)),1),mk(O,(y,z)=>bx(y,z)-.12,1),mk(oct(4.05,4.42,1.15,.88,.22),bx,1),mk(oct(3.88,4.04,1.05,.72,.2),(y,z)=>bx(y,z)-.02,1),mk(oct(3.86,4.02,1.05,.72,.2),4.9,1)],body));
 // middle part, with the screw pockets in the sloped edges and the deep vents cut into the top and underside
 {const Od=[];O.forEach((p,i)=>{if(i){const a=O[i-1],n=Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/.07);for(let j=1;j<n;j++)Od.push([lerp(a[0],p[0],j/n),lerp(a[1],p[1],j/n)])}Od.push(p)});
  const c=[];for(const x of[-3.95,-.11,3.75]){const f=(z,y)=>x+lerp(.27,.43,cl((Math.abs(y)-3.72)/.25)),b=(z,y)=>2*x-f(z,y);c.push([x,b,f,(z,y)=>[Math.abs(y)>3.74&&Math.abs(z)>3.0?Math.sign(z)*3.0:z,y]])}
  for(const [x,sy]of[[-2.35,1],[1.7,1],[-2.3,-1],[1.78,-1]]){const f=(z,y)=>x+lerp(.62,1.02,cl((Math.abs(z)-1.15)/1.8)),b=(z,y)=>2*x-f(z,y);c.push([x,b,f,(z,y)=>[z,y*sy>4.24&&Math.abs(z)>1.12?sy*4.24:y],sy])}
  // each row runs along the camera; the points of a row move only where a pocket is
  const rows=[];
  const tops=c.filter(e=>!e[4]||e[4]>0).sort((a,b)=>a[0]-b[0]),bots=c.filter(e=>!e[4]||e[4]<0).sort((a,b)=>a[0]-b[0]);rows.push(mk(Od,-4.8));
  tops.forEach((t,i)=>{const b=bots[i],pick=y=>y>0?t:b;for(const [e,in_]of[[1,0],[1,1],[2,1],[2,0]])rows.push(Od.map(([z,y])=>{const P=pick(y),m=in_?P[3](z,y):[z,y];return V(P[e](z,y),m[1],m[0])}))});rows.push(mk(Od,4.5));A.add(crease(surf(rows,body)))}
 // seams round the body
 for(const x of[-4.93,4.5]){const g=O.map(([z,y])=>V(x+(x>0?lerp(.0,.0,0):0),y*1.0015,z*1.0015)),h=g.map(p=>V(p.x+.03,p.y,p.z));k.scene.add(surf([g,h],k.mat(pit),false))}

 const F=k.face(null,'front',-5.08),R=k.face(null,'rear',4.95),S=k.face(null,'left',0,0,4.17),W=k.face(null,'right',0,0,-4.17),U=k.face(null,'top',0,4.55),D=k.face(null,'bottom',0,-4.55);
 const add=(f,id,o,x,y,z,p={})=>k.part(id,k.put(f,o,x,y,z),p),lab=(f,t,x,y,z,h=.2,r=0)=>{const o=k.text(t,{h,color:ink});o.rotation.z=r;return k.put(f,o,x,y,z)},sc=(o,s=2)=>{o.scale.set(s,s,s);const g=new T.Group;g.add(o);return g};
 const usb=()=>{const o=new T.Group;o.add(k.rbox(.14,.4,.03,.069,st));k.put(o,k.rbox(.1,.345,.006,.049,'#000000'),0,0,.028);k.put(o,k.rbox(.03,.27,.012,.01,'#24282a'),0,0,.03);for(let i=0;i<10;i++)k.put(o,k.box(.006,.014,.003,gold),.018,-.115+i*.0255,.04);return o},
  lock=()=>{const o=new T.Group;o.add(k.ring(.095,.06,.02,st),k.ring(.06,.035,.012,'#33383b'),k.cyl(.036,.003,'#000000'));return o},
  bnc=()=>{const o=new T.Group;o.add(k.ring(.31,.22,.05,st),k.ring(.235,.19,.47,st),k.ring(.255,.2,.03,st),k.cyl(.19,.02,'#57544a'),k.ring(.1,.045,.26,k.mat('#8d897a')),k.cyl(.035,.34,gold));k.put(o,k.ring(.225,.19,.05,st),0,0,.2);for(const s of[-1,1]){const l=k.cyl(.035,.07,st,{seg:12});l.rotation.y=s*q;k.put(o,l,s*.22,0,.36)}for(let i=0;i<8;i++)k.put(o,k.cyl(.012,.02,'#5d6365',{seg:8}),Math.cos(i*PI/4)*.16,Math.sin(i*PI/4)*.16,.01);return o},
  hdmi=()=>{const o=new T.Group,w=[[-.115,.31],[.04,.31],[.115,.23],[.115,-.23],[.04,-.31],[-.115,-.31]];o.add(k.plate(w.map(([x,y])=>[x*1.22,y*1.08]),.025,st,.004));k.put(o,k.plate(w.map(([x,y])=>[x*.86,y*.94]),.005,'#000000',0),0,0,.024);k.put(o,k.box(.04,.44,.02,'#1d2022'),-.01,0,.024);for(let i=0;i<9;i++)k.put(o,k.box(.008,.02,.003,gold),.012,-.17+i*.043,.044);return o},
  rj=()=>{const o=new T.Group;o.add(k.frame(.6,.62,.05,.045,.02,st),k.box(.52,.54,.006,'#000000'));for(let i=0;i<8;i++)k.put(o,k.box(.17,.012,.012,gold),-.13,-.13+i*.038,.012);k.put(o,k.box(.1,.5,.03,'#121415'),-.2,0,.01);k.put(o,k.box(.14,.14,.012,'#0d0e0f'),.18,0,.02);k.put(o,k.box(.1,.1,.02,k.mat('#0f6b34',{emissive:'#06351a'})),.2,.2,.02);k.put(o,k.box(.1,.1,.02,k.mat('#8a7d12',{emissive:'#3d3705'})),.2,-.2,.02);return o},
  xlr=(pins,male)=>{const o=new T.Group;o.add(k.ring(.46,.4,.07,'#17191b'),k.ring(.4,.335,.05,male?'#0c0d0e':'#24282a'),k.cyl(.335,.006,'#000000'));if(!male)k.put(o,k.cyl(.3,.045,'#0b0c0d'),0,0,0);for(const [x,y]of pins)male?k.put(o,k.cyl(.034,.14,st,{seg:14}),x,y,0):k.put(o,k.ring(.05,.033,.006,gold),x,y,.045);if(male)k.put(o,k.box(.04,.2,.1,'#24282a'),.16,-.04,0);
   if(!male){k.put(o,k.rbox(.24,.42,.05,.05,'#131517'),-.58,0,0);k.put(o,k.box(.16,.1,.05,'#131517'),-.42,.1,0);k.put(o,k.rbox(.17,.3,.02,.03,'#24282a'),-.6,0,.045);const t=k.text('PUSH',{h:.07,color:'#aab0b2'});t.rotation.z=q;k.put(o,t,-.6,0,.069);for(const [x,y]of[[.37,.42],[-.4,-.42]]){k.put(o,k.cyl(.12,.05,'#17191b'),x,y,0);k.put(o,k.screw(.075),x,y,.045)}}return o},
  jack=()=>{const o=new T.Group;o.add(k.ring(.13,.075,.04,st),k.ring(.075,.065,.02,gold),k.cyl(.066,.004,'#000000'));return o},
  dc=()=>{const o=new T.Group;o.add(k.ring(.225,.17,.16,st),k.ring(.24,.2,.05,st),k.ring(.17,.12,.12,'#33383b'),k.cyl(.12,.03,'#000000'));for(const x of[-.045,.045])k.put(o,k.cyl(.02,.1,gold,{seg:10}),x,0,0);return o};

 /* Touchscreen side. X,Y turn photo pixels into units */
 const X=p=>(p-650)/62.2,Y=p=>(1049-p)/63;
 for(const s of[-1,1])k.put(S,k.box(9.4,.025,.01,pit),-.2,s*3.62,0);
 const col=[[-4.72,3.35],[-3.65,3.35],[-3.45,3.05],[-3.45,-3.05],[-3.65,-3.35],[-4.72,-3.35]];k.put(S,k.plate(col.slice().reverse(),.02,dark),0,0,-.012);
 {const p=[[-3.0,3.34],[3.9,3.34],[4.3,2.75],[4.4,2.4],[4.44,2.1],[4.44,-2.2],[4.3,-2.75],[3.9,-3.42],[-3.0,-3.42],[-3.45,-3.0],[-3.45,2.9]];k.put(S,k.plate(p.map(([x,y])=>[x*1.012,y*1.02]).slice().reverse(),.02,pit),0,0,-.01);k.put(S,k.plate(p.slice().reverse(),.12,body,.05),0,0,-.02)}
 const pz=.1;
 k.put(S,k.rbox(7.34,4.18,.02,.06,k.mat('#010202',{roughness:.12})),X(688.5),Y(999.5),pz);
 add(S,'screen',k.screen(7.2,4.05,1280,(c,w,h)=>{
  c.fillStyle='#0a1018';c.fillRect(0,0,w,h);c.fillStyle='#000';c.fillRect(0,0,w,h*.12);const t=(s,x,y,z,col='#d9e2e8',a='center')=>{c.font=`500 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=a;c.fillStyle=col;c.fillText(s,x*w,y*h)},u=.0011*w/1.28;
  const cell=(x,y,ww,hh,a,b,on)=>{c.fillStyle=on?'#40597a':'#1d2f45';c.fillRect(x*w+1,y*h,ww*w-3,hh*h);if(on){c.fillStyle='#0f8fff';c.fillRect(x*w+1,(y+hh)*h-6,ww*w-3,6)}b?(t(a,x+ww/2,y+hh*.5,24),t(b,x+ww/2,y+hh*.8,16)):t(a,x+ww/2,y+hh*.62,26)};
  ['RECORD','MONITOR','AUDIO','SETUP','PRESETS','LUTS'].forEach((s,i)=>{if(!i){c.fillStyle='#0f8fff';c.fillRect(0,0,w/6,h*.12)}t(s,(i+.5)/6,.075,22,i?'#aab6c0':'#fff')});
  const x0=.07,W=.855;if(K=='6K'){t('CODEC AND QUALITY',x0,.19,15,'#9fb0bd','left');cell(x0,.21,.427,.15,'Blackmagic RAW','',1);[['Constant','Bitrate',1],['Constant','Quality'],['3:1'],['5:1'],['8:1','',1],['12:1']].forEach((e,i)=>cell(x0+i*W/6,.37,W/6,.15,...e));t('RESOLUTION',x0,.59,15,'#9fb0bd','left');[['Open Gate','6048 x 4032',1],['6:5','4832 x 4032'],['6K DCI','6048 x 3200'],['6K 16:9','6048 x 3408'],['6K 2.4:1','6048 x 2520'],['Super35 4:3','4096 x 3072'],['4K DCI','4096 x 2160'],['4K 16:9','4096 x 2304'],['Super16 16:9','2112 x 1184'],['HD','1920 x 1080']].forEach((e,i)=>cell(x0+(i%5)*W/5,.61+(i>4?.165:0),W/5,.155,...e))}
  else{t('RESOLUTION AND CODEC',x0,.19,15,'#9fb0bd','left');['12K','9K','8K','4K'].forEach((s,i)=>cell(x0+i*W/4,.21,W/4,.15,s,'',!i));[['3:2','12288 x 8040',1],['16:9','12288 x 6912'],['17:9','12288 x 6480'],['2.4:1','12288 x 5112'],['6:5','9648 x 8040']].forEach((e,i)=>cell(x0+i*W/5,.41,W/5,.155,...e));cell(x0,.61,.427,.15,'Blackmagic RAW','',1);[['Constant','Bitrate',1],['Constant','Quality'],['3:1'],['8:1'],['12:1','',1],['18:1']].forEach((e,i)=>cell(x0+i*W/6,.775,W/6,.15,...e))}
  t('‹',.034,.59,60,'#7d93a5');t('›',.965,.59,60,'#7d93a5');for(let i=0;i<3;i++){c.fillStyle=i?'#7d93a5':'#0f8fff';c.beginPath();c.arc(w*(.48+i*.019),h*.965,5,0,7);c.fill()}}),X(688.5),Y(999.5),pz+.024,{zoom:15,az:0,el:.05});
 const m=ink,bt=(id,px,py,draw,o={})=>{const g=new T.Group;g.add(k.rbox(.8,.66,.012,.12,pit));k.put(g,k.rbox(.68,.54,.11,.09,btnM,.03),0,0,.0);const i=k.put(g,new T.Group,0,0,.114);typeof draw=='string'?i.add(k.text(draw,{h:.17,color:ink})):draw(i);add(S,id,g,X(px),Y(py),o.z??pz,{press:1,az:0,zoom:9})};
 const irisI=g=>{g.add(k.ring(.13,.112,.006,m));for(let i=0;i<6;i++){const a=i*PI/3,o=k.box(.018,.11,.006,m);o.rotation.z=a+.5;k.put(g,o,Math.cos(a)*.075,Math.sin(a)*.075,0)}};
 bt('iris',391,868,irisI,{z:.01});bt('focus',391,917,g=>{for(let i=0;i<4;i++){const a=i*q,s=new T.Shape;s.absarc(0,0,.13,a+.25,a+q-.25);s.absarc(0,0,.11,a+q-.25,a+.25,true);g.add(k.ext(s,.006,m,0))}g.add(k.box(.11,.02,.006,m),k.box(.02,.11,.006,m))},{z:.01});
 bt('still',391,1182,g=>{g.add(k.frame(.27,.18,.006,.024,.04,m),k.ring(.052,.03,.006,m));k.put(g,k.box(.09,.035,.006,m),0,.1,0)},{z:.01});
 for(const [y,r]of[[974,0],[1124,PI]]){const o=k.plate([[-.09,-.075],[.09,-.075],[0,.085]],.006,m,0);o.rotation.z=r;k.put(S,o,X(391),Y(y),.012)}
 {const g=new T.Group;g.add(k.rbox(.82,1.92,.012,.12,pit));k.put(g,k.rbox(.5,1.1,.008,.06,'#000000'),0,0,.012);const w=k.wheel(.56,.42,{m:'#17191b'});k.put(g,w,0,0,-.3);add(S,'wheel',g,X(391),Y(1049),.008,{turn:1,zoom:9,az:-.2})}
 {const g=new T.Group,p=[[-.38,.36],[.25,.36],[.46,0],[.25,-.36],[-.38,-.36]].reverse();g.add(k.plate(p.map(([x,y])=>[x*1.13,y*1.13]),.012,pit,0));k.put(g,k.plate(p,.12,k.mat('#7d060b',{roughness:.45}),.03),0,0,0);k.put(g,k.text('REC',{h:.17,color:'#fff'}),-.02,0,.125);add(S,'rec',g,X(393),Y(1236),.01,{press:1,zoom:9,az:0})}
 bt('iso',486,1182,'ISO');bt('wb',541,1182,'WB');bt('shutter',596,1182,'S');bt('f1',651,1182,'F1');bt('f2',706,1182,'F2');bt('f3',761,1182,'F3');
 const tri=(x,s=1)=>k.plate((s>0?[[-.06,-.08],[.09,0],[-.06,.08]]:[[.06,.08],[-.09,0],[.06,-.08]]),.006,m,0);
 bt('fzoom',486,1230,g=>{k.put(g,k.ring(.105,.085,.006,m),-.02,.025,0);const o=k.box(.03,.11,.006,m);o.rotation.z=.78;k.put(g,o,.09,-.085,0);k.put(g,k.box(.09,.02,.006,m),-.02,.025,0);k.put(g,k.box(.02,.09,.006,m),-.02,.025,0)});bt('hfr',541,1230,'HFR');
 bt('prev',596,1230,g=>{k.put(g,tri(0,-1),.03,0,0);k.put(g,k.box(.03,.16,.006,m),-.09,0,0)});bt('play',651,1230,g=>g.add(tri()));bt('next',706,1230,g=>{k.put(g,tri(),-.03,0,0);k.put(g,k.box(.03,.16,.006,m),.09,0,0)});bt('menu',761,1230,'MENU');
 {const g=new T.Group;g.add(k.rbox(.88,.6,.012,.14,pit));k.put(g,k.rbox(.72,.46,.03,.08,k.mat('#96070e')),0,0,.008);k.put(g,k.rbox(.4,.48,.12,.06,'#0d0e0f',.02),.18,0,.02);k.put(g,k.box(.05,.34,.006,ink),.2,0,.142);add(S,'lock',g,X(851),Y(1230),pz,{zoom:9,az:0});lab(S,'LOCK',X(903),Y(1230),pz+.006,.15)}
 for(const p of[512,540])k.put(S,k.rbox(.32,.1,.01,.05,'#000000'),X(p),3.72,-.005);

 /* Screws in the sloped edges, and the hexagon grilles between them */
 for(const s of[-1,1])for(const f of[S,W])for(const px of[404,643,883])k.put(f,dscrew(.25),X(px)*(f===S?1:-1),s*4.14,-1.165);
 // deck: faces U and D both use x along the camera; Z places by world z
 const deck=(f,parts)=>{const o=f.localToWorld(V(0,0,0)),a=f.localToWorld(V(1,0,0)).sub(o),b=f.localToWorld(V(0,1,0)).sub(o);const at=(x,z)=>Math.abs(a.x)>.5?[x*Math.sign(a.x),z*Math.sign(b.z)]:[z*Math.sign(a.z),x*Math.sign(b.x)],g=(o,x,z,y=0)=>{const [u,v]=at(x,z);if(Math.abs(a.x)<.5)o.rotation.z=q;return k.put(parts,k.put(f,o,u,v,y),u,v,y)};return{at,g}};
 k.scene.updateMatrixWorld(true);
 const thr=r=>{const g=new T.Group;g.add(k.ring(r+.12,r,.03,st),k.cyl(r,.005,'#000000'));for(let i=0;i<4;i++)k.put(g,k.ring(r,r-.03,.005,'#5d6365'),0,0,.004+i*.007);return g},big=.375,sm=.25;
 for(const [f,sy]of[[U,1],[D,-1]]){const P=k.group(f,0,0,0),dk=deck(f,P),poly=(pts,d,mat,y)=>{const p=pts.map(([x,z])=>dk.at(x,z)),ar=p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0);const v=ar<0?p.reverse():p;return k.put(P,d?k.plate(v,d,mat,.015):grille(v),0,0,y)};
  const xs=sy>0?[-2.35,1.7]:[-2.3,1.78],mx=sy>0?-.36:-.3;
  for(const s of[-1,1]){for(const x of xs)poly([[x-.98,s*3.0],[x-.6,s*1.16],[x+.6,s*1.16],[x+.98,s*3.0]],0,0,-.29);
   const p=[[mx-.66,s*2.35],[mx-1.0,s*.86],[mx+1.0,s*.86],[mx+.66,s*2.35]];poly(p.map(([a,b])=>[mx+(a-mx)*1.07,b+(Math.abs(b)>1?s*.08:-s*.03)]),.01,pit,-.004);poly(p,0,0,.012)}
  const H=(x,z,r,y=0)=>dk.g(thr(r),x,z,y);
  if(sy>0){poly([[-4.4,-.82],[3.65,-.82],[3.65,.82],[-4.4,.82]],.06,'#0a0b0c',0);for(const x of[-3.32,-.36,2.62]){dk.g(k.rbox(1.45,.28,.004,.13,pit),x,0,.06);H(x,0,big,.06)}for(const x of[-1.83,1.13])H(x,0,sm,.06);for(const x of[-4.0,3.27])for(const z of[-1.83,1.83])H(x,z,sm,0);k.part('top',P,{zoom:16})}
  else{poly([[-4.5,-.78],[3.95,-.78],[3.95,.78],[-4.5,.78]],.3,'#0a0b0c',0);for(const [x,r]of[[-2.7,sm],[-1.5,big],[-.3,sm],[.87,big],[2.07,sm]])H(x,0,r,.3);for(const x of[-3.95,3.3])for(const s of[-1,1]){const o=x<0?-1:1;poly([[x-.78,s*2.75],[x+.78,s*2.75],[x+.78,s*1.5],[x+.78-(o<0?.0:0),s*1.15],[x-.78,s*1.15]],.3,'#0a0b0c',0);H(x,s*1.83,sm,.3);dk.g(k.rbox(.8,.26,.03,.06,'#1a1c1e'),x,s*2.45,.3)}k.part('under',P,{zoom:16})}}

 /* Accessory side */
 {const w=p=>(p-692)/111,v=p=>(602-p)/110,O=[[320,245],[435,245],[485,307],[900,307],[950,245],[1050,245],[1092,330],[1092,880],[1050,962],[950,962],[900,898],[485,898],[435,962],[320,962],[293,875],[293,330]].map(([x,y])=>[w(x),v(y)]).reverse(),g=k.group(W,0,0,0);
  k.put(g,k.plate(O.map(([x,y])=>[x*1.02,y*1.02]),.015,pit,.004),0,0,-.008);k.put(g,k.plate(O,.12,body,.04),0,0,0);for(let i=0;i<18;i++){const y=v(370+i*27.4),wide=[4,5,12,13].includes(i),a=wide?592:573,b=wide?703:723;k.put(g,k.rbox(w(a)-w(327),.1,.006,.05,pit),(w(a)+w(327))/2,y,.117);k.put(g,k.rbox(w(1057)-w(b),.1,.006,.05,pit),(w(1057)+w(b))/2,y,.117)}
  for(const x of[388,995])for(const y of[289,915]){k.put(g,k.ring(.3,.2,.01,dark),w(x),v(y),.12);k.put(g,k.cyl(.17,.02,'#24282a'),w(x),v(y),.12);k.put(g,k.cyl(.09,.004,'#000000',{seg:6}),w(x),v(y),.14)}
  k.put(g,k.rbox(.24,1.45,.004,.12,pit),w(648),v(602),.12);k.put(g,thr(big),w(648),v(602),.12);for(const y of[439,765])k.put(g,thr(sm),w(647),v(y),.12);k.part('plate',g,{zoom:14});
  k.put(W,k.ring(.1,.085,.004,ink),w(1166),v(283),.004);k.put(W,k.box(.018,.4,.004,ink),w(1166),v(283),.004)}

 /* Front: panel, ports, badge */
 const FX=p=>(p-665)/152.3,FY=p=>(695-p)/152.3;
 k.put(F,k.plate(oct(3.87,3.93,1.06,.62,.18).slice(0,-1),.06,body,.005),0,0,-.05);
 k.put(F,k.plate(oct(2.62,3.4,.6,.55,.15).slice(0,-1),.09,body,.02),0,0,0);
 for(const x of[183,1145])for(const y of[148,1245])k.put(F,dscrew(.23),FX(x),FY(y),.01);for(const x of[363,967])for(const y of[267,1122])k.put(F,dscrew(.23),FX(x),FY(y),.09);
 for(const x of[485,840])k.put(F,k.rbox(.5,.1,.01,.05,'#000000'),FX(x),3.72,.012);
 add(F,'vf',(()=>{const g=sc(usb());k.put(g,sc(lock(),1.5),FX(67)-FX(149),0,0);return g})(),FX(149),FY(344),.012);lab(F,'VIEWFINDER',FX(175),FY(252),.016,.14);
 {const g=new T.Group;g.add(k.ring(.56,.46,.09,st),k.ring(.46,.4,.06,'#17191b'),k.ring(.38,.32,.08,st),k.cyl(.33,.012,'#000000'));for(const [x,y]of[[-.16,.05],[.17,.05],[0,-.17]]){k.put(g,k.ring(.07,.045,.05,gold),x,y,0);}k.put(g,k.box(.12,.08,.07,'#24282a'),0,.3,0);k.put(g,k.rbox(.5,.3,.1,.06,k.mat('#7d8487',{metalness:.6,roughness:.4})),0,.65,0);k.put(g,k.box(.26,.16,.08,'#7d8487'),0,.5,0);k.put(g,k.text('PUSH',{h:.11,color:'#3a3f42'}),0,.66,.105);add(F,'xlr',g,FX(149),FY(1086),.012);lab(F,'CH.1',FX(147),FY(930),.016,.14)}
 {const g=k.group(F,FX(1157),FY(1083),.012);g.add(k.rbox(1.12,.76,.02,.06,'#a9b0b3'));k.put(g,k.rbox(1.02,.43,.006,.03,'#050606'),0,.12,.02);k.put(g,k.text(K,{h:.34,color:'#d5dadc'}),0,.12,.028);k.put(g,k.text('FULL FRAME',{h:.115,color:'#050606'}),0,-.23,.024)}

 /* Lens mounts. All sit on the front panel; local z is the distance from it */
 {const g=new T.Group,tube=(a,b,z0,z1,m)=>{const o=new T.Mesh(new T.CylinderGeometry(b,a,z1-z0,128,1,true),m);o.rotation.x=q;o.position.z=(z0+z1)/2;o.castShadow=o.receiveShadow=true;const w=new T.Group;w.add(o);g.add(w)},disc=(a,b,z,m)=>k.put(g,k.ring(a,b,.03,m),0,0,z-.03);
  const scr=(l,r,z)=>l.forEach(([x,y])=>{k.put(g,k.ring(r+.02,r,.004,'#24282a'),x,y,z);k.put(g,k.cyl(r,.012,st),x,y,z);k.put(g,k.cyl(r*.5,.004,'#24282a',{seg:6}),x,y,z+.012)}),lugs=(ri,z,a0,m=st)=>{for(let i=0;i<3;i++){const a=i*2*PI/3+a0,s=new T.Shape;s.absarc(0,0,ri+.01,a,a+1.0);s.absarc(0,0,ri*.92,a+1.0,a,true);k.put(g,k.ext(s,.07,m,.01),0,0,z-.13)}};
  let zf,ri;
  if(mt=='l'){tube(3.3,3.28,.05,.12,body);tube(3.28,2.78,.12,.42,body);disc(2.79,2.4,.44,'#050606');zf=.6;ri=1.97;tube(2.44,2.44,.42,zf,st);k.put(g,k.ring(2.44,ri,.1,st),0,0,zf-.1);lugs(ri,zf,.75);
   scr([[516,390],[397,486],[361,851],[460,970],[814,1003],[933,906],[967,540],[869,423]].map(([x,y])=>[FX(x),FY(y)]),.12,zf);k.put(g,k.cyl(.1,.014,'#e01212'),FX(408),FY(912),zf);k.put(g,k.cyl(.07,.06,st),FX(977),FY(823),zf-.01);
   const b=k.plate([[-.42,-.32],[.42,-.32],[.36,.36],[-.36,.36]],.36,'#0c0d0e',.05);b.rotation.z=2.42-q;k.put(g,b,FX(352),FY(965),.12)}
  else if(mt=='ef'){tube(3.0,3.0,.05,.42,body);tube(3.0,3.3,.42,.6,body);tube(3.3,3.3,.6,1.5,body);tube(3.3,3.24,1.5,1.55,body);tube(3.24,3.2,1.55,2.3,body);tube(3.2,3.1,2.3,2.38,body);disc(3.12,2.7,2.38,body);zf=2.57;ri=1.95;tube(2.77,2.75,2.3,zf,st);k.put(g,k.ring(2.76,ri,.1,st),0,0,zf-.1);lugs(ri,zf,.95);
   for(let i=0;i<10;i++){const a=i*PI/5+.31;const b=k.rbox(.95,.5,.9,.1,body);b.rotation.z=a+q;k.put(g,b,Math.cos(a)*3.08,Math.sin(a)*3.08,.6)}
   k.put(g,k.cyl(.1,.014,'#e01212'),0,2.4,zf);k.put(g,k.cyl(.09,.05,st),2.4,0,zf-.01);
   {const b=k.plate([[2.9,-1.05],[3.75,-.88],[3.98,-.7],[3.98,.7],[3.75,.88],[2.9,1.05]],1.25,body,.06);k.put(g,b,0,0,1.2);k.put(g,k.rbox(.5,1.35,.1,.12,'#0f1112'),3.5,0,2.4)}
   for(const a of[q,PI]){const l=k.group(g,0,0,1.85);l.rotation.z=a-q;const b=k.plate([[-.33,3.1],[.33,3.1],[.27,3.55],[.27,4.32],[.2,4.4],[-.2,4.4],[-.27,4.32],[-.27,3.55]],.5,'#0a0b0c',.05);l.add(b);k.put(l,k.rbox(.52,.8,.85,.12,'#0a0b0c',.06),0,3.98,.48)}}
  else{tube(2.85,2.85,.05,.7,body);tube(2.85,3.2,.7,.85,body);tube(3.2,3.2,.85,2.4,body);tube(3.2,3.08,2.4,2.48,body);zf=3.62;ri=2.17;tube(3.08,3.08,2.5,3.2,st);
   // steel lock ring with raised grips, and a flange with four gaps for the lens
   const lobes=(n,w,a0,ra,rb,hole)=>{const s=new T.Shape;for(let i=0;i<=192;i++){const a=i/96*PI,d=Math.abs(((a-a0)*n/2/PI%1+1.5)%1-.5)/n*2*PI,r=lerp(ra,rb,cl((d-w)/.05));s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const h=new T.Path;for(let i=0;i<=128;i++){const a=-i/64*PI;h[i?'lineTo':'moveTo'](Math.cos(a)*hole,Math.sin(a)*hole)};s.holes.push(h);return s};
   k.put(g,k.ext(lobes(8,.27,.12,3.2,3.05,2.9),.74,st,.07),0,0,2.6);k.put(g,k.ring(3.03,2.9,.16,st),0,0,3.42);k.put(g,k.ring(2.92,ri,.03,'#1a1d1f'),0,0,3.3);k.put(g,k.ext(lobes(4,.36,.08,2.56,2.86,ri),.16,st,.015),0,0,3.34);zf=3.52;
   {const p=k.rbox(.98,.32,.02,.15,'#050606');k.put(g,p,0,2.42,3.52);for(let i=0;i<4;i++)k.put(g,k.cyl(.055,.05,gold),-.345+i*.23,2.4,3.53)}k.put(g,k.cyl(.12,.1,st),1.86,1.88,3.5);k.put(g,k.cyl(.08,.006,'#000000'),-1.86,-1.88,3.52);
   for(const a of[2.27,3.36]){const l=k.group(g,0,0,2.0);l.rotation.z=a-q;l.add(k.plate([[-.34,3.0],[.34,3.0],[.26,3.6],[.24,4.2],[-.24,4.2],[-.26,3.6]],.45,'#0a0b0c',.05));k.put(l,k.rbox(.5,.6,.8,.12,'#0a0b0c',.06),0,3.98,.45)}
   for(let i=0;i<8;i++){const a=i*PI/4+.4,b=k.rbox(1.15,.4,1.35,.08,body);b.rotation.z=a+q;k.put(g,b,Math.cos(a)*3.04,Math.sin(a)*3.04,.95)}}
  // throat and full frame sensor (36 x 24 mm; the 12K sensor is 35.64 x 23.32 mm)
  tube(-ri,-ri,.1,zf-.1,k.mat('#08090a',{side:T.DoubleSide,roughness:.8}));k.put(g,k.cyl(ri,.012,pit,{seg:64}),0,0,.1);const zs=mt=='l'?.12:mt=='ef'?1.0:.9;k.put(g,k.cyl(ri-.02,.012,'#050606',{seg:64}),0,0,zs-.01);
  k.put(g,k.rbox(3.42,2.42,.06,.28,'#0c0e0f'),0,0,zs);k.put(g,k.rbox(3.16,2.16,.02,.18,'#000000'),0,0,zs+.05);const [w,h]=K=='6K'?[2.835,1.89]:[2.806,1.836];
  k.put(g,k.screen(w,h,384,(c,W,H)=>{const l=c.createLinearGradient(0,0,W,H);(K=='6K'?[[0,'#1f6a2c'],[.4,'#44608a'],[.6,'#4a3f8a'],[1,'#7a3f55']]:[[0,'#4a2f6a'],[.45,'#4a5f62'],[1,'#6a6f2c']]).forEach(([o,x])=>l.addColorStop(o,x));c.fillStyle=l;c.fillRect(0,0,W,H)}),0,0,zs+.074);
  const cs=mt=='l'?[[q,10,.1,1.62]]:mt=='ef'?[[-q,8,.105,1.74]]:[];for(const [a0,n,d,r]of cs)for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2+(mt=='ef'&&i>2?.8:0))*d;k.put(g,k.cyl(.04,.05,gold,{seg:12}),Math.cos(a)*r,Math.sin(a)*r,zf-.25)}
  if(mt=='ef')for(const x of[-1.35,1.35]){k.put(g,k.ring(.12,.06,.04,'#0c0d0e'),x,-1.42,zf-.2)}
  if(mt!='ef'){for(const [x,y]of[[-.95,-1.47],[.95,-1.47],[0,1.4]])k.put(g,dscrew(.1),x,y,.13)}
  add(F,'lens',g,0,0,0,{zoom:16})}

 /* Rear panel */
 const RX=p=>(p-663)/144.7,RY=p=>(746-p)/144.7,rz=.0;
 const bay=[[413,325],[425,313],[901,313],[913,325],[913,1196],[901,1208],[425,1208],[413,1196]].map(([x,y])=>[RX(x),RY(y)]).reverse(),outl=[[240,124],[388,165],[938,165],[1086,124],[1232,240],[1205,385],[1205,1108],[1232,1252],[1086,1368],[938,1328],[388,1328],[240,1368],[95,1252],[122,1108],[122,385],[95,240]].map(([x,y])=>[RX(x),RY(y)]).reverse();
 k.put(R,k.ext(sh(outl,[bay]),1.0,body,0),0,0,-1.0);{const h=.49,H=RY(163)-RY(1330),y0=(RY(163)+RY(1330))/2;k.put(R,k.ext(sh([[RX(392),RY(163)],[RX(392),RY(1330)],[RX(939),RY(1330)],[RX(939),RY(163)]],[bay]),h,body,.0),0,0,0);for(const [a,b]of[[339,392],[985,939]]){const w=RX(b)-RX(a),s=k.shape(w>0?[[0,0],[w,0],[w,h]]:[[0,0],[w,h],[w,0]]),o=k.ext(s,H,body,0);const g=new T.Group;o.rotation.x=q;g.add(o);k.put(R,g,RX(a),y0+H/2,0)}}
 const cz=.495;
 {const g=k.group(R,0,0,-.75);g.add(k.box(3.6,6.4,.04,'#08090a'));k.put(g,k.box(3.44,6.18,.02,k.mat('#0a0b0c')),0,RY(760),.03);k.put(g,k.rbox(2.18,3.4,.02,.08,'#111314'),0,RY(776),.05);k.put(g,k.rbox(.62,1.14,.02,.06,'#111314'),RX(745),RY(431),.05);for(const s of[-1,1]){k.put(g,k.box(.08,6.1,.1,'#111314'),s*1.2,RY(760),.04);for(const y of[505,756,900])k.put(g,k.box(.24,.54,.35,body),s*1.6,RY(y),.3)}
  k.put(g,k.box(.13,1.3,.16,'#111314'),RX(652),RY(420),.04);for(const x of[473,535,705,791,853]){const p=k.group(g,RX(x),RY(1165),.05);p.add(k.box(.17,.55,.2,'#17191b'));k.put(p,k.box(.06,.5,.24,gold),0,.02,0)}
  k.part('battery',g,{zoom:13})}
 for(const x of[440,886])for(const y of[219,1272])k.put(R,dscrew(.25),RX(x),RY(y),cz);for(const x of[132,1193])for(const y of[255,1237])k.put(R,dscrew(.16),RX(x),RY(y),.0);
 {const g=new T.Group;g.add(k.rbox(1.14,.58,.02,.12,'#050606'),k.rbox(1.04,.46,.03,.08,'#000000'));k.put(g,k.rbox(.5,.44,.05,.05,'#17191b'),.0,0,.02);k.put(g,k.rbox(.24,.44,.16,.05,'#24282a',.02),.14,0,.02);add(R,'power',g,0,RY(230),cz,{zoom:8});lab(R,'OFF',RX(613),RY(296),cz+.008,.12);lab(R,'ON',RX(709),RY(296),cz+.008,.12);const a=new T.Shape;a.absarc(0,0,.065,q+.5,q-.5+2*PI);a.absarc(0,0,.05,q-.5+2*PI,q+.5,true);k.put(R,k.ext(a,.004,ink,0),RX(663),RY(297),cz+.004);k.put(R,k.box(.016,.08,.004,ink),RX(663),RY(291),cz+.004);k.put(R,k.rbox(.22,.07,.01,.03,'#33383b'),RX(790),RY(201),cz)}
 {const g=new T.Group;const o=[[-.28,.33],[-.16,.44],[.28,.44],[.28,-.44],[-.16,-.44],[-.28,-.33]];g.add(k.plate(o,.1,'#17191b',.03));for(let i=0;i<5;i++){const b=k.box(.55,.035,.02,'#33383b');b.rotation.z=.85;k.put(g,b,.02,-.28+i*.14,.1)}add(R,'release',g,RX(362),RY(746),.42,{press:1,zoom:8})}
 const jk=()=>sc(jack());add(R,'mic',jk(),RX(219),RY(249),rz);add(R,'phones',jk(),RX(219),RY(380),rz);
 {const o=k.group(R,RX(290),RY(247),.004);o.add(k.rbox(.07,.13,.004,.03,ink));k.put(o,k.box(.016,.07,.004,ink),0,-.1,0);k.put(o,k.box(.1,.016,.004,ink),0,-.135,0);const h=k.group(R,RX(290),RY(380),.004),a=new T.Shape;a.absarc(0,0,.095,0,PI);a.absarc(0,0,.075,PI,0,true);h.add(k.ext(a,.004,ink,0));for(const s of[-.085,.085])k.put(h,k.rbox(.04,.08,.004,.014,ink),s,-.025,0)}
 add(R,'usb',sc(usb()),RX(1056),RY(306),rz);k.put(R,sc(lock(),1.9),RX(1134),RY(306),rz);lab(R,'USB',RX(1005),RY(306),.006,.13,-q);
 add(R,'sdi',sc(bnc(),1.75),RX(1108),RY(529),rz);lab(R,'SDI OUT',RX(1005),RY(531),.006,.13,-q);add(R,'ref',sc(bnc(),1.75),RX(1108),RY(734),rz);lab(R,'REF IN/TC IN',RX(1005),RY(737),.006,.13,-q);
 add(R,'eth',(()=>{const g=sc(rj());k.put(g,k.rbox(1.02,1.5,.006,.06,'#050606'),0,0,-.003);return g})(),RX(1106),RY(963),rz);lab(R,'ETHERNET',RX(1005),RY(963),.006,.13,-q);
 add(R,'dc',(()=>{const g=sc(dc(),1.55);k.put(g,k.cyl(.035,.006,'#e01212'),0,.32,.08);return g})(),RX(1102),RY(1191),rz);lab(R,'⊕12V',RX(1005),RY(1190),.006,.13,-q);
 // card slots behind the rubber cover, which swings to the right
 {const cx=RX(231),cy=RY(881),g=k.group(R,cx,cy,.004);g.add(k.rbox(.95,5.86,.01,.2,'#050606'));for(const [s,n]of[[1,'1'],[-1,'2']]){const c=k.group(g,0,s*1.45,0);c.add(k.box(.22,2.35,.02,'#24282a'),k.box(.15,2.25,.024,'#000000'));k.put(c,k.box(.13,2.2,.06,'#4d5356'),0,0,.0)}k.part('cards',g,{zoom:17});
  const h=k.group(R,cx+.46,cy,.02),c=k.group(h,-.46,0,0),rub=k.mat('#0c0d0e',{roughness:.85});const o=[[-.46,2.7],[-.3,2.88],[.3,2.88],[.46,2.7],[.46,.25],[.32,.05],[.32,-.1],[.46,-.3],[.46,-2.7],[.3,-2.88],[-.3,-2.88],[-.46,-2.7],[-.46,-.3],[-.32,-.1],[-.32,.05],[-.46,.25]].reverse();c.add(k.plate(o,.1,rub,.03));for(const [s,n]of[[1,1],[-1,2]]){k.put(c,k.rbox(.6,2.3,.06,.12,rub),0,s*1.48,.09);const t=k.text('CFexpress '+n,{h:.14,color:ink});t.rotation.z=-q;k.put(c,t,0,s*1.48,.156)}
  openings=f=>{h.rotation.y=f*2.2}}
}

const base='https://documents.blackmagicdesign.com/UserManuals/',url='https://www.blackmagicdesign.com/products/blackmagicpyxis/techspecs';
/* Search by task: every step comes from the manual page in p. */
const tasks=[
 {n:'Record a clip',say:'start recording, opnemen, film',steps:['Press REC on the side panel, or the record button at the bottom of the screen.','Press it again to stop.'],c:['rec','screen'],p:[18]},
 {n:'Format a card or disk',say:'erase, wissen, kaart formatteren, cfexpress, ssd',steps:['Tap a storage indicator at the bottom of the screen, then the media storage icon at the top.','Tap Format, choose the card or disk and tap Format.','Choose OS X Extended or exFAT and tap Format.','Check that the right one is shown and tap Format again.','Hold the format button for three seconds.','Tap OK, then Exit.'],c:['screen','cards'],go:'Storage indicator',p:[14,15,16]},
 {n:'Change the ISO',say:'gain, sensitivity, brighter, darker, too dark, noise, lichtgevoeligheid, lower gain, raise gain',steps:['Press the ISO button.','Turn the settings wheel. It moves in steps of 1/3 stop between 100 and 25,600.','A higher ISO suits low light but can show noise. A lower ISO suits bright light.'],c:['iso','wheel'],go:'ISO',p:[45,70,71]},
 {n:'Set the white balance automatically',say:'awb, white card, colours look wrong, witbalans',steps:['Hold the WB button for three seconds.','Fill the white square in the middle of the picture with a white or grey card.','Tap Update WB.'],c:['wb','screen'],go:'White balance',p:[45,73]},
 {n:'Open or close the iris',say:'aperture, exposure, too bright, too dark, diafragma, belichting',steps:['Press IRIS once for an average exposure.','Facing the screen, turn the settings wheel down to open the iris.','Turn it up to close the iris.'],c:['iris','wheel'],go:'Iris',p:[44]},
 {n:'Focus automatically',say:'autofocus, sharp, blurry, scherpstellen',steps:['Tap the screen on the area that should be sharp.','Press FOCUS once. The lens must support autofocus and be set to it.','Press FOCUS twice to bring the focus point back to the middle.'],c:['focus','screen'],p:[44,53]},
 {n:'Show what is overexposed',say:'zebra, clipping, too bright, overbelicht',steps:['Tap the monitor icon at the top left of the screen.','Tap Zebra and tap the switch at the bottom left.','Set the level with the arrows. At 100% it marks what is completely overexposed.'],c:['screen'],go:'Zebra',p:[51,58]},
 {n:'Play back a clip',say:'watch the recording, afspelen, terugkijken',steps:['Press PLAY for the last clip.','Hold the skip buttons to go through it faster, or press them to jump.','Press record to go back to the camera picture.'],c:['play','prev','next'],go:'Playback controls',p:[27]},
 {n:'Lock the touchscreen',say:'block, prevent changes, vergrendelen, screen does not respond',steps:['Move the lock switch to the right. The buttons on the camera keep working.','Move it to the left to unlock the screen.'],c:['lock'],p:[46]},
 {n:'Switch on phantom power',say:'48 volt, condenser microphone, fantoomvoeding, microphone has no sound',steps:['Plug in the XLR cable first.','Press MENU and open the Audio page.','Set the channel source to XLR - Mic and tap the +48V icon.','Switch it off when you no longer use a microphone that needs it.'],c:['xlr','menu'],go:'+48 volt phantom power',p:[101]},
 {n:'Change the menu language',say:'taal wijzigen, dutch, english',steps:['Press MENU and open the Setup page.','Tap the pencil icon next to the language and choose one from the list.','Tap OK.'],c:['menu'],go:'Language',p:[104]}
];

Guide(BMLive({
 title:'Blackmagic PYXIS 6K',maker:'Blackmagic Design',intro:'Every button, connector and menu setting of this box-shaped camera, explained from the official manual.',example:'timecode',
 manual:{url:base+'BlackmagicPYXISManual.pdf',name:'Blackmagic PYXIS manual',date:'August 2026',size:'318 MB',offset:0},
 sources:[{n:'Blackmagic PYXIS tech specs (shape and size of the 3D model only)',url}],
 models:[['6k','6K, L-mount'],['6kef','6K, EF'],['6kpl','6K, PL'],['12k','12K, L-mount'],['12kef','12K, EF'],['12kpl','12K, PL']].map(([id,n])=>({id,n,over:{title:'Blackmagic PYXIS '+n}})),
 dist:26,center:[-.6,0,0],floor:-4.9,
 views:{side:{n:'Touchscreen side',az:-22,el:12},lens:{n:'Lens side',az:-68,el:10},rear:{n:'Rear',az:80,el:8},right:{n:'Accessory side',az:155,el:12},top:{n:'From above',az:-20,el:58},under:{n:'Underside',az:-20,el:-52}},
 door:{open:'Open card cover',close:'Close card cover',set:f=>openings(f)},
 groups:[{id:'side',n:'Touchscreen side',zoom:12},{id:'rear',n:'Rear panel',zoom:11},{id:'cards',n:'Card slots',zoom:17,open:1},{id:'front',n:'Lens side',zoom:14},{id:'body',n:'Mounting points',zoom:16}],
 controls,tasks,menus,gaps,build
},{base:'px'}));
}
