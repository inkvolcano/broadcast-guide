/* Blackmagic Pocket Cinema Camera 6K Pro, 6K G2, 4K and Cinema Camera 6K. The four share one body layout.
   Sources: Pocket Cinema Camera manual, March 2025, and Cinema Camera manual, July 2026. Printed page numbers equal PDF page numbers.
   Every page reference is a pair: [Pocket manual, Cinema Camera 6K manual]. A missing half means that camera does not have it. */
{
const PRO=['6kpro'],P6=['6kpro','6kg2'],P4=['4k'],PK=['6kpro','6kg2','4k'],CC=['cc6k'],EVF=['6kpro','6kg2','cc6k'];
const controls=[];
/* C: control. pk and cc are the manual pages; o.pk / o.cc override fields for that family only. */
function C(id,n,g,pk,cc,what,o={}){
 const {pk:a,cc:b,m,...r}=o,base={id,n,g,what,...r};
 if(pk)controls.push({...base,...a,p:[pk].flat(),m:(m||PK).filter(x=>x!='cc6k')});
 if(cc)controls.push({...base,...b,p:[cc].flat(),m:CC});
}
C('screen','Touchscreen','rear',[38,41],[44,46],'Shows the picture and is the main way to change settings. Tap a value at the top to change it.',{pos:[['Tap and hold','Chooses the focus spot, then press the focus button'],['Double tap','Zooms in and out'],['Swipe up or down','Hides or shows all text and meters'],['Swipe left or right','Opens the slate for clip notes']],pk:{warn:'At 35ºC or above the screen may dim itself to stay cool.'},cc:{pos:[['Tap','Chooses where to focus'],['Double tap','Zooms in and out'],['Swipe up or down','Hides or shows all text and meters'],['Swipe right','Opens the slate for clip notes'],['Swipe left from the right edge','Opens the autofocus modes']],use:'The screen tilts up and down.',warn:'At 35ºC or above the screen may dim itself to stay cool.'}});
C('iris','Iris button','rear',39,45,'Sets the lens opening automatically to an average exposure for the shot.',{use:'To set it by hand, turn the settings wheel or tap iris on the screen.'});
C('focus','Focus button','rear',39,[45,50],'Press once to focus automatically. By default it uses the centre of the picture, or the spot you tapped.',{pos:[['Press once','Auto focus'],['Press twice','Moves the focus spot back to the centre']],warn:'Needs a compatible lens, and the lens itself must be set to auto focus.',cc:{pos:[['Press once','Auto focus'],['Press twice','Moves the focus spot back to the centre'],['Press and hold','Pauses continuous autofocus until you let go']]}});
C('hfr','HFR button','rear',39,45,'Switches between the project frame rate and your chosen off speed rate, for slow or fast motion.',{label:'HFR',use:'Set the off speed rate first in the frame rate menu.',warn:'Works only while recording is stopped.'});
C('fzoom','Focus zoom button','rear',40,[45,46],'Enlarges the picture to 1:1 pixels so you can check focus. Press again to go back.',{use:'Pinch to change the zoom and drag to look around.'});
C('menu','Menu button','rear',[40,64],[46,76],'Opens the dashboard with the Record, Monitor, Audio, Setup, Presets and LUTs tabs.');
C('play','Play button','rear',40,46,'Switches to playback. Press again to play the last recorded clip on the screen and the HDMI output.');
C('nd','ND filter buttons','rear',[40,49],0,'Step through the built-in neutral density filters, which cut the light so you can keep a wide lens opening in the sun.',{m:PRO,label:'ND FILTER − +',pos:[['Clear','No filter'],['2 stops','ND 0.6, a quarter of the light'],['4 stops','ND 1.2, one sixteenth of the light'],['6 stops','ND 1.8, one sixty-fourth of the light']]});
C('evf','Electronic viewfinder (optional)','rear',40,46,'The Pocket Cinema Camera Pro EVF. It tilts up 70 degrees and switches the touchscreen off when you look into it.',{m:EVF,use:'Shown lifted off here, so you can see its port. Remove the port cover with a small flat screwdriver, slide the viewfinder in and tighten the thumb screw.'});
C('diopter','Viewfinder focus knob (diopter)','rear',[40,78],[46,91],'Adjusts the viewfinder to your eyesight. It does not change the focus of the shot.',{m:EVF,spec:[['Range','-4 to +4']],use:'Turn on the focus chart in the Monitor menu while you adjust it.'});

C('rec','Record buttons','top',[31,36],[39,43],'Start and stop recording. There is one on top of the grip and one on the front, which is handy when you film yourself.');
C('still','Still button','top',36,43,'Saves one frame to the stills folder on your card or disk. A camera icon confirms it.',{pk:{use:'With Blackmagic RAW you get a RAW frame, also while recording or playing. With ProRes you get one uncompressed CinemaDNG frame.'},cc:{use:'Saves a Blackmagic RAW frame, also while recording or playing.'}});
C('iso','ISO button','top',[36,54,55],[43,66],'Press, then turn the settings wheel to set how sensitive the camera is to light.',{label:'ISO',spec:[['Range','100 to 25,600 in 1/3 stop steps'],['Native ISO','400 and 3,200']],use:'If you can choose between ISO 1,000 and 1,250, close the iris one stop and take 1,250. It uses the higher native ISO and gives a cleaner picture.'});
C('shutter','Shutter button','top',[36,51],[43,62],'Press, then turn the settings wheel to change the shutter angle or speed. The screen also suggests up to three flicker free values.',{label:'S'});
C('wb','White balance button','top',[36,57],[43,68],'Press, then turn the settings wheel to match the colour of the light.',{label:'WB',pos:[['Press','Then choose with the settings wheel'],['Hold for 3 seconds','Auto white balance, measured in the white square in the picture']],use:'Fill the square with a white or grey card.'});
C('wheel','Settings wheel','top',31,40,'Changes the lens iris, or whatever you picked with the ISO, shutter or white balance button.',{pos:[['Turn left','Opens the iris'],['Turn right','Closes the iris'],['Press','Closes the selection menu']],use:'Directions are as seen from behind the camera.'});
C('power','Power switch','top',36,43,'Turns the camera on and off.',{label:'OFF ON',pos:[['Right','On'],['Left','Off']]});
C('led','Status light','top',36,43,'Shines red while the battery charges with the camera switched off. It goes out when the battery is full.');
C('fn','Function buttons 1 to 3','top',[36,85],[43,99],'Three shortcut buttons you can set yourself.',{label:'FUNCTION',pos:[['1 dot','False color (default)'],['2 dots','Display LUT (default)'],['3 dots','Frame guides (default)']],use:'Change them in the Setup menu. A button can recall a value or switch something on and off.'});
C('topmount','Top 1/4-20 mounting point','top',35,42,'Screw thread for a small microphone or another light accessory.',{warn:'Never carry the camera by a handle on this mount. That can break it, and the warranty does not cover it. Use a camera cage for heavier accessories.'});
C('evfport','Viewfinder port','top',36,43,'Connector for the optional electronic viewfinder. Keep the supplied cover on when it is not in use.',{m:EVF});

C('mic','3.5 mm microphone jack','left',33,41,'Stereo microphone or line input. It also accepts LTC timecode on its left channel.',{use:'Feed timecode from a line level output.',warn:'A microphone will sound too quiet if the input is set to line level.'});
C('phones','Headphone jack','left',33,41,'Listen while you record or play back. Plugging in headphones mutes the speaker.',{spec:[['Connector','3.5 mm stereo']]});
C('hdmi','HDMI output','left',[33,34],41,'Sends the picture to a monitor or recorder, with or without text and guides.',{label:'HDMI',spec:[['Connector','Full size HDMI'],['Picture','1080p, 10-bit 4:2:2, HDR supported'],['Audio','2 embedded channels']],pk:{use:'Connected to an ATEM Mini, the switcher can control the camera and start recording.'}});
C('usb','USB-C port','left',[7,34],[8,42],'Records straight to a USB-C flash disk. It also charges the battery while the camera is off, and is used for software updates.',{label:'USB',cc:{what:'Records straight to a USB-C flash disk, charges the battery while the camera is off, and is used for software updates, webcam use and a network adapter.',p:[8,42,97,106]}});
C('dc','12V DC power input','left',[7,34],[7,41],'Input for the supplied power adapter. It locks, so it can’t be pulled out by accident.',{label:'+12V',use:'Line the plug up with the notch at the top and push until it clicks. Pull back the sleeve to take it out.',pk:{spec:[['Voltage','10.8 to 20 V'],['On standby','16 W'],['While charging the battery','30 W']],warn:'Too much voltage from a home-made supply can damage the camera for good. The battery contacts take 6.2 to 10 V at most.'}});
C('xlr','Mini XLR audio input','left',[34,80],[42,92],'Balanced input for professional microphones, line audio or timecode.',{label:'AUDIO IN',spec:[['Phantom power','48 V, switched in the Audio menu'],['Normal XLR','With an XLR to mini XLR adapter cable']],use:'The 6K cameras have two of these and the 4K has one.',cc:{use:'The camera has two of these.'},warn:'Plug the cable in before you turn phantom power on, and turn it off when you no longer need it.'});

C('cfast','CFast 2.0 card slot','cards',[8,9,32],0,'Records to and plays from CFast 2.0 cards, the faster of the two card types.',{use:'Slide the door on the right side towards the back and it springs open. Push the card in until it locks. Push again to eject it.'});
C('sd','SD card slot','cards',[10,11,32],0,'Records to and plays from SD cards.',{spec:[['HD recording','UHS-I or UHS-II'],['Ultra HD, 4K and 6K','Fast UHS-II cards']],use:'The card’s label faces the touchscreen.',warn:'Check that the lock tab on the card is not set to locked.'});
C('cfx','CFexpress card slot','cards',0,[9,40],'Records to and plays from CFexpress Type B cards.',{use:'Slide the door on the right side towards you and it springs open. Push the card in until it locks. Push again to eject it.'});
C('battery','Battery door','cards',[7,37],[7,44],'Push the release towards the lens to open it. Press the door until it clicks to close it.',{pk:{spec:[['6K Pro and 6K G2','NP-F570'],['4K','LP-E6']]},cc:{spec:[['Battery','NP-F570']]}});
C('mount','Bottom 1/4-20 mounting point','cards',37,44,'Screw thread for a tripod or rig. The 6K cameras have two, the 4K has one.',{cc:{what:'Two screw threads for a tripod, rig or accessories.'}});
C('contacts','Battery grip contacts','cards',37,44,'Connects the optional battery grip, so the camera runs from its own battery plus the two in the grip.',{m:EVF});

C('lens','Lens mount','front',[6,32],[6,40],'Takes the lens and lets the camera control focus, iris and stabilization on compatible lenses.',{pk:{spec:[['6K Pro and 6K G2','EF mount'],['4K','Micro Four Thirds mount']]},cc:{spec:[['Mount','L-mount']]},use:'Line up the dots, press the lens flat and turn it clockwise until it clicks. Hold the locking button to take it off.',warn:'Keep the dust cap on when no lens is attached.'});
C('mics','Built-in microphones','front',31,40,'Four microphones that record stereo sound, behind the grilles on both sides of the lens.');
C('tally','Tally light','front',[32,88],[40,103],'Small light that shows when the camera is recording. You can dim it or turn it off in the Setup menu.',{pk:{use:'With an ATEM Mini it also shows when this camera is on air or next.'}});

/* Menus. S(name, place, [Pocket page, Cinema page], what, options, models) */
function menus(cc){
 const S=(n,at,p,what,opts,m)=>p[cc?1:0]?{n,at,what,opts,p:p[cc?1:0],m}:null,Z=(a,b)=>cc?b:a;
 const evf=EVF;
 const tabs=[
 {n:'On screen',p:Z(41,46),items:[
  S('Monitor icon','top left',[41,47],Z('Opens quick switches for zebra, focus assist, frame guides, grids, safe area, false color and screen brightness.','Opens the autofocus modes and quick switches for zebra, focus assist, frame guides, grids, safe area, false color and screen brightness.')),
  S('Autofocus mode','monitor icon, or swipe left from the right edge',[0,48],'How the camera focuses. Single focuses once where you tap, Continuous keeps a spot sharp, Object follows a subject you tap, and Face finds up to three faces.','AF-S (default), AF-C, Object detect, Face detect'),
  S('Focus box colour','on the picture',[0,52],'Tells you how the focus is doing.','Blue: in focus. Yellow: adjusting. White: idle or paused. Red: focus lost'),
  S('Zebra','monitor icon',[41,53],'Draws stripes over areas brighter than the level you choose.','Middle gray, middle gray plus one stop, 75% to 100%'),
  S('Focus assist','monitor icon',[42,53],'Highlights what is in focus. High levels help with faces but can distract on foliage or brick.'),
  S('Frame guides','monitor icon',[43,54],'Shows the edges of another picture shape. Tap the ratio to type your own.',Z('2.35:1, 2.39:1, 2.40:1, 2:1, 1.85:1, 16:9, 14:9, 4:3, 1:1, 4:5, custom','2.35:1, 2.39:1, 2.40:1, 2:1, 1.85:1, 16:9, 14:9, 4:3, 1:1, 4:5, 9:16, custom')),
  S('Grids','monitor icon',[45,56],'Framing aids. Thirds can be combined with one of the others. The horizon lines turn blue when the camera is level.','Thirds, Horizon, Crosshair, Dot'),
  S('Safe area','monitor icon',[47,58],'Marks the part of the picture that viewers will always see.'),
  S('False color','monitor icon',[47,58],'Colours the picture by brightness. Pink suits lighter skin, green suits darker skin, and red means overexposed.'),
  S('Screen brightness','monitor icon',[48,60],'Brightness of the touchscreen.'),
  S('ND indicator','top left',[49,0],'Shows the ND filter in use.','',PRO),
  S('FPS','top bar',[49,60],'Project frame rate, which the HDMI output follows, plus a separate off speed rate. With off speed on, sound is no longer in sync.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Shutter','top bar',[51,62],'Shutter angle or speed. Tap a suggested flicker free value, or double tap the current value to type one. Auto exposure can set it for you.','5 to 360 degrees. Auto: Shutter, Shutter + Iris, Iris + Shutter'),
  S('Iris','top bar',[53,64],'Lens opening on lenses the camera can control.','Manual. Auto: Iris, Iris + Shutter, Shutter + Iris'),
  S('Duration display','top centre',[54,65],'Clip length, red while recording. Tap it to see timecode.'),
  S('ISO','top bar',[54,66],'Sensitivity to light, with presets and a slider.','100 to 25,600'),
  S('White balance and tint','top bar',[57,67],'Matches the colour of the light. AWB measures a white or grey card.','5600K, 3200K, 4000K, 4500K, 6500K, custom. Tint -50 to +50'),
  S('Power','top right',[58,69],'Shows adapter or battery charge. Tap it to switch between percentage and volts. The bar turns red at 20%.'),
  S('LUT icon','top left',[59,70],Z('Appears when a display LUT is active.','White when a display LUT is active, blue when it is also stored in the file.')),
  S('Histogram','bottom left',[59,70],'Spread from shadows (left) to highlights (right). Lights beside it show clipping per colour.'),
  S('Record button','bottom',[59,70],'Tap to start and stop. A flashing ! means frames were dropped because the card is too slow.'),
  S('Storage indicator','bottom',[60,71],Z('Recording time left. It turns red at about 5 minutes and blinks at 2. Hold a card name to record there, or tap to open storage and formatting.','Recording time left. It turns red at about 5 minutes and blinks at 2. Hold a card name to record there, or tap to open the media pool, where the storage icon leads to formatting.')),
  S('Audio meters','bottom right',[61,72],'Levels for channels 1 and 2. Tap to change input, headphone and speaker volume. Keep peaks in the upper green part.'),
  S('Playback controls','after pressing play',[63,75],'Play, skip and loop. Hold a skip button to wind at 2x, then tap for up to 16x.')]},
 {n:'Record',p:Z(64,77),items:[
  S('Codec and quality','page 1',[64,77],Z('File type and how strongly it is compressed.','How strongly Blackmagic RAW is compressed. Ratios keep the data rate steady, Q settings keep quality steady.'),Z('Blackmagic RAW: four constant bitrate and two constant quality settings. ProRes: 422 HQ, 422, 422 LT, 422 Proxy','3:1, 5:1, 8:1, 12:1, Q0, Q1, Q3, Q5')),
  S('Resolution','page 1',[65,78],Z('Picture size. The choices depend on the codec and the camera. With an ATEM Mini the camera changes itself to Blackmagic RAW.','Picture size of the recording.')),
  S('Dynamic range','page 2',[66,79],'Look of the picture. Film keeps the most detail for grading, Video is ready to use.','Film, Extended Video, Video'),
  S('Sensor area','page 2',[66,0],'Uses the whole sensor or only the middle part. The middle part allows faster frame rates but gives a narrower view. For recording sizes below the maximum.','Full, Window'),
  S('Project frame rate','page 2',[67,79],'Frame rate of the finished clip.','23.98, 24, 25, 29.97, 30, 50, 59.94, 60'),
  S('Off speed recording and frame rate','page 2',[67,79],'Lets the sensor run at a different rate, for slow or fast motion.','On, Off, sensor frame rate'),
  S('Preferred media for recording','page 2',[67,80],'Which card or disk is filled first.',Z('CFast, SD, USB, Fullest','CFexpress, USB-C, Fullest')),
  S('Timelapse','page 3',[68,80],'Records one frame at a set interval and saves the result as a single clip.','2 to 10 frames, 1 to 50 seconds, 1 to 10 minutes'),
  S('Detail sharpening','page 3',[69,81],Z('Sharpens ProRes recordings and the HDMI output, for live use. Leave it off if you will edit later. Not available with Blackmagic RAW.','Sharpens the HDMI output only, for live use or an external recorder.'),'Off, Low, Medium, High'),
  S('If card drops frame','page 3',[69,81],'What happens when the card is too slow.','Alert, Stop recording'),
  S('Apply LUT in file','page 3',[69,81],'Opens the Blackmagic RAW clip with your LUT already on. It can still be switched off in editing.','On, Off'),
  S('Record LUT to clip','page 3',[69,0],'Burns the LUT into ProRes recordings for good. Useful when there is no time to grade.','On, Off'),
  S('Vertical recording','page 4',[70,82],'Marks clips as upright or sideways for playback. Auto follows how you hold the camera when recording starts.','Auto, Lock Horizontal, Lock Vertical')]},
 {n:'Monitor',p:Z(71,83),items:[
  S('Clean feed','page 1, per output',[72,84],Z('Removes text and overlays from that output, except the recording light. LUTs stay on.','Removes text and overlays from that output, except the recording light.'),'On, Off'),
  S('Display 3D LUT','page 1, per output',[72,84],'Shows the active LUT on that output.','On, Off'),
  S('Zebra, focus assist, frame guide, grid, safe area guide, false color','page 1, per output',[73,85],'Switches each overlay on or off for that output.','On, Off'),
  S('Status text','page 2, per output',[74,85],'Hides or shows text and meters. Guides and zebra stay visible.','On, Off'),
  S('Anamorphic desqueeze','page 2',[74,86],'Corrects the picture from anamorphic lenses on the outputs and notes the amount in the clip. If a normal lens looks stretched, turn it off.',Z('1.33x, 2x','None, 1.33x, 1.6x, 1.8x, 2x, depending on resolution')),
  S('Display','page 2, LCD and viewfinder',[74,86],'Shows either the histogram and audio meters, or the codec and resolution.','Meters, Codec and resolution'),
  S('Display status text for','page 2, HDMI',[75,87],'Chooses camera values, or reel, scene, take and timecode for a director.','Cinematographer, Director'),
  S('Display upload status','page 2',[0,87],'Shows how uploads to Blackmagic Cloud are going.','On, Off'),
  S('Zebra level','page 3, all outputs',[76,0],'Brightness where the stripes appear.','75% to 100% in 5% steps'),
  S('Highlight zebra','page 3, all outputs',[0,88],'Brightness where the stripes for highlights appear.','75% to 100% in 5% steps'),
  S('Skin tone zebra','page 3, all outputs',[0,88],'A second set of stripes to help expose faces.','18% gray, or one stop over middle gray'),
  S('Focus assist type, color and level','page 3, all outputs',[76,88],'Marks sharp areas with stronger edges or coloured lines.','Peaking, Colored lines. White, red, green, blue, black'),
  S('Frame guides and safe area guide','page 4, all outputs',[77,89],'Shape of the guides and size of the safe area. Most broadcasters ask for 90%.'),
  S('Guide opacity and color','page 4, all outputs',[77,90],'How dark the area outside the guides is, and the guide colour.','25%, 50%, 75%, 100%'),
  S('Grids','page 4, all outputs',[77,90],'Which framing aids are shown.','Thirds, Horizon, Crosshair, Dot'),
  S('Screen brightness','page 5, LCD',[78,90],'Brightness of the touchscreen.'),
  S('Viewfinder brightness','page 5, viewfinder',[78,91],'Brightness of the optional viewfinder.','',evf),
  S('Focus chart','page 5, viewfinder',[78,91],'Test picture for adjusting the viewfinder to your eye.','',evf),
  S('Smooth motion','page 5, viewfinder',[78,91],'Reduces judder in the viewfinder at frame rates up to 30.','On, Off',evf)]},
 {n:'Audio',p:Z(79,91),items:[
  S('Channel 1 and 2 source','page 1',[79,91],'What each channel records. If both use the 3.5 mm jack, both must be line or both mic.','Camera left, right or mono. XLR line or mic. 3.5 mm left, right or mono, line or mic. None'),
  S('Channel level','page 1',[80,92],'Recording level. Keep peaks below 0 dBFS.'),
  S('XLR phantom power','page 1',[80,92],'Sends 48 V to microphones that need it. After turning it off, wait a few minutes before plugging in anything else.','On, Off'),
  S('Audio meters','page 2',[81,93],'VU shows average loudness, PPM holds the peaks.','VU or PPM, at -18 or -20 dBFS'),
  S('Headphone and speaker level','page 2',[81,93],'Volume of the headphone jack and the built-in speaker.')]},
 {n:'Setup',p:Z(81,94),items:cc?[
  S('Name, camera letter, hardware ID','page 1',[0,94],'The camera’s own name, the letter that starts each file name, and its unique number.'),
  S('Language','page 1',[0,94],'Menu language.','13 languages'),
  S('Date and time','page 1',[0,95],'By hand, or automatic over a network.'),
  S('Cloud clip uploads','page 2',[0,96],'Which files go to Blackmagic Cloud when you are signed in.','Proxies only, Originals and proxies'),
  S('Drop frame timecode','page 2',[0,96],'Keeps timecode in step with the clock at 29.97 and 59.94.','On, Off'),
  S('Shutter measurement','page 2',[0,96],'Shows shutter as an angle or a speed.','Shutter angle, Shutter speed'),
  S('Flicker free shutter based on','page 2',[0,97],'Mains frequency where you film.','50Hz, 60Hz'),
  S('Sensitivity measurement','page 2',[0,97],'Shows light sensitivity the cinema way or the broadcast way.','ISO, Gain'),
  S('Use as webcam','page 2',[0,97],'Lets a computer use the camera over USB-C in Teams or Zoom.','On, Off'),
  S('Lens stabilization','page 2',[0,97],'For stabilized lenses without their own switch. Turn it off if you plan to use gyro stabilization in DaVinci Resolve.','On, Off'),
  S('Set function button','page 3',[0,99],'Gives the three top buttons a job. Preset recalls a value, Toggle switches something on and off for the outputs you choose.','Preset, Toggle, then the setting'),
  S('Zoom demand','page 4',[0,100],'Rocker direction, four buttons and speed dial of the optional zoom handle.','Normal, Reverse'),
  S('Focus demand direction','page 5',[0,102],'Wheel direction of the optional focus handle.','Normal, Reverse'),
  S('AF transition speed','page 6',[0,103],'How fast focus moves from one point to the next.','1 (slowest) to max'),
  S('Linear focus and angle','page 6',[0,103],'Makes the focus ring respond the same whether you turn it fast or slow. The angle sets how far you turn from near to far.','On, Off, angle'),
  S('Tally light LED, brightness and color range','page 6',[0,103],'Turns the tally off, dims it or changes its colours.','On, Off. Low, Medium, High. Red, green and yellow, or red and green'),
  S('Auto dim display','page 6',[0,103],'Dims the touchscreen when you don’t use it, to save the battery.'),
  S('Playback','page 6',[0,103],'Plays one clip or all matching clips. Looping follows this too.','Single clip, All clips'),
  S('Stream, platform, server, key, quality','page 7',[0,104],'Streams straight from the camera to the internet or to a local ATEM device.','YouTube RTMP, YouTube SRT (beta), Twitter, Twitch, local devices'),
  S('Stream information, LUT, low latency','page 8',[0,105],'Shows stream details on the outputs, adds a LUT to the stream, or shortens the delay. Low latency off is more stable on a weak connection.','On, Off'),
  S('Import and delete stream settings','page 8',[0,105],'Loads or removes a settings file for an ATEM Streaming Bridge.'),
  S('Network connection and priority','page 9',[0,106],'Network through a USB-C to Ethernet adapter or a phone, and which one is used first.','DHCP, Static IP'),
  S('Remote control','page 10',[0,107],'Lets the Blackmagic Camera app control or only watch the camera. Needs a password, and a certificate when used over a network.','On, Off. Control and monitor, Monitor'),
  S('Bluetooth','page 11',[0,108],'Wireless control from an iPad, up to 30 feet. Turn it off when you don’t use it, for security.','On, Off, disconnect, clear paired devices'),
  S('Factory reset','page 12',[0,112],'Erases all settings, LUTs and presets. Export presets first and recalibrate the motion sensor afterwards.'),
  S('Motion sensor calibration','page 12',[0,113],'Resets the horizon meter. Keep the camera still for about five seconds.'),
  S('Pixel recalibration','page 12',[0,113],'Repairs bright dots in the picture. Put the lens cap on first. Takes about a minute.'),
  S('LCD white balance calibration','page 12',[0,113],'Adjusts the touchscreen until two grey patches look neutral.')]
 :[
  S('Date and time, language','page 1',[82],'Clock and menu language.','13 languages'),
  S('Shutter measurement','page 1',[83],'Shows shutter as an angle or a speed.','Shutter angle, Shutter speed'),
  S('Flicker free shutter based on','page 1',[83],'Mains frequency where you film.','50Hz, 60Hz'),
  S('Drop frame timecode','page 1',[83],'Keeps timecode in step with the clock at 29.97 and 59.94.','On, Off'),
  S('Lens stabilization','page 1',[84],'For stabilized lenses without their own switch. Turn it off if you plan to use gyro stabilization in DaVinci Resolve.','On, Off',P4),
  S('Display ND filter as','page 1',[84],'How the ND filter is written on screen.','Number, Stop, Fraction',PRO),
  S('Set function button','page 2',[85],'Gives the three top buttons a job. Preset recalls a value, Toggle switches something on and off for the outputs you choose.','Preset, or toggle: clean feed, display LUT, frame guides, focus assist, false color, zebra, grid, safe area guide, off speed recording, color bars, record, none'),
  S('Zoom demand','page 3',[86],'Rocker direction, four buttons and speed dial of the optional zoom handle.','Normal, Reverse',P6),
  S('Focus demand direction','page 4',[87],'Wheel direction of the optional focus handle.','Normal, Reverse',P6),
  S('Tally light LED and brightness','page 5 (page 3 on the 4K)',[88],'Turns the tally light off or dims it.','On, Off. Low, Medium, High'),
  S('Auto dim display','page 5 (page 3 on the 4K)',[88],'Dims the touchscreen when you don’t use it, to save the battery.','10, 5 or 1 minute'),
  S('Hardware ID, software','page 5 (page 3 on the 4K)',[88],'The camera’s unique number and its software version.'),
  S('Playback','page 5 (page 3 on the 4K)',[88],'Plays one clip or all matching clips. Looping follows this too.','Single clip, All clips'),
  S('Bluetooth','page 6 (page 4 on the 4K)',[89],'Wireless control from an iPad, up to 30 feet. Turn it off when you don’t use it, for security.','On, Off, disconnect, clear paired devices'),
  S('Factory reset','page 7 (page 5 on the 4K)',[92],'Erases all settings, LUTs and presets. Export presets first and recalibrate the motion sensor afterwards.'),
  S('Motion sensor calibration','page 7 (page 5 on the 4K)',[93],'Resets the horizon meter. Keep the camera still for about five seconds.'),
  S('Pixel recalibration','page 7 (page 5 on the 4K)',[93],'Repairs bright dots in the picture. Put the lens cap on first. Takes about a minute.'),
  S('LCD white balance calibration','page 7 (page 5 on the 4K)',[94],'Adjusts the touchscreen until two grey patches look neutral.')]},
 {n:'Presets',p:Z(94,114),items:[
  S('Add, load and update','bottom buttons',[95,115],'Saves all current settings under a name, brings them back, or overwrites them. There is room for 12.'),
  S('Manage','bottom buttons',[96,116],'Copies presets to and from a card or USB-C disk, for example to set up several cameras the same way.','Import, Export'),
  S('Delete','bottom buttons',[96,117],'Removes the selected preset.')]},
 {n:'LUTs',p:Z(96,117),items:[
  S('Load','bottom buttons',[98,119],'Makes a look active. Turn on Display 3D LUT in the Monitor menu to see it.','Film to Extended Video, Rec 2020 HLG, Rec 2020 PQ, Video, or your own'),
  S('Manage','bottom buttons',[98,118],'Copies LUTs to and from a card or USB-C disk. Up to 10 files in .cube format with 17 or 33 points.','Import, Export'),
  S('Delete','bottom buttons',[98,119],'Removes the selected LUT.')]},
 {n:'Slate',p:Z(99,120),what:Z('Swipe left or right on the main picture to open the slate. In standby the notes go with the next clip, in playback with the clip you are watching.','Swipe right on the main picture to open the slate. In standby the notes go with the next clip, in playback with the clip you are watching.'),items:[
  S('Reel, scene and shot type','Clip',[100,121],'Reel numbers count up by themselves. A letter after the scene number marks the shot.','Scene 1 to 9999. WS, MS, MCU, CU, BCU, ECU'),
  S('Take','Clip',[101,122],'Take number, by hand or automatic with A. It returns to 1 when the scene or shot changes.','P/U, VFX, SER'),
  S('Good take','Clip',[102,123],'Marks a clip as a good one: the last recorded clip, or the one you are playing.'),
  S('Interior or exterior, day or night','Clip',[102,123],'Labels where and when the scene plays.'),
  S('Project name, camera, director, operator','Project',[102,124],'Notes that stay the same for the whole project. Reset project data clears them.'),
  S('Lens data','Lens data',[103,124],'Lens type, iris, focal length, distance and filter. Many lenses fill this in themselves.')]}];
 return {title:'Touchscreen and menus',intro:'Tap a value on the picture to change it, or press the menu button for the dashboard. Each dashboard tab has several pages: tap the arrows or swipe.',tabs:tabs.map(t=>({...t,items:t.items.filter(Boolean)}))};
}
const gapsPk=[
 'On the 3D model the rubber port covers are left off, and the card slots behind the door are drawn from a small line drawing, so their exact depth and spacing are not confirmed. The viewfinder port is shown with its cover on, because the manual does not show the connector itself.',
 'The manual says the Setup tab has four pages (page 81), but it describes seven for the 6K cameras and five for the 4K. This guide follows the detailed descriptions.',
 'It shows the tally light states only as pictures (page 88), so this guide does not name the colours.',
 'The battery grips, camera control from an ATEM Mini and editing in DaVinci Resolve are in the manual, but not in this guide.'];
const gapsCc=[
 'On the 3D model the rubber port covers are left off, and the card slots behind the door are drawn from a small line drawing, so their exact depth and spacing are not confirmed. The viewfinder port is shown with its cover on, because the manual does not show the connector itself.',
 'The manual does not give the voltage range of the 12V DC input.',
 'It tells you to swipe right for the slate on page 120, and left or right on page 127. Swiping left from the edge opens autofocus (page 47).',
 'The media pool, cloud storage, network file access, battery grip and editing in DaVinci Resolve are in the manual, but not in this guide.'];

/* 3D model. 1 unit = 18 mm. Overall size from the maker's dimension drawings: 6K Pro and 6K G2 180 x 123 x 112 mm, 4K 178 x 97 x 86 mm,
   Cinema Camera 6K 180 x 122 x 94 mm. Everything else is measured from the maker's line drawings and square-on photos.
   +z is the back with the touchscreen, the lens points to -z, the hand grip is at +x. y=0 is half the overall height. */
const M={
 // bot/hi: lowest and highest point. zr, fw, gf: back, front wall and grip front at y=0. lens: centre height and front of the lens housing.
 k6:{bot:-3.36,hi:3.42,zr:1.27,fw:-1.18,gf:-2.72,base:2.72,left:.062,lensY:.06,front:-3.8,dz:0},
 cc:{bot:-3.33,hi:3.39,zr:1.27,fw:-.98,gf:-2.55,base:2.69,left:.062,lensY:.05,front:-2.5,dz:.22},
 k4:{bot:-2.64,hi:2.69,zr:1.5,fw:-.62,gf:-2.42,base:2.5,left:.03,lensY:-.03,front:-1.85,dz:0}};
const LEAN=.081; // the back, grip and connector side lean forward by this much per unit of height

function build(k,id){
 const T=k.T,four=id=='4k',cc=id=='cc6k',c=four?M.k4:cc?M.cc:M.k6,lx=four?-1.17:-1.1,PI=Math.PI,q=PI/2;
 const body=k.mat('#0b0c0d',{roughness:.46,metalness:0}),dark='#08090a',ink='#e9eceb',btnM='#0f1011',st=k.mat('#9ea5a8',{metalness:.85,roughness:.28}),gold=k.mat('#b98f35',{metalness:.8,roughness:.3});
 const lerp=(a,b,t)=>a+(b-a)*t,clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)};
 // patterns: ribbed rubber and punched microphone metal
 const pattern=(n,draw)=>{const e=document.createElement('canvas');e.width=e.height=n;draw(e.getContext('2d'),n);const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const ribs=pattern(128,(g,n)=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=.5+.5*Math.sin((x+y)/n*2*PI*2),b=Math.round(4+Math.pow(v,1.5)*22);g.fillStyle=`rgb(${b},${b+1},${b+2})`;g.fillRect(x,y,1,1)}});
 const holes=pattern(32,(g,n)=>{g.fillStyle=four?'#6d7477':'#1d2022';g.fillRect(0,0,n,n);g.fillStyle='#000';for(const [x,y]of[[8,8],[24,24]]){g.beginPath();g.arc(x,y,5.6,0,7);g.fill()}});
 const rubM=new T.MeshStandardMaterial({map:ribs,bumpMap:ribs,bumpScale:.02,roughness:.85,metalness:0,color:'#c8cccd'}),holeM=new T.MeshStandardMaterial({map:holes,roughness:.6,metalness:four?.6:.2});
 /* surface from a function f(i,j) => [x,y,z], smooth shaded; uv in units so patterns keep their size */
 const surf=(n,m,f,mat,uv,flip)=>{const v=[],t=[],ix=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){v.push(...f(i,j));t.push(...(uv?uv(i,j):[0,0]))}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;flip?ix.push(a,b,a+1,b,b+1,a+1):ix.push(a,a+1,b,b,a+1,b+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(t,2));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;return o};
 // flat panel with a pattern, outline in units
 const panel=(pts,d,mat,s)=>{const o=k.plate(pts,d,'#0e1011',.02);const h=k.shape(pts),g=new T.ShapeGeometry(h);const p=g.attributes.position,u=[];for(let i=0;i<p.count;i++)u.push(p.getX(i)*Math.abs(s),p.getY(i)*s);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));const w=new T.Group;w.add(o);k.put(w,new T.Mesh(g,mat),0,0,d+.004);return w};

 /* Body: outline seen from above, stacked upwards. The top is a curved surface that drops towards the grip. */
 const corners=[[-5,c.zr,.45],[5,c.zr,.6],[5,c.gf+1.35,1.3],[4.1,c.gf,1.05],[2.5,c.gf+.06,.65],[2.32,c.fw,.35],[-5,c.fw,.8]];
 const line=[];corners.forEach((p,i)=>{const a=corners.at(i-1),b=corners[(i+1)%corners.length],cut=(o)=>{const l=Math.hypot(o[0]-p[0],o[1]-p[1]),d=Math.min(p[2],l*.48);return[p[0]+(o[0]-p[0])*d/l,p[1]+(o[1]-p[1])*d/l]},s=cut(a),e=cut(b);
  if(line.length){const L=line.at(-1);for(let n=1;n<16;n++)line.push([lerp(L[0],s[0],n/16),lerp(L[1],s[1],n/16)])}
  for(let n=0;n<=12;n++){const t=n/12,m=(1-t)**2,w=2*t*(1-t),r=t*t;line.push([m*s[0]+w*p[0]+r*e[0],m*s[1]+w*p[1]+r*e[1]])}});
 {const L=line.at(-1),s=line[0];for(let n=1;n<16;n++)line.push([lerp(L[0],s[0],n/16),lerp(L[1],s[1],n/16)])}
 const N=line.length,nor=line.map((p,i)=>{const a=line[(i+N-1)%N],b=line[(i+1)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]});
 const out=nor[Math.floor(20)][1]>0?1:-1; // the first long edge is the back, which faces +z
 const top=(x,z)=>c.base-(x>.6?.0235*(x-.6)**2:0)-(x<-2.9?c.left*(x+2.9)**2:0)-(z<-.5+c.dz?(four?.15:.156)*(z+.5-c.dz)**2:0);
 const notch=(z,y)=>z<c.fw-.6?ease((c.fw-.6-z)/1.2)*(-.16*Math.exp(-(((y-c.base+.95)/.35)**2))+.1*Math.exp(-(((y-c.base+1.75)/.45)**2))):0;
 const at=(i,y,off)=>{const p=line[i%N],n=nor[i%N],x=p[0]+n[0]*off*out,z=p[1]+n[1]*off*out;return[x,y,z-LEAN*y+notch(z,y)]};
 const prof=[];for(let n=0;n<=5;n++){const a=n/5*q;prof.push([-.28*(1-Math.sin(a)),0,.28*(1-Math.cos(a))])}for(let n=1;n<14;n++)prof.push([0,n/14,0]);for(let n=0;n<=7;n++){const a=n/7*q;prof.push([-.42*(1-Math.cos(a)),1,-.42*(1-Math.sin(a))])}
 k.scene.add(surf(prof.length-1,N,(i,j)=>{const [d,v,e]=prof[i],p=line[j%N],n=nor[j%N],y=lerp(c.bot+.28,top(p[0]+n[0]*d*out,p[1]+n[1]*d*out)-.42,v)+(v==0?e-.28:v==1?e+.42:0);return at(j,y,d)},body,null,out<0));
 {const cap=(sg)=>{const ins=line.map((p,i)=>{const d=sg>0?-.42:-.28;return[p[0]+nor[i][0]*d*out,p[1]+nor[i][1]*d*out]}),xs=ins.map(p=>p[0]),x0=Math.min(...xs),x1=Math.max(...xs),m=14,
   span=x=>{let a=1e9,b=-1e9;for(let i=0;i<N;i++){const p=ins[i],r=ins[(i+1)%N];if((p[0]-x)*(r[0]-x)<=0&&p[0]!=r[0]){const z=lerp(p[1],r[1],(x-p[0])/(r[0]-p[0]));a=Math.min(a,z);b=Math.max(b,z)}}return[a,b]},col=[];
   const sx=[...xs,...Array.from({length:60},(_,i)=>lerp(x0,x1,i/59))].map(x=>Math.max(x0+.001,Math.min(x1-.001,x))).sort((a,b)=>a-b).filter((x,i,a)=>!i||x-a[i-1]>.0015);for(const x of sx)col.push([x]);const n=col.length-1;col.forEach(o=>o.push(...span(o[0])));
   return surf(n,m,(i,j)=>{const [x,a,b]=col[i],z=lerp(b,a,j/m),y=sg>0?top(x,z):c.bot;return[x,y,z-LEAN*y+notch(z,y)]},body,null,sg>0)};k.scene.add(cap(1),cap(-1))}
 // rubber that wraps the grip
 const wrap=(ok,y0,y1)=>{const ids=[];for(let i=0;i<2*N&&ids.length<N;i++){if(ok(...line[i%N]))ids.push(i);else if(ids.length)break}let s=0;const len=ids.map((i,n)=>n?s+=Math.hypot(line[i%N][0]-line[ids[n-1]%N][0],line[i%N][1]-line[ids[n-1]%N][1]):0),H=24;
  const mk=(off,in_,mat)=>surf(H,ids.length-1,(a,b)=>{const e=Math.min(len[b],s-len[b]),R=.34,cut=e<R?R-Math.sqrt(R*R-(R-e)**2):0;return at(ids[b],lerp(y0+in_+cut,y1-in_-cut,a/H),off)},mat,(a,b)=>[len[b]*1.5,lerp(y0,y1,a/H)*2.6],out<0);k.scene.add(mk(.012,0,k.mat('#060707')),mk(.035,.06,rubM))};
 const ry1=c.base-(four?1.18:1.31),ry0=c.bot+(four?.42:.48);
 wrap((x,z)=>x>4.52&&z>c.zr-1.12&&x>0,ry0,ry1);wrap((x,z)=>x>2.33&&z<(four?-.55:-.72+c.dz)&&!(x<2.5&&z>c.fw-.35),ry0,ry1);

 // working planes. R: back, F: front wall, G: grip front, all leaning like the real body. W: connector side, E: card side, D: underside
 const lean=k.group(null,0,0,0);lean.rotation.x=-LEAN;const R=k.face(lean,'left',0,0,c.zr),F=k.face(lean,'right',0,0,c.fw),G=k.face(lean,'right',0,0,c.gf),W=k.face(null,'front',-5),E=k.face(null,'rear',5),D=k.face(null,'bottom',0,c.bot);
 const add=(f,i,o,x,y,z,p={})=>k.part(i,k.put(f,o,x,y,z),p),lab=(f,t,x,y,z,h=.13,r=0)=>{const o=k.text(t,{h,color:ink});o.rotation.z=r;return k.put(f,o,x,y,z)};
 // put something on the curved top. Seen from behind the camera, text reads upright
 const onTop=(o,x,z,up=0)=>{const zz=z+LEAN*top(x,z),e=.05,n=new T.Vector3(-(top(x+e,zz)-top(x-e,zz))/(2*e),1,-(top(x,zz+e)-top(x,zz-e))/(2*e)).normalize(),X=new T.Vector3(1,0,0).addScaledVector(n,-n.x).normalize(),Y=new T.Vector3().crossVectors(n,X),g=new T.Group;g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,n));g.position.set(x,top(x,zz),z).addScaledVector(n,up);g.add(o);k.scene.add(g);return o};

 /* Back: touchscreen, rubber, buttons */
 const hud=(g,w,h)=>{
  const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#0d2530');l.addColorStop(.55,'#24505a');l.addColorStop(.56,'#1b2a22');l.addColorStop(1,'#0b120f');g.fillStyle=l;g.fillRect(0,0,w,h);
  g.fillStyle='#06141a';g.beginPath();g.moveTo(0,h*.56);g.lineTo(w*.25,h*.33);g.lineTo(w*.42,h*.5);g.lineTo(w*.66,h*.26);g.lineTo(w,h*.56);g.fill();g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,w,h*.15);g.fillRect(0,h*.84,w,h*.16);
  const t=(s,x,y,z,a='center',col='#fff')=>{g.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;g.textAlign=a;g.fillStyle=col;g.fillText(s,x,y)};
  g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(w*.02,h*.045,w*.045,h*.05);[['FPS','24',.13],['SHUTTER','180°',.22],['IRIS','f4.0',.32],['ISO','400',.67],['WB','5600K',.77],['TINT','10',.86]].forEach(([a,b,x])=>{t(a,x*w,h*.045,17,'center','#9fb4bb');t(b,x*w,h*.12,34)});
  t('00:00:00:00',w*.5,h*.105,44);t('100%',w*.985,h*.095,24,'right');g.fillStyle='#8fa2a8';for(let i=0;i<60;i++){const v=Math.exp(-((i-22)**2)/140)*.09+Math.exp(-((i-44)**2)/40)*.05;g.fillRect(w*.02+i*3,h*.97-v*h,3,v*h)}
  g.fillStyle='#9aa3a6';g.beginPath();g.arc(w*.31,h*.915,h*.045,0,7);g.fill();t(cc?'CFEXPRESS':'CFAST',w*.45,h*.9,20,'center','#4fb3ff');t('42 MIN',w*.45,h*.965,28);t(cc?'USB-C':'SD',w*.62,h*.9,20,'center','#9fb4bb');t('NO MEDIA',w*.62,h*.965,24,'center','#9fb4bb');
  for(const i of[0,1]){g.fillStyle='#26343a';g.fillRect(w*.76,h*(.89+i*.045),w*.22,h*.022);g.fillStyle='#45c46b';g.fillRect(w*.76,h*(.89+i*.045),w*(.12-i*.02),h*.022)}};
 let tilt=null;
 if(four){ // fixed 5-inch screen in a raised frame
  k.put(R,k.rbox(7.4,4.35,.2,.55,body,.08),-.83,-.05,0);k.put(R,k.rbox(7.0,3.98,.03,.35,'#050606'),-.83,-.05,.19);k.put(R,k.rbox(6.75,3.78,.03,.12,k.mat('#020303',{roughness:.15})),-.83,-.06,.21);
  add(R,'screen',k.screen(6.23,3.5,1040,hud),-.83,-.07,.25,{az:0,el:.05,zoom:12});
 }else{ // tilting screen: an arm hinged at the bottom of the body carries the panel
  k.put(R,k.rbox(7.35,5.15,.03,.4,'#060707'),-.93,-.72,-.005);for(const x of[-4.2,2.35])k.put(R,k.screw(.09),x,-2.6,.03);
  const arm=k.group(R,-.93,-3.02,.12),pan=k.group(arm,0,2.25,.06);for(const x of[-1.7,1.7]){k.put(arm,k.rbox(.5,2.2,.07,.08,'#1a1c1e'),x,1.08,0);const h=k.cyl(.11,1,st);h.rotation.y=q;k.put(arm,h,x-.5,0,0)}k.put(arm,k.rbox(3.4,.5,.06,.08,'#1a1c1e'),0,1.95,0);
  const py=.13;k.put(pan,k.rbox(7.52,5.22,.42,.38,body,.14),0,py,.02);
  for(const x of[-1,1])for(const y of[1.85,-1.7])k.put(pan,k.rbox(.24,.72,.26,.1,'#0c0d0e'),x*3.8,py+y,.1);
  const f=k.rbox(6.72,4.0,.03,.1,k.mat('#020303',{roughness:.15}));k.put(pan,f,-.17,py+.05,.425);k.part('screen',k.put(pan,k.screen(6.35,3.6,1040,hud),-.17,py+.05,.46),{az:0,el:.05,zoom:12});
  k.put(pan,k.box(6.5,.02,.02,'#33383b'),0,py-2.35,.44);
  tilt=f=>{arm.rotation.x=lerp(.032,.36,f);pan.rotation.x=lerp(-.066,-.95,f)}; tilt(0);
 }
 // ribbed panel beside the screen, cut around the button column
 {const P=four?[[3.25,2.0],[3.95,2.0],[4.3,1.0],[4.4,.95],[4.4,-2.25],[3.2,-2.25],[3.22,-1.95],[3.75,-1.72],[3.85,-1.3],[3.85,-.05],[3.7,.25],[3.15,.55],[3.1,1.75]]:[[3.09,2.18],[4.02,2.24],[4.4,1.28],[4.42,1.2],[4.42,-2.86],[3.22,-2.86],[3.2,-2.24],[3.62,-1.76],[3.93,-1.4],[3.93,0],[3.7,.3],[3.1,.66],[2.97,1.8]];k.put(R,panel(P,.035,rubM,-2.4),0,0,0);
  k.put(R,k.rbox(.68,1.02,.05,.1,dark),four?3.57:3.68,four?.95:.95,.02);k.put(R,k.rbox(.74,1.78,.04,.12,'#0c0d0e'),four?3.31:3.42,four?-.79:-.85,0)}
 const m=ink,bt=(i,x,y,draw)=>{const b=k.btn(.53,.32,'',{d:.09,m:btnM,r:.06}),g=k.put(b,new T.Group,0,0,.093);draw(g);add(R,i,b,x,y,.05,{press:1,az:0,zoom:7})};
 const bx=four?3.57:3.68,b2=four?3.31:3.42,Y=four?[1.15,.75,-.14,-.57,-1.0,-1.43]:[1.16,.74,-.21,-.64,-1.06,-1.49];
 bt('iris',bx,Y[0],g=>{g.add(k.ring(.1,.088,.006,m));for(let i=0;i<6;i++){const a=i*PI/3,o=k.box(.014,.085,.006,m);o.rotation.z=a+.5;k.put(g,o,Math.cos(a)*.058,Math.sin(a)*.058,0)}});
 bt('focus',bx,Y[1],g=>{for(let i=0;i<4;i++){const a=i*q,s=new T.Shape;s.absarc(0,0,.1,a+.25,a+q-.25);s.absarc(0,0,.084,a+q-.25,a+.25,true);g.add(k.ext(s,.006,m,0))}g.add(k.box(.09,.016,.006,m),k.box(.016,.09,.006,m))});
 bt('hfr',b2,Y[2],g=>g.add(k.text('HFR',{h:.13})));
 bt('fzoom',b2,Y[3],g=>{k.put(g,k.ring(.08,.064,.006,m),-.02,.02,0);const o=k.box(.025,.09,.006,m);o.rotation.z=.78;k.put(g,o,.065,-.065,0);k.put(g,k.box(.07,.016,.006,m),-.02,.02,0);k.put(g,k.box(.016,.07,.006,m),-.02,.02,0)});
 bt('menu',b2,Y[4],g=>{for(const i of[-1,0,1])k.put(g,k.box(.14,.018,.006,m),0,i*.05,0)});
 bt('play',b2,Y[5],g=>g.add(k.plate([[-.05,-.065],[.075,0],[-.05,.065]],.006,m,0)));
 if(id=='6kpro'){k.put(R,k.rbox(1.42,.38,.04,.12,dark),1.81,2.28,.0);lab(R,'ND FILTER',.72,2.27,.02,.11);k.put(R,k.rbox(.06,.26,.08,.02,btnM),1.81,2.28,.02);for(const [t,x]of[['−',1.46],['+',2.17]])add(R,'nd',k.btn(.54,.26,t,{d:.09,h:.2,m:btnM}),x,2.28,.03,{press:1,zoom:8,az:0})}

 /* Top: controls on the curved surface */
 const pz=four?.24:-.03+c.dz,pad=(w,h)=>k.rbox(w,h,.03,.14,dark);
 onTop(pad(3.3,.62),2.42,pz,-.012);
 const tb=(i,x,z,r,t,draw)=>{const g=new T.Group;g.add(k.ring(r+.045,r+.01,.02,dark),k.cyl(r,.1,btnM,{top:r*.93}));if(t)k.put(g,k.text(t,{h:.12}),0,0,.104);draw?.(k.put(g,new T.Group,0,0,.103));onTop(k.part(i,g,{press:1,zoom:8}),x,z)};
 const P=four?{rec:[3.24,-2.1],still:[4.12,-1.75],iso:[3.1,-1.36],shutter:[3.65,-1.18],wb:[4.14,-.92]}:{rec:[3.3,-2.38+c.dz],still:[4.15,-1.98+c.dz],iso:[3.16,-1.6+c.dz],shutter:[3.72,-1.41+c.dz],wb:[4.2,-1.16+c.dz]};
 tb('rec',...P.rec,.27,'',g=>g.add(k.ring(.15,.115,.008,'#a4110d')));
 tb('still',...P.still,.17,'',g=>{g.add(k.frame(.19,.13,.006,.018,.03,m),k.ring(.036,.02,.006,m));k.put(g,k.box(.06,.03,.006,m),0,.07,0)});
 tb('iso',...P.iso,.19,'ISO');tb('shutter',...P.shutter,.19,'S');tb('wb',...P.wb,.19,'WB');
 {const g=new T.Group;g.add(k.rbox(.66,.36,.02,.05,'#020202'));k.put(g,k.rbox(.3,.3,.07,.04,'#33383b'),.13,0,.01);for(let i=0;i<4;i++)k.put(g,k.box(.022,.24,.03,'#6d7476'),.04+i*.06,0,.075);onTop(k.part('power',g,{zoom:7}),four?1.1:1.13,pz,.01)}
 onTop(k.text('OFF  ON',{h:.1,color:ink}),four?1.1:1.13,pz-.42,.012);
 onTop(k.part('led',k.rbox(.26,.09,.03,.03,k.mat('#7a0a08',{emissive:'#3a0503'})),{zoom:6}),four?1.74:1.81,pz,.012);
 (four?[2.26,2.93,3.6]:[2.35,3.0,3.67]).forEach((x,i)=>{const b=k.btn(.56,.36,'',{d:.1,m:btnM});for(let j=0;j<=i;j++)k.put(b,k.cyl(.026,.006,ink,{seg:14}),(j-i/2)*.1,0,.104);onTop(k.part('fn',b,{press:1,zoom:8}),x,pz,.01)});
 {onTop(k.text('FUNCTION',{h:.1,color:ink}),four?2.93:3.0,pz-.42,.012);for(const s of[-1,1])onTop(k.box(.42,.012,.004,ink),(four?2.93:3.0)+s*.62,pz-.42,.012)}
 for(const x of four?[4.42,-3.97]:[4.5,-3.85]){const g=new T.Group;g.add(k.rbox(.62,1.12,.06,.22,'#050606'));k.put(g,k.rbox(.34,1.0,.1,.1,'#25282a'),x>0?.05:-.05,0,.03);onTop(g,x,four?.5:.28+c.dz*.6,-.03)}
 if(four){for(const x of[.6,.98])onTop(k.rbox(.22,.09,.02,.03,'#020202'),x,.95)}

 /* Lens housing: front-view outline stacked from back to front */
 const half=four?[[0,2.42],[1.3,2.42],[1.5,2.3],[2.4,1.05],[2.5,.8],[2.5,-.85],[2.4,-1.1],[1.55,-2.28],[1.3,-2.4],[0,-2.4]]:[[0,c.hi],[.72,c.hi],[1.02,c.hi-.2],[1.35,c.hi-.6],[1.93,1.9],[2.2,1.0],[2.32,0],[2.22,-1],[1.86,-1.85],[1.5,-2.35],[1.2,-2.46],[0,-2.46]];
 const full=[...half,...half.slice(1,-1).reverse().map(([x,y])=>[-x,y])],HV=four?new T.CatmullRomCurve3(full.map(([x,y])=>new T.Vector3(x,y,0)),true,'catmullrom',.12):new T.CatmullRomCurve3(full.map(([x,y])=>new T.Vector3(x,y,0)),true,'catmullrom',.5),hp=HV.getSpacedPoints(120).slice(0,120);
 // [z, width factor, how far the top drops, inset]
 const ring=four?[[1.0,1.0,.5,.5],[.6,1.02,.12,.1],[.1,1.05,-.1,0],[-.55,1.07,-.12,0],[-.75,1.06,-.1,0],[-1.45,.93,.1,.03],[-1.72,.89,.14,.06],[-1.85,.87,.2,.12]]:cc?[[1.28,1.0,1.2,.5],[1.1,1.02,.62,.05],[.5,1.02,.3,0],[-.3,1.03,.04,0],[-1.0,1.04,0,0],[-1.6,1.03,.02,0],[-2.2,1.0,.26,0],[-2.42,.99,.36,.05],[-2.5,.98,.42,.12]]:[[1.28,1.0,1.2,.5],[1.1,1.02,.62,.05],[.5,1.02,.32,0],[-.6,1.05,.1,0],[-1.6,1.08,.0,0],[-2.6,1.06,0,0],[-3.3,1.02,.2,0],[-3.7,1.0,.38,.05],[-3.8,.99,.46,.13]];
 const hz=(i,j)=>{const [z,w,d,s]=ring[i],p=hp[j%120],l=Math.hypot(p.x,p.y)||1,f=1-s/l;return[lx+p.x*w*f*(four?1:1+.36*ease((p.y-1.9)/.8)*ease((z+.9)/1.3)),p.y*f-d*ease((p.y-1)/1.8),z]};
 k.scene.add(surf(ring.length-1,120,hz,body,null,false));{const i=ring.length-1,e=k.shape(hp.map((p,j)=>{const a=hz(i,j);return[-(a[0]-lx),a[1]]}));const o=new T.Mesh(new T.ShapeGeometry(e),body);o.receiveShadow=true;const g=k.face(null,'right',lx,0,ring[i][0]);g.add(o)}
 // surface height of the housing top at a depth z, to seat covers on it
 const hy=z=>{for(let i=0;i<ring.length-1;i++){const a=ring[i],b=ring[i+1];if(z<=a[0]&&z>=b[0]){const t=(a[0]-z)/(a[0]-b[0]);return (four?2.42:c.hi)-lerp(a[2],b[2],t)}}return c.hi},
  seat=(o,z,l,up=0)=>{const a=hy(z+l/2),b=hy(z-l/2),g=new T.Group;g.rotation.x=-q-Math.atan2(a-b,l);g.position.set(lx,(a+b)/2+up,z);g.add(o);k.scene.add(g);return o};
 // cooling vents on both flanks
 for(const s of[-1,1])for(let i=0;i<(four?6:cc?6:8);i++){const t=k.rbox(four?.7:1.0,.12,.09,.03,'#000000'),g=new T.Group;
  const z=four?-.25-i*.17:(cc?-.45:-1.35)-i*(cc?.2:.2);g.position.set(lx+s*(four?1.98-(i*.03):1.5),four?1.62:2.52-(cc?i*.02:0),z);g.rotation.set(0,0,s*(four?-.94:-.95));const o=new T.Group;o.rotation.x=-q;o.add(t);g.add(o);k.scene.add(g);const r=k.rbox(four?.7:1.0,.05,.15,.02,'#33383b');o.add(r);r.position.y=.085}
 // top mount
 {const g=new T.Group;if(four){g.add(k.rbox(1.35,.78,.3,.25,'#0c0d0e'))}else g.add(k.plate([[-.62,.75],[.62,.75],[.8,.6],[.62,-.75],[-.62,-.75],[-.8,.6]],.05,'#0c0d0e'));const zt=four?.3:.05;k.put(g,k.ring(.31,.19,.05,st),0,0,zt);for(let i=0;i<4;i++)k.put(g,k.ring(.19,.165,.012,'#4d5356'),0,0,zt+.01+i*.01);k.put(g,k.cyl(.17,.005,'#000000'),0,0,zt+.002);if(four){k.part('topmount',g,{zoom:8});seat(g,.29,.9,-.02)}else{k.part('topmount',g,{zoom:8});seat(g,cc?-1.62:-2.42,.9,0)}}
 if(!four){ // viewfinder port with its cover on, and the viewfinder lifted off above it
  const vz=cc?.35:.2;const g=new T.Group;k.put(g,k.plate([[-.95,-.78],[.95,-.78],[.88,.85],[.7,.98],[-.7,.98],[-.88,.85]],.1,'#0f1011'),0,0,.0);k.put(g,k.cyl(.33,.03,'#33383b'),0,.1,.09);k.put(g,k.ring(.35,.32,.025,'#000000'),0,.1,.09);k.put(g,k.rbox(.5,.07,.012,.02,'#000000'),0,.1,.122);k.part('evfport',g,{zoom:9});seat(g,vz-.35,1.6,-.07);
  // EVF, 65 x 40 x 48 mm. s runs from the eyecup (0) to the nose (3.6)
  const V=k.group(null,lx,c.hi+2.0,2.75),ho=(tw,w,bw,t,b)=>{const m=lerp(t,b,.62),h=Math.min(.12,(t-b)*.1);return[[tw,t],[w,m+h],[w,m-h],[bw,b],[-bw,b],[-w,m-h],[-w,m+h],[-tw,t]]};
  const sec=(a,sm)=>new T.CatmullRomCurve3(a.map(([x,y])=>new T.Vector3(x,y,0)),true,'catmullrom',sm).getSpacedPoints(64),shell=(rs,mat)=>{const L=rs.map(r=>[r[0],sec(ho(...r.slice(1)),.35)]);return surf(L.length-1,64,(i,j)=>[L[i][1][j%64].x,L[i][1][j%64].y,-L[i][0]],mat,null,false)};
  const e=new T.Group;V.add(e);e.add(shell([[.1,.45,.88,.72,.72,-.72],[.02,.5,.98,.8,.8,-.8],[.0,.55,1.04,.86,.84,-.84],[.08,.58,1.1,.9,.86,-.86],[.88,.6,1.12,.92,.88,-.86]],k.mat('#0c0d0e',{roughness:.8})),shell([[.89,.6,1.1,.92,.86,-.85],[.9,.62,1.12,.94,.89,-.87],[2.1,.6,1.1,.9,.84,-.84],[2.95,.56,1.02,.86,.72,-.7],[3.25,.5,.9,.78,.5,-.6],[3.55,.35,.62,.55,.05,-.2],[3.6,.2,.4,.3,-.05,-.12],[3.61,.001,.002,.001,-.081,-.082]],body));
  k.put(e,k.plate([[-.6,.86],[.6,.86],[1.0,-.05],[.98,-.3],[.82,-.82],[-.82,-.82],[-.98,-.3],[-1.0,-.05]],.04,'#050606'),0,0,-.12);k.put(e,k.rbox(1.16,.84,.05,.28,k.mat('#0d2a2e',{roughness:.08,metalness:.5})),0,.05,-.07);k.put(e,k.box(.5,.16,.03,'#000000'),0,-.6,-.06);
  const b=k.plate([[1.3,-1.6],[3.3,-1.6],[3.3,-.8],[2.2,-1.0],[1.55,-1.02]],1.85,'#141618',.06),bg=new T.Group;bg.rotation.y=q;k.put(bg,b,0,0,-.925);e.add(bg);
  k.put(e,k.rbox(.55,.3,.13,.05,st),0,-1.72,-1.95);for(const x of[-.55,.55]){const p=k.cyl(.06,.13,'#0c0d0e');p.rotation.x=q;k.put(e,p,x,-1.6,-2.35)}{const p=k.cyl(.12,.15,'#0c0d0e');p.rotation.x=q;k.put(e,p,0,-1.6,-2.45)}
  k.part('evf',e,{zoom:11,el:.15});
  const d=k.knob(.3,.17,{mark:0,n:14});d.rotation.x=q;k.part('diopter',k.put(V,d,0,-.86,-1.12),{zoom:8,n:[0,0,1],turn:1,az:.5,el:-.5});
 }

 /* Front */
 {const w=k.wheel(.25,.72,{m:'#1d2022'});k.put(G,k.rbox(.92,.4,.05,.12,'#030303'),-3.55,c.base-1.02,.02);add(G,'wheel',w,-3.55,c.base-1.02,-.13,{turn:1,zoom:8,az:.25})}
 {const g=new T.Group;g.add(k.ring(.21,.17,.03,dark),k.cyl(.17,.08,btnM));k.put(g,k.ring(.1,.075,.006,'#c21712'),0,0,.082);add(F,'rec',g,four?-1.59:-1.66,four?1.86:1.85,-.02,{press:1,zoom:8})}
 {const Q=four?[[[-2.1,.72],[-1.35,1.0],[-1.25,-.55],[-2.1,-.35]],[[3.6,1.0],[4.35,.8],[4.55,.55],[4.55,-.25],[4.35,-.4],[3.6,-.55]]]:[[[-2.35,.78],[-1.85,.95],[-1.46,.88],[-1.46,-.86],[-2.2,-.6],[-2.38,-.3]],[[3.7,.88],[4.15,.95],[4.6,.72],[4.6,-.5],[4.42,-.62],[3.7,-.86]]];for(const p of Q){const e=p.map(([x,y])=>[x,y]);k.put(F,k.plate(p.map(([x,y],i)=>{const cx=p.reduce((a,v)=>a+v[0],0)/p.length,cy=p.reduce((a,v)=>a+v[1],0)/p.length;return[cx+(x-cx)*1.12,cy+(y-cy)*1.08]}),.03,'#0a0b0c'),0,0,-.01);add(F,'mics',panel(e,.03,holeM,7),0,0,.015,{zoom:10,az:.25})}}
 {const tx=four?3.95:3.87,ty=four?2.0:2.08,g=new T.Group;g.add(k.plate([[-.6,.18],[.5,.18],[.62,-.02],[.5,-.2],[-.4,-.2]],.04,'#050606'));k.put(g,k.rbox(.52,.1,.03,.03,k.mat('#c21712',{emissive:'#a00c08'})),.02,0,.04);g.rotation.x=-.18;add(F,'tally',g,tx,ty,-.03,{zoom:9})}
 k.put(F,k.plate([[-.55,.1],[-.42,.16],[.5,.16],[.55,.02],[.4,-.16],[-.55,-.16]],.03,'#0a0b0c'),four?3.75:3.95,c.bot+.42,0);
 if(!four){k.put(F,k.frame(.82,.44,.012,.03,.05,'#9aa0a3'),4.0,-2.0,.005);const t=k.text('6K',{h:.36,color:'#9aa0a3'});k.put(F,t,4.0,cc?-1.96:-2.0,.014);if(cc)k.put(F,k.text('FULL FRAME',{h:.09,color:'#9aa0a3'}),4.0,-2.15,.016)}
 // cooling fins below the housing
 {const w=four?2.35:2.3,z0=four?-.4:c.fw+.3,z1=four?-1.2:cc?-2.2:-2.67,l=z0-z1,g=k.group(null,lx,0,0);const y0=four?-2.6:c.bot+.02,y1=four?-2.35:-2.3;k.put(g,k.box(w,y1-y0-.12,l-.1,'#040505'),0,(y0+y1)/2+.05,(z0+z1)/2);for(let i=0;i<=11;i++)k.put(g,k.box(.09,y1-y0,l,'#1d2022'),-w/2+i*w/11,(y0+y1)/2,(z0+z1)/2)}
 // lens mount
 {const g=new T.Group,screws=(l,r,z)=>l.forEach(([x,y])=>{k.put(g,k.cyl(r,.03,st),x,y,z);k.put(g,k.cyl(r*.5,.034,'#1a1c1d',{seg:6}),x,y,z)}),bore='#030303';
  const ro=four?1.62:cc?1.8:2.0,ri=four?1.04:cc?1.37:1.42;
  const flat=four?1.98:2.13;g.add(k.ring(flat,ri,.05,'#0c0d0e'));if(four)k.put(g,k.ring(1.93,1.66,.05,'#050606'),0,0,.02);
  k.put(g,k.ring(ro,ri,.2,st),0,0,.03);k.put(g,k.ring(ro-.03,ro-.05,.005,'#5d6365'),0,0,.23);k.put(g,k.cyl(ri,.02,bore),0,0,.01);k.put(g,k.ring(ri,ri*.82,.1,'#141618'),0,0,.02);
  for(let i=0;i<3;i++){const a=i*2*PI/3+(four?.4:cc?.9:.2),s=new T.Shape;s.absarc(0,0,ri+.01,a,a+.95);s.absarc(0,0,ri*.9,a+.95,a,true);k.put(g,k.ext(s,.07,st,.01),0,0,.13)}
  if(four){screws([[-.87,1.12],[.87,1.12],[-.87,-1.12],[.87,-1.12]],.13,.22);k.put(g,k.cyl(.065,.02,'#a4110d'),-1.34,.48,.23);k.put(g,k.cyl(.05,.05,st),1.35,0,.23)}
  else if(cc){screws([[-.72,1.46],[.99,1.3],[1.46,.72],[1.29,-1.03],[.7,-1.49],[-.99,-1.33],[-1.46,-.76],[-1.3,.99]],.09,.22)}
  else{screws([[-1.42,1.09],[1.42,1.09],[-1.42,-1.09],[1.42,-1.09]],.13,.22);k.put(g,k.cyl(.075,.02,'#a4110d'),0,1.79,.23);k.put(g,k.cyl(.06,.05,st),1.77,0,.23);for(let i=0;i<6;i++){const a=i*PI/3;k.put(g,k.screw(.06),Math.cos(a)*1.27,Math.sin(a)*1.27,.1)}}
  const nC=four?11:cc?10:8,aC=cc?q:-q;for(let i=0;i<nC;i++){const a=aC+(i-(nC-1)/2)*(four?.17:cc?.1:.11);k.put(g,k.cyl(.035,.08,gold,{seg:12}),Math.cos(a)*ri*.86,Math.sin(a)*ri*.86,.08)}
  const [sw,sh]=four?[1.1,.79]:cc?[2.13,1.42]:[1.35,.92];k.put(g,k.rbox(sw+.3,sh+.3,.03,.08,'#0e1011'),0,0,.02);k.put(g,k.screen(sw,sh,256,(e,w,h)=>{const l=e.createLinearGradient(0,h,w,0);[['0','#27306e'],['.35','#5a4a63'],['.55','#4c5a50'],['.8','#3e7a35'],['1','#2f5a2c']].forEach(([o,x])=>l.addColorStop(+o,x));e.fillStyle=l;e.fillRect(0,0,w,h)}),0,0,.056);
  if(!four)for(const [x,y]of[[-1.49,1.88],[1.47,1.88],[-1.6,-1.82],[1.6,-1.82]])k.put(g,k.screw(.12),x,y,-.02);
  const re=k.rbox(four?.42:cc?.5:.42,four?1.05:cc?.72:1.25,four?.2:.3,.09,'#0f1112');if(cc){re.rotation.z=.72;k.put(g,re,-1.45,-1.28,.0)}else k.put(g,re,four?1.78:2.17,0,.0);
  const ff=k.face(null,'right',lx,0,c.front-.0);add(ff,'lens',g,0,c.lensY,0,{zoom:13})}

 /* Connector side. Positions run from the lens side (left) to the screen side (right) */
 {const g=k.group(W,0,0,.005),PP=four?[[-.2,2.0],[.05,2.12],[.62,2.1],[.95,1.8],[1.2,-1.3],[1.1,-2.2],[-.3,-2.2],[-.45,-1.9],[-.35,.6]]:[[-.64,1.75],[-.35,2.2],[.55,2.2],[.78,1.95],[.9,.2],[1.2,-.7],[1.22,-2.75],[1.05,-2.98],[-.45,-2.92],[-.8,-2.0],[-.72,-1.1],[-.4,-.7]];
  k.put(g,k.plate(PP,.03,'#0a0b0c'),0,0,0);
  const w=.035,rot=o=>{const h=new T.Group;o.rotation.z=LEAN;h.add(o);return h},pt=(i,o,x,y)=>add(g,i,rot(o),x,y,w,{zoom:7}),tx=(t,x,y,h=.1)=>lab(g,t,x,y,w+.004,h,LEAN);
  const jack=()=>{const o=new T.Group;o.add(k.ring(.2,.1,.05,'#33383b'),k.ring(.115,.095,.06,gold),k.cyl(.1,.01,'#000000'));return o},
   hdmi=()=>{const o=new T.Group,p=[[-.17,.42],[.17,.42],[.17,-.42],[-.03,-.42],[-.17,-.28]].map(([x,y])=>[x,y]),s=k.shape([[-.19,.44],[.08,.44],[.19,.32],[.19,-.32],[.08,-.44],[-.19,-.44]]),h=new T.Path([[-.155,.405],[.06,.405],[.155,.305],[.155,-.305],[.06,-.405],[-.155,-.405]].map(a=>new T.Vector2(...a)));s.holes.push(h);o.add(k.ext(s,.05,st,.008));k.put(o,k.box(.34,.84,.01,'#000000'),0,0,.004);k.put(o,k.box(.07,.62,.03,'#1d2022'),-.03,0,.01);for(let i=0;i<9;i++)k.put(o,k.box(.012,.03,.004,gold),.012,-.26+i*.065,.03);return o},
   usb=()=>{const o=new T.Group,u=k.usbc();u.scale.set(1.35,1.35,1);u.rotation.z=q;o.add(u);return o},
   dc=()=>{const o=new T.Group;o.add(k.ring(.29,.2,.12,'#33383b'),k.ring(.2,.17,.1,st),k.cyl(.18,.02,'#000000'));for(const x of[-.06,.06])k.put(o,k.cyl(.03,.08,gold,{seg:10}),x,0,0);k.put(o,k.box(.07,.06,.13,'#000000'),0,.24,0);return o},
   xlr=()=>{const o=new T.Group;o.add(k.ring(.36,.29,.09,'#33383b'),k.ring(.29,.26,.07,st),k.cyl(.27,.015,'#000000'));for(const [x,y]of[[-.1,.06],[.1,.06],[0,-.11]])k.put(o,k.cyl(.045,.07,gold,{seg:12}),x,y,0);k.put(o,k.box(.09,.06,.08,'#1d2022'),0,.25,0);k.put(o,k.rbox(.2,.42,.09,.04,'#17191b'),.42,0,0);const t=k.text('PUSH',{h:.085,color:ink});t.rotation.z=-q;k.put(o,t,.42,0,.095);return o};
  const Q=four?{mic:[.2,1.68],phones:[.3,1.05],hdmi:[.42,.1],dc:[-.02,-.86],usb:[.68,-.95],x:[[.18,-1.68]]}:{mic:[-.03,1.75],phones:[.06,1.12],hdmi:[.2,.1],usb:[.44,-.94],dc:[.76,-1.62],x:[[-.27,-1.54],[.35,-2.46]]};
  pt('mic',jack(),...Q.mic);pt('phones',jack(),...Q.phones);pt('hdmi',hdmi(),...Q.hdmi);pt('usb',usb(),...Q.usb);pt('dc',dc(),...Q.dc);Q.x.forEach(p=>pt('xlr',xlr(),...p));
  {const o=new T.Group;o.add(k.rbox(.06,.11,.006,.028,ink));k.put(o,k.box(.016,.06,.006,ink),0,-.09,0);k.put(o,k.box(.08,.014,.006,ink),0,-.125,0);k.put(g,o,Q.mic[0]+.28,Q.mic[1]-.2,w)}{const o=new T.Group,a=new T.Shape;a.absarc(0,0,.075,0,PI);a.absarc(0,0,.058,PI,0,true);o.add(k.ext(a,.006,ink,0));for(const x of[-.066,.066])k.put(o,k.rbox(.032,.065,.006,.012,ink),x,-.02,0);k.put(g,o,Q.phones[0]+.28,Q.phones[1]-.2,w)}
  tx('HDMI',Q.hdmi[0]+.05,Q.hdmi[1]-.57,.13);if(four){tx('USB',Q.usb[0]+.1,Q.usb[1]-.4);tx('+12V',Q.dc[0]+.32,Q.dc[1]-.33,.09);tx('AUDIO IN',.45,-2.08)}else{tx('USB',.1,-.92);tx('+12V',.78,-2.03);tx('AUDIO IN',-.3,-2.1);tx('①',-.42,-1.98,.11);tx('②',-.1,-2.35,.11)}
  for(const [x,y]of four?[[-.02,1.3],[-.1,-.2],[.9,-2.0]]:[[-.42,1.62],[-.45,.95],[-.35,-.1],[-.38,-.42],[.05,-.55],[-.1,-2.6],[1.02,-2.8]])k.put(g,k.screw(.075),x,y,.02);
  k.put(W,k.rbox(.06,1.3,.02,.03,'#050606'),four?-.62:-.98,.3,.0);
  }

 /* Card side: spring door, hinged at the lens side */
 const slotZ=four?-.12:-.25+c.dz*.6,dh=four?2.05:2.48,dw=four?.98:1.12,dy=four?-.35:-.63;let cards=[],hinge;
 {const cx=-slotZ;k.put(E,k.rbox(dw,dh,.012,.08,'#020202'),cx,dy,.002);k.put(E,k.frame(dw+.05,dh+.05,.02,.03,.09,'#000000'),cx,dy,0);
  hinge=k.group(E,cx+dw/2,dy,.012);k.put(hinge,k.rbox(dw-.03,dh-.03,.05,.07,body),-dw/2,0,0);k.put(hinge,k.rbox(.3,dh-.12,.012,.05,'#040505'),-.2,0,.045);
  const card=(i,w,h,col,t,tc,x,y)=>{const g=k.group(E,x,y,0),o=new T.Group;g.add(o);k.put(o,k.box(.18,h+.12,.02,'#17191b'),0,0,.012);const b=k.group(o,0,0,0);k.put(b,k.box(i=='sd'?.1:.17,h,w,col),0,0,-w/2+.02);const l=k.text(t,{h:.16,color:tc});l.rotation.y=-q;k.put(b,l,-.095,0,-.28);k.part(i,o,{zoom:9,az:-.75});cards.push([b,w])};
  if(cc)card('cfx',1.6,2.1,'#5d6365','CFexpress','#0c0d0e',cx-.1,dy);else{card('sd',1.75,1.3,'#17384d','SD',ink,cx-.2,dy-.3);card('cfast',1.9,1.98,'#4d5356','CFast 2.0','#0c0d0e',cx+.2,dy)}}

 /* Underside */
 {const dz=z=>-z,add2=(o,x,z,y=0)=>k.put(D,o,x,z,y),sh=-LEAN*c.bot;
  if(!four)add2(k.rbox(7.4,.62,.06,.12,'#0f1112'),-.9,1.35+sh*.4,-.05);
  const zs=four?.21:.48;const pl=new T.Group;if(four)pl.add(k.plate([[-1.5,.65],[1.5,.65],[1.1,-.35],[-1.1,-.35]],.05,'#0e1011'));else{pl.add(k.plate([[-1.1,1.0],[1.1,1.0],[1.1,-.55],[.8,-1.05],[-.8,-1.05],[-1.1,-.55]],.05,'#0e1011'));for(const x of[-.72,-.5,.5,.72])k.put(pl,k.rbox(.07,1.4,.02,.03,'#000000'),x,.05,.045);for(const x of[-.92,.92])for(const y of[.75,-.45])k.put(pl,k.screw(.1),x,y,.05)}add2(pl,lx,zs,.0);
  const th=()=>{const g=new T.Group;g.add(k.ring(.3,.19,.05,st),k.cyl(.19,.01,'#000000'));for(let i=0;i<4;i++)k.put(g,k.ring(.19,.165,.01,'#4d5356'),0,0,.005+i*.011);return g};for(const z of four?[.21]:[-.1,1.05])add(D,'mount',th(),lx,z,.05,{zoom:9});
  if(four)for(const x of[-.95,.95])for(const y of[.35,-.05])k.put(pl,k.screw(.09),x,y,.05);
  const B=four?[[4.55,1.0],[2.35,1.0],[2.35,-.05],[2.95,-.05],[2.95,-1.5],[4.1,-1.5],[4.4,-1.2],[4.55,-.4]]:[[4.62,.55],[2.35,.55],[2.35,-.35],[3.0,-.35],[3.05,-1.8],[4.0,-1.8],[4.35,-1.5],[4.6,-.6]];
  const g=new T.Group;g.add(k.plate(B.map(([x,z])=>[x,z]),.03,'#0b0c0d'));k.put(g,k.rbox(.55,.66,.02,.12,'#020202'),4.0,four?-.4:-.55,.03);k.put(g,k.rbox(.42,.34,.06,.06,'#25282a'),4.02,four?-.3:-.45,.035);add(D,'battery',g,0,four?.0:.25+0*c.dz,.0,{zoom:10,n:[0,0,1]});
  if(!four){const f=new T.Group;f.add(k.plate([[-.98,.68],[.98,.68],[.98,-.3],[.7,-.68],[-.98,-.68]],.04,'#0e1011'));k.put(f,k.screw(.12),.72,.42,.035);k.put(f,k.rbox(.3,.1,.02,.03,'#25282a'),-.7,.42,.035);for(let i=0;i<6;i++)k.put(f,k.box(.07,.3,.015,gold),-.35+i*.13,-.05,.04);add(D,'contacts',f,1.1,.5,0,{zoom:9});k.put(D,k.plate([[-.95,.68],[.95,.68],[.95,-.68],[-.62,-.68],[-.95,-.3]],.04,'#0e1011'),lx-2.35,.5,0)}
  else{k.put(D,k.rbox(5.9,.75,.04,.1,'#0e1011'),lx,1.12,0)}}
 openings=f=>{tilt?.(f);hinge.rotation.y=f*1.75;for(const [b,w]of cards)b.position.z=lerp(-.08,.75,f)};openings(0);
}
let openings=()=>{};
const base='https://documents.blackmagicdesign.com/UserManuals/';
/* Search by task. pk = page in the Pocket manual, cc = page in the Cinema Camera 6K manual (null = not for that model). */
const tasks=[
 {n:'Record a clip',say:'start recording, opnemen, film',steps:['Press one of the two record buttons.','Press it again to stop.'],c:['rec'],pk:[18,36],cc:[39,43]},
 {n:'Format a card or disk',say:'erase, wissen, kaart formatteren, cfast, sd, ssd',steps:['Tap a storage indicator at the bottom of the screen.','Tap Format CFast or Format SD card. With a USB-C disk connected, tap Drive list and then the drive.','Choose OS X Extended or exFAT and tap the format button.','Check that the right card is shown and tap the format button again.','Hold the format button for three seconds.','Tap OK, then Exit.'],c:['screen'],go:'Storage indicator',pk:[14,15]},
 {n:'Format a card or disk',say:'erase, wissen, kaart formatteren, cfexpress, ssd',steps:['Tap a storage indicator at the bottom of the screen to open the media pool.','Tap the media storage icon at the top.','Tap the card or disk, then tap Format.','Choose OS X Extended or exFAT and tap the format button.','Check that the right one is shown and tap the format button again.','Hold the format button for three seconds.','Tap OK, then Exit.'],c:['screen'],go:'Storage indicator',cc:[12,13,14]},
 {n:'Change the ISO',say:'gain, sensitivity, brighter, darker, too dark, noise, lichtgevoeligheid, lower gain, raise gain',steps:['Press the ISO button.','Turn the settings wheel. It moves in steps of 1/3 stop between 100 and 25,600.','A higher ISO suits low light but can show noise. A lower ISO suits bright light.'],c:['iso','wheel'],go:'ISO',pk:[36,54,55],cc:[43,66]},
 {n:'Set the white balance automatically',say:'awb, white card, colours look wrong, witbalans',steps:['Hold the WB button for three seconds.','Fill the white square in the middle of the picture with a white or grey card.','Tap Update WB.'],c:['wb','screen'],go:'White balance',pk:[36,57],cc:[43,68,69]},
 {n:'Set the exposure automatically',say:'iris, aperture, too bright, too dark, diafragma, belichting',steps:['Press IRIS once for an average exposure.','Turn the settings wheel to change the iris by hand.'],c:['iris','wheel'],go:'Iris',pk:[39],cc:[45]},
 {n:'Focus automatically',say:'autofocus, sharp, blurry, scherpstellen',steps:['Tap the screen on the area that should be sharp.','Press FOCUS once. The lens must support autofocus and be set to it.','Press FOCUS twice to bring the focus point back to the middle.'],c:['focus','screen'],pk:[39],cc:[45]},
 {n:'Zoom in to check the focus',say:'magnify, sharp, vergroten, scherpte controleren',steps:['Press the focus zoom button.','Drag on the screen to look at another part of the picture.','Press the button again to zoom out.'],c:['fzoom'],pk:[40],cc:[45,46]},
 {n:'Show what is overexposed',say:'zebra, clipping, too bright, overbelicht',steps:['Tap the monitor icon at the top left of the screen.','Tap Zebra and tap the switch at the bottom left.','Set the level with the slider or the arrows. At 100% it marks what is completely overexposed.'],c:['screen'],go:'Zebra',pk:[41,42],cc:[47,53]},
 {n:'Play back a clip',say:'watch the recording, afspelen, terugkijken',steps:['Press PLAY for playback, and press it again to play the last clip.','Press record to go back to the camera picture.'],c:['play','rec'],go:'Playback controls',pk:[30,40],cc:[24,46]},
 {n:'Switch on phantom power',say:'48 volt, condenser microphone, fantoomvoeding, microphone has no sound',steps:['Plug in the XLR cable first.','Press MENU and open the Audio page.','Set the audio input to XLR and tap the phantom power switch.','Switch it off when you no longer use a microphone that needs it.'],c:['xlr','menu'],go:'XLR phantom power',pk:[79,80,81],cc:[92,94]},
 {n:'Change the menu language',say:'taal wijzigen, dutch, english',steps:['Press MENU and open the Setup page.','Tap the pencil icon next to the language and choose one from the list.','Tap OK.'],c:['menu'],go:'Date and time, language',pk:[83]},
 {n:'Change the menu language',say:'taal wijzigen, dutch, english',steps:['Press MENU and open the Setup page.','Tap the pencil icon next to the language and choose one from the list.','Tap OK.'],c:['menu'],go:'Language',cc:[95]}
].flatMap(({pk,cc,...t})=>[pk&&{...t,p:pk,m:['6kpro','6kg2','4k']},cc&&{...t,p:cc,m:['cc6k']}].filter(Boolean));

