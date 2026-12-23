/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'constant-call',n:'Call light stays on without a TWC-701',m:['rs703'],who:'maker',now:'design',c:'in',
 what:'Clear-Com says that the RS-703 shows a constant call when you plug it straight into a single party-line channel. It is made to work through a TWC-701, which puts two channels on one microphone cable.',
 fix:'Feed the beltpack through a TWC-701 or TWC-704. Clear-Com also describes changing the call of channel B in its V-Pak software.',
 src:[['Clear-Com support, April 2019','https://clear-com.atlassian.net/wiki/spaces/SF/pages/158758038']]},
{id:'howling',n:'Howls when only one channel is connected',m:['rs702'],who:'maker',now:'design',c:'in',
 what:'Clear-Com says that a two-channel beltpack such as the RS-702 can howl when one channel is unused. The amplifiers of both channels are on as soon as the beltpack has power.',
 fix:'Terminate the unused channel. Clear-Com\'s easiest way is to connect pins 3 and 4 of the 6-pin XLR to each other.',
 src:[['Clear-Com support, howling two-channel beltpack','https://clear-com.atlassian.net/wiki/spaces/SF/pages/158756385/Partyline+My+Two+Channel+2-Channel+Belt+Pack+is+howling.']]}
]});
