/* V-8 practice panel: a working copy of the switching, the preview output and the on-screen menu. */
{
const S=V8.start(),M=V8MENU,PG=M.pages,$=s=>document.querySelector(s),OM='https://static.roland.com/assets/media/pdf/v8_manual.pdf#page=';
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),seq=n=>Array.from({length:n},(_,i)=>i+1),N4=seq(4),N8=seq(8),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ch=n=>n==8?'PC/8':String(n);
const B=(a,t,l,x)=>`<button class="b" data-a="${a}"${l?` data-l="${l}"`:''}${x?` aria-label="${x}"`:''}>${l?'<i></i>':''}${t}</button>`,G=(h,b,c)=>`<div class="g"><h3>${h}</h3><div${c?` class="${c}"`:''}>${b}</div></div>`;
const PR=[['FEEDBACK','NEGATIVE','COLORIZE','MULTI'],['FLIP','CHROMA-KEY','LUMINANCE-KEY','P in P']];
const side=l=>{const b=l?'a':'b',U=l?'A':'B';return `<div class="bus">${G(U+', INPUT SELECT',N8.map(i=>B(b+i,ch(i),b+i,`Bus ${U}, input ${ch(i)}`)).join(''),'in8')}${G(U+', EFFECTS',N4.map(i=>B('e'+b+i,`${i} ${PR[l?0:1][i-1]}`,'e'+b+i)).join(''),'two2')}
${G('Bus fade',B('x'+b,'FADE','x'+b,'FADE of bus '+U))}<label><span class="ln"><span>CONTROL ${U}</span><span>down, up</span></span><input type="range" data-r="c${b}" min="0" max="1" step=".01" aria-label="CONTROL fader of bus ${U}"></label>${G('TRANSFORMER',B('tf'+U,U,0,'TRANSFORMER '+U))}</div>`};
$('#a').innerHTML=`<div class="mons"><div class="mon"><p>PREVIEW OUT: preview, settings and menu</p><canvas id="c" width="720" height="540" role="img" aria-label="Preview picture"></canvas></div>
<div class="mon"><p>OUTPUT: the final picture</p><canvas id="pv" width="720" height="540" role="img" aria-label="Final picture"></canvas></div></div>
${G('PREVIEW OUTPUT SELECT',seq(9).map(i=>B('p'+i,i<9?ch(i):'OUTPUT','p'+i,i<9?'Preview input '+ch(i):'Preview the output')).join(''),'pv9')}
${G('Menu buttons',B('menu','MENU','menu')+B('up','▲',0,'Up')+B('dn','▼',0,'Down')+B('ent','ENTER'))}
<div id="list" hidden></div><div id="why" aria-live="polite"></div>
<div class="g"><h3>TRANSITION and video fader</h3><div>${B('t1','1 MIX','t1')}${B('t2','2 WIPE','t2')}${B('t3','3 EFX','t3')}${B('sync','BPM SYNC','sync')}</div></div>
<label><span class="ln"><span>A</span><span>Video fader</span><span>B</span></span><input type="range" data-r="f" min="0" max="1" step=".01" aria-label="Video fader, from A to B"></label>
<div class="buses">${side(1)}${side(0)}</div>
<div class="two">${G('BPM display and TAP','<div class="bpm" id="bpm"></div>'+B('tap','TAP'))}<label><span class="ln"><span>BPM / CONTROL</span><span id="bl"></span></span><input type="range" data-r="bd" min="0" max="1" step=".005" aria-label="BPM CONTROL knob"></label>
${G('MEMORY',N8.map(i=>B('mem:'+i,i,0,'MEMORY '+i)).join(''),'row8')}<label><span class="ln"><span class="lp"><i data-l="fade"></i>OUTPUT FADE</span><span>down, up</span></span><input type="range" data-r="fd" min="0" max="1" step=".01" aria-label="OUTPUT FADE fader"></label>
${G('PC INPUT SELECT',B('pc:1','PC1')+B('pc:2','PC2'))}${G('Colour of OUTPUT FADE',B('wb:1','WHITE')+B('wb:0','BLACK'))}</div>`;

