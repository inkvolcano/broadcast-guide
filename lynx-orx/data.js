/* yellobrik ORX: receivers with one fiber input. Pages: 1, 2 = quick reference; 101.. = datasheet */
const LX=(()=>{
const sync=[['Sync','black burst, SDTV bi-level, HDTV tri-level'],['Video','NTSC and PAL composite'],['Outputs','2, both the same, 75 Ω BNC']];
return{title:'yellobrik ORX 1400, ORX 1802-2 and ORX 1702-1',example:'fiber to sdi',modelNote:'The lights sit next to the fiber connector.',
intro:'Small modules that change the light from a glass fiber back into SDI or analog sync, with two equal outputs. Choose your model at the top.',
simTitle:'Signals and lights',simIntro:'Connect signals and see what the lights do. The lights on the model above change with it.',
models:[
LXFib({id:'orx1400',n:'ORX 1400',k:'rx',g:'12G',leds:['n.c.','RX','Power'],qr:'2025/01/ORX1400_QR_R04.pdf',qn:'R04',ds:'2025/01/ORX1400_DS_rev06.pdf',intro:'Changes one fiber signal back into 12G, 6G, 3G, HD or SD-SDI, on two equal outputs.',v:'7 to 24 V DC',w:'2 W',
 ver:[['ORX 1400 LC','-10 dBm, up to 10 km'],['ORX 1400 ST','-10 dBm, up to 10 km, ST plug, not for CWDM'],['ORX 1400 HS','-18 dBm, up to 40 km'],['Wavelengths','1260 to 1620 nm, single-mode']],sm:'Use single-mode fiber.'}),
LXFib({id:'orx1802',n:'ORX 1802-2',nm:'ORX 1802',k:'rx',g:'3G',asi:1,qr:'2025/01/ORX1802_QR_R07.pdf',qn:'R07',ds:'2025/01/ORX1802-2_DS-rev13.pdf',intro:'Changes one fiber signal back into 3G, HD, SD-SDI or DVB-ASI, on two equal outputs.',v:'7 to 24 V DC',w:'1.9 W (datasheet) or 2 W (quick reference)',
 ver:[['ORX 1802 LC','single-mode, -18 dBm, up to 10 km'],['ORX 1802 ST, SC','single-mode, -18 dBm, up to 10 km, not for CWDM'],['ORX 1802 HS','single-mode, -26 dBm, up to 80 km'],['ORX 1802 MM','multi-mode, 780 to 880 nm, -15 dBm, up to 350 m (quick reference)']],sm:'Use multi-mode fiber only with the version MM.',
 gaps:['The quick reference names 12 Gbit/s in one line of its table. The datasheet and the rest of the quick reference say 3G.','The print on the case says ORX 1802, without the -2.']}),
LXFib({id:'orx1702',n:'ORX 1702-1',nm:'ORX 1702',k:'rx',sync:1,old:1,lt:'LED Status',leds:['SDTV OUT','HDTV OUT','Fiber Input'],topl:'GREEN / YELLOW',spec:sync,qr:'2025/01/ORX1702-1_QuickRef-R03.pdf',qn:'R03',ds:'2025/01/ORX1702-1_DS-rev07.pdf',intro:'Changes a fiber signal back into analog sync or composite video, on two equal outputs.',v:'8 to 24 V DC',w:'3.5 W',
 ver:[['ORX 1702-1 LC, ST, SC','single-mode, 1260 to 1620 nm, -3 to -19 dBm'],['ORX 1702-1 MM','multi-mode, 780 to 880 nm, 0 to -15 dBm']],sm:'Use multi-mode fiber only with the version MM.',
 tasks:[T('Get the whole SD picture, not only sync','composite video, ntsc, pal, black picture',2,['usb','out1','pled'],null,'As delivered, the module gives out only the sync of an SD signal.','Connect a computer to the USB port and start yelloGUI.','Change the setting so the module converts the whole SD video signal. The top light turns yellow.')],
 tabs:[{n:'In the software',p:2,items:[{n:'Whole SD video signal',what:'As delivered, the module gives out only the sync of a 525 or 625 line signal. A setting in yelloGUI makes it convert the whole picture. The papers do not give the name of the setting.',p:2},{n:'Delay of sync',what:'With an OTX 1712-2 or OTX 1742-2 at the other end: exactly 1 frame from analog input to analog output.',p:2},{n:'Delay of video',what:'Less than one frame, and not lined up with the frames.',p:2}]}],
 gaps:['The print on the case says ORX 1702, without the -1.']}),
]}})();
