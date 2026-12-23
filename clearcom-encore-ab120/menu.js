/* Working copy of the AB-120: buttons, lights and inside settings follow the user guide. Page numbers in comments are its pages. */
const $=q=>document.querySelector(q),s={mode:0,mute:0,on:1,talk:0,ch:3,ears:{L:{},R:{}},mic:0,out:1,j:{JP1:0,JP5:0,JP7:0,JP11:0}};let cur='buttons',msg='',pin='head';
const PAGES=[['buttons','Buttons'],['ears','Ears'],['level','Microphone levels'],['jumpers','Other jumpers'],['pins','Pins']];
const INFO={buttons:'Press the buttons and see where the microphone goes.',ears:'Switch sounds on for each ear. The manual does not say which are on from the factory, so all start off here.',level:'Choose a microphone and an output level to see the jumper positions.',jumpers:'Move a jumper and see what it does. They start as set in the factory.',pins:'Choose a connector to see its pins.'};
/* p.17 */
const SW=[[1,'Intercom'],[3,'IFB pin 2, -15 dB'],[4,'IFB pin 2, 0 dB'],[5,'IFB pin 3, -15 dB'],[6,'IFB pin 3, 0 dB']];
/* p.9 and p.10 */
const MIC=[['-60 dB, dynamic','1 and 2','1 and 2'],['-50 dB','2 and 3','1 and 2'],['-40 dB, electret','2 and 3','2 and 3']],OUT=[['0 dBu','J2','off'],['-10 dBu','J2','2 and 3'],['-20 dBu','J2','1 and 2'],['-30 dBu','J3','off'],['-40 dBu','J3','2 and 3'],['-50 dBu','J3','1 and 2']];
/* pp.10, 15, 16, 18 */
const JP={JP11:['Mute button',['Sportscaster: off air while you hold Mute','Announcer: each press switches the microphone on or off']],JP5:['Power',['From the intercom line, or from the adapter','From the IFB line']],JP7:['Send level on the intercom',['Clear-Com','RTS TW, about 4 dB stronger']],JP1:['Termination of the intercom line',['Off: normal, because the AB-120 is a remote station','On: only when the intercom line is not used']]};
/* pp.11-13 */
const PN={head:['Headset','Headset, 6-pin XLR',[['1','Microphone -'],['2','Microphone +'],['3','Headphone, common'],['4','Left ear'],['5','Right ear'],['6','Microphone shield']]],mic:['Mic Out','Microphone output, 3-pin XLR',[['1','Ground'],['2','Signal +'],['3','Signal -']]],cc:['Intercom, Clear-Com','Intercom line, Clear-Com',[['1','Ground'],['2','Power, 25 to 30 V DC'],['3','Sound']]],tw:['Intercom, RTS TW','Intercom line, RTS TW',[['1','Ground'],['2','Channel 1, and power, 25 to 30 V DC'],['3','Channel 2']]],ifb:['IFB','IFB input, 3-pin XLR',[['1','Ground'],['2','IFB 1, and power, 25 to 30 V DC'],['3','IFB 2']]]};
const L=(c,t)=>`<div class="r"><i class="l ${c}"></i><span>${t}</span></div>`,Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const air=()=>!s.talk&&(s.mode?s.on:!s.mute);
const P={
 buttons:()=>`<b>Mode, set inside with JP11</b><div class="c">${Bt('md0','Sportscaster',!s.mode)}${Bt('md1','Announcer',s.mode)}</div><div class="g"><div class="x"><b>Mute</b>${L(air()?'r1':'','On air')}${Bt('mute',s.mode?'Press':s.mute?'Let go':'Hold',s.mode?null:s.mute)}</div><div class="x"><b>Talk Back</b>${L(s.talk?'g1':'','Talking')}${Bt('talk',s.talk?'Let go':'Hold',s.talk)}</div></div>`,
 ears:()=>`<div class="g">${[['L','S2, left ear'],['R','S3, right ear']].map(([e,n])=>`<div class="x"><b>${n}</b>${SW.map(([i,t])=>Bt('e'+e+i,i+': '+t,s.ears[e][i])).join('')}</div>`).join('')}</div>`,
 level:()=>`<b>Level of the microphone</b><div class="c">${MIC.map((v,i)=>Bt('mic'+i,v[0],s.mic==i)).join('')}</div><b>Level at Mic Out</b><div class="c">${OUT.map((v,i)=>Bt('out'+i,v[0],s.out==i)).join('')}</div>`,
 jumpers:()=>`<div class="g">${Object.keys(JP).map(j=>`<div class="x"><b>${j}, ${JP[j][0].toLowerCase()}</b>${Bt('j'+j,'Pins '+(s.j[j]?'2 and 3':'1 and 2'),s.j[j])}</div>`).join('')}</div>`,
 pins:()=>`<div class="c">${Object.keys(PN).map(i=>Bt('p'+i,PN[i][0],pin==i)).join('')}</div>`};
