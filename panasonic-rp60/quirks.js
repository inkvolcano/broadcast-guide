/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var B='https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/rp60/';
Quirks({checked:'23 Dec 2026',items:[
{id:'slow-connect',n:'Slow to connect a camera over LAN',who:'maker',now:'part',ver:'Before version 3.01 (April 2023)',
 what:'In the connection settings menu it could take some time to connect a camera on the network. Panasonic says that 3.01 improved this.',fix:'Update to 3.01 or later.',src:[['Panasonic, AW-RP60 version 3.01',B+'30110_rp60.htm']]},
{id:'ubx-gain',n:'Wrong gain shown with the AK-UBX100',who:'maker',now:'fixed',ver:'Before version 3.08 (July 2026)',
 what:'The STATUS screen could show the wrong GAIN value when the panel was connected to an AK-UBX100 with a negative GAIN OFFSET.',fix:'Update to 3.08.',src:[['Panasonic, AW-RP60 version 3.08',B+'3080_rp60.htm']]},
{id:'long-restart',n:'Long restart after an update',who:'maker',now:'design',ver:'Updates to 3.01, 3.07 and 3.08',
 what:'The restart takes longer than usual after these updates.',fix:'Do not switch the panel off. The ten preset buttons light up and then go out one by one to show the progress.',src:[['Panasonic, AW-RP60 version 3.07',B+'3072_rp60.htm'],['Panasonic, AW-RP60 version 3.08',B+'3080_rp60.htm']]}
]});
})();
