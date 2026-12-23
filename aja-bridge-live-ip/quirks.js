/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var C='https://d26ddnfpy9hzf8.cloudfront.net/aja-web/public/pdf/2026/',
R216=['AJA, release notes 1.21.6',C+'AJA_BRIDGE_LIVE_IP_v1.21.6_Release_Notes.pdf'],
R212=['AJA, release notes 1.21.2',C+'AJA_BRIDGE_LIVE_IP_v1.21.2_Release_Notes.pdf'],
R203=['AJA, release notes 1.20.3',C+'AJA_BRIDGE_LIVE_IP_v1.20.3_Release_Notes.pdf'],
R191=['AJA, release notes 1.19.1','https://www.aja.com/pdf/2026/AJA_BRIDGE_LIVE_IP_v1.19.1_Release_Notes.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'gpu-crash',n:'One restart could stop every pipeline',who:'maker',now:'fixed',ver:'Before 1.21.6',
 what:'A crash could take down all pipelines on a graphics processor. It could happen when an input that sets itself up again restarted.',fix:'Update to 1.21.6.',src:[R216]},
{id:'limit-zero',n:'"Limit reached" with no formats to choose',who:'maker',now:'fixed',ver:'Before 1.21.6',
 what:'The interface could start with every transcoder limit at zero, until it was restarted.',fix:'Update to 1.21.6.',src:[R216]},
{id:'udp-pause',n:'UDP or RTP input silent for minutes',who:'maker',now:'fixed',ver:'Before 1.21.6',
 what:'An MPEG-TS input over UDP or RTP could stop giving data for minutes after the source paused for more than 200 ms.',fix:'Update to 1.21.6.',src:[R216]},
{id:'rtmp-empty',n:'Crash with two empty RTMP outputs',who:'maker',now:'fixed',ver:'Before 1.21.2',
 what:'Making a pipeline with two RTMP outputs without a destination caused a crash.',fix:'Update to 1.21.2 or later.',src:[R212]},
{id:'audio-empty',n:'Audio output without any channels',who:'maker',now:'fixed',ver:'Before 1.20.3',
 what:'With auto-reconfiguration on, you could make an audio output that had no channels set.',fix:'Update to 1.20.3 or later.',src:[R203]},
{id:'srt-listen',n:'SRT listener ignored the chosen network port',who:'maker',now:'fixed',ver:'Before 1.20.3; AJA lists the fix in 1.19.1 and again in 1.20.3',
 what:'An SRT listener did not follow the interface you selected.',fix:'Update to 1.20.3 or later.',src:[R203,R191]},
{id:'settings-lost',n:'Settings file could get lost in an update',who:'maker',now:'fixed',ver:'Before 1.19.1',
 what:'The file with the live settings could be lost during an update.',fix:'Update to 1.19.1 or later.',src:[R191]},
{id:'clock-update',n:'Update got stuck when the time was not set',who:'maker',now:'fixed',ver:'Before 1.19.1',
 what:'An upgrade could get stuck when the clock of the unit was not set.',fix:'Update to 1.19.1 or later.',src:[R191]}
]});
})();
