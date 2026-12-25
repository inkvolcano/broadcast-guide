/* Practice panel of the Roland VC-50HD. Everything it says is in the Owner's Manual; what the manual leaves open is said in words. */
{
const $=s=>document.querySelector(s),B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
const SDI=['nothing','HD, 1080i','HD, 720p','SD'],FW=['nothing','HDV, 1080i','HDV, 720p','MPEG-2 TS','DV'],PWR=['nothing','AC adaptor','battery on DC IN'],AA=['none','full','almost empty'];
const S={dip:[0,0,0,0,0,0],use:[0,0,0,0,0,0],pw:1,sdi:1,fw:0,dc:1,aa:0,foc:'dip/1',note:'',hold:0};let bl=0,blink=0;
$('#a').innerHTML=`<h3>Lights on the front</h3><div class="leds" id="leds"></div><h3>Switches on the right side</h3><div class="box"><div class="dp" id="dp"></div><div class="pwc"><span>POWER</span><button id="pw" class="sl" data-a="power" aria-label="POWER switch, hold in the direction of the arrow"><i></i></button><small>slide and hold</small></div></div><div id="why" aria-live="polite"></div>
<h3>What comes out</h3><dl class="out" id="out"></dl><h3>For practice: what is connected</h3><div class="pr" id="pr"></div>`;
const has=()=>S.dc>0||S.aa>0,rem=()=>S.use[5];
function out(){const u=S.use,r=[],no='nothing',ch=['1 and 2','3 and 4','5 and 6','7 and 8'][u[1]*2+u[2]];if(!S.pw)return [['IEEE 1394','the unit is off'],['HD/SD-SDI OUT/THRU','the unit is off'],['HDMI OUT','the unit is off']];
 if(u[5])return ['IEEE 1394','HD/SD-SDI OUT/THRU','HDMI OUT'].map(n=>[n,'set by the computer or the F-1']);
 if(!u[0]){const i=S.sdi,f=['','1080i','720p','SD'][i];if(!i)return [['IEEE 1394',no],['HD/SD-SDI OUT/THRU',no],['HDMI OUT',no]];
  const mp=u[3],q=mp?`MPEG-2 TS, ${i==3?u[4]?12:9:u[4]?50:35} Mbps`:i==3?'DV':'HDV, '+f;
  return [['IEEE 1394',`${q}, with SDI sound channels ${ch}`],['HD/SD-SDI OUT/THRU',`${i==3?'SD':'HD, '+f}, the same signal as on the input`],['HDMI OUT',`${f}, with SDI sound channels ${ch}`],mp?['Mind','A deck or camera cannot record MPEG-2 TS. Use a computer or an F-1.']:u[4]!=(i==3?1:0)?['Mind',`For a computer switch 5 has to be ${i==3?'ON for DV':'OFF for HDV'}.`]:0].filter(Boolean)}
 const i=S.fw,ok=!i?0:i==1?!u[3]&&!u[4]:i==4?!u[3]&&u[4]:u[3];if(!i)return [['HD/SD-SDI OUT/THRU',no],['HDMI OUT',no]];
 const need=['','4 and 5 OFF','4 ON','4 ON','4 OFF and 5 ON'][i];if(!ok)return [['HD/SD-SDI OUT/THRU','The switches do not match'],['HDMI OUT','The switches do not match'],['Do this',`For ${FW[i]} set switch ${need}.`]];
 const f=['','HD, 1080i','HD, 720p','the same format as the input','SD'][i];return [['HD/SD-SDI OUT/THRU',`${f}, with the sound on SDI channels ${ch}`],['HDMI OUT',`${f}, with sound channels 1 and 2`]]}
const GR='#7be03a',OR='#ff9d1e',RD='#ff3a2a',BU='#3aa0ff',OF='#26292a';
function leds(){const b=c=>{blink=1;return bl%2?c:OF},L={};blink=0;if(!S.pw)return {sdi:0,fw:0,pw:0};L.sdi=S.sdi?[0,GR,OR,RD][S.sdi]:b(GR);L.fw=S.fw?S.fw==4?RD:GR:b(GR);L.pw=!S.dc&&S.aa==2?b(BU):BU;for(const k in L)if(L[k]==OF)L[k]=0;return L}
function why(){const o=V5.by(S.foc),d=S.foc.startsWith('dip')?+S.foc.slice(4)-1:-1;return `<b>${o.n}</b><p>${o.what}</p>${d>=0?`<p class="o">Now: ${o.o[S.dip[d]]}</p>`:''}${S.note?`<p class="nt">${S.note}</p>`:''}<p>${o.p.map(p=>`<a href="${V5.url(p)}" target="_blank" rel="noopener">${V5.label(p)}</a>`).join(' ')}</p>${S.pw&&!S.use[5]&&S.dip.some((v,i)=>v!=S.use[i])?`<p>${B('replug','Plug IEEE 1394 out and in')}</p>`:''}`}
function post(q){const L=leds();$('#leds').innerHTML=[['sdi','HD/SD-SDI'],['fw','IEEE1394'],['pw','POWER']].map(([k,n])=>`<span><i style="background:${L[k]||OF}"></i>${n}</span>`).join('');
 if(!q){$('#dp').innerHTML=S.dip.map((v,i)=>`<button data-a="dip:${i+1}" aria-pressed="${!!v}" aria-label="Switch ${i+1}" class="${S.foc=='dip/'+(i+1)?'hl':''}"><i></i>${i+1}</button>`).join('')+'<em>ON ↓</em>';$('#pw').classList.toggle('hl',S.foc=='power');$('#why').innerHTML=why();$('#out').innerHTML=out().map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#pr').innerHTML=[['sdi','SDI IN',SDI],['fw','IEEE 1394',FW],['dc','DC IN',PWR],['aa','AA batteries',AA]].map(([k,n,o])=>B('in:'+k,`${n}: ${o[S[k]]}`)).join('')}
 parent!==window&&parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{...S,L}}},'*')}
