/* V-4 practice panel: a working copy of the switching, the preview output and the on-screen menu. */
{
const S=V4.start(),M=V4MENU,PG=M.pages,$=s=>document.querySelector(s),OM='https://static.roland.com/assets/media/pdf/v4_manual_e1.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),N4=[1,2,3,4],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const B=(a,t,l,x)=>`<button class="b" data-a="${a}"${l?` data-l="${l}"`:''}${x?` aria-label="${x}"`:''}>${l?'<i></i>':''}${t}</button>`,G=(h,b,c)=>`<div class="g"><h3>${h}</h3><div${c?` class="${c}"`:''}>${b}</div></div>`;
const PR=[['STROBE','NEGATIVE','COLORIZE','MULTI'],['MIRROR','CHROMA-KEY','LUMINANCE-KEY','P in P']];
const side=l=>{const b=l?'a':'b',U=l?'A':'B';return `<div class="bus">${G(U+', INPUT SELECT',N4.map(i=>B(b+i,i,b+i,`Channel ${U}, input ${i}`)).join(''))}${G(U+', EFFECTS',N4.map(i=>B('e'+b+i,`${i} ${PR[l?0:1][i-1]}`,'e'+b+i)).join(''),'two2')}
<label>CONTROL ${U}<input type="range" data-r="c${b}" min="0" max="1" step=".01" aria-label="CONTROL dial of channel ${U}"></label>${G('TRANSFORMER',B('tf'+U,U,0,'TRANSFORMER '+U))}</div>`};
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>PREVIEW OUT: preview, status and menu</p><canvas id="c" width="720" height="540" role="img" aria-label="Preview picture"></canvas>${G('PREVIEW OUT SELECT',[1,2,3,4,5].map(i=>B('p'+i,i<5?i:'OUTPUT','p'+i,i<5?'Preview input '+i:'Preview the output')).join(''))}</div>
<div class="mon"><p>OUTPUT: the final picture</p><canvas id="pv" width="720" height="540" role="img" aria-label="Final picture"></canvas>${G('Menu buttons',B('menu','MENU','menu')+B('up','▲',0,'Up')+B('dn','▼',0,'Down')+B('ent','ENTER'))}</div></div>
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3>TRANSITION and video fader</h3><div>${B('t1','1 MIX','t1')}${B('t2','2 WIPE','t2')}${B('t3','3 EFX','t3')}${B('sync','BPM SYNC','sync')}</div></div>
<label><span class="ln"><span>A</span><span>Video fader</span><span>B</span></span><input type="range" data-r="f" min="0" max="1" step=".01" aria-label="Video fader, from A to B"></label>
<div class="buses">${side(1)}${side(0)}</div>
<div class="two">${G('BPM display and TAP','<div class="bpm" id="bpm"></div>'+B('tap','TAP'))}<label><span class="ln"><span>BPM / CONTROL</span><span id="bl"></span></span><input type="range" data-r="bd" min="0" max="1" step=".005" aria-label="BPM CONTROL dial"></label>
${G('MEMORY',[1,2,3,4,5,6,7,8].map(i=>B('mem:'+i,i,0,'MEMORY '+i)).join(''),'row8')}<label><span class="ln"><span class="lp"><i data-l="fade"></i>OUTPUT FADE</span><span>black, centre, white</span></span><input type="range" data-r="fd" min="-1" max="1" step=".02" aria-label="OUTPUT FADE, left black, right white"></label></div>`;

/* ---------- settings: val holds the general ones, mems the eight memories. Memory 1 cannot be changed ---------- */
const val={},fac=()=>({...M.MEM1}),mems=[0,...Array.from({length:8},fac)];let m=null,note='',ask=0;
const key=(id,o)=>id+'|'+o.n,it=(id,n)=>{const o=PG[id].items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o};
const raw=(id,o)=>o.k?o.o[mems[S.mem][o.k]-1]:val[key(id,o)]??o.def??null,look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>val[key(id,it(id,n))]=v;
const prot=()=>look('util','Memory Protect')=='On',locked=()=>S.mem==1?'Memory 1 always holds the factory settings and cannot be changed. Turn MEMORY to 2 to 8 first.':prot()?'Memory Protect is on, so this cannot be changed.':'';
const single=id=>PG[id].items.length==1&&PG[id].items[0].k;
/* m = [{id, cur, off, it}]: a page, or with it the choices of one setting */
const top=()=>m.at(-1),cur=()=>{const t=top();return t.it||PG[t.id].items[t.cur]};
function choice(id,o){const i=o.t=='opt'?Math.max(0,o.o.indexOf(raw(id,o))):0;return {id,it:o,cur:i,off:o.t=='opt'?cl(i,0,Math.max(0,o.o.length-9)):0}}
const open=id=>single(id)?choice(id,PG[id].items[0]):{id,cur:0,off:0};
const memL=()=>[...[2,3,4,5,6,7,8].map(n=>`Copy     Mem${S.mem}->Mem${n}`),`Copy     Mem${S.mem}->All`,...[2,3,4,5,6,7,8].map(n=>`Exchange Mem${S.mem}<->Mem${n}`)];
const len=t=>t.it?(t.it.t=='opt'?t.it.o.length:1):t.id=='mem'?15:PG[t.id].items.length;
const PIC=t=>t.it?single(t.id)||t.id=='ea'||t.id=='eb'||t.id=='util'&&/^(V-4 Mode|Memory Protect)$/.test(t.it.n):!!PG[t.id].pic;
function set(id,o,v){if(o.k){const l=locked();if(l){note=l;return 0}mems[S.mem][o.k]=o.o.indexOf(v)+1}else val[key(id,o)]=v;if(o.n=='V-LINK Switch'){S.vl=+(v=='On');put('util','V-4 Mode',v=='On'?'Presen Mode':'Normal Mode');note=v=='On'?'V-LINK is on. It also switches the V-4 to Presentation mode.':'V-LINK is off, and the V-4 goes back to its earlier mode.'}sync();return 1}
function move(d,big){ask=0;if(!m){note='First press MENU.';return}const t=top(),o=t.it;
 if(o){if(o.t=='opt'){const n=cl(t.cur+d*(big?5:1),0,o.o.length-1);if(n==t.cur)return;if(!set(t.id,o,o.o[n]))return;t.cur=n}else if(o.t=='num'){const v=raw(t.id,o);set(t.id,o,v==null?cl(0,o.min,o.max):cl(v+d*(big?10:1),o.min,o.max));return}else return}
 else{let n=t.cur;do n+=d;while(t.id!='mem'&&PG[t.id].items[n]?.gap);if(n<0||n>=len(t))return;t.cur=n}
 t.off=cl(t.off,t.cur-8,t.cur)}
function menu(){ask=0;if(!m){m=[{id:'main',cur:0,off:0}];return}m.pop();if(!m.length)m=null}
function enter(){if(!m){note='First press MENU.';return}const t=top();if(t.it)return;if(t.id=='mem')return doMem(t);const o=PG[t.id].items[t.cur];
 if(o.t=='enter')return m.push(open(o.to));if(o.t=='opt'||o.t=='num')return m.push(choice(t.id,o));if(o.t=='info'){note='Roland does not print all values of this line, so it cannot be changed here.';return}
 if(!ask&&!/Yes/.test(o.n)){ask=1;note=`The preview says “V Fader [${o.n.slice(-1)}] set [ENTER] SW”. Press ENTER again.`;return}ask=0;
 if(/Calibrate/.test(o.n)){const e=o.n.endsWith('A')?0:1;note=S.f==e?`The ${e?'B':'A'} end of the fader is set.`:`On the V-4 the fader must stand all the way at ${e?'B':'A'} when you do this.`}
 else{for(const k in val)delete val[k];for(let i=1;i<9;i++)mems[i]=fac();S.vl=0;m=null;sync();note='Everything is back to the factory state.'}}
function doMem(t){const l=locked();if(!ask){ask=1;note='The display now says “Push [ENTER]”. Press ENTER again.';return}ask=0;const i=t.cur,n=i<7?i+2:i>7?i-6:0;
 if(l&&(prot()||i>7)){note=prot()?l:'Memory 1 cannot be exchanged, because it is fixed.';return}
 if(i<=7){for(const q of n?[n]:[2,3,4,5,6,7,8])mems[q]={...mems[S.mem]};note=n?`Memory ${S.mem} is copied to memory ${n}.`:`Memory ${S.mem} is copied to memories 2 to 8.`}else{[mems[n],mems[S.mem]]=[mems[S.mem],mems[n]];note=`Memories ${S.mem} and ${n} have changed places.`}sync()}

/* ---------- what the settings do ---------- */
function sync(){const q=mems[S.mem],g=n=>look('util',n);S.T=[q.T1,q.T2,q.T3];S.fa=N4.map(i=>q['A'+i]);S.fb=N4.map(i=>q['B'+i]);S.tf=q.TF;S.of=q.OF;S.mode=q.MODE;S.spd=q.SPEED;
 const pm=+(g('V-4 Mode')=='Presen Mode');if(pm!=S.pm){S.pm=pm;S.ap=1;S.sync=0;S.o=curve(S.f);S.from=S.o>=.5?'B':'A'}S.wl=g('OutFade White Level')??255;S.bl=g('OutFade Black Level')??0;S.bar=+(g('Color Bar Out')=='On');S.dm=+(g('Preview Display Mode')!='No Display');
 const p=g('Preview Switch Pattern');if(/^Always/.test(p||''))S.pv=/Out/.test(p)?5:+p.slice(-1);
 S.pip=Array.from({length:8},(_,i)=>{const v=n=>look('p'+(i+1),`PinP${i+1} ${n}`),r={},a=v('4:3 HVSize'),h=v('HSize'),b=v('VSize');if(v('HPosi')!=null)r.x=v('HPosi')/153;if(v('VPosi')!=null)r.y=v('VPosi')/207;if(a!=null)r.w=r.h=a/110;if(h!=null)r.w=h/110;if(b!=null)r.h=b/220;return r})}
const curve=f=>look('util','Video Fader Mode')=='Quick'?cl((f-.3)/.4,0,1):f;

/* ---------- switching ---------- */
let raf=0,anim=0,next=0,hold=null;
function setO(v){const e=v<=0?'A':v>=1?'B':'';S.o=v;if(e&&e!=S.from){if(e=='A')S.sq=1-S.sq;S.from=e}}
function ease(fn,d,end){cancelAnimationFrame(raf);anim=1;const t0=performance.now();let lp=0;if(d<=0){fn(1);anim=0;end?.();return}const st=t=>{const q=Math.min(1,Math.max(0,(t-t0)/d/1000));fn(q);if(q>=1){anim=0;end?.()}if(t-lp>60||q>=1){lp=t;post()}if(q<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
const go_=(to,d,end)=>{const a=S.o;ease(q=>setO(a+(to-a)*q),d,end)};
function fader(v){S.f=v;if(anim&&!S.pm)return;setO(curve(v));if(!V4.comp(S)&&!S.pm&&S.A==S.B)note='Channels A and B have the same input, so nothing changes.'}
function tfDown(b){const n=S.tf,to=b=='A'?0:1;if(S.pm){note='What TRANSFORMER does in Presentation mode is not in the manual.';return}if(n==1){note='The TRANSFORMER buttons are set to “none” in this memory.';return}
 if(n==2){if(S.o==to){note=`Channel ${b} is already on the output. Hold the other button.`;return}hold={o:S.o};go_(to,0);note='You see the other channel only while you hold the button.';return}
 if(n>32){const white=n==33||(n==35)==(b=='A')&&n>34;S.tw=[+white,0];hold={tw:1};ease(q=>S.tw&&(S.tw=[+white,q]),.6);note=`Fades channel ${b} to ${white?'white':'black'}. The manual does not say how it comes back; here it does when you let go.`;return}
 const d=9-(n-3)%10,k=Math.floor((n-3)/10),t=k==0?(S.o<.5?1:0):k==1?to:1-to;if(S.o==t){note='That channel is already on the output.';return}go_(t,d*.25);note=`Duration ${d}. The manual only says that a higher number takes longer; here each step is a quarter of a second.`}
function tfUp(){if(!hold)return;const h=hold;hold=null;if(h.tw)ease(q=>S.tw=q<1?[S.tw?.[0]||0,1-q]:null,.6);else go_(h.o,0);post()}
function input(b,n){if(b=='B'){S.B=n;return}if(S.pm&&n!=S.A){S.ao=S.A;S.A=n;S.ap=0;if(S.T[S.tr-1]>245)S.sq=1-S.sq;ease(q=>S.ap=q,S.tm);return}S.A=n}
function effect(a,i){if(S.pm){note='In Presentation mode you choose the effect with MEMORY. What these buttons do then is not in the manual.';return}const E=a?S.ea:S.eb,n=(a?S.fa:S.fb)[i],l=a?'la':'lb';E[i]=1-E[i];if(E[i])S[l]=i;else if(S[l]==i)S[l]=E.lastIndexOf(1);if(!E[i])return;
 const b=V4.base(n);if(V4.comp(S)==n)note=b=='PinP'?'The picture of channel B lies small over channel A. The fader sets how clearly you see it.':'The picture of channel B lies over channel A with this key. The fader makes it appear. Here you see its name only.';else if(b!='NEGATIVE')note='Here you see the name of this effect on the picture, not the effect itself.';
 if((a?S.o>=1:S.o<=0)||V4.comp(S)==n&&S.o<=0)note+=` You see it when the fader moves to ${a&&V4.comp(S)!=n?'A':'B'}.`}
function ctl(b,v){S['c'+b]=v;const E=b=='a'?S.ea:S.eb,f=b=='a'?S.fa:S.fb,i=b=='a'?S.la:S.lb;note=S.pm||i<0||!E[i]||!/\*/.test(M.FX[f[i]])?'No button is blinking on this side, so the dial does nothing.':`The dial now changes ${M.FX[f[i]].replace('*','')}. Here you only see the name.`}
function memory(n){S.mem=n;sync();if(m)m=m.map(t=>t.it?choice(t.id,t.it):t);note=S.pm?`Presentation mode: ${['','Mix','Picture in picture 1','Picture in picture 2','Picture in picture 3','Picture in picture 4','White luminance key','Black luminance key','Chroma key'][n]}.`:n==1?'Memory 1: the factory settings. Now the names on the panel are right.':`Memory ${n}. The manual prints few of the factory settings of 2 to 8, so here they start as a copy of memory 1.`}
let taps=[];function tap(){const t=performance.now();if(taps.length&&t-taps.at(-1)>2500)taps=[];taps=[...taps,t].slice(-5);if(taps.length>1){S.bpm=cl(Math.round(60000*(taps.length-1)/(t-taps[0])),20,250);note=`${S.bpm} beats per minute from your taps.${S.sync?'':' Press BPM SYNC to switch in this rhythm.'}`}else note='Keep tapping in time with the music.'}
const gap=()=>60/S.bpm/[0,.25,.5,1,2][S.spd];
setInterval(()=>{if(document.hidden||!V4.ready(S))return;const t=performance.now();
 if(S.sync&&!anim&&!hold&&t>=next){next=Math.max(t-50,next)+gap()*1000;go_(S.o<.5?1:0,S.mode==1?0:gap()/2);post()}
 if(S.of==3&&S.fd){S.fa_=Math.sin(2*Math.PI*t/(7000-5500*Math.abs(S.fd)));post()}else if(S.fa_!=null){S.fa_=null;post()}},40);

/* ---------- power ---------- */
let bt=0;function power(k){clearTimeout(bt);m=null;ask=0;S.sync=0;S.tw=null;hold=null;cancelAnimationFrame(raf);anim=0;S.ap=1;if(!k){S.pw=1-S.pw;if(!S.pw){S.boot=0;note='The power is off.';return}}else S.pw=1;
 if(k=='pal')S.pal=1-S.pal;if(k=='pm')put('util','V-4 Mode',S.pm?'Normal Mode':'Presen Mode');sync();S.boot=1;setO(curve(S.f));
 note=k=='pal'?`The V-4 starts in ${S.pal?'PAL':'NTSC'} and stays that way.`:k=='pm'?`The V-4 starts in ${S.pm?'Presentation':'Normal'} mode and stays that way.`:'The V-4 starts. This takes about five seconds, and the preview shows NTSC or PAL.';bt=setTimeout(()=>{S.boot=0;post()},5000)}
function act(a){note='';let q;if(a=='power')power();else if(q=/^on:(\w+)$/.exec(a))power(q[1]);else if(!V4.ready(S))note=S.pw?'The V-4 is still starting.':'The power is off. The POWER button is on the back of the model.';
 else if(q=/^([ab])([1-4])$/.exec(a))input(q[1].toUpperCase(),+q[2]);else if(q=/^e([ab])([1-4])$/.exec(a))effect(q[1]=='a',+q[2]-1);else if(q=/^t([123])$/.exec(a))S.tr=+q[1];
 else if(q=/^p([1-5])$/.exec(a)){const p=look('util','Preview Switch Pattern');if(/^A/.test(p||''))note=`Preview Switch Pattern is ${p}, so the buttons do not choose the preview.`;else S.pv=+q[1]}
 else if(a=='sync'){if(S.pm)note='In Presentation mode the BPM dial sets the duration. What BPM SYNC does then is not in the manual.';else{S.sync=1-S.sync;next=0}}
 else if(q=/^tf([AB])(down|up)?$/.exec(a)){if(q[2]=='up')tfUp();else{tfDown(q[1]);if(!q[2]&&hold)setTimeout(tfUp,1200)}}
 else if(a=='menu')menu();else if(a=='ent')enter();else if(q=/^(up|dn)(!?)$/.exec(a))move(q[1]=='up'?-1:1,q[2]);else if(a=='tap'){if(S.pm)note='What TAP does in Presentation mode is not in the manual.';else tap()}
 else if(q=/^mem:([+-]?)(\d)$/.exec(a))memory(q[1]?cl(S.mem+(q[1]=='-'?-1:1),1,8):+q[2]);else if(q=/^f:(.*)$/.exec(a))fader(+q[1]);
 else if(q=/^fd:(.*)$/.exec(a)){S.fd=+q[1];if(S.of==1)note='Output Fade is set to No Control, so the dial does nothing.';if(S.of==3&&S.fd)note='AutoB/W: the output fades by itself. The manual does not describe how; this is an example.'}
 else if(q=/^bd:(.*)$/.exec(a)){if(S.pm)S.tm=Math.round(q[1]*40)/10;else S.bpm=Math.round(20+q[1]*230)}
 else if(q=/^c([ab]):([+-])$/.exec(a))ctl(q[1],cl(S['c'+q[1]]+(q[2]=='+'?.15:-.15),0,1));else if(q=/^c([ab]):(.*)$/.exec(a))ctl(q[1],+q[2]);else throw Error('act '+a);post()}
/* open a line from the list beside the panel: "page/line" */
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);note='';ask=0;if(!S.pw||S.boot){S.pw=1;S.boot=0;clearTimeout(bt)}const ln=(q,c)=>({id:q,cur:c,off:cl(c-4,0,Math.max(0,len({id:q})-9))});if(id=='main'){m=[ln('main',PG.main.items.indexOf(it('main',n)))];return}
 m=[ln('main',PG.main.items.findIndex(o=>o.to==id))];if(single(id))return m.push(open(id));m.push(ln(id,id=='mem'?0:PG[id].items.indexOf(it(id,n))))}

/* ---------- drawing and messages ---------- */
function ui(){if(!m)return null;const t=top(),q=PG[t.id],n=len(t);if(!PIC(t))return {title:'',rows:[],np:1};
 const mt=t.id!='main'&&q.items[0]?.k,u={title:mt?q.n.padEnd(16)+`[Mem${S.mem}]`:q.n,up:t.off>0,dn:t.off+9<n,ac:1};if(mt)u.note=S.mem==1?'** Preset **':prot()?'*Protect On*':'';
 if(t.it){const o=t.it,l=o.k?o.n:o.n,c=l.length+2;if(t.id=='util')u.title=o.n=='V-4 Mode'?'Menu-Utility-V4 Mode':'Menu-Utility-Mem Protect';u.ac=c;u.lab=l;u.rows=o.o.slice(t.off,t.off+9).map((x,i)=>({t:x,c,b:t.off+i==t.cur}));return u}
 const row=o=>o.gap?'':t.id=='main'?o.n.padEnd(14)+(/^(T\d|e[ab]|TF|OF|bpm)$/.test(o.to)?`[Mem${S.mem}]`:''):t.id=='bpm'?o.n.padEnd(6)+raw(t.id,o):o.k?o.n+' '+raw(t.id,o):o.n;
 u.rows=(t.id=='mem'?memL():q.items.map(row)).slice(t.off,t.off+9).map((x,i)=>x?{t:x,c:1,b:t.off+i==t.cur}:null);return u}
function list(){const el=$('#list');if(!m||PIC(top())){el.hidden=true;return}el.hidden=false;const t=top(),q=PG[t.id],o=t.it;let h=`<b>${esc(q.n.replace('Menu-',''))}${o?', '+esc(o.n):''}</b><p>The manual shows no picture of this page. This is a plain list, not the real layout.</p>`;
 h+=o?o.t=='opt'?o.o.map((x,k)=>[x,k]).filter(([,k])=>Math.abs(k-t.cur)<9).map(([x,k])=>`<button data-k="${k}" class="${k==t.cur?'on':''}"><span>${esc(x)}</span></button>`).join(''):`<button class="on"><span>${esc(o.n)}</span><span class="ed">${esc(M.fmt(o,raw(t.id,o))||'no value printed')}</span></button>`
 :q.items.map((o,k)=>`<button data-k="${k}" class="${k==t.cur?'on':''}"><span>${esc(o.n)}</span><span>${esc(o.t=='exec'?'':M.fmt(o,raw(t.id,o))||'no value printed')}</span></button>`).join('');
 if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const pg=p=>[].concat(p).map(p=>`<a href="${OM+p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(m){const t=top(),o=t.id=='mem'?PG.mem.items[0]:cur(),x=M.opts(o);h+=`<b>${esc(t.id=='mem'?memL()[t.cur].replace(/ +/,' '):o.n)}</b><p>${esc(o.what)}</p>${x?`<p class="o">${t.it?'▲ and ▼ change it at once, MENU goes back. ':''}${esc(x)}</p>`:''}${pg(o.p)}`}
 else if(!note)h=S.pm?`<b>Presentation mode</b><p>Channel A is the background and changes with the transition you chose. MEMORY chooses how channel B lies on top, the fader how clearly you see it.</p>${pg([68,69,70])}`:`<b>Practice panel</b><p>Choose an input on A and on B and move the fader. MENU opens the menu on the preview. The coloured tiles stand in for your sources.</p>${pg([21,23,24])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
const cx=$('#c').getContext('2d'),px=$('#pv').getContext('2d');
function post(){S.ui=ui();S.menu=+!!m;const L=V4.lights(S),q=c=>Array.isArray(c)?c[S.bk]:c;document.querySelectorAll('[data-l]').forEach(b=>{(b.tagName=='I'?b:b.querySelector('i')).style.background=q(L[b.dataset.l])});
 document.querySelectorAll('[data-r]').forEach(r=>{const k=r.dataset.r,v=k=='bd'?(S.pm?S.tm/4:(S.bpm-20)/230):S[k];if(document.activeElement!=r||!/^f$/.test(k))r.value=v});$('#bpm').textContent=V4.disp(S);$('#bl').textContent=S.pm?'0 to 4 seconds':'slower, faster';
 document.querySelectorAll('[data-a^="mem:"]').forEach(b=>b.classList.toggle('sel',b.dataset.a=='mem:'+S.mem));V4.osd(cx,720,540,S);V4.pgm(px,0,0,720,540,S);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify(S)),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;S.bk=1-S.bk;if(m||Object.values(V4.lights(S)).some(Array.isArray))post()},400);
let ht,held=0,hv='';
document.addEventListener('click',e=>{const q=e.target.closest('[data-k]');if(q&&m){const t=top(),k=+q.dataset.k;note='';ask=0;if(t.it){if(set(t.id,t.it,t.it.o[k]))t.cur=k}else if(t.cur==k)enter();else{t.cur=k;enter()}return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}const a=b.dataset.a;if(/^tf/.test(a)&&e.detail)return;act(a)});
/* holding: TRANSFORMER works while held; the arrows run faster */
document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^tf[AB]$/.test(a)){hv=a;act(a+'down')}if(/^(up|dn)$/.test(a))ht=setTimeout(()=>{held=1;const r=()=>{act(a+(m&&top().it?'!':''));ht=setTimeout(r,180)};r()},500)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(ht);if(hv){hv='';tfUp()}});
document.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const k=r.dataset.r,v=+r.value;act(k=='fd'?'fd:'+(Math.abs(v)<.07?0:v):`${k}:${v}`)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('500 34px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,post,val,look,mems,get m(){return m},get note(){return note}};
}
