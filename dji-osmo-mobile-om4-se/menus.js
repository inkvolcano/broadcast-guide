/* What the buttons, lights and icons do. All of it from the manual; p = page.
 set = what changes on the practice panel. need: on / off = only then. hot = place in the camera view (ui.js). */
const MENUS={frame:'menu.html',tabs:[
{n:'M button',c:'m',items:[
 {id:'m-bat',n:'Press once: battery level',at:'Off',p:7,need:'off',what:'The battery lights show how full the battery is. With a phone on the USB-A port, this also starts charging the phone.'},
 {id:'m-on',n:'Hold until one beep: power on',at:'Off',p:[6,7],need:'off',what:'Turns the gimbal on. It starts in follow mode. Put the phone on first: without a phone the gimbal vibrates and goes to standby.',set:{on:true}},
 {id:'m-mode',n:'Press once: photo or video',at:'On',p:7,need:'on',what:'Switches between photo and video mode.'},
 {id:'m-rotate',n:'Press twice: landscape or portrait',at:'On',p:7,need:'on',what:'Turns the phone between landscape and portrait.'},
 {id:'m-standby',n:'Hold until one beep: standby',at:'On',p:[6,7,8],need:'on',what:'Goes into or out of standby. The status light pulses yellow or green (yellow here, the manual does not say when it is which). After ten minutes in standby without use the gimbal turns off by itself.',set:{sys:'standby'}},
 {id:'m-off',n:'Hold until two beeps: power off',at:'On',p:7,need:'on',what:'Turns the gimbal off.',set:{on:false}}]},
{n:'Joystick and zoom slider',c:'joystick',items:[
 {id:'j-move',n:'Joystick, move: tilt and pan the phone',at:'On',p:8,need:'on',what:'Up and down tilts the phone, left and right pans it. You can set the direction in DJI Mimo.'},
 {id:'z-step',n:'Zoom slider, push once: one step',at:'On',p:8,need:'on',what:'Changes the zoom once. Toward T makes the subject larger, toward W makes it smaller.'},
 {id:'z-hold',n:'Zoom slider, keep pushing: smooth zoom',at:'On',p:8,need:'on',what:'The zoom keeps changing while you push.'}]},
{n:'Shutter button',c:'shutter',items:[
 {id:'s-1',n:'Press once: photo or recording',at:'On',p:7,need:'on',what:'Takes a photo, or starts or stops recording.'},
 {id:'s-hold',n:'Press and hold: burst',at:'Photo mode',p:7,need:'on',what:'Takes a burst of photos.'}]},
{n:'Trigger',c:'trigger',items:[
 {id:'t-1',n:'Press once: ActiveTrack on or off',at:'With DJI Mimo',p:[8,12],need:'on',what:'Starts or stops ActiveTrack 3.0. While it follows, you can move the picture with the joystick.'},
 {id:'t-2',n:'Press twice: recenter',at:'On',p:8,need:'on',what:'Brings the phone back to the center. With ActiveTrack 3.0 it goes to the center of the camera view.'},
 {id:'t-3',n:'Press three times: front or back camera',at:'On',p:8,need:'on',what:'Switches between the front and back camera of the phone.'},
 {id:'t-fast',n:'Press, then press and hold: Sport mode',at:'On',p:8,need:'on',what:'The phone follows your hand faster until you let go. For quick movements.'},
 {id:'t-lock',n:'Press and hold: lock',at:'On',p:8,need:'on',what:'The phone does not follow the handle until you let go.'},
 {id:'t-low',n:'Hold and tilt forward: low position',at:'On',p:9,need:'on',what:'Hold the trigger and tilt the handle forward. The phone can then tip further, for filming close to the ground.'},
 {id:'t-reset',n:'Press trigger, M and shutter: reset Bluetooth',at:'On',p:8,need:'on',what:'Press all three at the same time. The reset has worked when the status light goes from green to yellow. Then search for DJI OM 4 SE and connect again.',set:{sys:'nobt'}}]},
{n:'Lights',c:'status',items:[
 {id:'l-sys',n:'System status light',at:'Above the joystick',p:[7,15],what:'Shows the connection and problems. After a firmware update that worked, it turns steady green.',pick:'sys',vals:[['nobt','Bluetooth disconnected'],['bt','Bluetooth connected'],['standby','Standby'],['fw','Updating, or update failed'],['error','Something is wrong']]},
 {id:'l-bat',n:'Battery lights',at:'Next to the status light',p:[5,7,15],what:'Three lights that show the battery level. While charging, they go out when the battery is full. For a firmware update at least two must be on, which means 15% or more. The manual gives no table with the other levels, so the lights stay dark here.'}]},
{n:'Camera view in DJI Mimo',c:'v-home',view:true,items:[
 {id:'v-home',n:'Home',p:11,what:'Goes back to the home screen of the app.'},
 {id:'v-gbat',n:'Gimbal battery',p:11,what:'Shows how full the battery of the gimbal is.'},
 {id:'v-pbat',n:'Phone battery',p:11,what:'Shows how full the battery of the phone is.'},
 {id:'v-flash',n:'Flash',p:11,what:'Shows the state of the flash.'},
 {id:'v-gmode',n:'Gimbal mode',p:11,what:'Shows the gimbal mode: Follow, Tilt Locked, FPV or SpinShot.'},
 {id:'v-track',n:'ActiveTrack select box',p:[11,12],what:'Keeps a subject in the center of the picture. There are three ways to start it.',opts:'Drag a box around the subject on the screen. Or turn on Gesture Control and show your palm or a V sign for one to two seconds, 0.5 to 4 m from the back camera or 0.5 to 2 m from the front camera. Or press the trigger once. A green box means that it works. Tap the X on the corner of the box to stop'},
 {id:'v-story',n:'Story mode',p:12,what:'Gives you templates for recording. The app then makes the video by itself from the template you chose.'},
 {id:'v-flip',n:'Front or back camera',p:12,what:'Switches between the front and back camera of the phone.'},
 {id:'v-modes',n:'Shooting modes',p:[12, 13],what:'Scroll to choose a shooting mode.',opts:'Hyperlapse, Timelapse (Position with interval and duration, or Path with up to four positions), DynamicZoom (Move Out, Move In), Slow Motion (8x), Video, Photos, Pano (3x3, 240°, CloneMe), Story'},
 {id:'v-shutter',n:'Shutter button',p:13,what:'Takes a photo, or starts or stops recording.'},
 {id:'v-gesture',n:'Gesture Control',p:[11,13],what:'Opens the settings for hand gestures.'},
 {id:'v-play',n:'Playback',p:13,what:'Shows your photos and videos.'},
 {id:'v-zoom',n:'Zoom',p:13,what:'Spread two fingers on the screen to zoom in, pinch to zoom out.'},
 {id:'v-values',n:'Shooting values',p:13,what:'Shows the shutter speed, ISO and EV. On iOS only.'},
 {id:'v-set',n:'Settings',p:[13,14],what:'Opens the camera, gimbal and general settings. Flash, white balance and grid work only with the back camera, Selfie Flip only with the front camera in photo mode. See the next tab for the gimbal.'},
 {id:'v-param',n:'Shooting parameters',p:14,what:'Opens the settings of the chosen shooting mode, such as ISO, shutter, EV, countdown and Glamour Effects. FPS, ISO, shutter and EV are there on iOS only. With Glamour Effects on, video goes up to 1080p.'}]},
{n:'Gimbal settings in DJI Mimo',c:'v-set',view:true,hot:'v-set',items:[
 {id:'g-mode',n:'Gimbal Mode',p:13,what:'Chooses how the phone follows the handle. Follow: pan and tilt follow. Tilt Locked: only pan follows. FPV: pan, tilt and roll follow. SpinShot: like FPV, and the joystick turns the roll.',opts:'Follow, Tilt Locked, FPV, SpinShot'},
 {id:'g-sport',n:'Sport Mode Switch',p:13,what:'The phone follows the handle much faster. For subjects that move suddenly and fast.',opts:'On, off'},
 {id:'g-zoom',n:'Zoom Speed',p:13,what:'How fast the zoom slider zooms.'},
 {id:'g-jspeed',n:'Joystick Speed',p:13,what:'The highest speed when you use the joystick.',opts:'Fast, Medium, Slow'},
 {id:'g-jdir',n:'Joystick Control Direction',p:13,what:'Free moves in both directions at the same time. Horiz/Vert moves in one direction at a time.',opts:'Free, Horiz/Vert'},
 {id:'g-ipan',n:'Invert Pan Control',p:13,what:'Turns the pan direction around.'},
 {id:'g-itilt',n:'Invert Tilt Control',p:14,what:'Turns the tilt direction around.'},
 {id:'g-cal',n:'Gimbal Auto Calibration',p:14,what:'Use this when the picture drifts. Put the gimbal on a flat surface with a tripod first, and do not touch it.'},
 {id:'g-hor',n:'Horizontal Gimbal Adjustment',p:14,what:'Corrects the horizon. Make sure that the phone clamp is level first.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>{i.go=i.id;i.at??='In the app'})});
