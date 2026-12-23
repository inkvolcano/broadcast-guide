/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'ndi-hx2',n:'Long NDI HX2 streams stop or get unstable',who:'maker',now:'fixed',ver:'Before version 1.12',
 what:'It happened with streams over UDP or multicast that ran for a long time.',
 fix:'Update to 1.12 or later.',
 src:[['Panasonic release note, June 2025','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue150a/0112_ue150a.htm']]},
{id:'dhcp',n:'Shows 192.168.0.10 while it has another address',who:'maker',now:'fixed',ver:'Before version 1.12',
 what:'With automatic addressing the display could keep the factory address after the network had given a new one.',
 fix:'Update to 1.12 or later.',
 src:[['Panasonic release note, June 2025','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue150a/0112_ue150a.htm']]},
{id:'tsl',n:'Tally index 20 and 21 cannot be set',who:'maker',now:'fixed',ver:'Before version 1.22',
 what:'With the TSL 5.0 tally protocol, only these two numbers were refused.',
 fix:'Update to 1.22 or later.',
 src:[['Panasonic release note, November 2025','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue150a/0122_ue150a.htm']]}
]});
