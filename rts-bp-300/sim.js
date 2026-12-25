/* Practice BP300 (a), BP300L (b), BP317 (c): switches, buttons and the call light. */
const id=(location.hash.slice(1).match(/^[abc]/)||['a'])[0],c=id=='c',MAN='https://products.rtsintercoms.com/download/'+(c?98047:98046),$=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>]/g,q=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[q]));
let mic=0,push=0,ch=1,call=0,inc=0,blink=0,T={},msg=['Practice beltpack',c?'Move the MIC switch to ON, or hold (ON).':'Move the MIC switch, choose a channel, or hold the button.',c?[11]:[13]];
const say=(t,x,p)=>{msg=[t,x,p];draw()},open=()=>c?mic!=0:mic||push;
$('#a').innerHTML=(c?`<div class="pan"><div class="sw"><b>MIC</b><div><button data-k="on">ON<small>stays</small></button><button data-k="off">OFF<small>middle</small></button><button data-k="mom">(ON)<small>hold</small></button></div></div><div class="kn"><i></i><b>VOLUME</b></div></div>`
:`<div class="pan"><div class="sw"><b>MIC</b><div><button data-k="on">ON</button><button data-k="off">OFF</button></div></div><div class="sw"><b>CH</b><div><button data-k="c1">1</button><button data-k="c2">2</button></div></div><div class="kn"><i></i><b>VOLUME</b></div><button class="cap ${id}" data-k="${id=='a'?'push':'call'}">${id=='a'?'MIC<br>ON':'CALL'}</button></div>`)
+`<div class="st"><span id="s1"></span><span id="s2"></span></div><div class="say" id="say" aria-live="polite"></div>${id=='b'?'<div class="bar"><button data-a="in">A call comes in</button></div>':''}`;
function draw(){const on=k=>({on:c?mic==-1:mic,off:!mic,mom:mic==1,c1:ch==1,c2:ch==2})[k],lit=call||(inc&&blink);
 for(const b of document.querySelectorAll('.sw button'))b.setAttribute('aria-pressed',!!on(b.dataset.k));const q=$('.cap.b');if(q)q.classList.toggle('lit',!!lit);
 $('#s1').textContent='Microphone '+(open()?'on':'off');$('#s1').className=open()?'live':'';$('#s2').textContent=c?'One channel':'Channel '+ch;
 $('#say').innerHTML=`<h3>${esc(msg[0])}</h3><p>${esc(msg[1])}</p><small>Manual: ${msg[2].map(n=>`<a href="${MAN}#page=${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ')}</small>`;
 parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{mic:c?mic:!!mic,ch,leds:lit?{call:1}:{}}}},'*')}
function stop(){inc=0;blink=0;clearInterval(T.i);clearTimeout(T.e)}
function down(k){if(k=='on'){mic=c?-1:1;return say('Microphone on','It stays on until you move the switch back.',c?[4,11]:[5,13])}if(k=='off'){mic=0;return say('Microphone off','The others no longer hear you. You still hear them.',c?[4,11]:[5,13])}
 if(k=='mom'){mic=1;return say('Microphone on while you hold','Let go and the switch goes back to the middle.',[4,11])}
 if(k=='c1'||k=='c2'){ch=+k[1];stop();return say('Channel '+ch,'You talk and listen on channel '+ch+'.',[5,13])}
 if(k=='push'){push=1;return say('Microphone on while you hold','Good for short messages, for example in a noisy place.',[5,13])}
 if(k=='call'){stop();call=1;return say('Call signal on channel '+ch,'All units on this channel get your call signal.',[5,13])}}
function up(k){if(k=='mom'&&mic==1){mic=0;say('Microphone off','The switch is back in the middle.',[4,11])}if(k=='push'&&push){push=0;say(mic?'Microphone still on':'Microphone off',mic?'The MIC switch is on ON, so the microphone stays on.':'You let go of the button.',[5,13])}if(k=='call'){call=0;draw()}}
function act(a){const m=a.match(/^(tap|hold):(\w+)$/);if(m){down(m[2]);setTimeout(()=>up(m[2]),m[1]=='tap'?120:1600);return}if(a=='in'&&id=='b'){stop();inc=1;blink=1;T.i=setInterval(()=>{blink^=1;draw()},150);T.e=setTimeout(()=>{stop();draw()},4000);say('Someone calls on channel '+ch,'The CALL button flashes 2 to 5 times a second.',[5])}}
function goTo(k){const x=B3_SET[k];if(x)say(x.n,x.what,B3P(x,id))}
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);down(k)});for(const n of ['pointerup','pointercancel'])b.addEventListener(n,()=>up(k));b.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();down(k)}});b.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();up(k)}});b.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a)act(a.dataset.a)});addEventListener('message',e=>{const q=e.data&&e.data.guide;if(!q)return;if(q.act)act(q.act);if(q.go)goTo(q.go)});addEventListener('resize',draw);if(document.fonts)document.fonts.ready.then(draw);window.__sim={act,goTo,get msg(){return msg},get S(){return {mic,push,ch,call,inc}}};draw();
