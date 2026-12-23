/* AJA ADA4: facts from the manual v1.0r3 (units from serial number H43000). Read by the guide and by the working copy. */
const ADA_LV={'00':['Pro USA','+24 dBu'],'10':['Pro Germany','+15 dBu'],'01':['Pro Europe','+18 dBu'],'11':['Consumer','+12 dBu']};// switches 3, 4
const ADA_REF={none:['No reference','off'],sd:['SD sync (color black)','green'],hd:['HD sync (tri-level)','red'],aes:['AES-11','amber'],wc:['Word clock','amber']};
const ADA_LAB=[['A/D','CH1/2','D/A'],['A/D','CH3/4','D/A'],['0','LEVEL1','1'],['0','LEVEL2','1']];
const ADA_MENUS=[{id:'dip',n:'DIP switches',p:[9,10],what:'Four small switches on the back of the unit. From the factory they are all on the left. They only work in normal mode (jumper 2 in place).',items:[
 {n:'Switch 1: channels 1 and 2',what:'Chooses the direction of the conversion.',opts:'Left: analog to digital (A/D). Right: digital to analog (D/A)',p:10,go:'dip/1'},
 {n:'Switch 2: channels 3 and 4',what:'Chooses the direction of the conversion.',opts:'Left: analog to digital (A/D). Right: digital to analog (D/A)',p:10,go:'dip/2'},
 {n:'Switches 3 and 4: audio level',what:'Together they choose which analog level belongs to digital full scale (0 dBFS).',opts:'Left, left: +24 dBu. Right, left: +15 dBu. Left, right: +18 dBu. Right, right: +12 dBu',p:10,go:'dip/3'}]},
 {id:'jump',n:'Jumpers inside',p:[8,9],what:'Three small jumpers on the circuit board. Take off the back cover (four screws) to reach them. First disconnect the power. Jumper 3 is not used.',items:[
 {n:'Jumper 1: sample rate',what:'Chooses the sample rate of the AES outputs and the AES-11 reference output.',opts:'In place, as from the factory: 48 kHz. Removed: 96 kHz',p:9,go:'jump/1'},
 {n:'Jumper 2: mode',what:'Normal mode converts between analog and digital. Synchronizer mode gives digital sound a new, steady clock. It does no analog conversion and ignores the DIP switches.',opts:'In place, as from the factory: normal. Removed: synchronizer',p:9,go:'jump/2'}]},
 {id:'ref',n:'Reference',p:[4,6,11],what:'The unit finds the reference signal by itself.',items:[
 {n:'Reference signal',what:'Connect a sync signal so that the digital sound runs in step with your other equipment. The Lock light shows what it is locked to.',opts:'Green: SD. Red: HD. Amber: AES-11 or word clock',p:[4,6,11],go:'ref'}]}];
