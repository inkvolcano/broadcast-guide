/* Working copy of the TW-12C: follows the instruction manual. Page numbers in comments are PDF pages. */
const $=q=>document.querySelector(q),s={pw:[1,1],ty:[0,1],pn:[0,1],nt:0,sd:0,v:[[5,2,8],[3,8,1]],g:[0,0],line:0,f:0};let cur='set',msg='',pi=0;
const PAGES=[['set','Setup'],['null','Null'],['gain','Gain'],['pins','Pins'],['fault','Checks']];
const INFO={set:'Choose what is connected to each side.',null:'Hold Null Test, then turn R, L and C until the tone is gone.',gain:'Turn Gain on a side to change what that side hears.',pins:'Choose a setting to see what the pins carry.',fault:'Choose what you notice.'};
const TY=['C-C','RTS'],PN=['3 C-C','2'],SYS=['Clear-Com','RTS'];
/* p.12 and the table on the unit: [type][pin] */
const PT=[[['30 V DC in','Intercom and Clear-Com call'],['30 V DC in, and intercom','No connection']],[['DC power in','Channel B intercom and RTS call'],['DC power in, channel A intercom and RTS call','No connection']]];
const CH=[['Clear-Com channel on pin 3','Intercom on pin 2, together with the power'],['RTS channel B on pin 3','RTS channel A on pin 2']];
/* practice values from 0 (fully left) to 10 (fully right); a goal outside that range cannot be reached (p.13) */
const LN=[['Normal line',[5,6,4]],['Line with two terminations',[-3,6,4],'R is fully left, and the tone stays. The line has two terminations, or too much load.'],['Line without termination',[13,6,4],'R is fully right, and the tone stays. The line has no termination.'],['Line with a fault',[5,13,4],'L is fully to one side, and the tone stays. There is most likely a problem in the line.'],['Very short line',[5,6,0]],['Line that is too long',[5,6,13],'C is fully right, and the tone stays. The line is over 1.5 km (5000 feet) long.']];
const off=i=>LN[s.line][1].reduce((a,t,j)=>a+Math.abs(t-s.v[i][j]),0),best=i=>LN[s.line][1].every((t,j)=>s.v[i][j]==Math.max(0,Math.min(10,t)));
const tone=()=>{const d=off(s.sd);return !s.nt?['Silent: hold Null Test to hear the tone',0]:d>7?['Loud tone',4]:d>4?['Softer tone',3]:d>1?['Soft tone',2]:d?['Very soft tone',1]:['Tone gone: the null is good',0]};
/* p.15 and 16: least and most gain, from side to side */
const GR={'00':[-4,4],'01':[1,9],'10':[-9,-1],'11':[-4,4]};
const FT=[
 ['A Power light is off',[['That side gets no power from its intercom line.','Check the cable, and check that the system on that side is switched on.'],['The other side','It works on by itself. Nothing passes until both sides have power.']]],
 ['The tone does not go away',[['R fully left','Two terminations, or too much load on the line.'],['R fully right','No termination on the line.'],['L fully to one side','Most likely a problem in the line.'],['C fully right','The line is over 1.5 km (5000 feet) long.'],['C fully left','A line under 3 m (10 feet). That is fine.']]],
 ['It howls or is unstable',[['The null is not good enough for this Gain.','Set the null again on both sides. With a good null, both sides can have 4 dB more.']]],
 ['Calls do not come through',[['Type does not match the system.','Set C-C for Clear-Com and RTS for RTS, on both sides.']]],
 ['Hum',[['Pin 1 and the shell of a plug may be joined.','The manual warns against that. Use cables in which they are not connected.']]]];
