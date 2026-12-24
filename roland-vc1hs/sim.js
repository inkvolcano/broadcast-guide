/* Practice panel of the Roland VC-1-DL, VC-1-SH and VC-1-HS: the switches and lights of the unit, and the settings of the computer program VC-1 RCS as a plain list
   (its manual pictures the window only for the VC-1-SC). */
{
const V=VC1,PG=V.pages,DL=V.id=='DL',SH=V.id=='SH',HS=V.id=='HS',$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${esc(a)}" ${x}>${t}</button>`,LED=V.LEDS,DG=['Delay Video','Delay Audio'];
$('#a').innerHTML=`<canvas id="c" width="1200" height="522" role="img" aria-label="Outputs${DL?', delay':''} and sound channels"></canvas>
<h3>Lights on the unit</h3><div id="leds">${LED.map(([k,n])=>`<span><i data-l="${k}"></i>${n}</span>`).join('')}</div>
<h3>On the side of the unit</h3><div id="side"></div><div id="why" aria-live="polite"></div>
<h3>For practice: what is connected</h3><div class="pr" id="pr"></div>
<h3>Settings of the computer program VC-1 RCS</h3><p class="sub">A plain list, not a copy of the window: Roland’s manual shows the window only for the VC-1-SC.</p><div id="pc"></div>`;

/* ---------- state ---------- */
const val={},S={dv:0,da:0,dip:[0,0,0,0,0,0,0,0,0,1],foc:['sw',''],led:{...V.led0},on:true},ALL={sdi:2,hdmi:0,ref:0,aud:1,dc:1,usb:1},con={};
for(const k in ALL)if(!(k=='sdi'&&HS||k=='hdmi'&&SH||k=='ref'&&!DL))con[k]=ALL[k];if(HS)con.hdmi=1;
let note='',bl=0,blink=0;
const SIG={sdi:['no signal','SD, 59.94i','HD, 1080 / 59.94i','3G, 1080 / 59.94p','a format it does not support'],hdmi:['no signal','camera, 1080 / 59.94p','RGB source, 720 / 50p','protected player, 1080 / 59.94p'],ref:['no signal','black burst','a signal it does not support'],aud:['no sound','analog, normal','analog, loud','digital, AES3, on R'],dc:['unplugged','adaptor, 9 V'],usb:['not connected','connected']},
 NAME={sdi:'SDI IN',hdmi:'HDMI IN',ref:'REF IN',aud:'AUDIO IN',dc:'DC IN',usb:'USB'};
/* text, shape, frames per second, kind of SDI signal */
const FM={sdi:[0,['720 x 487 / 59.94i',4/3,29.97,'SD'],['1920 x 1080 / 59.94i',16/9,29.97,'HD'],['1920 x 1080 / 59.94p',16/9,59.94,'3G'],0],hdmi:[0,['1920 x 1080 / 59.94p',16/9,59.94,'3G'],['1280 x 720 / 50p',16/9,50,'HD'],['1920 x 1080 / 59.94p',16/9,59.94,'3G']]};
const it=(id,n)=>{const o=PG[id]?.items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},has=n=>PG.par.items.some(o=>o.n==n),look=(id,n)=>val[id+'|'+n]??V.start(it(id,n)),put=(id,n,v)=>{it(id,n);val[id+'|'+n]=v},P=n=>look('par',n),mem=()=>!!S.dip[9];
/* what the unit works with: dials and switches 1 to 9, or its memory */
function eff(){const d=S.dip,m=mem(),c=n=>look('sc',n),pr=n=>V.PR.indexOf(c(n));
 const e=m?{aes:c('AUDIO IN/OUT Type')=='AES3',emb:c('AUDIO IN Embedding')=='ON',ep:pr('AUDIO IN Embedded Ch Sel'),g:c('SDI Audio Group')=='G3/G4'?1:0,dp:pr('AUDIO OUT De-Embedded Ch Sel')}:{aes:!!d[0],emb:!!d[1],ep:d[2]+2*d[3],g:d[4],dp:d[5]+2*d[6]};
 e.src=SH?'sdi':HS?'hdmi':(m?c('Input Select')=='HDMI IN':d[7])?'hdmi':'sdi';if(!SH)e.lv=m?c('3G-SDI Type'):d[8]?'Level B':'Level A';if(!DL)e.post=m?c(SH?'SDI THRU/OUT':'HDMI THRU/OUT')=='OUT':!!d[7];
 e.enc=SH?(m?c('HDCP Encrypt')=='ON':!!d[8]):m&&P('HDCP Encrypt')=='ON';
 if(DL){e.v=m?+c('Video Delay'):S.dv;e.a=m?+c('Audio Delay'):S.da;e.free=m&&P('Freerun Mode')=='ON';e.vf=m&&!e.free?P('Video Fine Delay'):0;e.af=m&&!e.free?P('Audio Fine Delay'):0;e.two=e.free||con.ref==1}
 e.f=FM[e.src][con[e.src]]||0;e.prot=!SH&&con.hdmi==3;e.mask=!SH&&m&&P('Input HDCP Key Mask')=='ON';e.pin=e.prot&&e.src=='hdmi';e.ok=S.on&&!!e.f&&!(e.pin&&e.mask);e.nosdi=!SH&&(m&&!e.mask||e.pin);
 /* sound: the practice sources carry sound on channels 1 and 2 */
 e.ain=!con.aud?0:e.aes==(con.aud==3)?con.aud:-1;const pick=e.dp+4*(e.src=='sdi'?e.g:0),ei=e.ep+4*(e.src=='sdi'?e.g:0),lv=[0,-20,-2,-20][Math.max(0,e.ain)];
 e.inl=e.ain>0?lv+(m&&!e.aes?P('AUDIO IN Analog Level'):0):-99;e.what=!e.ok||e.pin?'':e.emb&&e.ain>0&&pick==ei?'the sound from AUDIO IN':pick==0?'the sound of the source':'';e.outl=(e.what?e.what.includes('AUDIO')?e.inl:-20:-99);if(e.what&&m&&!e.aes)e.outl+=P('AUDIO OUT Analog Level');return e}
const nm=(p,g)=>`${p*2+1} and ${p*2+2} of ${g?'groups 3 and 4':'groups 1 and 2'}`;
function outs(){const e=eff(),none=!S.on?'No power':!e.f?con[e.src]?'Format not\nsupported':'No signal on\n'+NAME[e.src]:e.pin&&e.mask?'Protected picture\nis refused':'',f=e.f;
 const mk=(n,sdi,x='')=>none?{n,why:none}:sdi&&e.nosdi?{n,why:e.pin?'Protected picture:\nno SDI output':'Key Mask is OFF:\nno SDI output'}:{n,on:1,src:e.src.toUpperCase(),A:f[1],cap:f[0]+(sdi?f[3]=='3G'?', 3G'+(e.lv?' '+e.lv:''):`, ${f[3]}-SDI`:e.enc||e.pin?', protected':'')+x};
 const m=DL?[mk('HDMI OUT'),mk('SDI OUT',1)]:SH?[mk('HDMI OUT'),mk('SDI THRU/OUT',1,e.post?', with the sound from AUDIO IN':', as it came in')]:[mk('SDI OUT 1',1),mk('SDI OUT 2',1),mk('HDMI THRU/OUT',0,e.post?', with AUDIO IN':', as it came in')];
 if(SH&&e.post&&!e.emb&&m[1].on)m[1].cap=f[0]+(f[3]=='3G'?', 3G':`, ${f[3]}-SDI`)+', after the sound stage';if(HS&&e.post&&!e.emb&&m[2].on)m[2].cap=f[0]+', after the sound stage';
 const o={m};
 if(DL){const st=n=>`${n/2} ${n==1||n==2?'frame':'frames'}`,ms=n=>f?` (${(n*500/f[2]).toFixed(1)} ms)`:'',df=e.a-e.v,fine=e.vf!=e.af;o.dl={v:e.v,a:e.a,vf:e.vf,af:e.af,cap:!df?fine?'Same dial steps, different lines':'Picture and sound together':`Sound ${st(Math.abs(df))}${ms(Math.abs(df))} ${df>0?'later':'earlier'}${fine?', plus lines':''}`,cap2:con.ref==1?'REF IN adds the delay of the frame sync':e.free?'Free run: output runs by itself':''}}
 const b=(e.src=='sdi'||!e.nosdi)&&e.ok,g=4*e.g,r=(p)=>[2*(p+g),2*(p+g)+1];
 o.ch={n:'Sound channels of the SDI signal',em:e.emb?r(e.ep):[],de:r(e.dp),t1:e.emb?`AUDIO IN goes into channels ${nm(e.ep,e.g)}${e.ain>0?'':e.ain<0?'. The connected sound is of the wrong kind':'. No sound is connected'}`:'AUDIO IN is not used (embedding is OFF)',t2:`AUDIO OUT takes channels ${nm(e.dp,e.g)}${b?`: ${e.what||'silent'}`:''}`};
 if(e.two)o.ch.n+=': only 2 are left'+(e.free?' in free run':' with REF IN')+', the manual does not say which';return o}
const GR='#17e36b',RD='#ff2d20',OR='#ff9d1e',OF='#26292a';
function leds(){const e=eff(),b=c=>{blink=1;return bl%2?c:OF},L={},K={SD:RD,HD:OR,'3G':GR},m=mem();blink=0;for(const [k] of LED)L[k]=OF;if(!S.on)return L;
 const lev=v=>v>=(m?P('AUDIO Red LED Threshold'):-6)?RD:v>=(m?P('AUDIO Green LED Threshold'):-24)?GR:OF,so=e.ok?e.nosdi?HS?OF:b(K[e.f[3]]):K[e.f[3]]:OF;
 if('si' in L)L.si=con.sdi==4?b(GR):con.sdi?K[FM.sdi[con.sdi][3]]:OF;for(const k of ['so','s1','s2'])if(k in L)L[k]=so;if('hi' in L)L.hi=!con.hdmi?OF:e.prot&&e.mask?b(GR):con.hdmi==2?RD:GR;if('ho' in L)L.ho=e.ok?GR:OF;
 if('ref' in L)L.ref=con.ref==2?b(GR):con.ref?GR:OF;L.ai=e.aes?e.ain>0?OR:con.aud?b(OR):OF:lev(e.inl);L.ao=e.aes?e.ok?e.pin?b(OR):OR:OF:lev(e.outl);L.dc=m&&P('DC IN Warning Threshold')>9?b(GR):GR;return L}

/* ---------- the settings of VC-1 RCS as a list ---------- */
const hl=(id,n)=>S.foc[0]==id&&S.foc[1]==n?' hl':'',lab=(id,o)=>B(`foc:${id}/${o.n}`,esc(o.n)+(o.no?` <small>switch ${o.no.split(' ').reverse().join(', ')}</small>`:''),'n');
const sg=(id,o)=>`<span class="sg">${o.o.map(q=>B(`set:${id}/${o.n}=${q}`,esc(q),q==look(id,o.n)?'on':'',`aria-pressed="${q==look(id,o.n)}"`)).join('')}</span>`,nb=o=>`<span class="nb">${B(`num:par/${o.n}=-1`,'−','','data-h="1" aria-label="'+esc(o.n)+' lower"')}<b>${esc(V.fmt(o,look('par',o.n)))}</b>${B(`num:par/${o.n}=1`,'+','','data-h="1" aria-label="'+esc(o.n)+' higher"')}</span>`;
function pc(){const ok=con.usb&&S.on,row=id=>o=>`<div class="r${hl(id,o.n)}">${lab(id,o)}${o.o?sg(id,o):nb(o)}</div>`;
 if(!ok)return `<p class="not">${S.on?'The computer is not connected to the USB port.':'The unit has no power.'}</p>`;
 return `<div class="bt">${['Selector','Factory Reset','Import','Export','Update'].map(n=>n=='Selector'?B('foc:win/Selector',V.name,'un'+hl('win',n)):B('run:win/'+n,n,'b'+hl('win',n))).join('')}</div>${mem()?'':'<p class="not">Switch 10 is OFF, so these settings are not used now.</p>'}<h4>Switch Controller</h4>${PG.sc.items.map(row('sc')).join('')}<h4>Parameter List</h4>${PG.par.items.map(row('par')).join('')}`}
function side(){const h=n=>hl('sw',n);$('#side').innerHTML=(DL?`<div><span>Delay (turn)</span><div class="dls">${DG.map((n,i)=>{const v=i?S.da:S.dv;return `<div>${B('dial:'+(i?'a':'v'),`<svg viewBox="-30 -30 60 60">${Array.from({length:10},(_,j)=>`<text x="${(23*Math.sin(j*Math.PI/5)).toFixed(1)}" y="${(3.6-23*Math.cos(j*Math.PI/5)).toFixed(1)}">${j}</text>`).join('')}<circle r="14"/><path transform="rotate(${v*36})" d="M-3 9V0H-7L0-10 7 0H3V9Z"/></svg>`,'dl'+h(n),`aria-label="${n}, now ${v}"`)}<small>${i?'Audio':'Video'}: ${v}</small></div>`}).join('')}</div></div>`:'')+`<div><span>MODE SW (up is OFF)</span><div class="dp" role="group">${S.dip.map((d,i)=>B('dip:'+(i+1),`<i></i>${i+1}`,h('MODE SW '+(i+1)),`aria-pressed="${!!d}" aria-label="MODE SW ${i+1}, ${d?'ON':'OFF'}"`)).join('')}</div></div>`}
const links=p=>[].concat(p).map(p=>`<a href="${V.url(p)}" target="_blank" rel="noopener">${V.label(p)}</a>`).join(' ');
function why(){const [id,n]=S.foc,p=PG[id],o=n?it(id,n):null;$('#why').innerHTML=(note?`<p class="nt">${esc(note)}</p>`:'')+`<b>${esc(o?o.n:p.n)}</b><p>${esc(o?o.what:p.what)}</p>${o&&V.opts(o)?`<p class="o2">Options: ${esc(V.opts(o))}</p>`:''}${links(o?o.p:p.p)}`}

/* ---------- actions ---------- */
const can=()=>{if(!S.on)note='The unit has no power.';else if(!con.usb)note='The computer is not connected.';else if(!mem())note=`Switch 10 on the unit is OFF, so its own ${DL?'dials and ':''}switches decide and nothing changes here. Put switch 10 on ON.`;else return 1;return 0};
const MB='Switch 10 is ON, so the unit follows its memory. The manual says to put switch 10 on OFF first.';
function power(){const b=S.on;if(!con.dc)S.on=false;else if(mem()&&P('DC IN Shutdown Threshold')>9){S.on=false;if(b)note='The adaptor gives 9 V. That is below the shutdown voltage, so the unit is off. To get it back: put switch 10 on OFF, pull out the plug and put it in again, then click Factory Reset.'}}
function set(id,n,v){if(!can())return;const o=it(id,n);if(o.t=='range')v=+Math.max(o.min,Math.min(o.max,v)).toFixed(2);put(id,n,v);const e=eff();
 if(/SRC/.test(n))note='This has no visible effect here.';else if(/Fine Delay/.test(n)&&e.free)note='Freerun Mode is ON, so this fine delay does nothing.';else if(/Analog Level/.test(n)&&e.aes)note='The sound is set to AES3 now, so the analog level does nothing.';else if(/^Input HDCP/.test(n)&&v=='OFF')note='Protected sources can come in now, and the SDI output stops.';else if(/Warning/.test(n)&&v>9)note='The adaptor gives 9 V, so the DC IN light blinks now.';power()}
const split=v=>{const i=v.indexOf("/");return [v.slice(0,i),v.slice(i+1)]};
function act(a){note='';const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=i<0?'':a.slice(i+1);
 if(k=='dial'&&DL){const q=v=='a'?'da':'dv';S[q]=(S[q]+1)%10;S.foc=['sw',DG[v=='a'?1:0]];note=`${v=='a'?'Sound':'Picture'}: ${S[q]} half frames, so ${S[q]/2} ${S[q]==1||S[q]==2?'frame':'frames'}.`+(mem()?' '+MB:'')}
 else if(k=='dip'){const n=+v;S.dip[n-1]=1-S.dip[n-1];S.foc=['sw','MODE SW '+n];note=`Switch ${n} is ${S.dip[n-1]?'ON':'OFF'}.`;if(n==10)note+=mem()?' The unit now follows its memory.':` The unit now follows its ${DL?'dials and ':''}switches.`;else if(mem())note+=' '+MB;else if(!DL&&n==8&&!S.dip[1])note+=' You see a difference only when embedding is ON (switch 2).';power()}
 else if(k=='foc')S.foc=split(v);else if(k=='set'){const j=v.lastIndexOf('='),q=split(v.slice(0,j));S.foc=q;set(...q,v.slice(j+1))}else if(k=='num'){const j=v.lastIndexOf('='),q=split(v.slice(0,j));S.foc=q;set(...q,look(...q)+v.slice(j+1)*it(...q).step)}
 else if(k=='run'){const q=split(v);S.foc=q;if(!S.on||!con.usb)note=S.on?'The computer is not connected.':'The unit has no power.';else if(q[1]=='Factory Reset'){for(const x in val)delete val[x];note='Done. In the Parameter List these are the factory values from the manual. For the Switch Controller the manual prints none, so there you see the start of this practice copy.'+(mem()?'':' Switch 10 is OFF now, so the unit still follows its switches.')}else note=q[1]=='Update'?'On the real program this opens the “Update” window. Nothing is updated here.':'On the real program you now choose a file on your computer. There are no files here.'}
 else if(k=='in'&&v in con){con[v]=(con[v]+1)%SIG[v].length;note=`${NAME[v]}: ${SIG[v][con[v]]}.`;if(v=='dc'){S.on=!!con.dc;power();if(con.dc&&!S.on)note='The unit does not start: its shutdown voltage is higher than the 9 V of the adaptor. Put switch 10 on OFF and plug in again.'}const e=eff();if(v!=e.src&&(v=='sdi'||v=='hdmi')&&con[v])note+=` The unit uses ${NAME[e.src]} now.`;if(v=='aud'&&e.ain<0)note+=` The unit is set to ${e.aes?'AES3':'analog'} sound. Change MODE SW 1.`}
 else if(k!='zz')throw Error('act '+a);post()}
function go(q){note='';const i=q.indexOf('/'),id=i<0?q:q.slice(0,i),n=i<0?'':q.slice(i+1);if(!PG[id])throw Error('page '+id);if(n)it(id,n);S.foc=[id,n]}
const cx=$('#c').getContext('2d');
const send=()=>{S.led=leds();for(const k in S.led)$(`[data-l="${k}"]`).style.background=S.led[k];parent.postMessage({sim:{state:{dip:[...S.dip],dv:S.dv,da:S.da,led:{...S.led}},h:document.documentElement.offsetHeight}},'*')};
function post(){S.o=outs();V.mon(cx,1200,522,S);const f=document.activeElement?.dataset?.a;side();$('#pc').innerHTML=pc();why();$('#pr').innerHTML=Object.keys(con).map(k=>B('in:'+k,`${NAME[k]}<br><span style="font-weight:400">${SIG[k][con[k]]}</span>`)).join('');if(f)document.querySelector(`[data-a="${CSS.escape(f)}"]`)?.focus({preventScroll:true});send()}
setInterval(()=>{if(document.hidden||!blink)return;bl++;send()},450);
let hold=0,held=0;const stop=()=>{clearTimeout(hold);hold=0};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){if(held&&b.dataset.h){held=0;return}act(b.dataset.a)}});
/* keep a − or + pressed to run through a long range */
document.addEventListener('pointerdown',e=>{held=0;const b=e.target.closest('[data-h]');if(!b)return;const a=b.dataset.a;let n=0;const run=()=>{held=1;for(let i=0;i<(n>30?16:n>12?4:1);i++)act(a);n++;hold=setTimeout(run,70)};hold=setTimeout(run,450)});for(const q of ['pointerup','pointercancel','blur'])addEventListener(q,stop);
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post();const h=$('#pc .hl');scrollTo(0,h?h.getBoundingClientRect().top+scrollY-$('#why').offsetHeight-60:0)}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
post();window.__sim={S,act,go,val,put,look,post,con,eff,outs,leds,get blink(){return blink},get note(){return note}};
}
