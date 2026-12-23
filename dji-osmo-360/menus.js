/* Osmo 360 touchscreen, manual v1.2 (2026.06). id = name used by the practice screen; v = choices that the source names; def = default that the manual states. */
const MENUS=(()=>{
const S=(id,n,at,what,p,o={})=>({id,go:id,n,at,what,p,...o});
const live='On the live view',up='Swipe up',ia='Live view > image and audio icon',cc='Swipe down',c2='Swipe down, then left',st='Swipe down > Settings',mp='Live view > mode icon';
return {title:'Touchscreen',frame:'menu.html',intro:'The practice screen shows the pages that the manual draws: the live view, the shooting mode page, the shooting parameters and the two pages of the control center. The manual describes the other pages in words only, so you find their settings beside the picture and not as a made-up screen.',tabs:[
{n:'Live view',p:[13,14],what:'What is on the screen while you shoot. The numbers on the practice screen are the ones in the manual picture.',items:[
 S('storageleft','Storage and time left',live,'How much space or recording time is left.',13,{k:'remaining memory card'}),
 S('playback','Playback',live,'Opens your photos and videos. Swipe left from the right edge to go back to the live view.',13,{k:'review watch'}),
 S('mode','Shooting mode',live,'Tap the icon to open the page where you choose a lens mode and a shooting mode.',13,{k:'photo video panorama'}),
 S('params','Shooting specifications',live,'Shows what you shoot with now. Swipe up from the bottom of the screen to change it.',[13,14],{k:'8k resolution fps'}),
 S('battery','Battery level',live,'The charge of the camera battery.',13),
 S('image','Image and audio settings',live,'Tap the icon to change picture and sound. See the Image and audio tab.',[13,15],{k:'pro'}),
 S('viewswitch','View/lens switch',live,'In 360° mode it switches between the front and the rear view. In single lens mode it switches between the front and the rear lens. The Function button does the same.',[12,13,14],{k:'selfie front back flip'}),
 S('drag','Turn the view',live,'In 360° mode, slide in the middle of the screen to look around.',14,{warn:'This changes only what you see on the screen. The recorded video always holds the whole sphere. Not every shooting mode has it.',k:'pan look around angle'}),
 S('recenter','Recenter the view',live,'In 360° mode, tap the recenter icon, or press the Function button twice. The live view that the manual draws does not show this icon.',[12,14],{k:'center reset view'})]},
{n:'Shooting mode',p:[13,14,18],what:'Tap the mode icon at the lower left of the live view. To go back, tap the chosen mode or swipe up from the bottom.',items:[
 S('lens360','360°',mp,'Panoramic mode. The camera shoots with both lenses at once.',13,{k:'panorama sphere vr'}),
 S('single','Single Lens',mp,'The camera shoots with one lens.',13,{k:'normal flat'}),
 S('modepick','Choose a shooting mode',mp,'Swipe through the icons and tap one. Which modes there are depends on the lens mode. The picture in the manual names only Panoramic Video, so the practice screen has no names for the other two icons.',[13,14],{opts:'The manual has no list of the modes',k:'photo video supernight timelapse'}),
 S('selfie','Selfie Mode',mp+' > 360°','Records only the part on the side of the selfie stick. With the DJI editing software you make a wide video of it in which the stick is not visible.',18,{k:'stick vlog'})]},
{n:'Shooting parameters',p:[14,15],what:'Swipe up from the bottom of the screen. What you can set depends on the shooting mode. Swipe down from the top to go back.',items:[
 S('res','Resolution',up,'The first row. The manual picture shows 4K, 6K and 8K, with 8K chosen.',14,{opts:'360° video up to 8K at 30 fps. Single lens video up to 5K, and up to 4K at 120 fps in Boost Video (DJI specs page)',k:'8k 6k 4k 5k'}),
 S('fps','Frame rate',up,'The second row. The manual picture shows 24, 25 and 30 fps, with 30 chosen.',14,{k:'fps'}),
 S('prerec','Pre-Rec',up+' > upper left','The camera keeps the last moments from before you press the button and saves them as part of the video. It uses less storage than recording all the time.',[14,15],{k:'pre-record before'}),
 S('loop','Loop Recording',up+' > upper left','New video writes over older video at the interval you choose, so the storage does not fill up.',[14,15],{k:'dashcam driving overwrite'}),
 S('eis','EIS mode',up+' > RS','Electronic image stabilization. RockSteady calms the picture and keeps the feel of the movement. HorizonSteady keeps the horizon level all the way round.',15,{v:['Off','RockSteady','HorizonSteady'],warn:'Off gives the widest picture.',k:'stabilization shake horizon'}),
 S('fov','Field of view',up+' > upper right','The manual picture shows Wide here. The manual does not explain it.',14,{k:'fov wide angle'})]},
{n:'Image and audio',p:15,what:'Tap the sliders icon on the live view. Tap PRO for the pro settings. The manual does not show this page or give a list.',items:[
 S('pro','PRO',ia,'Shows the pro settings.',15,{opts:'ISO 100 to 51200 (DJI specs page)',k:'iso shutter exposure'}),
 S('dlog','D-Log M',ia,'Keeps more range in scenes with strong contrast or many colors, for color grading afterwards.',15,{k:'log grading color'}),
 S('recovery','Color Recovery',ia+' > D-Log M','Only with D-Log M. The live view then shows the colors as they can look after grading.',15,{v:['On','Off'],k:'lut preview'})]},
{n:'Control center 1',p:[15,16,17],what:'Swipe down from the top of the screen. Swipe left for the second page. Swipe up from the bottom to go back.',items:[
 S('custom','Custom Modes',cc,'Saves the settings you use now and lets you choose a scene for them, so you can call them up again.',16,{k:'preset save'}),
 S('quick','Quick Switch',cc,'Sets which shooting modes the Quick Switch button goes through.',16,{k:'qs button'}),
 S('prompt','Voice Prompt',cc+' > Quick Switch','The camera says the shooting mode each time you press the Quick Switch button. Useful when you cannot see it, such as on a helmet.',16,{v:['On','Off'],k:'speak helmet'}),
 S('wmic','Wireless Microphone',cc,'Links up to two DJI wireless microphone transmitters. The transmitter then records the sound and can start the camera. Once linked, you set its sound here.',16,{k:'dji mic bluetooth audio'}),
 S('settings','Settings',cc,'Opens the camera settings. See the Settings tab.',16),
 S('orient','Orientation Lock',cc,'The manual names this button and does not explain it.',16,{k:'rotation portrait'}),
 S('lock','Screen Lock',cc,'The manual names this button and does not explain it.',16,{k:'touch'}),
 S('editing','Editing Assistant',cc,'Turn it on before you record. When you edit the video in the DJI software you can go to the selfie view with one click.',[16,17],{v:['On','Off'],warn:'Only for panoramic video.',k:'edit selfie'}),
 S('gesture','Gesture Control',cc,'Take a photo or start and stop a recording with a hand gesture.',17,{v:['On','Off'],k:'hand palm'})]},
{n:'Control center 2',p:[16,17],what:'Swipe down from the top of the screen and then swipe left. Swipe right for the first page.',items:[
 S('protect','Lens Protection Mode',c2,'For use with the transparent lens protectors, which are sold separately. Tap Transparent Lens Protectors before you shoot.',17,{k:'guard cover'}),
 S('voice','Voice Control',c2,'Control the camera by speaking.',17,{v:['On','Off'],k:'speech command'}),
 S('timer','Timer Shooting',c2,'The manual names this button and does not explain it.',17,{k:'self-timer countdown'}),
 S('grid','Grid',c2,'The manual names this button and does not explain it.',17,{k:'lines'}),
 S('earbuds','Wireless Earbuds',c2,'Records the sound from wireless earbuds. Put them in pairing mode and tap their name in the list.',17,{k:'bluetooth headphones'}),
 S('bright','Brightness',c2,'The manual names this button and does not explain it.',17,{k:'screen light'}),
 S('store','Storage',c2,'Shows the storage of the camera. With a microSD card in the camera, pictures and video can go to the card.',17,{opts:'105 GB inside the camera that you can use',k:'microsd card memory'}),
 S('format','Format',c2+' > Storage','Erases the internal storage or the microSD card.',17,{warn:'Everything on it is deleted for good. Copy what you need first.',k:'erase delete'}),
 S('volume','Sounds Volume',c2,'The manual names this button and does not explain it.',17,{k:'speaker beep mute'})]},
{n:'Settings',p:[11,12,16],what:'Swipe down and tap the Settings icon. The manual names these settings. It does not show this page or give a full list.',items:[
 S('snap','SnapShot',st,'What the camera shoots when you press the Shutter/Record button while it is off.',12,{def:'The settings you last used in panoramic mode',k:'quick capture'}),
 S('snapfn','SnapShot for the Function button',st+' > SnapShot > Function button','Turn this on to start recording with the Function button while the camera is off. Then choose the mode it uses.',12,{v:['On','Off'],k:'quick capture'}),
 S('backup','Built-in Mic Audio Backup',st,'Also records the microphones of the camera when you use wireless ones. The sound goes into a separate .wav file.',16,{v:['On','Off'],k:'ambient sound'}),
 S('reset','Reset Connection',st+' > Wireless Connection','Clears all connections and Wi-Fi passwords. Try it when the DJI Mimo app does not connect.',11,{k:'wifi bluetooth mimo'})]},
{n:'On the cable',p:19,what:'What the camera asks when you connect it to a computer. The manual does not show this page.',items:[
 S('transfer','Transfer File: USB','Connect to a computer','Copies your files to the computer. If it stops, connect the cable again.',19,{warn:'The camera cannot shoot while it copies.',k:'copy download'})]}
]}})();
