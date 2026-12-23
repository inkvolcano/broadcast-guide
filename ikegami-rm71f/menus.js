/* The two small displays of the RM-71F, from the operation manual (1st edition, May 2021). Page numbers are the printed ones; PDF page = printed + 11. */
window.RM71_MANUAL='https://www.ikegami.com/dl/_en/6eee92b78f894c6407035de83e288598';
{const zoom=['OFF'];for(let i=11;i<=100;i++)zoom.push('x'+(i/10).toFixed(1));const oo=['OFF','ON'];
/* rotary functions, page 13: name, letters, values, start value, explanation, [1 = left out in BASIC (page 19), 1 = the manual marks the start value as standard] */
window.RM71_ROT=[
['ND filter','ND',['1','2','3','4'],'1','Chooses the ND filter position.',0,1],
['CC filter','CC',['A','B','C','D'],'A','Chooses the CC filter position.',0,1],
['Step gain','Gain',['-6','-3','0','+3','+6','+9','+12','+18','+24','+30','+36','+42','+48','+54','+60','+66','+72'],'0','Sets the gain in dB.',0,1],
['Step gamma','Gamm',['OFF','0.45','0.40','0.35'],'0.45','Chooses the gamma step.',0,1],
['Gamma mode','GMod',['NOR','CSTM1','CSTM2','CSTM3','CSTM4','CSTM5'],'NOR','Chooses the normal gamma or one of five custom ones.',1,1],
['Black stretch / press','Bkst',['-11','-9','-7','-5','-3','OFF','+3','+5','+7','+9','+11'],'OFF','Sets black stretch or black press.',0,1],
['AWB channel','AWB',['Bch','Ach','OFF'],'Ach','Chooses the memory channel of the auto white balance.',0,1],
['Shutter mode','Shut',['OFF','PRE','VAR'],'OFF','Off, preset or variable shutter.',0,1],
['Shutter speed','Sped',['OFF','2','3','4','5','6','8','10','12','15','30','100','120','125','250','500','1000','2000','4000','10K'],'OFF','Chooses the shutter speed.',0,1],
['Digital zoom','D.ZM',zoom,'OFF','Sets the digital zoom, in steps of 0.1.',0,1],
['Detail','DTL',oo,'ON','Turns detail on or off.',1],['Flare','FLR',oo,'ON','Turns flare correction on or off.',1],['Knee','KNEE',oo,'ON','Turns knee on or off.',1],
['Super knee','SPKn',['OFF','LOW','MID','HIGH'],'OFF','Chooses the strength of super knee.',1,1],['Smooth knee','SMKn',['OFF','1','2','3'],'OFF','Chooses the smooth knee setting.',1,1],
['White clip','WCLP',oo,'ON','Turns white clip on or off.',1],['Color saturation','CSAT',oo,'OFF','Turns color saturation on or off.',1],
['Scene file number','SCEN',['1','2','3','4','5','6','7','8'],'1','Chooses the scene file.',0,1],['Scene file on/off','SCEN',oo,'OFF','Turns the chosen scene file on or off.',0],
['Cutout','CUT',oo,'OFF','Turns the cut-out of the center of the picture on or off.',0],['Filter hold','HOLD',oo,'OFF','Turns filter hold on or off.',0],
['Sharpness on/off','SHRP',oo,'OFF','Turns sharpness on or off.',0],['Sharpness level','SHRP',[...Array(16).keys()].map(String),'0','Sets the sharpness level.',0,1]];
/* functions for F1, F2 and F3, page 9; 1 = left out in BASIC (page 18) */
window.RM71_F=[['No function','EMPT'],['Color bars','BARS'],['CAP','CAP'],['CAL 100%, 200%, off','CAL',0,'The switch flashes at 200%.'],['Knee','KNEE',1],['Auto knee','AKNE'],['Flare','FLR',1],['Detail','DTL',1],['Soft detail','SOFT',1],['Skin detail','SKIN',1],['Highlight detail','HDTL',1],['White clip','WCLP',1],['Matrix','MTRX',1],['Color saturation','CSAT',1],['Color correction','CCOR',1],['VR clear','VRCL',0,'Clears what the user has adjusted. Needs a long press.'],['AVC1','AVC1'],['AVC2','AVC2'],['AVC3','AVC3'],['AVC4','AVC4'],['Digital zoom','D.ZM'],['Cutout','CUT',0,'The center part is fixed.'],['Sharpness','SHRP'],['Scene file','SCEN',0,'Calls the scene number that is set.'],['Filter hold','HOLD'],['Focus assist','FUCS']];
/* panel configuration, page 16; the first value is the standard one */
window.RM71_CFG=[['IRIS MODE',['ABS'],'Absolute control of the iris. The manual lists no other choice.'],['MPED RANGE',['STD','1/2','1/4','OFF'],'Range of the M.PED knob.'],['VR DISP',['ON','OFF'],'Shows the value when you turn DNR or DEHAZE. It does not work for M.PED and IRIS.'],['BUZZER',['STD','ATT','OFF'],'Sound of the panel.'],['AVC SELECT',['1-2','1-4'],'Which AVC modes the AVC switch steps through.'],['ADJUST MODE',null,'Teaches the panel the open and closed end of the iris knob.'],['USER MODE',['COMP','BSIC'],'COMP gives all functions. BASIC (shown as BSIC) leaves functions out of the lists for F1, F2 and the rotary switch.'],['RAM CLR',['MENU','ALL'],'The manual lists the choices MENU and ALL, but does not explain them.'],['EXIT',null,'Leaves the panel configuration.']];}
const RT=RM71_ROT,OP=o=>o.length>25?'OFF, x1.1 to x10.0 in steps of 0.1':o.join(', ');
window.RM71_TABS=()=>[
{n:'Rotary functions',p:[12,13],what:'Turn the PUSH knob to choose a function in the upper display. Press it, and the lower display flashes. Turn to change the value and press again to finish.',items:RT.map(([n,l,o,s,w,b,f],i)=>({n,at:'Upper display: '+l,what:w+(b?' Not in the BASIC mode.':''),opts:OP(o)+(f?'. Standard: '+s:''),p:b?[13,19]:[13],go:'r'+i}))},
{n:'F1, F2 and F3',p:[8,9],what:'Hold KNOB FREE and F1, F2 or F3 for about 2 seconds. Choose the function with the PUSH knob and press the knob to finish.',items:RM71_F.map(([n,d,b,w],i)=>({n,at:'Lower display: '+d,what:(w||'')+(b?' Not in the BASIC mode.':''),p:b?[9,18]:[9],go:'f'+i}))},
{n:'Panel configuration',p:[15,16],what:'Settings of the panel itself. Hold the PUSH knob and KNOB FREE for about 2 seconds. The panel first shows its version number and checksum.',items:RM71_CFG.map(([n,o,w],i)=>({n,at:'',what:w,opts:o?o.join(', ')+'. Standard: '+o[0]:'',p:n=='ADJUST MODE'?[16,17,18]:n=='USER MODE'?[16,18,19]:[16],go:'c'+i}))},
{n:'Camera menu',p:[11],what:'Works the menu of the camera from this panel.',items:[{n:'MENU, SEL',at:'Both displays',what:'Hold MENU for about 2 seconds. Turn the PUSH knob to move and press it to open or change something. Press MENU again to stop.',p:[11],go:'menu'}]}];
