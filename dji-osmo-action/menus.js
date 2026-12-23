/* Osmo Action (2019) touchscreen: manual v1.0, DJI's support page (SP) and DJI's release notes (RN). v = choices that DJI names. */
const MENUS=(()=>{
/* src: where a fact that is not in the manual comes from */
const SP='DJI support page',RN=n=>'DJI release notes, '+n;
const S=(id,n,at,what,p,o={})=>{const {v,src,opts,...r}=o,t=[v&&v.join(', '),opts].filter(Boolean).join('. ');return {id,go:id,n,at,what:src&&!t?what+' ('+src+')':what,...(p?{p}:{}),...(t?{opts:t+(src?' ('+src+')':'')}:{}),...r}};
const dn='Swipe down',st='Swipe down > Settings',up='Swipe up',le='Swipe left',ri='Swipe right',cv='Camera view';
return {title:'Touchscreen',intro:'The manual describes the touchscreen in words and does not show its pages. So this is a list of the settings, not a working copy of the screen. The gestures work on the rear screen only.',tabs:[
{n:'Shooting mode',p:[7,8,10],what:'How you choose what the camera shoots.',items:[
 S('mode','Shooting mode',cv+' > icon at the bottom left','Tap the camera icon and choose the mode.',10,{k:'video photo hdr slow motion timelapse'}),
 S('video','Video',cv,'Normal video, up to 4K at 60 fps.',12,{src:SP,opts:'4K 16:9, 2.7K 16:9: 24 to 60 fps. 4K 4:3, 2.7K 4:3: 24 to 30 fps. 1080p: 24 to 240 fps. 720p: 200 or 240 fps',k:'4k 2.7k 1080p fps'}),
 S('hdr','HDR Video',cv,'A video mode with its own settings for resolution and frame rate.',[4,12,13],{src:SP,opts:'4K, 2.7K or 1080p at 24, 25 or 30 fps',warn:'RockSteady does not work together with HDR (DJI support page).',k:'contrast dynamic range'}),
 S('slow','Slow Motion',cv,'Video that plays slower than it was shot.',[12,13],{src:SP,opts:'4 or 8 times slower, in 1080p or 720p',k:'speed 4x 8x'}),
 S('timelapse','Timelapse',cv,'Takes a picture at a set interval and turns them into a video.',[12,13],{src:SP,opts:'Interval 0.5 to 30 s, in 4K, 2.7K or 1080p',k:'interval'}),
 S('photo','Photo',cv,'Single photos, several at once, or with a timer.',[12,13],{src:SP,opts:'Single shot. AEB. Burst of 3, 5 or 7. Timed, every 0.5 to 125 s. Countdown of 1, 2, 3, 5 or 10 s',k:'burst aeb timer countdown still'}),
 S('hyper','Hyperlapse',cv,'A shooting mode that firmware v01.06.00.20 added. The manual does not have it.',0,{src:RN('30 September 2019'),k:'moving timelapse'}),
 S('loop','Loop Recording',cv,'A shooting mode that firmware v01.07.00.20 added. The manual does not have it.',0,{src:RN('3 December 2019'),k:'dashcam overwrite'}),
 S('twofinger','Change to the other screen',cv,'Tap twice with two fingers on the rear screen. The camera view goes to the front screen, or back.',10,{k:'selfie front screen vlog'})]},
{n:'Swipe up',p:9,what:'Swipe up, then left or right, for the settings of the shooting mode. What you see depends on the mode.',items:[
 S('ratio','Photo ratio',up,'The shape of the photo.',9,{k:'aspect ratio'}),
 S('count','Countdown time',up,'How long the camera waits before it takes the photo.',9,{src:SP,v:['1 s','2 s','3 s','5 s','10 s'],k:'self timer'}),
 S('res','Resolution',up,'How many pixels the video has.',9,{k:'4k 2.7k 1080p frame rate fps'}),
 S('rock','RockSteady',up+', in Video mode','Tap it to turn the electronic image stabilization on or off.',9,{v:['On','Off'],warn:'It needs a firmware update, and it does not work in some resolutions.',k:'stabilization shake eis'})]},
{n:'Swipe left',p:9,what:'Swipe left for exposure and picture settings.',items:[
 S('auto','Exposure, Auto mode',le+' > exposure icon','The camera sets the ISO inside the limits you choose. You set the EV and the highest ISO.',9,{src:SP,opts:'ISO 100 to 3200',k:'ev brightness iso max gain'}),
 S('manual','Exposure, Manual mode',le+' > exposure icon','You set the shutter speed and the ISO yourself.',9,{src:SP,opts:'ISO 100 to 3200. Shutter 1/8000 to 120 s',warn:'You can only set the highest ISO when the ISO is on auto.',k:'shutter iso gain'}),
 S('wb','White balance',le+' > camera icon','Sets what the camera sees as white.',9,{k:'color temperature kelvin'}),
 S('color','Color mode',le+' > camera icon','D-Cinelike keeps more brightness and color information, for color work afterwards.',9,{v:['Normal','D-Cinelike'],k:'log flat grading'}),
 S('dewarp','Dewarp',le+' > camera icon','Turn it on or off here. The manual does not explain it.',9,{v:['On','Off'],k:'fisheye distortion'}),
 S('format','Format',le+' > camera icon','The file format.',9,{src:SP,opts:'Photo: JPEG or JPEG+DNG. Video: MOV or MP4 (H.264)',k:'raw dng jpeg mov mp4'})]},
{n:'Swipe right',p:10,what:'Swipe right to look at what you shot, then left or right to go through it.',items:[
 S('play','Playback',ri,'Tap a video to play it. Tap the icons to add a favorite or to delete.',10,{k:'review watch delete favorite'}),
 S('sort','View by category',ri+' > icon at the top left','Shows photos and videos by category.',10,{k:'album'}),
 S('pbright','Brightness in playback',ri,'Move the slider on the left side of the screen.',10),
 S('pvol','Volume in playback',ri+' > a video','Move the slider on the right side of the screen.',10,{k:'sound'}),
 S('bursts','Timed and burst photos',ri+' > icon at the bottom','Tap the icon in the middle at the bottom to see the separate photos.',10)]},
{n:'Swipe down',p:[8,9],what:'Swipe down for the quick icons and the settings.',items:[
 S('custom','Custom mode',dn,'Tap the icon, then tap it again to save the settings you use now. Swipe left or right to choose a saved mode. Tap Delete at the bottom right to remove one.',8,{opts:'Up to five',k:'preset save'}),
 S('bright','Brightness',dn,'Move the slider to make the screen brighter or darker.',8,{k:'display'}),
 S('lock','Screen lock',dn,'Locks the screen. To unlock it, tap the screen and move the slider.',8,{k:'touch'}),
 S('settings','Settings',dn,'Opens the list of settings. See the Settings tab.',8),
 S('flip','Screen flip',dn,'Sets which way up the picture on the screen is.',9,{v:['Up','Down','Automatic'],k:'rotate orientation'}),
 S('spot','Spot metering',dn,'Once it is on, hold your finger on the part of the screen that must be exposed well. Tap again for AE lock. Hold the screen again to stop AE lock.',9,{v:['On','Off'],k:'exposure lock ae'}),
 S('voiceq','Voice control',dn,'Turns voice control on or off.',9,{v:['On','Off'],k:'speech command'}),
 S('fs','Front screen settings',dn,'Shows the picture on the front screen full, or with bars.',9,{v:['Full screen','Letterbox'],k:'selfie'})]},
{n:'Settings',p:[8,9],what:'Swipe down and tap the Settings icon.',items:[
 S('voice','Voice Control',st+' > Quick Actions','Control the camera by speaking, in English or Mandarin Chinese.',8,{opts:'Commands: Start Recording, Stop Recording, Take Photo, Screen Switch, Shut Down',k:'speech hands free'}),
 S('snap','SnapShot',st+' > Quick Actions','What the camera shoots when you press the shutter button while it is off or asleep.',8,{v:['Video','Photo','Slow Motion','HDR Video','Burst','Timed','AEB','Custom mode','Timelapse'],k:'quick start'}),
 S('quick','Quick Switch',st+' > Quick Actions','Which modes the Quick Switch button offers.',8,{v:['Video','Photo','Slow Motion','HDR Video','Burst','Timed','AEB','Custom mode','Timelapse'],k:'qs button'}),
 S('wireless','Wireless Connection',st+' > General','Wireless Info shows the name and password of the camera. You also set the Wi-Fi frequency here. Reset Connection resets the Wi-Fi password and all connections.',8,{k:'wifi bluetooth mimo reset'}),
 S('wind','Wind Noise Reduction',st+' > General','Turns wind noise reduction on or off.',8,{v:['On','Off'],k:'wind audio'}),
 S('sounds','Sounds',st+' > General','How loud the sounds of the camera are.',8,{v:['High','Medium','Low','Off'],k:'beep volume silent'}),
 S('grid','Grid',st+' > General','Turns the grid lines on or off.',8,{v:['On','Off'],k:'lines thirds'}),
 S('face','Face-Oriented Exposure',st+' > General','When the camera sees a face, it sets the exposure for that face.',8,{k:'brightness portrait'}),
 S('flicker','Anti-Flicker',st+' > General','Stops lights from flickering in the picture. Choose the frequency of the mains power where you are.',8,{k:'50hz 60hz lamp'}),
 S('sleep','Screen Auto Sleep',st+' > General','How long it takes before the camera goes to sleep.',8,{k:'screen off battery'}),
 S('autooff','Auto Power Off',st+' > General','How long it takes before the camera turns itself off.',8,{k:'timer'}),
 S('led','LED',st+' > General','Turns the two status LEDs on or off.',9,{v:['On','Off'],k:'light lamp'}),
 S('language','Language',st+' > General','The language of the screens.',9,{opts:'English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German or French. Later firmware added Spanish, Russian, Italian, Brazilian Portuguese, Thai and Arabic (release notes)'}),
 S('date','Date/Time',st+' > General','Sets the clock.',9),
 S('erase','Format SD Card',st+' > General','Erases the microSD card.',9,{warn:'Copy what you want to keep first.',k:'erase delete'}),
 S('factory','Factory Reset',st+' > General','Puts all settings back as they were when new.',9,{k:'default'}),
 S('about','About',st+' > General','Shows the name, serial number, firmware version and regulatory information.',9,{k:'version'})]}
]}})();
