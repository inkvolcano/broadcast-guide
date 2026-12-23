/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var B='https://documentation.rossvideo.com/files/Manuals/Production%20Switchers/Carbonite%20Ultra%20Solo/Upgrade%20Notes/',
R=['Ross Video, Ultra Solo release notes 12.20.20',B+'Ultra%20Solo%20v12.20.20%20Release%20Notes.pdf'],
U=['Ross Video, Ultra Solo upgrade notes 12.20.20',B+'Carbonite-Ultra-Solo-12.20.20-Upgrade-Notes%284844DR-500-12%29.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'calibrate',n:'Positioner and fader do not work after an upgrade',m:['solo'],who:'maker',now:'open',ver:'Listed by Ross in the 12.20.20 notes',
 what:'After an upgrade, the positioner and the fader only work properly again when you recalibrate them.',fix:'Recalibrate both after every upgrade.',src:[U]},
{id:'reentry',n:'Picture errors when an output goes back in',who:'maker',now:'open',ver:'Listed by Ross in the 12.20.20 notes',
 what:'A video timing error can occur when you connect an output of the switcher to one of its own inputs.',fix:'Assign a frame synchronizer to that input.',src:[U]},
{id:'show-alpha',n:'Only cuts with Show Alpha on',who:'maker',now:'open',ver:'Listed by Ross in the 12.20.20 notes',
 what:'With Show Alpha on, the ME cannot do a mix or another transition. It cuts at the end of the transition time.',fix:'Turn Show Alpha off before you use other transitions.',src:[U]},
{id:'thumbnail',n:'Do not capture a thumbnail during a clip',who:'maker',now:'open',ver:'Listed by Ross in the 12.20.20 notes',
 what:'The progress bar freezes, and the clip player may show an error on the MultiViewer.',fix:'Pause the clip first.',src:[U]},
{id:'same-name',n:'Stills cannot share a name',who:'maker',now:'design',ver:'Listed by Ross in the 12.20.20 notes',
 what:'Two Media-Store files in one folder cannot have the same name, even with another file extension. Capital and small letters count as the same.',src:[U]},
{id:'old-set',n:'New sets may not load in older software',who:'maker',now:'design',ver:'Listed by Ross in the 12.20.20 notes',
 what:'A set that you save in one version may not load in an older version.',fix:'Keep a copy of the old set before you upgrade.',src:[U]},
{id:'usb-pull',n:'USB drive can get corrupted',who:'maker',now:'design',ver:'Listed by Ross in the 12.20.20 notes',
 what:'This can happen when you take the drive out while the switcher writes to it. You then have to format it again.',src:[U]},
{id:'button-labels',n:'Button labels may not match after an update',who:'maker',now:'design',ver:'From 12.20.10 (October 2026), TouchDrive panels',
 what:'The default User Select buttons on the bus rows have changed, so they may not match the printed labels on the panel. Buttons stored in a set stay as they were.',src:[U,R]},
{id:'route-loop',n:'Crash when sources made a loop',who:'maker',now:'fixed',ver:'Before 12.20.20 (November 2026)',
 what:'The switcher could crash when an ME or MiniME source assignment made a routing loop.',fix:'Update to 12.20.20.',src:[R]},
{id:'audio-sdhd',n:'Audio dropout when an input changed between SD and HD',who:'maker',now:'fixed',ver:'Before 12.20.10 (October 2026)',
 what:'Switching an input quickly between SD and HD could cause an audio dropout, a reference hit and green video.',fix:'Update to 12.20.10 or later.',src:[R]},
{id:'clip-stop',n:'Clip stopped in the middle',who:'maker',now:'fixed',ver:'Before 12.20.10 (October 2026)',
 what:'The clip player could stop during a clip.',fix:'Update to 12.20.10 or later.',src:[R]},
{id:'load-disturb',n:'On-air picture disturbed while loading an installation',who:'maker',now:'fixed',ver:'Before 12.20.10 (October 2026)',
 what:'Loading an installation could disturb the video on air.',fix:'Update to 12.20.10 or later.',src:[R]},
{id:'black-ref',n:'Black screen now and then with internal reference',who:'maker',now:'fixed',ver:'Before 10.0.2',
 what:'In Internal Reference mode a timing error could make the screen go black from time to time.',fix:'Update to 10.0.2 or later.',src:[R]},
{id:'false-heat',n:'False "Unit Overheating" message',who:'maker',now:'fixed',ver:'Before 10.0.2',
 what:'The panel display showed this message after you chose Prepare to Shutdown in DashBoard.',fix:'Update to 10.0.2 or later.',src:[R]}
]});
})();
