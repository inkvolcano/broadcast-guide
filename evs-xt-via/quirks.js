/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var A=['EVS, news for operators: servers, package 20.4 and 20.5 (2023)','https://evs.com/sites/default/files/2023-07/ProNews%20LiveCeption%2020.4%20%26%2020.5%20-%20Productions%20Servers%20.pdf'],
B=['EVS, news for operators: servers, package 20.2 (2022)','https://evs.com/sites/default/files/2022-03/ProNews%20Package%2020.2%20Production%20Servers_2.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'xnet-delay',n:'Live playback from another server was 5 seconds late',who:'maker',now:'part',ver:'Before Multicam 20.4',
 what:'Playing a live recording from another server over XNet-VIA had a delay of 5 seconds. From 20.4 on it is half a second. Playback on the server that gets the signal has 200 ms.',fix:'Update to 20.4 or later.',src:[A]},
{id:'fk-three',n:'Only 3 fill and key channels',who:'maker',now:'fixed',ver:'Before Multicam 20.4',
 what:'Each fill and key channel took two output channels, so three was the most. From 20.4 on you can have up to 6.',fix:'Update to 20.4 or later.',src:[A]},
{id:'audio-24',n:'24 or 32 audio channels do not go with LSM-VIA',who:'maker',now:'design',ver:'Multicam 20.4 and 20.5, SDI',
 what:'You can record 24 or 32 audio channels per video channel, but EVS does not support this together with LSM-VIA. The number of video channels is then limited to 8 or 6.',src:[A]},
{id:'mv-failover',n:'Backup link of the multiviewer is not seamless',who:'maker',now:'design',ver:'Multicam 20.2, IP inputs of the multiviewer',
 what:'When a link fails, the multiviewer inputs switch to the backup, but not seamlessly as with ST 2022-7. Only one stream is present at a time.',src:[B]},
{id:'net-mix',n:'XNet-VIA only takes VIA servers',who:'maker',now:'design',ver:'Multicam 20.4 and 20.5',
 what:'An XNet-VIA network can only have XT-VIA and XS-VIA servers, with Multicam 20.1 or higher. Older servers can share clips over the SDTI version of XNet, with Multicam 16.6.17 or a higher 16.6 version.',fix:'Check the software version of every server before you connect them.',src:[A]}
]});
})();