/* ---------- settings: val holds the general ones, mems the eight memories. Memory 1 cannot be changed ---------- */
const val={},fac=i=>({...M.MEMS[i],E:[[0,0,0,0],[0,0,0,0]]}),mems=[0,...N8.map(fac)];let m=null,note='',ask=0,saved='';
const NP=o=>o.n=='NTSC/PAL',it=(id,n)=>{const o=PG[id].items.find(x=>x.n==n);if(!o)throw Error(id+'/'+n);return o},zoom=()=>val[`pc${S.pc}|Zoom`]=='On';
const R=(id,o)=>id=='pc'?M.rng(o,S.pal,zoom()):o,key=(id,o)=>{const r=R(id,o);return (id=='pc'?'pc'+S.pc:id)+'|'+o.n+(r!=o?`|${r.min}-${r.max}`:'')};
const raw=(id,o)=>NP(o)?S.pal?'PAL':'NTSC':o.k?o.o[mems[S.mem][o.k]-1]:val[key(id,o)]??R(id,o).def??null,look=(id,n)=>raw(id,it(id,n)),put=(id,n,v)=>val[key(id,it(id,n))]=v;
const prot=()=>look('util','Memory Protect')=='On',locked=k=>prot()?'Memory Protect is on, so this cannot be changed.':k&&S.mem==1?'Memory 1 always holds the factory settings and cannot be changed. Turn MEMORY to 2 to 8 first.':'';
const single=id=>PG[id].items.length==1&&PG[id].items[0].k;
/* m = [{id, cur, off, it}]: a page, or with it the choices of one setting */
const top=()=>m.at(-1),cur=()=>{const t=top();return t.it||PG[t.id].items[t.cur]},LINES=id=>/^(ea|eb|bpm|u\d)$/.test(id);
function choice(id,o){const i=o.t=='opt'?Math.max(0,o.o.indexOf(raw(id,o))):0;return {id,it:o,cur:i,off:o.t=='opt'?cl(i,0,Math.max(0,o.o.length-9)):0}}
const open=id=>single(id)?choice(id,PG[id].items[0]):{id,cur:0,off:0};
const memL=()=>[...seq(7).map(n=>`Copy     Mem${S.mem}->Mem${n+1}`),`Copy     Mem${S.mem}->All`,...seq(7).map(n=>`Exchange Mem${S.mem}<->Mem${n+1}`)];
const len=t=>t.it?(t.it.t=='opt'?t.it.o.length:1):t.id=='mem'?15:PG[t.id].items.length;
const PIC=t=>t.it?/^T\d$/.test(t.id)||LINES(t.id):!!PG[t.id].pic;
function set(id,o,v){const l=o.n=='Memory Protect'?'':locked(o.k);if(l){note=l;return 0}if(NP(o))S.pal=+(v=='PAL');else if(o.k)mems[S.mem][o.k]=o.o.indexOf(v)+1;else val[key(id,o)]=v;
 if(o.n=='V-LINK Switch')note=v=='On'?'The preview now shows V-LINK. INPUT SELECT and the video fader can control the M-400.':'';if(/Assign$|MIDI|PR Control|Device/.test(o.n))note='This is stored. MIDI itself needs the real equipment.';sync();return 1}
function move(d,big){ask=0;if(!m)return target(d<0);const t=top(),o=t.it&&R(t.id,t.it);
 if(o){if(o.t=='opt'){const n=cl(t.cur+d*(big?5:1),0,o.o.length-1);if(n==t.cur||!set(t.id,t.it,o.o[n]))return;t.cur=n}else if(o.t=='num'){set(t.id,t.it,cl(raw(t.id,t.it)+d*(big?10:1),o.min,o.max));return}else return}
 else{let n=t.cur;do n+=d;while(t.id!='mem'&&PG[t.id].items[n]?.gap);if(n<0||n>=len(t))return;t.cur=n}
 t.off=cl(t.off,t.cur-8,t.cur)}
