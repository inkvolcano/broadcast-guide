// Practice copy of the URC-4000 Windows program: state, parts of the windows, behaviour. Windows: win-*.js. A changed copy of the FA-505 one.
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MAN='https://www.for-a.com/download_file.php?id=26614&product_id=28095';
let S={},EV={},TAB='video',WIN='',MSG='';                               // S: changed settings only
const U={grp:'Embedded'},DF={};                                        // what the windows show; defaults, filled by the parts below
const X={sig:1,ref:1,ltc:0,aud:8,fan:0,dc2:'Normal'};                  // what is connected to the unit
const v=(k,d)=>k in S?S[k]:d!==undefined?d:DF[k];
const W={},T={};                                                       // windows and main tabs
const FN=['Loss','1080/59i','1080/59p(Level-A)','1080/59p(Level-B)'],FP=['Loss','1080/50i','1080/50p(Level-A)','1080/50p(Level-B)'],RF=[['Loss','1080/59i','525/60'],['Loss','1080/50i','625/50']];
const pal=()=>v('fi.rate','29.97 fps')=='25 fps',FM=()=>pal()?FP:FN,byp=()=>v('byp','Operate')=='By-pass';
const chan=c=>!X.sig?0:c<=X.aud;                                       // example signal: manual, page 33
const lim=(x,r)=>{const n=Math.min(r[1],Math.max(r[0],x));return +(Math.round((n-r[0])/r[2])*r[2]+r[0]).toFixed(1)};
const slide=(k,x,r)=>{const o=v(k,r[3]);x=lim(x,r);const g=/^(cc\.[wbg])\.([RGB])$/.exec(k);S[k]=x;
 if(g&&v(g[1]+'.ga','OFF')=='ON')for(const c of 'RGB')if(c!=g[2]){const q=g[1]+'.'+c,y=v(q,r[3]);S[q]=lim(o?y*x/o:y+x,r)}};
// ---- parts of the windows
const G=(t,h,c='')=>`<fieldset class="${c}"><legend>${t}</legend>${h}</fieldset>`,row=(...h)=>`<div class="r">${h.join('')}</div>`,lab=(t,w)=>`<span class="l"${w?` style="width:${w}px"`:''}>${t}</span>`;
const btn=(t,a,on,off,c='')=>`<button data-a="${esc(a)}" class="${on?'on ':''}${c}"${off?' disabled':''}${on===undefined?'':` aria-pressed="${!!on}"`}>${t}</button>`;
const B=(k,o,d,off,w)=>{DF[k]=d;const x=v(k);return `<span class="g"${w?` style="--w:${w}px"`:''}>${o.map(i=>btn(i.replace(/\n/g,'<br>'),'set|'+k+'|'+i,x==i,off)).join('')}</span>`};
const TG=(k,a,b,off,c='')=>{DF[k]=a;const x=v(k);return btn(off==2?'---':x,'set|'+k+'|'+(x==a?b:a),x==b,off,c)};
const D=(k,o,d,off,w)=>{DF[k]=d;const x=v(k);return `<select data-k="${k}" aria-label="${k}"${off?' disabled':''}${w?` style="width:${w}px"`:''}>${o.map(i=>`<option${String(i)==String(x)?' selected':''}>${esc(i)}</option>`).join('')}</select>`};
const ON=(k,d)=>{DF[k]=d;const x=v(k);return btn(x,`set|${k}|${x=='On'?'Off':'On'}`,x=='On',0,'w62')};
const RG={};
const R=(k,r,u,o={})=>{RG[k]=r;DF[k]=r[3];const x=v(k),dec=r[2]<1?1:0,off=o.off?' disabled':'';return `<span class="s ${o.v?'v':''} ${o.c||''}"><input type="range" data-s="${k}" aria-label="${o.n||k}" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${x}"${off}><input type="number" data-s="${k}" aria-label="${o.n||k} value" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${(+x).toFixed(dec)}"${off}><i>${u}</i>${btn('Unity','unity|'+k,undefined,o.off)}</span>`};
const hd=(...h)=>`<div class="hd">${h.join('')}</div>`,tb=(rows,c='')=>`<table class="${c}">${rows.map(r=>'<tr>'+r.map(x=>x==null?'':/^<t[dh]/.test(x)?x:`<td>${x}</td>`).join('')+'</tr>').join('')}</table>`,th=(x,a='')=>`<th ${a}>${x}</th>`;
const say=t=>{MSG=t};
// ---- timecode generator
const TC={run:0,n:0,pre:'00:00:00:00'};
const fps=()=>pal()?25:30;
const tcS=n=>{const F=fps();if(F==30&&v('tc.df','OFF')=='ON'){const d=Math.floor(n/17982),m=n%17982;n+=18*d+(m>1?2*Math.floor((m-2)/1798):0)}const p=x=>String(x).padStart(2,'0');return [Math.floor(n/F/3600)%24,Math.floor(n/F/60)%60,Math.floor(n/F)%60,n%F].map(p).join(':')};
const tcN=s=>{const F=fps(),[h,m,q,f]=s.split(':').map(Number);let n=((h*60+m)*60+q)*F+f;if(F==30&&v('tc.df','OFF')=='ON'){const t=h*60+m;n-=2*(t-Math.floor(t/10))}return n};
// ---- events. By-pass, mute and the network are not stored: manual, pages 19, 32 and 47
const NOEV=/^(byp$|mute|net|snmp|ev\.|fsn|unit)/;
const evName=n=>v('ev.n'+n,'EVENT '+String(n).padStart(3).replace(/ /g,'\u00a0')),evL=()=>Array.from({length:100},(_,i)=>`No.${String(i+1).padStart(3,'0')}  ${evName(i+1)}`);
const load=e=>{const x=e=='Default Settings'?{}:EV[+e.slice(3,6)];if(!x)return say('This event is empty in the copy. Save something in it first.');for(const k in S)if(!NOEV.test(k))delete S[k];Object.assign(S,x);say('Loaded: '+e+'.')};
// ---- actions
const A={
 set:(k,x)=>{S[k]=x;if(k=='fi.rate'){TC.n=0;delete S['fi.fmt']}if(k=='sys.mode'&&x!='Frame')for(const q of ['px','py'])delete S['sys.'+q]},
 unity:k=>slide(k,RG[k][3],RG[k]),ui:(k,x)=>{U[k]=x},tab:t=>{TAB=t;WIN=''},win:w=>{WIN=w},close:()=>{WIN=W[WIN]?.back||''},
 tc:x=>{if(x=='START')TC.run=1;if(x=='STOP')TC.run=0;if(x=='Reset')TC.n=0;if(x=='Preset')TC.n=tcN(TC.pre)}};
