/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
 {
  "id": "wifi",
  "n": "Lights blink on an Uno WiFi Rev2",
  "who": "several",
  "now": "open",
  "ver": "May 2021 and January 2022",
  "what": "On this board two users saw all lights blink, and the setup software did not find the shield.",
  "fix": "For one of them it worked with another shield in between.",
  "src": [
   [
    "Blackmagic forum, 2019 to 2023",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=757392"
   ]
  ]
 },
 {
  "id": "mega",
  "n": "Does not work straight on a Mega 2560",
  "who": "several",
  "now": "design",
  "ver": "2016 and 2017",
  "what": "The I2C pins are in another place on this board.",
  "fix": "Connect A4 of the shield to SDA and A5 to SCL with wires.",
  "src": [
   [
    "Blackmagic forum, 2016 and 2017",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=322178"
   ]
  ]
 },
 {
  "id": "v33",
  "n": "Not for 3.3 V boards",
  "who": "single",
  "now": "design",
  "ver": "August 2016",
  "what": "A user found that the I2C bus works with 5 V boards but not with 3.3 V ones.",
  "src": [
   [
    "Blackmagic forum, 2016 and 2017",
    "https://forum.blackmagicdesign.com/viewtopic.php?p=322178"
   ]
  ]
 }
]});