Guide(BMLive({
 title:'Blackmagic Pocket Cinema Camera',maker:'Blackmagic Design',intro:'Every button, connector and menu setting of the Pocket Cinema Camera 6K Pro, 6K G2 and 4K, and the Cinema Camera 6K, explained from the official manuals.',example:'phantom power',
 manual:{url:base+'BlackmagicPocketCinemaCameraManual.pdf',name:'Blackmagic Pocket Cinema Camera manual',date:'March 2025',size:'65 MB',offset:0},
 dist:25,center:[0,.9,-.5],floor:-3.4,
 views:{rear:{n:'Back',az:-14,el:12},front:{n:'Lens side',az:160,el:10},left:{n:'Connectors',az:-72,el:8,d:21},top:{n:'From above',az:8,el:62},cards:{n:'Card side',az:62,el:10,d:21,open:1},under:{n:'Underneath',az:0,el:-62,open:0}},
 door:{open:'Open screen and card door',close:'Close screen and card door',set:f=>openings(f)},
 groups:[{id:'rear',n:'Back',zoom:9},{id:'top',n:'Top and grip',zoom:9},{id:'left',n:'Connectors',zoom:9},{id:'cards',n:'Cards, battery and underside',zoom:10,open:1},{id:'front',n:'Lens side',zoom:12}],
 sources:[{n:'Blackmagic Pocket Cinema Camera tech specs (shape and size of the 3D model only)',url:'https://www.blackmagicdesign.com/products/blackmagicpocketcinemacamera/techspecs'}],
 controls,tasks,menus:menus(false),gaps:gapsPk,build,
 models:[{id:'6kpro',n:'Pocket 6K Pro',over:{title:'Blackmagic Pocket Cinema Camera 6K Pro'}},{id:'6kg2',n:'Pocket 6K G2',over:{title:'Blackmagic Pocket Cinema Camera 6K G2'}},{id:'4k',n:'Pocket 4K',over:{title:'Blackmagic Pocket Cinema Camera 4K',door:{open:'Open card door',close:'Close card door',set:f=>openings(f)},floor:-2.66,center:[0,0,-.3]}},
  {id:'cc6k',n:'Cinema Camera 6K',over:{title:'Blackmagic Cinema Camera 6K',menus:menus(true),gaps:gapsCc,sources:[{n:'Blackmagic Cinema Camera 6K tech specs (shape and size of the 3D model only)',url:'https://www.blackmagicdesign.com/products/blackmagiccinemacamera/techspecs'}],manual:{url:base+'BlackmagicCinemaCameraManual.pdf',name:'Blackmagic Cinema Camera 6K manual',date:'July 2026',size:'122 MB',offset:0}}}]
},{base:'pk',cc6k:'cc'}));
}
