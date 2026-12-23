/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var B='https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite%20Ultra/Upgrade%20Notes/',
R=['Ross Video, Ultra release notes 9.2.2',B+'Ultra%20v9.2.2%20Release%20Notes.pdf'],
U=['Ross Video, Carbonite Ultra upgrade notes 9.2.2',B+'Carbonite-Ultra-9.2.2-Upgade-Notes%284841DR-500-09.2.2%29.pdf'];
var L='Listed by Ross in the 9.2.2 notes';
Quirks({checked:'23 Dec 2026',items:[
{id:'serial-boot',n:'May not start with a loose serial cable',m:['cuf'],who:'maker',now:'open',ver:L,
 what:'The switcher may not start properly when the cable on its serial port has only an RS-422/232 converter on the other end.',fix:'Unplug that cable and turn the switcher off and on. Connect the cable again after it has started.',src:[U]},
{id:'reentry',n:'Picture errors when an output goes back in',m:['cuf'],who:'maker',now:'open',ver:L,
 what:'A video timing error can occur when you connect an output of the switcher to one of its own inputs.',fix:'Assign a frame synchronizer to that input.',src:[U]},
{id:'show-alpha',n:'Only cuts with Show Alpha on',m:['cuf'],who:'maker',now:'open',ver:L,
 what:'With Show Alpha on, the ME cannot do a mix or another transition. It cuts at the end of the transition time.',fix:'Turn Show Alpha off before you use other transitions.',src:[U]},
{id:'uhd-pid',n:'Wrong HDR label on three of the four UHD links',m:['cuf'],who:'maker',now:'open',ver:L,
 what:'In UHDTV1 only the first link of the output carries the right dynamic range and colour gamut information. The other three keep saying SDR BT.709.',src:[U]},
{id:'power-cycle',n:'Turn it off and on after an upgrade or mode change',m:['cuf'],who:'maker',now:'design',ver:L,
 what:'This is needed after an upgrade, after a change between SD, HD and UHDTV1, and after you install a software option.',src:[U]},
{id:'same-name',n:'Stills cannot share a name',m:['cuf'],who:'maker',now:'design',ver:L,
 what:'Two Media-Store files in one folder cannot have the same name, even with another file extension. Capital and small letters count as the same.',src:[U]},
{id:'old-set',n:'New sets may not load in older software',m:['cuf'],who:'maker',now:'design',ver:L,
 what:'A set that you save in one version may not load in an older version.',fix:'Keep a copy of the old set before you upgrade.',src:[U]},
{id:'usb-pull',n:'USB drive can get corrupted',m:['cuf'],who:'maker',now:'design',ver:L,
 what:'This can happen when you take the drive out while the switcher writes to it. You then have to format it again.',src:[U]},
{id:'mv-audio',n:'Distorted audio from the MultiViewer',m:['cuf'],who:'maker',now:'fixed',ver:'Before 9.2.2 (April 2026)',
 what:'The audio output of the MultiViewer was distorted.',fix:'Update to 9.2.2.',src:[R]},
{id:'pink',n:'Clip Player gave pink video',m:['cuf'],who:'maker',now:'fixed',ver:'Before 9.2.2 (April 2026)',
 what:'Ross lists a fault where the Clip Player put out pink video.',fix:'Update to 9.2.2.',src:[R]},
{id:'td-press',n:'Key bus changed when two buttons were pressed',m:['cuf'],who:'maker',now:'fixed',ver:'Before 9.2.2 (April 2026), TouchDrive panels',
 what:'Pressing two mnemonic displays on the same module at once changed the key bus selection unexpectedly.',fix:'Update to 9.2.2.',src:[R]},
{id:'usb-crash',n:'Panel crash when the USB drive was removed',m:['cuf'],who:'maker',now:'fixed',ver:'Before 9.2.1 (December 2025)',
 what:'The panel crashed when you took out the USB drive while the Clip Player menu was open.',fix:'Update to 9.2.1 or later.',src:[R]},
{id:'media-crash',n:'Crash with large media files',m:['cuf'],who:'maker',now:'fixed',ver:'Before 9.1.10 (May 2025)',
 what:'Loading large media files into a Media-Store could cause a crash.',fix:'Update to 9.1.10 or later.',src:[R]},
{id:'clip-freeze',n:'Clip Player froze',m:['cuf'],who:'maker',now:'fixed',ver:'Before 9.1.4 (November 2024)',
 what:'The Clip Player could freeze during use. In rare cases a looping clip froze now and then.',fix:'Update to 9.1.4 or later.',src:[R]},
{id:'abu-stable',n:'Stability faults with the breakout unit',m:['abu'],who:'maker',now:'fixed',ver:'Before 9.1.4 (November 2024)',
 what:'Ross worked on several stability and function faults when the switcher was used with Audio Breakout Units. The notes do not say which.',fix:'Update the switcher to 9.1.4 or later.',src:[R]}
]});
})();
