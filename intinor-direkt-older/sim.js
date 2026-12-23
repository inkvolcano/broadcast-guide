/* Working copy of the Swedish display menu. A screen is drawn on the display only where the user guide pictures it.
   Lines that the guide only prints in a table are shown as a plain list, and lines without any description behind them stop with a note. */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const id=IO_DOC[location.hash.slice(1)]?location.hash.slice(1):'o400',m=IO_IX[id],P=(...a)=>a[m],lk=m<3,rt=m==3,rx=m==4,$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const S={usb:false,rec:false,test:false,dhcp:true,level:-18,stack:[],note:''},page=IO_PAGE(id),TABS=IO_TABS(id),ITEMS=TABS.flatMap(t=>t.items).filter(x=>x.go);
const STOP='The user guide does not picture what comes next, so the copy stops here.';
/* a screen: title, page, items; pic = drawn on the display, otherwise a plain list from a table */
const SC={
 main:()=>({n:'Main menu',p:P(22,21,22,16,15),items:[{t:'N\u00e4tverk',k:'net',to:'net'},...(lk?[{t:'Str\u00f6mmar',k:'str',to:'str'},{t:'Profiler',k:'prof',to:'prof'},{t:'Visa ljudniv\u00e5er',k:'aud',to:'aud'},{t:'Avancerat',k:'adv',to:'adv'}]:rt?[{t:'IP-str\u00f6m in',k:'in',to:'in'},{t:'Str\u00f6mmar',k:'str',to:'str'},{t:'Profiler',k:'prof',to:'prof'}]:[{t:'IP-str\u00f6m in',k:'in',to:'in'},{t:'Visa ljudniv\u00e5er',k:'aud',to:'aud'}]),
  ...(!rx&&S.usb?[{t:S.rec?'Stoppa inspelning':'Starta inspelning',k:'rec',do(){S.rec=!S.rec;S.note=S.rec?'Recording has started. The line now offers to stop it.':'Recording has stopped.'}},{t:'Inspelningsstatus',k:'recs'}]:[]),
  {t:S.test?'Avaktivera testbild':'Aktivera testbild',k:'test',do(){S.test=!S.test;S.note=S.test?'The test picture is on. On the unit you confirm this once more.':'The test picture is off.'}},...(lk&&S.usb?[{t:'Uppgradering via USB',k:'upg'}]:[])]}),
 net:()=>({n:'N\u00e4tverk',pic:1,at:2,p:P(23,22,23,17,16),items:[{t:'Testa Internet-ansl.',k:'test'},{t:'Nuvarande IP',k:'cur'},{t:'Statiskt IP',k:'stat',to:'stat',star:!S.dhcp},{t:'Dynamiskt IP',k:'dyn',to:'dyn',star:S.dhcp},{t:'Visa n\u00e4tverksstatus',k:'link'},{t:'Visa MAC-adress',k:'mac'},{t:'Testa bandbredd',k:'bw'}]}),
 dyn:()=>({n:'Dynamiskt IP',pic:1,p:P(23,22,23,17,16),items:[{t:'Aktivera dyn. IP',k:'go',do(){S.dhcp=true;S.stack.pop();S.note='The unit now asks the network for an address. Look under Nuvarande IP to see whether it got one.'}}]}),
 stat:()=>({n:'Statiskt IP',pic:1,more:1,p:P(23,22,23,17,16),items:[{t:'DNS',k:'dns'},{t:'Aktivera stat. IP',k:'go',do(){S.dhcp=false;S.stack.pop();S.note='The fixed address is in use from now on.'}}],top:'The lines above this one are for the address, the network mask and the gateway. The user guide does not picture them.'}),
 str:()=>({n:'Str\u00f6mmar',p:P(23,23,24,18),items:[...(lk?[{t:'Kodningsl\u00e4ge',k:'mode'}]:[]),{t:'Lista str\u00f6mmar',k:'list'},{t:'Ny UDP-str\u00f6m',k:'udp',to:'udp'},{t:'Ny TCP-str\u00f6m',k:'tcp'},{t:'TCP f\u00f6r h\u00e4mtning',k:'req'},...(lk?[{t:'UDP utj\u00e4mningsbuffer',k:'buf'}]:[])]}),
 udp:()=>({n:'Ny UDP-str\u00f6m',pic:1,p:P(24,23,24,18),items:[{t:'IP-adress',k:'ip'},{t:'Port',k:'port'},{t:'Aktivera str\u00f6m',k:'go',do(){S.stack.pop();S.note='After you confirm, the unit starts to send the new stream and counts it on the status screen.'}}]}),
 prof:()=>({n:'Profiler',p:P(25,25,26,19),items:[{t:'V\u00e4lj profil',k:'sel'},{t:'Spara ny profil',k:'save'}]}),
 adv:()=>({n:'Avancerat',p:P(26,25,26),items:[{t:'Video in / Bildf\u00f6rh\u00e5llande (SD)',k:'asp'},{t:'Inbyggda kodningsl\u00e4gen',k:'enc'}]}),
 in:()=>({n:'IP-str\u00f6m in',pic:1,at:1,p:P(0,0,0,19,17),items:[{t:'UDP unicast',k:'uni',star:1},{t:'UDP multicast',k:'multi'},{t:'TCP (ta emot)',k:'tcp'},{t:'TCP (h\u00e4mta)',k:'get'},...(rx?[{t:'TCP mott.buffer',k:'buf'}]:[])]}),
 aud:()=>({n:'Visa ljudniv\u00e5er',pic:1,audio:1,p:P(25,24,25,0,17),items:[]})};
