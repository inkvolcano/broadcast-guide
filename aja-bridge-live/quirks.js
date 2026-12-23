/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var C='https://d26ddnfpy9hzf8.cloudfront.net/aja-web/public/pdf/2026/',
R216=['AJA, release notes 1.21.6',C+'AJA_BRIDGE_LIVE_SDI_v1.21.6_Release_Notes.pdf'],
R203=['AJA, release notes 1.20.3',C+'AJA_BRIDGE_LIVE_v1.20.3_ReleaseNotes.pdf'],
R182=['AJA, release notes 1.18.2','https://www.aja.com/pdf/2026/AJA_BRIDGE_LIVE_v1.18.2_ReleaseNotes.pdf'],
R1610=['AJA, release notes 1.16.10','https://www.aja.com/pdf/2025/AJA_BRIDGE-LIVE_v1.16.10_ReleaseNotes.pdf'],
R16=['AJA, release notes 1.16','https://www.aja.com/pdf/2024/AJA_BRIDGE-LIVE_ReleaseNotes_v1.16.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'gpu-crash',n:'One restart could stop every pipeline',who:'maker',now:'fixed',ver:'Before 1.21.6',
 what:'A crash could take down all pipelines on a graphics processor. It could happen when an input that sets itself up again restarted.',fix:'Update to 1.21.6.',src:[R216]},
{id:'limit-zero',n:'"Limit reached" with no formats to choose',who:'maker',now:'fixed',ver:'Before 1.21.6',
 what:'The interface could start with every transcoder limit at zero, until it was restarted.',fix:'Update to 1.21.6.',src:[R216]},
{id:'udp-pause',n:'UDP or RTP input silent for minutes',who:'maker',now:'fixed',ver:'Before 1.21.6',
 what:'An MPEG-TS input over UDP or RTP could stop giving data for minutes after the source paused for more than 200 ms.',fix:'Update to 1.21.6.',src:[R216]},
{id:'cpu-load',n:'High processor load with many SDI channels',who:'maker',now:'fixed',ver:'Before 1.21.2',
 what:'The SDI inputs and outputs started processes on every frame.',fix:'Update to 1.21.2 or later.',src:[R216]},
{id:'rtmp-empty',n:'Crash with two empty RTMP outputs',who:'maker',now:'fixed',ver:'Before 1.21.2',
 what:'Making a pipeline with two RTMP outputs without a destination caused a crash.',fix:'Update to 1.21.2 or later.',src:[R216]},
{id:'srt-listen',n:'SRT listener ignored the chosen network port',who:'maker',now:'fixed',ver:'Before 1.20.3',
 what:'An SRT listener did not follow the interface you selected.',fix:'Update to 1.20.3 or later.',src:[R203]},
{id:'ndi-lost',n:'NDI gone after an update',m:['live'],who:'maker',now:'fixed',ver:'1.18.1, on units sold before 1 December 2025',
 what:'These units lost NDI after the update to 1.18.1.',fix:'Update to 1.18.2 or later.',src:[R182]},
{id:'step-update',n:'Old versions cannot jump to 1.18.2',m:['live'],who:'maker',now:'design',ver:'Units below 1.16.10',
 what:'You must install 1.16.10 before 1.18.2. After that you cannot go back to a version below 1.16.10.',src:[R182]},
{id:'card-fw',n:'Interface goes away while the SDI card updates',m:['live'],who:'maker',now:'design',ver:'Update to 1.18.2',
 what:'When you are asked to update the firmware of the SDI card, the interface does not open for a while. A restart at that moment can make the firmware loading fail.',fix:'Wait, and do not restart or switch off the unit.',src:[R182]},
{id:'reset-downgrade',n:'Service unavailable after a factory reset',m:['live'],who:'maker',now:'fixed',ver:'Before 1.16.10, when going back to 1.14 or lower',
 what:'The service was not available after a factory reset followed by a return to 1.14 or lower.',fix:'Update to 1.16.10 or later.',src:[R1610]},
{id:'ndi-rate',n:'NDI stuck when the scan rate changed',m:['live'],who:'maker',now:'fixed',ver:'Before 1.16',
 what:'NDI got stuck when the scan rate changed.',fix:'Update to 1.16 or later.',src:[R16]}
]});
})();
