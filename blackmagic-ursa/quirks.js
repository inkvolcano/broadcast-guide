/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'pink-clips',n:'Clips recorded as a pink picture',who:'maker',now:'part',ver:'Firmware 2.3 and earlier',c:'card',
 what:'Several owners found clips that were only pink or pink noise, although the file size looked right. One of them says it happened after switching the camera off and on. Blackmagic staff wrote in July 2015 that they knew about it and were testing a fix.',
 fix:'Owners made a one-second test recording after every start and played it back in the camera. One owner writes that firmware 2.7 solved it. That owner had used CFast cards only a few times since.',
 src:[['Blackmagic Forum, July to August 2015','https://forum.blackmagicdesign.com/viewtopic.php?p=220392'],['Blackmagic Forum, July to October 2015','https://forum.blackmagicdesign.com/viewtopic.php?p=236506']]},
{id:'vertical-noise',n:'Vertical lines of noise in dark scenes',who:'several',now:'part',ver:'February 2015, firmware not named',
 what:'Two owners saw a fixed pattern of lines in dark scenes. One of them says it is worst at 800 ISO and also saw horizontal bands. That owner says support called it normal in low light at 800 ISO.',
 fix:'A forum member advises 400 ISO and a brighter exposure, and correcting the brightness afterwards.',
 src:[['Blackmagic Forum, February 2015','https://forum.blackmagicdesign.com/viewtopic.php?p=195335']]},
{id:'battery-reading',n:'Battery indicator does not show how full the battery is',who:'single',now:'open',ver:'Firmware 2.3',c:'batt',
 what:'One owner reports that the indicator did not work with IDX and SWIT batteries. According to this owner, Blackmagic answered that it only shows that a battery is attached.',
 src:[['Blackmagic Forum, 2015','https://forum.blackmagicdesign.com/viewtopic.php?p=216587']]}
]});
