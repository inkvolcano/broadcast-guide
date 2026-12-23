/* What the buttons, lights and icons do. All of it from the manual; p = page.
 set = what changes on the practice panel. need: on / off = only then. hot = place in the camera view (ui.js). */
const MENUS={frame:'menu.html',tabs:[
{n:'M button',c:'m',items:[
 {id:'m-bat',n:'Press once: battery level',at:'Off',p:8,need:'off',what:'The three battery lights show how full the battery is.'},
 {id:'m-on',n:'Press and hold: power on',at:'Off',p:[6,8],need:'off',what:'Turns the gimbal on. It starts in follow mode. Put the phone on first: without a phone the gimbal vibrates and goes to standby.',set:{on:true}},
 {id:'m-mode',n:'Press once: photo or video',at:'On',p:8,need:'on',what:'Switches between photo and video mode.'},
 {id:'m-standby',n:'Press twice: standby',at:'On',p:[8,10],need:'on',what:'Puts the gimbal in standby. The status light pulses yellow or green (yellow here, the manual does not say when it is which). Press any button to wake it. After three minutes in standby without use it turns off by itself.',set:{sys:'standby'}},
 {id:'m-fpv',n:'Press four times: FPV or follow',at:'On',p:[8,9],need:'on',what:'Switches between FPV and follow mode. Going to FPV, the status light blinks blue three times and then turns steady green. Going back, it blinks green three times and then turns steady green.'},
 {id:'m-off',n:'Press and hold: power off',at:'On',p:8,need:'on',what:'Turns the gimbal off.',set:{on:false}}]},
{n:'Joystick and zoom slider',c:'joystick',items:[
 {id:'j-move',n:'Joystick, move: tilt and pan the phone',at:'On',p:8,need:'on',what:'Up and down tilts the phone, left and right pans it. You can set the direction in DJI Mimo.'},
 {id:'z-step',n:'Zoom slider, push once: one step',at:'On',p:8,need:'on',what:'Changes the zoom once. Toward + makes the subject larger, toward - makes it smaller.'},
 {id:'z-hold',n:'Zoom slider, keep pushing: smooth zoom',at:'On',p:8,need:'on',what:'The zoom keeps changing until you let go.'}]},
{n:'Shutter and switch buttons',c:'shutter',items:[
 {id:'s-1',n:'Shutter, press once: photo or recording',at:'On',p:8,need:'on',what:'Takes a photo, or starts or stops recording.'},
 {id:'s-hold',n:'Shutter, press and hold: burst',at:'Photo mode',p:8,need:'on',what:'Takes a burst of photos.'},
 {id:'x-1',n:'Switch, press once: front or back camera',at:'On',p:8,need:'on',what:'Switches between the front and back camera of the phone.'},
 {id:'x-2',n:'Switch, press twice: landscape or portrait',at:'On',p:8,need:'on',what:'Turns the phone between landscape and portrait.'}]},
{n:'Trigger',c:'trigger',items:[
 {id:'t-1',n:'Press once: ActiveTrack on or off',at:'With DJI Mimo',p:[9,14],need:'on',what:'Starts or stops ActiveTrack 4.0. While it follows, you can move the picture with the joystick.'},
 {id:'t-2',n:'Press twice: recenter',at:'On',p:[9,11],need:'on',what:'Brings the phone back to the center. With ActiveTrack 4.0 it goes to the center of the camera view.'},
 {id:'t-fast',n:'Press, then press and hold: Sport mode',at:'On',p:9,need:'on',what:'The phone follows your hand faster until you let go. For quick movements.'},
 {id:'t-lock',n:'Press and hold: lock',at:'On',p:9,need:'on',what:'The phone does not follow the handle until you let go.'},
 {id:'t-reset',n:'Press trigger, shutter and switch: reset Bluetooth',at:'On',p:10,need:'on',what:'Press all three at the same time. The reset has worked when the status light goes from green to yellow. Then search for DJI OM 5 and connect again.',set:{sys:'nobt'}}]},
{n:'Lights',c:'status',items:[
 {id:'l-sys',n:'System status light',at:'Under the joystick',p:[9,17],what:'Shows the connection, the mode change and problems. After a firmware update that worked, it turns steady green.',pick:'sys',vals:[['nobt','Bluetooth disconnected'],['bt','Bluetooth connected'],['standby','Standby'],['fw','Updating, or update failed'],['error','Something is wrong'],['fpvin','Going to FPV'],['fpvout','Leaving FPV']]},
 {id:'l-bat',n:'Battery lights',at:'Next to the status light',p:[5,9],what:'Three lights that show the battery level. A light can be on, flash, or flash fast. While charging, they go out when the battery is full.',pick:'bat',vals:[['b65','More than 65%'],['b45','45 to 65%'],['b30','30 to 45%'],['b20','20 to 30%'],['b10','10 to 20%'],['b2','2 to 10%'],['b0','2% or less']]}]},
{n:'Camera view in DJI Mimo',c:'v-home',view:true,items:[
 {id:'v-home',n:'Home',p:13,what:'Goes back to the home screen of the app.'},
 {id:'v-guides',n:'ShotGuides',p:13,what:'Explains step by step how to shoot in the scene in front of you, and helps you make a video of it.'},
 {id:'v-track',n:'ActiveTrack select box',p:[13,14],what:'Keeps a subject in the center of the picture. There are three ways to start it.',opts:'Drag a box around the subject on the screen. Or turn on Gesture Control and show your palm or a V sign for one to two seconds, 0.5 to 4 m from the back camera or 0.5 to 2 m from the front camera. Or press the trigger once. A green box means that it works. Tap the X on the corner of the box to stop'},
 {id:'v-gbat',n:'Gimbal battery',p:14,what:'Shows how full the battery of the gimbal is.'},
 {id:'v-pbat',n:'Phone battery',p:14,what:'Shows how full the battery of the phone is.'},
 {id:'v-flash',n:'Flash',p:14,what:'Shows the state of the flash.'},
 {id:'v-gmode',n:'Gimbal mode',p:14,what:'Shows the gimbal mode: Follow, Tilt Locked, FPV or SpinShot.'},
 {id:'v-flip',n:'Front or back camera',p:14,what:'Switches between the front and back camera of the phone.'},
 {id:'v-modes',n:'Shooting modes',p:[14,15],what:'Scroll to choose a shooting mode.',opts:'Hyperlapse, Timelapse (Fixed Angle, L to R, R to L, Custom Motion), DynamicZoom (Move Out, Move In), Slow Motion (4x, 8x), Video, Photos, Pano (3×3, 240°, CloneMe), Story'},
 {id:'v-shutter',n:'Shutter button',p:15,what:'Takes a photo, or starts or stops recording.'},
 {id:'v-gesture',n:'Gesture Control',p:[13,15],what:'Opens the settings for hand gestures.'},
 {id:'v-play',n:'Playback',p:15,what:'Shows your photos and videos.'},
 {id:'v-zoom',n:'Zoom',p:15,what:'Spread two fingers on the screen to zoom in, pinch to zoom out.'},
 {id:'v-values',n:'Shooting values',p:15,what:'Shows the shutter speed, ISO and EV.'},
 {id:'v-set',n:'Settings',p:[15,16],what:'Opens the camera, gimbal and general settings. The camera settings differ per shooting mode. Flash, white balance and grid work only with the back camera. See the next tab for the gimbal.'},
 {id:'v-param',n:'Shooting parameters',p:16,what:'Opens the settings of the chosen shooting mode, such as resolution, ISO, shutter and EV. They differ per phone. With Glamour Effects on, video goes up to 1080p.'}]},
{n:'Gimbal settings in DJI Mimo',c:'v-set',view:true,hot:'v-set',items:[
 {id:'g-mode',n:'Gimbal Mode',p:15,what:'Chooses how the phone follows the handle. Follow: pan and tilt follow. Tilt Locked: only pan follows. FPV: pan, tilt and roll follow. SpinShot: like FPV, and the joystick turns the roll.',opts:'Follow, Tilt Locked, FPV, SpinShot'},
 {id:'g-sport',n:'Sport Mode Switch',p:15,what:'The phone follows the handle much faster. For subjects that move suddenly and fast.',opts:'On, off'},
 {id:'g-zoom',n:'Zoom Speed',p:15,what:'How fast the zoom slider zooms.'},
 {id:'g-jspeed',n:'Joystick Speed',p:15,what:'The highest speed when you use the joystick.',opts:'Fast, Medium, Slow'},
 {id:'g-jdir',n:'Joystick Control Direction',p:[15,16],what:'Free moves in both directions at the same time. Horiz/Vert moves in one direction at a time.',opts:'Free, Horiz/Vert'},
 {id:'g-ipan',n:'Invert Pan Control',p:16,what:'Turns the pan direction around.'},
 {id:'g-itilt',n:'Invert Tilt Control',p:16,what:'Turns the tilt direction around.'},
 {id:'g-cal',n:'Gimbal Auto Calibration',p:16,what:'Use this when the picture drifts. Put the gimbal on a flat surface with a tripod first, and do not touch it.'},
 {id:'g-hor',n:'Horizontal Gimbal Adjustment',p:16,what:'Corrects the horizon. Make sure that the phone clamp is level first.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>{i.go=i.id;i.at??='In the app'})});
