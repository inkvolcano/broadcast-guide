/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'play-click',n:'Black screen, glitch and a click when leaving playback',who:'maker',now:'design',
 what:'Going from playback back to the live picture shows a short black screen with a glitch, and you hear a click. Blackmagic staff explained that the camera restarts briefly between recording and playback and that the click is a normal audio relay.',
 src:[['Blackmagic Forum, October 2024','https://forum.blackmagicdesign.com/viewtopic.php?p=1089607']]},
{id:'hot-swap',n:'Restarts when you change the battery with a monitor connected',who:'single',now:'part',ver:'Firmware 9.2.1',
 what:'With the PYXIS Monitor or the URSA Cine EVF attached, the camera went off and on when the power changed between mains and battery. Blackmagic staff said that should not happen. Three other users did not see it.',
 fix:'Pulling the Lemo plug first and then changing the battery worked for the user who reported it.',
 src:[['Blackmagic Forum, 2025','https://forum.blackmagicdesign.com/viewtopic.php?p=1149265']]}
]});
