/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(()=>{const s=(v,u)=>[['AJA, KUMO '+v+' release notes','https://www.aja.com/pdf/'+u]];
const v491=s('v4.9.1','2025/AJA_KUMO_v4.9.1_ReleaseNotes.pdf'),v48=s('v4.8','2024/AJA_KUMO_Release_Notes_v4.8.pdf'),v471=s('v4.7.1','2024/AJA_KUMO_Release_Notes_v4.7.1.pdf'),v47=s('v4.7','2022/AJA_KUMO_Release_Notes_v4.7.pdf'),v462=s('v4.6.2','2021/AJA_KUMO_Release_Notes_v4.6.2.pdf');
Quirks({checked:'23 Dec 2026',items:[
{id:'two-weeks',n:'Unreachable after about two weeks',who:'maker',now:'fixed',ver:'Before firmware 4.9.1',
 what:'Routers and control panels could no longer be reached through the web page after about two weeks of operation. A power cycle was needed to get them back.',fix:'Update to 4.9.1 or later.',src:v491},
{id:'discovery',n:'Device invisible on some networks',who:'maker',now:'fixed',ver:'Before firmware 4.9.1',
 what:'KUMO devices became invisible to other devices on networks with certain service types.',fix:'Update to 4.9.1 or later.',src:v491},
{id:'salvo-popup',n:'Repeated error message on the Buttons page',m:['cp2','cp'],who:'maker',now:'fixed',ver:'Before firmware 4.9.1',
 what:'The web page of a control panel kept showing the message "updateSalvoBtnState Failed" when you opened the Buttons page.',fix:'Update to 4.9.1 or later.',src:v491},
{id:'win11',n:'Missing from the Windows 11 network list',who:'maker',now:'fixed',ver:'Firmware 4.7.1.1',
 what:'After you switched a unit from a static IP address to DHCP, it disappeared from the network neighborhood window on Windows 11 computers.',fix:'Update to 4.8 or later.',src:v48},
{id:'hidden-dest',n:'Web page locks up with 25 hidden destinations',who:'maker',now:'fixed',ver:'Before firmware 4.7.1',
 what:'The web page of the unit locked up when 25 destinations were hidden.',fix:'Update to 4.7.1 or later.',src:v471},
{id:'name-8',n:'Native Protocol reads only 8 characters of a name',who:'maker',now:'design',ver:'Described with firmware 4.7.1',
 what:'For control systems that use the GVG Native Protocol, the router cuts source and destination names after 8 characters. If two names start with the same 8 characters, it recognizes only the first and gives no error message. It ignores the second line of a name.',fix:'Give each source and destination a different name of 8 characters or fewer.',src:v471},
{id:'no-boot',n:'May not start after a power cycle',who:'maker',now:'fixed',ver:'Before firmware 4.7',
 what:'AJA describes a potential start-up problem that may keep a router or control panel from booting after a power cycle.',fix:'Update to 4.7 or later.',src:v47},
{id:'dest-button',n:'Disabled destination button could not be enabled again',m:['cp2','cp'],who:'maker',now:'fixed',ver:'Before firmware 4.6.2',
 what:'After you disabled a destination button on a control panel, you could not enable it again.',fix:'Update to 4.6.2 or later.',src:v462},
{id:'other-bank',n:'Wrong button shown as disabled',m:['cp2'],who:'maker',now:'fixed',ver:'Before firmware 4.6.2',
 what:'After you disabled a source or destination in the lower or upper button bank, the panel also showed the button in the same position of the other bank as disabled.',fix:'Update to 4.6.2 or later.',src:v462}
]})})();
