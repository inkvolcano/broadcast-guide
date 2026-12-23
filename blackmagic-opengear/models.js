/* Blackmagic openGear converters. Facts: openGear Converter manual, December 2014. Switch codes read from the tables drawn on pp. 9, 13, 14, 16 and 17. */
const OG_DOC='https://documents.blackmagicdesign.com/UserManuals/BlackmagicOpenGearManual.pdf';
const OG_CARDS=(()=>{
 const PAIR=[...Array(8)].map((_,i)=>[`${2*i+1} + ${2*i+2}`,[2,3,4].filter((_,b)=>i>>b&1)]),GRP=[['1-8','1-4',[]],['9-16','5-8',[5]],['','9-12',[6]],['','13-16',[5,6]]];
 const SY=[['NTSC'],['PAL',1],['720p / 50',1,2,3],['720p / 59.94',2,3],['720p / 60',2,3,4],['1080i / 50',1,2],['1080i / 59.94',2],['1080i / 60',4],['1080psf / 23.98',3],['1080psf / 24',1,3],['1080p / 23.98',1,3,4],['1080p / 24',3,4],['1080p / 25',1,2,4],['1080p / 29.97',2,4],['1080p / 30',1,4]].map(([n,...c])=>[n,c]);
 const PR=['PROCESSING\nOFF','PROCESSING\nON'],AA=['ANALOG AUDIO','AES/EBU AUDIO'],LV=['SMPTE\nLEVELS','BETACAM\nLEVELS'],IRE=['7.5 IRE','0.0 IRE'],NO=['',''];
 return [
 {id:'sdi-analog',p:9,n:'SDI to Analog',usb:1,lx:37.2,rows:[PR,'SDI AUDIO DE-EMBED BIT 0','SDI AUDIO DE-EMBED BIT 1','SDI AUDIO DE-EMBED BIT 2',['COMPONENT','COMPOSITE\nS-VIDEO'],LV,IRE,AA],tab:{k:'pair',sw:[2,3,4],rows:PAIR},bnc:['sdiin','y','by','ry','alt','sdiout','un1','un2'],aud:['al','ar']},
 {id:'analog-sdi',p:10,n:'Analog to SDI',usb:1,lx:72.3,rows:[PR,NO,NO,NO,['COMPONENT',''],LV,IRE,AA],bnc:['sdiout','y','by','ry','sdiout2','un1','un2','un3'],aud:['al','ar']},
 {id:'sdi-hdmi',p:11,n:'SDI to HDMI',usb:1,own:['sdiin','sdiout','hdmi']},
 {id:'hdmi-sdi',p:12,n:'HDMI to SDI',usb:1,own:['sdiout','sdiout2','hdmi']},
 {id:'sdi-audio',p:13,n:'SDI to Audio',usb:1,lx:32.1,rows:[NO,NO,NO,NO,'AUDIO GROUP BIT 0','AUDIO GROUP BIT 1',NO,AA],tab:{k:'grp',sw:[5,6],rows:GRP},bnc:['sdiin','alt','sdiout','un1','un2','un3'],aud:['ch2','ch1','ch4','ch3']},
 {id:'audio-sdi',p:14,n:'Audio to SDI',usb:1,lx:32.1,rows:[...[1,2,3,4].map(i=>['EMBED','BYPASS'].map(t=>`CH ${i} or AES ${2*i-1}&${2*i}\n${t}`)),'AUDIO GROUP BIT 0','AUDIO GROUP BIT 1',['SAMPLE RATE\nCONVERSION','NO SAMPLE RATE\nCONVERSION'],AA],tab:{k:'grp',sw:[5,6],rows:GRP},bnc:['sdiin','alt','sdiout','un1','un2','un3'],aud:['ch2','ch1','ch4','ch3']},
 {id:'fiber',p:15,n:'Optical Fiber',own:['sdiout','sdiin','sfp']},
 {id:'sync',p:16,n:'Sync Generator',usb:1,lx:34.1,rows:['SYNC REF FORMAT BIT 0','SYNC REF FORMAT BIT 1','SYNC REF FORMAT BIT 2','SYNC REF FORMAT BIT 3',NO,NO,NO,NO],tab:{k:'sync',sw:[1,2,3,4],rows:SY},bnc:[1,2,3,4,5,6,7,8,9,10].map(i=>'ref'+i)},
 {id:'udc',p:17,n:'UpDownCross',usb:1,lx:31.8,down:1,rows:[PR,2,'OUTPUT FORMAT',NO,NO,NO,7,'ASPECT RATIO\nCONVERSION'],tab:{k:'udc',sw:[8,7,3,2],asp:[['LETTERBOX','4:3\nPILLARBOX',[]],['ANAMORPHIC','14:9\nPILLARBOX',[7]],['CENTER CUT','16:9\nZOOM',[7,8]]],fmt:[['PAL',[]],['NTSC',[2]],['720',[3]],['1080',[2,3]]]},bnc:['sdiin','loop','sync','out1','out2','out3','out4','out5','out6','out7']},
 {id:'sdi-da',p:18,n:'SDI Distribution',bnc:['sdiin',1,2,3,4,5,6,7,8,9].map(i=>i=='sdiin'?i:'out'+i)}]})();
