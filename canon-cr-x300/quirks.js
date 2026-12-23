/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var R=['Canon Hong Kong, CR-X300 firmware history','https://hk.canon/en/support/0401075902'];
Quirks({checked:'23 Dec 2026',items:[
{id:'presets-lost',n:'Presets from other software were not always saved',who:'maker',now:'fixed',ver:'Before firmware 1.3.1',
 what:'Presets that were registered from outside the camera were not always saved.',fix:'Update to 1.3.1 or later.',src:[R]},
{id:'preset-focus',n:'Out of focus with third-party software',who:'maker',now:'fixed',ver:'Before firmware 1.3.1',
 what:'The subject could be out of focus when other software set the focus position through standard communication.',
 fix:'Update to 1.3.1 or later, then register the focus position in that software again.',src:[R,['Canon USA, CR-X300 firmware 1.3.1','https://usa.canon.com/support/canon-product-advisories/Firmware-Notice-CR-X300-Firmware-Version-1-3-1']]},
{id:'rtmp-noise',n:'Audio noise with RTMP streams',who:'maker',now:'fixed',ver:'Before firmware 1.2.0',
 what:'There could be noise in the audio when you streamed over RTMP to a video service.',fix:'Update to 1.2.0 or later.',src:[R]},
{id:'drift',n:'Wrong position after a long time on',who:'maker',now:'fixed',ver:'Before firmware 1.0.1',
 what:'When the camera had been on for a long time, pan, tilt and zoom might not move to the correct position.',fix:'Update to 1.0.1 or later.',src:[R]},
{id:'genlock',n:'Genlock phase could not be adjusted',who:'maker',now:'fixed',ver:'Before firmware 1.0.1',
 what:'The phase adjustment for genlock did not work.',fix:'Update to 1.0.1 or later.',c:'sync',src:[R]}
]});
})();
