/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'short-light',n:'Short light flashes red',who:'maker',now:'design',c:'shortA',
 what:'Clear-Com says that a line has a short circuit or is overloaded, usually by a wrongly wired or damaged cable, or by too many beltpacks and stations. The station then switches off the power of that channel only. The other channel keeps working.',
 fix:'Unplug all XLR cables at the back. If the flashing stops, connect the lines again one by one to find the bad one. If it goes on, turn the station off and on. If that does not help, it needs service.',
 src:[['Clear-Com support, flashing Short light','https://clear-com.atlassian.net/wiki/spaces/SF/pages/2598797317'],['Clear-Com support, one shorted channel, April 2019','https://clear-com.atlassian.net/wiki/spaces/SF/pages/158841113']]},
{id:'false-call',n:'False call from an Eclipse CCI-22 card',who:'maker',now:'open',c:'callA',
 what:'Clear-Com describes a station that showed a call that nobody made, while it was connected to a CCI-22 card of an Eclipse matrix. The cable between them had been wired wrongly. After the cable was corrected, the matrix port could still be stuck.',
 fix:'Check the wiring of the cable. Then do a black reset of the Eclipse frame. A red reset did not clear it.',
 src:[['Clear-Com support, false call with CCI-22','https://clear-com.atlassian.net/wiki/spaces/SF/pages/158782664/Partyline+MS-702+main+station+displays+false+call+signal+indication+when+connected+to+CCI-22+interface+card']]}
]});
