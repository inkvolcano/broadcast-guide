/* What the buttons and lights do. All of it from the manual; p = page.
 set = what changes on the practice panel. need: on / off = only then. */
const MENUS={frame:'menu.html',tabs:[
{n:'Power/M button',c:'m',items:[
 {id:'m-bat',n:'Press once: battery level',at:'Off and folded',p:12,need:'off',what:'Shows how full the battery is. The color of the battery light tells you the level.',set:{folded:true,peek:true}},
 {id:'m-on',n:'Press once: power on',at:'Off and unfolded',p:[8,12],need:'off',what:'Turns the gimbal on. The drawing on page 8 shows that unfolding the gimbal turns it on too.',set:{folded:false,on:true}},
 {id:'m-mode',n:'Press once: next gimbal mode',at:'On',p:[12,15,18],need:'on',what:'Goes to another gimbal mode. The light of the active mode is on. The manual does not say in which order the modes come, so pick one here.',ask:'mode'},
 {id:'m-charge',n:'Press twice: charge the phone, on or off',at:'On, phone connected with a cable',p:[12,20,28],need:'on',what:'Starts or stops charging your phone from the gimbal. Do this only when the battery light is yellow or green.'},
 {id:'m-standby',n:'Press three times: standby',at:'On',p:12,need:'on',what:'Puts the gimbal in standby. Press any button to wake it.',set:{standby:true}},
 {id:'m-off',n:'Press and hold: power off',at:'On',p:[12,21],need:'on',what:'Turns the gimbal off. It then turns to its folding position by itself. The drawing on page 21 shows 2 seconds.',set:{on:false}}]},
{n:'Side wheel',c:'wheel',items:[
 {id:'w-press',n:'Press once: focus, zoom or joystick zoom',at:'In DJI Mimo',p:12,need:'on',what:'Chooses what the wheel controls.',opts:'Focus, zoom, joystick zoom'},
 {id:'w-turn',n:'Rotate: focus or zoom',at:'In DJI Mimo',p:12,need:'on',what:'Changes the focus or the zoom. In joystick zoom mode you zoom by moving the joystick up and down instead.'},
 {id:'w-hold',n:'Press and hold: fill light on or off',at:'With the module',p:26,need:'on',what:'Turns the fill light of the Multifunctional Module on or off.'},
 {id:'w-light',n:'Rotate: brightness or color of the fill light',at:'With the module',p:26,need:'on',what:'Makes the fill light brighter or dimmer, or warmer or cooler.'},
 {id:'w-switch',n:'Press once: brightness or color temperature',at:'With the module',p:26,need:'on',what:'Chooses which of the two the wheel changes.'},
 {id:'w-twice',n:'Press twice: camera or fill light',at:'With the module, in DJI Mimo',p:26,need:'on',what:'Chooses if turning the wheel controls focus and zoom, or the fill light.'}]},
{n:'Joystick',c:'joystick',items:[
 {id:'j-move',n:'Move: tilt and pan the phone',at:'On',p:12,need:'on',what:'Up and down tilts the phone, left and right pans it. You can set the direction in DJI Mimo.'},
 {id:'j-twice',n:'Push twice left or right: turn by itself',at:'On',p:[12,19],need:'on',what:'In PTF, PF and FPV the phone pans a full 360°. In SpinShot it rolls until it reaches its limit. Press the trigger twice to stop and recenter.'}]},
{n:'Shutter/Record button',c:'shutter',items:[
 {id:'s-1',n:'Press once: photo or recording',at:'Camera view',p:13,need:'on',what:'Takes a photo, or starts or stops recording.'},
 {id:'s-back',n:'Press once: back to the camera view',at:'Other views',p:13,need:'on',what:'Goes back to the camera view.'},
 {id:'s-2',n:'Press twice: photo while recording',at:'During recording',p:13,need:'on',what:'Takes a photo without stopping the recording.'},
 {id:'s-hold',n:'Press and hold: burst',at:'Photo mode',p:13,need:'on',what:'Takes a burst of photos.'}]},
{n:'Switch button',c:'switch',items:[
 {id:'x-1',n:'Press once: front or rear camera',at:'On',p:13,need:'on',what:'Switches between the front and rear camera of the phone.'},
 {id:'x-2',n:'Press twice: landscape or portrait',at:'On',p:13,need:'on',what:'Turns the phone between landscape and portrait.'},
 {id:'x-3',n:'Press three times: photo or video',at:'On',p:13,need:'on',what:'Switches between photo and video mode.'},
 {id:'x-hold',n:'Press and hold: playback',at:'On',p:13,need:'on',what:'Shows what you have shot.'}]},
{n:'Trigger',c:'trigger',items:[
 {id:'t-1',n:'Press once: ActiveTrack on or off',at:'On',p:[13,24,31],need:'on',what:'Starts or stops following a subject. With Apple DockKit it turns that tracking on or off. It also wakes the module from sleep.'},
 {id:'t-2',n:'Press twice: recenter',at:'On',p:[13,19,25],need:'on',what:'Brings the phone back to the center. It also stops automatic rotation and restores the default composition while tracking.'},
 {id:'t-3',n:'Press three times: turn the phone 180°',at:'On',p:13,need:'on',what:'Turns the phone half a circle in the horizontal plane.'},
 {id:'t-fast',n:'Press, then press and hold: fast follow',at:'On',p:13,need:'on',what:'The phone follows your hand at the fast speed until you let go.'},
 {id:'t-lock',n:'Press and hold: lock',at:'On',p:[13,18],need:'on',what:'The phone stays pointed the same way while you move the handle, until you let go.'},
 {id:'t-reset',n:'Hold trigger, shutter and switch: reset Bluetooth',at:'On',p:13,need:'on',what:'Press all three for more than one second. This resets the Bluetooth name and connection, and connects again.'}]},
{n:'Status lights',c:'panel',items:[
 {id:'l-bt',n:'Bluetooth light',at:'Status panel',p:14,what:'Pulses green when no phone is connected and is steady green when one is.',pick:'bt',vals:[['pulse','Not connected'],['solid','Connected']]},
 {id:'l-bat',n:'Battery light',at:'Status panel',p:[8,14,15],what:'The color shows the battery level. While charging, the light goes out when the battery is full.',pick:'bat',vals:[['low','5% or less'],['red','6 to 19%'],['yellow','20 to 60%'],['green','More than 60%']]},
 {id:'l-mode',n:'Gimbal mode lights',at:'Status panel',p:[10,15],what:'A steady light means that the gimbal holds the phone stable. If no light is on after you attach the phone, press the M button.',pick:'mode',vals:[['ptf','PTF'],['pf','PF'],['fpv','FPV'],['spin','SpinShot']]},
 {id:'l-fw',n:'Firmware update',at:'Status panel',p:[11,15],what:'During an update the four mode lights blink one after the other. If they all blink together, the update failed or something is wrong.',pick:'fw',vals:[['','No update'],['run','Updating'],['fail','Failed or abnormal']]},
 {id:'l-func',n:'Function status lights',at:'On the roll motor and the pan motor',p:[15,31],what:'These show the state of Apple DockKit.',opts:'Blinks white slowly: NFC not paired. Blinks white quickly: pairing. Steady white: paired. Steady green: ready, tracking starts when someone enters the picture. Pulses green: tracking. Off: DockKit is off. The pairing lights are off by default, and you change that in DJI Mimo'}]},
{n:'Follow modes',c:'m',items:[
 {id:'f-ptf',n:'PTF: pan and tilt follow',at:'Gimbal mode',p:18,need:'on',what:'The phone follows when you turn the handle left or right and when you tip it forward or back.',set:{mode:'ptf'}},
 {id:'f-pf',n:'PF: pan follow',at:'Gimbal mode',p:18,need:'on',what:'The phone follows only when you turn the handle left or right.',set:{mode:'pf'}},
 {id:'f-fpv',n:'FPV: pan, tilt and roll follow',at:'Gimbal mode',p:18,need:'on',what:'The phone follows turning, tipping and rolling of the handle.',set:{mode:'fpv'}},
 {id:'f-spin',n:'SpinShot',at:'Gimbal mode',p:18,need:'on',what:'Follows like FPV, and moving the joystick left or right also rolls the phone.',set:{mode:'spin'}}]},
{n:'Multifunctional Module',c:'module',items:[
 {id:'mo-bright',n:'Fill light brightness',at:'Brightness button, press once',p:26,what:'Each press goes one step further in a circle: off and four levels of brightness.'},
 {id:'mo-color',n:'Fill light color temperature',at:'Color button, press once',p:26,what:'Each press goes to the next of four colors, from warm to cool. The DJI specs page gives 2500 to 6000 K.'},
 {id:'mo-pair',n:'Pair a wireless microphone',at:'Color button, hold 2 seconds',p:27,what:'Turns Bluetooth pairing on. You can link two transmitters of the same model: DJI Mic 3, DJI Mic Mini or DJI Mic 2.'},
 {id:'mo-cam',n:'Camera status light',at:'Front and back of the module',p:[24,25,28,29],what:'Shows what tracking is doing.',opts:'Steady red: tracking is off or the subject is lost. Steady green: tracking. Blinks green: subject lost for a moment. Steady yellow: you are changing the composition. Blinks yellow: 3 second countdown for a photo or recording'},
 {id:'mo-mic',n:'Wireless microphone lights 1 and 2',at:'Edge of the module',p:[27,29],what:'One light for each transmitter.',opts:'Blinks green quickly: pairing. Blinks green slowly: paired, but no cable to the phone. Steady green: ready to record. Steady red: transmitter battery below 10%. Steady yellow: noise cancelling is on'},
 {id:'mo-sleep',n:'Sleep',at:'After five idle minutes',p:22,what:'The module goes to sleep and its light turns off. Press the trigger to wake it.'}]},
{n:'Apple DockKit',c:'nfc',items:[
 {id:'d-pair',n:'Pair an iPhone',at:'NFC area on the handle',p:[29,30],what:'Turn on Bluetooth and NFC, unlock the phone and stay on the home screen. Unfold the gimbal and hold the NFC area of the phone against the NFC area of the handle. Follow the pop-up. Take the module off and attach the phone. The gimbal nods when it worked.',opts:'iPhone 12 or later, but not iPhone SE (3rd generation) or iPhone 16e. iOS 18.5 or later'},
 {id:'d-track',n:'Track with the system camera',at:'After pairing',p:[29,31],what:'Open the camera of the phone. Tracking starts when someone enters the picture. Press the trigger once to turn it on or off. It does not work together with the tracking of the module or of DJI Mimo.'},
 {id:'d-watch',n:'Apple Watch',at:'Paired with the phone',p:[31,32],what:'The watch can control DockKit tracking from watchOS 11. With DJI Mimo on the watch you can also see the picture, move the gimbal and start ActiveTrack.'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>i.go=i.id)});
