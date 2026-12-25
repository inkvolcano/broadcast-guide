/* The switches of the Sirius 600 control module: [id, name, off, on, what, page]. Used by the setting list and by menu.html. */
const SIRIUS_SW2=[
['s1','1: Master or slave','SLAVE','MASTER','With two control cards: one is Master and the other Slave. The Master starts first and becomes the active one.'],
['s2','2: P clock select','10 MHz','20 MHz','The slow speed is only for finding faults.'],
['s3','3: System run mode','NORMAL','TEST','TEST is a special mode for Snell itself.'],
['s4','4: RS232 port speed','Lower speed','38400','Speed of the port for the PC editor. The editor finds the speed by itself. Only change it if the PC has trouble with 38400.'],
['s5','5: Default trigger select','625','525','The reference that the fixed database uses for each source.'],
['s6','6: Reconfigure','MANUAL','AUTO','AUTO: the module looks up all cards at each start or reset. MANUAL: it keeps the setup from its memory. Use AUTO while you build, then MANUAL.'],
['s7','7: Database type','FIXED','CONFIGURE','FIXED: the built-in database. CONFIGURE: your own, made with the Nebula editor.'],
['s8','8: Control mode','GENERAL SWITCHER','PANELS','With the fixed database: what the RS485 ports are for. PANELS: control panels and displays. GENERAL SWITCHER: an outside control system.']];
const SIRIUS_DIP=[
['d1','1: Master or slave','Slave','Master','Must match switch 1 of SW2.'],
['d2','2: Interface module','Without processor board (2431/3/5)','With processor board (2430/2/4)','The table on page 58 gives ON as "2430/2/4 (with 2431/3/5)" and OFF as "2430/2/4 (without 2431/3/5)".'],
['d3','3: Frame type','See 3 and 4 together','See 3 and 4 together','Works together with switch 4.'],
['d4','4: Frame type','See 3 and 4 together','See 3 and 4 together','Works together with switch 3.'],
['d8','8: Frame size for monitoring','Sirius 620 (7U)','Sirius 610 (4U)','Only tells SNMP monitoring which frame this is.']];
const SIRIUS_34={'11':'All systems with square levels','01':'Sirius 610 with levels that are not square','10':'Combined AES in a Sirius 610 (4999 cards)','00':'Unbalanced 64 x 64 AES in a Sirius 610 (one 4911 crosspoint card)'};
SIRIUS_DIP[1][2]='Without 2431/3/5';SIRIUS_DIP[1][3]='With 2431/3/5';SIRIUS_DIP[1][4]='Tells if the system also has interface modules (2431/3/5).';
const SIRIUS_MENUS={title:'Switches of the control module',intro:'A router like this has no menu. These switches set it up. Turn them here to see what each position means. The copy starts with every switch off, which is not a recommended setup.',frame:'menu.html',tabs:[
{n:'SW2',p:[53],what:'Eight switches on the processor board. Off is the first option, on is the second.',items:SIRIUS_SW2.map(([go,n,a,b,what])=>({n,what,opts:'OFF: '+(go=='s4'?'the lower speed':a)+', ON: '+b,p:go=='s6'?[53,54]:[53],go}))},
{n:'Configuration switches',p:[57,58],what:'On the carrier card. 5, 6 and 7 are not used.',items:SIRIUS_DIP.map(([go,n,a,b,what])=>({n,what:go=='d3'||go=='d4'?what+' '+Object.entries(SIRIUS_34).map(([k,v])=>(k[0]=='1'?'ON':'OFF')+' and '+(k[1]=='1'?'ON':'OFF')+': '+v).join('. ')+'.':what,opts:go=='d3'||go=='d4'?'ON, OFF':'OFF: '+a+', ON: '+b,p:go=='d8'?[57,58]:[58],go}))},
{n:'Level switches',p:[60,61],what:'Eight rotary switches with 16 positions, 0 to F.',items:[
 {n:'A to H: level of each block',what:'Position 0 is level 1, and 7 is level 8. Each switch covers 16 inputs and outputs, or 32 in a Sirius 630. A is the first block.',opts:'0 to 7',p:[60],go:'lv'},
 {n:'Sirius 610, square',what:'Works as in the Sirius 620. Leave E to H at 0.',opts:'0 to 7 on A to D',p:[60],go:'lv4'},
 {n:'Sirius 610, not square',what:'Each switch covers two card slots. A is the two slots at the far right before the monitoring card, H the two at the far left. Positions 0 to 7 mark output cards and 8 to F input cards. An unused switch must be on an input position, not on 0.',opts:'0 to F',p:[60,61,62],go:'lvn'}]},
{n:'Jumpers',p:[59],what:'Set both control cards the same.',items:[
 {n:'PL5 and PL6',what:'NETWORK: the Ethernet port works and RS485 port 2 is off. RS485: port 2 works and Ethernet is off.',opts:'NETWORK, RS485',p:[59],go:'j5'},
 {n:'PL7',what:'Sets serial port 3 to an unbalanced or a balanced connection.',opts:'RS232, RS485',p:[59],go:'j7'}]}]};
