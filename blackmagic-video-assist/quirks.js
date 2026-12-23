/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var F='https://forum.blackmagicdesign.com/viewtopic.php?p=';
Quirks({checked:'23 Dec 2026',items:[
{id:'no-battery-start',n:'Does not turn on from the battery',m:['5-3g','5-12g-hdr','7-12g-hdr'],who:'several',now:'open',ver:'Reports from March to June 2025, firmware 3.5 (5-inch 3G), 3.18 and 3.20 (5-inch 12G)',
 what:'Six users say the monitor does not start on a battery, although it runs on the power adapter. One says that Blackmagic support knows the problem and that it affects a certain batch. Firmware 3.20 did not help one of them.',
 fix:'Start it from the power adapter with the battery in place, then unplug the adapter. Contact Blackmagic support: one user was told that a circuit board had to be replaced.',src:[['Blackmagic forum, March to June 2025',F+'1144640']]},
{id:'battery-drain',n:'Battery runs down fast and shows a different charge',m:['7-12g-hdr'],who:'several',now:'open',ver:'Firmware 3.4.2 and 3.4.3, 2021',
 what:'Users say the batteries empty quickly, even without recording, and that the charge shown does not match the charger. A charger maker answers that the monitor estimates the charge from the voltage, which differs per battery brand.',
 fix:'One user powers the monitor from a larger V-mount battery.',src:[['Blackmagic forum, July 2021 and later',F+'779610']]},
{id:'codec-317',n:'"Codec not supported" with a Panasonic EVA1',m:['5-12g-hdr'],who:'single',now:'open',ver:'Firmware 3.17, November 2024',
 what:'After the update to 3.17, one user could no longer record Blackmagic RAW from this camera.',fix:'Going back to 3.16 solved it for this user.',src:[['Blackmagic forum, November 2024',F+'1098698']]},
{id:'flicker',n:'Picture flickers to black',m:['7-12g-hdr'],who:'single',now:'fixed',ver:'February 2025, HDMI in from a MacBook Pro',
 what:'The screen and the SDI output went black at random moments.',fix:'An update to the newest firmware solved it for this user in March 2025.',src:[['Blackmagic forum, February 2025',F+'1126105']]},
{id:'swivel',n:'Turns on its mount',m:['5-12g-hdr'],who:'several',now:'design',ver:'2024',
 what:'Users say the monitor slowly turns on its mounting screw, because it has no holes for locating pins. Mounting parts can also block the USB-C port.',fix:'Users suggest a NATO rail on the monitor instead of a single screw.',src:[['Blackmagic forum, April 2024',F+'1041881']]}
]});
})();
