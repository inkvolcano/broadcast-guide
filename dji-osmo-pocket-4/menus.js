/* Osmo Pocket 4 touchscreen, manual v1.0, edition of April 2026. id = name used by the practice screen; v = choices the manual names. Nothing is preselected unless the manual gives a default (def). */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,p,...o});
const live='On the camera view',c1='Swipe down, first page',c2='Swipe down, second page',c3='Swipe down, third page',st='Swipe down > Settings',lt='Swipe left';
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the four pages that the manual draws: the camera view, the two pages of the control center and the storage page. The manual describes the other screens in words only, so their settings are listed beside the picture and not drawn.',tabs:[
{n:'Camera view',p:[19,20,21],what:'What is on the screen while you shoot, and what taps and swipes do.',items:[
 S('storage','Storage left',live,'How much space, or how much recording time, is left.',19,{k:'time left memory card'}),
 S('smart','Smart gimbal mode',live,'Tap in Video mode to choose how the gimbal frames a subject by itself. Tap again to leave.',[19,27,28],{v:['Spotlight Follow','Dynamic Framing','SpinShot'],k:'tracking follow'}),
 S('spot','Spotlight Follow','Smart gimbal mode','Once you record, the camera follows your registered subjects first. Without a registered subject it follows the one closest to the middle of the picture.',27,{k:'tracking face'}),
 S('dynamic','Dynamic Framing','Smart gimbal mode','You place the subject in the picture with the joystick, by the golden ratio or the rule of thirds. When the subject is in the picture, press the joystick to track it and keep it in that place.',27),
 S('spin','SpinShot','Smart gimbal mode','Press the joystick once or tap the icon on the screen. The camera turns 90° or 180° while it films.',[27,28],{v:['90°','180°']}),
 S('mode','Shooting mode',live,'Tap the icon and swipe to choose. Then tap the mode, or swipe up, to go back to the camera view. The manual does not list the modes in one place. It names the ones below elsewhere.',[19,25],{v:['Photo','Video','Panorama','Timelapse','Motionlapse']}),
 S('battery','Battery level',live,'With the battery handle on, tap the icon to see both batteries.',19),
 S('joyctl','Joystick control',live,'Tap to choose what pushing the joystick up and down does.',19,{v:['Gimbal tilt','Camera zoom'],k:'zoom tilt'}),
 S('rotate','Gimbal rotate',live,'Tap to turn the camera from forward to backward, for a selfie, and back.',19,{k:'selfie flip camera'}),
 S('params','Shooting specifications',live,'Shows the resolution and frame rate, 4K30 in the drawing. Swipe up from the bottom of the screen to change them. What you can set depends on the shooting mode.',[19,20],{k:'resolution fps swipe up'}),
 S('tap','Tap the picture',live,'Tap once to focus and measure light on that spot.',19,{k:'focus exposure spot metering'}),
 S('track','ActiveTrack',live,'Tap twice on a subject in Photo or Video mode and the camera follows it. Press the joystick or tap the screen to stop.',[19,26,27],{k:'follow subject',warn:'Not available in Panorama, Timelapse, Motionlapse and SpinShot, or in FPV mode with the camera held horizontally.'}),
 S('playback','Playback','Swipe right','Shows your last shot. Hold an empty spot on the screen to play at double speed. Swipe left from the right edge to go back.',21,{k:'review'})]},
{n:'Control center, page 1',p:[21,22,23],what:'Swipe down from the top of the screen. Swipe up from the bottom to go back.',items:[
 S('custom','Custom Mode',c1,'Saves the current shooting settings, so you can call them up for a similar scene.',21,{k:'preset save'}),
 S('wmic','Wireless Microphone',c1,'Links up to two DJI microphone transmitters at the same time. Follow the steps on the screen. A linked transmitter can also start a recording, and its settings are here.',[21,22],{k:'dji mic bluetooth audio'}),
 S('abackup','Audio Backup',c1+' > Audio Backup','Also records the built-in microphones while you film with a wireless microphone, as a separate .aac file or as an extra audio track in the video file.',22,{v:['Separate .aac file','Extra audio track'],k:'ambient sound',warn:'Not in Timelapse, in Webcam mode or while a picture goes out over DisplayPort.'}),
 S('bright','Brightness',c1,'Tap and slide. Outdoors you can switch on adaptive brightness.',22),
 S('gesture','Gesture Control',c1,'Face the camera and show your palm to switch ActiveTrack on or off. A V sign takes a photo or starts and stops a recording.',22,{v:['On','Off'],k:'hand palm peace sign',warn:'Hold the gesture within 2 meters and do not cover your head. With Registered Subjects Only on, it obeys only registered people.'}),
 S('settings','Settings',c1,'Opens the list of camera settings. See the Settings tab.',22),
 S('orient','Landscape and portrait',c1,'Shooting direction: landscape, portrait, or automatic.',23,{v:['Auto-Rotation','Landscape','Portrait'],k:'vertical horizontal'}),
 S('speed','Rotational Speed',c1,'How fast the gimbal follows. The manual does not name the choices, DJI\'s questions page does.',23,{v:['Slow','Medium','Fast'],k:'follow speed'}),
 S('gimbal','Gimbal Mode',c1,'Follow: pan and tilt follow the handle and the picture stays level. Tilt Locked: only pan follows. FPV: the camera turns freely with the handle and looks horizontally forward when you power on or recenter. FPV⊥: the same, but the camera stands at a right angle to the handle.',[25,26],{v:['Follow','Tilt Locked','FPV','FPV⊥'],def:'Follow',k:'stabilization'})]},
{n:'Control center, page 2',p:[21,23,24],what:'Swipe down from the top of the screen, then swipe left once.',items:[
 S('register','Register Subject',c2,'Adds and manages people or things that get priority for autofocus, gesture control and Spotlight Follow. Up to three (DJI questions page).',23,{k:'face person'}),
 S('cbutton','Custom Button',c2,'Sets what the C button does.',[18,23],{k:'assign c button'}),
 S('capture','Screen Rotate & Capture',c2,'The camera starts shooting as soon as you turn the screen to power it on. Afterwards it switches off after two idle seconds.',23,{def:'Last Settings',v:['Last Settings'],k:'quick start',warn:'If you turn the screen back while recording, the recording stops and the camera switches off after two seconds. In Portrait it goes on.'}),
 S('fill','Fill Light Switch',c2,'Turns the fill light on or off.',[13,23],{v:['On','Off'],k:'lamp'}),
 S('ft','FT (Selfie)',c2,'With the camera turned to you, it follows the largest subject in the picture. It stops when the camera turns away again.',23,{k:'face tracking'}),
 S('selfie','Selfie Flip',c2,'Mirrors selfies, so that the shot looks like the preview.',23,{v:['On','Off']}),
 S('sound','Sounds',c2,'Sets the volume.',24),
 S('grid','Reference Lines',c2,'Shows lines on the camera view that help you compose the picture.',24)]},
{n:'Storage',p:29,what:'Swipe down from the top of the screen, then swipe left to the third page. The sizes on the practice screen are the ones in the manual drawing.',items:[
 S('internal','Internal storage',c3,'How much of the built-in storage is left. The camera has 107 GB that you can use.',[15,29]),
 S('sdcard','SD card',c3,'How much of the microSD card is left.',29),
 S('format','Storage',c3+' > Storage','Erases the internal storage or the microSD card.',29,{k:'format erase delete',warn:'This deletes everything for good. Copy what you need first.'})]},
{n:'Settings',p:[13,15,16,18,22,23,29],what:'Swipe down and tap Settings. The manual names the settings below and says that there are more. It does not show the screen.',items:[
 S('startdir','Gimbal Startup Direction',st,'Where the camera looks when you power it on. With Last Setting it looks forward or backward as before in Follow and Tilt Locked. In FPV it goes back to its last position.',22,{v:['Last Setting']}),
 S('wear','Wearable Mode',st,'Turns the camera to the selfie direction, locks it there and switches to Tilt Locked, for wearing the camera. Tap twice to recenter, swipe up to leave.',22,{k:'expansion adapter pov'}),
 S('flicker','Anti-Flicker',st,'Reduces flicker from fluorescent lamps and TV screens. Choose the frequency of the mains where you are.',23,{v:['Auto'],def:'Auto',k:'50 60 hz'}),
 S('tc','Timecode',st,'Reset the timecode or set it to the system time. A timecode device on the USB-C port can sync it too.',23,{k:'sync'}),
 S('tcdisp','Timecode Display',st+' > Timecode','Shows the timecode on the camera view.',23),
 S('rotoff','Rotate screen to power off',st,'What happens when you turn the screen back while the camera is not recording. Change it if the camera should stay on.',15),
 S('inlock','Input Lock',st,'Keeps the zoom speed steady. Without it, the camera zooms and turns faster the further you push the joystick.',18,{v:['On','Off'],k:'joystick zoom'}),
 S('filllight','Fill Light',st,'Lets the light switch on by itself for selfies or in low light, and sets its brightness and color temperature.',13,{k:'lamp auto'}),
 S('usbmode','USB mode',st,'Use this when the camera does not recognize the device on the cable. Then connect it again.',29,{k:'transfer computer phone'}),
 S('wifi','Wireless Connection',st,'Reset Connection clears all connections and Wi-Fi passwords, for when the DJI Mimo app does not connect.',16,{k:'mimo wifi reset'}),
 S('cal','Gimbal Calibration',st,'The manual names this setting without explaining it.',22),
 S('autooff','Auto Power Off',st,'The manual names this setting without explaining it.',22)]},
{n:'Image and audio',p:20,what:'Swipe left on the camera view, and tap PRO for the pro settings. The manual names these and says that there are more.',items:[
 S('dlog','D-Log 10-bit',lt+' > PRO','A color mode for grading afterwards. It keeps more range in scenes with strong contrast or many colors.',20,{k:'log color hdr'}),
 S('recovery','Color Recovery',lt+' > PRO','With D-Log 10-bit on, previews the finished colors on the camera view.',20,{v:['On','Off']}),
 S('focus','Focus Mode',lt,'The manual names this setting without explaining it.',20,{k:'autofocus af'}),
 S('beauty','Beautify',lt,'Only in Video mode, and not together with Film Tone.',20,{k:'skin'}),
 S('glam','App Glamour Effects',lt,'The manual names this setting without explaining it.',20,{k:'beauty mimo'}),
 S('film','Film Tone',lt,'Only in Video mode, and not together with Beautify.',20,{k:'look filter'})]}
]}})();
