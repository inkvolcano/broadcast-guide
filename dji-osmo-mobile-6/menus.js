/* What the buttons, lights and icons do. All of it from the manual; p = page.
 set = what changes on the practice panel. need: on / off = only then. hot = place in the camera view (ui.js). */
const MENUS={frame:'menu.html',tabs:[
{n:'Power/M button',c:'m',items:[
 {id:'m-bat',n:'Press once, or hold: battery level',at:'Off and folded',p:9,need:'off',what:'Shows how full the battery is. The color of the battery light tells you the level.',set:{folded:true}},
 {id:'m-on',n:'Press once: power on',at:'Off and unfolded',p:[6,9],need:'off',what:'Turns the gimbal on. Unfolding the gimbal also turns it on.',set:{folded:false,on:true}},
 {id:'m-mode',n:'Press once: switch gimbal mode',at:'On',p:9,need:'on',what:'Goes to another gimbal mode. The manual does not say in which order the modes come, so pick one here.',ask:'mode'},
 {id:'m-standby',n:'Press three times: standby',at:'On',p:[9,11],need:'on',what:'Puts the gimbal in standby. The status light pulses yellow or green (yellow here, the manual does not say when it is which). Press any button to wake it. After three minutes in standby without use it turns off by itself.',set:{sys:'standby'}},
 {id:'m-off',n:'Press and hold: power off',at:'On',p:9,need:'on',what:'Turns the gimbal off.',set:{on:false}},
 {id:'m-force',n:'Hold for 20 seconds: force power off',at:'On',p:9,need:'on',what:'Forces the gimbal to turn off.',set:{on:false}}]},
{n:'Side wheel and joystick',c:'wheel',items:[
 {id:'w-press',n:'Side wheel, press once: focus or zoom',at:'On',p:10,need:'on',what:'Switches the wheel between focus and zoom. You can also set this in DJI Mimo with Dial Mode.'},
 {id:'w-turn',n:'Side wheel, rotate: focus or zoom',at:'On',p:10,need:'on',what:'Changes the focus or the zoom.'},
 {id:'j-move',n:'Joystick, move: tilt and pan the phone',at:'On',p:10,need:'on',what:'Up and down tilts the phone, left and right pans it. You can set the direction in DJI Mimo.'}]},
{n:'Shutter and switch buttons',c:'shutter',items:[
 {id:'s-1',n:'Shutter, press once: photo or recording',at:'On',p:10,need:'on',what:'Takes a photo, or starts or stops recording.'},
 {id:'s-hold',n:'Shutter, press and hold: burst',at:'Photo mode',p:10,need:'on',what:'Takes a burst of photos.'},
 {id:'x-1',n:'Switch, press once: front or rear camera',at:'On',p:10,need:'on',what:'Switches between the front and rear camera of the phone.'},
 {id:'x-2',n:'Switch, press twice: landscape or portrait',at:'On',p:10,need:'on',what:'Turns the phone between landscape and portrait.'},
 {id:'x-3',n:'Switch, press three times: photo or video',at:'On',p:10,need:'on',what:'Switches between photo and record mode.'}]},
{n:'Trigger',c:'trigger',items:[
 {id:'t-1',n:'Press once: ActiveTrack on or off',at:'With DJI Mimo',p:[10,15],need:'on',what:'Starts or stops following the subject in the center of the screen.'},
 {id:'t-2',n:'Press twice: recenter',at:'On',p:[10,12],need:'on',what:'Brings the phone back to the center.'},
 {id:'t-fast',n:'Press, then press and hold: fast follow',at:'On',p:10,need:'on',what:'The phone follows your hand at the fast speed until you let go.'},
 {id:'t-lock',n:'Press and hold: lock',at:'On',p:10,need:'on',what:'The phone stays pointed the same way while you move the handle, until you let go.'},
 {id:'t-reset',n:'Hold trigger, shutter and switch: reset Bluetooth',at:'On',p:11,need:'on',what:'Press all three for more than one second. This resets the Bluetooth name and connection, and connects again.'}]},
{n:'Status lights',c:'panel',items:[
 {id:'l-sys',n:'System status light',at:'Status panel',p:[7,9,20],what:'Shows the connection, the magnet and problems. During a firmware update it blinks green and red in turn, and turns steady green when the update has worked.',pick:'sys',vals:[['magnet','Clamp not lined up'],['nobt','Bluetooth not connected'],['bt','Bluetooth connected'],['standby','Standby'],['fw','Updating, or update failed'],['error','Something is wrong']]},
 {id:'l-bat',n:'Battery light',at:'Status panel',p:[6,9],what:'The color shows the battery level. While charging, the light goes out when the battery is full.',pick:'bat',vals:[['low','5% or less'],['red','6 to 19%'],['yellow','20 to 60%'],['green','More than 60%']]},
 {id:'l-mode',n:'Gimbal mode light',at:'Status panel',p:[7,9],what:'Shows which gimbal mode is on. The gimbal holds the phone stable once this light is on.',pick:'mode',vals:[['follow','Follow'],['tilt','Tilt Locked'],['fpv','FPV'],['spin','SpinShot']]}]},
{n:'Gimbal modes',c:'m',items:[
 {id:'f-follow',n:'Follow: pan and tilt follow',at:'Gimbal mode',p:9,need:'on',what:'The phone follows when you turn the handle left or right and when you tip it forward or back. For moving up and down or on a slant.',set:{mode:'follow'}},
 {id:'f-tilt',n:'Tilt Locked: only pan follows',at:'Gimbal mode',p:9,need:'on',what:'The phone follows only when you turn the handle left or right. For moving from left to right or around a subject.',set:{mode:'tilt'}},
 {id:'f-fpv',n:'FPV: pan, tilt and roll follow',at:'Gimbal mode',p:[9,17],need:'on',what:'The phone follows turning, tipping and rolling of the handle. Gesture Control and ActiveTrack do not work in this mode.',set:{mode:'fpv'}},
 {id:'f-spin',n:'SpinShot',at:'Gimbal mode',p:[9,17],need:'on',what:'Follows like FPV, and the joystick rolls the phone, so the picture can turn 360°. Gesture Control and ActiveTrack do not work in this mode.',set:{mode:'spin'}}]},
{n:'Camera view in DJI Mimo',c:'v-home',view:true,items:[
 {id:'v-home',n:'Home',p:14,what:'Goes back to the home screen of the app.'},
 {id:'v-guides',n:'ShotGuides',p:14,what:'Explains step by step how to shoot a certain kind of video. You can then edit it with AI Editor.'},
 {id:'v-track',n:'ActiveTrack select box',p:[14,15,17],what:'Keeps a subject in the picture. There are three ways to start it.',opts:'Drag a box around the subject on the screen. Or turn on Gesture Control, choose Follow and Shoot, and show your palm or a V sign for one to two seconds, 0.5 to 4 m from the rear camera. Or press the trigger once. A green box means that it works. Tap the icon on the corner of the box to stop. It does not work in FPV or SpinShot'},
 {id:'v-gbat',n:'Gimbal battery',p:15,what:'Shows how full the battery of the gimbal is.'},
 {id:'v-pbat',n:'Phone battery',p:15,what:'Shows how full the battery of the phone is.'},
 {id:'v-flash',n:'Flash',p:15,what:'Shows the state of the flash.'},
 {id:'v-gmode',n:'Gimbal mode',p:15,what:'Shows the gimbal mode: Follow, Tilt Locked, FPV or SpinShot.'},
 {id:'v-wheel',n:'Focus or zoom',p:15,what:'Shows what the side wheel controls: MF is focus, ZM is zoom.'},
 {id:'v-flip',n:'Front or rear camera',p:15,what:'Switches between the front and rear camera. Selfie, Follow and glamour effects turn on by themselves with the front camera. Glamour effects do not work at 4K or 60 fps.'},
 {id:'v-modes',n:'Shooting modes',p:[15,16],what:'Scroll to choose a shooting mode.',opts:'Hyperlapse, Timelapse (Fixed Angle, L to R, R to L, Custom Motion), DynamicZoom (Move Out, Move In), Slow Motion (4x, 8x), Video, Photos, Pano (3×3, 240°, CloneMe), Parents & Kids Mode, Story'},
 {id:'v-shutter',n:'Shutter/Record button',p:16,what:'Takes a photo, or starts or stops recording.'},
 {id:'v-gesture',n:'Gesture Control',p:[15,16,17],what:'Opens the settings for hand gestures. Not available in FPV or SpinShot.'},
 {id:'v-play',n:'Playback',p:16,what:'Shows the photos and videos you have made.'},
 {id:'v-focus',n:'Focus distance',p:16,what:'Press the side wheel to go to focus. This bar then shows the focus distance.'},
 {id:'v-zoom',n:'Zoom',p:16,what:'Shows the zoom. Spread or pinch two fingers on the screen, or slide the bar, to zoom.'},
 {id:'v-values',n:'Shooting values',p:16,what:'Shows the shutter speed, ISO and EV. This works with most phones.'},
 {id:'v-set',n:'Settings',p:[16,17],what:'Opens the camera, gimbal and general settings. See the next tab.'},
 {id:'v-param',n:'Shooting parameters',p:17,what:'Opens the settings of the chosen shooting mode. They differ per phone.'}]},
{n:'Gimbal settings in DJI Mimo',c:'v-set',view:true,hot:'v-set',items:[
 {id:'g-mode',n:'Gimbal Mode',p:16,what:'Chooses how the phone follows the handle.',opts:'Follow, Tilt Locked, FPV, SpinShot'},
 {id:'g-speed',n:'Follow Speed',p:16,what:'How fast the phone follows the handle.',opts:'Fast, Medium, Slow'},
 {id:'g-cal',n:'Gimbal Auto Calibration',p:17,what:'Use this when the picture drifts. Put the gimbal on a flat surface with a tripod first, and do not touch it.'},
 {id:'g-hor',n:'Horizontal Gimbal Adjustment',p:17,what:'Corrects a tilted picture. Make sure that the phone clamp is level first.'},
 {id:'g-dial',n:'Dial Mode',p:17,what:'Chooses what the side wheel does.',opts:'Focus, zoom, or off'},
 {id:'g-jspeed',n:'Joystick Speed',p:17,what:'The highest speed when you use the joystick.',opts:'Fast, Medium, Slow'},
 {id:'g-jdir',n:'Joystick Control Direction',p:17,what:'Free moves in both directions at the same time. Horiz/Vert moves in one direction at a time.',opts:'Free, Horiz/Vert'},
 {id:'g-jinv',n:'Invert Joystick',p:17,what:'Turns the direction of the joystick around.',opts:'Off, Horizontal, Vertical, All'},
 {id:'g-dinv',n:'Invert Dial',p:17,what:'Turns the direction of the side wheel around.',opts:'Disable, Focus Direction, Zoom Direction, All'},
 {id:'g-tilt',n:'Extended Tilt Mode',p:17,what:'Lets the phone tilt further, for example to film a desktop. The release notes add that the joystick then only controls tilt.'},
 {id:'g-sound',n:'Sound',p:17,what:'Turns the sound of the gimbal on or off.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>{i.go=i.id;i.at??='In the app'})});
