/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
Quirks({checked:'23 Dec 2026',items:[
{id:'n500-drift',n:'CR-N500 keeps sinking after you use the joystick',who:'several',now:'open',ver:'Controller firmware 1.4 in the 2026 report',
 what:'Two CR-N500 users report that the camera keeps tilting down until it reaches its limit after they touch the joystick. In the 2026 report, control from the web page of the camera worked normally. Canon support said that the control lever itself may be the cause.',
 fix:'No confirmed cure. Canon suggested checking that PT Mode is off under Setting, Network, Cameras, Manual, and having the controller examined by a service center. For the 2026 user, turning PT Mode off did not help.',
 src:[['Canon Community, January 2024','https://community.usa.canon.com/t5/Professional-Video/CR-N500-moving-on-its-own/td-p/459460'],['Canon Community, January 2026','https://community.usa.canon.com/t5/Professional-Video/RC-IP100-Controller-causing-CR-N500-to-sink-drift-down-Please/m-p/582915']]},
{id:'n300-overrun',n:'CR-N300 keeps panning briefly after you release the joystick',who:'several',now:'open',
 what:'Two users report this. One of them says that the overshoot grows with the pan speed, and also sees it in the web page of the camera.',
 fix:'No confirmed cure. A reply suggests checking the network settings, the switch and the cables.',
 src:[['Canon Community, March 2024 to March 2025','https://community.usa.canon.com/t5/Professional-Video/CR-N300-with-RC-IP100-Delay-in-stopping-camera-pan-after-letting/m-p/538656']]},
{id:'update-fails',n:'Firmware update does not go through',who:'several',now:'open',ver:'Reported on firmware 1.01, March 2023',
 what:'One user saw the update screen, but the controller stayed on 1.01. A second user reported the same problem in July 2024.',
 fix:'No confirmed cure. Canon support suggested downloading the file again, formatting the USB drive as FAT32 and trying another drive.',
 src:[['Canon Community, March 2023 to July 2024','https://community.usa.canon.com/t5/Video-Accessories/Cannot-Update-Remote-Controller-RC-IP100/m-p/488470']]},
{id:'slow-response',n:'Faster response since firmware 1.1.0',who:'maker',now:'fixed',ver:'Before firmware 1.1.0',
 what:'Canon made the controller respond faster when you change camera settings or press REC, and when the camera buttons show the tally status. It also improved the control knobs.',
 fix:'Update to 1.1.0 or later.',
 src:[['Canon USA, RC-IP100 firmware 1.1.0','https://www.usa.canon.com/support/canon-product-advisories/firmware-notice--rc-ip100-firmware-version-1-1-0']]},
{id:'settings-lost',n:'Settings are not kept when you update from version 1.00',who:'maker',now:'design',ver:'Firmware 1.00',
 what:'Canon says that the settings cannot be carried over when you update the controller from version 1.00.',
 src:[['Canon, RC-IP100 firmware 1.40','https://id.canon/en/support/0400911702']]}
]});
