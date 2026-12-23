/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['Ross Ultrix release notes 7.0.0 (stored copy read, file was offline on 23 Dec 2026)','https://documentation.rossvideo.com/files/software/ultricore/OE/260319%20Ultrix%20Release%20Notes%20Version%207_0_0%20Full.pdf']];
const up=v=>'Update to '+v+' or later.';
Quirks({checked:'23 Dec 2026',items:[
{id:'slot16',n:'Route from slot 16 AUX B may fail',who:'maker',now:'fixed',ver:'Before version 6.7.4',what:'A route from the AUX B output of slot 16 might not be completed.',fix:up('6.7.4'),src},
{id:'network-loss',n:'Frame could lose its network connection',who:'maker',now:'fixed',ver:'Improved in versions 6.6.0, 6.7.1 and 6.7.4',what:'On rare occasions the frame could lose its network connection. Ross improved this in several releases.',fix:up('6.7.4'),src},
{id:'message-queue',n:'Message queue filled up and timed out',who:'maker',now:'fixed',ver:'Before version 6.7.1',what:'Ross fixed a problem where the timeout messaging queue was full and timing out.',fix:up('6.7.1'),src},
{id:'front-lights',n:'Wave light and ENET lights could stay off',who:'maker',now:'fixed',ver:'Before version 6.7.0',what:'Ross fixed a problem where the wave light and the ENET lights stayed off.',fix:up('6.7.0'),src},
{id:'false-temp',n:'False temperature alarms',who:'maker',now:'fixed',ver:'Before version 6.6.1',what:'The frame sometimes reported temperature alarms that were not real.',fix:up('6.6.1'),src},
{id:'dashboard-reboot',n:'DashBoard connection lost after a restart',who:'maker',now:'fixed',ver:'Before version 6.5.0',what:'After a restart of the frame, the connection with DashBoard could be lost.',fix:up('6.5.0'),src},
{id:'slot-status',n:'Wrong status for the PWR and CTRL slots',who:'maker',now:'fixed',ver:'Before version 6.5.0',what:'The user interface might not show the proper status of these slots.',fix:up('6.5.0'),src},
{id:'unresponsive',n:'Frame could stop responding',who:'maker',now:'fixed',ver:'Before version 6.4.2',what:'On rare occasions the frame stopped responding. Ross names the FR5 and the FR12.',fix:up('6.4.2'),src},
{id:'audio-route',n:'Audio routing could fail',who:'maker',now:'fixed',ver:'Before version 6.4.0',what:'On rare occasions audio routing failed.',fix:up('6.4.0'),src}
]})})();