const cur=()=>S.stack.at(-1),scr=()=>cur()?SC[cur().s]():{n:'Status',pic:1,p:P(21,20,21,16,15)},open=s=>S.stack.push({s,i:0,v:0});
const row=x=>x?x.t.length>19?x.t:IO_PAD((x.star?'*':'')+x.t,19)+' ':' '.repeat(20);
const lcd=(s,c)=>{if(!c)return IO_START[id];
 if(s.audio){const t=lk?'DV/SDI in':'IP-str\u00f6m in 1';if(c.v==2)return[IO_HEAD(t),'-6'.padEnd(20),rx?'-12   xxxxxxxxxxxxxx':'-12'.padEnd(20),'-21 ::'.padEnd(20)];
  if(c.v==1)return[IO_HEAD(t+':1/8'),'V\u00e4nster:  -18.0 dBFS','  H\u00f6ger:  -18.0 dBFS','Clips V:0000 H:0000 '];
  const bar=n=>[...Array(20)].map((_,i)=>i>=n?' ':i==2||i==5||i==9?'\u2588':'\u25ac').join('');return[IO_HEAD(t+':1/8'),bar(10),bar(8),'- 40 30  20   10   0']}
 const l=s.items,i=c.i,few=l.length<4,r=few?[0,1,2]:[i-1,i,i+1],o=[IO_HEAD(s.n),...r.map(j=>row(l[j]))],ar=(j,a)=>o[j]=o[j].slice(0,19)+a;
 if(s.more||!few&&i>0)ar(1,'\u2191');if(!few&&i<l.length-1)ar(3,'\u2193');return o};
const ppm=()=>{const v=S.test?-18:S.level;return v>=0?['r','r','r','r']:[v>=-6?'r':v>=-9?'o':v>=-12?'g':'off',v>=-3?'r':v>=-15?'g':'off',v>=-1?'r':v>=-21?'g':'off',v>=-27?'g':'off']};
const link=p=>[].concat(p).map(q=>`<a target="_blank" rel="noopener" href="${esc(page(q))}">page ${esc(q)}</a>`).join(', ');
function key(k){const c=cur();S.note='';if(!c){if(k=='ok')open('main');return}
 const s=scr();if(k=='back'){S.stack.pop();return}
 if(s.audio){if(k=='ok')c.v=(c.v+1)%3;else S.note=k=='left'||k=='right'?(c.v<2?'On the unit this goes to another audio track.':''):lk?'On the unit this switches between incoming and outgoing audio.':'';return}
 if(k=='down')c.i=Math.min(s.items.length-1,c.i+1);if(k=='up'){if(!c.i&&s.top)S.note=s.top;c.i=Math.max(0,c.i-1)}
 if(k=='ok'){const x=s.items[c.i];if(x.to)open(x.to);else if(x.do)x.do();else S.note=STOP}}
