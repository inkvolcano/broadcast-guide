/* DashBoard settings of the Ethernet switch cards, as text for ross-og-shared/ogdb.js. Every row comes from the menu tables in the manual of the card; the page number is behind the @. */
const OGCARDS={};
{
const {ONLY,G,R,A,up,bank}=OGC,sum=(...a)=>a.flat(9).filter(Boolean).join('\n');
/* rj = number of RJ45 ports, fb = number of fiber ports. The lights PORT 6, 5 and 4 belong to the fibers */
function eth(id,rj,fb,P){
 const J=Array.from({length:rj},(_,i)=>i+1),F=Array.from({length:fb},(_,i)=>i+1),ports=[...J.map(n=>['r'+n,'RJ45 '+n,n]),...F.map(n=>['f'+n,'Fiber '+n,7-n])],all=[...ports,['in','Internal',7]];
 const L=(k,n,what,al)=>`${n} Link Status | ro | ls${k} | ${what} | OK: the link works; Suppressed Alarm: there is a fault, but its alarm is off; Link Failure: the link does not work | @${P.sig}`,Q=(k,n)=>`${n} Rate | ro | ra${k} | Speed of the port. | N/A: the link has failed; No Link: the link is not valid | @${P.rate}`;
 const stat=(k,n,t)=>`${n} | ro | ${all.map(()=>k).join(',')} | ${t} | @${P.stats}`,chk=(k,n,c)=>`${n} >> ${c}`;
 OGCARDS[id]={id,name:id,skin:'old',
  sig:[...J.map(n=>({k:'r'+n,n:'RJ45 '+n,o:[['1G','Link, 1 Gbps'],['100','Link, 100 Mbps'],['10','Link, 10 Mbps'],['no','No link']]})),...F.map(n=>({k:'f'+n,n:'Fiber '+n,o:[['1G','Link, 1 Gbps'],['low','Too little light comes in'],['no','No signal'],['mod','No fiber module found']]})),{k:'in',n:'Link to the frame',o:[['1G','Link, 1 Gbps'],['no','No link']]}],
  st:sum(`#sig Signal @${P.sig} State of every port.`,'== Ports',all.map(([k,n])=>L(k,n,k=='in'?'Link to the network card in the frame.':'Shows if the link on this port works.')),'--',all.map(([k,n])=>Q(k,n)),F.map(n=>[`== Fiber ${n}`,
   `Fiber ${n} Optical Module Status | ro | om${n} | State of the fiber module. | OK: the card and all light signals are good; No Signal: no good light signal comes in; Temp High: too warm; Temp Low: too cold; Rx Power High: the receiver reads too much power; Rx Power Low: the receiver reads too little power; Tx Power High: the transmitter reads too much power; Tx Power Low: the transmitter reads too little power; Not Detected: the switch does not see the module | @${P.opt}`,
   ...[['Optical Tx Power (dBm)','How much light goes out. Can be 3 dBm off.'],['Optical Tx Wavelength (nm)','The color of the light that goes out.'],['Optical Rx Power (dBm)','Power of the receiver. Can be 3 dBm off.'],['Optical Module Temperature (C)','Temperature inside the module.']].map(([a,b])=>`Fiber ${n} ${a} | ro | only | ${b} | @${P.opt}`)]),
  `#hw Hardware @${P.hw} Measured values of the card itself.
HW Status | ro | hwst | State of the hardware and the rear module. | OK: all is well; FPGA load invalid: a fault that the manual does not explain further; Incomp I/O Module: the rear module does not fit this card; Current out of spec: the card uses too much or too little current; Internal Error: a fault in the card${fb?'; SFP Temp Low: a fiber module is too cold; SFP Temp High: a fiber module is too warm; SFP Power High: the power of a fiber module is too high; SFP Power Low: the power of a fiber module is too low; SFP Tx Fault: the transmitter of a fiber module has a fault; SFP Not Detected: the card does not see a fiber module':''} | @${P.hw}
Voltage (mV) | ro | only | Supply voltage. | @${P.hw}
Current (mA) | ro | only | How much current the card uses. | @${P.hw}
CPU headroom | ro | only | Processing power that is still free. | @${P.hw}
RAM available | ro | only | Working memory of the card. | @${P.hw}`,up(P.hw),bank(P.hw),
  `#prod Product @${P.hw} Tells which card this is.
Product | ro | product | The model of the card. | @${P.hw}
Supplier | ro | supplier | The maker. | @${P.hw}
Board Rev | ro | only | Version of the circuit board. | @${P.hw}
Board S/N | ro | only | Serial number of the card. | @${P.hw}
Rear Module | ro | rear | The rear module that the card sees. | Rear Module Mismatch: the rear module is of the kind for another card | @${P.hw}
Software Rev | ro | only | Version of the software on the card. | @${P.hw}
#stats Port Stats @${P.stats} Counts the data packets on every port.
> The numbers only show on a real card.
|| ${all.map(p=>p[1]).join(' | ')}`,stat('no','RX Packets','Good packets that came in.'),stat('no','RX Errors','Packets that came in with an error.'),stat('no','RX Dropped','Good packets that came in, but were thrown away, for example because the card was too busy.'),stat('no','TX Packets','Good packets that went out.'),stat('no','TX Dropped','Packets that should go out, but were thrown away.'),stat('no','TX Collisions','Collisions while sending.'),
  `== Refresh Rate
Refresh Rate | ro | ref | How often the numbers on this tab are read again. | Disabled: this is off, the factory value | @${P.stats}`),
  ct:sum(`#set Setup @${P.set} Which ports are on, and which ports belong together. Talk to your network manager before you connect the card.
Enable Trunking | chk | tr | Lets ports work together as one fast link. | On: the trunk groups work; Off: the trunk groups do nothing | @${P.set}
== Trunking
|| Trunk 1 | Trunk 2`,ports.map(([k,n],i)=>[1,2].map(t=>`${i?'&':''}${n} >> Trunk ${t} | chk | t${t}${k} | Puts the port in trunk group ${t}. A trunk makes one link out of up to four ports. | On: the port is in the group; Off: the port is not in the group | @${P.set}`)),
  '== VLAN\n|| VLAN 1 | VLAN 2 | VLAN 3',all.map(([k,n],i)=>[1,2,3].map(t=>`${i?'&':''}${n} >> VLAN ${t} | chk${t==1?'*':''} | v${t}${k} | Puts the port in VLAN ${t}. Only ports in the same VLAN can reach each other. A VLAN needs at least two ports. | On: the port is in the VLAN; Off: the port is not in the VLAN | @${P.set}`)),
  '== Port Enables',ports.map(([k,n])=>`${n} | chk* | en${k} | Turns the port on or off, without taking the cable out. | On: the port works; Off: the port is off | @${P.set}`),'--',OGC.reset(P.set).replace('Factory Defaults','Factory Default'),
  `#al Alarm Enable @${P.al} Which problems the status tabs report.
== Switch`,J.map(n=>`RJ45 ${n} Link fails | chk* | ar${n} | Warns when this port has no link. | On: Link Status reports it; Off: no alarm | @${P.al}`),F.map(n=>`Fiber ${n} Link fails | chk* | af${n} | Warns when this fiber port has no link. | On: Link Status reports it; Off: no alarm | @${P.al}`),
  `Internal Link Fails | chk* | ain | Warns when the link to the frame does not work. | On: Internal Link Status reports it; Off: no alarm | @${P.al}
Incompatible Rear Module | chk* | arm | Warns when the wrong rear module is fitted. | On: HW Status reports it; Off: no alarm | @${P.al}`,
  F.map(n=>[`== Fiber ${n}`,`Fiber ${n} Abnormal Temperature | chk* | at${n} | Warns when the fiber module is too warm or too cold. | On: the alarm works; Off: no alarm | @${P.al}`,`Enable Fiber ${n} Power Monitoring | chk* | pm${n} | Turns on the four power alarms below it. | On: you can choose the four alarms; Off: the four alarms are off and locked | @${P.al}`,
   ...[['TX Power High','th','there is too much power in the transmitter'],['TX Power Low','tl','there is too little power in the transmitter'],['RX Power High','rh','there is too much power in the receiver'],['RX Power Low','rl','there is too little power in the receiver']].map(([a,b,c],i)=>`Fiber ${n} ${a} | chk* | ${b}${n} | Warns when ${c}. | On: the alarm works; Off: no alarm | @${i?P.al2:P.al}`)])),
  lock:(S,k)=>{const m=k.match(/^(th|tl|rh|rl)(\d)$/);return !!m&&!S.c['pm'+m[2]]},lockText:()=>'These alarms are locked. Turn on Power Monitoring for this fiber first.',
  calc(S){const s=S.s,c=S.c,v={only:ONLY,no:'-',hwst:['ok','OK'],rear:ONLY,ref:'Disabled'},leds={pwr:G},say=[];let al=null;
   for(const [k,n,p] of all){const x=s[k],off=k!='in'&&!c['en'+k],bad=x=='no'||x=='mod',on=k=='in'?c.ain:k[0]=='r'?c['ar'+k[1]]:c['af'+k[1]];
    if(off){v['ls'+k]=ONLY;v['ra'+k]=ONLY;say.push(`${n} is turned off. The manual does not say what the lights and the status show then.`);continue}
    v['ls'+k]=!bad?['ok','OK']:on?['err','Link Failure']:['ok','Suppressed Alarm'];if(bad&&on)al??=['err','Link Failure'];v['ra'+k]=bad?'No Link':x=='100'?'100 Mbps':x=='10'?'10 Mbps':'1 Gbps';
    if(!bad){leds['p'+p+2]=G;if(x!='10')leds['p'+p+1]=x=='100'?A:G}}
   F.forEach(n=>{const x=s['f'+n],w=c['pm'+n]&&c['rl'+n];v['om'+n]=x=='1G'?['ok','OK']:x=='no'?['err','No Signal']:x=='mod'?['err','Not Detected']:w?['err','Rx Power Low']:['ok','OK'];if(v['om'+n][0]=='err'){al??=v['om'+n]}if(x=='1G')leds['sfp'+n]=G;if(x=='low')say.push(`Fiber ${n}: too little light. Clean the connector, or use a card with more light.`)});
   for(const t of [1,2,3]){const m=all.filter(p=>c['v'+t+p[0]]);if(m.length==1)say.push(`VLAN ${t} has only one port. ${m[0][1]} cannot reach another port in it.`)}
   if(!all.some(p=>[1,2,3].some(t=>c['v'+t+p[0]])))say.push('No port is in a VLAN. The card needs at least one VLAN to work as a switch.');
   const tr=[1,2].map(t=>ports.filter(p=>c['t'+t+p[0]]));tr.forEach((m,i)=>{if(m.length>4)say.push(`Trunk ${i+1} has ${m.length} ports. A trunk group can have up to four.`);else if(m.length>1&&c.tr)say.push(`${m.map(p=>p[1]).join(', ')} now work as one link in trunk ${i+1}. Set the device at the other end in the same way.`)});if(tr.some(m=>m.length)&&!c.tr)say.push('Trunking is still off. Turn on Enable Trunking.');
   return {v,leds,al,say}}}}
eth('CES-8940',4,0,{sig:38,rate:38,hw:39,stats:40,set:41,al:42,al2:42});
const P={sig:82,rate:[82,83],opt:83,hw:84,stats:85,set:86,al:87,al2:88};
for(const [id,r,f] of [['FES-6941',4,1],['FES-6942',4,1],['FED-6943',4,2],['FED-6944',3,2],['FET-6945',3,3],['FET-6946',3,3]])eth(id,r,f,P);
}