/* closing the menu saves; switching off with the menu open loses the changes (pages 20 and 25) */
const snap=()=>JSON.stringify([val,mems,S.pal]);
function menu(){ask=0;if(!m){saved=snap();m=[{id:'main',cur:0,off:0}];return}m.pop();if(!m.length)m=null}
function enter(){if(!m){note='First press MENU.';return}const t=top();if(t.it)return;if(t.id=='mem')return doMem(t);const o=PG[t.id].items[t.cur];
 if(o.t=='enter')return m.push(open(o.to));if(o.t=='opt'||o.t=='num')return m.push(choice(t.id,o));
 if(!ask&&!/^Yes/.test(o.n)){ask=1;note=/Calibrate/.test(o.n)?`The V-8 now shows “V Fader [${o.n.slice(-1)}] Set [ENTER] SW”. Press ENTER again.`:'The V-8 now asks for “Yes [ENTER] Sw” or “No”. Press ENTER again for Yes, or MENU to stop.';return}ask=0;
 if(/Calibrate/.test(o.n)){const e=o.n.endsWith('A')?0:1;note=S.f==e?`The ${e?'B':'A'} end of the fader is set.`:`On the V-8 the fader must stand all the way at ${e?'B':'A'} when you do this.`;return}
 if(/Bulk/.test(o.n)){note='The V-8 sends all its settings from MIDI OUT/THRU. That needs the real equipment.';return}const l=t.id!='fac'&&locked();if(l){note=l;return}
 if(t.id=='fac'){for(const k in val)delete val[k];for(const i of N8)mems[i]=fac(i);recall();m=null;note='Everything is back to the factory state.'}else{const p=t.id=='pc'?'pc'+S.pc:t.id;for(const k in val)if(k.startsWith(p+'|'))delete val[k];note='This page is back to the factory settings.'}sync()}
function doMem(t){if(!ask){ask=1;note='The display now says “Push [ENTER]”. Press ENTER again.';return}ask=0;const i=t.cur,n=i<7?i+2:i>7?i-6:0,l=locked();
 if(l){note=l;return}if(i>7&&S.mem==1){note='Memory 1 holds the factory settings and cannot be exchanged.';return}const cp=x=>JSON.parse(JSON.stringify(x));
 if(i<=7){for(const q of n?[n]:[2,3,4,5,6,7,8])mems[q]=cp(mems[S.mem]);note=n?`Memory ${S.mem} is copied to memory ${n}.`:`Memory ${S.mem} is copied to memories 2 to 8.`}else{[mems[n],mems[S.mem]]=[mems[S.mem],mems[n]];note=`Memories ${S.mem} and ${n} have changed places.`}recall();sync()}

/* ---------- what the settings do ---------- */
function sync(){const q=mems[S.mem],g=n=>look('util',n);S.T=[q.T1,q.T2,q.T3];S.fa=N4.map(i=>q['A'+i]);S.fb=N4.map(i=>q['B'+i]);S.TA=q.TA;S.TB=q.TB;S.of=q.OF;S.mode=q.MODE;S.spd=q.SPEED;S.local=+(q.PANEL!=3);
 S.wl=g('OutFade White Level');S.bl=g('OutFade Black Level');S.bar=+(g('Color Bar Out')=='On');S.dm=['No Display','Mode1','Mode2','Mode3'].indexOf(g('Preview Display Mode'));S.ox=g('OSD Horizontal Locate');S.oy=g('OSD Vertical Locate');S.vl=+(look('midi','V-LINK Switch')=='On');
 const p=g('Preview Switch Pattern');if(/^Always/.test(p))S.pv=/Out/.test(p)?9:+p.slice(-1);
 S.pip=N8.map(i=>{const v=n=>look('p'+i,'PinP-'+n);return {h:v('Hposi'),v:v('Vposi'),w:v('Hsize'),t:v('Vsize'),b:v('Border')}});
 S.us=N4.map(k=>N8.map(i=>parseInt(look('u'+k,'Position'+i),10)));S.uw=N4.map(k=>['Off','BPMx1','BPMx2','BPMx4'].indexOf(look('u'+k,'Switching')));aim('a');aim('b')}
/* the three curves of the video fader, read from the figure on page 78 */
const curve=f=>{const c=look('util','Video Fader Curve'),k={'Curve-A':1,'Curve-B':2.2,'Curve-C':7}[c];return f<.5?.5*(2*f)**k:1-.5*(2-2*f)**k};

