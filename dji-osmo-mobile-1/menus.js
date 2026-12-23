/* What the buttons, lights and icons do. All of it from the manual; p = page.
 set, act = what changes on the practice panel. need: on / off = only then. hot = place in the camera view (ui.js). */
const MENUS={frame:'menu.html',tabs:[
{n:'Power switch',c:'power',items:[
 {id:'p-on',n:'Pull down and hold 1.5 seconds: on',at:'Off',p:9,need:'off',what:'Turns the gimbal on. Put a phone in first: without one the gimbal does not work. Hold it upright and still while it starts.',set:{on:true}},
 {id:'p-sleep',n:'Pull down and let go: sleep or wake',at:'On',p:[9,11],need:'on',what:'Goes into or out of sleep mode. The system status light pulses slowly in green while the gimbal is in standby.',act:'sleep'},
 {id:'p-off',n:'Pull down and hold 1.5 seconds: off',at:'On',p:9,need:'on',what:'Turns the gimbal off.',set:{on:false}}]},
{n:'Trigger and joystick',c:'trigger',items:[
 {id:'t-lock',n:'Trigger, hold: Lock Mode',at:'On',p:11,need:'on',what:'The phone keeps pointing the same way, whatever you do with the handle, until you let go.',set:{sys:'lock'}},
 {id:'t-2',n:'Trigger, tap twice: center',at:'On',p:11,need:'on',what:'Brings the phone back to the center. Try this too when the system status light blinks yellow.',set:{sys:'ok'}},
 {id:'t-3',n:'Trigger, tap three times: front or rear camera',at:'On',p:11,need:'on',what:'Switches between the front and rear camera of the phone. If you do this while recording, the recording stops.',set:{sys:'ok',cam:'ok'}},
 {id:'t-zoom',n:'Trigger, hold, and joystick up or down: zoom',at:'On',p:11,need:'on',what:'Zooms in and out. Only in Metering Mode of the DJI GO app, and only with the rear camera of the phone.',set:{sys:'lock'}},
 {id:'j-move',n:'Joystick, move: tilt and pan the phone',at:'On',p:9,need:'on',what:'Up and down tilts, left and right pans. You can set the direction in the DJI GO app. In Flashlight Mode left and right does nothing.',set:{sys:'ok'}}]},
{n:'Shutter and record buttons',c:'shutter',items:[
 {id:'s-1',n:'Shutter button, press: photo',at:'On',p:[9,10],need:'on',what:'Takes a photo with the settings of the DJI GO app. The camera status light blinks green.',set:{cam:'photo'}},
 {id:'s-hold',n:'Shutter button, hold: burst',at:'On, iOS only',p:[9,10],need:'on',what:'Takes photos one after another. Only with an iPhone. The camera status light blinks green for each shot.',set:{cam:'burst'}},
 {id:'r-1',n:'Record button, press: start or stop recording',at:'On',p:10,need:'on',what:'Starts recording video. Press it again to stop. The camera status light blinks slowly in red while it records.',set:{cam:'rec'}}]},
{n:'Lights',c:'status',items:[
 {id:'l-cam',n:'Camera status light',at:'Left edge of the panel',p:10,what:'Shows what the camera is doing.',pick:'cam',vals:[['off','No device connected'],['ok','Camera works normally'],['photo','Taking a photo'],['timer','Self-timer'],['burst','Burst'],['rec','Recording']]},
 {id:'l-sys',n:'System status light',at:'Right edge of the panel',p:[6,11],what:'Shows what the gimbal is doing. When charging is done it stays green. If it blinks yellow, tap the trigger twice to center the phone.',pick:'sys',vals:[['ok','Works normally, or upgrade done'],['init','Starting up, or waking'],['sleep','Standby'],['lock','Trigger held, Lock Mode'],['err','Not working normally'],['charge','Charging'],['low','Battery low'],['crit','Battery very low'],['fail','Not a DJI battery, or upgrade failed']]}]},
{n:'Camera view in DJI GO',c:'v-switch',view:true,items:[
 {id:'v-conn',n:'Connection status',p:15,what:'Shows whether the app and the gimbal are connected.'},
 {id:'v-switch',n:'Photo or video',p:15,what:'Slide it to change between photo and video.'},
 {id:'v-mode',n:'Photo or video settings',p:15,what:'Shows the mode you are in, and lets you choose another one. For a timelapse, turn Tripod Mode on when the gimbal stands on something steady: it locks the motors. Turn it off when you hold the gimbal.',opts:'Photo: single shot, 2, 5 or 10 second interval, HDR (not on some Android phones). Video: Normal, Slow Motion (iOS only), Timelapse, Motion Timelapse (up to 5 camera positions)'},
 {id:'v-shutter',n:'Shutter/Record button',p:15,what:'Takes a photo in Photo Mode, and records video in Video Mode.'},
 {id:'v-flip',n:'Front or rear camera',p:15,what:'Switches between the front and rear camera of the phone.'},
 {id:'v-play',n:'Playback',p:15,what:'Shows your photos and videos.'},
 {id:'v-track',n:'Metering or ActiveTrack',p:16,what:'Tap to change between the two. Metering Mode: tap the picture to focus and to set the exposure by hand. ActiveTrack: mark something on the screen and the gimbal follows it. Tap the record button to start, and use the joystick to move the subject in the picture. A phone call stops the recording.'},
 {id:'v-set',n:'Settings',p:16,what:'Settings of the camera and gimbal, information about the device, and livestreaming. See the last tab for the gimbal.',opts:'Camera, Gimbal, General, Livestream'},
 {id:'v-gim',n:'Gimbal preferences',p:16,what:'Opens Scene Mode and Tilt Axis Lock. See the last tab.'},
 {id:'v-cam',n:'Camera preference',p:17,what:'Sets the video resolution and the flash, and turns a grid on. Manual Adjustment gives you ISO, shutter speed and white balance, on iOS only.'},
 {id:'v-home',n:'Home',p:17,what:'Goes to the home screen of the app.'},
 {id:'v-flash',n:'Flash status',p:17,what:'Shows the state of the flash.'},
 {id:'v-bat',n:'Battery level',p:17,what:'Shows the battery level.'},
 {id:'v-pinch',n:'Zoom with two fingers',p:17,what:'Spread two fingers on the screen to zoom in, pinch to zoom out. Only in Metering Mode and with the rear camera.'}]},
{n:'Settings in DJI GO',c:'v-set',view:true,hot:'v-set',items:[
 {id:'g-scene',n:'Scene Mode',p:16,what:'Sets how fast the phone follows the handle. Sport Mode is faster, Walk Mode is slower.',opts:'Sport Mode, Walk Mode',hot:'v-gim'},
 {id:'g-tilt',n:'Tilt Axis Lock',p:16,what:'Keeps the tilt at the angle it has now.',hot:'v-gim'},
 {id:'g-hor',n:'Horizontal Calibration',p:16,what:'Use this when the horizon is not level. You set a positive or negative value.'},
 {id:'g-auto',n:'Auto Calibration',p:16,what:'Use this when the picture drifts. Hold the gimbal still and upright and do not touch the arms.'},
 {id:'g-jdir',n:'Joystick Control Direction',p:16,what:'With Free, the joystick tilts and pans at the same time.'},
 {id:'g-lr',n:'Invert Joystick Left/Right Operation',p:16,what:'Turns left and right around.'},
 {id:'g-ud',n:'Invert Joystick Up/Down Operation',p:16,what:'Turns up and down around.'},
 {id:'g-cam',n:'Camera',p:16,what:'Video resolution (depends on the phone), and reset of the camera settings.'},
 {id:'g-gen',n:'General',p:16,what:'Shows the firmware version, information about the battery and the device name.'},
 {id:'g-live',n:'Livestream',p:16,what:'Livestreams to YouTube Live.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>{i.go=i.id;i.at??='In the app'})});
