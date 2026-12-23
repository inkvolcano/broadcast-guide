/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var A=['EVS, news for operators: servers, package 20.4 and 20.5 (2023)','https://evs.com/sites/default/files/2023-07/ProNews%20LiveCeption%2020.4%20%26%2020.5%20-%20Productions%20Servers%20.pdf'];
Quirks({checked:'23 Dec 2026',items:[
{id:'hub-via-only',n:'Only for VIA servers in an XNet-VIA network',who:'maker',now:'design',ver:'Multicam 20.4 and 20.5',
 what:'An XNet-VIA network can only have XT-VIA and XS-VIA servers, with Multicam 20.1 or higher.',src:[A]},
{id:'hub-ip',n:'Several IP addresses per QSFP port',who:'maker',now:'fixed',ver:'Before Multicam 20.4, as IP aggregator',
 what:'When the switch joined the video network ports of a server, each QSFP port needed several IP addresses. From 20.4 on, one is enough.',fix:'Update the server to 20.4 or later.',src:[A]}
]});
})();
