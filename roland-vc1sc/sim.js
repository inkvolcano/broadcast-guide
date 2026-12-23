/* VC-1-SC practice panel: the switches and lights of the unit, and a working copy of the window of its computer program VC-1 RCS (RCS manual, page 3). */
{
const V=VC1SC,PG=V.pages,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${esc(a)}" ${x}>${t}</button>`;
const LED=[['rgb','RGB/YPbPr'],['hi','HDMI/DVI'],['vid','VIDEO'],['aud','AUDIO'],['dc','DC IN'],['ref','REF IN'],['so','SDI OUT'],['sio','SDI IN/OUT'],['ho','HDMI OUT']];
$('#a').innerHTML=`<canvas id="c" width="1200" height="325" role="img" aria-label="Pictures on the three outputs"></canvas>
<h3>Lights on the unit</h3><div id="leds">${LED.map(([k,n])=>`<span><i data-l="${k}"></i>${n}</span>`).join('')}</div>
<h3>Switches on the side of the unit</h3><div id="side"></div><div id="why" aria-live="polite"></div>
<h3>For practice: what is connected</h3><div class="pr" id="pr"></div>
<h3>On the computer: VC-1 RCS</h3><div id="pc"></div>`;

/* ---------- state ---------- */
const val={},S={inp:0,sc:0,dip:[0,0,0,0,0,0,0,0,0,1],foc:['sw',''],led:{...V.led0},on:true},con={hdmi:1,sdi:0,rgb:0,video:0,aud:1,ref:0,dc:1,usb:1};
let note='',bl=0,blink=0;
const SIG={hdmi:['no signal','camera, 1080p','computer (DVI), 1024 x 768','protected player, 1080p'],sdi:['no signal','SD','HD, 1080i','3G, 1080p'],rgb:['no signal','computer, RGB 1024 x 768','camera, YPbPr 1080i'],video:['no signal','NTSC','PAL'],aud:['no sound','normal sound','too loud'],ref:['no signal','sync signal','unsupported signal'],dc:['unplugged','adaptor, 9 V'],usb:['not connected','connected']},
 NAME={hdmi:'HDMI/DVI INPUT',sdi:'SDI IN/OUT',rgb:'RGB/YPbPr INPUT',video:'VIDEO INPUT',aud:'Sound source',ref:'REF IN',dc:'DC IN',usb:'USB'};
/* width, height, shape of each practice signal */
const FM={hdmi:[0,[1920,1080],[1024,768],[1920,1080]],sdi:[0,[720,487],[1920,1080],[1920,1080]],rgb:[0,[1024,768],[1920,1080]],video:[0,[720,480],[720,576]]},shape=([w,h])=>w==720?4/3:w/h;
const it=(id,n)=>{const o=PG[id]?.items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},look=(id,n)=>val[id+'|'+n]??V.start(it(id,n)),put=(id,n,v)=>{it(id,n);val[id+'|'+n]=v},P=n=>look('par',n),mem=()=>!!S.dip[9];
const KEY=['auto','sdi','hdmi','rgb','video'],FMT=['SD','720p','1080i','1080p'];
/* what the unit works with: switches 1 to 9 and the two buttons, or its memory */
function eff(){const d=S.dip,m=mem(),c=n=>look('sc',n),ix=(n,v)=>it('sc',n).o.indexOf(v);
 const e=m?{i:ix('Input Select',c('Input Select')),s:ix('Scaling Type',c('Scaling Type')),out:c('Analog AUDIO')=='OUT',grp:c('SDI Audio Group'),ch:c('AUDIO Embedded/De-Embedded Ch Sel'),fr:c('Output Frame Rate').replace('Hz',''),f:c('Output Format'),lv:c('3G-SDI Type'),ire:c('NTSC Setup')}
  :{i:S.inp,s:S.sc,out:!!d[0],grp:d[1]?'G3/G4':'G1/G2',ch:['1+2','3+4','5+6','7+8'][d[2]+2*d[3]],fr:d[4]?'50':'59.94',f:FMT[d[5]+2*d[6]],lv:d[8]?'Level B':'Level A',ire:d[7]?'7.5 IRE':'0 IRE'};
 e.sc=V.SC[e.s];e.sdiIn=e.i<2;e.prot=con.hdmi==3;e.mask=m?P('Input HDCP Key Mask')=='ON':false;
 e.src=KEY[e.i];if(e.src=='auto'){const a=['sdi','hdmi','rgb','video'].filter(q=>con[q]);e.many=a.length>1;e.src=a[0]||''}
 e.ok=!!e.src&&!!con[e.src]&&!(e.src=='hdmi'&&e.prot&&e.mask);const h={SD:e.fr=='50'?576:480,'720p':720,'1080i':1080,'1080p':1080}[e.f];e.H=h;e.W=e.f=='SD'?720:h*16/9;e.A=e.f=='SD'?4/3:16/9;e.sdi3=e.f=='1080p'?'3G':e.f=='SD'?'SD':'HD';
 e.nosdi=m&&!e.mask||e.src=='hdmi'&&e.prot&&e.ok;return e}
function outs(){const e=eff(),i=e.f=='SD'||e.f=='1080i',r=[],w=con[e.src],[iw,ih]=e.ok?FM[e.src][w]:[1,1];
 for(const [n,k] of [['HDMI OUT','h'],['SDI OUT','s'],['SDI IN/OUT','io']]){const o={n};r.push(o);if(!S.on){o.why='No power';continue}if(k=='io'&&e.sdiIn){o.why='This socket is an\ninput now';o.inn=1;continue}
  if(k!='h'&&e.nosdi){o.why=e.prot&&e.src=='hdmi'?'Protected picture:\nno SDI output':'Key Mask is OFF:\nno SDI output';o.bad=1;continue}if(!e.ok){o.why=e.src=='hdmi'&&con.hdmi==3?'Protected picture':e.src?'No signal on\n'+(e.src=='sdi'?'SDI IN/OUT':NAME[e.src].replace(' INPUT','')):'No signal';continue}
  Object.assign(o,{on:1,src:e.src=='rgb'?['','RGB','YPbPr'][w]:e.src.toUpperCase(),iw,ih,a:shape([iw,ih]),W:e.W,H:e.H,A:e.A,sc:e.sc,cap:`${e.W} x ${k!='h'&&e.H==480?487:e.H} / ${e.fr}${i?'i':'p'}`+(k!='h'?e.sdi3=='3G'?', 3G '+e.lv:', '+e.sdi3+'-SDI':''),snd:e.out?`Sound ${e.ch} goes to the sockets`:con.aud?`Sockets go into sound ${e.ch}, ${e.grp}`:''});
  if(k=='h'&&(e.src=='hdmi'&&e.prot||mem()&&P('HDCP Encrypt')=='ON'))o.cap+=', protected';if(mem()&&(e.src=='rgb'||e.src=='video')){o.col=['Brightness','Contrast','Saturation'].map(q=>P('Analog Input '+q));o.rgb=['R','G','B'].map(q=>P(`Analog Input ${q} Gain`))}}return r}
const GR='#17e36b',RD='#ff2d20',OR='#ff9d1e',OF='#26292a';
const loud=e=>con.aud?[0,-20,-2][con.aud]+(mem()?P(e.out?'AUDIO OUT Analog Level':'AUDIO IN Analog Level'):0):-99;
function leds(){const e=eff(),b=c=>{blink=1;return bl%2?c:OF},L={};blink=0;if(!S.on)return Object.fromEntries(LED.map(([k])=>[k,OF]));const m=mem(),pick=q=>KEY[e.i]==q||e.i==0&&e.src==q;
 L.rgb=pick('rgb')?con.rgb==2?GR:con.rgb?RD:GR:OF;L.vid=pick('video')?con.video?GR:b(GR):OF;L.hi=pick('hdmi')?!con.hdmi||e.prot&&e.mask?b(GR):con.hdmi==2?RD:GR:OF;
 L.sio=e.sdiIn?pick('sdi')?con.sdi?[0,RD,OR,GR][con.sdi]:b(GR):OF:0;const c={SD:RD,HD:OR,'3G':GR}[e.sdi3],so=e.nosdi?b(c):c;L.so=so;if(!e.sdiIn)L.sio=so;L.ho=GR;
 const a=loud(e);L.aud=e.out&&!e.ok?OF:a>=(m?P('AUDIO Red LED Threshold'):-6)?RD:a>=(m?P('AUDIO Green LED Threshold'):-24)?GR:OF;
 L.ref=con.ref==2?b(GR):[OF,GR][con.ref];L.dc=m&&P('DC IN Warning Threshold')>9?b(GR):GR;
 return L}

/* ---------- the window of VC-1 RCS, laid out as in the manual's picture ---------- */
const hl=(id,n)=>S.foc[0]==id&&S.foc[1]==n?' hl':'',lab=(id,o,t)=>B(`foc:${id}/${o.n}`,esc(t||o.l||o.n),'n');
const sg=(id,o,c)=>`<span class="sg ${c}">${o.o.map(q=>B(`set:${id}/${o.n}=${q}`,esc(q),q==look(id,o.n)?'on':'',`aria-pressed="${q==look(id,o.n)}"`)).join('')}</span>`;
const nb=o=>`<span class="nb"><b>${esc(V.fmt(o,look('par',o.n)))}</b><span>${B(`num:par/${o.n}=1`,'▲','','data-h="1" aria-label="'+esc(o.n)+' up"')}${B(`num:par/${o.n}=-1`,'▼','','data-h="1" aria-label="'+esc(o.n)+' down"')}</span></span>`;
function pc(){const w=PG.win.items,I=n=>it('sc',n),pi=PG.par.items,g=q=>pi.filter(o=>o.g==q),ok=con.usb&&S.on,un=ok?B('foc:win/Selector','VC-1-SC<br>Scan Conv','un'+hl('win','Selector')):'';
 const top=`<div class="tt">VC-1 RCS</div><div class="bar">${un}</div><div class="bt"><span class="gp"><i>Parameter</i>${['Factory Reset','Import','Export'].map(n=>B('run:win/'+n,n,'k'+hl('win',n))).join('')}</span><span class="gp"><i>System Utility</i>${B('run:win/Update','Update','k'+hl('win','Update'))}</span></div>`;
 if(!ok)return top+`<p class="not">${S.on?'The computer is not connected to the USB port.':'The unit has no power.'} The manual does not picture the window without a unit.</p>`;
 const line=o=>{const n=o.no?`<i class="no">${o.no.replace(' ','<br>')}</i>`:'',v=o.n=='Control'?`<span class="sg"><em class="${mem()?'':'wh'}">Mode SW</em><em class="${mem()?'wh':''}">MEMORY</em></span>`:sg('sc',o,'or');return `<div class="r${o.o?.length>4?' v5':''}${hl('sc',o.n)}">${n}${lab('sc',o)}${v}</div>`};
 const L=`<div class="lf"><div class="nm"><b>VC-1-SC</b><strong>Scan Conv</strong></div>${PG.sc.items.slice(0,8).map(line).join('')}<div style="height:10px"></div>${PG.sc.items.slice(8).map(line).join('')}</div>`;
 const row=o=>`<div class="r p${hl('par',o.n)}">${lab('par',o)}${o.o?sg('par',o,'cy'):nb(o)}</div>`,po=g('po');
 const R=`<div class="rg"><div class="an"><i>Analog Input</i><div>${g('an').map(o=>`<span class="a1${hl('par',o.n)}">${lab('par',o)}${nb(o)}</span>`).join('')}</div></div><div class="gr">${g('au').map(row).join('')}</div><div class="gr">${g('dc').map(row).join('')}</div><div class="gr">${g('hd').map(row).join('')}</div><div class="gr">${[0,2,4,6].map(i=>`<div class="r h2"><i>${po[i].n.slice(0,-2)}</i>${[0,1].map(j=>`<span class="a1${hl('par',po[i+j].n)}">${lab('par',po[i+j],'HV'[j])}${nb(po[i+j])}</span>`).join('')}</div>`).join('')}</div></div>`;
 return top+`<div class="two">${L}${R}</div>`}
function side(){const h=n=>S.foc[0]=='sw'&&S.foc[1]==n?'hl':'';$('#side').innerHTML=['INPUT SELECT','SCALING TYPE'].map((n,i)=>`<div><span>${n}</span><button class="rnd ${h(n)}" data-a="${i?'scale':'inp'}" aria-label="${n}"></button><small>${i?V.SC[S.sc]:V.IN[S.inp]}</small></div>`).join('')+`<div><span>MODE SW (up is OFF)</span><div class="dp" role="group">${S.dip.map((d,i)=>B('dip:'+(i+1),`<i></i>${i+1}`,h('MODE SW '+(i+1)),`aria-pressed="${!!d}" aria-label="MODE SW ${i+1}, ${d?'ON':'OFF'}"`)).join('')}</div></div>`}
const links=p=>[].concat(p).map(p=>`<a href="${V.url(p)}" target="_blank" rel="noopener">${V.label(p)}</a>`).join(' ');
function why(){const [id,n]=S.foc,p=PG[id],o=n?it(id,n):null;$('#why').innerHTML=(note?`<p class="nt">${esc(note)}</p>`:'')+`<b>${esc(o?o.n:p.n)}</b><p>${esc(o?o.what:p.what)}</p>${o&&V.opts(o)?`<p class="o2">Options: ${esc(V.opts(o))}</p>`:''}${links(o?o.p:p.p)}`}

/* ---------- actions ---------- */
const can=()=>{if(!S.on)note='The unit has no power.';else if(!con.usb)note='The computer is not connected.';else if(!mem())note='Switch 10 on the unit is OFF, so its own switches decide and nothing changes here. Put switch 10 on ON.';else return 1;return 0};
const MB='Switch 10 is ON, so the unit follows its memory. The manual says to put switch 10 on OFF first.';
function power(){const b=S.on;if(!con.dc)S.on=false;else if(mem()&&P('DC IN Shutdown Threshold')>9){S.on=false;if(b)note='The adaptor gives 9 V. That is below the shutdown voltage, so the unit is off. To get it back: put switch 10 on OFF, pull out the plug and put it in again, then click Factory Reset.'}}
function set(id,n,v){if(!can())return;const o=it(id,n);if(o.t=='range')v=+Math.max(o.min,Math.min(o.max,v)).toFixed(2);put(id,n,v);
 if(o.nofx||/Frequency|Phase|SRC/.test(n))note='This has no visible effect on the practice pictures.';else if(o.g=='an'){const e=eff();if(e.src!='rgb'&&e.src!='video')note='This works on the analog inputs: RGB/YPbPr and VIDEO.'}else if(n=='NTSC Setup')note='This works only with an NTSC or 480i input. It is not visible here.';else if(/^Input HDCP/.test(n)&&v=='OFF')note='Protected sources can come in now, and the SDI outputs stop.';else if(/Warning/.test(n)&&v>9)note='The adaptor gives 9 V, so the DC IN light blinks now.';power()}
const split=v=>{const i=v.indexOf('/');return [v.slice(0,i),v.slice(i+1)]};
function act(a){note='';const i=a.indexOf(':'),k=i<0?a:a.slice(0,i),v=i<0?'':a.slice(i+1);
 if(k=='inp'||k=='scale'){const t=k=='inp',l=t?V.IN:V.SC;S.foc=['sw',t?'INPUT SELECT':'SCALING TYPE'];if(!S.on)note='The unit has no power.';else if(mem())note=MB;else{if(t)S.inp=v===''?(S.inp+1)%5:+v;else S.sc=v===''?(S.sc+1)%4:+v;note='Now: '+l[t?S.inp:S.sc]+'.'+(eff().many?' Several inputs get a signal. The manual says never to do that with Auto.':'')}}
 else if(k=='dip'){const n=+v;S.dip[n-1]=1-S.dip[n-1];S.foc=['sw','MODE SW '+n];note=`Switch ${n} is ${S.dip[n-1]?'ON':'OFF'}.`;if(n==10)note+=mem()?' The unit now follows its memory.':' The unit now follows its switches.';else if(mem())note+=' '+MB;else if(n==8)note+=' It is not visible here.';power()}
 else if(k=='foc')S.foc=split(v);else if(k=='set'){const j=v.lastIndexOf('='),q=split(v.slice(0,j));S.foc=q;set(...q,v.slice(j+1))}else if(k=='num'){const j=v.lastIndexOf('='),q=split(v.slice(0,j));S.foc=q;set(...q,look(...q)+v.slice(j+1)*it(...q).step)}
 else if(k=='run'){const q=split(v);S.foc=q;if(q[1]=='Factory Reset'){if(!S.on||!con.usb)can();else{for(const x in val)delete val[x];note='Done. On the right side these are the factory values from the manual. For the left side the manual prints none, so there you see the values of its picture.'+(mem()?'':' Switch 10 is OFF now, so the unit still follows its switches.')}}else note=q[1]=='Update'?'On the real program this opens the “Update” window. Nothing is updated here.':'On the real program you now choose a file on your computer. There are no files here.'}
 else if(k=='in'){con[v]=(con[v]+1)%SIG[v].length;note=`${NAME[v]}: ${SIG[v][con[v]]}.`;if(v=='dc'){S.on=!!con.dc;power();if(con.dc&&!S.on)note='The unit does not start: its shutdown voltage is higher than the 9 V of the adaptor. Put switch 10 on OFF and plug in again.'}const e=eff();if(v=='sdi'&&!e.sdiIn)note+=' The SDI IN/OUT socket is an output now, so this signal is not used.';if(e.many)note+=' Several inputs get a signal. The manual says never to do that with Auto.'}
 else if(k!='zz')throw Error('act '+a);post()}
function go(q){note='';const i=q.indexOf('/'),id=i<0?q:q.slice(0,i),n=i<0?'':q.slice(i+1);if(!PG[id])throw Error('page '+id);if(n)it(id,n);S.foc=[id,n]}
const cx=$('#c').getContext('2d');
const send=()=>{S.led=leds();for(const k in S.led)$(`[data-l="${k}"]`).style.background=S.led[k];parent.postMessage({sim:{state:{dip:[...S.dip],led:{...S.led}},h:document.documentElement.offsetHeight}},'*')};
function post(){S.o=outs();V.mon(cx,1200,325,S);const f=document.activeElement?.dataset?.a;side();$('#pc').innerHTML=pc();why();$('#pr').innerHTML=Object.keys(con).map(k=>B('in:'+k,`${NAME[k]}<br><span style="font-weight:400">${SIG[k][con[k]]}</span>`)).join('');if(f)document.querySelector(`[data-a="${CSS.escape(f)}"]`)?.focus({preventScroll:true});send()}
setInterval(()=>{if(document.hidden||!blink)return;bl++;send()},450);
let hold=0,held=0;const stop=()=>{clearTimeout(hold);hold=0};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){if(held&&b.dataset.h){held=0;return}act(b.dataset.a)}});
/* keep an arrow pressed to run through a long range */
document.addEventListener('pointerdown',e=>{held=0;const b=e.target.closest('[data-h]');if(!b)return;const a=b.dataset.a;let n=0;const run=()=>{held=1;for(let i=0;i<(n>30?16:n>12?4:1);i++)act(a);n++;hold=setTimeout(run,70)};hold=setTimeout(run,450)});for(const q of ['pointerup','pointercancel','blur'])addEventListener(q,stop);
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post();const h=$('#pc .hl');scrollTo(0,h?h.getBoundingClientRect().top+scrollY-$('#why').offsetHeight-60:0)}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
post();window.__sim={S,act,go,val,put,look,post,con,eff,leds,get blink(){return blink},get note(){return note}};
}
