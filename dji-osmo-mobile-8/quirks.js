/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var F=['DJI, Osmo Mobile 8 questions and answers','https://www.dji.com/osmo-mobile-8/faq'];
Quirks({checked:'23 Dec 2026',items:[
{id:"dockkit-tilt",
 n:"Reports the wrong tilt while turning, in apps that use Apple DockKit",
 who:"single",
 now:"open",
 ver:"iPhone 15 Pro Max with iOS 26.5.2",
 what:"An app maker turned the gimbal all the way round without tilting it. The tilt reported to the app still changed from about -8° to about -37° at the rear, and came back at the end. Nobody replied.",
 src:[["Apple Developer Forums","https://developer.apple.com/forums/thread/840713"]]},
{id:'dock-module',n:'DockKit does not go with the module',who:'maker',now:'design',ver:'iPhone tracking through DockKit',
 what:'The Multifunctional Module must be off the gimbal when you use DockKit. DockKit needs an iPhone 12 or later with iOS 18.5 or later. It does not work with the iPhone SE (3rd generation) and the iPhone 16e.',src:[F]},
{id:'dock-lost',n:'DockKit does not find a lost person again',who:'maker',now:'design',ver:'iPhone tracking through DockKit',
 what:'When the subject is lost, DockKit cannot lock on to that same subject again.',src:[F]},
{id:'dock-pair',n:'DockKit does not pair',who:'maker',now:'part',ver:'iPhone tracking through DockKit',
 what:'Pairing can fail, for example when the gimbal is still connected to another phone.',fix:'Disconnect the other phone, restart the gimbal and try NFC again. If that fails, reset the Bluetooth of the gimbal.',src:[F]},
{id:'tilt',n:'Picture is not level',who:'maker',now:'part',ver:'Firmware not given',
 what:'The camera view can be tilted when the clamp is not lined up well or not near the middle of the phone.',fix:'Move the clamp. If needed, run auto calibration and the horizontal adjustment in DJI Mimo.',src:[F]},
{id:'wide',n:'Gimbal visible in wide shots',who:'maker',now:'design',ver:'Wide-angle camera of the phone',
 what:'Users may see the gimbal in the picture.',fix:'Move the magnetic clamp away from the camera.',src:[F]},
{id:'cables',n:'The power cable cannot record audio',who:'maker',now:'design',ver:'Supplied cables',
 what:'The power cable carries no USB signal, so it does not work for audio.',fix:'Use the charging and audio cable. Phones with a Lightning port need a separate cable.',src:[F]},
{id:'magnet',n:'Keep it away from bank cards',who:'maker',now:'design',ver:'All',
 what:'DJI says not to put the gimbal near bank cards, pacemakers, RAM chips, hard drives and similar things.',src:[F]}
]});
})();
