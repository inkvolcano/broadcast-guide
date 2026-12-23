/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'49-days',n:'Stops after 49 days without a restart',who:'maker',now:'fixed',ver:'Version 2.16 and lower',
 what:'After about 49.7 days of power, standby included, the picture breaks up and remote control and network stop working.',
 fix:'Update to 2.17 or later. Until then, switch the camera off and on within 49 days.',
 src:[['Panasonic notice, 2019','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ue150_49days.html']]},
{id:'ois-off',n:'Image stabiliser says ON but does nothing',who:'maker',now:'fixed',ver:'Version 1.08',
 what:'After a restart the menu shows the stabiliser as on, but it does not work.',
 fix:'Update to 1.09 or later. Without the update, set OIS to off and on again after every start.',
 src:[['Panasonic notice, 2019','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ue150_ois.html']]},
{id:'iris-start',n:'Iris in the wrong place after the start',who:'maker',now:'fixed',ver:'Before version 3.04',
 what:'The iris could be in the wrong position when the camera started. The same update also cures a picture that stays frozen after a preset, which only happens when Freeze During Preset is used.',
 fix:'Update to 3.04 or later.',
 src:[['Panasonic release note, January 2023','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue150/0304_ue150.htm']]}
]});
