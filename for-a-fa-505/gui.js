// Practice copy of the FA-505 Windows program and web pages: state, parts of the windows, behaviour. Windows: win-*.js, web pages: web.js.
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MAN='https://archive.org/download/manualzilla-id-6549354/6549354.pdf';
const N5=[1,2,3,4,5],SL=['A','B','C','D'];
let S={},EV={},TAB='video',WIN='',WEB='',MSG='';                        // S: changed settings only
const U={fs:1,anc:'Caption',mux:'Caption',grp:'FS 1',tgt:'1',dm:1,det:'1',gslot:'A',agrp:'FS 1',salvo:1,mode:'pc'}; // what the windows show
const OPT={A:'FA-10AES-BL',B:'FA-10AES-UBL/UBLC',C:'',D:'FA-10ANA-AUD',UD:1},SIG=[3,3,3,3,3];
const DF={};                                                              // defaults, filled by the parts below
const v=(k,d)=>k in S?S[k]:d!==undefined?d:DF[k];
const W={},T={};                                                          // windows and main tabs
// ---- signals
const FN=['525/60','1080/59i','1080/23PsF','1080/59p Level-A','1080/59p Level-B','2x1080/59i Level-B','720/59p'],FP=['625/50','1080/50i','1080/24PsF','1080/50p Level-A','1080/50p Level-B','2x1080/50i Level-B','720/50p'];
const pal=()=>v('fi.rate','23.98/29.97/59.94 fps')!='23.98/29.97/59.94 fps',FM=()=>pal()?FP:FN;
const inp=f=>+v('fi.in.'+f,'SDI '+f).slice(4),src=f=>SIG[inp(f)-1];
const byp=s=>v('by.all','Operate')=='By-pass'||v('by.'+s,'Operate')=='By-pass';
const cvMode=f=>OPT.UD?v('cv.mode.'+f,'By-pass'):'By-pass';
const cvOff=f=>{const m=cvMode(f),i=src(f);return m=='By-pass'||i==5||(m=='1080PsF'&&[1,3,4,6].includes(i))||(i==2&&['1080i','720p','1080p(3G)'].includes(m))||(i==1&&m=='1080i')||(i==6&&m=='720p')||([3,4].includes(i)&&m=='1080p(3G)')};
const outI=f=>{let i=src(f);if(!cvOff(f))i={SD:0,'1080i':1,'720p':6,'1080PsF':2,'1080p(3G)':i==4?4:3}[cvMode(f)];const l=v('sys.3g.'+f,'Follow Input');if(i==3||i==4){if(l=='Level-A')i=3;if(l=='Level-B')i=4}return i};
const dest=o=>+v('fo.'+o,FO[o]||1),cross=d=>+v('cs.'+d,d);                 // output -> destination -> source (FS)
const FO={'SDI 1a/1b':1,'SDI 2a/2b':2,'SDI 3a/3b':3,'SDI 4a/4b':4,'SDI 5a/5b':5,'A 1c/1d':1,'A 2c/2d':2,'B 1c/1d':3,'B 2c/2d':4,'C 1c/1d':1,'C 2c/2d':2,'D 1c/1d':3,'D 2c/2d':4};
const outs=()=>Object.keys(FO).filter(o=>o[0]=='S'||OPT[o[0]]=='FA-10DO');
const aes=s=>/AES/.test(OPT[s]),ana=()=>OPT.D=='FA-10ANA-AUD',isUblc=s=>s!='A'&&/UBLC$/.test(OPT[SL[SL.indexOf(s)-1]]);
const optN=s=>aes(s)?'AES Op. '+s:s=='D'&&ana()?'Analog':'Option '+s;
// embedded audio of the example signals: manual, page 64
const pcm=(s,c)=>s==5?0:s==1?c<=8:1;
// ---- set a value, with FS Link, Group Adjust and 4KFS
const K4=/^(fi\.fmt|loss|sys\.(mode|h|v|frz|fm|strobe|3g)|dly|pa|cc|clip|vp\.op|vt)\b.*\.([2-5])$/;
const put=(k,x)=>{const m=K4.exec(k);if(m&&v('sys.4k','OFF')=='ON')for(const f of [2,3,4,5])S[k.replace(/\d$/,f)]=x;else S[k]=x};
const lim=(x,r)=>{const n=Math.min(r[1],Math.max(r[0],x));return +(Math.round((n-r[0])/r[2])*r[2]+r[0]).toFixed(1)};
const slide=(k,x,r)=>{const o=v(k,r[3]);x=lim(x,r);const L=[[k,x]];const g=/^(cc\.[wbg]|side)\.([RGB])\.(\d)$/.exec(k);
 if(g&&v(g[1]+'.ga.'+g[3],'OFF')=='ON')for(const c of 'RGB')if(c!=g[2]){const q=g[1]+'.'+c+'.'+g[3],y=v(q,r[3]);L.push([q,lim(o?y*x/o:y+x,r)])}
 for(const [q,y] of L){const f=+q.slice(-1),fam=q.split('.')[0],lk=U['link.'+fam]||[];const d=y-v(q,r[3]);
  if(lk.includes(f)&&(fam!='cc'||lk.every(n=>v('cc.mode.'+n,'Balance')==v('cc.mode.'+f,'Balance')))&&(fam!='clip'||lk.every(n=>v('clip.mode.'+n,'Clip OFF')==v('clip.mode.'+f,'Clip OFF'))))for(const n of lk)if(n!=f){const z=q.slice(0,-1)+n;put(z,lim(v(z,r[3])+d,r))}
  put(q,y)}};
