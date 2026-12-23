/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'freeze-lines',n:'Freezes with lines on the screen in the first minutes',m:['lf'],who:'single',now:'part',ver:'Firmware 9.2.2 and 9.3.1',
 what:'A new camera froze several minutes after the start, mostly in 12K at 3:1 or 8:1, and had to be switched off. Another user could not repeat it, and a third said that a firmware update had helped others.',
 fix:'Letting the camera warm up avoided it. In the end the camera was exchanged, and the new one worked with 9.5.3.',
 src:[['Blackmagic Forum, 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1140107']]},
{id:'sky-lines',n:'Faint vertical line in even areas such as sky',m:['lf','17k'],who:'several',now:'open',
 what:'One user of the 12K and one of the 17K see a line with slightly different brightness on one side. Sensor calibration did not remove it.',
 src:[['Blackmagic Forum, April 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1142003']]}
]});
