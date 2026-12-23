/* p in the other files is a page name: a web page of the maker. */
const FWP=(()=>{const B='https://onlinemanual.insta360.com/flow/en-us/';const L={
 "intro":["Product Introduction","tutorial/introduction"],
 "first":["First Use","tutorial/firstuse"],
 "ops":["Basic Operation","tutorial/basicuse/basicoperation"],
 "modes":["Gimbal mode","tutorial/basicuse/gimbalmode"],
 "grip":["Gimbal Grip Positions","tutorial/grip"],
 "app":["App Use","tutorial/app"],
 "fold":["Folding Up","tutorial/foldup"],
 "firmware":["Firmware Update","tutorial/firmwareupdate"],
 "serial":["Serial Number","operating_tutorials/activation/sn-gimbal"],
 "lights":["Indicator Lights","operating_tutorials/appearance-gimbal/status-explanations"],
 "charge":["Charging & Battery Life","operating_tutorials/charge/charge"],
 "clamp":["Magnetic Phone Clamp","operating_tutorials/connect-install/magnetic-phone-clamp"],
 "mic":["External Microphones","operating_tutorials/connect-install/external-mic"],
 "bt":["Bluetooth problems","troubleshooting/connect/bluetooth"],
 "update":["Check and Update Firmware Version","operating_tutorials/firmwareupdate/update"],
 "specs":["Hardware Specifications","specs/hardware/hardware-flow-series"],
 "hard":["Flow: Hardware Specs","specs/hardware/flow"],
 "live":["Live Mode","operating_tutorials/track/live-mode"]};
return {url:p=>B+(L[p]||L.intro)[1],label:p=>(L[p]||[p])[0],list:L}})();