// ---- parts of the windows
const G=(t,h,c='')=>`<fieldset class="${c}"><legend>${t}</legend>${h}</fieldset>`,row=(...h)=>`<div class="r">${h.join('')}</div>`,lab=(t,w)=>`<span class="l"${w?` style="width:${w}px"`:''}>${t}</span>`;
const btn=(t,a,on,off,c='')=>`<button data-a="${esc(a)}" class="${on?'on ':''}${c}"${off?' disabled':''}${on===undefined?'':` aria-pressed="${!!on}"`}>${t}</button>`;
const B=(k,o,d,off,w)=>{DF[k]=d;const x=v(k);return `<span class="g"${w?` style="--w:${w}px"`:''}>${o.map(i=>btn(i.replace(/\n/g,'<br>'),'set|'+k+'|'+i,x==i,off)).join('')}</span>`};
const TG=(k,a,b,off,c='')=>{DF[k]=a;const x=v(k);return btn(off==2?'---':x,'set|'+k+'|'+(x==a?b:a),x==b,off,c)};
const D=(k,o,d,off,w)=>{DF[k]=d;const x=v(k);return `<select data-k="${k}" aria-label="${k}"${off?' disabled':''}${w?` style="width:${w}px"`:''}>${o.map(i=>`<option${String(i)==String(x)?' selected':''}>${esc(i)}</option>`).join('')}</select>`};
const RG={};
const R=(k,r,u,o={})=>{RG[k]=r;DF[k]=r[3];const x=v(k),dec=r[2]<1?1:0,off=o.off?' disabled':'';return `<span class="s ${o.v?'v':''} ${o.c||''}"><input type="range" data-s="${k}" aria-label="${o.n||k}" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${x}"${off}><input type="number" data-s="${k}" aria-label="${o.n||k} value" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${(+x).toFixed(dec)}"${off}><i>${u}</i>${btn('Unity','unity|'+k,undefined,o.off)}</span>`};
const FSB=()=>G('FS',`<span class="g" style="--w:46px">${N5.map(f=>btn('FS '+f,'fs|'+f,U.fs==f)).join('')}</span>`),LNK=fam=>G('FS Link',`<span class="g" style="--w:46px">${N5.map(f=>btn('FS '+f,'link|'+fam+'|'+f,(U['link.'+fam]||[]).includes(f))).join('')}</span>`);
const hd=(...h)=>`<div class="hd">${h.join('')}</div>`,tb=(rows,c='')=>`<table class="${c}">${rows.map(r=>'<tr>'+r.map(x=>x==null?'':/^<t[dh]/.test(x)?x:`<td>${x}</td>`).join('')+'</tr>').join('')}</table>`,th=(x,a='')=>`<th ${a}>${x}</th>`;
const OPB=()=>G('Operate / By-pass',B('vp.op.'+U.fs,['Operate','By-pass'],'Operate',0,72))+G('Split',`<div class="sp">${['Off','Mode 1','Mode 2','Mode 3'].map((m,i)=>btn(`<svg viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" fill="#777" stroke="#000"/><circle cx="24" cy="24" r="19" fill="${i==3?'#fff':'#aaa'}" stroke="#000"/>${i==1?'<path d="M24 5A19 19 0 0 0 24 43Z" fill="#fff"/>':i==2?'<path d="M5 24A19 19 0 0 1 43 24Z" fill="#fff"/>':''}</svg>${m}`,'set|vp.split.'+U.fs+'|'+m,v('vp.split.'+U.fs,'Off')==m)).join('')}</div>`);
const say=t=>{MSG=t};
// ---- timecode generator
const TC={run:0,n:0,pre:'00:00:00:00'};
const fps=()=>pal()?25:30;
const tcS=n=>{const F=fps();if(F==30&&v('tc.df','OFF')=='ON'){const d=Math.floor(n/17982),m=n%17982;n+=18*d+(m>1?2*Math.floor((m-2)/1798):0)}const p=x=>String(x).padStart(2,'0');return [Math.floor(n/F/3600)%24,Math.floor(n/F/60)%60,Math.floor(n/F)%60,n%F].map(p).join(':')};
const tcN=s=>{const F=fps(),[h,m,q,f]=s.split(':').map(Number);let n=((h*60+m)*60+q)*F+f;if(F==30&&v('tc.df','OFF')=='ON'){const t=h*60+m;n-=2*(t-Math.floor(t/10))}return n};
// ---- events. Not stored: manual, pages 119 and 120
const NOEV=/^(vp\.|by\.|mute|an\.pwr|gpi|net|snmp|ev\.|fsn|unit)/,FSEV=/^(fi|loss|sys|dm|dly|cv|side|pa|cc|clip|vt|mx|am|tco|eg)\b/;
const evName=n=>v('ev.n'+n,'EVENT '+String(n).padStart(3).replace(/ /g,'\u00a0')),evL=()=>Array.from({length:100},(_,i)=>`No.${String(i+1).padStart(3,'0')}  ${evName(i+1)}`);
const load=(e,mode)=>{const x=e=='Default Settings'?{}:EV[+e.slice(3,6)];if(!x)return say('This event is empty in the copy. Save something in it first.');
 for(const k in S)if(!NOEV.test(k)&&(mode=='Load All'||FSEV.test(k)))delete S[k];for(const k in x)if(mode=='Load All'||FSEV.test(k))S[k]=x[k];delete S['an.pwr'];say('Loaded: '+e+(mode=='Load All'?', all settings.':', only the settings of the frame synchronizers.'))};
// ---- actions
const A={
 set:(k,x)=>{if(k=='sys.4k')say(x=='ON'?'FS 2 to FS 5 now work as one 4K signal: their settings are linked.':'');put(k,x);if(k=='sys.4k'&&x=='ON')for(const q in {...S}){const m=K4.exec(q);if(m){const y=S[q.replace(/\d$/,'2')];for(const f of [2,3,4,5])y===undefined?delete S[q.replace(/\d$/,f)]:S[q.replace(/\d$/,f)]=y}}if(k=='fi.rate')TC.n=0;if(k=='an.sel'){delete S['an.lv.1'];delete S['an.lv.2'];delete S['an.pwr']}},
 unity:k=>slide(k,RG[k][3],RG[k]),fs:f=>{U.fs=+f},link:(fam,f)=>{const L=U['link.'+fam]||=[],i=L.indexOf(+f);i<0?L.push(+f):L.splice(i,1)},ui:(k,x)=>{U[k]=x},
 tab:t=>{TAB=t;WIN='';WEB=''},win:(w,x)=>{if(x)U.tgt=U.det=x;if(w=='map2')U.grp=/\d/.test(x)?'FS '+x:optN(x);WIN=w;WEB=''},close:()=>{WIN=W[WIN]?.back||''},web:p=>{WEB=p},
 tc:x=>{if(x=='START')TC.run=1;if(x=='STOP')TC.run=0;if(x=='Reset')TC.n=0;if(x=='Preset')TC.n=tcN(TC.pre)}};
const act=s=>{const [a,...r]=s.split('|');say('');A[a]?.(...r);draw()};
const go=s=>{const [p,q]=String(s).split(':');say('');if(p=='web'){WEB=q||'unit'}else if(SC[p])SC[p]();else if(T[p]){A.tab(p)}else if(W[p]){WEB='';WIN=p;TAB=W[p].tab;if(q)U.anc=U.mux=q;need(p)}draw()};
const need=p=>{if(p=='analog'||p=='anaout')OPT.D='FA-10ANA-AUD';if(p=='aesin'&&!SL.some(aes))OPT.A='FA-10AES-UBL';if(p=='gpi'||p=='gpiset')gpiOn()};
const gpiOn=()=>{if(!SL.some(s=>OPT[s]=='FA-10GPI'))OPT.C='FA-10GPI',OPT.B=OPT.B=='FA-10AES-UBL/UBLC'?'FA-10AES-UBL':OPT.B;U.gslot=SL.find(s=>OPT[s]=='FA-10GPI')};
const SC={gpi:()=>{gpiOn();TAB='gpi';WIN=WEB=''},pc:()=>{WEB=''},
 freeze:()=>{U.fs=1;S['sys.frz.1']='ON';go('system');say('FS 1 is frozen. Press ON to let it run again.')},hdsd:()=>{OPT.UD=1;SIG.fill(3);U.fs=2;S['fi.in.2']='SDI 1';S['cv.mode.2']='SD';go('conv');say('FS 1 and FS 2 both take SDI 1. FS 2 makes SD of it, so SDI 2a and 2b carry SD.')},
 one:()=>{for(const d of N5)S['cs.'+d]=1;delete S['cs.op'];go('clean');say('Source 1 now goes to all five destinations.')},take:()=>{S['cs.op']='Take Mode';U.pend={1:5,2:4};go('clean');say('Yellow squares wait. Press Take to switch them together.')},
 silent:()=>{S['mute.all']='ON';go('mute');say('All audio is muted. Press ON to hear it again.')}};
// ---- draw
const chrome=(t,body,x,w)=>`<div class="wn" style="${w?`width:${w}px`:''}"><div class="tt"><b></b>${esc(t)}${x?`<button data-a="close" aria-label="Close window">✕</button>`:''}</div><div class="bd">${body}${x?`<div class="cl">${btn('Close','close')}</div>`:''}</div></div>`;
const TABS=()=>[['main','Main Unit'],['video','Video Block'],['audio','Audio Block'],...(SL.some(s=>OPT[s]=='FA-10GPI')?[['gpi','GPI']]:[]),['status','Status'],['util','Utility'],['net','Network']];
const main=()=>{const con=v('unit.con','1')=='1',t=con?TAB:'main';return `<div class="wn mw"><div class="tt"><b></b>FA-505GUI Remote Control Software</div><div class="mn"><span>Settings</span><span>Help</span><em>FOR.A</em></div><div class="tb">${(con?TABS():[['main','Main Unit']]).map(([i,n])=>btn(n,'tab|'+i,t==i)).join('')}</div><div class="bd">${T[t].h()}</div><div class="st"><u class="${con?'k':''}"></u>${con?'Connected.':'Disconnected.'}<span>${con?'FA-505':''}</span><span>${con?v('net.ip','192.168.0.10')+' : '+v('net.port','50011'):''}</span></div></div>`};
const notes=w=>`<h2>${w.t}</h2>${w.x?`<p>${w.x}</p>`:''}${w.n?`<dl>${w.n.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`:''}<p><a href="${MAN}#page=${w.p}" target="_blank" rel="noopener">Manual, page ${w.p} (in Japanese)</a></p>`;
const lights=()=>({byp:N5.map(byp),vid:N5.map(()=>1),aud:N5.map(s=>s!=5),gen:1,ltc:0});
const draw=()=>{if(TAB=='gpi'&&!SL.some(s=>OPT[s]=='FA-10GPI'))TAB='video',WIN='';const q=document.activeElement,fk=q&&(q.dataset.a?['a',q.dataset.a]:q.dataset.s?['s',q.dataset.s,q.type]:q.dataset.k?['k',q.dataset.k]:null);const sc=$('#sc').scrollLeft;
 $('#pc').setAttribute('aria-pressed',!WEB);$('#wb').setAttribute('aria-pressed',!!WEB);
 $('#v').innerHTML=WEB?webDraw():WIN?chrome(W[WIN].tt||W[WIN].t,W[WIN].h(),1,W[WIN].w):main();
 $('#msg').textContent=MSG;$('#nt').innerHTML=WEB?notes(P[WEB]):WIN?notes(W[WIN]):notes(T[v('unit.con','1')=='1'?TAB:'main']);$('#sc').scrollLeft=sc;
 const J=$('#jump');J.innerHTML=[['Main tabs',Object.entries(T).filter(([i])=>i!='gpi'||SL.some(s=>OPT[s]=='FA-10GPI'))],['Video windows',Object.entries(W).filter(([,w])=>w.tab=='video')],['Audio windows',Object.entries(W).filter(([,w])=>w.tab=='audio')],['Other windows',Object.entries(W).filter(([,w])=>w.tab!='video'&&w.tab!='audio')]].map(([n,L])=>`<optgroup label="${n}">${L.map(([i,w])=>`<option value="${i}">${w.t}</option>`).join('')}</optgroup>`).join('')+`<optgroup label="Web pages">${Object.entries(P).map(([i,w])=>`<option value="web:${i}">${w.t}</option>`).join('')}</optgroup>`;J.value=WEB?'web:'+WEB:WIN||TAB;
 optDraw();if(fk){const e=[...document.querySelectorAll(`[data-${fk[0]}]`)].find(e=>e.dataset[fk[0]]==fk[1]&&(!fk[2]||e.type==fk[2]))||(fk[0]=='a'&&/^set/.test(fk[1])&&[...document.querySelectorAll('[data-a]')].find(e=>e.dataset.a.split('|')[1]==fk[1].split('|')[1]));e&&e.focus({preventScroll:true})}
 parent!==window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{f5:lights()}}},'*')};
