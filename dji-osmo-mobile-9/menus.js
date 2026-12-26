/* What the buttons and lights do. All of it from the manual; p = page.
 set = what changes on the practice panel. need: on / off = only then. */
const MENUS={frame:'menu.html',tabs:[
{n:'Power/M button',c:'m',items:[
 {id:'m-bat',n:'Press once: battery level',at:'Off and folded',p:11,need:'off',what:'Shows how full the battery is. The color of the battery light tells you the level.',set:{folded:true}},
 {id:'m-on',n:'Press once: power on',at:'Off and unfolded',p:[6,11],need:'off',what:'Turns the gimbal on. The drawing on page 6 shows that unfolding the gimbal turns it on too.',set:{folded:false,on:true}},
 {id:'m-mode',n:'Press once: next gimbal mode',at:'On',p:[11,13,16],need:'on',what:'Goes to another gimbal mode. The light of the active mode is on. The manual does not say in which order the modes come, so pick one here.',ask:'mode'},
 {id:'m-sleep',n:'Press three times: sleep',at:'On',p:11,need:'on',what:'Puts the gimbal in sleep mode. Press any button to wake it.',set:{standby:true}},
 {id:'m-off',n:'Press and hold: power off',at:'On',p:[11,17,18],need:'on',what:'Turns the gimbal off. It then turns to its folding position by itself. The drawing on page 18 shows 2 seconds.',set:{on:false}}]},
{n:'Zoom slider',c:'zoom',items:[
 {id:'z-1',n:'Push once: next zoom level',at:'On',p:11,need:'on',what:'Switches between the preset zoom levels.'},
 {id:'z-2',n:'Keep pushing: zoom',at:'On',p:11,need:'on',what:'Changes the zoom without steps.'}]},
{n:'Joystick',c:'joystick',items:[
 {id:'j-move',n:'Move: turn the phone',at:'On',p:[11,14],need:'on',what:'Moves the gimbal in all directions. In SpinShot, left and right roll the phone. You can set the direction in DJI Mimo.'},
 {id:'j-twice',n:'Push twice left or right: turn by itself',at:'On',p:[11,15],need:'on',what:'In PTF, PF and FPV the phone pans a full 360°. In SpinShot it rolls until it reaches its limit. Press the trigger twice to stop and recenter. First turn on 360° Gimbal Pan in the Gimbal Settings of DJI Mimo.'},
 {id:'j-hold',n:'Press and hold: fill light on or off',at:'With Module 2',p:[11,22],need:'on',what:'Turns the fill light of the Multifunctional Module on. Do the same to turn it off, and the joystick moves the gimbal again.'},
 {id:'j-press2',n:'Press twice: control the fill light',at:'Fill light on',p:22,need:'on',what:'Now the joystick controls the light: up or down for brightness, left or right for color temperature. Press twice again to go back to the gimbal.',opts:'Turning the brightness down until the light is off does not leave this control. Press the joystick twice for that'},
 {id:'j-track',n:'Move while tracking: composition',at:'With Module 2',p:20,need:'on',what:'Changes where the subject sits in the picture. Press the trigger twice for the default composition.'}]},
{n:'Shutter/Record button',c:'shutter',items:[
 {id:'s-1',n:'Press once: photo or recording',at:'Camera view',p:12,need:'on',what:'Takes a photo, or starts or stops recording.'},
 {id:'s-back',n:'Press once: back to the camera view',at:'Other views',p:12,need:'on',what:'Goes back to the camera view.'},
 {id:'s-2',n:'Press twice: photo while recording',at:'During recording',p:12,need:'on',what:'Takes a photo without stopping the recording.'},
 {id:'s-hold',n:'Press and hold: burst',at:'Photo mode',p:12,need:'on',what:'Takes a burst of photos.'}]},
{n:'Switch button',c:'switch',items:[
 {id:'x-1',n:'Press once: front or rear camera',at:'On',p:12,need:'on',what:'Switches between the front and rear camera of the phone.'},
 {id:'x-2',n:'Press twice: landscape or portrait',at:'On',p:12,need:'on',what:'Turns the phone between landscape and portrait.'},
 {id:'x-3',n:'Press three times: photo or video',at:'On',p:12,need:'on',what:'Switches between photo and video mode.'},
 {id:'x-hold',n:'Press and hold: playback',at:'On',p:12,need:'on',what:'Shows what you have shot.'}]},
{n:'Trigger',c:'trigger',items:[
 {id:'t-1',n:'Press once: tracking on or off',at:'On',p:[12,19,20,25],need:'on',what:'Starts or stops following a subject. It works for the module, DJI Mimo and the camera app of the phone. It also wakes the module from sleep.'},
 {id:'t-2',n:'Press twice: recenter',at:'On',p:[12,15,20],need:'on',what:'Brings the phone back to the center. It also stops automatic rotation and restores the default composition while tracking.'},
 {id:'t-3',n:'Press three times: turn the phone 180°',at:'On',p:12,need:'on',what:'Turns the phone half a circle in the horizontal plane.'},
 {id:'t-fast',n:'Press, then press and hold: fast follow',at:'On',p:12,need:'on',what:'The phone follows your hand at the fast speed until you let go.'},
 {id:'t-lock',n:'Press and hold: lock',at:'On',p:[12,13],need:'on',what:'The phone stays pointed the same way while you move the handle, until you let go.'},
 {id:'t-reset',n:'Hold trigger, shutter and switch: reset Bluetooth',at:'On',p:[8,12],need:'on',what:'Press all three for more than 2 seconds. After that you can pair the gimbal with a phone again.'}]},
{n:'Status lights',c:'panel',items:[
 {id:'l-bt',n:'Bluetooth light',at:'Status panel',p:16,what:'Pulses green when no phone is connected and is steady green when one is.',pick:'bt',vals:[['pulse','Not connected'],['solid','Connected']]},
 {id:'l-bat',n:'Battery light',at:'Status panel',p:[10,16],what:'The color shows the battery level. While charging, the light goes out when the battery is full.',pick:'bat',vals:[['low','5% or less'],['red','6 to 19%'],['yellow','20 to 60%'],['green','More than 60%']]},
 {id:'l-mode',n:'Gimbal mode lights',at:'Status panel',p:16,what:'One light for each mode. The light of the active mode is on.',pick:'mode',vals:[['ptf','PTF'],['pf','PF'],['fpv','FPV'],['spin','SpinShot']]},
 {id:'l-fw',n:'Firmware update',at:'Status panel',p:[8,9,16],what:'During an update the four mode lights blink one after the other. If they all blink together, the update failed or something is wrong.',pick:'fw',vals:[['','No update'],['run','Updating'],['fail','Failed or abnormal']]},
 {id:'l-track',n:'Function status lights: tracking',at:'On the roll motor and the pan motor',p:[17,19,21],what:'Both lights show the tracking of the module, DJI Mimo or the camera app of the phone.',opts:'Steady green: ready for tracking. Pulses green: following a subject. Off: tracking is not available'},
 {id:'l-nfc',n:'Function status light: NFC pairing',at:'On the pan motor',p:17,what:'For Apple DockKit. This is off by default. You turn it on in DJI Mimo, on the More Settings page.',opts:'Pulses white: not paired. Blinks white quickly: pairing. Steady white: paired'}]},
{n:'Follow modes',c:'m',items:[
 {id:'f-ptf',n:'PTF: pan and tilt follow',at:'Gimbal mode',p:[13,14],need:'on',what:'The phone follows when you turn the handle left or right and when you swing it back and forth.',set:{mode:'ptf'}},
 {id:'f-pf',n:'PF: pan follow',at:'Gimbal mode',p:[13,14],need:'on',what:'The phone follows only when you turn the handle left or right.',set:{mode:'pf'}},
 {id:'f-fpv',n:'FPV: pan, tilt and roll follow',at:'Gimbal mode',p:[13,14],need:'on',what:'The phone follows turning, swinging and rolling of the handle.',set:{mode:'fpv'}},
 {id:'f-spin',n:'SpinShot',at:'Gimbal mode',p:[13,14],need:'on',what:'Follows like FPV, and moving the joystick left or right also rolls the phone.',set:{mode:'spin'}}]},
{n:'Module 2',c:'module',items:[
 {id:'mo-on',n:'Put it on',at:'Output port on the roll motor',p:19,what:'Press the two release buttons and slide the module into the port. The function status lights on the gimbal turn steady green.'},
 {id:'mo-flip',n:'Turn the camera around',at:'Module on the gimbal',p:20,what:'Take the module off, flip it and put it back. Point its camera the same way as the phone camera.'},
 {id:'mo-gest',n:'Start and stop tracking with a hand',at:'0.5 to 3 m from the camera',p:21,what:'Show an open hand, with the palm to the camera. The light pulses green and tracking starts. Do it again to stop, and the light is steady green.'},
 {id:'mo-comp',n:'Change the composition with your hands',at:'While tracking',p:21,what:'Make the frame gesture with both hands. The light turns steady green and you can move to another place in the picture. Make the gesture again to confirm.',opts:'Page 21 shows the gesture'},
 {id:'mo-shoot',n:'Photo or recording with a gesture',at:'Phone paired over Bluetooth',p:22,what:'A gesture takes a photo or starts and stops recording, also without tracking. Page 22 shows which one.'},
 {id:'mo-sleep',n:'Sleep',at:'After five idle minutes',p:19,what:'The module goes to sleep and the light turns off. Press the trigger to wake it.'}]},
{n:'DJI Mimo',c:'grip',items:[
 {id:'a-con',n:'Connect the phone',at:'Phone with DJI Mimo',p:[7,8],what:'Turn on Bluetooth on the phone, open DJI Mimo and connect to the gimbal. On an Android phone you can also turn on NFC and hold the phone against the NFC area of the gimbal.'},
 {id:'a-multi',n:'Follow one person or a group',at:'Camera view',p:23,what:'Some phones support Multi-Person Framing, which follows several people as a group. Turn it on in the menu of the camera view. Turn it off to follow one subject.',opts:'You can start both with Smart Capture, Gesture Control, Drag-to-select or the trigger'},
 {id:'a-fw',n:'Update the firmware',at:'Phone connected',p:[8,9],what:'Tap the message about new firmware and follow the steps. The battery light must be steady green and the phone needs internet. Do not leave the app during the update.',opts:'It is normal that the gimbal stops stabilizing or restarts'},
 {id:'a-watch',n:'Apple Watch',at:'Paired with the phone',p:25,what:'With DJI Mimo on the watch you can see the picture, move the gimbal and start ActiveTrack. First connect the phone and open the camera view, then start DJI Mimo on the watch.'}]},
{n:'Apple DockKit',c:'nfc',items:[
 {id:'d-pair',n:'Pair an iPhone',at:'NFC area on the handle',p:[24,25],what:'Turn on Bluetooth and NFC, unlock the phone and stay on the home screen. Unfold the gimbal and hold the NFC area of the phone against the NFC area of the handle. Follow the pop-up. Take the module off and attach the phone. The gimbal nods when it worked.',opts:'iPhone 12 or later, but not iPhone SE (3rd generation) or iPhone 16e. iOS 18.5 or later'},
 {id:'d-track',n:'Track with the system camera',at:'After pairing',p:[24,25],what:'Open the camera of the phone. Tracking starts when someone enters the picture. Press the trigger once to turn it on or off. It does not work together with the tracking of the module or of DJI Mimo.'},
 {id:'d-watch',n:'Camera Remote on the watch',at:'After pairing',p:25,what:'With an Apple Watch on watchOS 11 or later, the Camera Remote app controls tracking and shooting.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>i.go=i.id)});
