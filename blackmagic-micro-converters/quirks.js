/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'no-hdmi',n:'No picture on some monitors',m:['sdi-hdmi-3G','bidirectional-12G'],who:'several',now:'part',ver:'One user names 7.5.3',
 what:'The USB-C versions gave no picture on several monitors where older converters did.',
 fix:'Three things helped: setting the HDMI to SDI converter that feeds it from Level B to Level A, sending 720p, or an EDID manager between converter and monitor.',
 src:[['Blackmagic Forum, 2023 to 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1003198']]},
{id:'after-901',n:'No HDMI output after an update',m:['sdi-hdmi-3G'],who:'single',now:'part',ver:'Firmware 9.0.1',
 what:'Three converters gave no picture after the update, while their lights showed power and signal.',
 fix:'Another user got the picture back by changing the SDI level from A to B.',
 src:[['Blackmagic Forum, April 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1040096']]},
{id:'bidi-drops',n:'Output stops until you unplug the power',m:['bidirectional-3G'],who:'several',now:'part',
 what:'Four users describe an output that stops after an unpredictable time.',
 fix:'One of them solved a similar case by powering the converter from a separate powered hub instead of a computer.',
 src:[['Blackmagic Forum, 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1070899']]},
{id:'overheat',n:'Flickers or stops when it gets hot',m:['sdi-hdmi-12G'],who:'single',now:'open',
 what:'One technician had it at three events with three converters. Afterwards the converters tested fine.',
 src:[['SoundForums','https://soundforums.net/community/threads/randomly-overheating-blackmagic-design-converters.213404']]}
]});