const act=s=>{const [a,...r]=s.split('|');say('');A[a]?.(...r);draw()};
const go=s=>{say('');if(SC[s])SC[s]();else if(T[s])A.tab(s);else if(W[s]){WIN=s;TAB=W[s].tab}draw()};
const SC={freeze:()=>{S['sys.frz']='On';go('system');say('The picture is frozen. Press On to let it run again.')},
 silent:()=>{S.mute='ON';go('mute');say('All audio is muted. Press ON to hear it again.')},
 wide:()=>{S['cc.out']='BT.2020';go('color');say('The output now has the wide colors of BT.2020.')},
 fault:()=>{X.fan=1;go('status');say('Example: fan 4 has stopped. You can change that below, at Signals.')}};
// ---- draw
const chrome=(t,body,x,w)=>`<div class="wn" style="${w?`width:${w}px`:''}"><div class="tt"><b></b>${esc(t)}${x?`<button data-a="close" aria-label="Close window">✕</button>`:''}</div><div class="bd">${body}${x?`<div class="cl">${btn('Close','close')}</div>`:''}</div></div>`;
const TABS=[['main','Main Unit'],['video','Video Block'],['audio','Audio Block'],['status','Status'],['util','Utility'],['net','Network']];
const main=()=>{const con=v('unit.con','1')=='1',t=con?TAB:'main',al=X.fan||X.dc2=='Abnormal';return `<div class="wn mw"><div class="tt"><b></b>URC-4000GUI Remote Control Software</div><div class="mn"><span>Settings</span><span>Help</span><em>FOR.A</em></div><div class="tb">${(con?TABS:[TABS[0]]).map(([i,n])=>btn((i=='status'&&al?'<b class="ex">!</b> ':'')+n,'tab|'+i,t==i)).join('')}</div><div class="bd">${T[t].h()}</div><div class="st"><u class="${con?'k':''}"></u>${con?'Connected.':'Disconnected.'}<span>${con?esc(v('fsn.u','URC-4000')):''}</span><span>${con?v('net.ip','192.168.0.10')+' : '+v('net.port','50012'):''}</span></div></div>`};
const notes=w=>`<h2>${w.t}</h2>${w.x?`<p>${w.x}</p>`:''}${w.n?`<dl>${w.n.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`:''}<p><a href="${MAN}#page=${w.p}" target="_blank" rel="noopener">Manual, page ${w.p}</a></p>`;
const lights=()=>({byp:byp(),vid:!!X.sig,aud:!!(X.sig&&X.aud),gen:!!X.ref,ltc:!!X.ltc,fan:X.fan?'red':0,dc2:{Normal:1,Abnormal:'red'}[X.dc2]||0});
const draw=()=>{const q=document.activeElement,fk=q&&(q.dataset.a?['a',q.dataset.a]:q.dataset.s?['s',q.dataset.s,q.type]:q.dataset.k?['k',q.dataset.k]:q.dataset.x?['x',q.dataset.x]:null);const sc=$('#sc').scrollLeft,t=v('unit.con','1')=='1'?TAB:'main';if(t!=TAB)WIN='';
 $('#v').innerHTML=WIN?chrome(W[WIN].tt||W[WIN].t,W[WIN].h(),1,W[WIN].w):main();
 $('#msg').textContent=MSG;$('#nt').innerHTML=notes(WIN?W[WIN]:T[t]);$('#sc').scrollLeft=sc;
 const J=$('#jump'),L=k=>Object.entries(W).filter(([,w])=>w.tab==k);J.innerHTML=[['Main tabs',Object.entries(T)],['Video windows',L('video')],['Audio windows',L('audio')],['Other windows',[...L('util'),...L('net')]]].map(([n,L])=>`<optgroup label="${n}">${L.map(([i,w])=>`<option value="${i}">${w.t}</option>`).join('')}</optgroup>`).join('');J.value=WIN||t;
 sigDraw();if(fk){const e=[...document.querySelectorAll(`[data-${fk[0]}]`)].find(e=>e.dataset[fk[0]]==fk[1]&&(!fk[2]||e.type==fk[2]))||(fk[0]=='a'&&/^set/.test(fk[1])&&[...document.querySelectorAll('[data-a]')].find(e=>e.dataset.a.split('|')[1]==fk[1].split('|')[1]));e&&e.focus({preventScroll:true})}
 parent!==window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{ur:lights()}}},'*')};
