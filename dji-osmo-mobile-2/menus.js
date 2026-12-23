/* What the buttons, lights and icons do. All of it from the manual; p = page.
 set, act = what changes on the practice panel. need: on / off = only then. hot = place in the camera view (ui.js). */
const MENUS={frame:'menu.html',tabs:[
{n:'Power/Mode button',c:'mode',items:[
 {id:'m-bat',n:'Press once: battery level',at:'Off',p:[8,9],need:'off',what:'The battery lights show how full the battery is. Choose a level to see the lights.',pick:'bat',vals:[['3','67 to 100%'],['2','34 to 66%'],['1','16 to 33%'],['low','1 to 15%'],['0','0%']]},
 {id:'m-on',n:'Hold 1.5 seconds: power on',at:'Off',p:8,need:'off',what:'Turns the gimbal on. Hold it upright and still while it starts. It always starts in Follow mode.',set:{on:true}},
 {id:'m-mode',n:'Press once: Follow or Free',at:'On',p:8,need:'on',what:'Changes between the two gimbal modes. Follow: the phone follows the handle. Free: the phone stays where it points, whatever you do with the handle.',act:'mode'},
 {id:'m-center',n:'Press twice quickly: center',at:'On',p:[8,9,12],need:'on',what:'Brings the phone back to the center. Try this too when the status light blinks yellow. It lands within 1.5° of the true center, and you can fine-tune it with the joystick.',set:{sys:'lock'}},
 {id:'m-flip',n:'Press three times quickly: front or rear camera',at:'On',p:8,need:'on',what:'Switches between the front and rear camera of the phone. This does not work while you record video, and it stops ActiveTrack.'},
 {id:'m-off',n:'Hold 1.5 seconds: power off',at:'On',p:8,need:'on',what:'Turns the gimbal off.',set:{on:false}}]},
{n:'Joystick and zoom slider',c:'joystick',items:[
 {id:'j-move',n:'Joystick, move: tilt and pan the phone',at:'On',p:10,need:'on',what:'Up and down tilts the phone, left and right pans it. You can set the direction in the DJI GO app. In Flashlight mode left and right does nothing.'},
 {id:'z-slide',n:'Zoom slider, push up or down: zoom',at:'On',p:10,need:'on',what:'Zooms in and out.'}]},
{n:'Shutter/Record button',c:'shutter',items:[
 {id:'s-photo',n:'Press once: photo',at:'Photo mode',p:[9,10],need:'on',what:'Takes a photo. The status light blinks green. Choose photo or video with the switch in the DJI GO app.',set:{sys:'init'}},
 {id:'s-rec',n:'Press once: start or stop recording',at:'Video mode',p:[9,10],need:'on',what:'Starts or stops recording. The status light blinks red while it records.',set:{sys:'rec'}},
 {id:'s-hold',n:'Press and hold: burst',at:'Photo mode, iOS only',p:10,need:'on',what:'Takes a burst of photos. Only with an iPhone.'}]},
{n:'Lights',c:'status',items:[
 {id:'l-sys',n:'System status light',at:'Right of the battery lights',p:9,what:'Shows what the gimbal is doing. If it blinks yellow, press the Power/Mode button twice to center the phone.',pick:'sys',vals:[['ok','Working normally, or upgrade done'],['init','Starting up, or taking photos'],['lock','Locked, or centered again'],['err','Not working normally'],['rec','Recording'],['up','Firmware upgrade running'],['fail','Firmware upgrade failed']]},
 {id:'l-bat',n:'Battery lights',at:'Above the joystick',p:[5,9],what:'Three lights that show the battery level. During charging they blink, and they stay white when the battery is full.',pick:'bat',vals:[['3','67 to 100%'],['2','34 to 66%'],['1','16 to 33%'],['low','1 to 15%'],['0','0%'],['full','Charging done']]}]},
{n:'Camera view in DJI GO',c:'v-switch',view:true,items:[
 {id:'v-conn',n:'Connection status',p:14,what:'Shows whether the app and the gimbal are connected.'},
 {id:'v-switch',n:'Photo or video',p:14,what:'Slide it to change between photo and video.'},
 {id:'v-mode',n:'Photo or video modes',p:14,what:'Shows the mode you are in, and lets you choose another one.',opts:'Photo: single shot, 2, 5 or 10 second interval, HDR (not on some Android phones). Video: Standard, Slow Motion (iOS only), Timelapse, Hyperlapse, Motionlapse (up to 5 camera positions)'},
 {id:'v-shutter',n:'Shutter/Record button',p:14,what:'Takes a photo, or starts or stops recording.'},
 {id:'v-flip',n:'Front or rear camera',p:14,what:'Switches between the front and rear camera of the phone.'},
 {id:'v-play',n:'Playback',p:15,what:'Shows your photos and videos.'},
 {id:'v-track',n:'Metering or ActiveTrack',p:15,what:'Tap to change between the two. Metering: tap the picture to focus and measure the light, swipe up or down for the exposure, tap and hold to lock it, tap again to unlock. ActiveTrack: mark something on the screen and the gimbal follows it. Use the joystick to move it in the picture. Answering a call stops recording and ActiveTrack.'},
 {id:'v-set',n:'Settings',p:15,what:'Settings of the camera and gimbal, information about the device, and livestreaming. See the last tab for the gimbal.',opts:'Camera, Gimbal, General, Live'},
 {id:'v-gim',n:'Gimbal preferences',p:[15,16],what:'Opens Scene Mode and Tilt Axis Lock. See the last tab.'},
 {id:'v-cam',n:'Camera preferences',p:16,what:'Sets the video resolution and the flash, and turns beauty effects or a grid on. Manual Adjustment gives you ISO, shutter speed and white balance, on iOS only.'},
 {id:'v-home',n:'Home',p:16,what:'Goes to the home screen of the app.'},
 {id:'v-flash',n:'Flash status',p:16,what:'Shows the state of the flash.'},
 {id:'v-bat',n:'Battery level',p:16,what:'Shows how full the battery of the gimbal is.'},
 {id:'v-gmode',n:'Gimbal mode',p:16,what:'Shows the gimbal mode.',opts:'Follow, Free'},
 {id:'v-pinch',n:'Zoom with two fingers',p:16,what:'Spread two fingers on the screen to zoom in, pinch to zoom out. This only works in Metering mode.'}]},
{n:'Settings in DJI GO',c:'v-set',view:true,hot:'v-set',items:[
 {id:'g-scene',n:'Scene Mode',p:16,what:'Sets how fast the phone follows the handle. Sport is faster, Walk is slower.',opts:'Sport, Walk',hot:'v-gim'},
 {id:'g-tilt',n:'Tilt Axis Lock',p:16,what:'Keeps the tilt at the angle it has now.',hot:'v-gim'},
 {id:'g-hor',n:'Horizontal Calibration',p:15,what:'Use this when the horizon is not level. You set a positive or negative value.'},
 {id:'g-auto',n:'Auto Calibration',p:15,what:'Use this when the picture drifts. Hold the gimbal still and upright and do not touch it. This does not work with the phone in portrait.'},
 {id:'g-jdir',n:'Joystick Control Direction',p:15,what:'With Free, the joystick tilts and pans at the same time.'},
 {id:'g-lr',n:'Invert Joystick Left/Right Operation',p:15,what:'Turns left and right around.'},
 {id:'g-ud',n:'Invert Joystick Up/Down Operation',p:15,what:'Turns up and down around.'},
 {id:'g-cam',n:'Camera',p:15,what:'Video resolution (depends on the phone), panorama quality, and reset of the camera settings.'},
 {id:'g-gen',n:'General',p:15,what:'Shows the firmware version and the device name.'},
 {id:'g-live',n:'Live',p:15,what:'Livestreams to social networks.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>{i.go=i.id;i.at??='In the app'})});
