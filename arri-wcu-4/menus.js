/* ARRI WCU-4 screens, from the user manual SUP 3.2 (12 December 2018). p = page. at = where the setting sits.
   s = screens to open in menu.html, one after the other (name:row), v/opts = choices the manual names. */
const WCUMENU=(()=>{
const OO=['On','Off'],i=(go,n,at,p,what,s,o={})=>({go,n,at,p,what,s,...(o.v&&!o.opts?{opts:o.v.join(', ')}:{}),...o});
const LIC='Needs the ALEXA Remote License.',CS='CAM > SETUP',M='MENU',CT='MENU > Control Setup',MT='MENU > Motor Setup',LD='MENU > Lens Data',UP='MENU > Update',US='MENU > User Settings';
const lim=(ax,s)=>i('lim'+ax[0].toLowerCase(),ax+' motor limit',ax.toUpperCase(),{Focus:33,Iris:35,Zoom:36}[ax],`Keeps the ${ax.toLowerCase()} motor between two places on the lens. Drive to the first place, hold LIMIT, drive to the second place and let go. Press LIMIT again to remove it.`,s,{k:'range stop end stop'});
const tabs=[
{n:'Home',p:25,items:[
 i('cal','CAL','HOME',[27,80],'Hold for three seconds. All motors on the controller turn to find the ends of the lens rings.','home',{warn:'Without calibration the motors can damage the lens. Calibrate after you take a motor off, change the lens, or turn a motor while the power is off.',k:'calibrate motor lens change'}),
 i('radioi','Signal, radio channel and battery','HOME',[25,78,79],'At the top: signal strength, radio channel and battery. With a cable it says Hardwire next to a crossed-out antenna.','home',{k:'low battery no connection icons'}),
 i('state','Camera status','HOME',[25,26],'Shows what the camera is doing. The small light beside REC shows the same status.','home',{opts:'REC, PRE, STBY, PLAY, ERASE, ERROR (also when the card is full), - - -',k:'recording standby tally'}),
 i('dist','Distance from a measuring device','HOME',[25,67],'Green number in the middle, from an Ultrasonic Distance Measure UDM-1, cfinder III or Cine Tape on the motor controller or camera. It appears by itself.','home',{k:'rangefinder udm measure'}),
 i('fscale','Focus scale','HOME',25,'On the right: the focus scale of the lens moves past the fixed pointer. The big yellow number is the focus distance.','home',{warn:'After a very fast focus pull the scale can run a moment behind the knob, because the motor needs more time.',k:'distance depth'}),
 i('iscale','Iris scale','HOME',25,'On the left: T-stops of the lens, with a pointer for the iris motor.','home',{k:'aperture t-stop'}),
 i('zscale','Zoom value','HOME',25,'In the middle: the focal length and a pointer between the wide and tele end.','home',{k:'focal length'}),
 i('ovr','F-OVR: end override','HOME',[38,39,40],'Appears in place of FOCUS when someone takes over focus with an OCU-1 or Master Grips. Red scale: you have no control. Green scale: you get it back, still with an offset. Turn the knob until the yellow triangle is on the pointer, and you take over without a jump.','ovr',{warn:'Line up the triangle before you press F-OVR, or the motor jumps.',k:'override ocu-1 master grip red green scale lost control'})]},
{n:'CAM: camera remote',p:28,items:[
 i('cinfo','CAMERA INFO','CAM',28,'Shows the camera settings, if the camera sends them.','caminfo',{k:'camera information frame rate lens model'}),
 i('pb','PLAY: playback','CAM',[28,29],'Opens the last recorded clip. During playback the outer keys or the zoom stick change the speed, up to 64 times. In pause they go frame by frame.','caminfo play',{warn:'Works with the ALEXA Mini. The manual says that the SXT, LF, XT, 65, Classic and AMIRA cannot do this. '+LIC,k:'review clip'}),
 i('clips','CLIPS: clip list','CAM > PLAY',29,'All clips on the card. SELECT loads one, CARD changes the card.','caminfo play clips:3',{k:'choose clip card'}),
 i('cfps','Frame Rate',CS,[29,30],'Sets the frame rate of the camera from the list that the camera sends. SET activates it.','caminfo csetup:0',{warn:LIC,k:'fps speed'}),
 i('cexp','Exposure Time',CS,[29,30],'Sets the exposure time (shutter angle) from the camera’s list.','caminfo csetup:1',{warn:LIC,k:'shutter angle'}),
 i('cei','Exposure Index',CS,[29,30],'Sets the exposure index from the camera’s list.','caminfo csetup:2',{warn:LIC,k:'iso sensitivity'}),
 i('cwb','White Balance',CS,[28,30],'Sets the white balance from the camera’s list, your own values included.','caminfo csetup:3',{warn:LIC,k:'color temperature kelvin'}),
 i('cnd','ND Filter',CS,[28,30,85],'Sets the built-in ND filter, on cameras that have one.','caminfo csetup:4',{warn:LIC,k:'neutral density'}),
 i('cuser','User Setup',CS,30,'Loads a user setup that is stored in the camera. The next screen shows which parts are active. LOAD starts it.','caminfo csetup:5 setups:2',{warn:LIC,k:'preset recall'}),
 ...[['Peaking','sharpness help'],['Surround','the area around the recorded picture'],['Exposure Tool','exposure help'],['Status Info','text with the camera settings'],['Framelines','frame lines']].map(([n,w],r)=>i('sdi'+r,'SDI '+n,'CAM > SDI',31,`Turns the ${w} on the camera’s SDI output on or off.`,'caminfo sdi:'+r,{v:OO,warn:LIC,k:'monitor out'})),
 i('cub','USER 1 to USER 6','CAM > USER',32,'Works the six user buttons of the camera from here. You choose what they do on the camera itself. NEXT shows the other three.','caminfo cuser',{warn:LIC,k:'remote shortcut false color format card'})]},
{n:'Focus, iris, zoom',p:33,items:[
 lim('Focus','focus'),
 i('klim','K-LIM: knob limit','FOCUS',34,'Limits how far the focus knob turns. Set the first place, hold K-LIM, turn to the second place and let go. A blue sign knb appears.','focus',{k:'range focus knob'}),
 i('offs','OFFS.: focus offset','FOCUS',34,'Corrects a difference between the scale on the lens and on the display. Drive the lens to a mark, hold OFFS., turn the knob until the display is right and let go. Press again to remove it.','focus',{k:'scale wrong correct'}),
 i('mark','MARK: focus marks','FOCUS (MARKER)',34,'Puts a colored line on the focus scale at the place where the knob is now. There is room for eight.','focus mk',{k:'digital marker vibrate remember position'}),
 i('mres','RESET: all marks away','FOCUS (MARKER)',35,'Removes all focus marks.','focus mk'),
 i('mrem','REMOVE: one mark away','FOCUS (MARKER)',35,'Turn the mark to the pointer and press REMOVE.','focus mk'),
 i('flock','LOCK: focus knob','FOCUS',35,'Locks the focus knob. A blue padlock shows here and next to FOCUS on HOME. Press again to unlock.','focus',{k:'knob does nothing'}),
 lim('Iris','iris'),
 i('ilock','LOCK: iris slider','IRIS',36,'Locks the iris slider. Press again to unlock.','iris',{k:'slider does nothing'}),
 lim('Zoom','zoom'),
 i('zspd','Zoom speed','ZOOM',[36,37],'How fast the zoom goes, 0 to 100. Press the middle key below the screen, change it with UP and DOWN, try it with the stick, then press SET.','zoom',{opts:'0 (slowest) to 100 (fastest)',k:'slow zoom fast'}),
 i('zlock','LOCK: zoom stick','ZOOM',38,'Locks the zoom stick. Press again to unlock.','zoom',{k:'stick does nothing'})]},
{n:'MENU',p:41,items:[
 i('ring','Premarked Focus Ring',M,[16,49],'Tells the unit which focus ring is on the knob. The lens scale then lines up with that ring.','menu:0 ring',{opts:'Blank, 8", 12", 14", 20", 3’6 or Blank, 0.2, 0.25, 0.35, 0.5, 1 m',warn:'Needs lens data from the motor controller or camera. Whether you see feet or meters follows the lens data setting there.',k:'focus ring scale mapping'}),
 i('radio','Radio Channel',M,[15,42,91],'Same channel as on the camera or motor controller. SET confirms and goes back to HOME. The upper middle key turns the radio on and off.','menu:1 radio',{opts:'0 to 13',warn:'Units with white and yellow coded radio cannot work together in one network.',k:'connect wireless pair interference'}),
 i('ctl','Control Setup',M,43,'Shows which part controls focus, iris and zoom. SLIDER, STICK and KNOB open their settings.','menu:2 ctl',{warn:'One motor belongs to one control. Give the knob to iris and the slider goes to focus by itself.',k:'assign'}),
 i('kctl','Knob: Control',CT+' > KNOB',43,'What the big knob drives.','menu:2 ctl knob:0',{v:['Focus','Iris','Off']}),
 i('krev','Knob: DIR REVERSE',CT+' > KNOB',43,'Turns the direction of the knob around.','menu:2 ctl knob:1',{v:OO,k:'wrong direction invert'}),
 i('kovr','Knob: Override Vibration',CT+' > KNOB',43,'Vibrates when an OCU-1 takes over the lens or gives it back.','menu:2 ctl knob:2',{v:OO}),
 i('kmrk','Knob: Marker Vibration',CT+' > KNOB',[34,43],'Vibrates when you pass a digital focus mark.','menu:2 ctl knob:3',{v:OO,k:'haptic feel mark'}),
 i('sctl','Slider: Control',CT+' > SLIDER',44,'What the slider drives.','menu:2 ctl slider:0',{v:['Iris','Focus','Off']}),
 i('srev','Slider: DIR REVERSE',CT+' > SLIDER',44,'Turns the direction of the slider around.','menu:2 ctl slider:1',{v:OO,k:'wrong direction invert'}),
 i('sblk','Slider: Blank Screen',CT+' > SLIDER',44,'Makes the iris scale on HOME white, so you can write your own iris marks on it.','menu:2 ctl slider:2',{v:OO,warn:'Only write on it with a water-based felt marker.',k:'draw marks'}),
 i('tctl','Stick: Control',CT+' > STICK',45,'What the zoom stick drives.','menu:2 ctl stick:0',{v:['Zoom','Iris','Focus','Off']}),
 i('trev','Stick: DIR REVERSE',CT+' > STICK',45,'Turns the direction of the stick around.','menu:2 ctl stick:1',{v:OO,k:'wrong direction invert'}),
 i('torque','Torque',MT,[46,47],'How hard each motor pushes. Low for small, delicate lenses, higher for stiff or large ones.','menu:3 motor:0 torque',{opts:'1 (lowest) to 4 (highest)',warn:'Too much torque can damage the lens. Not available for the CLM-2 motor.',k:'motor force power'}),
 i('side','Side',MT,47,'The direction each motor turns, for a motor on standard rods under the lens.','menu:3 motor:1 side',{v:['Right','Left'],warn:'A wrong side also gives wrong lens data.',k:'motor direction reverse'}),
 i('teeth','Teeth',MT,48,'How many teeth the gear on each motor has. The controller can find it by itself (AUTO).','menu:3 motor:2 teeth',{opts:'AUTO or MAN. 40, 50, 60',warn:'Only ARRI gears with 40, 50 or 60 teeth, module 0.8.',k:'gear pitch'}),
 i('ubtn','User Button',M,[67,68],'What the red USER button on top does.','menu:5 ubtn',{opts:'Zoom Zap (hold for full zoom speed), Knob Marker (sets a focus mark), Focus Tracking (hold to follow the measured distance), or a camera user button',k:'assign shortcut'}),
 i('backl','Backlight',M,69,'Brightness of the screen, the buttons and the focus knob light. MODE changes between AUTO, which follows the light around you up to your maximum, and FIX.','menu:6 back',{opts:'AUTO with a maximum, FIX with a level',k:'brightness dim night illumination'}),
 i('uload','Load Setting',US,70,'Takes a complete profile from the SD card.','menu:7 usr:0',{opts:'Setting #1 to #6',k:'preset recall profile'}),
 i('usave','Save Setting',US,70,'Stores all settings of this unit as a profile on the SD card. You can use it in another WCU-4.','menu:7 usr:1',{opts:'Setting #1 to #6',warn:'Replaces what was stored there.',k:'backup profile preset'}),
 i('freset','Factory Reset',US,70,'Sets the unit back to the factory settings.','menu:7 usr:2',{k:'default'}),
 i('sys','System Info',M,76,'Firmware version, serial number, and the radio module with its region.','menu:9 sysinfo',{k:'version serial number'}),
 i('region','REGION: radio region','MENU > System Info',[15,77],'Sets the radio to the rules of the place where you work. Choose World if your place is not in the list, and USA for India. The World setting sends with 10 dBm.','menu:9 sysinfo region:1',{v:['Japan','Europe','USA','South Korea','World'],warn:'It can be against the law to use another region than the one you are in. If you are not sure, turn the radio off and use a cable. A camera or controller with its own region setting wins.',k:'country radio law'})]},
{n:'Lens data',p:50,items:[
 i('lnew','Create Lens File',LD+' > Lens Programming',[52,53,54,55,56,57,58,59],'Makes a lens table for a lens without lens data. You enter the lens and then set points on the focus, iris and zoom ring. The file goes to the folder /ARRI/ALEXA/LDA on the SD card.','menu:4 lens:0 lprog:0 wz',{warn:'Needs a motor controller or camera with lens data support, a motor and an SD card. ARRI advises at least 12 to 14 focus points.',k:'program map lens lda table'}),
 i('ledit','Edit Lens File',LD+' > Lens Programming',[59,60,61],'Corrects a lens table: OFFSET moves the whole scale, SLIDE moves one point while you hold it, SNAP brings the nearest point to where the lens is now. RESET undoes it all.','menu:4 lens:0 lprog:1 edit',{k:'correct scale lda'}),
 i('lcopy','Copy Lens File',LD+' > Lens Programming',[61,62],'Copies lens files to another folder on the card. ADD takes more files, COPY goes to the folders, SAVE stores them.','menu:4 lens:0 lprog:2 copy:2',{warn:'The write protection of the card must be off.',k:'folder sd card'}),
 i('ltrans','Lens File Transfer',LD,[62,63,64,81],'Sends a lens file from the SD card to the camera or controller without a cable. It is active right away.','menu:4 lens:1 trans:5',{warn:'Works with the ALEXA Mini, UMC-4 and cforce mini RF, with at most 99 lens files on the card.',k:'send lda wireless upload'}),
 i('coc','Circle of Con.',LD,64,'Circle of confusion, for the depth of field that the unit calculates.','menu:4 lens:2',{opts:'0.025mm on ARRI’s picture. The manual does not print the list.',k:'depth of field'}),
 i('gunit','Global Unit',LD,[64,65],'Sets the distance unit of the motor controller or cforce mini RF back. Only lens default can be chosen. After that HOME shows no lens data.','menu:4 lens:3 unit',{warn:'Only shown when a cforce mini RF or motor controller is connected to the camera.',k:'metric imperial feet meter'}),
 i('dsrc','Data Source',LD,[65,66],'Where the lens data comes from: camera uses an LDS lens or the camera, controller uses the lens file you sent to the controller.','menu:4 lens:4',{v:['controller','camera'],warn:'Only shown when a cforce mini RF or motor controller is connected to the camera.',k:'lds lda'}),
 i('clda','Clear LDA',LD,66,'Removes the lens file that is active now.','menu:4 lens:5',{warn:'Only shown when a cforce mini RF or motor controller is connected to the camera.',k:'delete lens table'})]},
{n:'Update and licenses',p:71,items:[
 i('fw','Firmware Update',UP,[71,72],'Put the update file in the root of an SD card (FAT16 or FAT32), choose it here and press both UPDATE keys. It takes about 5 seconds and the unit restarts.','menu:8 upd:0 fwlist fwinfo',{warn:'Use a full battery. Leave card and battery in until the unit has restarted.',k:'software sup'}),
 i('lic','Licensed Features',UP,[71,72,73,74],'Shows the installed licenses. HWINFO stores the file you need for a license in /ARRI/WCU4/Licenses, INSTALL and DELETE work with the license files.','menu:8 upd:1 licenses',{warn:'A license belongs to the serial number of one unit.',k:'alexa remote license key'}),
 i('lbus','LBUS Device Update',UP,[74,75,76],'Updates a device on a cable, such as a cforce motor. Choose the device, then the file, then press both UPDATE keys.','menu:8 upd:2 devs devfile lbus',{warn:'Do not switch anything off, pull the cable or take out the card while it runs. ARRI advises a separate power cable for the LBUS.',k:'motor firmware cforce'})]},
{n:'Service mode',p:92,items:[
 i('svc','SERVICE MODE','SERVICE MODE',[92,93],'Calibrates the knob, slider and stick of the unit itself. Hold both middle soft buttons and POWER while the unit starts. Switch the unit off to leave.','svc',{warn:'Only use it when a control is really off. Turn the radio off and take the cable out first.',k:'calibration service'}),
 i('svz','ZOOM: stick setup','SERVICE MODE',93,'ADJ-DIR sets which way is up: push the stick up and press it. ADJ-0 sets the rest position: leave the stick alone and press it.','svc svstick',{k:'zoom drifts by itself creep'}),
 i('svk','KNOB: knob setup','SERVICE MODE',[93,94],'Turn the knob to both ends and press K CW and K CCW. K LIN then sets 16 points with ARRI’s calibration ring K2.0000848.','svc svknob',{warn:'K LIN deletes the stored points for good, and you must finish all 16. Do not start it without the ring. Marks on rings that you wrote yourself can shift.',k:'focus ring does not match'}),
 i('svs','SLIDER: slider setup','SERVICE MODE',95,'Slide to the top and press S UP, to the bottom and press S DOWN. Then set the points 0 to 12.','svc svslider',{k:'iris slider scale off'})]}
];
return {title:'Screens and menus',frame:'menu.html',intro:'A working copy of the WCU-4 display, drawn after the pictures in the manual. Turn the knob, move the slider and use the six keys. Changes stay in this copy.',tabs}})();