const sigDraw=()=>{const s=(n,k,L)=>`<label>${n} <select data-x="${k}">${L.map(([a,b])=>`<option value="${a}"${String(X[k])==String(a)?' selected':''}>${b}</option>`).join('')}</select></label>`,I=L=>L.map((x,i)=>[i,x=='Loss'?'No signal':x]);
 $('#op').innerHTML=s('INPUT','sig',I(FM()))+s('Audio in INPUT','aud',[[0,'None'],[8,'Ch 1 to 8'],[16,'Ch 1 to 16']])+s('GENLOCK IN','ref',I(RF[+pal()]))+s('LTC IN','ltc',[[0,'No timecode'],[1,'Timecode']])+s('Fan 4','fan',[[0,'Normal'],[1,'Stopped']])+s('Power supply 2','dc2',['Normal','Abnormal','Not Installed'].map(x=>[x,x]))};
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-a]');if(!b||b.disabled)return;if(b.dataset.a)act(b.dataset.a)});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches?.('g[data-a]')){e.preventDefault();act(e.target.dataset.a)}});
document.addEventListener('input',e=>{const t=e.target,k=t.dataset.s;if(k&&t.type=='range'){slide(k,+t.value,RG[k]);const n=t.parentNode.querySelector('[type=number]');if(n)n.value=(+v(k)).toFixed(RG[k][2]<1?1:0)}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(d.s){if(t.type=='number'&&t.value!=='')slide(d.s,+t.value,RG[d.s]);draw()}else if(d.k){say('');S[d.k]=t.value;draw()}else if(d.x){X[d.x]=d.x=='dc2'?t.value:+t.value;draw()}else if(d.t){S[d.t]=t.value;draw()}else if(t.id=='jump')go(t.value)});
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)go(m.go);else if(m.act)act(m.act)});
const led=()=>v('tc.bnc','Input')=='Output'?tcS(TC.n):X.ltc?tcS(Math.floor(((Date.now()/1000)%86400)*fps())):'Loss';
let last=0;setInterval(()=>{const n=performance.now();if(TC.run){const F=pal()?25:30/1.001;TC.n+=Math.max(0,Math.floor(n*F/1000)-Math.floor(last*F/1000));for(const e of document.querySelectorAll('[data-tc]'))e.textContent=tcS(TC.n)}for(const e of document.querySelectorAll('[data-ltc]'))e.textContent=led();last=n},100);
addEventListener('resize',()=>draw());
