/* Working copy of the JVC SR-DVM700 and SR-DVM600: SET UP menu, deck buttons and front display. Rules from LPT1135-001A, pages 12 to 14, 19 to 21, 24, 31, 33, 50, 51, 56, 57 and 60 to 65. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),cl=$('l'),gl=cl.getContext('2d'),M=(/m=(\w+)/.exec(location.hash)||[])[1]=='600'?'600':'700',TB=MENU.filter(t=>!t.dv),DVS=MENU.find(t=>t.dv),ALL={};
for(const t of MENU)for(const s of t.s){s.items=own(s.items,M);s.items.forEach((i,k)=>{i.opt=i.o?i.o.split('|').map(x=>x.replace('*','')):[];i.val=i.o?i.opt.indexOf(valOf(i)):0;ALL[t.n+'>'+s.n+'>'+i.n]=Object.assign(i,{T:t,S:s,k})})}
const V=p=>{const i=ALL[p];return i.opt[i.val]},DN={hdd:'HDD',dvd:'DVD',dv:'DV'},INP=['L-1','F-1','DV'];
let on=true,deck='hdd',md='stop',rate=1,pos=0,mode=1,inp=0,out='all',blink=0,disc='-RW',fin=0,blank=0,tape='rec',ui=null,ed=null,pop=null,busy='',bt=0,then=null,say='',bl=true,tm=0,cnt=0,clk=null,msgT=0;
const modes=()=>[...(M=='700'&&deck=='hdd'?['DV']:[]),...(deck=='dv'?['SP','LP']:['XP','SP','LP','EP','FR'])],mname=()=>{const l=modes();return l[mode%l.length]};
const p2=n=>String(n).padStart(2,'0'),hms=t=>{t=Math.max(0,Math.floor(t));return [Math.floor(t/3600)%100,Math.floor(t/60)%60,t%60].map(p2).join('')};
const pg=l=>pagesOf(l,M).map(x=>`<a href="${urlOf(M)}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' '),esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const cur=()=>ui&&ui.lv==2?ui.T.s[ui.s].items[ui.i]:null,sub=()=>ui&&ui.T.s[ui.s];
const media=()=>deck=='hdd'||deck=='dvd'&&disc||deck=='dv'&&tape;
function view(){if(!on)return {k:'off'};if(ui){const S=sub(),i=cur();if(S&&S.plain)return {k:'note',a:S.n,b:['The manual describes this screen in words only.','Its choices are in the text below.']};
  return {k:'menu',tabs:TB.map(t=>t.n),tab:TB.indexOf(ui.T),subs:ui.T.s.map(s=>s.n),sub:ui.lv?ui.s:-1,lv:ui.lv,i:ui.i,rows:S&&!S.icons&&ui.lv?S.items.map((r,k)=>({t:r.n,v:r.o?r.opt[ed!=null&&ui.i==k?ed:r.val]:r.v})):!ui.lv&&!ui.T.s[0].icons&&!ui.T.s[0].plain?ui.T.s[0].items.map(r=>({t:r.n,v:r.o?r.opt[r.val]:r.v})):[],icons:S&&S.icons&&ui.lv?S.items.map(r=>r.n):null,ed:ed!=null,bl,pop:pop&&[pop.t,pop.l],pi:pop&&pop.i}}
 if(busy)return {k:'note',a:busy,b:[]};
 if(md=='stop'||md=='rec'||md=='recp')return {k:'pic',t:tm};
 return {k:'pic',t:pos/3,srch:Math.abs(rate)>1&&md!='pause'}}
function vfd(){const o={deck,spin:rate?tm/2:0,dim:V('FUNCTION SET UP>DISPLAY SET>DIMMER (DURING POWER ON)')=='DIMMED'?.45:1};if(!on)return V('FUNCTION SET UP>DISPLAY SET>DIMMER (DURING POWER OFF)')=='OFF'?{off:1}:{t:clk?'    '+clk:'    ----  ',c1:1,dim:.6};
 const m=mname();Object.assign(o,{disc:disc?disc=='-RW'?'-RW':disc:'',cas:!!tape,mode:m=='DV'?'':m,lpcm:m=='XP'&&V('FUNCTION SET UP>REC/PLAY SET UP>XP MODE REC AUDIO')=='LINEAR PCM'});
 if(busy=='OPEN'||busy=='CLOSE'||busy=='READING')o.t=' '+busy;else if(deck=='dvd'&&!disc)o.t=' NO DISC';else if(blink)o.t=bl?'DV':'';else if(md=='adub'||md=='adubp')o.t='A DUB'.replace(' ','')+hms(pos);else if(md=='ins'||md=='insp')o.t='INS '+hms(pos);else if(cnt||md!='stop'&&md!='rec'&&md!='recp'){o.t='01'.repeat(deck=='dv'?0:1).padEnd(4)+hms(md=='rec'||md=='recp'?tm:pos);o.c1=o.c2=1;if(deck!='dv')o.title=1}else if(md=='rec'||md=='recp'){o.t='    '+hms(pos);o.c1=o.c2=1}else o.t='  '+INP[inp];
 if(/^(A ?DUB|INS)/.test(o.t))o.c1=o.c2=1;return o}
const panel=()=>({on,deck,rec:md=='rec'?deck:'',vfd:vfd()});
function tip(){let h='';const i=cur(),S=sub();
 if(!on)h=`<b>Off</b><p>Press STANDBY/ON.</p><p>${pg(12)}</p>`;
 else if(pop)h=`<b>${esc(i.n)}</b><p>${pop.h}</p><p>${pg(i.p)}</p>`;
 else if(ui&&S.plain&&ui.lv){h=(ui.lv==2?[i]:S.items).map(i=>`<b>${esc(i.n)}</b><p>${esc(i.what)} ${esc(xOf(i,M)||'')}</p>${i.o?`<p>Choices: ${esc(optText(i.o))}</p>`:''}<p>${pg(i.p)}</p>`).join('')}
 else if(i)h=`<b>${esc(i.n)}</b><p>${esc(i.what)} ${esc(xOf(i,M)||'')}</p>${i.o?`<p>Choices: ${esc(optText(i.o))}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`;
 else if(ui)h=`<b>${esc(ui.lv?S.n:ui.T.n)}</b><p>${ui.lv?'▼ goes to the settings. ◀ ▶ chooses another group.':esc(ui.T.what)+' ◀ ▶ chooses a tab and ▼ goes in.'}</p><p>${pg(ui.lv?S.p:ui.T.p)}</p>`;
 else{const A={stop:[`${DN[deck]} deck`,'PLAY plays and REC records. SET UP opens the menu.',{hdd:31,dvd:22,dv:33}[deck]],play:['Playing','REW and FF search. INSTANT REPLAY goes back about 7 seconds.',{hdd:31,dvd:22,dv:33}[deck]],pause:['Still picture',deck=='dv'?'From here you can start AUDIO DUB. or INSERT when the input is F-1.':'PLAY goes on.',{hdd:31,dvd:23,dv:34}[deck]],ff:['Searching forward','PLAY goes back to normal speed.',{hdd:31,dvd:23,dv:34}[deck]],rew:['Searching backward','PLAY goes back to normal speed.',{hdd:31,dvd:23,dv:34}[deck]],rec:['Recording',`The ${DN[deck]} deck records ${INP[inp]} in ${mname()} mode.`,[51,52]],recp:['Recording pause','Press PAUSE or PLAY to go on.',52],adubp:['Audio dubbing pause','Start the sound source and press PLAY.',56],adub:['Audio dubbing','New sound goes on the tape. The old sound stays. STOP ends it.',56],insp:['Insert pause','Start the source and press PLAY.',57],ins:['Insert editing','A new picture replaces the old one and the sound stays. STOP ends it.',57]}[md];h=`<b>${A[0]}</b><p>${A[1]}</p><p>${pg(A[2])}</p>`}
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
const SW=[['Disc in the tray','disc',[['','None'],['-RW','DVD-RW'],['-RAM','DVD-RAM']],()=>disc],['Tape in the DV slot','tape',[['','None'],['rec','12-bit, at REC'],['save','At SAVE'],['16','16-bit, at REC']],()=>tape]];
$('sws').innerHTML=SW.map(([t,k,l])=>`<div class="sw"><span>${t}</span><div>${l.map(([v,n])=>`<button data-a="${k}:${v}">${n}</button>`).join('')}</div></div>`).join('');
let raf=0,A0,L0;function draw(){A0=view();L0=vfd();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,cv.width,cv.height,A0);drawVfd(gl,cl.width,cl.height,L0)});tip();for(const [,k,l,f] of SW)l.forEach(([v])=>document.querySelector(`[data-a="${k}:${v}"]`).setAttribute('aria-pressed',v==f()));
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{on,dk:JSON.parse(JSON.stringify(panel()))}}},'*')}
const stop=()=>{md='stop';rate=0},work=(l,f)=>{const [a,...r]=l;busy=a;bt=1.5;then=()=>r.length?work(r,f):(busy='',f&&f())};
function doPop(){const i=cur(),w=i.act;if(!disc){say='Put in a disc first';return}
 if(w=='fin'&&disc=='-RAM'){say='Finalizing is only for DVD-R and DVD-RW discs';return}if(w=='fin'&&fin){say='This disc is already finalized';return}if(w=='canc'&&!fin){say='This disc is not finalized';return}
 pop={w,i:0,...(w=='fmt'?{t:'FORMAT',l:['EXECUTE'],h:'Choose EXECUTE and press ENTER. The recorder asks once more. ▲ goes back in this working copy. The manual gives these words but does not picture the message.'}:{t:i.n,l:['OK'],h:'Choose OK and press ENTER. ▲ goes back in this working copy. The manual does not picture this message.'})}}
function menuKey(c){const i=cur(),S=sub();
 if(pop){if(c=='ok'){if(pop.w=='fmt'&&!pop.two){pop.two=1;pop.h='Press ENTER on EXECUTE again to erase and format the disc.';return}const w=pop.w;pop=null;if(w=='fmt'){fin=0;blank=1;say='The disc is formatted and empty'}else if(w=='fin'){fin=1;say='COMPLETED. The disc now plays on other DVD players'}else{fin=0;say='You can record on this disc again'}}else if(c=='up')pop=null;return}
 if(ed!=null){const n=i.opt.length;if(c=='up'||c=='left')ed=(ed-1+n)%n;else if(c=='down'||c=='right')ed=(ed+1)%n;else{i.val=ed;ed=null}return}
 if(ui.lv==0){if(c=='left'||c=='right'){const n=TB.length;ui.T=TB[(TB.indexOf(ui.T)+(c=='right'?1:-1)+n)%n]}else if(c=='down'){ui.lv=1;ui.s=0}else if(c=='ok')say='Press ▼ to go to the groups of this tab';return}
 if(ui.lv==1){const n=ui.T.s.length;if(c=='left'||c=='right')ui.s=(ui.s+(c=='right'?1:-1)+n)%n;else if(c=='up'){if(!ui.T.dv)ui.lv=0,ui.s=0}else if(c=='down'){if(S.plain)say='The manual does not picture this screen, so the working copy stops here';else{ui.lv=2;ui.i=0}}return}
 const n=S.items.length;if(c=='up'){if(ui.i==0)ui.lv=1;else ui.i--}else if(c=='down')ui.i=Math.min(n-1,ui.i+1);else if(S.icons&&c=='left')ui.i=Math.max(0,ui.i-1);else if(S.icons&&c=='right')ui.i=Math.min(n-1,ui.i+1);
 else if(c=='ok'){if(i.act)doPop();else if(i.n=='TIME'){const d=new Date;clk=p2(d.getHours()%12||12)+p2(d.getMinutes())+'  ';i.v=clk.slice(0,2)+':'+clk.slice(2,4);say='The working copy takes the time of your own device'}else if(i.o&&!S.plain)ed=i.val;else if(S.plain)say='The manual does not picture this screen, so nothing changes here';else say=/DATE|YEAR/.test(i.n)?'You set this with ▲ and ▼ on the recorder. The working copy keeps the value from the manual':'The manual shows only this value in the menu. The language codes for discs are in its list'}}
function openMenu(){if(['rec','recp','adub','ins'].includes(md)){say='Stop first';return}stop();ed=pop=null;ui=deck=='dv'?{T:DVS,lv:1,s:0,i:0}:{T:TB[0],lv:0,s:0,i:0}}
function act(a){say='';const [c,v]=String(a).split(':'),t0=ui||pop;
 if(c=='disc'){if(ui)ui=ed=pop=null;disc=v;fin=0;blank=0;if(deck=='dvd')stop();on=true;if(v)work(['CLOSE','READING']);draw();return}
 if(c=='tape'){tape=v;if(deck=='dv')stop();draw();return}
 if(c=='power'){on=!on;ui=ed=pop=null;busy='';then=null;stop();draw();return}
 if(!on){say='The recorder is off';draw();return}
 if(busy){say='Wait a moment';draw();return}
 if(c=='setup'){if(ui){ui=ed=pop=null}else openMenu();draw();return}
 if(c=='f2'){if(deck=='dv')say='Choose the HDD or DVD deck first';else{openMenu();if(ui)ui={T:TB[1],lv:2,s:2,i:0}}draw();return}
 if(/^(up|down|left|right|ok)$/.test(c)){if(ui)menuKey(c);else say='These buttons work in the menu. Press SET UP';draw();return}
 if(ui){say=c=='deck'?'This button does nothing while the menu is open':'Close the menu with SET UP first';draw();return}
 const dv=deck=='dv',need=()=>media()?1:(say=dv?'Put in a tape first':'Put in a disc first',0),recs=['rec','recp','adub','adubp','ins','insp'].includes(md);
 switch(c){
 case 'deck':if(recs)say='Stop first';else{deck={dv:'hdd',hdd:'dvd',dvd:'dv'}[deck];stop();mode=1;pos=0;if(deck!='dv'&&out=='dv')say='OUTPUT SELECT is at DV, so the main outputs still show the DV deck'}break;
 case 'mode':if(recs)say='Stop first';else mode=(mode+1)%modes().length;break;
 case 'input':if(recs)say='Stop first';else{inp=(inp+1)%3;say='Input '+INP[inp]+'. The order in this working copy is an example'}break;
 case 'output':out=out=='all'?'dv':'all';say=out=='all'?'ALL: the main outputs show the deck that you choose':'DV: the main outputs always show the DV deck';break;
 case 'display':cnt=!cnt;say=cnt?'The display shows the time of the recording':'The display shows the input';break;
 case 'play':if(!need())break;if(md=='recp')md='rec';else if(md=='adubp')md='adub';else if(md=='insp')md='ins';else if(['rec','adub','ins'].includes(md))break;else if(deck=='dvd'&&blank){say='This disc is empty';break}else md='play';rate=1;break;
 case 'pause':if(!need())break;if(md=='rec')md='recp';else if(md=='recp')md='rec';else if(md=='adub')md='adubp';else if(md=='ins')md='insp';else if(md=='play'||md=='ff'||md=='rew')md='pause';rate=/^(rec|adub|ins)$/.test(md)?1:0;break;
 case 'stop':stop();break;
 case 'ff':case 'rew':{if(!need())break;if(recs){say='Stop first';break}const s=c=='ff'?1:-1,l=dv?[2,4,12]:deck=='dvd'?[5,15,60]:c=='ff'?[1.5,3,5,15,60,360]:[5,15,60];if(md=='stop'){if(dv){md=c;rate=s*20;say=c=='ff'?'The tape winds forward':'The tape winds back'}else say='Press PLAY first'}else{const k=md==c?l.indexOf(Math.abs(rate)):-1;rate=s*l[Math.min(l.length-1,k+1)];md=c;say=`Search speed ${Math.abs(rate)} times`}break}
 case 'replay':if(md=='play'){pos=Math.max(0,pos-7);say='Back about 7 seconds'}else say='This works during playback';break;
 case 'rec':if(!need())break;if(recs)break;if(dv&&tape=='save'){say='The switch on this tape is at SAVE. Set it to REC';break}if(deck=='dvd'&&fin){say='This disc is finalized, so you cannot record on it';break}md='rec';rate=1;pos=0;blank=0;break;
 case 'adub':case 'insert':{const n=c=='adub'?'Audio dubbing':'Insert editing';if(!dv)say=n+' works only on the DV deck';else if(!need());else if(tape=='save')say='The switch on this tape is at SAVE. Set it to REC';else if(INP[inp]!='F-1')say='Choose input F-1 with INPUT SELECT first';else if(md!='pause')say='Play the tape and press PAUSE at the right place first';else if(c=='adub'&&tape=='16')say='This tape has 16-bit sound, so you cannot add sound';else md=c=='adub'?'adubp':'insp';break}
 case 'ejdv':if(tape){tape='';if(dv)stop();say='The tape is out'}else say='There is no tape in it';break;
 case 'ejdvd':if(deck=='dvd'&&recs){say='Stop first';break}if(disc){disc='';fin=0;if(deck=='dvd')stop();work(['OPEN','CLOSE'])}else work(['OPEN','CLOSE'],()=>{say='Pick a disc below the pictures';draw()});break}
 draw()}
function go(p){on=true;busy='';then=null;stop();say='';ed=pop=null;const i=ALL[p],t=MENU.find(t=>t.n==p);if(i){deck=i.T.dv?'dv':deck=='dv'?'hdd':deck;ui={T:i.T,lv:2,s:i.T.s.indexOf(i.S),i:i.k}}else if(t){deck=t.dv?'dv':deck=='dv'?'hdd':deck;ui={T:t,lv:t.dv?1:0,s:0,i:0}}draw()}
function tick(dt){bl=!bl;tm+=dt;if(busy){bt-=dt;if(bt<=0){const f=then;then=null;f?f():busy=''}}else if(rate&&md!='stop'){pos+=rate*dt;if(pos<0){pos=0;stop()}if(pos>5400)stop()}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});cv.addEventListener('click',()=>act(!on?'power':ui?'ok':'setup'));cl.addEventListener('click',()=>act('display'));
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'ok',Escape:'setup',m:'setup'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 20px "Barlow Semi Condensed"').then(()=>draw());draw();setInterval(()=>tick(.5),500);window.__sim={act,go,ALL,view,panel,tick};
}
