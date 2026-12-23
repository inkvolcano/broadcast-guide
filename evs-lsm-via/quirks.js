/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var A=['EVS, news for operators: servers, package 20.4 and 20.5 (2023)','https://evs.com/sites/default/files/2023-07/ProNews%20LiveCeption%2020.4%20%26%2020.5%20-%20Productions%20Servers%20.pdf'],
C=['EVS, news for operators: replay, package 20.4 and 20.5 (2023)','https://evs.com/sites/default/files/2023-07/ProNews%20LiveCeption%2020.4%20%26%2020.5%20-%20Replay%20and%20Highlights.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'fast-clip',n:'Clip saved without its OUT point',who:'maker',now:'fixed',ver:'Before the 20.4 and 20.5 package (2023), with network delay',
 what:'If the operator worked too fast over a slow link, the server did not get the OUT point in time. The clip was saved with only an IN point and the default length.',fix:'Update LSM-VIA to the 2023 package or later.',src:[C]},
{id:'remote-place',n:'Rules for working at a distance',who:'maker',now:'design',ver:'20.4 and 20.5 package',
 what:'The LSM-VIA remote and the XClient-VIA must be in the same place. EVS supports a round trip delay of up to 100 ms between the XClient-VIA and the XT-VIA. The multiviewer picture needs its own way to the operator.',src:[C]},
{id:'pgm-rules',n:'Limits on operators and players',who:'maker',now:'design',ver:'20.4 and 20.5 package',
 what:'One XT-VIA takes at most 4 LSM-VIA remotes, and each remote at most 3 program channels. The channels of one operator must follow each other, and a channel can be used only once.',src:[C]},
{id:'restripe',n:'Timecode of network clips cannot be changed',who:'maker',now:'design',ver:'20.4 and 20.5 package',
 what:'Restripe TC does not work on clips from another server. It is only in the LSM-VIA Viewer application.',src:[C]},
{id:'lsm-audio',n:'No 24 or 32 audio channels',who:'maker',now:'design',ver:'Multicam 20.4 and 20.5',
 what:'The server can record 24 or 32 audio channels per video channel, but EVS does not support this with LSM-VIA.',src:[A]}
]});
})();