const O={
 buttons:()=>row('The microphone goes to',s.talk?'The intercom only. You are off air.':air()?'Mic Out: you are on air.':'Nowhere. You are off air.')+row('Mute',s.mode?'Each press switches the microphone on or off.':'Off air for as long as you hold it.')+row('Talk Back','Works only while you hold it, in both modes.'),
 ears:()=>[['L','Left ear','Interrupt'],['R','Right ear','Non-Interrupt']].map(([e,n,k])=>{const o=SW.filter(([i])=>s.ears[e][i]).map(v=>v[1]);return row(n+' hears',(o.length?o.join('; '):'Nothing')+'. Volume: '+k+'.')}).join('')+row('0 dB or -15 dB?','0 dB for a balanced source or an RTS TW line. -15 dB for a Clear-Com partyline.')+row('Not used','Switches 2, 7 and 8. "Open" means off.'),
 level:()=>row('JP9 on pins',MIC[s.mic][1])+row('JP10 on pins',MIC[s.mic][2])+row('Plug the output into',OUT[s.out][1])+row('JP8',OUT[s.out][2]=='off'?'Open: not across two pins':'On pins '+OUT[s.out][2])+row('From the factory','Dynamic microphone, -10 dBu.')+row('Watch out','The label inside the cover puts an electret microphone at the middle position, unlike this table from the manual. Check by ear.'),
 jumpers:()=>Object.keys(JP).map(j=>row(j+': '+JP[j][0],JP[j][1][s.j[j]])).join('')+row('Not used','JP2, JP3, JP4 and JP6.'),
 pins:()=>`<h2>${PN[pin][1]}</h2><div class="two">${PN[pin][2].map(([a,b])=>`<div class="s"><span><b>${a}</b> <small>${b}</small></span></div>`).join('')}</div>${pin=='cc'?row('Channel Select','Put it at Pin 3 (CC).'):pin=='tw'?row('Channel Select','Pin 2 for channel 1, pin 3 for channel 2.'):''}`};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:{red:air()?1:0,green:s.talk,pm:s.mode?0:s.mute,pt:s.talk,ch:s.ch}}},'*')}
const setMode=v=>{s.mode=s.j.JP11=v;s.mute=0;s.on=1;s.talk=0};
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(a=='mute'){cur='buttons';if(s.mode)s.on^=1;else s.mute^=1;msg=s.talk?'You are talking on the intercom, so the microphone is off air anyway.':air()?'The red light is on: you are on air.':'The red light is off: you are off air.'}
 else if(a=='talk'){cur='buttons';s.talk^=1;msg=s.talk?'The green light is on: the control room hears you, the audience does not.':air()?'You are on air again.':'The microphone is still off.'}
 else if(q=/^md([01])$/.exec(a)){setMode(+q[1]);cur='buttons';msg=s.mode?'Announcer: Mute is an on and off switch. JP11 is on pins 2 and 3.':'Sportscaster: Mute works while you hold it. JP11 is on pins 1 and 2.'}
 else if(q=/^e([LR])([13456])$/.exec(a)){const e=s.ears[q[1]];e[q[2]]=!e[q[2]];cur='ears'}
 else if(q=/^mic([0-2])$/.exec(a)){s.mic=+q[1];cur='level'}
 else if(q=/^out([0-5])$/.exec(a)){s.out=+q[1];cur='level'}
 else if(q=/^j(JP1|JP5|JP7|JP11)$/.exec(a)){const v=s.j[q[1]]^1;if(q[1]=='JP11')setMode(v);else s.j[q[1]]=v;cur='jumpers';msg=q[1]+': '+JP[q[1]][1][v]+'.'}
 else if(a=='ch'){s.ch=s.ch==3?2:3;pin=s.ch==3?'cc':'tw';cur='pins';msg=s.ch==3?'Channel Select is at Pin 3 (CC).':'Channel Select is at Pin 2 (RTS).'}
 else if(q=/^p(head|mic|cc|tw|ifb)$/.exec(a)){pin=q[1];cur='pins'}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