const start=()=>{S.pw=1;S.use=[...S.dip]};
function pow(w){if(!has()){S.pw=0;return}if(S.pw)return;if(S.dip[5]&&S.dc){start();S.note='Switch 6 is ON and there is power on DC IN, so the unit starts by itself.'}}
function act(a){const [k,v]=a.split(':');S.note='';S.hold=0;
 if(k=='dip'){const i=v-1;if(!(i in S.dip))return;S.dip[i]^=1;S.foc='dip/'+v;if(!S.pw){if(i==5)pow()}else if(i==5){S.use=[...S.dip];if(S.dip[5])S.note='The other switches and POWER now do nothing.'}
  else if(S.use[5])S.note='Switch 6 is ON, so this switch does nothing.';else if(S.dip.some((v,i)=>v!=S.use[i]))S.note='The manual says: unplug IEEE 1394 or switch the unit off when you change these switches. Until then the practice panel keeps the old setting.'}
 else if(k=='replug'){if(S.pw)S.use=[...S.dip];S.note='IEEE 1394 is out and in again. The unit now uses the switches as they are.'}
 else if(k=='power'){S.foc='power';if(!has())S.note='There is no power: connect DC IN or put in AA batteries.';else if(S.dip[5]&&S.dc)S.note='Switch 6 is ON, so POWER does nothing. Pull the power cable to switch the unit off.';else{S.hold=1;if(S.pw)S.pw=0;else start();setTimeout(()=>{S.hold=0;post()},500)}}
 else if(k=='in'){const n={sdi:SDI,fw:FW,dc:PWR,aa:AA}[v];if(!n)return;S[v]=(S[v]+1)%n.length;if(v=='fw'&&S.pw)S.use=[...S.dip];if(v=='dc'||v=='aa'){const w=S.pw;pow();if(w&&!S.pw)S.note='No power is left, so the unit is off.';else if(w&&v=='dc'&&!S.dc)S.note='The AA batteries take over without a break.';if(S.aa==2&&!S.dc&&S.pw)S.note='The POWER light blinks: replace the batteries soon.'}}
 post()}
function go(p){V5.by(p);S.foc=p;S.note=''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
setInterval(()=>{if(blink){bl++;post(1)}},450);addEventListener('resize',()=>post(1));window.__sim={act,go,post,S,out,leds};post();document.fonts?.ready.then(()=>post(1));
}
