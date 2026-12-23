/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'fr5-fans',n:'Fans of the FR5 stay at full speed',m:['fr5'],who:'maker',now:'soon',ver:'Versions 6.3.4 to 6.7.3',
 what:'On the ULTRIX-FR5 the fans can keep running at 100% when it is cool. Ross writes that a coming release will solve it. It is no longer in the list of known issues from version 6.7.4.',
 src:[['Ross Ultrix release notes 7.0.0 (stored copy read, file was offline on 23 Dec 2026)','https://documentation.rossvideo.com/files/software/ultricore/OE/260319%20Ultrix%20Release%20Notes%20Version%207_0_0%20Full.pdf']]},
{id:'unresponsive',n:'Router can stop responding',who:'maker',now:'fixed',ver:'Before version 7.0.0',
 what:'It happened with certain combinations of frame and cards. The same release also solves a loss of output status after changing the list of sources or destinations.',
 fix:'Update to 7.0.0 or later.',
 src:[['Ross Ultrix release notes 7.0.0 (stored copy read, file was offline on 23 Dec 2026)','https://documentation.rossvideo.com/files/software/ultricore/OE/260319%20Ultrix%20Release%20Notes%20Version%207_0_0%20Full.pdf']]},
{id:'ndi-stuck',n:'NDI stream hangs after a switch',who:'maker',now:'part',ver:'Version 7.0.0',
 what:'A stream from the NDI module may stop sending new frames after a switch.',
 fix:'Apply the sender stream again in DashBoard.',
 src:[['Ross Ultrix release notes 7.0.0 (stored copy read, file was offline on 23 Dec 2026)','https://documentation.rossvideo.com/files/software/ultricore/OE/260319%20Ultrix%20Release%20Notes%20Version%207_0_0%20Full.pdf']]}
]});
