/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var B='https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ucx100/',R=['Panasonic, AK-UCX100 version 1.79',B+'0179_ucx100.htm'];
Quirks({checked:'23 Dec 2026',items:[
{id:'update-time',n:'Firmware update takes up to 2 hours',who:'maker',now:'design',ver:'Versions 1.79 and 1.81 (2026)',
 what:'Panasonic says that an update can take up to 120 minutes.',fix:'Plan it well before a production and keep the power on.',src:[R,['Panasonic, AK-UCX100 version 1.81',B+'0181_ucx100.htm']]},
{id:'led-wall',n:'Scan lines in front of LED walls',who:'maker',now:'part',ver:'Before version 1.79 (May 2026)',
 what:'Version 1.79 added a finer shutter setting, SYNCHRO SCAN FINE, to reduce scan lines when you film an LED wall.',fix:'Update to 1.79 or later. The setting is under PAINT, SHUTTER SPEED.',src:[R]},
{id:'match-fw',n:'Update the CCU and panels first',who:'maker',now:'design',ver:'Version 1.79',
 what:'The page lists a minimum firmware for equipment that works with the camera, such as the AK-UCU700 and the AK-HRP1000, 1005, 1010 and 1015 panels.',fix:'Update that equipment before the camera.',src:[R]}
]});
})();
