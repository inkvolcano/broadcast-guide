/* User reports, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'files-missing',n:'Clips made on a computer do not show up',m:['shd'],who:'several',now:'part',
 what:'MP4 files exported from an editor or received from someone else may be missing from the clip list, while clips recorded on the unit do appear.',
 fix:'One user traced it to the H.264 profile: exporting as Main, level 4, instead of High made the clips play. Put the card in again after copying.',
 src:[['Blackmagic Forum, 2022','https://forum.blackmagicdesign.com/viewtopic.php?p=854825'],['Blackmagic Forum, 2023','https://forum.blackmagicdesign.com/viewtopic.php?p=1091047']]},
{id:'one-drive',n:'Only one storage device is read at a time',m:['shd'],who:'single',now:'part',
 what:'With an SD card and a USB drive both connected, the unit showed only the USB drive.',
 fix:'Unplug the USB drive, or switch the unit off and on, to get the card back.',
 src:[['Blackmagic Forum, 2022','https://forum.blackmagicdesign.com/viewtopic.php?p=854825']]},
{id:'ftp-refresh',n:'Files sent over the network stay hidden',m:['shd'],who:'single',now:'part',
 what:'Clips copied to the card by FTP did not appear in the clip list.',
 fix:'Take the card out and put it back in.',
 src:[['Blackmagic Forum, 2022','https://forum.blackmagicdesign.com/viewtopic.php?p=854825']]},
{id:'network-lost',n:'Drops off the network',m:['shd'],who:'several',now:'part',
 what:'The switcher and the setup software could no longer find the unit. One user had to reconnect it about twice a week.',
 fix:'Switch the unit off and on, then enter its address again.',
 src:[['Blackmagic Forum, 2022','https://forum.blackmagicdesign.com/viewtopic.php?p=854825']]}
]});