/* 'net.stat' opens the main menu, N\u00e4tverk and puts Statiskt IP on the chosen line */
function go(path){S.stack=[];S.note='';if(/^(rec|upg)/.test(path)&&!rx){S.usb=true;$('usb').checked=true}open('main');const ks=path.split('.');ks.forEach((k,n)=>{const s=scr(),i=s.items.findIndex(x=>x.k==k);if(i<0)return;cur().i=i;if((n<ks.length-1||k=='aud')&&s.items[i].to)open(s.items[i].to)})}
const path=()=>'d:'+S.stack.map((c,n)=>scrOf(n).items[c.i]?.k).filter(Boolean).join('.'),scrOf=n=>SC[S.stack[n].s]();
const find=g=>{while(g.length>2){const x=ITEMS.find(i=>i.go==g);if(x)return x;if(!g.includes('.'))return;g=g.replace(/\.[^.]*$/,'')}};
function up(){const c=cur(),s=scr(),v=lcd(s,c),L=ppm(),pic=s.pic,x=c&&find(path());
 $('lcd').hidden=!pic;$('plain').hidden=!!pic;if(pic){const q=$('lcd');ID_LCD(q.getContext('2d'),q.width,q.height,{lcd:v},id);q.setAttribute('aria-label','Display: '+v.map(t=>t.replace(/[_\u2191\u2193]/g,' ').trim()).filter(Boolean).join('; '))}
 else{$('plain').innerHTML=`<b>${esc(s.n)}</b>`+s.items.map((y,i)=>`<span class="${i==c.i?'on':''}">${esc((y.star?'*':'')+y.t)}</span>`).join('');$('plain').querySelector('.on')?.scrollIntoView?.({block:'nearest'})}
 [...$('led').children].forEach((e,i)=>e.className=L[i]);$('lvt').textContent=S.level<=-60?'silent':S.level>=0?'0 dBFS, clipping':S.level+' dBFS';
 $('sel').innerHTML=(c&&!s.audio?'Chosen line: '+esc(s.items[c.i].t.replace(/\.$/,''))+'. ':'')+(pic?'Screen pictured on ':'Lines from the table on ')+link(s.p)+(pic?(s.at!=null&&c.i!=s.at?`, with ${esc(s.items[s.at].t)} on the middle line. How the unit scrolls to other lines is not pictured.`:'.'):'. This is a plain list, not a picture of the screen.');
 $('say').innerHTML=(S.note?`<b class="w">${esc(S.note)}</b>`:'')+(!c?'<span>The status screen, with the values from the picture in the user guide. Press the green key to open the main menu.</span>':x?`<b>${esc(x.n)}</b><span>${esc(x.what)}</span>${x.warn?`<span><b class="w">Watch out.</b> ${esc(x.warn)}</span>`:''}<span>Manual: ${link(x.p)}</span>`:'');
 parent.postMessage({sim:{h:$('w').offsetHeight+30,state:{lcd:pic?v:['','','',''],ppm:L}}},'*')}
$('dev').style.background=ID_LOOK[id].body;if(rx)$('usbl').remove();
const press=k=>{key(k);up()};
$('pad').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k)press(k)};
$('dev').onkeydown=e=>{const k={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Escape:'back'}[e.key];if(k){e.preventDefault();press(k)}};
$('level').oninput=e=>{S.level=+e.target.value;up()};if($('usb'))$('usb').onchange=e=>{S.usb=e.target.checked;if(!S.usb)S.rec=false;S.stack=[];up()};
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.go)go(g.go.slice(2));if(g.act){if(g.act.startsWith('level:')){S.level=+g.act.slice(6);$('level').value=S.level}else if(g.act=='menu'){S.stack=[];key('ok')}else key(g.act)}up()});
new ResizeObserver(()=>parent.postMessage({sim:{h:$('w').offsetHeight+30}},'*')).observe($('w'));document.fonts?.ready.then(()=>up());up();
}
