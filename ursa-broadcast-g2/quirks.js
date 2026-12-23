/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'fiber-link',n:'Fiber link does not come back after a restart',who:'several',now:'part',ver:'Camera 7.5.1 to 7.9, converters 1.3 to 2.0',
 what:'More than ten users of the camera and studio fiber converters describe trouble: red fiber lights, cameras that stay off and links that drop, for some after switching the power off and on. At least one of them has the first URSA Broadcast.',
 fix:'Two users solved it with other brands of SFP module, one of them together with new firmware. Others switch the parts on in a fixed order or plug the fiber in again.',
 src:[['Blackmagic Forum, 2021 to 2023','https://forum.blackmagicdesign.com/viewtopic.php?p=861496']]},
{id:'converter-db25',n:'Tally and intercom through the fiber converter with other brands',m:['studio'],who:'several',now:'part',ver:'At launch in 2018, improved from 5.0.2',
 what:'The 25-pin connector did nothing with third-party equipment at first. Updates in 2018 switched on tally and part of the intercom. Blackmagic said it was still looking into intercoms of other brands.',
 fix:'Users report that tally needs a DC voltage on the right pins and that Return 1 must have a valid picture.',
 src:[['Blackmagic Forum, 2018 to 2021','https://forum.blackmagicdesign.com/viewtopic.php?p=416307']]},
{id:'canon-iris',n:'Iris of a Canon HJ11 lens does not work',m:['g2'],who:'single',now:'open',ver:'Firmware 8.5.1',
 what:'One user says the iris of the Canon HJ11ex4.7B IRSE stops working on this camera. The same lens works on the first URSA Broadcast.',
 src:[['Blackmagic Forum, June 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1152742']]},
{id:'canon-focus',n:'Focus of Canon B4 lenses stutters',m:['g2'],who:'single',now:'open',
 what:'After an update the focus of digital Canon B4 lenses moved in small jerks, also with no focus control connected.',
 src:[['Blackmagic Forum, May 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1050753']]},
{id:'fujinon-focus',n:'Focus control of Fujinon lenses drops out',m:['g2'],who:'single',now:'part',ver:'After an update in 2024',
 what:'On two cameras the focus control stopped now and then. Switching the camera off and on brought it back.',
 fix:'Going back to the previous camera firmware solved it.',
 src:[['Blackmagic Forum, October 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1089438']]}
]});
