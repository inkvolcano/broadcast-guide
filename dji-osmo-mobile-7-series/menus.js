/* What the buttons and lights do. All of it from the manual; p = page.
 set = what changes on the practice panel. need: on / off = only then. */
const ALL_TABS=[
{n:'Power/M button',c:'m',items:[
 {id:'m-bat',n:'Press once: battery level',at:'Off and folded',p:16,need:'off',what:'Shows how full the battery is. The color of the battery light tells you the level.',set:{folded:true,peek:true}},
 {id:'m-on',n:'Press once: power on',at:'Off and unfolded',p:[9,16],need:'off',what:'Turns the gimbal on. The drawing on page 9 shows that unfolding the gimbal turns it on too.',set:{folded:false,on:true}},
 {id:'m-mode',n:'Press once: next gimbal mode',at:'On',p:[14,15,16],need:'on',what:'Goes to another gimbal mode. The light of the active mode is on. The manual does not say in which order the modes come, so pick one here.',ask:'mode'},
 {id:'m-charge',n:'Press: start charging the phone',at:'Off, phone connected to the gimbal',p:18,need:'off',what:'Some phones only start charging after you press the M button. The gimbal must be off, and its battery light yellow or green.'},
 {id:'m-charge2',n:'Press twice: charge the phone, on or off',at:'Phone connected through the module',p:26,need:'on',what:'Starts or stops charging the phone when the cable runs from the Multifunctional Module. The battery light must be yellow or green.'},
 {id:'m-standby',n:'Press three times: standby',at:'On',p:16,need:'on',what:'Puts the gimbal in standby. Press any button to wake it.',set:{standby:true}},
 {id:'m-off',n:'Press and hold: power off',at:'On',p:[16,19],need:'on',what:'Turns the gimbal off. It then turns to its folding position by itself. The drawing on page 19 shows 2 seconds.',set:{on:false}}]},
{n:'Side wheel',c:'wheel',m:['7p'],items:[
 {id:'w-press',n:'Press once: focus or zoom',at:'In DJI Mimo',p:16,need:'on',what:'Chooses if the wheel controls focus or zoom.'},
 {id:'w-turn',n:'Rotate: focus or zoom',at:'In DJI Mimo',p:16,need:'on',what:'Changes the focus or the zoom.'},
 {id:'w-hold',n:'Press and hold: fill light on or off',at:'With the module',p:24,need:'on',what:'Turns the fill light of the Multifunctional Module on or off.'},
 {id:'w-light',n:'Rotate: brightness or color of the fill light',at:'With the module',p:24,need:'on',what:'Makes the fill light brighter or dimmer, or warmer or cooler.'},
 {id:'w-switch',n:'Press once: brightness or color temperature',at:'With the module',p:24,need:'on',what:'Chooses which of the two the wheel changes.'},
 {id:'w-twice',n:'Press twice: camera or fill light',at:'With the module, in DJI Mimo',p:24,need:'on',what:'Chooses if turning the wheel controls focus and zoom, or the fill light.'}]},
{n:'Zoom slider',c:'slider',m:['7'],items:[
 {id:'z-1',n:'Push once: next zoom step',at:'In DJI Mimo',p:16,need:'on',what:'Switches between preset zoom levels.'},
 {id:'z-hold',n:'Keep pushing: smooth zoom',at:'In DJI Mimo',p:16,need:'on',what:'Changes the zoom without steps for as long as you push.'}]},
{n:'Joystick',c:'joystick',items:[
 {id:'j-move',n:'Move: tilt and pan the phone',at:'On',p:16,need:'on',what:'Up and down tilts the phone, left and right pans it. You can set the direction in DJI Mimo.'},
 {id:'j-spin',n:'Left or right in SpinShot: roll the phone',at:'SpinShot mode',p:14,need:'on',what:'In SpinShot the phone turns like a wheel when you move the joystick left or right.',set:{mode:'spin'}},
 {id:'j-comp',n:'Move while tracking: change the composition',at:'Tracking with the module',p:23,need:'on',what:'Changes where the subject is in the picture. Press the trigger twice to go back to the default.'}]},
{n:'Shutter/Record button',c:'shutter',items:[
 {id:'s-1',n:'Press once: photo or recording',at:'Camera view',p:17,need:'on',what:'Takes a photo, or starts or stops recording.'},
 {id:'s-back',n:'Press once: back to the camera view',at:'During playback',p:17,need:'on',what:'Goes back from playback to the camera view.'},
 {id:'s-2',n:'Press twice: photo while recording',at:'During recording',p:17,need:'on',what:'Takes a photo without stopping the recording.'},
 {id:'s-hold',n:'Press and hold: burst',at:'Photo mode',p:17,need:'on',what:'Takes a burst of photos.'}]},
{n:'Switch button',c:'switch',items:[
 {id:'x-1',n:'Press once: front or rear camera',at:'On',p:17,need:'on',what:'Switches between the front and rear camera of the phone.'},
 {id:'x-2',n:'Press twice: landscape or portrait',at:'On',p:17,need:'on',what:'Turns the phone between landscape and portrait.'},
 {id:'x-3',n:'Press three times: photo or video',at:'On',p:17,need:'on',what:'Switches between photo and video mode.'},
 {id:'x-hold',n:'Press and hold: playback',at:'On',p:17,need:'on',what:'Shows what you have shot.'}]},
{n:'Trigger',c:'trigger',items:[
 {id:'t-1',n:'Press once: ActiveTrack on or off',at:'On',p:[17,20,22],need:'on',what:'Starts or stops following a subject. With the module attached it turns the tracking of the module on or off. It also wakes the module from sleep.'},
 {id:'t-2',n:'Press twice: recenter',at:'On',p:[17,23],need:'on',what:'Brings the phone back to the center. While the module is tracking it also restores the default composition.'},
 {id:'t-3',n:'Press three times: turn the phone 180°',at:'On',p:17,need:'on',what:'Turns the phone half a circle in the horizontal plane.'},
 {id:'t-fast',n:'Press, then press and hold: fast follow',at:'On',p:17,need:'on',what:'The phone follows your hand at the fast speed until you let go.'},
 {id:'t-lock',n:'Press and hold: lock',at:'On',p:[14,17],need:'on',what:'The phone stays pointed the same way while you move the handle, until you let go.'},
 {id:'t-reset',n:'Hold trigger, shutter and switch: reset Bluetooth',at:'On',p:18,need:'on',what:'Press all three for more than one second. This resets the Bluetooth name and connection, and connects again.'}]},
{n:'Status lights',c:'panel',items:[
 {id:'l-bt',n:'Bluetooth light',at:'Status panel',p:15,what:'Pulses green when no phone is connected and is steady green when one is.',pick:'bt',vals:[['pulse','Not connected'],['solid','Connected']]},
 {id:'l-bat',n:'Battery light',at:'Status panel',p:[9,15],what:'The color shows the battery level. While charging, the light goes out when the battery is full.',pick:'bat',vals:[['low','5% or less'],['red','6 to 19%'],['yellow','20 to 60%'],['green','More than 60%']]},
 {id:'l-mode',n:'Gimbal mode lights',at:'Status panel',p:[10,15],what:'A steady light means that the gimbal holds the phone stable. If no light is on after you attach the phone, press the M button.',pick:'mode',vals:[['ptf','PTF'],['pf','PF'],['fpv','FPV'],['spin','SpinShot']]},
 {id:'l-fw',n:'Firmware update',at:'Status panel',p:[12,15],what:'During an update the four mode lights blink one after the other. If they all blink together, the update failed or something is wrong.',pick:'fw',vals:[['','No update'],['run','Updating'],['fail','Failed or abnormal']]},
 {id:'l-rec',n:'Recording light',at:'On the back of the roll motor',p:15,what:'Steady red while you record video with DJI Mimo.',pick:'rec',vals:[['','Not recording'],['1','Recording']]}]},
{n:'Follow modes',c:'m',items:[
 {id:'f-ptf',n:'PTF: pan and tilt follow',at:'Gimbal mode',p:14,need:'on',what:'The phone follows when you turn the handle left or right and when you tip it forward or back.',set:{mode:'ptf'}},
 {id:'f-pf',n:'PF: pan follow',at:'Gimbal mode',p:14,need:'on',what:'The phone follows only when you turn the handle left or right.',set:{mode:'pf'}},
 {id:'f-fpv',n:'FPV: pan, tilt and roll follow',at:'Gimbal mode',p:14,need:'on',what:'The phone follows turning, tipping and rolling of the handle.',set:{mode:'fpv'}},
 {id:'f-spin',n:'SpinShot',at:'Gimbal mode',p:14,need:'on',what:'Follows like FPV, and moving the joystick left or right also rolls the phone.',set:{mode:'spin'}}]},
{n:'Multifunctional Module',c:'module',items:[
 {id:'mo-bright',n:'Fill light brightness',at:'Brightness button, press once',p:24,what:'Each press goes one step further in a circle: off and four levels of brightness.'},
 {id:'mo-color',n:'Fill light color temperature',at:'Color button, press once',p:24,what:'Each press goes to the next of four colors, from warm to cool. The DJI specs page gives 2500 to 6000 K.'},
 {id:'mo-pair',n:'Pair a wireless microphone',at:'Color button, hold 2 seconds',p:25,what:'Turns Bluetooth pairing on. You can link two transmitters of the same model: DJI Mic Mini or DJI Mic 2. DJI\'s release notes of 22 October 2025 add DJI Mic 3.'},
 {id:'mo-cam',n:'Camera status light',at:'Front and back of the module',p:[22,23,26,27],what:'Shows what tracking is doing.',opts:'Steady red: tracking is off or the subject is lost. Steady green: tracking. Blinks green: subject lost for a moment. Steady yellow: you are changing the composition. Blinks yellow: 3 second countdown for a photo or recording'},
 {id:'mo-mic',n:'Wireless microphone lights 1 and 2',at:'Edge of the module',p:[25,27],what:'One light for each transmitter.',opts:'Blinks green quickly: pairing. Blinks green slowly: paired, but no cable to the phone. Steady green: ready to record. Steady red: transmitter battery below 10%. Steady yellow: noise cancelling is on'},
 {id:'mo-sleep',n:'Sleep',at:'After five idle minutes',p:20,what:'The module goes to sleep and its light turns off. Press the trigger to wake it.'}]},
{n:'Apple Watch',c:'panel',items:[
 {id:'aw-1',n:'Remote control with the watch',at:'Watch paired with the phone, DJI Mimo on both',p:27,what:'Open DJI Mimo on the phone, connect to the gimbal and go to the camera view. Then open DJI Mimo on the watch. You can see the picture, move the gimbal and start ActiveTrack from the watch. Stay within Bluetooth range.'}]}
];
ALL_TABS.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>i.go=i.id)});
/* the page of the 7P and the 7: only the tabs of that model */
const menusFor=m=>({frame:m=='7'?'menu.html?7':'menu.html',tabs:ALL_TABS.filter(t=>!t.m||t.m.includes(m)).map(({m,...t})=>t)});
