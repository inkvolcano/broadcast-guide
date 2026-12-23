/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const src=[['Panasonic, AW-UE50, UE40 and UE30 version 2.35','https://eww.pass.panasonic.co.jp/pro-av/support/content/download/EN/ep2main/soft/ue40/0235_ue40.htm']];
Quirks({checked:'23 Dec 2026',items:[
{id:'srt-stable',n:'SRT stream could be interrupted',who:'maker',now:'fixed',ver:'Before version 2.35',
 what:'Panasonic made SRT streaming in H.264 and H.265 more stable, in particular to avoid interruptions.',fix:'Update to version 2.35 or later.',src},
{id:'auth-wait',n:'Wait before a new login was not shortened',who:'maker',now:'fixed',ver:'Before version 2.35',
 what:'With "Wait time mode" set to "Mode 2", the waiting time before you could enter the user authentication again might not be shortened.',fix:'Update to version 2.35 or later.',src}
]})})();
