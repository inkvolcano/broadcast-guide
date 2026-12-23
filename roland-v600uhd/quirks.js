/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['Roland, V-600UHD update history','https://proav.roland.com/global/support/by_product/v-600uhd/updates_drivers/428ec405-eb2d-44ce-b33f-5c27986fa16b/']];
Quirks({checked:'23 Dec 2026',items:[
{id:'ptz-lost',n:'Control of some PTZ cameras could stop',who:'maker',now:'fixed',ver:'Before version 2.03 (February 2022)',
 what:'Camera Remote Control sometimes became impossible with some PTZ cameras.',fix:'Update to 2.03 or later.',src},
{id:'unsupported-signal',n:'PGM/PVW switching blocked by an unsupported signal',who:'maker',now:'fixed',ver:'Before version 2.02 (August 2021)',
 what:'Switching between program and preview did not work while the switcher received a signal that it does not support.',fix:'Update to 2.02 or later.',src},
{id:'ptz-memory',n:'Memory recall and tally of PTZ cameras did not work properly',who:'maker',now:'fixed',ver:'Before version 2.02 (August 2021)',
 what:'Roland corrected the recall of camera memories and the control of the tally lamps on PTZ cameras. It had already corrected the tally lamps of Sony and Panasonic PTZ cameras in version 2.01.',fix:'Update to 2.02 or later.',src},
{id:'uhd-50-30',n:'Problems with 4K at 50 and 30 Hz on the HDMI inputs',who:'maker',now:'fixed',ver:'Before version 2.01 (December 2020)',
 what:'Roland fixed issues with 3840x2160 signals at 50 Hz and 30 Hz from HDMI IN. It does not say what went wrong.',fix:'Update to 2.01 or later.',src},
{id:'roi-stick',n:'ROI position problem with the input zoomed in',who:'maker',now:'fixed',ver:'Before version 2.00 (August 2020)',
 what:'There was an issue when you moved the region of interest (ROI) with the POSITION stick while the zoom of the input scaler was above 100%.',fix:'Update to 2.00 or later.',src},
{id:'memory-key',n:'Recalling a memory set the wrong key settings',who:'maker',now:'fixed',ver:'Before version 1.11 (February 2020)',
 what:'When you recalled a memory, the settings of the key composition were not set correctly.',fix:'Update to 1.11 or later.',src},
{id:'audio-follow',n:'Audio follow did not work properly',who:'maker',now:'fixed',ver:'Before version 1.11 (February 2020)',
 what:'Roland lists the audio follow function as corrected in this version.',fix:'Update to 1.11 or later.',src}
]})})();
