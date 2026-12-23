/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, "Known quirks". */
(function(){
var F=['Yamaha, DM5 firmware 2.01 page','https://usa.yamaha.com/support/updates/dm5-firm.html'],P=['Yamaha, DM5 firmware 2.00 page','https://usa.yamaha.com/support/updates/dm5_firm_v200.html'];
Quirks({checked:'23 Dec 2026',items:[
{id:'eq-noise',n:'One EQ setting can cut the sound or add noise',who:'maker',now:'open',ver:'Firmware 2.00 and 2.01, console at 48 kHz',
 what:'The channel loses its sound, or gets noise, with the PRECISE EQ type and a Bell filter when Q is 0.32 or lower, the frequency is 14 kHz or higher and the gain is 0.0 dB. This is for channel EQ and the 8-band EQ in the EQ rack. The default settings do not cause it.',
 fix:'Change the Q, the frequency or the gain. The sound comes back. Yamaha is working on an update.',src:[F]},
{id:'same-switch',n:'Unstable with Dante and PC on one network switch',who:'maker',now:'open',ver:'Listed by Yamaha for 2.01',
 what:'Communication can become unstable when the Dante Primary port and the PC network port go to the same switch, even with different subnets.',fix:'Use separate networks, or two VLANs.',src:[F]},
{id:'madi-warning',n:'False "PY Card Error" with the MADI card',who:'maker',now:'open',ver:'Listed by Yamaha for 2.01, PY64-MD card',
 what:'The warning "PY Card Error, Internal Connection" appears when Redundant and Split are both on and there is no signal on MADI IN 1/2. Yamaha says it does not affect operation.',src:[F]},
{id:'ds10',n:'d&b DS10 needs recent firmware',who:'maker',now:'design',ver:'DS10 firmware older than 2.0.4.1',
 what:'With an older DS10 on the same Dante network, mounting Dante devices on the DM5 may not work correctly or may be unstable.',fix:'Update every DS10 with Dante Updater.',src:[F]},
{id:'init-daisy',n:'Initialize All puts Dante back to daisy chain',who:'maker',now:'design',ver:'Listed by Yamaha for 2.01',
 what:'After "Initialize All" the Dante module goes back to DAISY CHAIN mode. That matters if you use a redundant connection.',fix:'Unplug the Dante cables first, set up Dante again, then connect the cables.',src:[F]},
{id:'usb-stick',n:'Update does not start with some USB sticks',who:'maker',now:'open',ver:'Listed by Yamaha for 2.01',
 what:'Yamaha received reports that the firmware update may not begin with certain USB memory sticks.',fix:'Try another USB stick.',src:[F]},
{id:'startup-failed',n:'"Startup Failed" blocks the update',who:'maker',now:'open',ver:'Listed by Yamaha for 2.01',
 what:'The firmware update cannot run correctly while the message "Startup Failed" is shown.',fix:'Unplug the Dante SECONDARY cable and restart. When the message is gone, do the update, then connect the cable again.',src:[F]},
{id:'patch-lost',n:'Dante patches could disappear',who:'maker',now:'fixed',ver:'Before 2.01',
 what:'Dante patches shown as "???" could disappear when you loaded a console file with "With System Settings" on.',fix:'Update to 2.01.',src:[F]},
{id:'comp260',n:'Audio glitch when switching Comp260',who:'maker',now:'fixed',ver:'Before 2.01',
 what:'A glitch could be heard when Comp260 was turned on or off.',fix:'Update to 2.01.',src:[F]},
{id:'cue-back',n:'Cue came back on when you touched the fader',who:'maker',now:'fixed',ver:'Before 2.01, with Backstop PFL on',
 what:'Touching a fader could turn Cue back on after you had turned it off by letting go of the backstop.',fix:'Update to 2.01.',src:[F]},
{id:'date-dante',n:'Dante trouble after changing the date or time',who:'maker',now:'fixed',ver:'Yamaha lists it as open for 2.00 and as solved on the 2.01 page',
 what:'After a change of time zone, date or time, the console could fail to find, mount or patch Dante devices.',fix:'Update to 2.01. On 2.00, restart the console.',src:[P,F]},
{id:'psu-hang',n:'False power supply error and a stuck screen',who:'maker',now:'fixed',ver:'Before 2.00, rare',
 what:'The message "Power loss to PSU detected" could appear, and the screen stopped responding.',fix:'Update to 2.00 or later.',src:[P]}
]});
})();
