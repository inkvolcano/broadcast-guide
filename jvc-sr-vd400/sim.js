/* Working copy of the JVC SR-VD400 and SR-VDA300: menus, deck buttons and front display. Rules from LPT0789-001B, pages 10 to 14, 21 to 31, 39, 46, 55 to 62 and 86, and LPT0788-001C, pages 13, 14, 21 to 31, 39, 44 to 53 and 72. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),cl=$('l'),gl=cl.getContext('2d'),M=(/m=(\w+)/.exec(location.hash)||[])[1]=='300'?'300':'400',A4=M=='400',TB=MENUS[M],ALL={};
for(const t of TB)for(const s of t.s){ALL[t.n+'>'+s.n]={T:t,S:s,grp:1};s.items.forEach((i,k)=>{i.opt=i.o?i.o.split('|').map(x=>x.replace('*','')):[];i.val=i.o?i.opt.indexOf(valOf(i)):0;ALL[t.n+'>'+s.n+'>'+i.n]=Object.assign(i,{T:t,S:s,k})})}
const find=n=>Object.values(ALL).find(i=>i.opt&&i.n==n),V=n=>{const i=find(n);return i?i.opt[i.val]:''},CH=['12','L-1','L-2','F-1','I-1'],TP={D:'D-VHS',S:'S-VHS',V:'VHS',T:'D-Theater'};
let on=true,md='stop',rate=0,pos=0,tape=A4?'D':'S',dv=A4,ch=0,spd=0,timer=0,ui=null,scan=0,say='',bl=true,tm=0,door=1,dm=0,itr=0,cal=0,calDone=0,asi=0,sig=1,dnr=1,et=0,holdT=0;
const p2=n=>String(n).padStart(2,'0'),hms=t=>{t=Math.max(0,Math.floor(t));return Math.floor(t/3600)%10+':'+p2(Math.floor(t/60)%60)+':'+p2(t%60)},clk=()=>{const m=59+Math.floor(tm/60);return p2(12)+':'+p2(m%60)};
const pro=()=>!A4&&dv&&asi,spds=()=>A4?(dv?['HS','STD','LS3','LS5']:['SP','EP']):dv?['AUTO']:['SP','EP'],sp=()=>{const l=spds();return l[spd%l.length]};
const svhs=()=>tape!='V'&&V('S-VHS MODE')=='ON'||tape=='V'&&(A4?V('S-VHS ET')=='ON':et),fmtRec=()=>dv?'D-VHS':svhs()?tape=='V'?'S-VHS ET':'S-VHS':'VHS';
const pg=l=>pagesOf(l,M).map(x=>`<a href="${urlOf(M)}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' '),esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const S=()=>ui&&ui.T.s[ui.s],cur=()=>ui&&ui.lv==2?S().items[ui.i]:null,txtV=i=>i.n=='PICTURE CONTROL'&&i.val==0&&V(A4?'V. CALIBRATION':'V, CALIBRATION')=='OFF'?'NORM':i.o?i.opt[i.val]:i.v||'';
const rows=s=>s.items.map(i=>({t:i.n,v:txtV(i),c:!!(i.o||i.num)}));
function view(){if(!on)return {k:'off'};if(ui){const s=S();if(A4)return {k:'m4',tabs:TB.map(t=>t.n),tab:TB.indexOf(ui.T),subs:ui.T.s.map(x=>x.n),sub:ui.s,lv:ui.lv,i:ui.i,rows:rows(ui.lv?s:ui.T.s[0]),scan:scan?scan>0?'SCANNING...':'SCAN COMPLETED':''};
  const f1=['PRESS (▲▼), THEN (OK)','PRESS (MENU) TO END'],f2=['SELECT WITH (▲▼) AND (◀▶)','PRESS (MENU) TO END'];if(scan)return {k:'m3',title:'AUTO CHANNEL SET UP',rows:[],foot:['PRESS (MENU) TO END'],scan:scan>0?'SCANNING...':'SCAN COMPLETED'};
  if(ui.lv==0)return {k:'m3',title:'MAIN MENU',rows:TB.map(t=>({t:t.n})),i:TB.indexOf(ui.T),foot:f1};if(ui.lv==1)return {k:'m3',title:ui.T.n,rows:ui.T.s.map(x=>({t:x.n})),i:ui.s,foot:f1};
  if(ui.T.n[0]=='P'){const [a,b]=s.items;return {k:'m3',title:'Password SET UP',rows:[{t:'Password '+txtV(a),w:1},{t:'Lock number '+b.v+'  (0-65534)',w:1},{t:'[P]'}],i:ui.i,foot:['PRESS (◀▶), TO SET','PRESS (MENU) TO END']}}
  return {k:'m3',title:s.t3||(s.flat?ui.T.n:s.n),rows:rows(s),i:ui.i,foot:s.flat?f1:f2}}
 const o=V('SUPERIMPOSE')=='ON'?{type:tape?tape=='T'?'D-VHS':TP[tape]:'',spd:A4?(dv?'D-VHS '+sp():sp()):pro()?'AUTO':sp(),op:md=='cal'?'rec':md,clk:clk()+' PM',ch:CH[ch][0]=='1'?'CH '+CH[ch]:CH[ch],pos:Math.min(1,pos/7200),cnt:hms(pos),rec:{rec:'REC',recp:'REC PAUSE',cal:'REC'}[md]||'',src:CH[ch]=='I-1'?'D-VHS':'',fmt:''}:null;
 if(md=='cal')return {k:'note',a:'VIDEO CALIBRATION',b:['The recorder checks the tape. This takes about 7 seconds.']};
 const none=/^(stop|rec|recp|ff|rew)$/.test(md)&&!(md!='stop'&&rate&&md!='rec'&&S.play)&&CH[ch]=='I-1'&&!(!A4&&asi&&sig);
 return {k:none&&V('GRAY BACK')=='ON'?'gray':'pic',id:M,osd:o,p:md=='play'||md=='ff'||md=='rew'||md=='pause'?pos/3:tm,srch:(md=='ff'||md=='rew')&&wasPlay}}
let wasPlay=0;
function vfd(){const o={cas:!!tape,tm:timer,dv:dv&&!!tape,rec:md=='rec'&&(!itr||bl)||md=='recp'||md=='cal'&&bl,play:/^(play|pause)$/.test(md)||(md=='ff'||md=='rew')&&wasPlay,pause:md=='pause'||md=='recp'};
 const save=V(A4?'POWER SAVE':'POWER SAVE MODE')=='ON',C=()=>{const [h,m]=clk().split(':');return A4?{t:h+m,c:1,pm:'PM'}:{t:h+m+' P',c1:1}};
 if(holdT)return A4?{t:'L-1 '.replace('-1 ','-1'),tm:1}:{t:'  L-1'};
 if(!on)return Object.assign(save?{t:''}:C(),{tm:timer,off:save&&!timer?1:0});
 if(A4){o.th=tape=='T'&&o.play;o.sv=!dv&&svhs()&&!!tape||V('S-VHS ET')=='ON';if(V('DISPLAY')=='OFF'&&!dm)return {t:'',c:1};if(itr&&md=='rec')Object.assign(o,{t:' '+Math.floor(itr/60)+p2(itr%60),c:1});else if(dm==1)Object.assign(o,C());else if(dm==2)o.t=sp();else o.t=(CH[ch][0]=='1'?' '+CH[ch]:CH[ch]);return o}
 const fd=V('FRONT DISPLAY');Object.assign(o,{spd:pro()?'':dv?'':sp(),et,am:1,ring:fd!='OFF',ro:fd=='TAPE RUN'?Math.min(1,pos/7200):.5+Math.sin(tm*5)*.15,ri:fd=='TAPE RUN'?Math.max(0,1-pos/7200):.5+Math.sin(tm*6+1)*.15});const cn=hms(pos).replace(/:/g,'');
 if(itr&&md=='rec')Object.assign(o,{t:' '+Math.floor(itr/60)+p2(itr%60),c1:0});else if(dm==0)Object.assign(o,{t:' '+cn,c1:1,c2:1});else if(dm==1)o.t=CH[ch][0]=='1'?'  '+CH[ch]:CH[ch];else if(dm==2)Object.assign(o,C());else Object.assign(o,{t:' '+hms(7200-pos).replace(/:/g,''),c1:1,c2:1,rem:1});return o}
const panel=()=>({on,door,vfd:vfd(),dnr:on&&dnr,set:on&&et,asiin:!A4&&asi&&sig?1:0,asirec:!A4&&asi?(md=='rec'&&pro()?'o':1):0});
function tip(){let h='';const i=cur(),s=S();
 if(!on)h=timer?`<b>Timer standby</b><p>Press TIMER to stop it, and then POWER.</p><p>${pg(39)}</p>`:`<b>Off</b><p>Press POWER.</p><p>${pg(P2(21,21))}</p>`;
 else if(i)h=`<b>${esc(i.n)}</b><p>${esc(i.what)} ${esc(i.x||'')}</p>${i.o?`<p>Choices: ${esc(optText(i.o))}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`;
 else if(ui){const u=ui.lv&&!s.flat;h=`<b>${esc(u?s.n:ui.T.n)}</b><p>${esc((u?s.what:ui.T.what)||'')} ${A4?ui.lv?s.items.length?'▼ goes to the settings. ◀ ▶ chooses another group.':'The manual does not picture this whole screen, so the working copy stops here.':'◀ ▶ chooses a tab and ▼ goes in.':'▲ ▼ chooses a line and OK opens it.'}</p><p>${pg((u?s:ui.T).p)}</p>`}
 else{const x={stop:['Stopped','PLAY plays and REC records. MENU opens the menu.',21],play:['Playing','REW and FF search, PAUSE stops the picture.',21],pause:['Still picture','PLAY goes on.',P2([31,32],[31,32])],ff:[wasPlay?'Searching forward':'Winding forward',wasPlay?'PLAY goes back to normal speed.':'STOP stops the tape.',P2([21,31],[21,31])],rew:[wasPlay?'Searching backward':'Rewinding',wasPlay?'PLAY goes back to normal speed.':'STOP stops the tape.',P2([21,31],[21,31])],rec:['Recording',`${fmtRec()} in ${sp()} mode from ${CH[ch][0]=='1'?'channel '+CH[ch]:CH[ch]}.${itr?' It stops after the time on the display.':' Press REC again to choose how long, in steps of 30 minutes.'}`,P2([26,27,28],pro()?45:[26,28])],recp:['Recording pause','PLAY goes on.',P2(27,27)],cal:['Video calibration','The recorder checks the tape before it records.',P2([27,56],[26,49])]}[md];h=`<b>${x[0]}</b><p>${x[1]}</p><p>${pg(x[2])}</p>`}
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
const SW=[['Tape','tape',[['','None'],['D','D-VHS'],['S','S-VHS'],['V','VHS'],...(A4?[['T','D-Theater']]:[])],()=>tape],A4?['Front door','door',[['1','Open'],['0','Closed']],()=>String(door)]:['Signal on DVB-ASI IN','sig',[['1','Yes'],['0','No']],()=>String(sig)]];
$('sws').innerHTML=SW.map(([t,k,l])=>`<div class="sw"><span>${t}</span><div>${l.map(([v,n])=>`<button data-a="${k}:${v}">${n}</button>`).join('')}</div></div>`).join('');
for(const e of document.querySelectorAll('[data-m]'))e.hidden=e.dataset.m!=M;for(const e of document.querySelectorAll('[data-t]'))e.textContent=e.dataset.t.split('|')[A4?0:1];cl.height=A4?176:194;cl.style.aspectRatio=A4?'421/71':'600/112';
let raf=0,A0,L0;function draw(){A0=view();L0=vfd();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,cv.width,cv.height,A0);drawDisp(gl,cl.width,cl.height,L0,M)});tip();for(const [,k,l,f] of SW)l.forEach(([v])=>document.querySelector(`[data-a="${k}:${v}"]`).setAttribute('aria-pressed',v==f()));
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{on,dk:JSON.parse(JSON.stringify(panel()))}}},'*')}
const stop=()=>{md='stop';rate=0;itr=0;cal=0;wasPlay=0},off=()=>{on=false;ui=null;scan=0;stop()};
function menuKey(c){const s=S(),i=cur();
 if(scan){if(c=='back')scan=0;else say=scan>0?'It is still scanning':'Press MENU to close the menu';return}
 const step=(d)=>{if(i.o)i.val=(i.val+d+i.opt.length)%i.opt.length;else if(i.num)i.v=String((+i.v-1+d+99)%99+1);else say=i.n=='Lock number'?'You type the number with the number keys on the remote control':i.n=='BAND'?'The manual shows only this value here. The recorder picks the band by itself during the channel scan':'Press OK on this line'},doA=()=>{if(i.a=='scan'){scan=4}else if(i.a=='reset')say='The i.LINK numbers are reset. Close the menu and connect the devices one by one';else if(i.a=='svc')say='Only for service';else if(i.a=='end')say='This opens its own screen. The working copy stops here, the manual explains the steps';else say='Change this with ◀ ▶'};
 if(A4){if(ui.lv==0){const n=TB.length;if(c=='left'||c=='right'){ui.T=TB[(TB.indexOf(ui.T)+(c=='right'?1:-1)+n)%n];ui.s=0}else if(c=='down'||c=='ok'){ui.lv=1;ui.s=0}return}
  if(ui.lv==1){const n=ui.T.s.length;if(c=='left'||c=='right')ui.s=(ui.s+(c=='right'?1:-1)+n)%n;else if(c=='up'||c=='back'){ui.lv=0;ui.s=0}else if(s.items.length){ui.lv=2;ui.i=0}else say='The working copy stops here';return}
  if(c=='up'){if(ui.i)ui.i--;else ui.lv=1}else if(c=='back')ui.lv=1;else if(c=='down')ui.i=Math.min(s.items.length-1,ui.i+1);else if(c=='ok')doA();else step(c=='right'?1:-1);return}
 const l=ui.lv==0?TB.length:ui.lv==1?ui.T.s.length:s.items.length;
 if(c=='up'||c=='down'){const d=c=='up'?-1:1;if(ui.lv==0)ui.T=TB[(TB.indexOf(ui.T)+d+l)%l];else if(ui.lv==1)ui.s=(ui.s+d+l)%l;else ui.i=(ui.i+d+l)%l}
 else if(c=='back'){if(ui.lv==2)ui.lv=s.flat?0:1;else if(ui.lv==1){ui.lv=0;ui.s=0}else say='This is the first screen. MENU closes it'}
 else if(ui.lv<2){if(c=='ok'){if(ui.lv==0){ui.s=0;ui.lv=ui.T.s[0].flat?2:1;ui.i=0}else{ui.lv=2;ui.i=0}}else say='Press OK to open this line'}
 else if(c=='ok')doA();else step(c=='right'?1:-1)}
function act(a){say='';const [c,v]=String(a).split(':');
 if(c=='tape'){tape=v;pos=0;stop();ui=null;scan=0;dv=v=='D'||v=='T';calDone=0;spd=0;if(v){on=true;timer=0;holdT=0;say=dv?'The recorder saw a D-VHS tape and lit the D-VHS indicator':'The recorder switches on when you put a tape in'}draw();return}
 if(c=='door'){door=+v;draw();return}if(c=='sig'){sig=+v;draw();return}
 if(c=='power'){if(timer){say='Press TIMER first to stop the timer standby'}else if(holdT)say='Press REC LINK first to stop the standby';else if(on){off();if(V('AUTO TIMER')=='ON'){timer=1;say='AUTO TIMER is ON, so the recorder goes to timer standby'}}else on=true;draw();return}
 if(c=='timer'){if(timer){timer=0;say='The timer standby is off. Press POWER to use the recorder'}else if(md=='rec')say='Stop first';else{timer=1;off();say='Timer standby. On the recorder this needs at least one timer program'}draw();return}
 if(c=='reclink'){if(holdT)holdT=0;else if(!tape)say='Put in a tape first';else if(md=='rec')say='Stop first';else{holdT=1;off();say='On the recorder, hold this button for more than 2 seconds. It now waits for a signal on input L-1'}draw();return}
 if(c=='asipow'){if(asi){asi=0;if(md=='rec'&&dv)stop()}else{asi=1;if(!on||CH[ch]!='I-1')say='To record from DVB-ASI, switch on with the POWER button at the upper left and choose I-1 with CH first'}draw();return}
 if(c=='stop'&&!on&&tape){tape='';timer=0;say='The tape is out. This also works while the recorder is off';draw();return}
 if(!on){say='The recorder is off';draw();return}
 if(c=='menu'){if(ui){ui=null;scan=0}else if(md=='rec'||md=='cal')say='Stop first in this working copy';else{ui={T:TB[A4?0:1],lv:0,s:0,i:0}}draw();return}
 if(/^(up|down|left|right|ok|back)$/.test(c)){if(ui)menuKey(c);else say='These buttons work in the menu. Press MENU';draw();return}
 if(ui){say='Close the menu with MENU first';draw();return}
 const need=()=>tape?1:(say='Put in a tape first',0),recs=/^(rec|recp|cal)$/.test(md);
 switch(c){
 case 'play':if(!need())break;if(md=='rec'||md=='cal')break;if(md=='recp'){md='rec';break}md='play';rate=1;wasPlay=1;break;
 case 'pause':if(!need())break;if(md=='rec'||md=='recp'){md=md=='rec'?'recp':'rec'}else if(wasPlay&&md!='stop'){md='pause';rate=0}else say='This works during playback and recording';break;
 case 'stop':if(md=='stop'){if(tape){tape='';dv=false;say='The tape is out'}else say='There is no tape in it'}else stop();break;
 case 'ff':case 'rew':{if(!need())break;if(recs){say='Stop first';break}const d=c=='ff'?1:-1;if(md=='stop'||!wasPlay){md=c;rate=d*120;wasPlay=0}else{md=c;const k=dv?{HS:6,STD:12,LS3:36,LS5:60,AUTO:12}[sp()]:sp()=='EP'?31:11;rate=d*k;say=`Search at ${k} times normal speed${!A4&&dv?' for STD':''}`}break}
 case 'rec':if(!need())break;if(tape=='T'){say='This is a D-Theater tape to play. Put in another tape to record';break}if(md=='rec'){itr=itr>=480?30:itr+30;say=`It stops after ${Math.floor(itr/60)} h ${p2(itr%60)} min`;break}if(recs)break;
  if(!A4&&dv&&!(asi&&CH[ch]=='I-1')){say=CH[ch]!='I-1'?'For PRO HD choose I-1 with CH and switch on the POWER switch at the lower right. For S-VHS or VHS press PRO HD':'Switch on the POWER switch at the lower right first';break}
  wasPlay=0;rate=1;if(!dv&&!calDone&&V(A4?'V. CALIBRATION':'V, CALIBRATION')=='ON'){md='cal';cal=7}else md='rec';break;
 case 'chu':case 'chd':if(recs&&md!='recp'){say='Pause the recording first';break}ch=(ch+(c=='chu'?1:-1)+CH.length)%CH.length;break;
 case 'speed':if(recs)say='Stop first';else if(!A4&&dv)say='PRO HD chooses the speed by itself';else spd=(spd+1)%spds().length;break;
 case 'dvhs':if(recs)say='Stop first';else if(tape!='D')say='This works with a D-VHS tape';else{dv=!dv;spd=0;say=dv?(A4?'D-VHS recording':'PRO HD recording'):'The D-VHS indicator is off. You now record in S-VHS or VHS'}break;
 case 'dnr':dnr=dnr?0:1;break;
 case 'set':if(recs)say='Stop first';else if(tape!='V')say='S-VHS ET works with a VHS tape';else et=et?0:1;break;
 case 'disp':dm=(dm+1)%(A4?3:4);break}
 draw()}
function go(p){on=true;timer=holdT=0;stop();scan=0;say='';const i=ALL[p],t=TB.find(t=>t.n==p);if(i&&!i.grp)ui={T:i.T,lv:2,s:i.T.s.indexOf(i.S),i:i.k};else if(i)ui={T:i.T,lv:i.S.flat?2:1,s:i.T.s.indexOf(i.S),i:0};else if(t)ui={T:t,lv:0,s:0,i:0};draw()}
function tick(dt){bl=!bl;tm+=dt;if(scan>0){scan-=dt;if(scan<=0)scan=-1}if(md=='cal'){cal-=dt;if(cal<=0){md='rec';calDone=1}}else if(rate&&/^(play|rec|ff|rew)$/.test(md)){pos+=rate*dt;if(pos<0){pos=0;stop()}if(pos>7200)stop()}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});cv.addEventListener('click',()=>act(!on?'power':ui?'ok':'menu'));cl.addEventListener('click',()=>act('disp'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',Escape:'menu',m:'menu',Backspace:'back'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(()=>draw());draw();setInterval(()=>tick(.5),500);window.__sim={act,go,ALL,view,panel,tick};
}
