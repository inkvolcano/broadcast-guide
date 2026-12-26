/* yellobrik OTR 1210, OTR 1240 and OBD 1210: MADI over fiber. Pages: 1, 2 = quick reference; 101.. = datasheet */
const LX=(()=>{
const A='Belden 1694A',L=['TX','RX','Power'];
return{title:'yellobrik OTR 1210, OTR 1240 and OBD 1210',example:'madi over fiber',modelNote:'The lights sit next to the fiber connector.',
intro:'Modules that carry MADI, up to 64 audio channels each way, over glass fiber. Choose your model at the top.',
simTitle:'Signals and lights',simIntro:'Connect signals and see what the lights do. The lights on the model above change with it.',
models:[
LXFib({id:'otr1210',n:'OTR 1210',k:'tr',madi:1,bar:1,prt:['TX1','RX','Power'],qr:'2025/01/OTR1210_QR_R05.pdf',qn:'R05',ds:'2025/01/OTR1210_DS_rev08.pdf',intro:'Sends one MADI signal over fiber and receives another one at the same time.',v:'7 to 24 V DC',w:'1.7 W',
 ver:[['OTR 1210 LC','1310 nm single-mode, -5 dBm, receives from -16 dBm, up to 10 km'],['OTR 1210 MM 850','850 nm multi-mode, -4 dBm, receives from -15 dBm, up to 300 m (table in the datasheet) or 550 m (quick reference)'],['OTR 1210 MM 1310','1310 nm multi-mode, -17 dBm, receives from -30 dBm, up to 2 km'],['OTR 1210 CW','CWDM 1270 to 1610 nm, -1 dBm, receives from -20 dBm, up to 40 km, fiber module not in the box']],cab:[[A,'250 m']],
 gaps:['The reach of the 850 nm version differs: 550 m in the quick reference and the text of the datasheet, 300 m in the table of the datasheet.','The long side prints TX1 next to the first light; the quick reference calls it TX.']}),
LXFib({id:'otr1240',n:'OTR 1240',k:'tr',madi:1,old:1,free:1,qr:'2025/01/OTR1240_QuickRef-R02.pdf',qn:'R02',ds:'2025/01/OTR1240-rev07.pdf',intro:'Sends one MADI signal on a wavelength that you choose and receives another one, up to 40 km.',v:'7 to 24 V DC',w:'2.2 W (quick reference) or 2.6 W (datasheet)',
 ver:[['OH-TR-54-xxxx-LC','CWDM, -5 to 0 dBm, receives from -23 dBm, up to 40 km'],['xxxx','18 wavelengths from 1270 to 1610 nm']],cab:[[A,'250 m']],sm:'Use single-mode fiber.',
 gaps:['The power differs: 2.2 W in the quick reference, 2.6 W in the datasheet.','The input range differs: 1270 to 1610 nm in the quick reference, 1260 to 1620 nm in the datasheet.']}),
LXFib({id:'obd1210',n:'OBD 1210',k:'bd',madi:1,sfp:{side:-1},usbq:'The place of the USB port. The quick reference names the port but does not show it. On the OTR 1210 it is on the long side at the back, so the model shows it there.',qr:'2025/01/OBD1210_QR_R03.pdf',qn:'R03',ds:'2025/01/OBD1210_DS_rev06.pdf',intro:'A pair of modules that send and receive MADI over one single fiber of up to 10 km.',v:'7 to 24 V DC',w:'2.7 W',
 ver:[['Type A','sends at 1310 nm, receives at 1550 nm'],['Type B','sends at 1550 nm, receives at 1310 nm'],['Receives','from -16 dBm'],['Sends','-5 dBm (quick reference) or -8 to -3 dBm (datasheet)'],['In the box','two modules and two fiber modules']],cab:[[A,'250 m']],sm:'Use single-mode fiber. A type A module only works with a type B module at the other end, and not in a CWDM system.',
 tasks:[{n:'Set up the pair',say:'type a, type b, point to point, one fiber',p:[1,2],c:['sfp'],steps:['Put the type A module at one end and the type B module at the other. The sign on the top shows the type.','Connect them with one single-mode fiber.','There is nothing to set: the modules work by themselves.']}],
 unsure:['The model is type A. Type B has the other sign on the top and a yellow latch on the fiber module; everything else is the same.'],
 gaps:['The optical power differs: -5 dBm in the quick reference, -8 to -3 dBm in the datasheet.']})]}})();
