/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'light-dtap',n:'Lights with their own battery can damage the LIGHT connector',who:'maker',now:'design',
 what:'The LIGHT connector only gives power. Sony warns that a battery-powered light that sends voltage back can damage the inside of the camcorder.',
 fix:'Ask the maker of the light if it puts voltage on the connector. If it does, do not connect it.',
 src:[['Sony support notice','https://www.sony.co.nz/electronics/support/professional-camcorders-shoulder-camcorders/pxw-z750/articles/00348392']]},
{id:'power-cut',n:'Unstable after losing power without the switch',who:'maker',now:'fixed',ver:'Before version 3.11',
 what:'A fault in the network function could make the camcorder unstable when the power was cut instead of switched off.',
 fix:'Update to 3.11 or later.',
 src:[['Sony release note, version 3.12','https://www.sony.jp/xdcam/update/pdf/PXW-Z750_V3.12_ReleaseNote.pdf']]},
{id:'password',n:'Password is gone after an update',who:'maker',now:'design',ver:'Updating from before 3.1',
 what:'Going from an older version to 3.1 or later clears the password setting. The same happens from before 2.0 to 2.0 or later.',
 fix:'Set the password again after the update.',
 src:[['Sony release note, version 3.12','https://www.sony.jp/xdcam/update/pdf/PXW-Z750_V3.12_ReleaseNote.pdf']]},
{id:'bp-gl95b',n:'Some BP-GL95B batteries wear out early',who:'maker',now:'fixed',ver:'Serial numbers 1000001 to 1001750 and 1001831 to 1001840',
 what:'Charging again after short use could make the running time shorter.',
 fix:'Sony offers a free update of the battery through its support.',
 src:[['Sony support notice, October 2021','https://www.sony.co.nz/electronics/support/professional-camcorders-shoulder-camcorders/pxw-z750/articles/00269110']]}
]});
