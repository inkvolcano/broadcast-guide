/* Practice copy of the TR-700: display, four buttons at the display and the buttons on top. Numbers come from the pictures in the manual. */
const M=T7,$=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const GR=[];for(let i=1;i<=12;i++)for(const x of 'Ab')GR.push(String(i).padStart(2,'0')+x);for(let i=13;i<=24;i++)GR.push(i+' ');GR.push('27u');
const TXF={'03A':{'01':'704.200','03':'706.500'}},RXF={'03A':'570.300'};
const F0=()=>({gp:'03A',ch:'01',u:'554.250',lock:false,tl:0});
let S=F0(),on=[1],boot=0,scr='main',ed=null,held=false,feat=null,peek='',talk={T:0},bat=0,off=false,scan=null,T={},msg=['Practice beltpack','Use MENU, SET, UP and DOWN as on the beltpack, or pick a setting from the list to go to it.',['6-12']];
const pw=()=>on.some(x=>x),say=(t,x,p)=>{msg=[t,x,[].concat(p)];draw()},P=k=>M[k].p,order=()=>['main','tx','r1'],user=()=>S.gp[2]=='u';
$('#a').innerHTML=`<div class="pack"><div class="top"><div><span class="lab">BAT/OM <span class="l" id="l-bat"></span></span></div><div><span class="lab">TALK <span class="l" id="l-talk"></span></span><button class="r" data-t="T">TALK</button></div></div>
<div class="side"><div class="k"><button data-a="menu">MENU</button><button data-a="set" id="set">SET</button></div><canvas id="lcd" width="600" height="300" role="img" aria-label="Beltpack display"></canvas><div class="k"><button data-a="up">UP</button><button data-a="down">DOWN</button></div></div></div>
<div class="bar"><button data-a="hold" id="hold">Keep SET down</button><button data-a="scan">MENU + SET, 3 seconds</button><button data-a="lock">UP + DOWN, 3 seconds</button><button data-a="fact">All four, 3 seconds</button></div>
<div class="bar"><button data-a="pw0"></button><button data-a="first">Turn on with MENU down</button></div><div class="say" id="say" aria-live="polite"></div>`;
const pad=(l,r)=>l+' '.repeat(Math.max(0,7-l.length-r.length))+r;
function view(){if(!pw())return {on:false};if(boot)return {t:boot==1?'S20001':'C60001'};if(peek)return typeof peek=='string'?{t:peek}:peek;
 if(feat){const o=M[feat].o[S[feat]][0];return {t:o}}if(scan)return scan.go?{t:'Clr Scn',w:['GP'],blink:'gp',off}:{t:scan.l[scan.i]+' Scn',w:['GP'],blink:[0,2],off};
 if(scr=='main')return {t:pad(S.gp,ed=='ch'?ed_v():S.ch).replace(S.gp,ed=='gp'?ed_v():S.gp),w:['GP','CH'],blink:ed=='ch'?[5,6]:ed=='gp'?[0,2]:null,off};
 const v=ed?ed_v():fq(scr);return {t:v||' ',w:[{tx:'TX',r1:'R1'}[scr]],blink:ed?'all':null,off}}
let edv=null;const ed_v=()=>edv,fq=s=>s=='tx'?(TXF[S.gp]||{})[S.ch]||'':user()?S.u:RXF[S.gp]||'';
function leds(){const R='#ff3a52',o={};if(!pw()||boot)return bat?{bat:R}:o;if(bat)o.bat=R;if(talk.T)o.talk=R;return o}
function draw(){const st={leds:leds(),lcd:view()};TRLCD.draw($('#lcd').getContext('2d'),600,300,st.lcd);document.querySelectorAll('.l').forEach(e=>e.classList.toggle('on',!!st.leds[e.id.slice(2)]));$('#set').classList.toggle('held',held);$('#hold').setAttribute('aria-pressed',held);$('#hold').textContent=held?'Let go of SET':'Keep SET down';
 on.forEach((v,i)=>$(`[data-a=pw${i}]`).textContent='Volume knob: '+(v?'turn off':'turn on'));
 $('#say').innerHTML=`<h3>${esc(msg[0])}</h3><p>${esc(msg[1])}</p><small>Manual: ${msg[2].map(n=>`<a href="${MAN}#page=${NP(n)}" target="_blank" rel="noopener">page ${n}</a>`).join(', ')}</small>`;parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:st}},'*')}
