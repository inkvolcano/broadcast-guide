/* The two small displays of the RM-70F, from the operation manual (1st edition, October 2016). Page numbers are the printed ones; PDF page = printed + 13. */
window.RM70_MANUAL='https://www.ikegami.com/dl/_en/576030315e6396a65564ecaddb5dc12d';
{const zoom=['OFF'];for(let i=11;i<=100;i++)zoom.push('x'+(i/10).toFixed(1));const oo=['OFF','ON'];
/* rotary functions, page 12: name, letters, values, standard value (empty = the manual marks none), explanation, [1 = left out in BASIC (page 19), 1 = standard is marked] */
window.RM70_ROT=[
['ND filter','ND',['1','2','3','4'],'1','Chooses the ND filter position.',0,1],
['ECC filter','ECC',['A','B','C','D'],'A','Chooses the ECC filter position.',0,1],
['Step gain','Gain',['-6','-3','0','+3','+6','+9','+12','+18','+24','+30','+36','+42','+48','+54','+60','+66','+72'],'0','Sets the gain.',0,1],
['Step gamma','Gamm',['OFF','0.45','0.40','0.35'],'0.45','Chooses the gamma step.',0,1],
['Gamma mode','GMod',['NOR','CINE1','CINE2'],'','Chooses the gamma mode.',1],
['Black stretch / press','Bkst',['-11','-9','-7','-5','-3','OFF','+3','+5','+7','+9','+11'],'OFF','Sets black stretch or black press.',0,1],
['AWB channel','AWB',['Bch','Ach','OFF'],'Ach','Chooses the memory channel of the auto white balance.',0,1],
['Shutter mode','Shut',['OFF','PRE','VAR'],'OFF','Off, PRE or VAR.',0,1],
['Shutter speed','Sped',['OFF','2S','1S','2','3','4','5','6','8','10','12','15','30','100','120','125','250','500','1000','2000','4000','10K'],'OFF','Chooses the shutter speed.',0,1],
['Digital zoom','D.ZM',zoom,'','Sets the digital zoom, in steps of 0.1.'],
['Detail','DTL',oo,'','Turns detail on or off.',1],['Flare','FLR',oo,'','Turns flare on or off.',1],['Knee','KNEE',oo,'','Turns knee on or off.',1],
['Super knee','SPKn',['OFF','LOW','MID','HIGH'],'','Chooses the super knee setting.',1],['Smooth knee','SMKn',['OFF','1','2','3'],'','Chooses the smooth knee setting.',1],
['White clip','WCLP',oo,'','Turns white clip on or off.',1],['Color saturation','CSAT',oo,'','Turns color saturation on or off.',1],
['Scene file number','SCEN',['1','2','3','4','5','6','7','8'],'','Chooses the scene file.']];
/* functions for F1 and F2, page 9; 1 = left out in BASIC (page 18) */
window.RM70_F=[['No function','EMPT'],['Color bars','BARS'],['CAP','CAP'],['CAL 100%, 200%, off','CAL',0,'The switch flashes at 200%.'],['Knee','KNEE',1],['Auto knee','AKNE'],['Flare','FLR',1],['Detail','DTL',1],['Soft detail','SOFT',1],['Skin detail','SKIN',1],['Highlight detail','HDTL',1],['White clip','WCLP',1],['Matrix','MTRX',1],['Color saturation','CSAT',1],['Color correction','CCOR',1],['VR clear','VRCL',0,'Clears what the user has adjusted. Needs a long press.'],['AVC1','AVC1'],['AVC2','AVC2'],['AVC3','AVC3'],['AVC4','AVC4'],['Digital zoom','D.ZM']];
/* panel configuration, page 15; the manual marks no standard values */
window.RM70_CFG=[['IRIS MODE',['ABS','REL'],'ABS controls the iris by absolute value, REL by relative value.'],['MPED RANGE',['STD','1/2','1/4','OFF'],'Range of the M.PED knob.'],['VR DISP',['ON','OFF'],'Shows the value of DNR and DEHAZE. It does not work for M.PED and IRIS.'],['BUZZER',['STD','ATT','OFF'],'Sound of the panel.'],['AVC SELECT',['1-2','1-4'],'Which AVC modes the iris mode switch steps through.'],['ADJUST MODE',null,'Teaches the panel the open and closed end of the iris knob.'],['USER MODE',['COMP','BSIC'],'COMP gives all functions. BASIC (shown as BSIC) leaves functions out of the lists for F1, F2 and the rotary switch.'],['RAM CLR',['MENU','ALL'],'The manual lists the choices MENU and ALL, but does not explain them.'],['EXIT',null,'Leaves the panel configuration.']];
const OP=o=>o.length>25?'OFF, x1.1 to x10.0 in steps of 0.1':o.join(', ');
window.RM70_TABS=()=>[
{n:'Rotary functions',p:[11,12],what:'Turn the PUSH knob to choose a function in the upper display. Press it, and the lower display flashes. Turn to change the value and press again to finish.',items:RM70_ROT.map(([n,l,o,s,w,b,f],i)=>({n,at:'Upper display: '+l,what:w+(b?' Not in the BASIC mode.':''),opts:OP(o)+(f?'. Standard: '+s:''),p:b?[12,19]:[12],go:'r'+i}))},
{n:'F1 and F2',p:[8,9],what:'Hold KNOB FREE and F1 or F2 for about 2 seconds. Choose the function with the PUSH knob and press the knob to finish.',items:RM70_F.map(([n,d,b,w],i)=>({n,at:'Lower display: '+d,what:(w||'')+(b?' Not in the BASIC mode.':''),p:b?[9,18]:[9],go:'f'+i}))},
{n:'Panel configuration',p:[14,15],what:'Settings of the panel itself. Hold the PUSH knob and KNOB FREE for about 2 seconds.',items:RM70_CFG.map(([n,o,w],i)=>({n,at:'',what:w,opts:o?o.join(', '):'',p:n=='ADJUST MODE'?[15,16,17]:n=='USER MODE'?[15,18,19]:[15],go:'c'+i}))},
{n:'Camera menu',p:[10],what:'Works the menu of the camera from this panel.',items:[{n:'MENU, SEL',at:'Both displays',what:'Hold MENU for about 2 seconds. Turn the PUSH knob to move and press it to open or change something. Press MENU again to stop.',p:[10],go:'menu'}]}];}
