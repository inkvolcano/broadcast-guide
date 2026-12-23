/* Osmo Action 5 Pro touchscreen, manual v1.0 (2024.09). id = name used by the practice screen; v = choices that the source names; def = default that the manual states. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,p,...o});
const live='On the live view',up='Swipe up',ia='Live view > sliders icon',cc='Swipe down',st='Swipe down > Settings',pl='During playback';
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the three pages that DJI shows: the live view on the front screen (product photo), the control center and the storage page (manual). The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Live view',p:[17,18],what:'What is on the screen while you shoot. The manual says it shows the shooting mode, the battery level and the card information. It does not draw the page, so the practice screen shows the front screen from DJI\'s product photo.',items:[
 S('timeleft','Storage and time left',live,'Reads 1h03m in DJI\'s photo. The manual says that the live view shows information about the microSD card.',17,{k:'remaining memory card'}),
 S('battery','Battery level',live,'The charge of the camera battery.',17),
 S('playback','Playback',live,'Tap the icon to play back what you shot.',[17,22],{k:'review watch'}),
 S('highlight','Highlights',pl,'Tap the highlight icon to mark a moment, so you can find it when you edit. While you record you can mark one too, with the Quick Switch button. The marks show in the DJI Mimo app.',[17,22,23],{k:'marker bookmark'}),
 S('superslow','Super Slow-Motion',pl,'Go to a point in the video and tap the icon to make a slow clip of it. Preview shows the effect while it is being made, and Cancel stops it. The camera makes extra frames, four times as many, to reach up to 960 fps.',23,{opts:'Up to 6 clips per video. The clips are 1080p',warn:'Only for 16:9 video in 4K, 2.7K or 1080p at 100 fps or more. The first 1.5 and last 2 seconds cannot be used. DJI added 4:3 video with the firmware of 26 November 2024.',k:'960 fps slow motion'}),
 S('mode','Shooting mode',live,'Shows the mode. Swipe left or right on the live view to go to video, photo and the other modes.',[17,18],{opts:'The manual has no list of the modes. It names Video, Photo, SuperNight and slow motion. DJI\'s specs page also names Subject Tracking and Timelapse',k:'photo video timelapse slow motion night'}),
 S('image','Image and audio settings',live,'Tap the sliders icon to change picture and sound. See the Image and audio tab.',21,{k:'pro'}),
 S('params','Shooting settings',live,'Reads 4K30/RS/UW in DJI\'s photo. Swipe up from the bottom of the screen to change the settings of this mode.',[18,20],{k:'4k resolution fps'}),
 S('zoom','Zoom',live,'Reads 1.0x in DJI\'s photo. The manual does not describe it.',18,{opts:'Digital, up to 2x. Not in Slow Motion or Timelapse (DJI specs page)',k:'digital zoom'})]},
{n:'Shooting parameters',p:[18,20,21],what:'Swipe up from the bottom of the screen. What you can set depends on the shooting mode. The manual does not show this page.',items:[
 S('res','Resolution',up,'How many pixels the video has.',[18,20],{opts:'4K and 2.7K in 4:3 and 16:9, 1080p in 16:9 (DJI specs page)',k:'4k 2.7k 1080p'}),
 S('fps','Frame rate',up,'How many pictures per second the video has.',20,{opts:'4K and 2.7K at 24 to 120 fps. 1080p at 24 to 240 fps. SuperNight at 24 to 60 fps (DJI specs page)',k:'fps'}),
 S('aspect','Aspect ratio',up,'The shape of the picture.',[18,20],{k:'4:3 16:9'}),
 S('count','Countdown time',up,'How long the camera waits before it shoots.',18,{k:'self timer'}),
 S('burst','Burst',up,'For photos. Takes several photos in a row for fast movement. Which speeds there are depends on the aspect ratio.',20,{warn:'When it is Off the camera takes one photo.',k:'continuous fast'}),
 S('prerec','Pre-Rec',up+' > upper left','In Video and SuperNight mode. The camera keeps the last moments from before you press the button and saves them as part of the video. It uses less storage than recording all the time.',20,{v:['5 s','10 s','15 s','30 s','1 min','2 min','5 min'],vs:'DJI specs page',k:'pre-record before'}),
 S('loop','Loop Recording',up+' > upper left','In Video and SuperNight mode. New video writes over older video at the interval you choose, so the card does not fill up.',20,{k:'dashcam driving overwrite'}),
 S('eis','EIS mode',up+' > upper right','Electronic image stabilization, in Video and SuperNight mode. RockSteady keeps the feel of the movement. RockSteady+ is stronger and cuts a little off the edges. HorizonBalancing reduces tilting up to 45° either way. HorizonSteady keeps the horizon level all the way round.',20,{v:['Disabled','RockSteady','RockSteady+','HorizonBalancing','HorizonSteady'],warn:'Disabled gives the widest picture. DJI\'s specs page says there is no stabilization in Slow Motion and Timelapse. HorizonSteady works in 2.7K and 1080p and HorizonBalancing in 4K, 2.7K and 1080p, both only for 16:9 up to 60 fps.',k:'stabilization shake horizon'}),
 S('gyro','Record with gyro data',up,'To save gyro data with a video, turn EIS off and set the FOV of the camera to Wide.',21,{k:'gyroflow fov'})]},
{n:'Image and audio',p:21,what:'Tap the sliders icon on the live view. Tap PRO for the pro settings. The manual does not show this page.',items:[
 S('pro','PRO',ia,'Shows the pro settings.',21,{opts:'ISO 100 to 25600 for photos and 100 to 51200 for video. Shutter 1/8000 to 30 s for photos (DJI specs page)',k:'iso shutter exposure'}),
 S('adjust','Image Adjustment',ia,'Sets the texture and the noise reduction.',21,{k:'sharpness noise'}),
 S('colors','Colors',ia,'Normal in 8 or 10 bit. HLG keeps more range for an HDR screen that can show HLG. D-Log M keeps more range for color grading afterwards.',21,{v:['Normal 8bit','Normal 10bit','HLG 10bit','D-Log M 10bit'],k:'log grading hdr hlg'}),
 S('recovery','Color Recovery',ia,'With D-Log M on, shows on the live view what the picture looks like with normal color.',21,{v:['On','Off'],k:'lut preview'}),
 S('channel','Channel',ia,'One of the sound settings. The manual names it and does not explain it.',21,{k:'mono stereo'}),
 S('wind','Wind Noise Reduction',ia,'Makes the wind softer in the sound of the built-in microphones.',21,{v:['On','Off'],warn:'It does nothing when you use an external microphone.',k:'wind'}),
 S('micset','Microphone',ia,'One of the sound settings. The manual names it and does not explain it.',21,{k:'audio'})]},
{n:'Control center',p:[21,22],what:'Swipe down from the top of the screen.',items:[
 S('custom','Custom Modes',cc,'Make and manage your own modes with saved settings.',[21,22],{k:'preset save'}),
 S('quick','Quick Switch',cc,'Sets which shooting modes the Quick Switch button goes through, and Voice Prompt.',22,{k:'qs button'}),
 S('prompt','Voice Prompt',cc+' > Quick Switch','The camera says the shooting mode each time you change it with the Quick Switch button. Useful when you cannot see it, such as on a helmet.',22,{v:['On','Off'],k:'speak helmet'}),
 S('bright','Brightness',cc,'The brightness of the screen. The manual names this button and does not explain it.',22,{k:'display light'}),
 S('settings','Settings',cc,'Opens the camera settings. See the Settings tab.',22),
 S('orient','Orientation Lock',cc,'The manual names this button and does not explain it.',22,{k:'rotation portrait'}),
 S('lock','Screen Lock',cc,'The manual names this button and does not explain it.',22,{k:'touch'}),
 S('voice','Voice Control',cc,'Control the camera by speaking, in English or Simplified Chinese.',22,{v:['On','Off'],opts:'English commands: Start Recording, Stop Recording, Take Photo, Shut Down',k:'speech command'}),
 S('front','Full Front Screen',cc,'The manual names this button and does not explain it.',22,{k:'selfie display'})]},
{n:'Storage',p:18,what:'Swipe down from the top of the screen and then swipe left. The amounts, date and time on the practice screen are the ones in the manual picture.',items:[
 S('internal','Internal storage',cc+', then left','The storage inside the camera.',18,{opts:'47 GB that you can use (DJI specs page). The manual picture shows 47.8 GB',k:'built-in memory'}),
 S('card','SD Card',cc+', then left','The microSD card, if there is one in the camera. With a card in, all photos and videos can be saved on it.',18,{opts:'Up to 1 TB (DJI specs page)',k:'microsd'}),
 S('format','Storage: format',cc+', then left','Tap Storage to erase the internal storage or the card.',18,{warn:'Everything on it is deleted for good. Copy what you need first.',k:'erase delete'})]},
{n:'Settings',p:[14,15,22,24,25],what:'Swipe down and tap the Settings icon. The manual names these settings. It does not show this page or give a full list.',items:[
 S('wmic','Wireless Microphone',st,'Links up to two DJI wireless microphone transmitters over Bluetooth. The transmitter then records the sound and can start the camera. Once linked, you set its sound here.',[24,25],{k:'dji mic bluetooth audio'}),
 S('backup','Built-in Mic Audio Backup',st,'Also records the microphones of the camera when you use wireless ones, as a separate .wav file.',25,{v:['On','Off'],k:'ambient sound'}),
 S('depth','Depth & Altitude',st,'Saves the depth or altitude with the video. In the DJI Mimo app you can show it on the picture with the dashboard.',25,{v:['Diving','Hiking & Parachuting'],k:'dive pressure height'}),
 S('tc','Timecode',st,'Reset the timecode or set it to the system time. A timecode device on the USB-C port can sync it too.',22,{k:'sync'}),
 S('tcd','Timecode Display',st+' > Timecode','Shows the timecode on the live view.',22),
 S('snap','SnapShot',st,'What the camera shoots when you hold the shutter button while it is off. The manual says that it is on by default, but not where its settings are.',[14,17],{k:'quick capture'}),
 S('reset','Reset Connection',cc+' > Wireless Connection','Clears all connections and Wi-Fi passwords. Try it when the DJI Mimo app does not connect.',15,{k:'wifi bluetooth mimo'}),
 S('usbmode','USB Mode',st,'Go here and connect again when a phone is not recognized on the cable.',24,{k:'otg transfer'})]},
{n:'On the cable',p:[23,25],what:'What the camera asks when you connect it to a computer. The manual does not show this page.',items:[
 S('transfer','Transfer File: USB','Connect to a computer','Copies your files to the computer.',23,{warn:'The camera cannot shoot while it copies.',k:'copy download'}),
 S('webcam','Webcam','Connect to a computer','Uses the camera as a webcam. The bottom of the screen shows Webcam. You can record at the same time with the shutter button, and set the exposure, white balance and FOV on the right side of the screen.',25,{k:'stream video call'})]}
]}})();