setInterval(()=>{if(ed||scan){off=!off;draw()}else if(off){off=false;draw()}},420);
const tell=k=>say(M[k].n,M[k].what+' '+M[k].how,P(k));
function show(t,ms=1400){peek=t;clearTimeout(T.p);T.p=setTimeout(()=>{peek='';draw()},ms)}
function idle(){ed=null;edv=null;feat=null;scan=null;peek='';held=false;clearTimeout(T.s);clearTimeout(T.p)}
const locked=()=>{if(!S.lock)return false;say('Locked','Hold UP and DOWN together for three seconds to unlock.',P('lock'));return true};
function power(i,menu){if(menu){on=on.map(()=>1)}else on[i]=on[i]?0:1;if(!pw()){idle();boot=0;scr='main';talk={T:0};clearTimeout(T.b);bat=0;return say('Off','The volume knob also switches the beltpack on and off.','3-1')}
 idle();scr='main';talk={T:0};boot=1;bat=1;clearTimeout(T.b);clearTimeout(T.bat);T.bat=setTimeout(()=>{bat=0;draw()},450);
 T.b=setTimeout(()=>{boot=2;draw();T.b=setTimeout(()=>{boot=0;if(menu&&!S.lock){S.gp='01A';S.ch='01';ed='ch';edv='01';T.first=1;say('First use setting','Group 01A, with channel 01 flashing. Choose the channel of this beltpack with UP or DOWN and press SET. Frequencies in user groups are kept.',P('first'))}else if(menu)say('Still locked','While the beltpack is locked, it starts where you left it. MENU at power-on has no effect.',P('lock'));else tell('main')},1000)},1000);
 say('Starting','First the software version, then the version of the frequency plan, each for about a second. The BAT/OM light flashes once: the battery is good.',['3-1','6-13'])}
function step(d){if(scan&&!scan.go){scan.i=(scan.i+1)%scan.l.length;return say('Next best group','Press SET to use this group. The groups here are the two that the pictures in the manual show.',P('scan'))}
 if(!ed)return say(d>0?'UP':'DOWN','Nothing is flashing, so there is nothing to change. Press SET first.',P(scr));
 if(ed=='ch'){if(/ $/.test(S.gp))return say('One channel here','The number of channels differs in groups 13 to 24, and the manual does not give it. So this copy stays on 01.','6-1');let n=+edv+d;if(n>8)n=1;if(n<1)n=8;edv='0'+n}
 else if(ed=='gp')edv=GR[(GR.indexOf(edv)+d+GR.length)%GR.length];
 else if(ed=='tx'){const l=Object.values(TXF[S.gp]);edv=l[(l.indexOf(edv)+d+l.length)%l.length]}else edv=(Math.round((+edv+d*.025)*1000)/1000).toFixed(3);draw()}
function setKey(){if(scan){if(scan.go)return;S.gp=scan.l[scan.i];S.ch='01';scan=null;scr='main';return say('Group '+S.gp+' taken','The beltpack is back on the group and channel screen. Set the base station to the same group.',P('scan'))}
 if(ed){const v=edv,k=ed;ed=null;if(k=='ch'){if(v==S.ch&&!T.first){ed='gp';edv=S.gp;return say('Now the group flashes','Change it with UP or DOWN and press SET. MENU leaves it as it was.',P('main'))}T.first=0;S.ch=v;return say('Channel '+v+' set','The transmitter moves to that channel. Press SET twice more to change the group.',P('main'))}
  if(k=='gp'){S.gp=v;if(+S.ch>1&&/ $/.test(v))S.ch='01';return say('Group '+v.trim()+' set',v=='27u'?'A user group. Its frequencies can be changed in steps of 25 kHz.':'A factory group. Its receive frequencies are fixed.',P('main'))}
  if(k=='tx'){S.ch=Object.keys(TXF[S.gp]).find(c=>TXF[S.gp][c]==v);show({t:pad(S.gp,S.ch),w:['GP','CH']})}else{S.u=v;show({t:S.gp,w:['GP']})}
  return say(v+' MHz set','While you keep SET down, the display shows the group'+(k=='tx'?' and channel':'')+' that this frequency belongs to.',P(k))}
 if(locked())return;T.first=0;if(scr=='main'){ed='ch';edv=S.ch;return say('The channel flashes','Change it with UP or DOWN and press SET. Press SET without changing it to go to the group.',P('main'))}
 const f=fq(scr);if(scr!='tx'&&!user())return say('Fixed in a factory group','SET does nothing here. Receive frequencies can only be changed in a user group, such as 27u.',P(scr));
 if(!f)return say('No frequency to show','The manual does not list the frequencies of this group. Group 03A shows the examples from its pictures.',P(scr));ed=scr;edv=f;say('The frequency flashes','Change it with UP or DOWN and press SET. MENU leaves it as it was.',P(scr))}
