/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var R=['Roland, V-1-4K system program update history','https://proav.roland.com/global/support/by_product/v-1-4k/updates_drivers/1a463878-28bd-47f3-9306-a036dacaf5e8/'];
Quirks({checked:'23 Dec 2026',items:[
{id:'settings-lost',n:'Settings could get lost',who:'maker',now:'fixed',ver:'Before version 1.03 (June 2026)',
 what:'Under certain conditions, settings were not saved. Some of the settings that choose what a memory loads also did not work correctly.',fix:'Update to 1.03 or later.',src:[R]},
{id:'uhd-distort',n:'Distorted picture with a 2160p input',who:'maker',now:'fixed',ver:'Before version 1.03 (June 2026)',
 what:'On rare occasions the picture became distorted with a 2160p signal coming in.',fix:'Update to 1.03 or later.',src:[R]},
{id:'chroma',n:'Chroma key did not work correctly',who:'maker',now:'fixed',ver:'Before version 1.03 (June 2026)',
 what:'With the PinP&KEY type set to CHROMA KEY, the key was not composited correctly.',fix:'Update to 1.03 or later.',src:[R]},
{id:'lan-cmd',n:'Some LAN commands did not work',who:'maker',now:'fixed',ver:'Before version 1.03 (June 2026)',
 what:'Some of the basic control commands over the network did not work correctly.',fix:'Update to 1.03 or later.',src:[R]},
{id:'out4',n:'HDMI OUT 4 changed after an update',who:'maker',now:'design',ver:'Version 1.04 (November 2026) and later',
 what:'From this version on, HDMI OUT 4 gives a YUV 4:2:2 signal.',fix:'Check the screen or recorder on this output after you update.',src:[R]}
]});
})();
