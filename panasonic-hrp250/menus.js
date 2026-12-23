/* SAVE, LOAD and ROP INF menus of the AK-HRP250, from its Operating Instructions pages 36 to 48. Each line: what the display shows, menu number, name, what it does, page. */
window.HRP250_MENUS=(()=>{const s=(d,no,n,w,x={})=>({d,no,n,w,p:x.p||37,...x}),ld=(...a)=>s(a[0],a[1],a[2],a[3],{p:40}),inf=(d,no,n,w,p,x)=>s(d,no,n,w,{p:[43,p],...x});
const PC=' ROP Setup Software can change it too.',FUT='For later use: it does nothing while the panel works with a studio camera.';
return{
SAVE:{n:'SAVE',p:36,btn:'ND/CC (SAVE)',what:'Saves settings to a memory card.',l:[
 ...[1,2,3,4].map(i=>s('S'+i,'1','Scene file '+i,`Saves scene file ${i} to the card.`,{note:'It always goes to one and the same file, so the next save replaces it.'})),
 s('SC','1','Current scene','Saves the settings in use now as a scene file.',{note:'It always goes to one and the same file, so the next save replaces it.'}),
 s('SA','2','All scene files','Saves all scene files in one go.'),
 ...[1,2,3].map(i=>s('U'+i,'3','User file '+i,`Saves user file ${i} to the card.`,{note:'It always goes to one and the same file, so the next save replaces it.'})),
 s('UA','4','All user files','Saves all user files in one go.'),s('LEA','5','All lens files','Saves the 32 lens files in one go.'),s('Co','6','Connection file','Saves the list of camera connections, for ROP Setup Software.'),s('roP','7','ROP configuration file','Saves the settings of this panel.'),s('S.Fo','8','Format the card','Formats the memory card.',{note:'This wipes the card.'})]},
LOAD:{n:'LOAD',p:39,btn:'M.GAIN/M.PED (LOAD)',what:'Loads settings from a memory card, and updates the software of the panel.',l:[
 ...[1,2,3,4].map(i=>ld('S'+i,'1','Scene file '+i,`Loads the scene file of the card into scene ${i}.`)),ld('SC','1','Current scene','Loads the scene of the card into the scene you have chosen now.'),ld('SA','2','All scene files','Loads all scene files that were saved in one go.'),
 ...[1,2,3].map(i=>ld('U'+i,'3','User file '+i,`Loads the user file of the card into user ${i}.`)),ld('UA','4','All user files','Loads all user files that were saved in one go.'),ld('LEA','5','All lens files','Loads all lens files that were saved in one go.'),ld('Co','6','Connection file','Loads the list of camera connections.'),ld('roP','7','ROP configuration file','Loads the settings of this panel.'),ld('UP','8','Software update','Updates the software of the panel from the card.'),ld('S.Fo','9','Format the card','Formats the memory card.')]},
INF:{n:'ROP INF',p:42,btn:'SHUTTER (ROP INF)',what:'Shows and changes the settings of the panel itself.',l:[
 inf('Cn','1','Camera number','Changes the number of the camera that hangs on the CCU. It needs a connected CCU, else the display shows four dashes.',44,{v:['1'],why:'The manual does not give the range.'}),
 inf('bu','2','Buzzer','The sound when you press something.'+PC,45,{v:['on','oFF'],vn:['sounds','silent']}),
 inf('tLy','3','Tally notification','Passes a tally that comes into the panel on to the camera. '+FUT+PC,45,{v:['on','oFF'],vn:['passed on','not passed on']}),
 inf('tLy.n','4','Camera for the tally','Which camera gets that tally, 1 to 19. '+FUT+PC,45,{v:Array.from({length:19},(_,i)=>String(i+1))}),
 inf('iP','5','IP address','Shows the address of the panel, one part at a time. ROP Setup Software changes it.',46,{v:['192','168','0','130'],show:1,vn:['part 1','part 2','part 3','part 4'],vp:47}),
 inf('Sb','6','Subnet mask','Shows the subnet mask, one part at a time. ROP Setup Software changes it.',46,{v:['255','255','255','0'],show:1,vn:['part 1','part 2','part 3','part 4'],vp:49}),
 inf('dF','7','Default gateway','Shows the gateway, one part at a time. ROP Setup Software changes it.',46,{v:['192','168','0','1'],show:1,vn:['part 1','part 2','part 3','part 4'],vp:49}),
 inf('Port','8','Receive port','Shows the port number. With five figures, turn SELECT to the right for the last four. ROP Setup Software changes it.',46,{v:['4915'],show:1,why:'The manual shows only this first part.'}),
 inf('Addr','9','MAC address','Shows the MAC address of the panel, one part at a time.',46,{v:['0080'],show:1,why:'The other parts differ for each panel. The manual shows only this one.'}),
 inf('int','A','Initialise','Puts the panel back to its first settings, the IP address included: 192.168.0.130.',47,{yn:1}),
 inf('Sno.','b','System version','Shows the software version of the panel, one part at a time.',47,{v:['1.00'],show:1,why:'The manual shows only this first part.'}),
 inf('LEd','C','Brightness of buttons and lamps','A higher value is brighter.'+PC,47,{v:['1'],why:'The manual does not give the highest value.'}),
 inf('7SEG','d','Brightness of the displays','Brightness of the value display and the camera number display. A higher value is brighter.'+PC,47,{v:['1'],why:'The manual does not give the highest value.'}),
 inf('i.cnt','E','Priority of the iris','What happens when your lever and the iris of the camera do not match.'+PC,48,{v:['non','LAn','SEr'],vn:['nothing: move the lever until it matches','over the network the lever decides','over the ROP cable the lever decides']}),
 inf('iriS','F','Range of the iris lever','Teaches the panel the two ends of the lever.',48,{v:['toP','bot'],step:1,vn:['put the lever at OPEN, then press SELECT','put the lever at CLOSE, then press SELECT']})]}}})();
