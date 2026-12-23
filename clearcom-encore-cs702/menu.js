/* Working copy of the CS-702 panel. What each control does follows the manual; nothing here is measured. */
const $=q=>document.querySelector(q),CH=['A','B'],each=v=>({A:v,B:v});
const s={pwr:1,talk:each(0),call:each(0),prog:each('off'),link:0,ann:0,mic:0,tm:each(1),ov:each(0),jp:{A:'L',B:'L'},mute:1,lim:1};let cur='panel',msg='',tm=[],dn=null;
const PAGES=[['panel','Front panel'],['rear','Rear switches'],['jump','Jumpers inside']];
const INFO={panel:'Hold a Talk button to talk, or press it quickly to keep it on.',rear:'These switches are on the rear of the station.',jump:'These jumpers are on the circuit board, under the cover. Switch the power off and pull the mains plug first. The manual leaves this to qualified service people.'};
const L=(c,t,f='')=>`<div class="r"><i class="l ${c} ${c?f:''}"></i><span>${t}</span></div>`,Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`;
const PN={off:'Off',on:'Pgm',int:'Intrpt'},dead=c=>c=='B'&&s.link;
const who=c=>s.link?'everybody on A and B':'channel '+c;
const you=()=>{if(!s.pwr)return 'Nobody: the power is off.';if(s.ann)return 'The announce output'+(s.mute?'.':CH.some(c=>s.talk[c])?', and '+CH.filter(c=>s.talk[c]).map(who).join(' and ')+'.':'.');const t=CH.filter(c=>s.talk[c]);return t.length?t.map(who).join(' and ').replace(/^./,x=>x.toUpperCase())+'.':'Nobody: no Talk button is on.'};
const pgm=c=>{if(!s.pwr)return 'Nothing: the power is off.';if(s.ov[c])return 'Nothing: the power of the line is off because of the short circuit.';if(dead(c))return 'The same as channel A.';const p=s.prog[c];return p=='off'?'No program sound.':p=='on'?'Program sound, all the time.':s.talk[c]&&!(s.ann&&s.mute)?'You. The program sound stops while you talk.':'Program sound, until you talk.'};
const P={
 panel:()=>`<div class="c">${CH.map(c=>L(s.pwr&&s.ov[c]?'r1':'','D.C. Short, Ch. '+c)).join('')}</div><div class="g">${CH.map(c=>`<div class="x"><b>Channel ${c}</b>${L(!s.pwr?'':s.talk[c]?'a1':'b1',!s.pwr?'No light':s.talk[c]?'Amber: you are talking':'Blue: the station has power')}${Bt('talk'+c,'Talk',s.talk[c])}${L(s.pwr&&s.call[c]?'r1':'','Call',s.call[c]==2?'fl':'')}${Bt('call'+c,'Call')}${Bt('prog'+c,'Program switch: '+PN[s.prog[c]])}</div>`).join('')}</div><div class="c">${Bt('ann','Announce',s.ann)}${Bt('link','Party Line Link',s.link)}${Bt('rmk','Remote Mic Kill')}</div>`,
 rear:()=>`<div class="g"><div class="x"><b>Power switch</b>${Bt('pwr',s.pwr?'I, on':'O, off',s.pwr)}</div>${CH.map(c=>`<div class="x"><b>Term, channel ${c}</b>${Bt('tm'+c,s.tm[c]?'On':'Off',s.tm[c])}</div>`).join('')}<div class="x"><b>Program Input</b>${Bt('mic',s.mic?'Mic':'Line')}</div></div>`,jump:()=>''};
const row=(n,t,b)=>`<div class="s"><span><b>${n}</b><br><small>${t}</small></span>${b||''}</div>`;
const JL={L:['L and S','More than 152 m. This is the factory setting.'],M:['S and M','61 to 152 m.'],S:['No jumper','Less than 61 m.']};
const O={
 panel:()=>row('Who hears you',you())+CH.map(c=>row('Program sound on channel '+c,pgm(c))).join('')+`<h2>Things that happen on the line</h2><div class="c">${CH.map(c=>Bt('inc'+c,'Somebody calls on '+c)).join('')}${CH.map(c=>Bt('sh'+c,s.ov[c]?'Remove the short on '+c:'Short circuit on '+c)).join('')}</div>`,
 rear:()=>CH.map(c=>row('Term, channel '+c,s.tm[c]?'This station terminates the line. No other station or power supply on this channel may do so.':'This station does not terminate the line. Another main station or power supply must do it.')).join('')+row('Program Input',s.mic?'For a dynamic microphone.':'For a line level source, such as a mixing desk.'),
 jump:()=>CH.map(c=>`<h2>${c=='A'?'JP-1':'JP-2'}: length of the line, channel ${c}</h2><div class="c">${Object.entries(JL).map(([i,q])=>Bt('jp'+c+i,q[0],s.jp[c]==i)).join('')}</div><small>${JL[s.jp[c]][1]}</small>`).join('')+row('JP-3: mute Talk during Announce',s.mute?'Pins 2 and 3, on. The intercom does not hear your announcement. This is the factory setting.':'Pins 1 and 2, off. The intercom still hears you on a channel with Talk on.',Bt('mute',s.mute?'On':'Off',s.mute))+row('JP4: headset limiter',s.lim?'Pins 2 and 3, on. Protects your ears against loud sound. This is the factory setting.':'Pins 1 and 2, off. Nothing limits the level in your headset.',Bt('lim',s.lim?'On':'Off',s.lim))};
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const c=x=>({...x}),t=c(s.talk);parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:{pwr:s.pwr,talk:t,call:c(s.call),prog:c(s.prog),mic:s.mic,tm:c(s.tm),ov:c(s.ov)}}},'*')}
const later=(f,t)=>tm.push(setTimeout(()=>{f();draw()},t)),off=()=>{msg='The station has no power. Use the power switch on the rear.'};
const blocked=c=>{if(!s.pwr){off();return 1}if(dead(c)){msg='Party Line Link is on, so the controls of channel B do nothing. Use channel A.';return 1}};
const talkMsg=c=>`Talk is on. ${s.link?'Everybody on A and B hears':'Channel '+c+' hears'} you.`+(s.prog[c]=='int'?' The program sound on this channel stops while you talk.':'');
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);
 q=/^(talk|call|prog|inc|sh|tm)([AB])$|^(jp)([AB])([LMS])$/.exec(a);const pg=/^(talk|call|prog|inc|sh|ann$|link$|rmk$)/.test(a)?'panel':/^(pwr|mic|tm[AB])$/.test(a)?'rear':/^(jp|mute$|lim$)/.test(a)?'jump':'';if(!pg||!q&&!/^(ann|link|rmk|pwr|mic|mute|lim)$/.test(a))return;cur=pg;msg='';const k=q&&(q[1]||q[3]),c=q&&(q[2]||q[4]);
 if(k=='jp'){s.jp[c]=q[5];msg=`Channel ${c}: ${JL[q[5]][1]}`}
 else if(a=='mute')s.mute^=1;else if(a=='lim')s.lim^=1;
 else if(a=='pwr'){s.pwr^=1;if(!s.pwr){tm.forEach(clearTimeout);tm=[];s.talk=each(0);s.call=each(0);s.ov=each(0);s.ann=0}msg=s.pwr?'The Talk buttons light blue: the station has power.':'The power is off. The beltpacks on the lines lose their power too.'}
 else if(k=='tm'){s.tm[c]^=1;msg=s.tm[c]?'On: right when this is the only main station on channel '+c+'.':'Off: only right when another main station or power supply terminates channel '+c+'.'}
 else if(a=='mic'){s.mic^=1;msg=s.mic?'Mic: the input gets much more gain, for a dynamic microphone.':'Line: for a line level source.'}
 else if(k=='sh'){s.ov[c]^=1;msg=s.ov[c]?'The red light Ch. '+c+' is on. Unplug the cables of this channel one by one to find the bad one.':'The power comes back by itself, after half a second or more.'}
 else if(k=='talk'){if(!blocked(c)){s.talk[c]^=1;msg=s.talk[c]?talkMsg(c)+' Press again to stop.':'Talk is off.'}}
 else if(k=='call'){if(!blocked(c)){s.call[c]=1;msg='The call lights on '+(s.link?'A and B':'channel '+c)+' go on, also when Talk is off.';later(()=>{s.call[c]=0},1500)}}
 else if(k=='prog'){if(dead(c))blocked(c);else{const o=['off','on','int'];s.prog[c]=o[(o.indexOf(s.prog[c])+1)%3];msg='Program on channel '+c+': '+{off:'off.',on:'always on. Pgm Feed Level sets how loud.',int:'on, but it stops while you talk on this channel.'}[s.prog[c]]}}
 else if(k=='inc'){if(!blocked(c)){s.call[c]=2;msg='The Call button of channel '+c+' flashes red: somebody wants your attention.';later(()=>{s.call[c]=0},2500)}}
 else if(!s.pwr)off();
 else if(a=='link'){s.link^=1;if(s.link)s.talk.B=0;msg=s.link?'Everybody on A and B hears each other. Only the controls of channel A work now.':'The two channels are separate again.'}
 else if(a=='ann'){if(!s.ann){s.ann=1;msg='Your voice goes to the announce output and the relay switches.'+(s.mute?' The intercom does not hear you now.':'');later(()=>{s.ann=0;msg='You let Announce go. Talk works as before.'},2500)}}
 else if(a=='rmk')msg='The station takes the power off both channels for a moment. That switches off all open microphones on the beltpacks.';
 draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
/* Talk: hold it to talk, or press quickly to latch */
document.addEventListener('pointerdown',e=>{const q=/^talk([AB])$/.exec(e.target.closest('button')?.dataset.a||'');if(!q||e.button)return;const c=q[1];msg='';if(blocked(c)){draw();dn={c,x:1};return}dn={c,t:performance.now(),was:s.talk[c]};s.talk[c]=1;msg=talkMsg(c)+' Let go to stop.';draw()});
const up=()=>{if(!dn)return;const {c,t,was,x}=dn;dn=null;if(x)return;if(performance.now()-t<350&&!was)msg=talkMsg(c)+' It stays on. Press again to stop.';else{s.talk[c]=0;msg='Talk is off.'}draw('talk'+c)};
document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a&&!(a.startsWith('talk')&&e.detail))act(a)});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
