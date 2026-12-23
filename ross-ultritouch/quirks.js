/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['Ross Ultrix release notes 7.0.0 (stored copy read, file was offline on 23 Dec 2026)','https://documentation.rossvideo.com/files/software/ultricore/OE/260319%20Ultrix%20Release%20Notes%20Version%207_0_0%20Full.pdf']];
const up=v=>'Update the Ultrix software to '+v+' or later.';
Quirks({checked:'23 Dec 2026',items:[
{id:'level-status',n:'Status window showed the wrong level route',who:'maker',now:'fixed',ver:'Before Ultrix version 6.7.3',what:'The status window of an Ultritouch PB panel showed an incorrect route status for a level.',fix:up('6.7.3'),src},
{id:'group-alias',n:'Groups window did not show alias names',who:'maker',now:'fixed',ver:'Before Ultrix version 6.7.1',what:'The Groups window of an Ultritouch PB panel did not reflect the alias names.',fix:up('6.7.1'),src},
{id:'default-alias',n:'Default alias set was not loaded',who:'maker',now:'fixed',ver:'Before Ultrix version 6.7.0',what:'The default set of alias names was not loaded automatically on the Ultritouch PB soft panel.',fix:up('6.7.0'),src},
{id:'pb-load',n:'PB soft panel had a loading problem',who:'maker',now:'fixed',ver:'Ultrix version 6.4.2',what:'Version 6.4.2 brought a problem with loading the Ultritouch PB soft panel.',fix:up('6.5.0'),src},
{id:'pip-route',n:'Picture-in-picture destinations could not be routed',who:'maker',now:'fixed',ver:'Before Ultrix version 6.5.0',what:'Routing to PiP destinations was blocked from the Ultritouch MV soft panel. Ross also lists this as solved in 6.4.0.',fix:up('6.5.0'),src},
{id:'cat-arrows',n:'Cat Index arrows did not respond',who:'maker',now:'fixed',ver:'Before Ultrix version 6.4.1',what:'The navigation arrows for Cat Index did not respond.',fix:up('6.4.1'),src},
{id:'mv-thumbs',n:'Layout pictures missing on the MV panel',who:'maker',now:'fixed',ver:'Before Ultrix version 6.4.0',what:'The small pictures of the layouts were not shown on the Ultritouch MV soft panels.',fix:up('6.4.0'),src}
]})})();
