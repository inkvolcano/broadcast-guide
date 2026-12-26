/* DashBoard settings of the ADC-8434-A and DAC-8418-A, as text for ross-og-shared/ogdb.js. Every row comes from the menu tables in the manual of that card; the page number is behind the @.
   The practice choices above the window also set the switches of the 3D model (jp). */
const OGCARDS={};
{
const {ONLY,G,R,A}=OGC,MD=[['00','OFF, OFF: Stereo'],['01','OFF, ON: Mono'],['10','ON, OFF: Left only'],['11','ON, ON: Right only']],LV=[['00','OFF, OFF: -20'],['01','OFF, ON: -18'],['10','ON, OFF: -16'],['11','ON, ON: -12']],lv={'00':'-20','01':'-18','10':'-16','11':'-12'};
const sw=lev=>[{k:'who',n:'Switches SW1 and SW2',o:[['db','Both OFF: DashBoard controls the card'],['dip','Both ON: the switches control the card']]},{k:'m1',n:'SW5 and SW6, converter 1',o:MD},{k:'m2',n:'SW7 and SW8, converter 2',o:MD},{k:'lev',n:`SW9 and SW10, ${lev}`,o:LV}];
/* the ten switches as a text of 0 and 1. SW3 and SW4 stay OFF: they are for the factory */
const dip=s=>(s.who=='dip'?'11':'00')+'00'+s.m1+s.m2+s.lev,lock={lock:S=>S.s.who=='dip',lockText:()=>'SW1 and SW2 are ON, so the switches control the card. Set both to OFF to use DashBoard.'};
const mt={'00':'stereo','01':'mono','10':'left only','11':'right only'},id=p=>`Card Name | ro | cname | Full name of the card. | @${p}
Product | ro | product | The model of the card. | @${p}
Supplier | ro | supplier | The maker. | @${p}
Serial Number | ro | only | Serial number of the board. | @${p}
Software Rev | ro | only | Version of the software on the card. | @${p}`;
/* ---------------- ADC-8434-A */
const om=n=>`ADC ${n} Output Mode | sel Mono, Stereo~, Left Only, Right Only | m${n} | How converter ${n} works. | @26`;
OGCARDS['ADC-8434-A']={id:'ADC-8434-A',name:'ADC-8434-A',skin:'old',
 sig:[{k:'ref',n:'Signal on the chosen frame reference',o:[['dars','Digital audio (AES, DARS)'],['vid','Video black'],['none','Nothing']]},...sw('input level')],
 st:`#info Card Info @25 Tells which card this is.
${id(25)}
#stat Card Status @25 The card and its reference.
Card Status | ro | cst | The state of the card. | Green: the card works normally; Yellow: the reference is not locked; Red: there is a fault | @25
Ref Input | ro | rin | Shows if there is a reference. | Unlocked: the reference is missing or not valid; Locked: there is a valid reference | @25`,
 ct:`#set Settings @26 Reference, mode and level. Wait 30 seconds after a change, so the card can save it.
Reference | sel Frame Ref 1~, Frame Ref 2, Internal | src | The clock for the audio outputs. | Frame Ref 1: the first reference input of the frame; Frame Ref 2: the second reference input of the frame; Internal: the clock of the card itself, 48 kHz | @26
${om(1)}
${om(2)}
Input Calibration | sel -20~, -18, -16, -12 | cal | The normal level of the analog inputs. This goes above the value of SW9 and SW10. | @26`,
 ...lock,
 calc(S){const s=S.s,d=s.who=='dip',own=S.c.src=='Internal',ok=own||s.ref!='none',v={only:ONLY,cname:'Quad Analog Audio to AES Converter',cst:ok?['ok','OK']:['warn','Reference not locked'],rin:ok?['ok','Locked']:['warn','Unlocked']},m=d?[mt[s.m1],mt[s.m2]]:[S.c.m1,S.c.m2].map(x=>x.toLowerCase());
  return {v,al:ok?null:v.cst,leds:own?{int:'#ffc21a'}:s.ref=='vid'?{video:G}:s.ref=='dars'?{aes:G}:{},jp:{dip:dip(s)},say:[`Converter 1 is on ${m[0]}, converter 2 on ${m[1]}. The input level is set for ${d?lv[s.lev]:S.c.cal}. ${d?'The switches decide this.':'DashBoard decides this. The card ignores its switches.'}`,own?'The card uses its own clock: the outputs run at 48 kHz.':ok?(s.ref=='dars'?'The outputs follow the digital audio reference, from 32 to 96 kHz.':'The card follows the video reference.'):'The chosen reference is missing. Connect one to the frame, or choose Internal.']}}};
/* ---------------- DAC-8418-A */
const dac=n=>`#d${n} DAC Output ${n} @26 Analog outputs ${n}-1 and ${n}-2. Wait 30 seconds after a change, so the card can save it.
DAC Output ${n} Mode | sel Stereo~, Mono, L only, R only | m${n} | Which channels go to the analog outputs. | Stereo: the manual is not clear, see “Good to know” below; Mono: also not clear, see “Good to know” below; L only: channel A on both sides; R only: channel B on both sides | @26
STEREO Gain Control | num 0..100 1 | g${n} | The level of this converter. In L only and R only it changes just the channel in use. | @26
CHA Trim Control (dB) | num -15..15 1 | a${n} | The level of channel A. It does nothing in R only. It goes above the value of SW9 and SW10. | @26
CHB Trim Control (dB) | num -15..15 1 | b${n} | The level of channel B. It does nothing in L only. It goes above the value of SW9 and SW10. | @26`,AL=[['yes','A good AES signal'],['no','Nothing']];
const zero=S=>{for(const n of [1,2]){S.c['g'+n]=50;S.c['a'+n]=0;S.c['b'+n]=0}};
OGCARDS['DAC-8418-A']={id:'DAC-8418-A',name:'DAC-8418-A',skin:'old',sig:[{k:'i1',n:'Signal on AES 1 In',o:AL},{k:'i2',n:'Signal on AES 2 In',o:AL},...sw('output level')],
 st:`#stat Status @25 Shows if there is a signal on each input.
${[1,2].map(n=>`AES Input Audio ${n} Status | ro | l${n} | Shows if there is a signal on AES ${n} In. | Not Locked: there is no signal (red); Locked: there is a signal (green) | @25`).join('\n')}
#prod Product @25 Tells which card this is.
${id(25)}`,
 ct:dac(1)+'\n'+dac(2),start:zero,onReset:zero,...lock,
 calc(S){const s=S.s,d=s.who=='dip',v={only:ONLY,cname:'AES to Quad Analog Audio Converter'},leds={};let al=null;for(const n of [1,2]){const ok=s['i'+n]=='yes';v['l'+n]=ok?['ok','Locked']:['err','Not Locked'];leds[(ok?'lock':'no')+n]=ok?G:R;if(!ok&&!al)al=v['l'+n]}
  const m=d?[mt[s.m1],mt[s.m2]]:[S.c.m1,S.c.m2].map(x=>({'L only':'left only','R only':'right only'})[x]||x.toLowerCase());
  return {v,al,leds,jp:{dip:dip(s)},say:[`Converter 1 is on ${m[0]}, converter 2 on ${m[1]}. `+(d?`The switches decide this, with the output level on ${lv[s.lev]}.`:'DashBoard decides this. The card ignores its switches.'),...[1,2].filter(n=>s['i'+n]=='no').map(n=>`There is no signal on AES ${n} In, so ${n==1?'AES 1 Out and ANLG Out 1-1 and 1-2':'AES 2 Out and ANLG Out 2-1 and 2-2'} have nothing to send out.`)]}}};
}
