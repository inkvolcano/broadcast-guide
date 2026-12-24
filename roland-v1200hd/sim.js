/* Practice panel of the V-1200HD: the four front buttons, the power button, the lights and the setup menu on MULTI-VIEW 2. */
(()=>{
const {PG,ASK,lights}=window.V12H,OM='https://static.roland.com/assets/media/pdf/V-1200HD_v12_eng03_W.pdf',$=q=>document.querySelector(q),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const S={sw:1,pw:1,mains:1,dc:0,link:1,stick:0,aud:'analog',pg:null,i:0,ask:null,file:null,name:'SHOW1',files:[]};let why={t:'Setup menu',s:'Press MENU to open the menu on the monitor.',p:26};
$('#a').innerHTML=`<div class="mon"><h3>Monitor on HDMI OUT MULTI-VIEW 2</h3><canvas width="1204" height="803" aria-label="Setup menu"></canvas></div>
<div class="pan"><div class="ks">${[['menu','MENU'],['enter','ENTER'],['dec','DEC'],['inc','INC']].map(([a,n])=>`<div>${n}<button class="k" data-a="${a}" aria-label="${n}"></button></div>`).join('')}</div><div class="ld">${[['lk','LINK'],['fan','FAN'],['dc','DC'],['ac','AC']].map(([a,n])=>`<div>${n}<i id="l_${a}"></i></div>`).join('')}</div><div class="pw">Power<button class="k" data-a="power" aria-label="Power button">⏻</button></div></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<h3>Practice: change what is connected</h3><div class="pr">${[['sw','Main switch at the rear'],['mains','Power cord'],['dc','24 V power on DC IN'],['link','V-1200HDR or computer'],['stick','USB flash drive'],['file','Put two example files on the drive']].map(([a,n])=>`<button class="b" data-a="t:${a}">${n}</button>`).join('')}</div>
<p class="sm">File names here are examples. Nothing is really saved or deleted.</p>`;
const cv=$('canvas'),g=cv.getContext('2d'),power=()=>S.sw&&(S.mains||S.dc)&&S.pw,rows=()=>{const P=PG[S.pg];return !P?[]:P.files?S.files.map(f=>[f,'x:'+P.files,'',30]):P.it};
const say=(t,s,p=30)=>why={t,s,p};
function screen(){g.setTransform(1204/903,0,0,1204/903,0,0);g.fillStyle='#0f0f0f';g.fillRect(0,0,903,602);const C='600 27px "Barlow Semi Condensed",Arial,sans-serif',ch=(s,x,y,c='#f4f4f4')=>{g.font=C;g.fillStyle=c;g.textAlign='center';[...s].forEach((q,i)=>g.fillText(q,x+14.05*(i+.5),y,13))};
 const msg=t=>{g.fillStyle='#9aa3a5';g.font='500 24px Barlow,Arial,sans-serif';g.textAlign='center';t.forEach((s,i)=>g.fillText(s,451,290+i*34))};
 if(!power())return msg(['The V-1200HD is off.']);if(!S.pg&&!S.ask)return msg(['The multi-view is on this monitor.','Press MENU to open the setup menu.']);
 if(S.ask||!PG[S.pg].pic)return msg([`${(S.ask?ASK[S.ask]:PG[S.pg]).t}`,'The manual does not picture this page.','Its lines are in the plain list below.']);
 ch('Setup Menu',9,39);g.fillStyle='#f4f4f4';g.fillRect(9,48,437,2);PG.main.it.forEach((r,i)=>{const y=111+i*36.4;ch(r[0],9,y);if(i==S.i){g.fillStyle='#f4f4f4';g.fillRect(376,y-28,70,34)}ch('ENTER',376,y,i==S.i?'#0f0f0f':undefined)})}
function draw(){S.i=Math.max(0,Math.min(S.i,rows().length-1));screen();const L=lights(S);for(const k of ['lk','fan','dc','ac'])$('#l_'+k).className=L[k]?'on':'';
 for(const k of ['sw','mains','dc','link','stick'])$(`[data-a="t:${k}"]`).setAttribute('aria-pressed',!!S[k]);
 const l=$('#list'),P=PG[S.pg],show=power()&&(S.ask||S.pg&&!P.pic);l.hidden=!show;if(show){if(S.ask){const A=ASK[S.ask];l.innerHTML=`<b>${A.t}${S.file?': '+esc(S.file):''}</b><p>Push ENTER to execute.</p><p>ENTER goes on. MENU stops it.</p>`}else{const typing=document.activeElement&&document.activeElement.id=='nm';if(!(typing&&S.pg=='sas'))l.innerHTML=`<b>${P.t}</b>${P.info?P.info.map(x=>`<p>${x}</p>`).join(''):''}${S.pg=='sas'?`<label class="sm" style="color:#3d484b" for="nm">File name</label><input id="nm" maxlength="8" value="${esc(S.name)}">`:''}${rows().map((r,i)=>`<button data-a="row:${i}" class="${i==S.i?'on':''}">${esc(r[0])}</button>`).join('')||(P.info?'<p>The manual does not print a version number.</p>':`<p>${S.stick?'There is no settings file on this drive.':'No USB flash drive is connected.'}</p>`)}`}}
 $('#why').innerHTML=`<b>${esc(why.t)}</b><p>${esc(why.s)}</p><p><a href="${OM}#page=${why.p}" target="_blank" rel="noopener">Owner’s Manual page ${why.p}</a></p>`;
 parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{sw:S.sw,pw:power()?1:0,link:S.link,dc:S.dc,aud:S.aud,stick:S.stick,lt:L}}},'*')}
