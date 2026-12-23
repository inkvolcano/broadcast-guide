/* Osmo Nano touchscreen, manual v1.2 (2026.06). id = name used by the practice screen; v = choices that the source names; def = default that the manual states. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,p,...o});
const live='On the live view',up='Swipe up',ia='Live view > image and audio icon',cc='Swipe down',st='Swipe down > Settings';
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the four pages that the manual draws: the live view, the shooting parameters, the control center and the storage page. The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Live view',p:13,what:'What is on the screen while you shoot. The numbers on the practice screen are the ones in the manual picture.',items:[
 S('storage','Storage and time left',live,'How much space or recording time is left.',13,{k:'remaining memory'}),
 S('playback','Playback',live,'Opens your photos and videos. Swipe left from the right edge to go back to the live view.',13,{warn:'When the camera is off the dock, playback is in low resolution. It gets worse when the two are far apart or something disturbs the signal.',k:'review watch'}),
 S('mode','Shooting mode',live,'Tap the icon, or swipe left or right, to open the mode page. Swipe to a mode. Then tap it, or swipe up from the bottom.',[13,14],{opts:'The manual has no list of the modes. DJI names photo, burst, countdown, slow motion, Hyperlapse and Timelapse on its specs page, and SuperNight in its release notes',k:'photo video timelapse hyperlapse slow motion night'}),
 S('battery','Camera battery level',live,'Tap it to see the batteries of both the camera and the dock.',13),
 S('image','Image and audio settings',live,'Tap the icon to change picture and sound. See the Image and audio tab.',[14,15],{k:'pro'}),
 S('params','Shooting specifications',live,'Shows resolution, frame rate, stabilization and field of view. Swipe up from the bottom of the screen to change them.',14,{k:'4k resolution fps'}),
 S('quick','Quick switch of shooting modes','Vision dock button, press twice','Opens the quick switch page. Press again to go through the preset modes. You choose those modes under Custom Button.',[13,16],{k:'change mode button helmet'}),
 S('camtwice','Custom mode of the camera button','Camera button, press twice','Goes to the custom shooting mode of the camera button and starts shooting.',12,{k:'double press'}),
 S('snap','SnapShot','Camera button, press once while it is off','The camera turns on and starts recording at once. Press again to stop.',12,{def:'Last used shooting settings',opts:'Without the dock the camera switches off right after the shot. With the dock it does so after three idle seconds',k:'quick capture'})]},
{n:'Shooting parameters',p:[14,15],what:'Swipe up from the bottom of the screen. What you can set depends on the shooting mode. Swipe down to go back.',items:[
 S('res','Resolution and aspect ratio',up,'The first row. The manual picture shows 2.7k/4:3, 4k/16:9 and 4k/4:3, with 4k/16:9 chosen.',14,{opts:'4K, 2.7K and 1080p, each in 16:9 and 4:3 (DJI specs page). DJI added 9:16 with the firmware of 13 February 2026',k:'4k 2.7k 1080p vertical'}),
 S('fps','Frame rate',up,'The second row. The manual picture shows 24, 25, 30, 48 and 50, with 30 chosen.',14,{opts:'24 to 60 fps, but 4K in 4:3 goes up to 50 fps (DJI specs page). Slow motion: 120 fps in 4K and 2.7K, 120 or 240 fps in 1080p',k:'fps slow motion'}),
 S('prerec','Pre-Rec',up+' > upper left','In video mode. The camera keeps the last moments from before you press the button and saves them as part of the video.',[14,15],{v:['5 s','10 s','15 s','30 s','1 min','2 min','5 min'],vs:'DJI specs page',k:'pre-record before fishing'}),
 S('loop','Loop Recording',up+' > upper left','In video mode. New video writes over older video at the interval you choose, so the storage does not fill up.',[14,15],{k:'dashcam driving overwrite'}),
 S('eis','EIS mode',up+' > upper right','Electronic image stabilization. RockSteady keeps the feel of the movement. HorizonCorrection keeps the horizon level up to 15° either way and stays wide. HorizonBalancing does so up to 30° either way.',[14,15],{v:['Off','RockSteady','HorizonCorrection','HorizonBalancing'],warn:'Off gives the widest picture. DJI’s specs page says there is no stabilization in slow motion and timelapse.',k:'stabilization shake horizon'}),
 S('fov','Field of view (FOV)',up+' > upper right','How wide the picture is. The manual names only Wide.',[14,15],{opts:'DJI added Natural Wide with the firmware of 24 November 2025',k:'wide angle'}),
 S('gyro','Record with gyro data',up+' > upper right','To save gyro data with a video, turn EIS off and set the FOV to Wide.',15,{k:'gyroflow'})]},
{n:'Image and audio',p:15,what:'Tap the sliders icon on the live view. Tap PRO for the pro settings. The manual describes only a few of them.',items:[
 S('pro','PRO',ia,'Shows the pro settings.',15,{opts:'ISO 100 to 25600. Shutter 1/8000 to 30 s for photos (DJI specs page)',k:'iso shutter exposure'}),
 S('dlog','D-Log M',ia,'Keeps more range in scenes with strong contrast or many colors, for color grading afterwards.',15,{k:'log grading color'}),
 S('tenbit','10-bit color',ia,'Makes color transitions smoother.',15,{k:'10 bit depth'})]},
{n:'Control center',p:[15,16,17],what:'Swipe down from the top of the screen. Swipe up from the bottom to go back.',items:[
 S('custom','Custom Modes',cc,'Saves the settings you use now and lets you choose a scene for them. You call them up again on the screen or with the dock button.',16,{k:'preset save'}),
 S('button','Custom Button',cc,'Sets what the buttons do. When pressing the dock button twice switches modes, you choose here which modes it goes through.',[12,16],{k:'assign function'}),
 S('prompt','Voice Prompt',cc+' > Custom Button','The camera says the shooting mode each time you press the dock button twice. Useful when you cannot see it, such as on a helmet.',16,{v:['On','Off'],k:'speak helmet'}),
 S('wmic','Wireless Microphone',cc,'Links up to two DJI wireless microphone transmitters. The transmitter then records the sound and can start the camera. Once linked, you set its sound here.',[16,17],{warn:'The manual says there is no picture on the dock while you record if you use the camera off the dock with a transmitter. DJI’s firmware of 24 November 2025 changed this.',k:'dji mic bluetooth audio'}),
 S('settings','Settings',cc,'Opens the list of camera settings. See the Settings tab.',17),
 S('bright','Brightness',cc,'The manual names this button and does not explain it.',17,{k:'screen light'}),
 S('lock','Screen Lock',cc,'The manual names this button and does not explain it.',17,{k:'touch'}),
 S('voice','Voice Control',cc,'Control the camera by speaking.',17,{v:['On','Off'],k:'speech command'}),
 S('auto','Auto Recording',cc,'Choose what starts the recording and an interval, and follow the steps on the screen. The camera switches off and then starts recording by itself.',17,{warn:'To end it, first press the camera or dock button to stop the recording. Then stop the task in the control center.',k:'timer interval cycling hiking'})]},
{n:'Storage',p:[17,18],what:'Swipe down from the top of the screen and then swipe left. The amounts on the practice screen are the ones in the manual picture.',items:[
 S('internal','Nano',cc+', then left','The storage inside the camera. Everything you shoot is saved here.',18,{opts:'48 GB you can use in the 64 GB version, 107.6 GB in the 128 GB version (DJI specs page)',k:'built-in memory internal'}),
 S('card','SD Card',cc+', then left','The microSD card in the dock.',18,{opts:'Up to 1 TB (DJI specs page)',warn:'The camera cannot record straight to this card. You copy files to it with Export to SD card.',k:'microsd'}),
 S('export','Export to SD card',cc+', then left','Copies the files from the camera to the card in the dock.',18,{warn:'The camera must be on the dock with the lens facing forward, away from the screen.',k:'copy backup free space'}),
 S('format','Storage',cc+', then left','Here you format the internal storage or the card.',18,{warn:'Everything on it is deleted for good. Copy what you need first.',k:'erase delete format'})]},
{n:'Settings',p:[10,16,18,19],what:'Swipe down and tap the Settings icon. The manual names these settings. It does not show this page or give a full list.',items:[
 S('backup','Built-in Mic Audio Backup',st,'Also records the microphones of the camera when you use wireless ones, in a separate .wav file.',16,{v:['On','Off'],k:'ambient sound wav'}),
 S('reset','Reset Connection',st+' > Wireless Connection','Clears all connections and Wi-Fi passwords. Try it when the DJI Mimo app does not connect.',10,{k:'wifi bluetooth mimo'}),
 S('usbmode','USB mode',st,'Go here and connect again when a phone or computer is not recognized on the cable.',18,{k:'otg transfer'}),
 S('transfer','File transfer option','Connect to a computer','A message on the touchscreen asks which storage you want to copy from.',19,{warn:'The camera cannot shoot while it copies.',k:'copy download computer'})]}
]}})();
