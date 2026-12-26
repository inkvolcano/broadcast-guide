/* yellobrik OSW 1022: 2x2 optical switch. Pages: 1, 2 = quick reference; 101.. = datasheet */
const LX=(()=>{
const {cc,li,PW,PROG,sig}=LXH;
const pin=t=>t.map((a,i)=>['Pin '+(i+1),a]),SPEC=[['Connector','LC/PC, single-mode'],['Wavelengths','1240 to 1640 nm'],['Loss','0.4 dB normally, 1.0 dB at most'],['Return loss','55 dB normally, 50 dB at least'],['Switching time','0.5 ms normally, 1 ms at most']];
const way={1:['3','4'],2:['4','3'],3:['1','2'],4:['2','1']};
const SW=[{n:'Control 1',on:'The third switch or the software chooses the path.',off:'The GPI inputs choose the path.',l:['DIP/mini-USB','GPI']},
 {n:'Control 2',on:'The software chooses the path over USB.',off:'The third switch chooses the path.',l:['mini USB','DIP']},
 {n:'Path',on:'State 2: 1 to 4 and 2 to 3.',off:'State 1: 1 to 3 and 2 to 4.',l:['STATE 2','STATE 1']},
 {n:'Memory',on:'Latching: a pulse is enough, and the path stays after a power failure.',off:'Non-latching: the path follows the contact of GPI 2.',l:['LATCHING','NON-LATCHING']}];
// path: 2 when state 2
const path=S=>{const x=S.s.x;if(!S.sig('pw'))return S.bit('dip',4)?x.last||1:1;let v;if(!S.bit('dip',1)){if(S.bit('dip',4)){v=S.sig('g1')?1:S.sig('g2')?2:x.last||1}else v=S.sig('g2')?2:1}else v=S.bit('dip',2)?(S.sig('gui')?2:1):S.bit('dip',3)?2:1;x.last=v;return v};
const c=[...[1,2,3,4].map(i=>cc('f'+i,'Fiber connector '+i,String(i),`In State 1 it is joined to ${way[i][0]}, in State 2 to ${way[i][1]}. The light goes straight through; the module does not change it.`,[1,2,101],{spec:SPEC,k:'optical path input output lc',try:[['See the paths','top']]})),
 cc('gpio','GPIO port','GPIO','Two inputs to choose the path and two outputs that tell which path is on.',[2,101],{spec:[['Connector','RJ45'],...pin(['GPO 2A','GPO 2B','GND','GPI 1','GND','GPI 2','GPO 1A','GPO 1B'])],k:'gpi gpo contact closure tally trigger rj45 pinout',try:[['Close an input','sig']]}),
 li('dip','Settings switches','Settings','Four small switches. Lever to the left is the word at the left, to the right the word at the right.',[['First','GPI, or DIP/mini-USB: what chooses the path'],['Second','DIP, or mini USB. Only counts when the first is on the right'],['Third','STATE 1 or STATE 2'],['Fourth','NON-LATCHING or LATCHING']],[2,101],{k:'dip switch latch non latching',try:[['Try the switches','top']]}),
 li('l1','Light for State 1','STATE 1','Green when 1 is joined to 3, and 2 to 4.',[['Green','State 1'],['Off','State 2, or no power']],2,{try:[['Try the lights','top']]}),
 li('l2','Light for State 2','STATE 2','Red when 1 is joined to 4, and 2 to 3.',[['Red','State 2'],['Off','State 1, or no power']],2,{try:[['Try the lights','top']]}),
 LXC.pled(2,{label:'Power',pos:[['Green','Power, with the factory settings'],['Yellow','Power, with other settings'],['Blinking','The software is showing you which module it is (Locate)'],['Off','No power']],try:[['Try the lights','sig']]}),
 LXC.dc('7 to 24 V DC','1 W',[1,2,101]),LXC.tie(2),
 LXC.usb([1,101],{label:'mini USB',what:'Connect a PC or Mac with yelloGUI to choose the path and change the settings.',spec:[['Type','USB Mini B']]}),
 LXC.label(1),LXC.front(1),LXC.case('108 × 90 × 22 mm','125 g',[1,101])];
const sim={op:[2,101],hint:'Click a switch on the print to change it.',x:{last:1},sig:sig(PW,['g1','GPI 1 closed',0],['g2','GPI 2 closed',0],['gui','The software asks for State 2',0],['prog','Settings changed in the software',0],['loc','Locate in the software',0]),dip:[{k:'dip',sw:SW}],
 ledn:{pled:'Power',l1:'State 1',l2:'State 2'},
 leds(S){const p=S.sig('pw'),v=path(S);return{pled:!p?['o','No power']:S.sig('loc')?['y','Locate: this is the module',1]:S.sig('prog')?['y','Other settings than from the factory']:['g','Factory settings'],l1:p&&v==1?['g','1 to 3 and 2 to 4']:['o','Off'],l2:p&&v==2?['r','1 to 4 and 2 to 3']:['o','Off']}},
 out(S){const v=path(S);return[['Light path',v==1?'1 to 3 and 2 to 4 (State 1)':'1 to 4 and 2 to 3 (State 2)'],['Chosen by',!S.bit('dip',1)?'GPI inputs':S.bit('dip',2)?'Software over USB':'Third switch'],['After a power failure',S.bit('dip',4)?'The path stays as it is':'State 1 while the power is off']]},
 prac:[['Choose State 2 with the switches on the module',[2],[['First switch: DIP/mini-USB',S=>S.bit('dip',1)],['Second switch: DIP',S=>!S.bit('dip',2)],['Third switch: STATE 2',S=>S.bit('dip',3)]]],['Switch with a contact and keep the path',[2],[['First switch: GPI',S=>!S.bit('dip',1)],['Fourth switch: LATCHING',S=>S.bit('dip',4)],['Close GPI 2',S=>S.sig('g2')]]]]};
const W=106,front=LXF.mid(W,0,{lines:[['Power LED Status',2,17.2,1.6,{m:15}],['GREEN: Power on /',2,14.9,1.5,{m:15}],['settings = factory settings',2,13,1.5,{w:400,m:17}],['YELLOW: Power on /',2,10.7,1.5,{m:15}],['settings ≠ factory settings',2,8.8,1.5,{w:400,m:17}],['Blink: Locate function',2,6.5,1.5,{w:400,m:15}],['Made in Germany',2,2.4,2.1,{m:19}]],s:[[22.5,9.5],[80,9.5]],t:28.5,tw:46,bx:41,bw:34,ty:9.2,by:1.6,bh:4.2});
return{title:'yellobrik OSW 1022',example:'switch between two fibers',modelNote:'The four fiber connectors, GPIO and USB are on the right side, power on the left.',
intro:'Optical switch with four fiber connectors and two paths. It joins the fibers in pairs and swaps them on command, for example when a line fails.',
simTitle:'Paths, switches and lights',simIntro:'Set the switches and contacts and see which fibers are joined. The model above moves with it.',
models:[{id:'osw1022',n:'OSW 1022',doc:{qr:'2025/01/OSW1022_QR_R02.pdf',qn:'R02',ds:'2025/01/OSW1022_DS_rev02.pdf'},
 brik:{top:'osw1022',name:'OSW 1022',H:21.8,tie:[2.9,81.7],led:[['l1',41.04,55.1,'g'],['l2',64.7,55.1,'o'],['pled',9.07,69,'g']],dip:[['dip',52.61,77.9,7.4,11.4,4,'0000','r']],
  L:[['dc','dc',78.2,12.9]],R:[['rj45','gpio',14.9,13.6],['usb','usb',29.7,8],['lcf','case',70.1,9.4,{w:34}],...[4,3,2,1].map((i,k)=>['lc','f'+i,60.2+6.6*k,9.4,{n:1,L:9}])],front},
 c,sim,tabs:[{n:'Switches',p:2,items:SW.map((s,i)=>({n:['First switch','Second switch','Third switch','Fourth switch'][i],what:'Lever left: '+s.off+' Lever right: '+s.on,opts:s.l.slice().reverse().join(' or '),p:2,go:'sw|dip|'+(i+1)}))}],
 tasks:[
  T('Swap to a spare line when a fiber fails','emergency, backup, redundancy, changeover',[2,102],['f1','f2','f3','f4'],'top','Connect the fibers as in the example of the datasheet: the two lines on 1 and 2, the two receivers on 3 and 4.','In State 1 the light goes from 1 to 3 and from 2 to 4.','Switch to State 2. Now 1 goes to 4 and 2 goes to 3.'),
  T('Switch with the switches on the module','local, manual',2,['dip'],'task|0','Move the first switch to DIP/mini-USB and the second to DIP.','Choose the path with the third switch.'),
  T('Switch from another device','gpi, contact, automation, remote',2,['gpio','dip'],'task|1','Move the first switch to GPI.','With LATCHING, a pulse on GPI 1 gives State 1 and a pulse on GPI 2 gives State 2.','With NON-LATCHING, State 2 is on as long as GPI 2 is closed.'),
  T('Switch with a computer','usb, software, yellogui',[2,101],['usb','dip'],'sw|dip|2','Move the first switch to DIP/mini-USB and the second to mini USB.','Connect the computer and choose the path in yelloGUI.'),
  T('Keep the path when the power fails','latching, power loss',[2,101],['dip'],'sw|dip|4','Move the fourth switch to LATCHING. The path then stays as it is.','With NON-LATCHING the module goes to State 1 when the power fails.'),
  T('See which path is on','status, tally',[2,101],['l1','l2','gpio'],'top','Look at the lights: green is State 1, red is State 2.','The two GPO outputs of the GPIO port tell it to another device.'),
  LXD.tie(2),LXD.mount(2)],
 unsure:['The long side at the back and the underside: no picture shows them.','The names of the maker on the top are written in a plain font.','The levers stand to the left, as in the pictures of the maker. The papers do not say how the module leaves the factory.'],
 gaps:['An older product photo prints the pins of the GPIO port the other way round, with 8 at the top. The guide follows the newer pictures.','The papers do not say what voltage or current the GPO outputs can switch.','The papers do not say what happens when both GPI inputs are closed.']}]}})();
