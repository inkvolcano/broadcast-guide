/* AJA GEN10: facts from the manual v1.0r2. Read by the guide and by the working copy. */
// Table 2, p. 9. Row = switches 8, 7, 6 (0 left, 1 right). Columns: 59.94+1080, 59.94+720, 50+1080, 50+720
const GEN_HD={'000':['1080i59.94 / 1080psf29.97','720p59.94','1080i50 / 1080psf25','720p50'],'001':['1080psf23.98','720p23.98','1080i50 / 1080psf25','720p25'],'010':['1080p23.98','720p23.98','1080p25','720p25'],'011':['1080p29.97','720p29.97','1080p25','720p25'],'100':['1080i60 / 1080psf30','720p60','1080i50 / 1080psf25','720p50'],'101':['1080psf24','720p24','1080i50 / 1080psf25','720p25'],'110':['1080p24','720p24','1080p25','720p25'],'111':['1080p30','720p30','1080p25','720p25']};
// first switch position in the table for a format: {format:[sw4,sw5,sw6,sw7,sw8]}
const GEN_SET={};for(const [b,r] of Object.entries(GEN_HD))r.forEach((f,c)=>GEN_SET[f]??=[c>>1,c&1,+b[2],+b[1],+b[0]]);
const GEN_LAB=[['SD','OUT 1-4','HD'],['SD','OUT 5-6','HD'],['BLK','SD OUT','BARS'],['59.94','FORMAT','50'],['1080','HD FMT','720'],['0','S1','1'],['0','S2','1'],['0','S3','1']];
const GEN_MENUS=[{id:'dip',n:'DIP switches',p:[7,8,9],what:'Eight small switches on the back of the unit. From the factory they are all on the left.',items:[
 {n:'Switch 1: outputs 1 to 4',what:'Chooses SD or HD sync for the first group of outputs.',opts:'Left: SD. Right: HD',p:8,go:'dip/1'},
 {n:'Switch 2: outputs 5 and 6',what:'Chooses SD or HD sync for the second group of outputs.',opts:'Left: SD. Right: HD',p:8,go:'dip/2'},
 {n:'Switch 3: SD picture and AES sound',what:'Chooses what the SD outputs and the AES-11 output carry.',opts:'Left: color black and silence. Right: 75% color bars and a tone',p:8,go:'dip/3'},
 {n:'Switch 4: frame rate',what:'Chooses the NTSC or the PAL family of frame rates.',opts:'Left: 59.94. Right: 50. True 60 and 24 need switches 6 to 8 too',p:8,go:'dip/4'},
 {n:'Switch 5: HD lines',what:'Chooses the number of lines for HD sync.',opts:'Left: 1080. Right: 720',p:8,go:'dip/5'},
 {n:'Switches 6, 7 and 8: other HD formats',what:'Together with switches 4 and 5 they choose less common HD formats. Leave them on the left for the usual ones.',opts:'Eight positions, see the table on p. 9',p:[8,9],go:'dip/6'}]},
 {id:'jump',n:'Jumper inside',p:7,what:'Three small jumpers on the circuit board. Take off the back cover (four screws) to reach them. First disconnect the power.',items:[
 {n:'Jumper 1: NTSC setup',what:'Adds or leaves out the black level offset (pedestal) of NTSC. It does nothing for HD or PAL.',opts:'In place, as from the factory: with setup, 54 mV. Removed: without setup. Jumpers 2 and 3 do nothing',p:[6,7],go:'jump/1'}]}];