const tell=()=>{const r=rows()[S.i],P=PG[S.pg];if(r&&r[2])say(r[0],r[2]);else if(P)say(P.t,P.s,P.p)};
const open=p=>{S.pg=p;S.i=0;S.ask=null;S.file=null;say(PG[p].t,PG[p].s,PG[p].p)};
const ask=(a,f)=>{S.ask=a;S.file=f||null;say(ASK[a].t,ASK[a].s+' Press ENTER to go on, or MENU to stop.')};
const need=()=>S.stick?1:(say('USB flash drive','Connect a USB flash drive to the port on the front first. The manual does not say what the unit shows without one.'),0);
function enter(){if(S.ask){const a=S.ask,A=ASK[a],f=S.file;if(a!='fac'&&!need())return;if(a=='new'&&!S.files.includes(f))S.files.push(f);if(a=='rm')S.files=S.files.filter(x=>x!=f);if(a=='fmt')S.files=[];S.ask=null;S.file=null;S.pg=a=='new'||a=='over'||a=='rm'?'bak':'main';S.i=0;say(A.t,A.done+' The manual does not say which page comes next. Here it goes back to the list.');return}
 if(!S.pg)return say('ENTER','Confirms a line of the setup menu. Open the menu with MENU first.',16);
 const r=rows()[S.i];if(!r)return;const q=r[1];if(q[0]=='x'){const a=q.slice(2);if(!need())return;if(a=='new'&&!S.name)return say('Save As','Type a file name first.');return ask(a,a=='new'?S.name+'.V12':r[0])}if(ASK[q])return ask(q);open(q)}
function menu(){if(S.ask){const A=ASK[S.ask];S.ask=null;S.file=null;S.pg=A.up;S.i=0;say(A.t,'Stopped. Nothing has changed.');return}if(!S.pg){open('main');return}const u=PG[S.pg].up;if(u)open(u);else{S.pg=null;say('MENU','The menu is closed.',26)}}
function act(a){const [c,v]=a.split(/:(.*)/);
 if(c=='power'){if(!S.sw||!(S.mains||S.dc)){say('Power button','It only works while the main switch at the rear is on and there is power.',16)}else{S.pw=S.pw?0:1;S.pg=S.ask=null;say('Power button',S.pw?'The V-1200HD is on. It needs a few seconds before it works normally.':(S.stick?'The V-1200HD is off. Next time, take out the USB flash drive first, or the unit may not start correctly.':'The V-1200HD is off.'),12)}}
 else if(c=='t'){if(v=='file'){if(need()){S.files=['SHOW1.V12','SHOW2.V12'];say('Example files','There are two settings files on the drive now. Open Backup or Restore to use them.')}}
  else{S[v]=S[v]?0:1;if(!power())S.pg=S.ask=null;if(v=='stick'){S.files=[];if(S.ask&&S.ask!='fac')S.ask=null}
   const T={sw:['Main switch',S.sw?'Main power is on. Now the power button on the front works.':'Main power is off. The power button on the front does nothing.',12],mains:['Power cord',S.mains?'The AC light is on: there is mains power.':'The AC light is off.'+(S.dc?' The unit goes on with the 24 V power.':''),12],dc:['24 V power',S.dc?'The DC light is on. If mains power stops, the unit changes over by itself.':'The DC light is off.',12],link:['Controller',S.link?'The LINK light is on: the panel or computer is connected.':'The LINK light is off.',27],stick:['USB flash drive',S.stick?'The drive is in the front port. A new drive must be formatted on the V-1200HD first.':'The drive is out.',30]}[v];say(...T)}}
 else if(c=='aud'){S.aud=v;say('Audio selector switch',v=='aes'?'AUDIO IN and AUDIO OUT are digital (AES/EBU) now.':'AUDIO IN and AUDIO OUT are analog now.',22)}
 else if(!power()){S.sw=S.pw=1;if(!S.dc)S.mains=1;say('Power','The V-1200HD was off, so it is turned on first.',12);if(c=='go')act('go:'+v)}
 else if(c=='menu')menu();else if(c=='enter')enter();else if(c=='inc'||c=='dec'){if(!S.pg&&!S.ask)say(c.toUpperCase(),'Moves through the setup menu. Open the menu with MENU first.',16);else if(!S.ask){S.i+=c=='inc'?1:-1;S.i=Math.max(0,Math.min(S.i,rows().length-1));tell()}}
 else if(c=='row'){S.i=+v;enter()}
 else if(c=='go'){if(/^(fmt|bak|sas|sav|del|res)$/.test(v))S.stick=1;if(ASK[v])ask(v);else if(PG[v])open(v)}
 draw()}
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){b.blur&&b.closest('#list')&&b.blur();act(b.dataset.a)}});
cv.addEventListener('click',e=>{if(!power()||S.pg!='main'||S.ask)return;const r=cv.getBoundingClientRect(),y=(e.clientY-r.top-8)/(r.height-16)*602,i=Math.floor((y-83)/36.4);if(i>=0&&i<5){S.i=i;tell();draw()}});
addEventListener('input',e=>{if(e.target.id=='nm')S.name=e.target.value.replace(/[^\w-]/g,'')});
addEventListener('message',e=>{const m=e.data&&e.data.guide;if(!m)return;if(m.act)act(m.act);if(m.go)act('go:'+m.go)});
addEventListener('resize',draw);window._sim={S,act,open:p=>act('go:'+p)};draw();document.fonts?.load?.('600 27px "Barlow Semi Condensed"').then(draw)})();
