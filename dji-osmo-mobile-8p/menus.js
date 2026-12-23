/* The touchscreen of the Osmo FrameTap, the buttons and the lights. All of it from the manual; p = page.
 scr = the drawn page it belongs to (home, cc, gs, m1, m2, m3); other = the manual describes the screen in words only.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',tabs:[
{n:'Home',c:'screen',scr:'home',what:'The first page. Swipe down for the control center, up for the gimbal settings, right for the module and left for screen mirroring.',items:[
 {id:'status',n:'Status bar',at:'Home, top left',p:16,what:'The phone icon shows if the gimbal is connected to the phone. The green icon shows tracking: steady means that tracking is available, blinking means that a subject is being followed.'},
 {id:'battery',n:'Battery levels',at:'Home, top right',p:16,what:'Tap it to see the battery level of both the gimbal and the remote.'},
 {id:'modes',n:'Follow modes',at:'Home',p:[17,20],what:'Tap to open the mode screen. Swipe to the mode you want and tap it. The manual draws this tile in PTF.',v:['PTF','PF','FPV','SpinShot'],exp:{PTF:'Pan and tilt follow. The phone follows when you turn the handle left or right and when you swing it back and forth.',PF:'Pan follow. The phone follows only when you turn the handle left or right.',FPV:'Pan, tilt and roll follow. The phone follows all three movements of the handle.',SpinShot:'Follows like FPV. Moving the joystick left or right also turns the phone in the vertical plane.'}},
 {id:'rot180',n:'Rotate 180°',at:'Home',p:17,what:'Turns the phone half a circle in the horizontal plane.'},
 {id:'photo',n:'Photo or video',at:'Home',p:17,what:'Switches between photo and video mode.'},
 {id:'orient',n:'Landscape or portrait',at:'Home',p:17,what:'Turns the phone between landscape and portrait.'},
 {id:'camera',n:'Front or rear camera',at:'Home',p:17,what:'Switches between the front and rear camera of the phone.'}]},
{n:'Control center',c:'screen',scr:'cc',what:'Swipe down from the home page.',items:[
 {id:'cfill',n:'Fill light',at:'Control center',p:[17,32],what:'Opens the fill light screen. It needs the Multifunctional Module or the DJI OM Fill Light, both sold separately. Tap the upper-right corner to turn the light on. Swipe or push the joystick left or right for the color temperature, and up or down for the brightness.'},
 {id:'creset',n:'Reset gimbal Bluetooth',at:'Control center',p:17,what:'After the reset the gimbal can pair with a phone again.'},
 {id:'cconn',n:'Switch remote controller connection',at:'Control center',p:17,what:'To connect the remote to another device, take it off the gimbal, tap this and choose the new device name. For a new gimbal, just put the remote on its handle: it connects by itself.'},
 {id:'cset',n:'Settings',at:'Control center',p:[17,18],what:'Opens the settings of the remote.',list:3}]},
{n:'Gimbal settings',c:'screen',scr:'gs',what:'Swipe up from the home page.',items:[
 {id:'gsens',n:'Gimbal following sensitivity',at:'Gimbal settings',p:18,what:'Sets how quickly the gimbal follows your hand.'},
 {id:'gjoy',n:'Joystick settings',at:'Gimbal settings',p:18,what:'Sets the speed and the direction in which the joystick turns the gimbal.'},
 {id:'gcap',n:'Creative capture',at:'Gimbal settings',p:[18,21,22],what:'Movements that the gimbal makes by itself. Choose one, set things such as the duration and the direction, and tap Start.',v:['SpinShot','Surround Shot','A/B Path'],exp:{SpinShot:'The gimbal rolls by itself, until it reaches its limit.','Surround Shot':'The gimbal pans by itself, a full 360°.','A/B Path':'The gimbal moves between two points. The position it has now is point A. Move it with the joystick and set that as point B.'}},
 {id:'gstat',n:'Gimbal status',at:'Gimbal settings',p:18,what:'The color of this icon shows how well the phone is balanced. If the balance is poor, tap the icon, choose manual balancing and follow the steps on the screen.',opts:'Green: excellent. Orange: poor. Red: extremely poor'}]},
{n:'Remote settings',c:'screen',scr:'other',what:'Open these with the settings icon in the control center.',items:[
 {id:'sdisp',n:'Display',at:'Settings',p:17,what:'Sets the auto-lock time and the brightness of the screen. A rotate icon on this page turns the picture on the screen.'},
 {id:'sind',n:'ActiveTrack Indicator',at:'Settings',p:[17,23],what:'Turns the tracking status indicator on the gimbal on or off.',v:['On','Off'],def:'On'},
 {id:'sother',n:'Other settings',at:'Settings',p:18,what:'Holds options such as resetting the parameters, the language, device information and the firmware version.'}]},
{n:'Module and tracking',c:'module',scr:'other',what:'Swipe right from the home page, with the Multifunctional Module on the gimbal. You see the tracking preview.',items:[
 {id:'tauto',n:'Auto selection',at:'Tracking preview',p:28,what:'Subjects get a frame by themselves. Tap a frame to start following, or tap another frame to change to that subject.'},
 {id:'tman',n:'Manual selection',at:'Tracking preview',p:28,what:'Drag a box around any subject. A green box means that tracking has started. For subjects other than people, cats, dogs and vehicles this is the only way.'},
 {id:'tcomp',n:'Composition',at:'ActiveTrack Settings',p:31,what:'What the picture does when tracking starts.',v:['Original','Centered'],exp:{Original:'Keeps the picture as it was when tracking started. You can change it with the joystick during tracking.',Centered:'Puts the subject in the middle and keeps it there.'}},
 {id:'tspeed',n:'Speed',at:'ActiveTrack Settings',p:[31,32],what:'How fast the gimbal follows the subject.',v:['Slow','Medium','Fast'],exp:{Slow:'Smooth tracking, meant for live streaming.',Medium:'For moving along with the subject or around it.',Fast:'For circling close to the subject, or a lot of movement.'}},
 {id:'tcal',n:'Image Calibration',at:'ActiveTrack Settings',p:32,what:'Use this when the preview does not match the phone screen. Push the joystick until it matches, then save.'},
 {id:'tgest',n:'Hand gestures',at:'With the module',p:[28,29,30,31],what:'One gesture starts and stops tracking, one changes the composition, and one takes a photo or starts and stops recording. The manual shows them as small pictures. Stand 0.5 to 3 m from the tracking camera. For photos and recording the phone must be paired with the gimbal over Bluetooth.'}]},
{n:'Screen mirroring',c:'screen',scr:'m1',what:'Swipe left from the home page. The remote then shows the screen of your phone.',items:[
 {id:'mirror',n:'Mirror',at:'Screen mirroring',p:19,what:'Tap Mirror and choose the system of your phone.',to:'m2'},
 {id:'mios',n:'Apple iOS',at:'Instructions',scr:'m2',p:19,what:'Follow the steps on the screen to connect an iPhone.',to:'m3'},
 {id:'mandroid',n:'Android/HarmonyOS',at:'Instructions',scr:'m2',p:19,what:'Follow the steps on the screen to connect an Android or HarmonyOS phone.',to:'m3'},
 {id:'mend',n:'Close',at:'During mirroring',scr:'m3',p:19,what:'Stops mirroring. On an iPhone you also need to stop the screen recording on the phone.'},
 {id:'mhide',n:'Hide the buttons',at:'During mirroring',scr:'m3',p:19,what:'Tap anywhere to hide all buttons. Tap again to show them.'},
 {id:'mbg',n:'Keep mirroring in the background',at:'During mirroring',scr:'m3',p:19,what:'Swipe right to go back to the home page. Mirroring goes on, and an icon in the status bar shows this. You can adjust the gimbal in the meantime.'}]},
{n:'Buttons',c:'joystick',scr:'btn',what:'What the buttons on the handle and the remote do.',items:[
 {id:'b-on',n:'Power button: press once',at:'Gimbal off',p:14,what:'With the gimbal unfolded this turns it on. With the gimbal folded it shows the battery level.'},
 {id:'b-mode',n:'Power button: press once',at:'Gimbal on',p:14,what:'Goes to another gimbal mode. The manual does not give the order.'},
 {id:'b-sleep',n:'Power button: press three times',at:'Gimbal on',p:14,what:'Puts the gimbal to sleep. Press the power button, shutter button or trigger, or swipe up on the remote, to wake it.'},
 {id:'b-off',n:'Power button: press and hold',at:'Gimbal on',p:[14,25],what:'Turns the gimbal off. The drawing on page 25 shows 2 seconds. The gimbal turns to its folding position, and the remote on the handle turns off too.'},
 {id:'b-t1',n:'Trigger: press once',at:'Gimbal on',p:[14,28,34],what:'Starts or stops ActiveTrack. This works with the module, DJI Mimo and the camera app of the phone. It also wakes the module.'},
 {id:'b-t2',n:'Trigger: press twice',at:'Gimbal on',p:[14,22,28],what:'Recenters the gimbal. It also stops an automatic movement and brings back the default composition during tracking.'},
 {id:'b-t3',n:'Trigger: press three times',at:'Gimbal on',p:14,what:'Turns the phone 180° in the horizontal plane.'},
 {id:'b-fast',n:'Trigger: press, then press and hold',at:'Gimbal on',p:14,what:'The gimbal follows at the fast speed until you let go.'},
 {id:'b-lock',n:'Trigger: press and hold',at:'Gimbal on',p:[14,20],what:'Lock mode. The phone does not follow the handle until you let go.'},
 {id:'b-s',n:'Shutter button',at:'Remote',p:15,what:'In the camera view: takes a photo, or starts and stops recording. In other views: goes back to the camera view. Press twice while recording to take a photo. Hold it in photo mode for a burst.'},
 {id:'b-j',n:'Joystick: move the gimbal',at:'Remote',p:[15,22],what:'Moves the gimbal in all directions. Push it twice to the left or right and the gimbal turns by itself: it pans in PTF, PF and FPV and rolls in SpinShot. Press the joystick or trigger twice to stop and recenter.'},
 {id:'b-jz',n:'Joystick: zoom',at:'Remote',p:15,what:'In zoom control, push it quickly up or down for the next zoom level. Push and hold to keep zooming.'},
 {id:'b-jt',n:'Joystick: works as trigger',at:'Remote off the handle',p:15,what:'With the remote off the handle, pressing the joystick once, twice or three times does the same as the trigger.'},
 {id:'b-f1',n:'Function button: press once',at:'Remote',p:16,what:'Shows what the joystick controls now. Press again to change it.'},
 {id:'b-f2',n:'Function button: press twice',at:'Remote',p:16,what:'Changes what the joystick controls: the gimbal or the zoom.'},
 {id:'b-fh',n:'Function button: press and hold',at:'Remote off the handle',p:16,what:'Turns the remote on or off by itself.'},
 {id:'b-reset',n:'Joystick and shutter button: hold both',at:'Remote',p:16,what:'Hold both for more than 2 seconds. This resets the Bluetooth of the gimbal, so that you can pair a phone again.'}]},
{n:'Lights',c:'sysled',scr:'btn',what:'What the lights on the gimbal mean.',items:[
 {id:'l-sys',n:'System status indicator',at:'On the handle, behind the remote',p:[22,23],what:'Shows the connection with the remote and the battery level.',opts:'Pulses blue: not connected to the remote. Steady blue: connected to the remote. Steady green: battery 51 to 100%. Steady yellow: 26 to 50%. Steady red: 1 to 25%. Pulses green: charging. Blinks red quickly: gimbal error, such as a low battery or a high temperature'},
 {id:'l-track',n:'Tracking status indicator',at:'Around the pan motor',p:[23,26,29],what:'Shows tracking by the module, DJI Mimo or the camera app of the phone.',opts:'Steady green: ready. Pulses green: following a subject. Off: tracking is not available'},
 {id:'l-nfc',n:'NFC pairing status indicator',at:'On top of the pan motor',p:23,what:'For Apple DockKit. It is off by default. Turn it on in DJI Mimo, on the More Settings page.',opts:'Pulses white: not paired. Blinks white quickly: pairing. Steady white: paired'}]}
]};
MENUS.tabs.forEach(t=>{t.p??=[].concat(t.items[0].p)[0];t.items.forEach(i=>i.go=i.id)});
