/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['Panasonic, AW-UE160 system version 2.49','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue160/0249_ue160.htm']];
Quirks({checked:'23 Dec 2026',items:[
{id:'jpegxs-return',n:'Distorted video in JPEG XS return inputs',who:'maker',now:'fixed',ver:'Before version 2.49',
 what:'Panasonic says that it resolved problems such as distorted video in JPEG XS return inputs. The same change makes the camera more stable when it recovers ST 2110 PTP synchronization.',
 fix:'Update to version 2.49 or later.',src},
{id:'preset-smart',n:'Preset recall with PresetSmartComp made more stable',who:'maker',now:'fixed',ver:'Before version 2.49',
 what:'Panasonic improved the stability of recalling presets while PresetSmartComp is on. It does not describe what went wrong before.',
 fix:'Update to version 2.49 or later.',src}
]})})();
