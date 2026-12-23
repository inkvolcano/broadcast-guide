/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var R=['Canon Hong Kong, CR-N100 firmware 1.1.1','https://hk.canon/en/support/0401019802'];
Quirks({checked:'23 Dec 2026',items:[
{id:'presets-lost',n:'Presets from other software were not always saved',who:'maker',now:'fixed',ver:'Before firmware 1.1.1 (December 2024)',
 what:'Presets that were registered from outside the camera were not always saved.',fix:'Update to 1.1.1 or later.',src:[R]},
{id:'preset-focus',n:'Out of focus with third-party software',who:'maker',now:'fixed',ver:'Before firmware 1.1.1 (December 2024)',
 what:'The subject could be out of focus when other software set the focus through standard communication.',
 fix:'Update to 1.1.1 or later, then register the presets in that software again.',src:[R]},
{id:'rtmp-noise',n:'Audio noise with RTMP streams',who:'maker',now:'fixed',ver:'Before firmware 1.0.1',
 what:'There could be noise in the audio when you streamed over RTMP to a video service.',fix:'Update to 1.0.1 or later.',src:[R]}
]});
})();
