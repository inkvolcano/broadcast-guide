/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'hot',n:'Body and connectors get very hot',who:'several',now:'open',
 what:'About three users mention a hot body and hot HDMI and SDI connectors in use.',
 src:[['Blackmagic Forum, 2024 to 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1115503']]},
{id:'no-start',n:'Does not start after the battery ran empty',who:'single',now:'part',ver:'Version 8.4',
 what:'The battery died while a menu setting was being changed. After that only the fan ran.',
 fix:'Connecting the camera to a computer with Blackmagic Camera Setup and updating it brought it back.',
 src:[['Blackmagic Forum, June 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1053265']]},
{id:'hdmi-drops',n:'HDMI picture or menu disappears',who:'several',now:'open',
 what:'One user lost the HDMI signal and the on-screen menu at random. Another did not get the menu on a Portkeys monitor that worked with the first version of the camera.',
 src:[['Blackmagic Forum, 2024 to 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1115503']]},
{id:'update-96',n:'DC input stops powering the camera after an update',who:'single',now:'part',ver:'Camera update 9.6',
 what:'After the update the DC input no longer took power, and a PYXIS Monitor on the camera showed no picture.',
 fix:'The DC input worked again after going back to 9.1.',
 src:[['Blackmagic Forum, 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1156872']]},
{id:'usb-hub-touch',n:'Touchscreen of a PYXIS Monitor stops working on a USB hub',who:'single',now:'part',ver:'Camera update 9.6',
 what:'Through a StarTech USB-C hub the monitor showed the picture, but its touchscreen no longer worked.',
 fix:'Connecting the monitor straight to the USB-C port of the camera.',
 src:[['Blackmagic Forum, 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1156872']]}
]});
