/* Practice beltpack for the voice menu of the BP-6000, BP-5000 and BP-4000. Everything it says is in the two manuals; the page numbers are shown. */
const id=(location.hash.slice(1).match(/b[456]/)||['b6'])[0],b6=id=='b6',b4=id=='b4',M=BP_MENU(id),MAN=b6?'https://products.rtsintercoms.com/binary/F01U350550.pdf':'https://products.rtsintercoms.com/binary/F01U321601_datasheet.pdf',BL={RTS:3,Audiocom:6,'Clear-Com':9},SYS=b6?['Audiocom','Clear-Com']:['RTS','Audiocom','Clear-Com'];
const fresh=()=>Object.fromEntries(M.map(x=>[x.n,x.d])),$=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
let set=fresh(),mode=b6?'Audiocom':'RTS',ch=1,talk=false,send=false,call=0,vol=0,menu=null,voice='',flash=null,lit=true,msg=['Practice beltpack','Press the buttons, or hold CALL and TALK to open the voice menu. What you would hear in the headset is shown as text.',[b6?19:20]];
const pg=b=>b6?b[0]:b[1],say=(t,x,p)=>{msg=[t,x,[].concat(p)];draw()};
const lock=()=>b6||mode=='RTS'?+(set['Channel Lock'].match(/\d/)||[0])[0]:0,two=()=>!b4&&(b6||mode=='RTS'),act_ch=()=>lock()||(two()?ch:1);
const talking=()=>set['Talk Mode']=='On'||(set['Talk Mode']!='Off'&&talk);
$('#a').innerHTML=`<div class="top" id="top"><div class="kn"><i id="kn"></i></div>${b4?'<span class="leds"></span><span class="b" style="visibility:hidden"></span>':`<span class="leds"><span class="l" id="l1"></span><span class="l" id="l2"></span></span><button class="b c" data-a="chan"><s>1</s><s>2</s>Chan</button>`}<span class="leds"><span class="l" id="lc"></span></span><button class="b" data-a="call">Call</button><span class="leds"><span class="l round" id="lt"></span></span><button class="b t" data-a="talk">Talk</button></div>
<div class="voice" aria-live="polite"><small id="vs"></small><b id="v"></b></div>
<div class="bar"><button class="go" data-a="both" id="both"></button><button data-a="idle" id="idle">Wait 15 seconds</button><button data-a="vol-">Volume down</button><button data-a="vol+">Volume up</button></div>
<div class="bar"><button data-a="in">Someone calls${b4?'':' on this channel'}</button>${b4?'':'<button data-a="in2">Someone calls on the other channel</button>'}</div>
<div class="bar"><label>System <select id="sys">${SYS.map(s=>`<option>${s}</option>`).join('')}</select></label><button data-a="plug">Plug in the cable</button>${b6?'':'<button data-a="sense">Plug in with CALL and TALK held</button>'}<button data-a="fw">Plug in with TALK held</button></div><div class="say" id="say"></div>`;
let blinkT=0;
function draw(){const L=(q,c)=>{const e=$(q);if(e)e.className='l'+(q=='#lt'?' round':'')+(c?' '+c:'')},dim=set.LEDs=='DIM',beat=dim||lit;$('#top').classList.toggle('dim',dim);
 let c1=two()&&act_ch()==1,c2=two()&&act_ch()==2,ca=send,t=talking();
 if(call==1)ca=b6?beat:true;if(call==2){if(b6){if(act_ch()==1)c2=beat;else c1=beat}else ca=true}
 if(menu)ca=t=menu.wink?lit:true;if(flash){c1=c1&&flash.on;c2=c2&&flash.on;ca=t=flash.on}
 L('#l1',c1&&'blue');L('#l2',c2&&'blue');L('#lc',ca&&(b6?'red':'blue'));L('#lt',t&&'red');$('#kn').style.transform=`rotate(${vol*20-40}deg)`;
 $('#vs').textContent='Voice in the headset';$('#v').textContent=voice?'“'+voice+'”':'No voice now';$('#both').textContent=menu?'Hold CALL and TALK: leave and keep':'Hold CALL and TALK for 3 seconds';$('#idle').disabled=!menu;$('#idle').style.opacity=menu?1:.5;
 $('#say').innerHTML=`<h3>${esc(msg[0])}</h3><p>${esc(msg[1])}</p><small>Manual: ${msg[2].map(n=>`<a href="${MAN}#page=${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ')}</small>`}
setInterval(()=>{if(call||menu?.wink){lit=!lit;if(menu?.wink&&--menu.wink<=0){menu.wink=0;lit=true}draw()}},500);
function blink(n){clearInterval(blinkT);let k=0;flash={on:true};draw();blinkT=setInterval(()=>{k++;if(k>=n*2){clearInterval(blinkT);flash=null}else flash={on:k%2==0};draw()},1500/n)}
function open(i=0){menu={i,v:{...set},heard:false,wink:2};call=0;send=talk=false;const x=M[0];voice=i?M[i].n:'Program Menu, '+x.n;info()}
function info(){const x=M[menu.i];say(x.n,x.what+(x.only?' The manual lists this menu for '+x.only+' mode only.':'')+' Press TALK to hear the setting, and again for the next choice. CALL goes to the next menu.',x.pp||x.p)}
function leave(keep){const v=menu.v;menu=null;if(!keep){voice='';return false}voice='Exit';const reset=v['Factory Reset']=='Yes',kill=v['Send Mic Kill']=='Yes',changed=!b6&&v.Mode!=mode;set={...v,'Factory Reset':'No','Send Mic Kill':'No'};if(!b6)mode=v.Mode;
 if(reset){set=fresh();mode=b6?'Audiocom':'RTS';ch=1;say('Back to factory settings','Every setting is back to its default. The lights blink '+BL[mode]+' times in three seconds, which stands for '+mode+' mode.',pg([[18,26],[19,28]]));blink(BL[mode]);return true}
 say('Settings kept',(kill?'The mic kill signal has now been sent down the party line. ':'')+(changed?'The lights blink '+BL[mode]+' times in three seconds, which stands for '+mode+' mode.':'Your changes work now, and stay after the power has been off.'),kill?pg([[19,25],[20,27]]):pg([19,20]));if(changed)blink(BL[mode]);return true}
function act(a){const cur=menu&&M[menu.i];
 if(a=='both'){if(menu)leave(true);else open();return}
 if(a=='idle'){if(menu){leave(false);say('Menu closed by itself','After 15 seconds without a press the beltpack leaves the menu. Nothing you changed is kept.',pg([19,20]))}return}
 if(a=='vol+'||a=='vol-'){vol=Math.max(-5,Math.min(9,vol+(a=='vol+'?1:-1)));say('Volume '+(a=='vol+'?'up':'down'),'Turn the knob clockwise for louder and counterclockwise for softer. The manual gives no scale for it.',pg([27,29]));return}
 if(a=='in'||a=='in2'){const was=menu;if(menu)leave(false);const o=a=='in2';if(o&&!two()){say('One channel in this mode','The pin list of the 3-pin connector has two channels only for RTS systems. '+mode+' uses it for one.',10);return}
  call=o?2:1;lit=true;voice='';clearTimeout(act.t);act.t=setTimeout(()=>{call=0;draw()},8000);
  say(was?'A call closed the menu':'Incoming call',(was?'A call that comes in while the menu is open closes it, and nothing you changed is kept. ':'')+(b6?(o?'The light of the other channel '+(set.LEDs=='DIM'?'lights up solid, because the lights are set to DIM.':'blinks every half second.'):'The CALL light '+(set.LEDs=='DIM'?'lights up solid, because the lights are set to DIM.':'flashes every half second.')):'The CALL light comes on for any call on the network.')+(set['Incoming Call Beep']=='On'?' You also hear a beep.':''),pg([was?[9,19]:9,was?[9,20]:9]));return}
 if(a=='plug'||a=='sense'||a=='fw'){menu=null;call=0;talk=send=false;const s=$('#sys').value;if(a=='fw'){voice='X.X.X';say('Firmware version','You hear the version number. X.X.X stands for the number, as in the manual.',pg([18,19]));return}
  voice='';if(b6||a=='sense'){mode=s;if(!b6)set.Mode=s;say('Set to '+s,'The beltpack found out by itself which system it is on. The lights blink '+BL[s]+' times in three seconds, which stands for '+s+'. This works only if the network already has power when you plug in.',pg([[17,18],[18,19]]));blink(BL[s]);return}
  say(s==mode?'Started in '+mode+' mode':'Still in '+mode+' mode','Without the two buttons held, the beltpack starts in the mode it had last. The lights blink '+BL[mode]+' times in three seconds, which stands for '+mode+'.'+(s==mode?'':' The network is '+s+', so it may not work properly. Hold CALL and TALK while you plug in, or set the mode in the menu.'),[18,19]);blink(BL[mode]);return}
 if(menu){if(a=='call'){menu.i=(menu.i+1)%M.length;menu.heard=false;voice=M[menu.i].n;info()}
  else if(a=='talk'){const o=cur.o;if(menu.heard)menu.v[cur.n]=o[(o.indexOf(menu.v[cur.n])+1)%o.length];const first=!menu.heard;menu.heard=true;const v=menu.v[cur.n];voice=v;say(cur.n+': '+v,(first?'The first press only tells you the current setting. Press TALK again for the next choice. ':'')+(v==cur.d?'This is the factory setting. ':'')+'To keep a change, hold CALL and TALK to leave the menu.',cur.p)}
  else if(a=='chan')say('Chan does nothing described here','The manual says nothing about the Chan button while the menu is open.',pg([19,20]));return}
 voice='';
 if(a=='chan'){if(!two()){say('One channel in this mode','The pin list of the 3-pin connector has two channels only for RTS systems. '+mode+' uses it for one.',10);return}if(lock()){say('Channel locked','Channel Lock is set to channel '+lock()+', so the beltpack works only on that channel.',pg([23,25]));return}ch=3-ch;call=0;say('Channel '+ch,'Each press changes to the other channel. The blue light shows the one in use.',pg([27,29]));return}
 if(a=='call'){send=true;clearTimeout(act.s);act.s=setTimeout(()=>{send=false;draw()},1500);say('Calling','Sends a call signal to the other stations on channel '+act_ch()+'.'+(b6?' The CALL light is on while you call.':''),9);return}
 if(a=='talk'){const t=set['Talk Mode'];if(t=='On'||t=='Off')say('Talk is always '+t.toLowerCase(),'That is how Talk Mode is set in the voice menu, so the button changes nothing.',pg([21,23]));
  else if(t=='Momentary'){talk=true;clearTimeout(act.m);act.m=setTimeout(()=>{talk=false;draw()},1500);say('Talk, while you hold it','Talk Mode is Momentary: the microphone is open only while you hold the button.',pg([21,23]))}
  else{talk=!talk;say('Talk '+(talk?'on':'off'),'A short press turns the microphone on or off. A press longer than 400 milliseconds does not latch.',pg([21,23]))}}}
function goTo(n){const i=M.findIndex(x=>x.n==n);if(i<0)return;open(i)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)act(g.act);if(g.go)goTo(g.go)});draw();
