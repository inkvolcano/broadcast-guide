/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'iris-slow',n:'Iris control is slow and not smooth',who:'maker',now:'fixed',ver:'LDX 100 before version 14, LDX 135 before version 21',c:'iris',
 what:'Grass Valley lists this for control panels (OCP) in the release notes of the LDX 100 and LDX 135 cameras. The fix is in the camera software.',
 fix:'Update the software of the camera.',
 src:[['Grass Valley, LDX 100 release notes, version 14, May 2023','https://community.grassvalley.com/support/sfc/servlet.shepherd/document/download/069Ht00000Sme7FIAR'],['Grass Valley, LDX 135 release notes, version 26, May 2024','https://community.grassvalley.com/support/sfc/servlet.shepherd/document/download/069Po00000BA59lIAD']]},
{id:'serial-full',n:'No serial connection to an LDX 135 in the Serial_Basic mode',who:'maker',now:'design',c:'c-ser',
 what:'The OCP 400 can connect directly to the RS232 connector on the back of the LDX 135, but not in every connection mode.',
 fix:'Set the connection mode on the OCP 400 to Serial_Full.',
 src:[['Grass Valley, LDX 135 release notes, version 26, May 2024','https://community.grassvalley.com/support/sfc/servlet.shepherd/document/download/069Po00000BA59lIAD']]},
{id:'no-sd-detail',n:'No SD-detail control in 4K',who:'maker',now:'fixed',ver:'XCU UXF before version 22',
 what:'With an LDX 100 or LDX 150 on an XCU UXF base station set to a 4K video mode, control panels did not offer the SD-detail control. In 2K modes it was there.',
 fix:'Update the software of the base station.',
 src:[['Grass Valley, XCU UXF release notes, version 32.01, February 2025','https://community.grassvalley.com/support/sfc/servlet.shepherd/document/download/069Po00000ZJu8nIAD']]}
]});
