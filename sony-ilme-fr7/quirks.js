/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var S=['Sony, ILME-FR7 firmware 4.00 page','https://www.sony.co.in/electronics/support/software/00294437'];
var V='Listed on Sony\'s firmware 4.00 page (February 2026)',O='An earlier update, version not given. Included in 4.00';
Quirks({checked:'23 Dec 2026',items:[
{id:'setup4',n:'Turn SETUP switch 4 off before the update to 4.00',who:'maker',now:'design',ver:V,
 what:'If SETUP switch 4 is on during the update, the IP address gets fixed and the camera may fail to connect afterwards.',fix:'Turn the switch off first.',src:[S]},
{id:'cache',n:'Web page shows old settings after an update',who:'maker',now:'design',ver:V,
 what:'The settings may not refresh after the update.',fix:'Clear the cache of your web browser.',src:[S]},
{id:'matrix',n:'Colour matrix values work differently than before',who:'maker',now:'design',ver:'Compared with 2.20 and earlier',
 what:'Matrix and Multi Matrix settings have another effect than in version 2.20 and earlier.',fix:'Adjust them again after you update from such a version.',src:[S]},
{id:'preset-stuck',n:'Pan, tilt and zoom stopped after a preset',who:'maker',now:'fixed',ver:O,
 what:'Pan, tilt and zoom could stop working for a while after you restored a preset position.',fix:'Update to 4.00.',src:[S]},
{id:'ciz',n:'Clear Image Zoom jumped back to 1.0x',who:'maker',now:'fixed',ver:O,
 what:'Clear Image Zoom now and then went to 1.0x by itself. Sony says it improved this.',fix:'Update to 4.00.',src:[S]}
]});
})();
