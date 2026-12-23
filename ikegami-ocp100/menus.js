/* The three small displays of the OCP-100, from the operation manual (1st edition, September 2012). Page numbers are PDF pages. */
window.OCP100_MANUAL='https://www.ikegami.com/dl/_en/13cb5610c96abc3b2f195f2e198d0a2f';
/* Panel Config, page 34: name, left display, centre display, [right display, meaning, factory setting] */
window.OCP100_CFG=[
['Iris mode','IRIS','MODE',[['OFF','You can change between relative and absolute control: absolute when FULL is on, relative when FULL is off',1],['ON','Absolute control only']]],
['Gain range','GAIN','RNGE',[['3dB','±3 dB',1],['6dB','±6 dB']]],
['Master gain range','MGAN','RNGE',[['3dB','±3 dB',1],['6dB','±6 dB']]],
['Pedestal range','PED','RNGE',[['STD','Standard',1],['HALF','Half of the standard'],['QTR','A quarter of the standard']]],
['Master pedestal range','MPED','RNGE',[['STD','Standard',1],['HALF','Half of the standard'],['QTR','A quarter of the standard']]],
['Variable color temperature range','VCT','RNGE',[['STD','Standard',1],['HALF','Half of the standard'],['QTR','A quarter of the standard']]],
['Center flare knob','CTR','FLAR',[['AUTO','Master flare if the camera has it, otherwise green flare'],['G CH','Green flare'],['MAST','Master flare']]],
['VF POWER light when off','VFPW','DISP',[['BLNK','Flashes when the viewfinder power is off',1],['OFF','Stays dark when the viewfinder power is off']]],
['OK sound','OK','BUZZ',[['ON','Makes a sound',1],['OFF','Silent']]],
['Error sound','ERR','BUZZ',[['ON','Makes a sound',1],['OFF','Silent']]],
['Tally guard','TLY','GARD',[['OFF','The manual says: the tally guard is effective',1],['ON','The manual says: the tally guard is not effective']]],
['PAU','PAU','',[['OFF','The PAU function is off',1],['ON','The PAU function is on']]],
['Auto standard','AUTO','STD',[['ENA','Sets items that this panel cannot control to their normal state'],['DIS','Does nothing']]],
];
/* functions for F1 and F2, page 31: name, text on the display */
window.OCP100_F=[['Skin detail gain','SKIN DTL'],['Gamma mode','Gamma Mode'],['Detail','DTL'],['Knee','KNEE'],['Flare','Flare'],['Highlight detail','Hi-Light'],['Highlight detail gain','Hi-Light Gain'],['Smooth knee','Smooth Knee'],['White balance memory (AWB ch)','AWB ch'],['ATW','ATW'],['Digital extender','DGTL EXTENDER'],['AVC','AVC']];
window.OCP100_TABS=()=>[
{n:'Panel Config',p:[33,34],what:'Settings of the panel itself. Hold KNOB FREE and press PM IND/PAGE for about 1 second. The left and center levers choose the item, the right lever changes its value.',items:[...OCP100_CFG.map(([n,l,c,o],i)=>({n,at:'Displays: '+l+(c?' '+c:''),what:'',opts:o.map(([v,t,f])=>v+': '+t+(f?' (factory setting)':'')).join('. '),p:[34],go:'cfg'+i})),{n:'RAM clear',at:'Displays: RAM CLR',what:'Puts the panel back to its first settings. It appears when you push the lever up on the last item.',opts:'RDY, EXE?',p:[33],go:'ram'}]},
{n:'F1 and F2',p:[30,31],what:'You can give each of these two switches one function. Hold F1 or F2 for about 1 second until it flashes, choose with the center lever, then press the switch again.',items:OCP100_F.map(([n,d],i)=>({n,at:'Center display: '+d,what:'',p:[31],go:'f'+i}))},
{n:'Menu remote',p:[32],what:'Lets you work the menu of the camera or base station from this panel. Hold PM IND/PAGE for more than 1 second. The three displays then flash Sel, Next and Set.',items:[
{n:'Sel',at:'Left lever',what:'Goes up or down through the menu.',p:[32],go:'rem'},{n:'Next',at:'Center lever',what:'Goes to the next choice when you type a bar title. It shows only when a base station is connected.',p:[32],go:'rem'},{n:'Set',at:'Right lever',what:'Push down to choose. Up does nothing.',p:[32],go:'rem'}]},
{n:'Shutter and gain',p:[12],what:'In normal use the left display shows the shutter speed and the right display the master gain.',items:[
{n:'Shutter speed',at:'Left display',what:'Push the lever up for a faster shutter and down for a slower one.',opts:'100, 120, 250, 500, 1000, 2000 (1/100 to 1/2000 second)',p:[12],go:'shut'},{n:'Master gain',at:'Right display',what:'Normally 0. How far it goes depends on the camera.',opts:'−3, 0, +3, +6, +9, +12, +18, +24, +36, +42, +48 dB. The manual also lists +20, between +24 and +36',p:[12],go:'gain'}]}];