/* ---------- switching ---------- */
let raf=0,anim=0,next=0,hold=null,loose=0;
function setO(v){const e=v<=0?'A':v>=1?'B':'';S.o=v;if(e&&e!=S.from){if(e=='A')S.sq=1-S.sq;S.from=e}}
function ease(fn,d,end){cancelAnimationFrame(raf);anim=1;const t0=performance.now();let lp=0;if(d<=0){fn(1);anim=0;end?.();return}const st=t=>{const q=Math.min(1,Math.max(0,(t-t0)/d/1000));fn(q);if(q>=1){anim=0;end?.()}if(t-lp>60||q>=1){lp=t;post()}if(q<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
const go_=(to,d)=>{const a=S.o;loose=1;ease(q=>setO(a+(to-a)*q),d)};
/* Normal: the fader takes over when it passes the present output. Quick: at once (page 78) */
function fader(v){const a=curve(S.f);S.f=v;const b=curve(v);if(anim||S.sync)return;if(loose){if(look('util','Video Fader Mode')=='Quick'||(a-S.o)*(b-S.o)<=0)loose=0;else{note='The fader does not match the output yet. Move it until it passes that point. With Video Fader Mode at Quick it takes over at once.';return}}setO(b);if(!V8.comp(S)&&S.A==S.B)note='Bus A and bus B have the same input, so nothing changes.'}
function tfDown(b){const n=S['T'+b],to=b=='A'?0:1;if(n==1){note='This TRANSFORMER button is set to None in this memory.';return}
 if(n==2){if(S.o==to){note=`Bus ${b} is already on the output. Hold the other button.`;return}hold={o:S.o,l:loose};go_(to,0);note='You see the other bus only while you hold the button.';return}
 if(n<33){const d=9-(n-3)%10,k=Math.floor((n-3)/10),t=k==0?(S.o<.5?1:0):k==1?to:1-to;if(S.o==t){note='That bus is already on the output.';return}go_(t,d*.25);note=`Duration ${d}. The manual only says that a higher number takes longer; here each step is a quarter of a second.`;return}
 if(n<35){S.tw=n==33?1:0;hold={tw:1};note=`The output is ${n==33?'white':'black'} while you hold the button.`;return}
 if(n<38){hold={tr:S.tr};S.tr=n-34;note=`${['1 MIX','2 WIPE','3 EFX'][n-35]} is chosen while you hold the button.`;return}
 const E=to?S.eb:S.ea,i=n-38;if(E[i]){note='That effect is already on.';return}const why=V8.blocked(S,!to,i);if(why){note=`This effect does not work together with ${why}.`;return}E[i]=1;aim(to?'b':'a',i);hold={e:E,i};note=`${M.FX[(to?S.fb:S.fa)[i]]} is on while you hold the button.`}
function tfUp(){if(!hold)return;const h=hold;hold=null;if(h.tw)S.tw=null;else if(h.tr)S.tr=h.tr;else if(h.e){h.e[h.i]=0;aim('a');aim('b')}else{go_(h.o,0);loose=h.l}post()}
/* what CONTROL works on: an effect with a star that is on, or FADE (4) */
const cand=k=>{const E=S['e'+k],f=S['f'+k];return [...[0,1,2,3].filter(i=>E[i]&&/\*/.test(M.FX[f[i]])),...(S['x'+k]?[4]:[])]};
function aim(k,want){const c=cand(k);S['l'+k]=c.includes(want)?want:c.includes(S['l'+k])?S['l'+k]:c.at(-1)??-1}
function target(a){const k=a?'a':'b',c=cand(k),U=a?'A':'B';if(!c.length){note=`Without the menu, ${a?'▲':'▼'} chooses what CONTROL ${U} works on. Switch on FADE or an effect with a star first.`;return}S['l'+k]=c[(c.indexOf(S['l'+k])+1)%c.length];const i=S['l'+k];note=`CONTROL ${U} now works on ${i==4?'FADE':M.FX[S['f'+k][i]].replace('*','')}.`}
function keep(){if(S.mem>1&&!prot())mems[S.mem].E=[[...S.ea],[...S.eb]]}
function effect(a,i){const k=a?'a':'b',E=S['e'+k],n=S['f'+k][i],nm=M.FX[n];if(E[i]){E[i]=0;aim(k);keep();return}const why=V8.blocked(S,a,i);if(why){note=`${nm} does not work together with ${why}. The preview shows ------ in its place.`;return}
 E[i]=1;aim(k,i);keep();const b=V8.base(n),U=a?'A':'B',V=a?'B':'A';if(b=='PinP')note=`Bus ${U} becomes the small picture over bus ${V}. Move the fader to ${U} to see it. All TRANSITION buttons work as a mix for now.`;else if(V8.comp(S)?.key?.n==n)note=`Bus ${U} is laid over bus ${V} with this key. Move the fader to ${U} to see it. Here you see its name only.`;
 else{if(!/^(FLIP|NEGATIVE)/.test(b))note='Here you see the name of this effect on the picture, not the effect itself.';if(a?S.o>=1:S.o<=0)note+=` You see it when the fader moves to ${U}.`}}
function busFade(a){const k=a?'a':'b';S['x'+k]=1-S['x'+k];aim(k,4);if(S['x'+k]){S['b'+k]=S['c'+k];const C=V8.comp(S);note=C&&C.bus!=(a?'A':'B')?'While the two pictures are combined, CONTROL cannot fade the background picture.':`Now CONTROL ${a?'A':'B'} fades this bus to black.`}}
function ctl(k,v){S['c'+k]=v;const i=S['l'+k];if(i<0){note='No button is blinking on this side, so the fader does nothing.';return}if(i==4){S['b'+k]=v;return}const n=S['f'+k][i],b=V8.base(n);S['v'+k][i]=v;
 if(/^(FLIP|MULTI|MIRROR|PinP)$/.test(b))S['f'+k].forEach((q,j)=>{if(S['e'+k][j]&&/^(STILL|STROBE)$/.test(V8.base(q))){S['e'+k][j]=0;note='STILL and STROBE switch off when you use CONTROL with this effect. '}});
 note+=b=='PinP'?`Place ${V8.step(v,8)+1} of 8: the settings of PinP${V8.step(v,8)+1}.`:`CONTROL now changes ${M.FX[n].replace('*','')}.${/^(FLIP|NEGATIVE)$/.test(b)?'':' Here you only see the name.'}`}
function recall(){const E=mems[S.mem].E;S.ea=[...E[0]];S.eb=[...E[1]]}
function memory(n){S.mem=n;recall();sync();if(m)m=m.map(t=>t.it&&t.it.k?choice(t.id,t.it):t);note=n==1?'Memory 1: the factory settings. Now the names on the panel are right.':`Memory ${n}. Its buttons do other things than the names on the panel. Its factory settings are on page 88.`}
let taps=[];function tap(){const t=performance.now();if(taps.length&&t-taps.at(-1)>3200)taps=[];taps=[...taps,t].slice(-5);if(taps.length>1){S.bpm=cl(Math.round(60000*(taps.length-1)/(t-taps[0])),20,240);note=`${S.bpm} beats per minute from your taps.${S.sync?'':' Press BPM SYNC to switch in this rhythm.'}`}else note='Keep tapping in time with the music.'}
const gap=()=>60/S.bpm/[0,.25,.5,1,2][S.spd];let un=0,an=0,pvt=0;
setInterval(()=>{if(document.hidden||!V8.ready(S))return;const t=performance.now();let ch=0;
 if(S.sync&&!anim&&!hold&&t>=next){next=Math.max(t-50,next)+gap()*1000;go_(S.o<.5?1:0,S.mode==1?0:gap()/2);ch=1}
 const u=S.T[S.tr-1]-260,w=u>=0?S.uw[u]:0;if(w&&t>=un){un=Math.max(t-50,un)+60000/S.bpm/[1,1,2,4][w];S.ut=(S.ut+1)%8;ch=S.o>0&&S.o<1||ch}
 const p=look('util','Preview Switch Pattern');if(p=='Prev Auto'){const v=S.o<.5?S.B:S.A;if(v!=S.pv){S.pv=v;ch=1}}else if(/^Auto1/.test(p)&&t>=an){an=t+look('util','Preview Auto Speed')*600;const e=p=='Auto1-Out'?9:+p.slice(-1);S.pv=S.pv>=e?1:S.pv+1;ch=1}
 if(S.of==3&&S.fd<1){S.fa_=.5-.5*Math.cos(2*Math.PI*t/(1500+6500*(1-S.fd)));ch=1}else if(S.fa_!=null){S.fa_=null;ch=1}if(ch)post()},40);

/* ---------- power ---------- */
let bt=0;function power(k){clearTimeout(bt);let lost=0;if(m&&S.pw&&snap()!=saved){const [v,q,p]=JSON.parse(saved);for(const x in val)delete val[x];Object.assign(val,v);q.forEach((x,i)=>mems[i]=x);S.pal=p;lost=1}m=null;ask=0;S.sync=0;S.tw=null;hold=null;cancelAnimationFrame(raf);anim=0;if(!k){S.pw=1-S.pw;if(!S.pw){S.boot=0;sync();note='The power is off.'+(lost?' You did not close the menu first, so the changes are lost.':'');return}}else S.pw=1;
 if(k=='pal')S.pal=1-S.pal;recall();sync();S.boot=1;loose=0;setO(curve(S.f));
 note=k=='pal'?`The V-8 starts in ${S.pal?'PAL':'NTSC'} and stays that way.`:'The V-8 starts. The preview and the BPM display show NTSC or PAL for a few seconds.';bt=setTimeout(()=>{S.boot=0;post()},4000)}
/* with Panel Mode at Midi Out Only just these still work (page 67) */
const FREE=/^(power|on:|menu|up|dn|ent|tap|bd:|mem:|p\d|pc:|wb:)/;
function act(a){note='';let q;if(a=='power')power();else if(a=='on:pal')power('pal');else if(!V8.ready(S))note=S.pw?'The V-8 is still starting.':'The power is off. The POWER switch is on the back of the model.';
 else if(!S.local&&!FREE.test(a))note='Panel Mode is Midi Out Only, so this control sends MIDI but does not work the picture.';
 else if(q=/^([ab])([1-8])$/.exec(a)){S[q[1].toUpperCase()]=+q[2];if(S.o>0&&S.o<1)note='On the V-8 the picture is disturbed when you choose an input while the fader is not at A or B.'}
 else if(q=/^e([ab])([1-4])$/.exec(a))effect(q[1]=='a',+q[2]-1);else if(q=/^x([ab])$/.exec(a))busFade(q[1]=='a');else if(q=/^t([123])$/.exec(a)){S.tr=+q[1];if(V8.comp(S)?.pip)note='While picture in picture is on, all three buttons work as a mix.'}
 else if(q=/^p([1-9])$/.exec(a)){const p=look('util','Preview Switch Pattern'),n=+q[1];if(p=='Manual')S.pv=n;else if(/^Always/.test(p)){S.pv=n;note=`Preview Switch Pattern is ${p}: you see this one only while you hold the button.`;clearTimeout(pvt);pvt=setTimeout(()=>{sync();post()},1500)}else note=`Preview Switch Pattern is ${p}, so the preview changes by itself.`}
 else if(a=='sync'){S.sync=1-S.sync;next=0;if(S.sync&&S.A==S.B)note='Bus A and bus B have the same input. Put an effect on one of them to see it go on and off.'}
 else if(q=/^tf([AB])(down|up)?$/.exec(a)){if(q[2]=='up')tfUp();else{tfDown(q[1]);if(!q[2]&&hold)setTimeout(tfUp,1200)}}
 else if(a=='menu')menu();else if(a=='ent')enter();else if(q=/^(up|dn)(!?)$/.exec(a))move(q[1]=='up'?-1:1,q[2]);else if(a=='tap')tap();
 else if(q=/^pc:([12]?)$/.exec(a)){S.pc=q[1]?+q[1]:3-S.pc;if(S.A==8||S.B==8)note='On the V-8 the new computer picture needs some time to become stable.';if(m)m=m.map(t=>t.id=='pc'&&t.it?choice('pc',t.it):t)}else if(q=/^wb:([01]?)$/.exec(a))S.wb=q[1]?+q[1]:1-S.wb;
 else if(q=/^mem:([+-]?)(\d)$/.exec(a))memory(q[1]?cl(S.mem+(q[1]=='-'?-1:1),1,8):+q[2]);else if(q=/^f:(.*)$/.exec(a))fader(+q[1]);
 else if(q=/^fd:(.*)$/.exec(a)){S.fd=+q[1];if(S.of==1)note='Output Fade is set to No Control, so the fader does nothing.';if(S.of==3&&S.fd<1)note='Auto: the output fades out and in again and again. The lower the fader, the longer the time between. The exact times are not in the manual.'}
 else if(q=/^bd:(.*)$/.exec(a)){if(V8.star(S)){S.xp=Math.round(q[1]*100);note='Fam* or Nam* is chosen, so the knob sets the cross point, 0 to 100. The display blinks. Use TAP for the BPM.'}else S.bpm=Math.round(20+q[1]*220)}
 else if(q=/^c([ab]):([+-])$/.exec(a))ctl(q[1],cl(S['c'+q[1]]+(q[2]=='+'?.15:-.15),0,1));else if(q=/^c([ab]):(.*)$/.exec(a))ctl(q[1],+q[2]);else throw Error('act '+a);post()}
/* open a line from the list beside the panel: "page/line" */
function go(s){const i=s.indexOf('/'),id=s.slice(0,i),n=s.slice(i+1);note='';ask=0;if(!S.pw||S.boot){S.pw=1;S.boot=0;clearTimeout(bt)}if(!m)saved=snap();const ln=(q,c)=>({id:q,cur:c,off:cl(c-4,0,Math.max(0,len({id:q})-9))});if(id=='main'){m=[ln('main',PG.main.items.indexOf(it('main',n)))];return}
 m=[ln('main',PG.main.items.findIndex(o=>o.to==id))];if(single(id))return m.push(open(id));m.push(ln(id,id=='mem'?0:PG[id].items.indexOf(it(id,n))))}

/* ---------- drawing and messages ---------- */
const BAR={main:20,mem:20,util:23,midi:22};
function ui(){if(!m)return null;const t=top(),q=PG[t.id],n=len(t);if(!PIC(t))return {title:'',rows:[],np:1};
 const mt=t.id!='main'&&q.items[0]?.k,pr=prot(),u={title:mt?q.n.padEnd(16)+`[Mem${S.mem}]`:q.n,up:t.off>0,dn:t.off+9<n,ac:1,note:mt&&S.mem==1?'** Preset **':pr?' *Protect On*':''};
 if(t.it&&!LINES(t.id)){const o=t.it,c=o.n.length+2;u.ac=c;u.lab=o.n;u.rows=o.o.slice(t.off,t.off+9).map((x,i)=>({t:x,c,i:0,w:13,b:t.off+i==t.cur}));return u}
 const row=o=>o.gap?'':t.id=='main'?/^(T\d|T[AB]|e[ab]|OF|bpm)$/.test(o.to)?o.n.padEnd(14)+`[Mem${S.mem}]`:o.to=='pc'?`${o.n} [PC${S.pc}]`:o.n:o.k=='PANEL'?o.n.padEnd(15)+`[Mem${S.mem}]`:t.id=='bpm'?o.n.padEnd(6)+raw(t.id,o):/^u\d/.test(t.id)?o.n.padEnd(o.n=='Switching'?12:10)+raw(t.id,o):LINES(t.id)?o.n+' '+raw(t.id,o):o.n;
 const L=t.id=='mem'?memL():q.items.map(row),C=t.it?q.items.indexOf(t.it):t.cur,off=t.it?0:t.off;u.up=off>0;u.dn=off+9<L.length;
 u.rows=L.slice(off,off+9).map((x,i)=>{if(!x)return null;const o=q.items[off+i],r={t:x,c:1,b:off+i==C,i:0,w:BAR[t.id]};if(LINES(t.id)){const v=x.length-String(raw(t.id,o)).length;if(t.it)r.i=v;else r.j=o.n.length;r.w=0}return r});return u}
const NM=o=>o.k=='PANEL'?`${o.n}, memory ${S.mem}`:o.n;
function list(){const el=$('#list');if(!m||PIC(top())){el.hidden=true;return}el.hidden=false;const t=top(),q=PG[t.id],o=t.it&&R(t.id,t.it);let h=`<b>${esc(q.n.replace('Menu-',''))}${t.id=='pc'?` [PC${S.pc}]`:''}${o&&!single(t.id)?', '+esc(NM(o)):''}${single(t.id)?`, memory ${S.mem}`:''}</b><p>The manual shows no picture of this page. This is a plain list, not the real layout.</p>`;
 h+=o?o.t=='opt'?o.o.map((x,k)=>[x,k]).filter(([,k])=>Math.abs(k-t.cur)<9).map(([x,k])=>`<button data-k="${k}" class="${k==t.cur?'on':''}"><span>${esc(x)}</span></button>`).join(''):`<button class="on"><span>${esc(o.n)}</span><span class="ed">${esc(M.fmt(o,raw(t.id,t.it)))}</span></button><p>${esc(`${M.fmt(o,o.min)} to ${M.fmt(o,o.max)}`)}</p>`
 :q.items.map((o,k)=>`<button data-k="${k}" class="${k==t.cur?'on':''}"><span>${esc(o.n)}</span><span>${esc(o.t=='exec'?'':M.fmt(o,raw(t.id,o)))}</span></button>`).join('');
 if(el.innerHTML!=h){el.innerHTML=h;const on=el.querySelector('.on');if(on)el.scrollTop=Math.max(0,on.offsetTop-el.offsetTop-160)}}
const pg=p=>[].concat(p).map(p=>`<a href="${OM+p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(' ');
function why(){let h=note?`<p>${esc(note)}</p>`:'';if(m){const t=top(),o=t.id=='mem'?PG.mem.items[0]:R(t.id,cur()),x=M.opts(o);h+=`<b>${esc(t.id=='mem'?memL()[t.cur].replace(/ +/,' '):o.n)}</b><p>${esc(o.what)}</p>${x?`<p class="o">${t.it?'▲ and ▼ change it at once, MENU goes back. ':''}${t.id!='mem'&&o.t!='exec'&&o.t!='enter'&&!PIC({id:t.id,it:o})?`Now: ${esc(M.fmt(o,raw(t.id,cur())))}. `:''}${esc(x)}</p>`:''}${pg(o.p)}`}
 else if(!note)h=`<b>Practice panel</b><p>Choose an input on A and on B and move the fader. MENU opens the menu on the preview. The coloured tiles stand in for your sources.</p>${pg([21,24,35])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
const cx=$('#c').getContext('2d'),px=$('#pv').getContext('2d');
function post(){S.ui=ui();S.menu=+!!m;const L=V8.lights(S),q=c=>Array.isArray(c)?c[S.bk]:c;document.querySelectorAll('[data-l]').forEach(b=>{(b.tagName=='I'?b:b.querySelector('i')).style.background=q(L[b.dataset.l])});
 document.querySelectorAll('[data-r]').forEach(r=>{const k=r.dataset.r,v=k=='bd'?(V8.star(S)?S.xp/100:(S.bpm-20)/220):S[k];if(document.activeElement!=r||k!='f')r.value=v});$('#bpm').textContent=V8.disp(S);$('#bl').textContent=V8.star(S)?'cross point 0 to 100':'20 to 240';
 for(const [p,v] of [['mem:',S.mem],['pc:',S.pc],['wb:',S.wb]])document.querySelectorAll(`[data-a^="${p}"]`).forEach(b=>b.classList.toggle('sel',b.dataset.a==p+v));V8.osd(cx,720,540,S);V8.pgm(px,0,0,720,540,S);list();why();parent.postMessage({sim:{state:JSON.parse(JSON.stringify(S)),h:document.documentElement.offsetHeight}},'*')}
setInterval(()=>{if(document.hidden)return;S.bk=1-S.bk;if(m||V8.star(S)||Object.values(V8.lights(S)).some(Array.isArray))post()},400);
let ht,held=0,hv='';
document.addEventListener('click',e=>{const q=e.target.closest('[data-k]');if(q&&m){const t=top(),k=+q.dataset.k;note='';ask=0;if(t.it){if(set(t.id,t.it,t.it.o[k]))t.cur=k}else{t.cur=k;enter()}return post()}const b=e.target.closest('[data-a]');if(!b)return;if(held){held=0;return}const a=b.dataset.a;if(/^tf/.test(a)&&e.detail)return;act(a)});
/* holding: TRANSFORMER works while held; the arrows run faster; the lit preview button hides the text (pages 24 and 26) */
document.addEventListener('pointerdown',e=>{held=0;const a=e.target.closest('[data-a]')?.dataset.a||'';if(/^tf[AB]$/.test(a)){hv=a;act(a+'down')}if(a=='p'+S.pv)ht=setTimeout(()=>{held=1;S.hide=1;post()},350);if(/^(up|dn)$/.test(a)&&m)ht=setTimeout(()=>{held=1;const r=()=>{act(a+(m&&top().it?'!':''));ht=setTimeout(r,180)};r()},500)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(ht);if(S.hide){S.hide=0;post()}if(hv){hv='';tfUp()}});
document.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>act(`${r.dataset.r}:${+r.value}`));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
document.fonts?.ready.then(post);document.fonts?.load?.('500 34px "M PLUS 1 Code"').then(post);sync();post();window.__sim={S,act,go,post,val,look,mems,curve,get m(){return m},get note(){return note}};
}
