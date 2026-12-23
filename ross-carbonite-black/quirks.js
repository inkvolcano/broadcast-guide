/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['Ross, Carbonite Black release history, version 15.7.0','https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite%20Black%20v15.7.0%20Release%20History.pdf']];
const f=(id,n,v,what,m)=>({id,n,who:'maker',now:'fixed',ver:'Before version '+v,what,fix:'Update to '+v+' or later.',src,...(m?{m}:{})});
Quirks({checked:'23 Dec 2026',items:[
f('black-key','Program output goes black when cutting to a key','15.7.0','This could happen with certain media in the key.'),
f('video-breaks','Video breaks up now and then','15.7.0','Ross says an internal maintenance process ran too often and disturbed the video on sources.'),
f('softpanel-me','SoftPanel controls the wrong ME','15.7.0','In the SoftPanel, choosing ME 1 could control ME 2, for example.'),
f('usb-delete','Slows down or crashes after many files are deleted from the USB drive','15.6.0','This happened after removing files in bulk, over FTP or on a computer, before the drive went back into the switcher.'),
f('cb2-memory','Memory Store and Recall buttons in the wrong place','15.6.0','The two buttons on the CB2 panel were not positioned correctly.',['cb2']),
f('big-cc','Large custom controls crash the switcher','15.5.2','Ross lists a crash that some large custom controls caused.'),
f('stuck-shift','Sources stay shifted','15.5.2','Sources could stay on their shifted choice when Shift was switched on and off from the panel.'),
f('cb3x-memory','Memories include the wrong parts on the CB3X','15.0.3','The CB3X panel did not map memory inclusions correctly.',['cb3x']),
f('sd-set','Loading an SD set crashes the switcher','13.0.4','This could happen when the set was loaded in SD mode.'),
{id:'port-2',n:'Ethernet port 2 on the control panel does nothing',who:'maker',now:'open',ver:'Listed in the version 15.7.0 upgrade notes',what:'Ross says that the second Ethernet port on the back of the Carbonite Black control panels does not work at this time.',m:['cb9','cb1','cb1s','cb2','cb2s','cb3s','cb3x'],src:[['Ross, Carbonite upgrade notes, version 15.7.0','https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite/Upgrade%20Notes/Carbonite-Upgrade-Notes(4802DR-500-15.7.0).pdf']]},
{id:'touchdrive',n:'Larger TouchDrive panels are not supported',who:'maker',now:'open',ver:'Version 15.7.0',what:'TD1, TD1C, TD2, TD2S and TD3S panels work. TD3, TDx3, TD4 and TDx4 are not supported at this time.',src}
]})})();
