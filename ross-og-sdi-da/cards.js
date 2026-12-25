/* DashBoard settings of the 13 cards in this guide, as text for ross-og-shared/ogdb.js. Every row comes from the menu tables in the manual of that card; the page number is behind the @. */
const OGCARDS={};
{
const {ONLY,G,R,A,perm,perms,reset,hard,up,bank,prod}=OGC,sum=(...a)=>a.filter(Boolean).join('\n'),AB=['A','B','C','D','E'];
const worst=l=>l.find(x=>x[0]=='err')||l.find(x=>x[0]=='warn');
/* ---------------- 12G cards: SRA-8901A, SRA-8901, DRA-8902A, DRA-8902 */
const R12=['125M (MADI)','270M (SD)','1.5G (HD)','3G','6G','12G'],IN12=n=>({k:'in'+n,n:'Signal on input '+n,o:[['No signal','None'],...R12.map(r=>[r,r])]});
function g12(id,{name=id,skin,two,ch,P,daughter,rearStat,lens='No input detected'}){
 const ins=two?['A','B']:['A'],cs=Object.keys(ch),nm=ins.map(i=>'Input '+i),cn=cs.map(c=>'Channel '+c),mute=Math.max(...cs.map(c=>ch[c].length));
 const inS='No signal: nothing usable comes in; Signal Not Locked: there is a signal, but the card cannot lock to it';
 OGCARDS[id]={id,name,skin,sig:[...ins.map((i,j)=>({...IN12(i),d:j?'No signal':'3G'}))],
 st:sum(`#sig Signal @${P.sig} What comes in and what goes out. Red means alarm.
== Input Status`,...ins.map(i=>`Input ${i} | ro | in${i} | Data rate of the signal on input ${i}. | ${inS} | @${P.sig[0]}`),'== Cable Length',...ins.map(i=>`Input ${i} | ro | len${i} | Estimated length of the cable on this input, for Belden 1694A cable. | N/A: no usable signal on this input${lens?'; '+lens+': there is no usable signal clock':''} | @${P.sig[0]}`),'== Output Status',
  ...cs.map(c=>`Channel ${c} | ro | out${c} | State of the outputs in this channel. | OK: the outputs carry a valid signal; ${two?'Auto Failover: the input was lost and the card took the other one; Force Failover: somebody pressed Force Failover; ':''}No Signal: nothing goes out; Signal Not Locked: there is a signal, but it is not locked | @${P.out||P.sig[0]}`),
  prod(P.prod,'',daughter?`== Daughter Boards\n${daughter.map((d,i)=>`${i+1} | ro | dau${i+1} | Shows if there is a daughter card in this position. | 6 Output: a card that adds six outputs; None: no card | @${P.prod}`).join('\n')}`:rearStat?`Rear Module | ro | rearname | The rear module that the card sees. | No Rear Module: the card sees none | @${P.rearst||P.prod}\nRear Module Status | ro | rearst | Shows if the rear module fits this card. | OK: supported; Incompatible Rear Module: this card does not support it (yellow); No Rear Module: no contact with a rear module (red) | @${P.rearst||P.prod}`:''),
  hard(P.hw),bank(P.hw),up(P.hw)),
 ct:sum(`#set Setup @${P.set} Data rate${two?', input choice, failover':''} and mute.`,two?'|| Input A | Input B':'== Input A',`Input Status | ro | ${ins.map(i=>'in'+i).join(',')} | The same status as on the Signal tab. | @${P.set[0]}`,
  `Reclocker Data Rate | sel Auto*, ${R12.join(', ')} | ${ins.map(i=>'rate'+i).join(',')} | The data rate that the card cleans up and passes on. | Auto: the card finds the rate itself; 125M (MADI): 125 Mbps. Needed for MADI, Auto is not allowed then; 270M (SD): only 270 Mbps; 1.5G (HD): only 1.485 Gbps; 3G: only 2.97 Gbps; 6G: only 5.94 Gbps; 12G: only 11.88 Gbps | @${P.rate}`,'--',
  two&&`== Outputs\n|| ${cn.join(' | ')}\nOutputs | ro | ${cs.map(c=>'map'+c).join(',')} | The outputs that belong to each channel. | @${P.asg}\nInput Select | sel Input A~, Input B | ${cs.map(c=>'sel'+c).join(',')} | The main source of the channel. All its outputs carry this signal. | Input A: the connector INPUT A; Input B: the connector INPUT B | @${P.asg}\nLoss of Input Failover | chk ? | ${cs.map(c=>'fo'+c).join(',')} | Takes the other input when the main one is lost. | On: the card changes to the other input, and back when the main input is stable again; Off: the card stays on the chosen input | @${P.fo}\nForce Failover | flip Normal*, Forced | ${cs.map(c=>'ff'+c).join(',')} | Sends the other input out at once, even when the main one is good. Press again to go back. | Normal: the main input is in use; Forced: the other input is in use, and the button is red | @${P.ff}\n--`,
  '== Mute Outputs\n> NOTE: For optimal performance mute unused outputs, or terminate externally. Channels with no signal are automatically muted.',
  ...(cs.length==1&&!P.split?[`|| ${ch.A.map(n=>'Output '+n).join(' | ')}\nChannel A | chk | ${ch.A.map(n=>'m'+n).join(',')} | Turns off an output that you do not use. A 75 ohm end cap on the output is just as good. | On: the output is off; Off: the output works | @${P.mute}`]:(P.split||cs).map(c=>{const o=(P.splitMap||ch)[c];return `|| ${o.map(n=>'Output '+n).join(' | ')}\nChannel ${c} | chk | ${o.map(n=>'m'+n).join(',')} | Turns off an output that you do not use. A 75 ohm end cap on the output is just as good. | On: the output is off; Off: the output works | @${P.mute}`})),'--',
  perm(P.perm),reset(P.perm),
  `#al Alarms @${P.al} Which problems count as an alarm.`,two?'|| Input A | Input B':'== Input A',`Invalid Signal | chk* | ${ins.map(i=>'ali'+i).join(',')} | Warns when the input has no usable signal. | On: the input status turns red; Off: the status changes, but stays green | @${P.al}`,'--',two?`== Outputs\n|| ${cn.join(' | ')}`:'== Channel A',
  `Invalid Signal | chk* | ${cs.map(c=>'alo'+c).join(',')} | Warns when the outputs have no usable signal. | On: the output status turns red; Off: the status changes, but stays green | @${P.al}`,two&&`Failover | chk* | ${cs.map(c=>'alf'+c).join(',')} | Warns when the channel runs on the other input. | On: the output status turns red; Off: the message stays green | @${P.alf||P.al}`),
 calc(S){const v={only:ONLY,rearname:ONLY,rearst:['ok','OK']},L=[],leds={pwr:G},st={},say=[];if(daughter)daughter.forEach((d,i)=>v['dau'+(i+1)]=d);
  for(const i of ins){const s=S.s['in'+i],r=S.c['rate'+i];st[i]=s=='No signal'?s:r!='Auto'&&r!=s?'Signal Not Locked':'';const d=st[i]&&S.c['ali'+i]?'err':'ok';v['in'+i]=[d,st[i]||s];L.push(v['in'+i]);v['len'+i]=st[i]?'N/A':ONLY;leds['led'+i.toLowerCase()]=st[i]?R:G;if(s=='125M (MADI)'&&r=='Auto')say.push('This is a MADI signal. Set Reclocker Data Rate to 125M (MADI); the manual says that Auto must not be used for MADI.')}
  for(const c of cs){let i=two?S.c['sel'+c].slice(-1):'A',o=i=='A'?'B':'A',m='';if(two){v['map'+c]='Outputs '+ch[c][0]+'-'+ch[c].at(-1);if(S.c['ff'+c]=='Forced'){i=o;m='Force Failover'}else if(S.c['fo'+c]&&st[i]&&!st[o]){i=o;m='Auto Failover'}}
   const b=st[i];v['out'+c]=b?[S.c['alo'+c]?'err':'ok',b=='No signal'?'No Signal':b]:m?[S.c['alf'+c]?'err':'ok',m]:['ok','OK'];L.push(v['out'+c])}
  const w=worst(L);if(w)leds.pwr=A;return {v,leds,al:w,say}}}}
g12('SRA-8901A',{skin:'new',ch:{A:[1,2,3,4,5]},rearStat:1,P:{sig:[30],prod:31,hw:32,set:[33,34],rate:[25,34],mute:[25,26,34],perm:34,al:[26,34]}});
g12('SRA-8901',{name:'SRA-8901-10',skin:'old',ch:{A:[1,2,3,4,5,6,7,8,9,10]},daughter:['6 Output'],lens:'',P:{sig:[28],out:29,prod:29,hw:29,set:[30],rate:[25,30],mute:[25,30],split:['A','B','C'],splitMap:{A:[1,2],B:[3,4],C:[5,6,7,8,9,10]},perm:30,al:[25,26,31]}});
g12('DRA-8902A',{skin:'new',two:1,ch:{A:[1,2],B:[3,4],C:[5,6],D:[7,8],E:[9,10]},rearStat:1,P:{sig:[30],out:[30,31],prod:31,rearst:32,hw:32,set:[33],rate:[23,34],asg:[23,24,34],fo:[24,34],ff:[25,34],mute:[25,34],perm:34,al:[25,26,35],alf:[26,35]}});
g12('DRA-8902',{name:'DRA-8902-16',skin:'old',two:1,ch:{A:[1,2],B:[3,4],C:[5,6,7,8,9,10],D:[11,12,13,14,15,16]},daughter:['6 Output','6 Output'],lens:'',P:{sig:[27],out:28,prod:28,hw:29,set:[29,30],rate:[22,29],asg:[22,30],fo:[22,23,30],ff:[23,30],mute:[23,30],perm:30,al:[23,24,31],alf:[24,31]}});
/* ---------------- SRA-8901-R with bypass relay */
{const O=['Input #1'],on=(n,k,w,a,b,p)=>`${n} | tog ${a}, ${b}* | ${k} | ${w}`;
OGCARDS['SRA-8901-R']={id:'SRA-8901-R',name:'SRA-8901-R',skin:'new',x:{auto:0},sig:[{...IN12('A'),k:'inp',n:'Signal on INPUT',d:'3G'},{...IN12('B'),k:'byp',n:'Signal on BYPASS IN',d:'3G'},{k:'edge',n:'MANUAL BYPASS button on the card',o:[['in','Pressed in (normal)'],['out','Out (bypass)']]},{k:'rt',n:'Last RossTalk command',o:[['','None'],['1','Bypass on (level 1)'],['0','Primary (level 0)']],sh:'rt'}],
 need:{},
 st:sum(`#sig Signal @41 What comes in and what goes out.
== Input Status
Input A | ro | in | Data rate of the signal that is in use. | No signal: nothing comes in, or the frame rate does not match; Signal not locked: the card does not support this signal | @41
== Cable Length
Input A | ro | len | Length of the cable on the input, for Belden 1694B cable. | @41
== Output Status
Protected Output | ro | o1 | What the connector PROTECT 1 sends out. | Primary Input: the signal from INPUT; Bypass Input: the relay is active and sends BYPASS IN through (yellow); Muted: the output is off; Alarm Suppressed: the card does not watch this output | @41`,
 ...[2,3,4].map(n=>`Output ${n} | ro | o${n} | State of output ${n}. | OK: a valid signal; Muted: the output is off, check the input; Alarm Suppressed: the card does not watch this output | @41`),
 prod(42),hard(42),bank(42),up(42),`#net Network @42 The network settings that the card uses now.
Addressing Mode | ro | nmode | How the card got its address. | @42
IP Address | ro | nip | The address of the card. | @42
Subnet Mask | ro | nmask | The mask of the network. | @42
Default Gateway | ro | ngw | The way out of the local network. | @42
MAC Address | ro | only | The hardware address of the card. | @42`),
 ct:`#set Setup @43,44,45 Bypass relay, data rate and mute.
Input Status | ro | in | The same status as on the Signal tab. | @43
Bypass Status | ro | bst | Tells which signal is in use, and why. | Primary: INPUT is in use; Primary - DashBoard Force: chosen with Bypass Mode Primary; Primary - RossTalk Force: chosen over RossTalk; Bypass - Auto Failover: the card switched because INPUT failed; Bypass - User Force: chosen with Bypass Mode Forced; Bypass - RossTalk Force: chosen over RossTalk; Bypass - Card Edge Force: the button on the card is out | @35,43
== Bypass Configuration
Bypass Mode | tog Auto*, Primary, Forced | mode | How the card chooses between INPUT and BYPASS IN. | Auto: changes by itself when the input fails. Choose the reasons under Automatic Bypass Trigger; Primary: stays on INPUT. When that signal is lost, PROTECT is muted; Forced: goes to BYPASS IN at once | @25,43
Card Edge | tog On, Off* | edge | Lets the MANUAL BYPASS button on the card work. | On: the button wins over Bypass Mode; Off: the card ignores the button | @25,44
RossTalk | tog On, Off* | rt | Lets other devices switch the bypass over the network. | On: RossTalk commands work; Off: no control over RossTalk | @25,33,44
Auto Return | tog Yes, No* | ret | Goes back to INPUT by itself when that signal is good again. | Yes: goes back after the Auto Return Holdoff; No: stays on bypass until you press Bypass Reset | @26,44
Bypass Reset | btn Reset | breset | Ends a bypass that came from Auto or from RossTalk. It goes back to INPUT if that signal is good. | @26,44
== Automatic Bypass Trigger
Loss of Signal | tog Yes, No* | los | Switches to bypass when INPUT has no signal. Only in Bypass Mode Auto. | @26,44
Loss of Lock | tog Yes, No* | lol | Switches to bypass when the card cannot lock to the signal, or when the signal has another rate than Reclocker Data Rate. | @26,44
Failover Holdoff (ms) | num 10..1000 =100 10 | hold | How long the fault must last before the card switches. 10 is very sensitive, 1000 the least. | @26,44
Auto Return Holdoff (ms) | num 10..5000 =100 10 | rhold | How long the input must be good before the card goes back. A higher value stops the relay from clattering on a noisy signal. | @26,44
== Output Configuration
Reclocker Data Rate | sel Auto*, ${R12.join(', ')} | rate | The data rate that the card cleans up. Set it to the rate of the input, or leave it on Auto. | Auto: the card finds the rate itself; 125M (MADI): needed for MADI signals; 270M (SD): 270 Mbps; 1.5G (HD): 1.485 Gbps; 3G: 2.97 Gbps; 6G: 5.94 Gbps; 12G: 11.88 Gbps | @29,44,45
|| Out 1 | Out 2 | Out 3 | Out 4
Output Mute | tog Yes, No* | m1,m2,m3,m4 | Turns off an output that you do not use. | Yes: the output is off; No: the output works | @31,45
> NOTE: For optimal performance mute unused outputs, or terminate externally. Channels with no signal are automatically muted.
--
${perm(45)}
${reset(45)}
#nets Network Setup @45,46 The network address of the card. It needs one for RossTalk.
== Current Network Settings
Addressing Mode | ro | nmode | How the card got its address. | Static: typed in by a person; DHCP: given by a server on the network | @45
IP Address | ro | nip | The address in use. | @45
Subnet Mask | ro | nmask | The mask in use. | @45
Default Gateway | ro | ngw | The way out of the local network. | @45
== Configure Network Settings
Selecting Addressing Mode | sel Static, DHCP~ | cmode | Where the address comes from. | Static: you type the address yourself; DHCP: a server on the network gives the address | @23,45
Type IP Address | txt | cip | The new address, for Static. | @23,45
Type Subnet Mask | txt | cmask | The new mask, for Static. | @23,46
Type Default Gateway | txt | cgw | The new gateway, for Static. | @23,46
Apply | btn Apply | napply | Saves the new settings. | @23,46
Cancel | btn Cancel | ncancel | Forgets what you typed. | @46
#rt RossTalk Setup @46 Control from another device over the network.
== RossTalk Server
Enable | chk ? | rten | Lets the card talk to other devices with RossTalk. | On: the card listens for commands; Off: no RossTalk | @33,46
TCP Port | num 1..65535 =7788 | port | The port where the card listens. Set the same number in the other device. The manual gives no range; 1 to 65535 are the usual limits of a port number. | @33,46
Sessions | ro | sess | How many RossTalk connections there are. The most is 7. | @46
#al Alarms @46 Which alarms the card gives.
== Input A
Suppress Alarm | chk | sai | Stops the alarm for the input. | On: the card does not watch the input; Off: the card warns when the input is lost or not supported | @27,46
== Outputs
Suppress Alarm | chk | sao | Stops the alarm for all outputs. | On: the card does not watch the outputs; Off: the card warns when an output has no signal | @31,46`,
 acts:{breset(S){S.x.auto=0;S.s.rt='';return 'Bypass Reset ends an automatic bypass or a RossTalk bypass. If INPUT is good, the card goes back to it.'},napply(S){S.x.net=S.c.cmode=='DHCP'?['DHCP']:['Static',S.c.cip,S.c.cmask,S.c.cgw];return S.c.cmode=='DHCP'?'The card now asks a server on the network for an address.':'Saved. The new address is in use.'},ncancel(S){S.c.cmode='DHCP';S.c.cip=S.c.cmask=S.c.cgw='';return 'The changes are forgotten.'}},
 calc(S){const c=S.c,s=S.s,f=x=>x=='No signal'?x:c.rate!='Auto'&&c.rate!=x?'Signal not locked':'',bad=f(s.inp),trig=bad=='No signal'&&c.los=='Yes'||bad=='Signal not locked'&&c.lol=='Yes';
  if(c.mode!='Auto')S.x.auto=0;else if(trig)S.x.auto=1;else if(!bad&&c.ret=='Yes')S.x.auto=0;
  let b=0,t='Primary';if(c.edge=='On'&&s.edge=='out'){b=1;t='Bypass - Card Edge Force'}else if(c.rt=='On'&&s.rt){b=s.rt=='1';t=b?'Bypass - RossTalk Force':'Primary - RossTalk Force'}else if(c.mode=='Forced'){b=1;t='Bypass - User Force'}else if(c.mode=='Primary')t='Primary - DashBoard Force';else if(S.x.auto){b=1;t='Bypass - Auto Failover'}
  const v={only:ONLY,bst:t,len:ONLY},sup=c.sao;v.in=[bad&&!c.sai?'err':'ok',bad||s.inp];if(bad)v.len=ONLY;const mu=n=>c['m'+n]=='Yes';
  v.o1=b?['warn','Bypass Input']:sup?['ok','Alarm Suppressed']:bad||mu(1)?['ok','Muted']:['ok','Primary Input'];for(const n of [2,3,4])v['o'+n]=sup?['ok','Alarm Suppressed']:b||bad||mu(n)?['ok','Muted']:['ok','OK'];
  const n=S.x.net;v.nmode=n?n[0]:ONLY;v.nip=n?.[1]||ONLY;v.nmask=n?.[2]||ONLY;v.ngw=n?.[3]||ONLY;v.sess=c.rten?'0 of 7 active':'';
  const al=worst([v.in,v.o1]);return {v,al,leds:{pwr:al?.[0]=='err'?R:G,ledst:bad?R:G,ledrel:b?R:G},out:{sbyp:s.edge=='out'},show:{rt:c.rt=='On'},say:c.edge!='On'&&s.edge=='out'?['The button on the card is out, but Card Edge is Off. So the card ignores it.']:b&&s.byp=='No signal'?['There is no signal on BYPASS IN, so nothing comes out of PROTECT.']:[]}}}}
/* ---------------- 3G cards of the 8800 family */
const S3=[['none','None'],['lt','Below 125 Mbps (SMPTE 310)'],['sd','SD, 270 Mbps'],['hd','HD, 1.485 Gbps'],['3g','3G, 2.97 Gbps']],NM={lt:'<125mB/s signal',sd:'SD signal',hd:'HD signal','3g':'3G signal'},LK={sd:'270',hd:'1.5','3g':'3.0'};
function g3(id,{chs,re,backup={},rears,P,min=''}){const many=chs.length>1,ins=[...new Set([...chs,...Object.values(backup)])],cn=chs.map(c=>'Channel '+c),K=(k,a=chs)=>a.map(c=>k+c).join(','),fo=Object.keys(backup).length,hd=many?`|| ${cn.join(' | ')}`:'== Channel A',nm=many?'Status':'Channel A Status',P2=many?perms:perm,mb=re=='bps';
 const row=(c,n,k,w,e,p)=>`${many?`${n}`:n} | ro | ${k+c} | ${w} | ${e} | @${p}`;
 OGCARDS[id]={id,name:id,skin:'old',sig:[...chs.map((c,i)=>({k:'in'+c,n:many?'Signal on input '+c:'Signal on SDI IN',o:S3,d:'hd'})),...(backup.A=='X'?[{k:'inX',n:'Signal on BACKUP IN',o:S3,d:'none'}]:[]),{k:'rear',n:'Rear module',o:[...Object.entries(rears).map(([k,r])=>[k,r.n]),['bad','One that this card does not support']]}],
 st:sum(`#sig Signal @${P.sig} What comes in and what goes out.`,...chs.flatMap(c=>[many?'== Channel '+c:'== Channel A',
  row(c,nm,'st','Shows if this channel has an input signal.','OK: there is a valid signal; No input: there is no signal. Red with the alarm on, green with the alarm off',P.sig[0]),
  row(c,'Input','i','Kind of signal that comes in.',`No signal: nothing comes in; SD signal: 270 Mbps; HD signal: 1.485 Gbps; 3G signal: 2.97 Gbps; <125mB/s signal: a slow signal such as SMPTE 310; Equalizer bypassed: there is a signal, and Enable Equalizer is off${fo?'; (backup): behind the name means that the signal comes from the backup input':''}`,P.sig[0]),
  row(c,'Output','o','What the outputs do.',re?`Locked: the card passes the signal on at the rate shown; Unlocked (muted): the rate does not fit, so the outputs are off; Reclocker bypassed: the signal passes without being cleaned up; No signal (muted): nothing comes in, so the outputs are off`:'Signal present: the signal goes out; No signal (muted): nothing comes in, so the outputs are off',P.sig.at(-1)==P.sig[0]?P.sig[0]:P.sigo||P.sig[0]),
  row(c,'Input Cable Length (m)','l','Estimated length of the cable, for Belden 1694A and for Belden 1855A cable.','N/A: there is no signal, or Enable Equalizer is off',P.sig.at(-1))]),
  backup.A=='X'&&`{bk}== Backup Input\n{bk}Backup Input | ro | bk | Signal on the BACKUP IN connector. | No signal: nothing comes in; SD signal: 270 Mbps; HD signal: 1.485 Gbps; 3G signal: 2.97 Gbps; Equalizer bypassed: there is a signal, and Enable Equalizer is off | @33`,
  hard(P.hw,1),up(P.hw),bank(P.hw),prod(P.prod,'',`Rear Module | ro | rearname | The rear module that the card sees. | Unknown: the card does not know this rear module | @${P.prod}`)),
 ct:sum(`#set Setup @${P.set} Inputs, ${fo?'failover, ':''}${re?'equalizer and reclocker':'and the equalizer'}.`,P.opt&&`{r302}Channel Options | sel Single Channel (1x16), Dual Channel (2x8)~ | opt | One amplifier or two. | Single Channel (1x16): one input goes to all 16 outputs; Dual Channel (2x8): each input goes to 8 outputs | @${P.opt}\n{r300}Channel Options | sel Single Channel (1x8), Dual Channel (2x4)~ | opt4 | One amplifier or two, with the 8320AR-300 rear module. | Single Channel (1x8): one input goes to all 8 outputs; Dual Channel (2x4): each input goes to 4 outputs | @${P.opt}`,hd,
  `Input BNC | ro | ${K('bi')} | Number of the input connector on the rear module. | N/C: no input in use | @${P.set[0]}\nOutput BNCs | ro | ${K('bo')} | Numbers of the output connectors on the rear module. | N/C: no outputs in this channel | @${P.set[0]}`,
  fo&&`Enable Failover | chk | ${K('fo')} | Takes the backup input when the main input is lost. | On: changes to the backup when that has been stable for 3 seconds, and back when the main input has been stable for 3 seconds; Off: stays on the main input | @${P.fo}`,
  `Enable Equalizer | chk* | ${K('eq')} | Makes up for signal loss in long cables. | On: needed for signals of 125 Mbps and more, such as SDI; Off: needed for signals below 125 Mbps, such as SMPTE 310 | @${P.eq}`,
  re&&`Enable Reclocker | chk* | ${K('re')} | Cleans up the timing of the signal. | On: the card locks to the signal; Off: needed for DVB-ASI and SMPTE 310 signals | @${P.re}\nReclocker Rate | sel Auto*, 270Mbps, 1.5Gbps, 3.0Gbps | ${K('rate')} | The data rate that the reclocker accepts. | Auto: the card finds the rate itself; 270Mbps: only SD; 1.5Gbps: only HD; 3.0Gbps: only 3G | @${P.re}`,'--',P2(P.perm),reset(P.perm),
  `#al Alarms @${P.al} When the card gives an alarm.`,hd,`Alarm on Loss of Input | chk* | ${K('al')} | Warns when the input signal is lost. | On: the status turns red; Off: the status changes, but gives no alarm | @${P.al}`),
 need:{bk:'sig:rear:'+Object.keys(rears)[0],r302:'sig:rear:r302',r300:'sig:rear:r300'},
 calc(S){const v={only:ONLY},L=[],leds={pwr:G},r=rears[S.s.rear],one=P.opt&&/Single/.test(S.s.rear=='r300'?S.c.opt4:S.c.opt),show={bk:!!r?.bk,r302:S.s.rear!='r300',r300:S.s.rear=='r300'},say=[];
  v.hwst=r?['ok','OK']:['err','Incomp Rear Module'];v.rearname=r?r.n:'Unknown';if(!r)L.push(v.hwst);
  for(const c of ins){const s=S.s['in'+c];leds['led'+(c=='X'?'b':c.toLowerCase())]=s=='none'?R:G}if(r&&!r.bk&&backup.A=='X')leds.ledb=R;if(id=='SEA-8803')delete leds.ledb;
  chs.forEach(c=>{const p=one?'A':c,b=one?'B':backup[c],can=b&&(b!='X'||r?.bk),s0=S.s['in'+p],use=s0=='none'&&can&&S.c['fo'+c]&&S.s['in'+b]!='none',s=use?S.s['in'+b]:s0,eq=S.c['eq'+c],rc=S.c['re'+c],rt=S.c['rate'+c];
   v['st'+c]=s=='none'?[S.c['al'+c]?'err':'ok','No input']:['ok','OK'];L.push(v['st'+c]);v['i'+c]=s=='none'?'No signal':!eq?'Equalizer bypassed':NM[s]+(use?' (backup)':'');
   v['o'+c]=s=='none'?'No signal (muted)':!re?'Signal present':!rc?'Reclocker bypassed':LK[s]&&(rt=='Auto'||rt.startsWith(LK[s]))?'Locked - '+LK[s]+(mb?(s=='sd'?'Mbps':'Gbps'):(s=='sd'?'M':'G')):'Unlocked (muted)';
   v['l'+c]=s=='none'||!eq?'N/A':'x (1694A) y (1855A)';if(s=='lt'&&eq)say.push('Signals below 125 Mbps need Enable Equalizer off'+(re?', and SMPTE 310 also needs Enable Reclocker off.':'.'));
   const m=r?.map[one?'one':'two']||r?.map;v['bi'+c]=r?m[c][0]:'N/C';v['bo'+c]=r?m[c][1]:'N/C'});
  if(backup.A=='X'){const s=S.s.inX;v.bk=s=='none'?'No signal':!S.c.eqA?'Equalizer bypassed':NM[s]}const w=worst(L);if(w)leds.pwr=A;
  const c2=one?{sig:null,set:['Channel A-1','Channel A-2'],al:['Channel A-1','Channel A-2']}:{};return {v,leds,al:w,show,say:[...new Set(say)],cols:c2,heads:one?{'Channel A':'Channel A-1','Channel B':'Channel A-2'}:null}}}}
const b=(a,x)=>`BNC ${a}${x?` (backup BNC ${x})`:''}`,h=(a,x)=>`HD-BNC ${a}${x?` (backup HD-BNC ${x})`:''}`;
g3('SRA-8802',{chs:['A'],re:'bps',backup:{A:'X'},rears:{r306:{n:'8320AR-306',bk:1,map:{A:[b(2,1),b('3 4 5 6 7 8 9 10')]}},r300:{n:'8320AR-300',bk:1,map:{A:[b(1,2),b('3 4 5 6 7 8 9 10')]}},r301:{n:'8320AR-301 (split)',map:{A:[ONLY,ONLY]}}},P:{sig:[32,33],hw:34,prod:34,set:[35],fo:[28,35],eq:[29,35],re:[29,35],perm:35,al:[30,36]}});
g3('SEA-8803',{chs:['A'],rears:{r300:{n:'8320AR-300',map:{A:[b(1),b('3 4 5 6 7 8 9 10')]}},r301:{n:'8320AR-301 (split)',map:{A:[ONLY,ONLY]}}},P:{sig:[25],hw:26,prod:26,set:[27],eq:[21,27],perm:27,al:[21,22,27]}});
g3('DRA-8804',{chs:['A','B'],re:1,backup:{A:'B',B:'A'},rears:{r302:{n:'8320AR-302',map:{two:{A:[h(1,2),h('3 5 7 9 11 13 15 17')],B:[h(2,1),h('4 6 8 10 12 14 16 18')]},one:{A:[h(1,2),h('3 5 7 9 11 13 15 17')],B:[h(1,2),h('4 6 8 10 12 14 16 18')]}}},r300:{n:'8320AR-300',map:{two:{A:[b(1,2),b('3 5 7 9')],B:[b(2,1),b('4 6 8 10')]},one:{A:[b(1,2),b('3 5 7 9')],B:[b(1,2),b('4 6 8 10')]}}}},P:{sig:[30,31],hw:31,prod:32,set:[33],opt:[25,33],fo:[25,26,33],eq:[26,33],re:[26,27,33],perm:33,al:[27,34]}});
g3('DEA-8805',{chs:['A','B'],rears:{r302:{n:'8320AR-302',map:{A:[h(1),h('3 5 7 9 11 13 15 17')],B:[h(2),h('4 6 8 10 12 14 16 18')]}},r300:{n:'8320AR-300',map:{A:[b(1),b('3 5 7 9')],B:[b(2),b('4 6 8 10')]}}},P:{sig:[27,28],hw:28,prod:28,set:[29],eq:[23,29],perm:29,al:[23,29]}});
const q4=x=>({A:[h(1,x&&2),h('3 5 7 9')],B:[h(2,x&&1),h('4 6 8 10')],C:[h(17,x&&18),h('11 13 15')],D:[h(18,x&&17),h('12 14 16')]});
g3('QRA-8808',{chs:['A','B','C','D'],re:1,backup:{A:'B',B:'A',C:'D',D:'C'},rears:{r302:{n:'8320AR-302',map:q4(1)}},P:{sig:[23,24],sigo:24,hw:24,prod:25,set:[25],fo:[19,25],eq:[19,25],re:[19,20,25],perm:26,al:[20,26]}});
g3('QEA-8809',{chs:['A','B','C','D'],rears:{r302:{n:'8320AR-302',map:q4(0)}},P:{sig:[23],hw:24,prod:24,set:[24,25],eq:[19,25],perm:25,al:[19,25]}});
/* ---------------- TRA-8206 and TEA-8207 */
const CH=['A','B','C'],S6=[['none','None'],['143','143 Mbps'],['177','177 Mbps'],['270','270 Mbps'],['360','360 Mbps'],['540','540 Mbps'],['1485','1.485 Gbps']];
const oh=(p,nm)=>`#hw Hardware @${p} Measured values of the card itself.
Voltage (mV) | ro | only | Supply voltage. | @${p}
Current (mA) | ro | only | How much current the card uses. | @${p}
Rear Module | ro | only | The rear module that the card sees. | @${p}
CPU Headroom | ro | only | Processing power that is still free. | @${p}
RAM Available | ro | only | Working memory of the card. | @${p}
EE Bank | ro | only | The manual only calls this a storage count. | @${p}`;
{const STEP=['Auto','Bypass','143 MHz','177 MHz','270 MHz','360 MHz','540 MHz','1485 MHz'],
 jo=(n,k,d)=>({k,n,o:[['1.5','A'],['.5','B'],['-.5','C'],['-1.5','Blank (factory use)'],['off','No jumper']],d});
OGCARDS['TRA-8206']={id:'TRA-8206',name:'TRA-8206',skin:'old',x:{},sig:[...CH.map((c,i)=>({k:'in'+c,n:'Signal on input '+c,o:S6,d:i==1?'270':'1485'})),{k:'jp1',n:'Jumper JP1, card control',o:[['-.5','REMOTE'],['.5','LOCAL']],d:'.5'},{k:'jp2',n:'Jumper JP2, loss of signal',o:[['-.5','MUTE'],['.5','NO MUTE']],d:'.5'},jo('Jumper JP3, BNC 2 and 4','jp3','1.5'),jo('Jumper JP4, BNC 3 and 5','jp4','.5'),jo('Jumper JP5, BNC 6, 7 and 8','jp5','-.5'),...CH.map(c=>({k:'b'+c,n:'Rate button, channel '+c,b:'step:'+c}))],
 st:sum(prod(30,'Serial Number'),oh(30),`#sig Signal @31 What comes in.
Signal Status | ro | sst | One line for the whole card. | OK: all channels pass a valid signal; Input Unlocked: the channels in brackets have a wrong signal or a wrong rate setting | @31`,...CH.map(c=>`Input ${c} Status | ro | i${c} | State of input ${c}. | Locked: valid, with the data rate; Bypass: passes without being cleaned up; Not routed: this input goes to no output; No signal: nothing comes in; Unlocked: there is a signal, but the card cannot lock to it; muted: behind the text means that the outputs are off | @31`)),
 ct:`#set Setup @32 Data rates and mute.
${CH.map(c=>`Channel ${c} Input Rate | sel ${STEP.map(s=>s+(s=='Auto'?'*':'')).join(', ')} | rate${c} | The data rate that channel ${c} accepts. The button on the card does the same. | Auto: the card finds the rate itself, but not 177 MHz; Bypass: any rate passes without being cleaned up; a number: only that rate passes, and the card locks to it fastest | @24,32`).join('\n')}
Low Signal | sel Mute, Pass* | low | What to do when the input is too weak or has the wrong rate. | Mute: the outputs go off. Advised when a rate is not on Auto; Pass: the outputs keep working as long as they can | @32
{rem}Edit Permission | sel Unlocked*, Locked | perm | Locks the settings against changes. This one shows when JP1 is on REMOTE. | Unlocked: every setting can be changed; Locked: only this setting can still be changed | @32
{!rem}Edit Permission | ro | lo | With JP1 on LOCAL this reads Local Only, and the settings are read only. | Local Only: the jumpers and buttons on the card decide | @32
Factory Defaults | btn Reset | reset | Puts every setting back at the factory value. | @32
#rout Routing @33 Which input goes to which outputs. A jumper that is off or in the blank position gives input A.
${[['2 & 4','a'],['3 & 5','b'],['6,7,8,10','c']].map(([n,k])=>`Output BNC ${n} | sel Input A*, Input B, Input C | r${k} | The input that these outputs carry. | Input A: the signal of channel A; Input B: the signal of channel B; Input C: the signal of channel C | @33`).join('\n')}
#al Alarms @34 Which inputs the card watches. An input that goes to no output gives no alarm.
${CH.map(c=>`Loss of Input ${c} | sel Ignore, Alarm* | al${c} | Watches input ${c}. | Ignore: a lost signal gives no alarm; Alarm: a lost signal is reported | @34`).join('\n')}`,
 lock:(S,k)=>S.s.jp1!='-.5'&&k!='perm',lockText:S=>S.s.jp1!='-.5'?'Jumper JP1 is on LOCAL, so DashBoard can only show the settings. Put it on REMOTE to change them here.':'',need:{rem:'sig:jp1:-.5','!rem':'sig:jp1:.5'},
 acts:{step(S,c){const i=STEP.indexOf(S.c['rate'+c]);S.c['rate'+c]=STEP[(i+1)%STEP.length];return `Channel ${c} is now on ${S.c['rate'+c]}. The rate button on the card goes to the next rate each time you press it.`},jump(S,a){const [k,v]=a.split('=');S.s[k]=v;return ''}},
 calc(S){const loc=S.s.jp1!='-.5',v={only:ONLY,lo:'Local Only'},jv={'1.5':'A','.5':'B','-.5':'C'},rt=loc?{a:jv[S.s.jp3]||'A',b:jv[S.s.jp4]||'A',c:jv[S.s.jp5]||'A'}:{a:S.c.ra.slice(-1),b:S.c.rb.slice(-1),c:S.c.rc.slice(-1)},mute=loc?S.s.jp2=='-.5':S.c.low=='Mute',leds={pwr:G},bad=[],used=Object.values(rt);
  for(const c of CH){const s=S.s['in'+c],r=S.c['rate'+c],l=c.toLowerCase();let ok=0,t;if(s=='none')t='No signal';else if(r=='Bypass'){t='Bypass';ok=1}else if(r=='Auto'?s!='177':r==s+' MHz'){t=`Locked - ${s} MHz`;ok=1}else t='Unlocked';if(!ok&&mute)t+=' - muted';const ro=used.includes(c);v['i'+c]=ro?t:'Not routed';if(!ok&&ro&&S.c['al'+c]=='Alarm')bad.push(c);
   leds['ok'+l]=ok?G:R;if(r=='Auto')leds['auto'+l]=G;const i=r=='Auto'?(ok?['143','177','270','360','540','1485'].indexOf(s)+1:-1):r=='Bypass'?0:STEP.indexOf(r)-1;if(i>=0)leds['rate'+l+i]=G}
  v.sst=bad.length?['err',`Input Unlocked (${bad.join(', ')})`]:['ok','OK'];if(bad.length)leds.pwr=A;const n=x=>x=='off'?x:+x;
  return {v,leds,al:bad.length?v.sst:null,jp:{jp1:n(S.s.jp1),jp2:n(S.s.jp2),jp3:n(S.s.jp3),jp4:n(S.s.jp4),jp5:n(S.s.jp5)},show:{rem:!loc},say:[`Outputs now: BNC 2 and 4 carry input ${rt.a}, BNC 3 and 5 input ${rt.b}, BNC 6, 7 and 8 input ${rt.c}. ${loc?'The jumpers decide this.':'The Routing tab decides this.'}`]}}};}
OGCARDS['TEA-8207']={id:'TEA-8207',name:'TEA-8207',skin:'old',sig:[...CH.map((c,i)=>({k:'in'+c,n:'Signal on input '+c,o:S6,d:i==1?'270':'1485'})),...CH.map(c=>({k:'b'+c,n:'Rate button, channel '+c,b:'step:'+c}))],
 st:sum(prod(26,'Serial Number'),oh(26),`#sig Signal @26 What comes in.
Signal Status | ro | sst | One line for the whole card. | OK: all channels pass a valid signal; No Input: the channel that has no signal | @26`,...CH.map(c=>`Channel ${c} Status | ro | i${c} | State of channel ${c}. | Signal Present: there is a signal; No Signal: there is no signal | @26`)),
 ct:`#set Setup @27 The rate of each channel.
${CH.map(c=>`Channel ${c} Rate | sel High Def*, Std Def | rate${c} | How steep the edges of the output signal are. It must fit the signal. | High Def: for 1.485 Gbps, and for a channel that gets both SD and HD; Std Def: for 143, 177, 270, 360 and 540 Mbps | @22,27`).join('\n')}
${perm(27)}
${reset(27)}
#al Alarms @28 Which inputs the card watches.
${CH.map(c=>`Loss of Input ${c} | sel Ignore, Alarm* | al${c} | Watches input ${c}. | Ignore: a lost signal is not reported; Alarm: a lost signal is reported | @28`).join('\n')}`,
 acts:{step(S,c){S.c['rate'+c]=S.c['rate'+c]=='High Def'?'Std Def':'High Def';return `Channel ${c} is now on ${S.c['rate'+c]}. The button on the card changes between HD and SD.`}},
 calc(S){const v={only:ONLY},leds={pwr:G},bad=[],say=[];for(const c of CH){const s=S.s['in'+c],l=c.toLowerCase(),hd=S.c['rate'+c]=='High Def';v['i'+c]=s=='none'?['err','No Signal']:['ok','Signal Present'];if(s=='none'&&S.c['al'+c]=='Alarm')bad.push(c);leds['ok'+l]=s=='none'?R:G;leds[(hd?'hd':'sd')+l]=G;if(s=='1485'&&!hd)say.push(`Channel ${c} gets an HD signal but is on Std Def. The rate must fit the signal.`)}
  v.sst=bad.length?['err','No Input '+bad.join(', ')]:['ok','OK'];if(bad.length)leds.pwr=A;return {v,leds,al:bad.length?v.sst:null,say}}};
}
