/* DashBoard settings of the 7 cards in this guide, as text for ross-og-shared/ogdb.js. Every row comes from the menu tables in the manual of that card; the page number is behind the @.
   The practice choices above the window also set the switches and jumpers of the 3D model (jp). */
const OGCARDS={};
{
const {ONLY,G,R,A}=OGC,sum=(...a)=>a.filter(Boolean).join('\n'),AL=[['yes','A good AES signal'],['no','Nothing']];
const GAIN=[0,...Array.from({length:15},(_,i)=>i+1),...Array.from({length:15},(_,i)=>-i-1)].map(v=>[String(v),v?`${v>0?'+':''}${v} dB`:'Unity (0 dB)']);
/* the ten switches as a text of 0 and 1: on = both SW1 and SW2, mode = SW3 and SW4, gain = SW6 to SW10 */
const dip10=(on,mode,gain)=>(on?'11':'00')+mode+'0'+(+gain<0?'1':'0')+Math.abs(gain).toString(2).padStart(4,'0');
const ctrl={k:'who',n:'Switches SW1 and SW2',o:[['db','Both OFF: DashBoard controls the card'],['dip','Both ON: the switches control the card']]},gain={k:'gain',n:'Gain on switches SW6 to SW10',o:GAIN};
const trimS=S=>{for(const k of ['tra','trb'])S.c[k]=0;S.c.gain=50};
const lockDip={lock:S=>S.s.who=='dip',lockText:()=>'SW1 and SW2 are ON, so the switches control the card. Set both to OFF to use DashBoard.'};
const prodA=(p,n)=>`#prod Product @${p} Tells which card this is.
Card Name | ro | cname | Full name of the card. | @${p}
Product | ro | product | The model of the card. | @${p}
Supplier | ro | supplier | The maker. | @${p}
Serial Number | ro | only | Serial number of the board. | @${p}
Software Rev | ro | only | Version of the software on the card. | @${p}`;
/* ---------------- ADA-8402-A and ADA-8402-B */
const MODE={Stereo:'00',Mono:'01','L Only':'10','R Only':'11'},MS={'00':'both channels, each on its own side','01':'channel A and B added together','10':'channel A on both sides','11':'channel B on both sides'};
const aes=(id,cname,P,jeq)=>{OGCARDS[id]={id,name:id,skin:'old',
 sig:[{k:'in',n:'Signal on the input',o:AL},ctrl,{k:'mode',n:'Mode on switches SW3 and SW4',o:[['00','OFF, OFF: Stereo'],['01','OFF, ON: Mono'],['10','ON, OFF: Left only'],['11','ON, ON: Right only']]},gain,...(jeq?[{k:'eq',n:'Jumper J3, EQ',o:[['out','OUT'],['in','IN']]}]:[])],
 st:sum(`#stat Status @${P.st} Shows if there is a signal, and how loud it is.
AES Audio Status | ro | aes | Shows if there is an audio signal. | Locked: the card works and there is a good signal; Not Locked: there is no signal (red) | @${P.st}
LKFS (10Sec) | ro | only | The loudness of the audio, measured by ITU 1770. | @${P.st}`,prodA(P.st)),
 ct:`#set Settings @${P.set} Mode and level. Wait 30 seconds after a change, so the card can save it.
Mode | sel Stereo~, Mono, L Only, R Only | mode | Which channels go to the outputs. | Stereo: channel A and B stay apart; Mono: A and B are added together; L Only: channel A goes to both sides; R Only: channel B goes to both sides | @${P.set}
STEREO Gain Control | num 0..100 1 | gain | The level of the output, in coarse steps. In Mono it works after the channels are added. In L Only and R Only it changes just the channel in use. | @${P.set}
CHA Trim Control (dB) | num -15..15 1 | tra | The level of input channel A. It does nothing in R Only. | @${P.set}
CHB Trim Control (dB) | num -15..15 1 | trb | The level of input channel B. It does nothing in L Only. | @${P.set}`,
 start:trimS,onReset:trimS,...lockDip,
 calc(S){const s=S.s,ok=s.in=='yes',d=s.who=='dip',m=d?s.mode:MODE[S.c.mode],v={only:ONLY,cname,aes:ok?['ok','Locked']:['err','Not Locked']};
  return {v,al:ok?null:v.aes,leds:ok?{lock:G}:{nolock:R},jp:{dip:dip10(d,s.mode,s.gain),...(jeq?{jeq:s.eq=='out'?.5:-.5}:{})},say:[ok?`The outputs carry ${MS[m]}. ${d?`The switches decide this, with a gain of ${GAIN.find(g=>g[0]==s.gain)[1]}.`:'DashBoard decides this. The card ignores its switches.'}`:'There is no signal, so the card has nothing to send out.']}}}};
aes('ADA-8402-A','Level Matching AES Distribution Amplifier (75ohm)',{st:28,set:29});
aes('ADA-8402-B','AES/EBU Distribution Amplifier (110ohm)',{st:25,set:26},1);
/* ---------------- ADA-8405-C */
{const M={'Stereo DA (2x4)':'00','Mono DA (1x8)':'01','Stereo Sum':'11'},T={'00':'Input 1 goes to outputs 1-1 to 1-4, and input 2 to outputs 2-1 to 2-4.','01':'Input 1 goes to all eight outputs.','11':'All eight outputs carry input 1 and 2 added together.'};
OGCARDS['ADA-8405-C']={id:'ADA-8405-C',name:'ADA-8405-C',skin:'old',sig:[ctrl,{k:'mode',n:'Mode on switches SW3 and SW4',o:[['00','OFF, OFF: Stereo DA'],['01','OFF, ON: Mono DA'],['11','ON, ON: Stereo Sum']]},gain],
 st:prodA(21),
 ct:`#set Settings @21 Mode and level. Wait 30 seconds after a change, so the card can save it.
Mode | sel Stereo DA (2x4)~, Mono DA (1x8), Stereo Sum | mode | Which input goes to which outputs. | Stereo DA (2x4): two inputs with four outputs each; Mono DA (1x8): input 1 goes to all eight outputs; Stereo Sum: input 1 and 2 are added and go to all eight outputs | @21
STEREO Gain Control | num 0..100 1 | gain | The level of all outputs. | @21
Left Trim Control (dB) | num -15..15 1 | tra | The level of input 1. | @21
Right Trim Control (dB) | num -15..15 1 | trb | The level of input 2. | @21`,
 start:trimS,onReset:trimS,...lockDip,
 calc(S){const s=S.s,d=s.who=='dip',m=d?s.mode:M[S.c.mode];return {v:{only:ONLY,cname:'Analog Audio and Timecode Distribution Amplifier'},leds:{pwr:G},jp:{dip:dip10(d,s.mode,s.gain)},say:[T[m]+(d?` The switches decide this, with a gain of ${GAIN.find(g=>g[0]==s.gain)[1]}.`:' DashBoard decides this. The card ignores its switches.')]}}}}
/* ---------------- WDA-8409: only a status tab */
OGCARDS['WDA-8409']={id:'WDA-8409',name:'WDA-8409',skin:'old',sig:[{k:'in',n:'Word clock on the input',o:[['yes','A good signal'],['no','Nothing']]},{k:'rear',n:'Rear module',o:[['032','8320AR-032'],['031','8320AR-031'],['bad','One that this card does not know']]},{k:'jt',n:'Jumper LOOP/TERM',o:[['term','TERM'],['loop','LOOP']]}],
 st:`#stat Status @23 The state of the card and its input. This card has no settings in DashBoard.
Input | ro | in | Shows if there is a word clock signal. | OK: there is a good signal; None: there is no signal (yellow) | @23
Last Event | ro | only | The last thing that the card did. | @23
Product | ro | product | The model of the card. | @23
Serial Number | ro | only | Serial number of the card. | @23
Supplier | ro | supplier | The maker. | @23
Revision | ro | only | A version number of the card. The manual does not say of which part. | @23
Build Date | ro | only | A date. The manual does not explain it. | @23
+12V Rail Current | ro | only | Current on the +12 V supply, in mA. | @23
-7.5 Rail Current | ro | only | Current on the -7.5 V supply, in mA. | @23
Power | ro | only | Power use, in watts. | @23
Temperature | ro | only | Temperature, in Celsius and Fahrenheit. | @23
Rear Module | ro | rear | The rear module that the card sees. | 8320AR-032: one card with a loop and eight outputs; 8320AR-031: two cards with four outputs each; Unknown: the card does not know this rear module (red) | @23`,ct:'',
 calc(S){const s=S.s,ok=s.in=='yes',bad=s.rear=='bad',v={only:ONLY,in:ok?['ok','OK']:['warn','None'],rear:bad?['err','Unknown']:['ok','8320AR-'+s.rear]};
  return {v,al:bad?v.rear:ok?null:v.in,leds:{comm:'#3d7bff',...(ok?{inp:'#3d7bff'}:{})},jp:{jterm:s.jt=='term'?.5:-.5},say:[s.jt=='loop'&&s.rear=='031'?'The 8320AR-031 has no LOOP OUT. Put the jumper on TERM.':s.jt=='loop'?'The input is not ended in the card. End the signal in the last device after LOOP OUT.':'The input is ended with 75 ohm in the card.']}}};
/* ---------------- UDA-8705A and VEA-8707A */
const jt=[['term','TERM'],['loop','LOOP']],sigRows=(p,fmt,low)=>`#sig Signal @${p} What kind of signal comes in.
Signal Status | ro | sst | Shows if there is a signal. | Video Present: analog video goes through the card; AES/Other: AES audio or another analog signal goes through; No Input: there is no signal, or it is too weak to detect. Red with the alarm on, green with the alarm off | @${p}
Signal Format | ro | sf | The video format. | ${fmt} | @${p}`,termSay=j=>j=='loop'?'The input is not ended in the card. That is right when the signal goes on to another device.':'';
const kinds=o=>[...o.map(x=>[x,x]),['unk','Video in another format'],['aes','AES audio or another analog signal'],['none','Nothing']];
const sst=(s,al)=>s=='none'?[al?'err':'ok','No Input']:['ok',s=='aes'?'AES/Other':'Video Present'],sf=s=>({unk:'Unknown Video',aes:'AES/Other',none:'No Signal'})[s]||s;
OGCARDS['UDA-8705A']={id:'UDA-8705A',name:'UDA-8705A',skin:'old',sig:[{k:'in',n:'Signal on the input',o:[['vid','Analog video'],...kinds([])]},{k:'jt',n:'Jumper JP1',o:jt}],
 st:sum(sigRows(26,'Unknown Video: there is video, but the card does not support the format; No Signal: there is no video; AES/Other: audio or another analog signal'),`#hw Hardware @27 Measured values of the card itself.
Voltage (mV) | ro | only | Supply voltage. | @27
Current (mA) | ro | only | How much current the card uses. | @27
Rear Module | ro | only | The rear module on the frame. | @27
CPU Headroom | ro | only | Processing power that is still free. | @27
RAM Available | ro | only | Working memory of the card. | @27
EE Bank | ro | only | The manual only calls this a storage count. | @27`,OGC.prod(27,'Serial Number')),
 ct:`#set Setup @28 One setting: the alarm for a lost signal.
Notify on Loss of Input | chk* | al | The alarm for a lost input signal. | On: Signal Status turns red when the signal is lost; Off: it stays green. Handy for signals that change slowly or are weak | @23,26,28`,
 calc(S){const s=S.s,v={only:ONLY,sst:sst(s.in,S.c.al),sf:s.in=='vid'?ONLY:sf(s.in)};return {v,al:v.sst,leds:{pwr:G,...(s.in=='vid'||s.in=='unk'?{vid:'#fff0c0'}:s.in=='aes'?{aes:'#fff0c0'}:{})},jp:{jterm:s.jt=='term'?-.5:.5},say:[termSay(s.jt)].filter(Boolean)}}};
{const SD=['480i 59.94','576i 50'],HD=['720p 59.94','1080i 59.94','1080p 29.97','720p 50','1080i 50','1080p 25'],Y='#ffc21a',rows={8281:-1,1694:0,1505:1};
OGCARDS['VEA-8707A']={id:'VEA-8707A',name:'VEA-8707A',skin:'old',sig:[{k:'in',n:'Signal on the input',o:kinds([...SD,...HD])},{k:'rear',n:'Rear module',o:[['ok','One that fits'],['bad','One that does not fit']]},{k:'cab',n:'Jumpers JP6 and JP7, cable type',o:['8281','1694','1505'].map(x=>[x,x])},{k:'clp',n:'Jumper JP4, clamping',o:[['on','ON'],['off','OFF']]},{k:'spd',n:'Jumper JP3, clamping speed',o:[['norm','NORM'],['fast','FAST']]},{k:'cou',n:'Jumpers JP1 and JP2, coupling',o:[['dc','DC'],['ac','AC']]},{k:'jt',n:'Jumper JP8',o:jt}],
 st:sum(sigRows(31,'Unknown Video: there is video in a format that the card does not know; AES/Other: audio or another analog signal'),`#hw Hardware @30 Measured values of the card itself.
HW Status | ro | hwst | Shows if there is a problem with the card. | OK: no problem; FPGA load invalid: a fault with the FPGA; Incomp I/O Module: the rear module does not fit this card; Current out of spec: the card uses too much or too little current; Internal Error: a fault in the card | @30
Voltage (mV) | ro | only | Supply voltage. | @30
Current (mA) | ro | only | How much current the card uses. | @30
Rear Module | ro | only | The rear module in the slot. | @30
CPU Headroom | ro | only | Processing power that is still free. | @30
RAM Available | ro | only | Working memory of the card. | @30`,OGC.up(30),OGC.bank(30),OGC.prod(30)),
 ct:`#set Setup @32 Two alarms.
Notify on Loss of Input | chk* | al | The alarm for a lost input signal. | On: Signal Status turns red when the signal is lost; Off: no alarm. Handy for signals that change slowly or are weak | @26,31,32
Notify on Incomp Rear Module | chk* | alr | The alarm for a wrong rear module. | On: HW Status tells you when the rear module does not fit; Off: no alarm | @32`,
 calc(S){const s=S.s,bad=s.rear=='bad'&&S.c.alr,v={only:ONLY,sst:sst(s.in,S.c.al),sf:s.in=='none'?'':sf(s.in),hwst:bad?['err','Incomp I/O Module']:['ok','OK']},sd=SD.includes(s.in),hd=HD.includes(s.in),c=rows[s.cab],say=[];
  if(s.clp=='on'&&(s.in=='aes'||s.in=='unk'))say.push('Put JP4 on OFF for a signal without sync pulses, such as AES audio, and for formats that the card cannot clamp.');if(s.clp=='off')say.push('Clamping is off, so JP3 does nothing now.');if(s.jt=='loop')say.push(termSay('loop'));
  return {v,al:bad?v.hwst:v.sst,leds:{pwr:G,...(sd?{vsd:Y}:hd?{vhd:Y}:s.in=='aes'?{aes:Y}:{})},jp:{jcab1:c,jcab2:c,jclp:s.clp=='on'?-.5:.5,jspd:s.spd=='norm'?-.5:.5,jcou1:s.cou=='dc'?.5:-.5,jcou2:s.cou=='dc'?.5:-.5,jterm:s.jt=='term'?-.5:.5},say}}}}
/* ---------------- DED-8420 */
{const PM={'Single AES Input w/SRC':'00','Single AES Input':'01','Dual AES Input w/Auto Swap':'10','Dual AES Input':'11'},SRC={'Rear Module Input 2':'00','Frame Ref 1':'01','Frame Ref 2':'10'},inv=(o,v)=>Object.keys(o).find(k=>o[k]==v),K=[['e','Dolby E'],['ac3','Dolby Digital (AC-3)'],['pcm','Normal audio (PCM)'],['none','Nothing']];
OGCARDS['DED-8420']={id:'DED-8420',name:'DED-8420',skin:'old',sig:[{k:'a1',n:'Signal on AES In 1',o:K},{k:'a2',n:'Signal on AES In 2',o:K,d:'none'},{k:'s8',n:'Switch SW8',o:[['0','OFF: DashBoard can change settings'],['1','ON: DashBoard can only read']]},{k:'s7',n:'Switch SW7',o:[['0','OFF: the settings come from the switches'],['1','ON: the settings come from the memory']]},
  {k:'m',n:'Switches SW1 and SW2, mode',o:Object.entries(PM).map(([n,v])=>[v,`${v[0]=='1'?'ON':'OFF'}, ${v[1]=='1'?'ON':'OFF'}: ${n}`])},{k:'s3',n:'Switch SW3, downmix',o:[['0','OFF: Lo/Ro'],['1','ON: Lt/Rt']]},{k:'s4',n:'Switch SW4, dialnorm',o:[['0','OFF'],['1','ON']]},{k:'s56',n:'Switches SW5 and SW6, reference',o:[['00','OFF, OFF: BNC 2'],['01','OFF, ON: Frame Reference 1'],['10','ON, OFF: Frame Reference 2']]}],
 st:`#stat Status @24 The signals, the decoder and the name of the card.
== Card Info
Product | ro | product | The model of the card. | @24
Name | ro | cname | What the card is. | @24
Supplier | ro | supplier | The maker. | @24
Software Rev | ro | only | Version of the software on the card. | @24
== Signal Status
Signal Status | ro | sst | Shows if there is an audio signal. | OK: there is a signal (green); No AES Audio Lock: the card finds no signal (red) | @24
AES Input 1 | ro | i1 | The signal on AES In 1. | Locked: there is a good signal; Unlocked: there is no good signal | @24
AES Input 2 | ro | i2 | The signal on AES In 2. | Locked: there is a good signal; Unlocked: there is no good signal | @24
== Card Status
Dolby Decoder | ro | dd | The part of the card that decodes Dolby. | OK: it works (green); Error: there is a fault (red) | @24`,
 ct:`#set Card Settings @24,25 How the card uses its inputs, and what comes out. Click Save when you are done.
Program Mode | sel Single AES Input, Single AES Input w/SRC*, Dual AES Input, Dual AES Input w/Auto Swap | m | What the two inputs are for. | Single AES Input: input 1 is Dolby, and the outputs follow its sample rate; Single AES Input w/SRC: input 1 is Dolby, input 2 is the reference for the sample rate; Dual AES Input: input 1 is Dolby, input 2 is normal audio and goes to output 4; Dual AES Input w/Auto Swap: the card finds out which input is Dolby | @21,24
AES Input 2 Source | sel Rear Module Input 2*, Frame Ref 1, Frame Ref 2 | src | Where the reference comes from. It must be an AES signal, not black burst or tri-level sync. | Rear Module Input 2: the connector AES In 2; Frame Ref 1: reference input 1 of the frame; Frame Ref 2: reference input 2 of the frame | @19,24,25
Dialnorm | sel Disabled*, Enabled | dn | Brings the average loudness to -31 dBFS, with the dialogue level in the signal. Only for Dolby E. | Disabled: the level stays as it is; Enabled: the level is changed | @19,25
Downmix Type | sel LtRt*, LoRo | mix | The stereo version on AES Out 5 (BNC 7). | LtRt: stereo that a Dolby Surround decoder can unfold; LoRo: plain stereo | @19,25
Settings | btn Save | save | Keeps the changes. Without this they are lost. | @23,25`,
 lock:S=>S.s.s8=='1',lockText:()=>'SW8 is ON, so DashBoard can only read. Set SW8 to OFF first.',acts:{save:()=>'The card keeps the settings now.'},
 calc(S){const s=S.s,db=s.s8=='0',m=db?PM[S.c.m]:s.m,mix=db?S.c.mix=='LtRt':s.s3=='1',on=x=>x!='none',dol=x=>x=='e'||x=='ac3',dual=m[0]=='1',swap=m=='10'&&!dol(s.a1)&&dol(s.a2),x=swap?s.a2:s.a1,flip=m=='11'&&!dol(s.a1)&&dol(s.a2),N={e:'Dolby E',ac3:'Dolby Digital',pcm:'normal audio'},
   v={only:ONLY,cname:'Dolby Decoder',sst:on(x)?['ok','OK']:['err','No AES Audio Lock'],i1:on(s.a1)?'Locked':'Unlocked',i2:on(s.a2)?'Locked':'Unlocked',dd:['ok','OK']},leds={com:G,...(on(s.a1)?{aes1:G}:{er1:R}),...(on(s.a2)?{aes2:G}:{}),...(dol(s.a1)?{dol1:'#ffc21a'}:{}),...(dol(s.a2)?{dol2:'#ffc21a'}:{})},say=[];
  if(!on(x))say.push('There is no signal to decode.');else{say.push(`The card works on input ${swap?2:1}, ${N[x]}. `+(x=='pcm'?'Outputs 1, 5 and 6 are copies of it. The others carry nothing.':`Out 1 is left and right, 2 center and LFE, 3 the surrounds, 5 the stereo mix (${mix?'Lt/Rt':'Lo/Ro'}) and 6 a copy of the input. `+(x=='e'?'Out 4 is the second program, and METADATA works too.':'Out 4 and METADATA carry nothing.')));if(m=='11'&&s.a2=='pcm')say.push('Out 4 carries the signal of input 2.')}
  if(flip)say.push('Dolby comes in on input 2 and not on input 1. DashBoard reports an error for this. Swap the cables, or use Auto Swap.');say.push(db?'DashBoard decides the settings in this copy.':'The switches decide the settings.');
  return {v,al:on(x)?null:v.sst,leds,jp:{dip:s.m+s.s3+s.s4+s.s56+s.s7+s.s8},say}}}}
}