const Bt=(a,t,on)=>`<button data-a="${a}"${on==null?'':` aria-pressed="${!!on}"`}>${t}</button>`,L=(c,t)=>`<div class="r"><i class="l ${c}"></i><span>${t}</span></div>`,row=(b,t)=>`<div class="s"><span><b>${b}</b><br><small>${t}</small></span></div>`;
const sides=()=>`<div class="c">${[0,1].map(i=>Bt('sd'+(i+1),'System '+(i+1),s.sd==i)).join('')}</div>`;
const P={
 set:()=>`<div class="g">${[0,1].map(i=>`<div class="x"><b>System ${i+1}</b>${L(s.pw[i]?'g1':'','Power')}${Bt('pw'+(i+1),s.pw[i]?'Unplug':'Plug in',!!s.pw[i])}<span>Type</span><div class="c">${TY.map((n,j)=>Bt('ty'+(i+1)+j,n,s.ty[i]==j)).join('')}</div><span>Pin</span><div class="c">${PN.map((n,j)=>Bt('pn'+(i+1)+j,n,s.pn[i]==j)).join('')}</div></div>`).join('')}</div>`,
 null:()=>`${sides()}<label><b>Kind of line</b><select data-l>${LN.map((l,i)=>`<option value="${i}"${s.line==i?' selected':''}>${l[0]}</option>`).join('')}</select></label>${Bt('nt'+(s.sd+1),s.nt?'Let go of Null Test':'Hold Null Test',s.nt)}<div role="img" aria-label="Loudness of the tone" id="bar" style="display:flex;gap:4px;height:14px"></div><span id="tn" aria-live="polite"></span>${['R','L','C'].map((n,j)=>`<label><span>${n}</span><input type="range" min="0" max="10" step="1" value="${s.v[s.sd][j]}" data-v="${j}"></label>`).join('')}${Bt('fix','Turn them for me')}`,
 gain:()=>`<div class="g">${[0,1].map(i=>`<label><b>Gain, System ${i+1}</b><input type="range" min="-4" max="4" step="1" value="${s.g[i]}" data-g="${i}"><span id="g${i}">${db(s.g[i])}</span></label>`).join('')}</div>${Bt('mid','Both back to the middle')}`,
 pins:()=>`<div class="c">${[0,1,2,3].map(i=>Bt('pt'+i,TY[i>>1]+', pin '+PN[i&1],pi==i)).join('')}</div>`,
 fault:()=>`<label><b>What do you notice?</b><select data-f>${FT.map((f,i)=>`<option value="${i}"${s.f==i?' selected':''}>${f[0]}</option>`).join('')}</select></label>`};
const db=v=>v?(v>0?'+':'')+v+' dB, '+(v>0?'louder':'softer'):'0 dB, normal';
const O={
 set:()=>[0,1].map(i=>row('System '+(i+1)+': '+SYS[s.ty[i]],s.pw[i]?CH[s.ty[i]][s.pn[i]]+'.':'Not connected, so this side is off.')).join('')+(s.pw[0]&&s.pw[1]?row('Talking','Passes both ways.')+[0,1].map(i=>row(`Call from System ${i+1}`,(s.ty[i]?'Comes in as a 20 kHz tone':'Comes in as a DC voltage')+', goes out as '+(s.ty[1-i]?'a 20 kHz tone':'a DC voltage')+' on System '+(2-i)+'.')).join(''):row('Talking',s.pw[0]||s.pw[1]?'Nothing passes. The system that is still connected works on without trouble.':'Nothing passes.')),
 null:()=>row('Good to know','The positions here are only for practice. On a real line you listen, because every line is different.')+row('After this side','Do the same for the other system.'),
 gain:()=>[0,1].map(i=>{const r=GR[''+s.ty[1-i]+s.ty[i]],f=v=>(v>0?'+':'')+v;return row(`From System ${2-i} (${SYS[s.ty[1-i]]}) to System ${i+1} (${SYS[s.ty[i]]})`,`The trimmer covers at least ${f(r[0])} to ${f(r[1])} dB between these lines.`)}).join('')+row('First the null','With a bad null the system can howl at some Gain settings.'),
 pins:()=>row('Pin 1','Always common')+row('Pin 2',PT[pi>>1][pi&1][0])+row('Pin 3',PT[pi>>1][pi&1][1]),
 fault:()=>FT[s.f][1].map(([a,b])=>row(a,b)).join('')};
