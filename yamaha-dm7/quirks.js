/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'eq-silence',m:['dm7','compact'],n:'A certain EQ setting can mute a channel or make noise',who:'maker',now:'soon',ver:'Versions 2.00 and 2.01',
 what:'It happens at 48 kHz with the PRECISE EQ type and a Bell filter, when Q is 0.32 or lower, the frequency 14 kHz or higher and the gain 0.0 dB, all at once.',
 fix:'Change one of those values. Yamaha says a correction is on its way.',
 src:[['Yamaha, firmware 2.01','https://usa.yamaha.com/support/updates/dm7-firm.html']]},
{id:'same-switch',m:['dm7','compact'],n:'Dante and computer on one switch can be unstable',who:'maker',now:'design',
 what:'Communication may become unstable when the Dante Primary port and the port for the computer are on the same network switch.',
 fix:'Use two separate networks, or two VLANs.',
 src:[['Yamaha, firmware 2.01','https://usa.yamaha.com/support/updates/dm7-firm.html']]},
{id:'gpi-restart',m:['dm7','compact'],n:'Console could freeze and restart from a GPI cue',who:'maker',now:'fixed',ver:'Before version 1.74',
 what:'Setting the cue point through a GPI input could make the console restart.',
 fix:'Update to 1.74 or later.',
 src:[['Yamaha, firmware 1.77 and earlier','https://usa.yamaha.com/support/updates/dm7_firm_v177.html']]},
{id:'static-ip-boot',m:['dm7','compact'],n:'Does not start with redundant Dante and fixed addresses',who:'maker',now:'fixed',ver:'Versions 1.60 and 1.70',
 what:'Consoles with redundant Dante ports and static IP addresses had trouble starting.',
 fix:'Update to 1.71 or later.',
 src:[['Yamaha, firmware 1.77 and earlier','https://usa.yamaha.com/support/updates/dm7_firm_v177.html']]}
]});
