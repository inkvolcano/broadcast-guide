/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "choppy",
  "n": "Very choppy sound after an update",
  "who": "maker",
  "now": "fixed",
  "ver": "Seen with 4.5.46; page updated June 2025",
  "what": "A system with one base and twenty HBP-2X beltpacks got choppy sound on all beltpacks. Going back to 4.4.22.0 solved it.",
  "fix": "Clear-Com says that later versions fix it, but does not name the version.",
  "src": [
   [
    "Clear-Com support, choppy audio after upgrade",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/3631349761/Helixnet+Choppy+audio+after+upgrade+on+HMS-4x+with+HBP-2X"
   ]
  ]
 },
 {
  "id": "burst",
  "n": "\"Power burst\" or \"Network burst\" message",
  "who": "maker",
  "now": "design",
  "ver": "HelixNet 3.0 system",
  "what": "The base asks for a reboot. In this case the powerline (DPL) cables made a loop between base stations.",
  "fix": "Do not link DPL connectors of different bases. For a backup loop, go back to the same DPL connector on the same base.",
  "src": [
   [
    "Clear-Com support, power burst and network burst message",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158688673/Helixnet+HMS-4X+Main+station+displaying+power+burst+Network+burst+message"
   ]
  ]
 },
 {
  "id": "lan",
  "n": "Base stations do not see each other on the network",
  "who": "maker",
  "now": "open",
  "ver": "Firmware not given; three bases with HLI-ET2 modules",
  "what": "Station names disappeared from the menus. Clear-Com found the cause in IGMP snooping on Netgear switches.",
  "fix": "Turn IGMP snooping off and do not block unregistered multicast. Clear-Com also suggests another slot for the HLI-ET2 module.",
  "src": [
   [
    "Clear-Com support, base stations on a LAN",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158851495/Digital+Partyline+Helixnet+basestation+not+able+to+recognize+each+other+on+LAN"
   ]
  ]
 },
 {
  "id": "ip10",
  "n": "Sound in one direction only with some addresses",
  "who": "maker",
  "now": "design",
  "ver": "Page of April 2019",
  "what": "A user lost audio one way on some units in DHCP mode.",
  "fix": "Do not give HelixNet devices an address that starts with 10.0, by hand or through DHCP.",
  "src": [
   [
    "Clear-Com support, audio problems in DHCP mode",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158846956/Helixnet+Having+Helixnet+transmit+and+receive+audio+problems+when+used+on+DHCP+mode"
   ]
  ]
 },
 {
  "id": "program",
  "n": "Program sound leaks into the 4-wire output",
  "who": "maker",
  "now": "design",
  "ver": "Page of April 2019",
  "what": "Clear-Com says that the program output of the 4-wire module may be on by default.",
  "fix": "In the menu, open Module Settings, the slot of the 4-wire module, Program Output, and choose Mute.",
  "src": [
   [
    "Clear-Com support, program input in the 4-wire output",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/158842860/Helixnet+Program+input+is+bleeding+back+into+4-wire+module+audio+output"
   ]
  ]
 },
 {
  "id": "roles",
  "n": "Roles have only two channels",
  "who": "maker",
  "now": "design",
  "ver": "Seen with the four-key HXII-BP-4K beltpack",
  "what": "A beltpack that gets its role from this base has two working keys.",
  "fix": "Set up the beltpack itself instead. Clear-Com tested this with 5.3.x and later, and warns that it may not always work.",
  "src": [
   [
    "Clear-Com support, HXII-BP-4K product mismatch warning",
    "https://clear-com.atlassian.net/wiki/spaces/SF/pages/4294017025"
   ]
  ]
 }
]});
