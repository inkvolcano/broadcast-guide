/* Working front panel (manual pp. 5-12, Web Presenter manual pp. 6-10), monitor output (pp. 13-17), switches of the ATEM Streaming Bridge and the setup programs. */
{
const $=q=>document.querySelector(q),m=STM.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||STM[0],br=m.f=='br',dec=m.f=='dec',wp=m.f=='wp',doc=ST_DOCS[m.doc].url;
let S=ST_START(m),W=null,say='Press a button or turn the knob.',pages=wp?[8,9]:[9,10,11],mon=null,sw=[0,0,0,0,0,0,0,0],timer=0,lp=null;
const PL=ST_LISTS.plat[1],link=p=>p.map(n=>`<a href="${doc}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join('');
const pub=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:br?{sw}:{sp:{...S}}}},'*');
const paint=()=>{if(!br){const c=$('#lcd');ST_LCD(c.getContext('2d'),c.width,c.height,S,m);if(!dec){const q=$('#mon canvas');ST_MON(q.getContext('2d'),q.width,q.height,S,m)}const a=$('[data-k=onair]');if(a)a.classList.toggle('lit',S.on&&!S.fail||S.fail&&!S.blink);$('[data-k=lock]').classList.toggle('lit',wp&&S.lock)}pub()};
const NP={menu:()=>S.scr=='nomenu',std:()=>S.scr=='stdlist'};
const draw=()=>{if(br){document.querySelectorAll('.sw button').forEach((b,i)=>b.setAttribute('aria-pressed',!!sw[i]));$('#ds').innerHTML=`${sw[7]?'Switch 8 on: Interlace On':'Switch 8 off: Interlace Off'}. ${sw[6]?'Switch 7 on: Level A output':'Switch 7 off: Level B (Normal) output'}. The other switches have no function printed.`;pub();return}
 $('#say').textContent=say;$('#pg').innerHTML=link(pages);const p=$('#plain');p.hidden=!(NP.menu()||NP.std());
 if(NP.menu())p.innerHTML=`<p>The manual says that the Platform setting is in this menu, but shows only the list that opens. Press SET, or use this button.</p><button type="button" class="b" data-k="openplat" style="min-height:44px;padding:0 16px">Platform</button>`;
 else if(NP.std())p.innerHTML=dec?`<label>Output Standard <select id="stds">${ST_STD.map(x=>`<option ${x==S.std?'selected':''}>${x}</option>`).join('')}</select></label>`:`<p>You can choose from 720p25 up to ${m.uhd?'2160p60':'1080p60'}. The manual does not list the values.</p>`;
 for(const i of document.querySelectorAll('#op input'))i.checked=i.type=='radio'?S.net==i.value:!!S[i.dataset.o];paint()};
const LST=k=>k in ST_LISTS,stop=()=>{S.on=S.fail=false;S.blink=false};
const start=()=>{S.t=0;if(!S.net){S.fail=true;S.on=false;say='ON AIR flashes: the stream could not start, because there is no connection.'}else{S.on=true;S.fail=false;say='You are on air. ON AIR is lit red and the time starts running.'}};
const RP=()=>ST_MENU(m,S).map((r,i)=>r[2]=='h'||r[2]=='x'?0:i+1).filter(Boolean);
const press=k=>{
 if(/^sw\d$/.test(k)&&br){const i=+k[2]-1;sw[i]=sw[i]?0:1;draw();return true}if(br)return false;
 if(k=='hold'){S.lock=!S.lock;say=S.lock?'Locked: the buttons and the knob do nothing now. Hold LOCK for 2 seconds to unlock.':'Unlocked.';pages=wp?[9]:[10];draw();return true}
 const key=/^(onair|off|call|menu|set|lock|1|2|3|nums|cw|ccw|openplat)$/.test(k);
 if(k=='lock'){say=S.lock?'Hold LOCK for 2 seconds to unlock.':'Hold LOCK for 1 second to lock the panel.';pages=wp?[9]:[10];draw();return true}
 if(key&&S.lock){say='The panel is locked. Hold LOCK for 2 seconds to unlock it.';draw();return true}
 if(k=='onair'&&!dec){if(S.on)say='You are already on air.';else start();S.scr=S.scr=='lang'?'home':S.scr;pages=wp?[8]:[9,10]}
 else if(k=='off'&&!dec){say=S.on||S.fail?'The stream has stopped.':'You are not on air.';stop();pages=wp?[8]:[10]}
 else if(k=='call'&&!dec){say=wp?'The manual says that this button gets a function in a later update.':'The manual does not say what this button does.';pages=wp?[9]:[9]}
 else if(/^(1|2|3|nums)$/.test(k)&&dec){say='The manual does not say what buttons 1, 2 and 3 do.';pages=[9]}
 else if(k=='menu'){pages=wp?[8,9]:[9];if(S.scr=='home'){S.scr=m.f=='enc'?'nomenu':'menu';S.cur=0;say='The Live Stream menu. Turn the knob to a setting and press SET.';if(m.f=='enc')say='The Live Stream menu.'}
  else if(LST(S.scr)&&S.scr!='lang'||S.scr=='stdlist'){S.cur=S.scr=='src'?3:S.scr=='plat'?4:wp?2:1;S.scr=m.f=='enc'?'nomenu':'menu';say='One step back.'}
  else if(S.scr=='lang')say='Choose your language with the knob and press SET.';else{S.scr='home';say='Back at the home screen.'}}
 else if(k=='openplat'||k=='set'&&S.scr=='nomenu'){S.scr='plat';S.cur=S.plat;pages=[9];say='Turn the knob to a platform and press SET.'}
 else if(k=='set'){pages=wp?[8,9]:[9];
  if(S.scr=='home')say='Press MENU first.';
  else if(LST(S.scr)){const l=S.scr;S[l]=S.cur;const n=ST_LISTS[l][1][S.cur];if(l=='lang'){S.scr='home';say=`Language: ${n}.${S.cur?' This practice panel stays in English.':''}`;pages=[6]}else{say=`Chosen: ${n}. Press MENU to go back.`;if(W){if(l=='src')W.V.src=S.src;if(l=='plat'){const o=W.o('plat'),i=o.indexOf(n.startsWith('Blackmagic')?'Blackmagic Streaming Decoder':n);if(i>=0)W.V.plat=i}}}}
  else if(S.scr=='stdlist')say=dec?'Pick a standard in the list below the display.':'The manual does not show this list.';
  else if(S.cur==0){S.cur=RP()[0];say='Turn the knob to a setting and press SET.'}
  else{const r=ST_MENU(m,S)[S.cur-1][2];if(r=='src'){S.scr='src';S.cur=S.src;say='Choose where the stream comes from.'}else if(r=='std'){S.scr='stdlist';pages=dec?[12]:[8,16];say=dec?'Pick a standard below the display.':'The manual does not show the list with standards.'}else say='The manual does not show the platforms of this list. They are in the setup program below.'}}
 else if(k=='cw'||k=='ccw'){const d=k=='cw'?1:-1;if(LST(S.scr))S.cur=Math.max(0,Math.min(ST_LISTS[S.scr][1].length-1,S.cur+d));
  else if(S.scr=='menu'){if(!S.cur)say='Press SET first to go into the Live Stream menu. The manual does not show the other menus.';else{const r=RP(),i=Math.max(0,Math.min(r.length-1,r.indexOf(S.cur)+d));S.cur=r[i];say=`${ST_MENU(m,S)[S.cur-1][0]}. Press SET to change it.`}}
  else if(S.scr=='stdlist'&&dec){const i=Math.max(0,Math.min(ST_STD.length-1,ST_STD.indexOf(S.std)+d));S.std=ST_STD[i];say=`Output Standard: ${S.std}.`}
  else say='The manual does not say what the knob does here.'}
 else if(k=='stream'&&dec){S.on=!S.on;S.t=0;say=S.on?'A stream comes in: the display shows LIVE.':'The stream has ended.';pages=[10,11]}
 else if(k=='broken'&&!dec){if(S.fail){stop();say='Ready again.'}else{S.on=false;S.fail=true;say='ON AIR flashes: the stream failed to start or stopped unexpectedly. Check the network cable and the streaming settings.'}pages=wp?[8]:[10]}
 else if(k=='lang'){S.scr='lang';S.cur=S.lang=S.lang||0;say='The first time you connect power, you choose a language: turn the knob and press SET. The picture shows these four, the real list may have more.';pages=[6]}
 else if(/^net:/.test(k)){S.net=k.slice(4);say={eth:'Ethernet: a blue sign, or red when you are on air.',usb:'Smartphone: a blue phone sign, or red when you are on air.','':'No sign: there is no network or phone connected.'}[S.net];if(dec&&S.net)say=S.net=='eth'?'Ethernet: a blue network sign.':'Smartphone: a blue phone sign.';if(!S.net&&S.on){S.on=false;S.fail=!dec;say='The connection is gone.'+(dec?'':' ON AIR flashes, because the stream stopped unexpectedly.')}pages=wp?[10]:[12]}
 else if(k=='home'){S.scr='home';say='The home screen.'}
 else return false;draw();return true};
const area=id=>{const a=mon.find(x=>x[0]==id);if(!a)return false;document.querySelectorAll('#mon button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==id));$('#ms').innerHTML=`<b>${a[1]}</b><p>${a[6]}</p>${link([a[7]])}`;pub();return true};
/* build the page */
if(br){$('#unit').hidden=true;$('#dip').hidden=false;$('.sw').innerHTML=[1,2,3,4,5,6,7,8].map(i=>`<button type="button" data-k="sw${i}" aria-label="Switch ${i}"><span>${i}</span></button>`).join('')}
else{const L=dec?['1','2','3']:['onair','off','call'],N={onair:'ON AIR',off:'OFF',call:'CALL',menu:'MENU',set:'SET',lock:'LOCK'};$('.ks').innerHTML=[L[0],'menu',L[1],'set',L[2],'lock'].map(k=>`<button type="button" data-k="${k}">${N[k]||k}</button>`).join('');
 $('#op').innerHTML=[['eth','Network cable'],['usb','Smartphone'],['','No connection']].map(([v,n])=>`<label><input type="radio" name="net" value="${v}">${n}</label>`).join('')+(dec?'<label><input type="checkbox" data-o="on" data-c="stream">A stream comes in</label>':'<label><input type="checkbox" data-o="fail" data-c="broken">The stream fails</label>');
 $('#op').onchange=e=>press(e.target.type=='radio'?'net:'+e.target.value:e.target.dataset.c);
 if(!dec){mon=ST_MON_AREAS(wp);$('#monbox').hidden=false;$('#mon').insertAdjacentHTML('beforeend',mon.map(a=>`<button type="button" data-m="${a[0]}" aria-pressed="false" aria-label="${a[1]}" style="left:${a[2]/14.05}%;top:${a[3]/7.88}%;width:${a[4]/14.05}%;height:${a[5]/7.88}%"></button>`).join(''));$('#ms').innerHTML='<p>Tap a part of the picture. It is redrawn after the picture in the manual, with its values. The video is a test picture.</p>';$('#mon').onclick=e=>e.target.dataset.m&&area(e.target.dataset.m)}}
$('#wt').textContent=br?'ATEM Setup on a computer':wp?'Web Presenter Setup on a computer':'Blackmagic Streaming Setup on a computer';
{const D=ST_WIN(m);W=SETUP_WIN($('#B'),D,()=>pub());W.o=id=>D.tabs.flatMap(t=>t.g.flatMap(g=>g.rows)).find(r=>r.id==id)?.o||[]}
$('#B').addEventListener('click',e=>{const r=e.target.closest('[data-r]')?.dataset.r;if(r=='airbtn'&&!S.on)start();else if(r=='offbtn'){stop();say='The stream has stopped.'}else if(r=='reset'&&!br)S=ST_START(m);else return;draw()});
/* saved settings show on the display too */
$('#B').addEventListener('click',e=>{if(e.target.closest('[data-f=s]')&&dec){if(W.V.src<3)S.src=W.V.src;if(W.V.ostd)S.std=ST_STD[W.V.ostd-1];draw()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||lp=='done'){lp=null;return}press(b.dataset.k)});
document.addEventListener('change',e=>{if(e.target.id=='stds'){S.std=e.target.value;say=`Output Standard: ${S.std}. Both outputs use it.`;draw()}});
{const l=$('[data-k=lock]');if(l){const end=()=>{clearTimeout(timer)};l.onpointerdown=()=>{end();lp=null;timer=setTimeout(()=>{lp='done';press('hold')},S.lock?2000:1000)};l.onpointerup=l.onpointerleave=l.onpointercancel=end;l.oncontextmenu=e=>e.preventDefault()}}
let tick=0;setInterval(()=>{tick++;if(S.fail){S.blink=!S.blink;paint()}if(tick%2==0&&S.on&&!br){S.t++;paint()}},500);
const go=g=>{if(!g)return false;if(g=='switches')return br;if(g=='panel')return !br;if(/^lcd:/.test(g))return !br&&press(g.slice(4));if(/^mon_/.test(g)){const ok=mon&&area(g);if(ok)$('#mon').scrollIntoView({block:'nearest'});return ok}const ok=W.go(g.replace('setup:',''));if(ok)$('#B').scrollIntoView({block:'nearest'});return ok};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)press(g.act)});addEventListener('resize',pub);draw();document.fonts?.ready.then(draw);window.__sim={go,act:press,W,state:()=>({...S,say,sw:[...sw]})};
}