function menuKey(){if(scan){scan=null;return say('ClearScan left','The group has not changed.',P('scan'))}if(ed){ed=null;return say('Not changed','MENU stops the change and keeps the old value.','6-12')}const o=order();scr=o[(o.indexOf(scr)+1)%o.length];tell(scr);if(!view().t.trim())say(M[scr].n,'The manual does not list the frequencies of this group, so the display stays empty here. Group 03A shows the examples from its pictures.',P(scr))}
function act(a){const m=a.match(/^pw(\d)$/);if(m)return power(+m[1]);if(a=='first')return power(0,true);if(!pw())return say('The beltpack is off','Turn the volume knob on first.','3-1');if(boot)return;
 if(a.startsWith('tap:')){down(a.slice(4));return setTimeout(()=>up(a.slice(4),60),60)}if(a.startsWith('hold:')){down(a.slice(5));return setTimeout(()=>up(a.slice(5),1500),1500)}
 if(a=='hold'){if(held){held=false;const f=feat;feat=null;if(f)return say(M[f].n+': '+M[f].o[S[f]][1],'Letting go of SET keeps the choice on the display and goes back to the group and channel screen.',P(f));return draw()}if(ed||scan)return say('First finish the change','Press SET to keep it or MENU to leave it.','6-12');if(locked())return;if(scr!='main')return say('Go to the group and channel screen','These settings can only be reached from the group and channel screen. Press MENU until you see it.','6-12');held=true;return say('SET is down','Now press TALK to see its setting. Press it again for the other choice.','6-18')}
 if(held)return say('SET is still down','Press '+'TALK'+', or let go of SET.','6-18');
 if(a=='set')return setKey();if(a=='menu')return menuKey();if(a=='up')return step(1);if(a=='down')return step(-1);
 if(scr!='main'||ed||scan){if(ed||scan)return say('First finish the change','Press SET to keep it or MENU to leave it.','6-12');scr='main'}
 if(a=='lock'){S.lock=!S.lock;show(S.lock?'Loc on':'Loc oFF');return say(S.lock?'Locked':'Unlocked',M.lock.what,P('lock'))}
 if(locked())return;if(a=='scan'){scan={go:true,l:['04b','04A'],i:0};T.s=setTimeout(()=>{if(!scan)return;scan.go=false;say('Clearest group found','The group flashes. UP and DOWN show the next best ones, SET takes the group.',P('scan'))},3000);return say('ClearScan is searching','GP flashes. On the beltpack this takes about 30 seconds, here three.',P('scan'))}
 if(a=='fact'){S=F0();S.gp='01A';S.u='';ed='ch';edv='01';T.first=1;return say('Factory setting','Group 01A, with channel 01 flashing. The frequencies in the user groups are erased. Choose a channel and press SET.',P('fact'))}}
function feature(){if(feat)S.tl^=1;else feat='tl';say(M.tl.n+': '+M.tl.o[S.tl][1],'Press TALK again for the other choice, or let go of SET to keep this one.',P('tl'))}
const lat=()=>S.tl==0;
function down(k){if(!pw())return say('The beltpack is off','Turn the volume knob on first.','3-1');if(boot)return;T['d'+k]=Date.now();if(held)return feature(k);
 T['w'+k]=talk[k];talk[k]=1;draw()}
function up(k,ms){const t=ms??Date.now()-T['d'+k];if(!(k in talk)||held||!talk[k])return;const n='Talk',p=['3-1','6-11'];if(!lat(k)){talk[k]=0;return say(n+' closed','Latching is off, so the button works only while you hold it.',P('tl'))}
 if(t>500){talk[k]=0;return say(n+' closed','You held the button for more than half a second, so talk was on only while you held it.',p)}talk[k]=T['w'+k]?0:1;say(n+(talk[k]?' stays on':' is off'),talk[k]?'A quick tap keeps your microphone open. The TALK light is on. Tap again to close it.':'The TALK light is off and your microphone is closed.',p)}
function goTo(k){if(!M[k])return;idle();boot=0;clearTimeout(T.b);if(!pw())on=on.map(()=>1);scr='main';if(order().includes(k))scr=k;else if(M[k].o&&k!='lock'&&!S.lock){held=true;feat=k}tell(k);if((k=='r1'||k=='tx')&&!fq(k)){S.gp='03A';S.ch='01';draw()}}
for(const b of document.querySelectorAll('[data-t]')){const k=b.dataset.t;b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);down(k)});for(const n of ['pointerup','pointercancel'])b.addEventListener(n,()=>up(k));b.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();down(k)}});b.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();up(k)}});b.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{const q=e.data&&e.data.guide;if(!q)return;if(q.act)act(q.act);if(q.go)goTo(q.go)});addEventListener('resize',draw);if(document.fonts)document.fonts.ready.then(draw);window.__sim={act,down,up,goTo,view,leds,M,get S(){return S},get msg(){return msg}};draw();