const CARD=['','FA-10AES-BL','FA-10AES-UBL','FA-10AES-UBL/UBLC','FA-10ANA-AUD','FA-10GPI','FA-10DO'];
const optDraw=()=>{$('#op').innerHTML=SL.map(s=>`<label>Slot ${s} ${isUblc(s)?'<span>FA-10AES-UBLC (belongs to the card before it)</span>':`<select data-o="${s}">${CARD.filter(c=>(c!='FA-10ANA-AUD'||s=='D')&&(c!='FA-10AES-UBL/UBLC'||s!='D')).map(c=>`<option value="${c}"${OPT[s]==c?' selected':''}>${c||'Empty'}</option>`).join('')}</select>`}</label>`).join('')+`<label><input type="checkbox" data-o="UD"${OPT.UD?' checked':''}> Up/down/cross converter FA-505UD</label>`+N5.map(s=>`<label>Signal at SDI IN${s} <select data-g="${s}">${FM().map((f,i)=>`<option value="${i}"${SIG[s-1]==i?' selected':''}>${f}</option>`).join('')}</select></label>`).join('')};
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-a]');if(!b||b.disabled)return;if(b.id=='pc')return act('web|');if(b.id=='wb')return act('web|unit');if(b.dataset.a)act(b.dataset.a)});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches?.('g[data-a]')){e.preventDefault();act(e.target.dataset.a)}});
document.addEventListener('input',e=>{const t=e.target,k=t.dataset.s;if(k&&t.type=='range'){slide(k,+t.value,RG[k]);const n=t.parentNode.querySelector('[type=number]');if(n)n.value=(+v(k)).toFixed(RG[k][2]<1?1:0)}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(d.s){if(t.type=='number'&&t.value!=='')slide(d.s,+t.value,RG[d.s]);draw()}else if(d.k){say('');put(d.k,t.value);draw()}else if(d.u){U[d.u]=t.value;draw()}else if(d.g){SIG[d.g-1]=+t.value;draw()}else if(d.o){if(d.o=='UD')OPT.UD=t.checked;else{OPT[d.o]=t.value;const n=SL[SL.indexOf(d.o)+1];if(/UBLC$/.test(t.value))OPT[n]=''}if(WIN&&W[WIN].ok&&!W[WIN].ok())WIN='';draw()}else if(t.id=='jump')go(t.value)});
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)go(m.go);else if(m.act)act(m.act)});
let last=0;setInterval(()=>{const n=performance.now();if(TC.run){const F=pal()?25:30/1.001;TC.n+=Math.max(0,Math.floor(n*F/1000)-Math.floor(last*F/1000));for(const e of document.querySelectorAll('[data-tc]'))e.textContent=tcS(TC.n)}last=n},100);
addEventListener('resize',()=>draw());
