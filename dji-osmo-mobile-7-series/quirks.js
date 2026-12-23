/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var F=['DJI, Osmo Mobile 7 series questions and answers','https://www.dji.com/osmo-mobile-7-series/faq'];
Quirks({checked:'23 Dec 2026',items:[
{id:'module-mimo',n:'Module tracking does not work in DJI Mimo',who:'maker',now:'design',ver:'With the Multifunctional Module',
 what:'Tracking with the module works in other camera apps, not in the DJI Mimo app.',fix:'Use the tracking in the app itself when you film with Mimo.',src:[F]},
{id:'tilt',n:'Picture is not level',who:'maker',now:'part',ver:'Firmware not given',
 what:'The camera view can be tilted when the clamp is not lined up well or not near the middle of the phone.',fix:'Move the clamp. If the picture is still tilted, run auto calibration and the horizontal adjustment in DJI Mimo.',src:[F]},
{id:'wide',n:'Gimbal visible in wide shots',who:'maker',now:'design',ver:'Wide-angle camera of the phone',
 what:'Some users may see the gimbal in the picture.',fix:'Move the phone clamp away from the camera.',src:[F]},
{id:'cables',n:'The two cables are not the same',who:'maker',now:'design',ver:'50 cm and 15 cm cables',
 what:'The 50 cm power cable cannot record audio, and it does not replace the 15 cm charging and audio cable.',src:[F]},
{id:'bt',n:'Gimbal does not respond to the phone',who:'maker',now:'part',ver:'Bluetooth',
 what:'DJI describes steps for when the gimbal does not work with the phone.',fix:'Restart the gimbal and the app, remove the gimbal from the Bluetooth list of the phone, and turn Bluetooth off and on.',src:[F]},
{id:'magnet',n:'Keep it away from bank cards',who:'maker',now:'design',ver:'All',
 what:'DJI warns about magnetic interference. It says not to put the gimbal near bank cards, pacemakers, RAM chips, hard drives and similar things.',src:[F]}
]});
})();
