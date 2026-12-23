/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
Quirks({checked:'23 Dec 2026',items:[
{id:'atem-black',n:'No ATEM multiview after switching on',m:['smartview-4k-g3'],who:'single',now:'fixed',ver:'August 2024; the user calls the monitor SmartView 12G',
 what:'One user with two of these monitors saw no multiview picture from the ATEM after switching them on, although the monitors did detect the signal. The user started to see this after a software update.',
 fix:'The user later wrote that the SmartView 5.0 update seems to have fixed it. Before that, unplugging the power cable and plugging it back in helped.',src:[['Blackmagic forum, August 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1069405']]},
{id:'g3-fixes',n:'Bug fixes for the 4K G3 without details',m:['smartview-4k-g3'],who:'maker',now:'fixed',ver:'Before SmartView 5.0.5',
 what:'Blackmagic says that 5.0.5 has improvements and bug fixes for this monitor. It does not say which.',fix:'Update to 5.0.5 or later.',src:[['Blackmagic Design, SmartView 5.0.5 notes','https://www.blackmagicdesign.com/us/support/content/readme/78dd5d68637d4ba1a6935d808b6a2d30']]}
]});
})();
