/* yellobrik ORR: two or four fiber receivers. Pages: 1, 2 = quick reference; 101.. = datasheet */
const LX=(()=>{
const SM='Use single-mode fiber.';
return{title:'yellobrik ORR 1402, ORR 1802-2, ORR 1404 and ORR 1804',example:'two fibers to sdi',modelNote:'The lights sit next to the fiber connectors.',
intro:'Modules that change two or four separate fiber signals back into SDI. Choose your model at the top.',
simTitle:'Signals and lights',simIntro:'Connect signals and see what the lights do. The lights on the model above change with it.',
models:[
LXFib({id:'orr1402',n:'ORR 1402',k:'rr',g:'12G',qr:'2025/01/ORR1402_QR_R04.pdf',qn:'R04',ds:'2025/01/ORR1402_DS_rev14.pdf',intro:'Changes two separate fiber signals back into SDI up to 12G.',v:'7 to 24 V DC',w:'2 W',
 ver:[['ORR 1402','-9 dBm, up to 10 km'],['ORR 1402 HS','-18 dBm, up to 40 km'],['Wavelengths','1260 to 1620 nm, also CWDM']],sm:SM,gaps:['The model shows the print of the quick reference. A newer product photo prints Dual Fiber to SDI Receiver.']}),
LXFib({id:'orr1802',n:'ORR 1802-2',nm:'ORR 1802',k:'rr',g:'3G',asi:1,qr:'2025/01/ORR1802_QR_R08.pdf',qn:'R08',ds:'2025/01/ORR1802-2_DS_rev12.pdf',intro:'Changes two separate fiber signals back into 3G, HD, SD-SDI or DVB-ASI.',v:'7 to 24 V DC',w:'1.9 W',
 ver:[['ORR 1802','-18 dBm, up to 40 km'],['ORR 1802 HS','-26 dBm, up to 80 km'],['Wavelengths','1260 to 1620 nm, also CWDM']],sm:SM,gaps:['The print on the case says ORR 1802, without the -2.','A newer product photo also prints the power symbol near the 12 V input.']}),
LXFib({id:'orr1404',n:'ORR 1404',k:'rr',q:4,g:'12G',four:['4-Channel 12G-SDI','Fiber Receiver'],qr:'2025/12/ORR1404_QR_R03.pdf',qn:'R03',ds:'2025/12/ORR1404_DS_rev03.pdf',intro:'Changes four separate fiber signals back into SDI up to 12G, two through each fiber module.',v:'7 to 24 V DC',w:'1.8 W without fiber modules',
 ver:[['ORR 1404','-9 dBm, up to 10 km'],['ORR 1404 HS','-18 dBm, up to 40 km'],['Wavelengths','1260 to 1620 nm, also CWDM']],sm:SM}),
LXFib({id:'orr1804',n:'ORR 1804',k:'rr',q:4,g:'3G',four:['4-Channel 3G-SDI','Fiber Receiver'],qr:'2025/12/ORR1804_QR_R03.pdf',qn:'R03',ds:'2025/12/ORR1804_DS_rev04.pdf',intro:'Changes four separate fiber signals back into SDI up to 3G, two through each fiber module.',v:'7 to 24 V DC',w:'1.5 W without fiber modules',
 ver:[['ORR 1804','-18 dBm, up to 40 km'],['ORR 1804 HS','-26 dBm, up to 80 km'],['Wavelengths','1260 to 1620 nm, also CWDM']],sm:SM,gaps:['The datasheet also gives 10 km for a normal 1310 nm input.']}),
]}})();
