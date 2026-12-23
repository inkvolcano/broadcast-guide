/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['JVC, RM-LP100 Firmware Update V0310','https://manuals.jvckenwood.com/download/files/B5A-4361-00.pdf']];
Quirks({checked:'23 Dec 2026',items:[
{id:'camcorder-limits',n:'Several functions do not work with JVC camcorders',who:'maker',now:'design',ver:'Described for firmware V0310',
 what:'This is about the GY-HM200, GY-HM250, GY-HM660 and GY-HM850/890 series. JVC says that the exposure function, storing or deleting preset positions, automatic IP addresses and switching the video on or off do not work with them.',
 fix:'Register the IP address of the camcorder by hand, and switch the power on the camcorder itself.',src},
{id:'full-auto',n:'Camcorder in full auto mode does not follow the panel',who:'maker',now:'design',ver:'Described for firmware V0310',
 what:'JVC says to turn full auto mode off on these camcorders before you adjust shutter, gain, iris or white balance from the panel. The panel cannot turn that mode on or off. Depending on other settings, the adjustments may still not work.',
 fix:'Turn full auto mode off on the camcorder.',src}
]})})();