function meter(){const b=$('#bar');if(!b)return;const [t,n]=tone();b.innerHTML=[1,2,3,4].map(i=>`<i style="flex:1;border-radius:3px;background:${i<=n?'#ffb52a':'#4b545e'}"></i>`).join('');$('#tn').textContent=t+'.';if(s.nt){const w=LN[s.line][2];$('#say').textContent=best(s.sd)?(w||(s.line==4?'The tone is gone, with C fully left. On a very short line that is fine.':'The tone is gone. This side is ready.')):msg||INFO.null}}
function draw(foc){$('#subs').innerHTML=PAGES.map(([i,n])=>Bt('go:'+i,n,i==cur)).join('');$('#p').innerHTML=P[cur]();$('#o').innerHTML=O[cur]();$('#say').textContent=msg||INFO[cur];if(cur=='null')meter();if(foc)$(`[data-a="${CSS.escape(foc)}"]`)?.focus({preventScroll:true});post()}
function post(){const st={};for(const i of [0,1]){const n=i+1;st['p'+n]=s.pw[i];st['t'+n]=s.ty[i];st['q'+n]=s.pn[i];st['g'+n]=s.g[i]*32;['r','l','c'].forEach((k,j)=>st[k+n]=(s.v[i][j]-5)*27)}parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+26,state:st}},'*')}
function act(a){let q;const foc=a;if(a.startsWith('go:'))return go(a.slice(3),a);msg='';
 if(q=/^pw([12])$/.exec(a)){const i=q[1]-1;s.pw[i]^=1;cur='set';msg=s.pw[i]?`System ${q[1]} is connected and has power: its green light comes on.`:`System ${q[1]} is unplugged. Its light goes out, and that side switches off.`}
 else if(q=/^(ty|pn)([12])([01]?)$/.exec(a)){const i=q[2]-1,o=s[q[1]];o[i]=q[3]===''?1-o[i]:+q[3];cur='set';msg=q[1]=='ty'?`System ${q[2]} is now set for ${SYS[o[i]]}.`:`System ${q[2]} now uses pin ${o[i]?2:3} for the sound.`}
 else if(q=/^sd([12])$/.exec(a)){s.sd=q[1]-1;s.nt=0;cur='null'}
 else if(q=/^nt([12])$/.exec(a)){const i=q[1]-1;s.nt=s.sd==i&&s.nt?0:1;s.sd=i;cur='null';msg=s.nt?'Turn R first, then L, then C. Each time, stop where the tone is softest.':'You let go of Null Test, so the tone stops.'}
 else if(a=='fix'){s.nt=1;s.v[s.sd]=LN[s.line][1].map(t=>Math.max(0,Math.min(10,t)));cur='null'}
 else if(a=='mid'){s.g=[0,0];cur='gain';msg='Both sides are back at 0 dB.'}
 else if(q=/^pt([0-3])$/.exec(a)){pi=+q[1];cur='pins';msg=`Type on ${TY[pi>>1]}, Pin on ${PN[pi&1]}: ${CH[pi>>1][pi&1]}.`}
 else return;draw(foc)}
function go(i,foc){if(!P[i])return;cur=i;msg='';draw(foc)}
document.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(a)act(a)});
document.addEventListener('input',e=>{const d=e.target.dataset;if('f' in d){s.f=+e.target.value;$('#o').innerHTML=O.fault()}else if('l' in d){s.line=+e.target.value;msg='';$('#say').textContent=INFO.null;meter()}else if('v' in d){const b=off(s.sd);s.v[s.sd][d.v]=+e.target.value;const n=off(s.sd);msg=s.nt?(n<b?'Softer: go on this way.':n>b?'Louder: turn back.':'No change.'):'';if(!s.nt)$('#say').textContent='You hear nothing yet. Hold Null Test first.';meter()}else if('g' in d){s.g[d.g]=+e.target.value;$('#g'+d.g).textContent=db(s.g[d.g]);$('#say').textContent=`System ${+d.g+1} hears the other system at ${db(s.g[d.g])}.`}post()});
addEventListener('message',e=>{const g=e.data?.guide;if(e.source!=parent||!g)return;if(g.act)act(g.act);if(g.go)go(g.go)});
addEventListener('resize',post);document.fonts?.ready.then(post);draw();
