/* Osmo Action 6 touchscreen, manual v1.0 (2025.11). id = name used by the practice screen; v = choices that the source names; def = default that the manual states. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,p,...o});
const live='On the live view',up='Swipe up',ia='Live view > image and audio icon',cc='Swipe down',st='Swipe down > Settings',pl='During playback';
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the four pages that the manual draws: the live view, the shooting parameters, the control center and the storage page. The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Live view',p:15,what:'What is on the screen while you shoot. The numbers on the practice screen are the ones in the manual picture.',items:[
 S('storage','Storage and time left',live,'How much space or recording time is left.',15,{k:'remaining memory card'}),
 S('playback','Playback',live,'Opens the last photo or video. Swipe left from the right edge to go back to the live view.',15,{k:'review watch'}),
 S('double','Play at double speed',pl,'Keep your finger on an empty part of the screen while a video plays.',15,{k:'fast forward'}),
 S('highlight','Highlights',pl,'Tap the highlight icon to mark a moment, so you can find it when you edit. While you record you can mark one too, with the Power/Quick Switch button. The marks show in the DJI Mimo app.',[14,15],{k:'marker bookmark'}),
 S('superslow','Super Slow-Motion',pl,'Go to a point in the video and tap the icon to make a slow clip of it. Preview shows the effect while it is being made, and Cancel stops it. The camera adds frames in between to reach up to 960 fps.',[19,20],{opts:'Up to 6 clips per video. The clips are 1080p',warn:'Only for 16:9 video in 4K, 2.7K or 1080p at 100 fps or more. The first 1.5 and last 2 seconds cannot be used.',k:'960 fps slow motion'}),
 S('mode','Shooting mode',live,'Tap the icon, or swipe left or right, to open the mode page. Swipe to a mode and tap it.',[15,16],{opts:'The manual has no list of the modes. DJI names Photo, Video, SuperNight, Subject Tracking, Slow Motion, Hyperlapse and Timelapse on its specs page',warn:'Slow-motion video has no sound. The sound is saved as a separate file in the same place.',k:'photo video timelapse hyperlapse slow motion night'}),
 S('battery','Battery level',live,'The charge of the camera battery.',15),
 S('image','Image and audio settings',live,'Tap the icon to change picture and sound. See the Image and audio tab.',[15,17],{k:'pro'}),
 S('aperture','Aperture value',live,'Shows the aperture. You choose how it works with Variable Aperture.',[15,17],{opts:'f/2.0 to f/4.0 (DJI specs page)',k:'iris f stop'}),
 S('params','Shooting specifications',live,'Shows resolution, frame rate, stabilization and field of view. Swipe up from the bottom of the screen to change them.',[15,16],{k:'4k resolution fps'}),
 S('zoom','Zoom',live,'Only there in some shooting modes.',15,{opts:'Digital, up to 2x. Not in 38MP and 34MP photos, SuperNight, Subject Tracking, Slow Motion or Timelapse (DJI specs page)',warn:'With the Osmo Action 6 Macro Lens on, zoom is off. Turn the focus ring of that lens to focus by hand.',k:'digital zoom macro'})]},
{n:'Shooting parameters',p:[16,17],what:'Swipe up from the bottom of the screen. What you can set depends on the shooting mode. Swipe down to go back. The picture in the manual has two captions in Chinese; the practice screen leaves them out.',items:[
 S('res','Resolution and aspect ratio',up,'The first row. The manual picture shows 2.7K/4:3, 4K/16:9 and 4K/4:3, with 4K/16:9 chosen.',16,{opts:'8K 16:9, 4K Custom (3840×3840), 4K and 2.7K in 4:3 and 16:9, 1080p 16:9 (DJI specs page). DJI added 8K video with the firmware of 23 December 2025',k:'8k 4k 2.7k 1080p'}),
 S('fps','Frame rate',up,'The second row. The manual picture shows 48, 50, 60, 100 and 120, with 60 chosen, and a line that suggests 50 where the mains is 50 Hz, against flicker.',16,{opts:'8K at 24/25/30 fps. 4K Custom at 24 to 60 fps. 4K and 2.7K at 24 to 120 fps. 1080p at 24 to 240 fps (DJI specs page)',k:'fps flicker'}),
 S('prerec','Pre-Rec',up+' > upper left','In Video mode. The camera keeps the last moments from before you press the button and saves them as part of the video. It uses less storage than recording all the time.',[16,17],{v:['5 s','10 s','15 s','30 s','1 min','2 min','5 min'],vs:'DJI specs page',k:'pre-record before'}),
 S('loop','Loop Recording',up+' > upper left','In Video mode. New video writes over older video at the interval you choose, so the storage does not fill up.',[16,17],{k:'dashcam driving overwrite'}),
 S('aspect','Aspect Ratio',up,'With Custom you record in 4K and crop to a shape such as 16:9 or 9:16 later.',17,{v:['Auto','Custom'],def:'Auto',k:'vertical crop square'}),
 S('eis','EIS mode',up+' > upper right','Electronic image stabilization. RockSteady keeps the feel of the movement. RockSteady+ is stronger and cuts a little off the edges. HorizonBalancing keeps the horizon level up to 45° either way. HorizonSteady keeps it level all the way round.',[16,17],{v:['Off','RockSteady','RockSteady+','HorizonBalancing','HorizonSteady'],warn:'Off gives the widest picture. DJI’s specs page says there is no stabilization in Slow Motion and Timelapse.',k:'stabilization shake horizon'}),
 S('fov','Field of view (FOV)',up+' > upper right','How wide the picture is. The manual names only Wide.',[16,17],{k:'wide angle'}),
 S('gyro','Record with gyro data',up+' > upper right','To save gyro data with a video, turn EIS off and set the FOV to Wide.',17,{k:'gyroflow'})]},
{n:'Image and audio',p:17,what:'Tap the sliders icon on the live view. Tap PRO for the pro settings. The manual describes only a few of them.',items:[
 S('pro','PRO',ia,'Shows the pro settings.',17,{opts:'ISO 100 to 25600, and up to 51200 for video in SuperNight. Shutter 1/8000 to 30 s for photos (DJI specs page)',k:'iso shutter exposure'}),
 S('vap','Variable Aperture',ia,'Choose an aperture mode that fits the light and scene. Which modes there are depends on the shooting mode. The manual does not name them.',17,{k:'iris depth starburst'}),
 S('dlog','D-Log M',ia,'Keeps more range in scenes with strong contrast or many colors, for color grading afterwards.',17,{k:'log grading color'})]},
{n:'Control center',p:[18,19],what:'Swipe down from the top of the screen. Swipe up from the bottom to go back.',items:[
 S('custom','Custom Modes',cc,'Saves the settings you use now and lets you choose a scene for them, so you can call them up again.',18,{k:'preset save'}),
 S('quick','Quick Switch',cc,'Sets which shooting modes the QS button goes through.',18,{k:'qs button'}),
 S('prompt','Voice Prompt',cc+' > Quick Switch','The camera says the shooting mode each time you press the QS button. Useful when you cannot see it, such as on a helmet.',18,{v:['On','Off'],k:'speak helmet'}),
 S('gesture','Gesture Control',cc,'Take a photo or start and stop a recording with a hand gesture.',18,{v:['On','Off'],k:'hand palm'}),
 S('settings','Settings',cc,'Opens the list of camera settings. See the Settings tab.',18),
 S('orient','Orientation Lock',cc,'The manual names this button and does not explain it.',[18,19],{k:'rotation portrait'}),
 S('lock','Screen Lock',cc,'The manual names this button and does not explain it.',[18,19],{k:'touch'}),
 S('voice','Voice Control',cc,'Control the camera by speaking, in English or Simplified Chinese. The screen shows the list of commands.',[18,19],{v:['On','Off'],k:'speech command'}),
 S('front','Full Front Screen',cc,'The manual names this button and does not explain it.',[18,19],{k:'selfie display'})]},
{n:'Storage',p:20,what:'Swipe down from the top of the screen and then swipe left. The amounts, date and time on the practice screen are the ones in the manual picture.',items:[
 S('internal','Internal storage',cc+', then left','The storage inside the camera.',[11,20],{opts:'50 GB that you can use',k:'built-in memory'}),
 S('card','SD Card',cc+', then left','The microSD card, if there is one in the camera.',[11,20],{opts:'Up to 1 TB (DJI specs page)',k:'microsd'}),
 S('format','Format',cc+', then left','Erases the internal storage or the card.',20,{warn:'Everything on it is deleted for good. Copy what you need first.',k:'erase delete'})]},
{n:'Settings',p:[12,14,18,19,21],what:'Swipe down and tap the Settings icon. The manual names these settings. It does not show this page or give a full list.',items:[
 S('wmic','Wireless Microphone',st,'Links up to two DJI wireless microphone transmitters. The transmitter then records the sound and can start the camera. Once linked, you set its sound here.',18,{k:'dji mic bluetooth audio'}),
 S('earbuds','Wireless Earbuds',st,'Records the sound from wireless earbuds. Put them in pairing mode and tap their name.',[18,19],{warn:'They only record. You cannot listen to playback on them.',k:'bluetooth headphones'}),
 S('depth','Depth & Altitude',st,'Saves the depth or altitude with the video. In the DJI Mimo app you can show it on the picture with the dashboard.',19,{k:'dive pressure height'}),
 S('backup','Built-in Mic Audio Backup',st,'Also records the microphones of the camera when you use wireless ones.',19,{v:['Separate .aac file','Extra audio track in the video'],k:'ambient sound'}),
 S('tc','Timecode',st,'Reset the timecode or set it to the system time. A timecode device on the USB-C port can sync it too.',19,{k:'sync'}),
 S('tcd','Timecode Display',st+' > Timecode','Shows the timecode on the live view.',19),
 S('snap','SnapShot',st,'What the camera shoots when you press the shutter button while it is off. It starts with the settings you used last.',14,{def:'Last used shooting settings',k:'quick capture'}),
 S('reset','Reset Connection',st+' > Wireless Connection','Clears all connections and Wi-Fi passwords. Try it when the DJI Mimo app does not connect.',12,{k:'wifi bluetooth mimo'}),
 S('usbmode','USB mode',st,'Go here and connect again when a phone or computer is not recognized on the cable.',21,{k:'otg transfer'})]},
{n:'On the cable',p:[21,22],what:'What the camera asks when you connect it to a computer. The manual does not show this page.',items:[
 S('transfer','Transfer File: USB','Connect to a computer','Copies your files to the computer.',21,{warn:'The camera cannot shoot while it copies.',k:'copy download'}),
 S('webcam','Webcam','Connect to a computer','Uses the camera as a webcam. The bottom of the screen shows Webcam. You can record at the same time with the shutter button.',22,{k:'stream video call'})]}
]}})();
