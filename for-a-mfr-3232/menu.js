// Practice tool for the control commands of the MFR-1616, 3216 and 3232: FOR-A's manual, pages 93 to 104. A small copy of the router answers them.
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),hx=n=>n.toString(16).toUpperCase(),MAN='https://www.markertek.com/Attachments/Manuals/For-A/MFR-3232RPS-Manual.pdf#page=';
const SZ={'16x16':[16,16,'MFR-1616, 1616R and 1616A'],'32x16':[32,16,'MFR-3216 and 3216RPS'],'32x32':[32,32,'MFR-3232 and 3232RPS']};
const st={sz:'32x32',lv:0,pre:{},lock:{},log:[],port:'LAN',prot:2,f:'x',d:2,s:4,ls:[0],id:'A',lk:'1',sw:null};
const X=Array.from({length:8},()=>Array.from({length:32},(_,i)=>i)),nI=()=>SZ[st.sz][0],nO=()=>SZ[st.sz][1];
const F={
 x:['Switch one crosspoint','X:','Sends one source to one destination, in one or more levels.',94,'ls d s'],
 sq:['Read all crosspoints of a level','S?','The router lists the source of every destination.',94,'l'],
 xq:['Read one crosspoint','X?','The router gives the source of this destination.',94,'l d'],
 p:['Preset a crosspoint','P:','Puts a crosspoint ready. Nothing switches yet.',94,'l d s'],
 pq:['Read one preset','P?','Shows what is ready for this destination.',94,'l d'],
 vq:['Read all presets','V?','Shows everything that is ready in this level.',94,'l'],
 be:['Switch all presets','B:E','Switches everything that is ready, at the same moment.',94,''],
 bc:['Clear the presets','B:C','Forgets everything that is ready.',94,''],
 w:['Lock or unlock a destination','W:','A locked destination can’t change until it is unlocked.',94,'l d id lk'],
 wq:['Read the lock','W?','Shows if this destination is locked, and by which unit.',104,'l d'],
 k:['Read the source names','K?','Gives up to 32 names, from this source on. The names come as hexadecimal characters.',99,'s'],
 a:['Read which CPU is active','A?','Only the active CPU card answers, with its unit number.',103,''],
 z:['Start the unit again','z:','Re-initializes the unit. Only through the serial port.',94,'ls']};
const build=()=>{const l=st.lv,d=hx(st.d),s=hx(st.s),L=[...st.ls].sort().join('')||'0',p3=n=>hx(n).padStart(3,'0');return '@ '+{x:`X:${L}/${d},${s}`,sq:`S?${l}`,xq:`X?${l}${d}`,p:`P:${l}/${d},${s}`,pq:`P?${l}${d}`,vq:`V?${l}`,be:'B:E',bc:'B:C',w:`W:${l}/${d},${st.id},${st.lk}`,wq:`W?${l},${d}`,k:`K?SA,${p3(st.s)}`,a:'A?',z:`z:${L}`}[st.f]};
const out=(t,k)=>{for(const x of [].concat(t))st.log.push([x,k||'r']);if(st.log.length>140)st.log.splice(0,st.log.length-140)},note=t=>out(t,'n');
const key=(l,d)=>l+'/'+d;
const sw=(L,own)=>{ // L: [level,dest,source]; own: the terminal asked for it
 const free=L.filter(([l,d])=>!st.lock[key(l,d)]),un=L.length-free.length;if(un)note(`${un==1?'One crosspoint is':un+' crosspoints are'} locked, so ${un==1?'it does':'they do'} not change.`);
 if(!free.length)return;const lv=[...new Set(free.map(x=>x[0]))].join(''),[,d,s]=free[0];out(`C:${lv}/${hx(d)},${hx(s)}${free.length>1?`...S${hx(free.length-1)}`:''}:IA`);for(const [l,d,s] of free){X[l][d]=s;out(`S:${l}${hx(d)},${hx(s)}`)}st.sw=free.map(([l,d])=>key(l,d))};
const HX='([0-9A-F]{1,3})',bad=t=>{note(t);return 0};
const okD=d=>d<nO()||bad(`Destination ${hx(d)} is number ${d+1}. This router has ${nO()} outputs: 0 to ${hx(nO()-1)}.`),okS=s=>s<nI()||bad(`Source ${hx(s)} is number ${s+1}. This router has ${nI()} inputs: 0 to ${hx(nI()-1)}.`);
const run=raw=>{st.sw=null;const c=raw.trim();if(!c)return;out(c,'c');const late=/^@ (A|K|W)\?/.test(c);late||out('>','c');const lan=st.port=='LAN';let m;const M=r=>m=new RegExp('^@ '+r+'$').exec(c),n=x=>parseInt(x,16);
 if(M(`X:([0-7]{1,8})/${HX},${HX}`)){const d=n(m[2]),s=n(m[3]);if(okD(d)&&okS(s))sw([...new Set(m[1])].map(l=>[+l,d,s]),1)}
 else if(M('S\\?([0-7])'))out(X[m[1]].slice(0,nO()).map((s,d)=>`S:${m[1]}${hx(d)},${hx(s)}`));
 else if(M(`X\\?([0-7])${HX}`)){const d=n(m[2]);if(okD(d))out(`S:${m[1]}${hx(d)},${hx(X[m[1]][d])}`)}
 else if(M('B:C')){st.pre={};note('The presets are cleared.')}
 else if(M(`P:([0-7])/${HX},${HX}`)){const d=n(m[2]),s=n(m[3]);if(okD(d)&&okS(s)){st.pre[key(m[1],d)]=s;note('Ready, but not switched yet. Send B:E to switch.')}}
 else if(M(`P\\?([0-7])${HX}`)){const d=n(m[2]),k=key(m[1],d);if(okD(d))k in st.pre?out(`V:${m[1]}${hx(d)},${hx(st.pre[k])}`):note('Nothing is preset here. The manual does not show the answer for that.')}
 else if(M('V\\?([0-7])')){const L=Object.entries(st.pre).filter(([k])=>k[0]==m[1]);L.length?out(L.map(([k,s])=>`V:${m[1]}${hx(+k.slice(2))},${hx(s)}`)):note('Nothing is preset in this level. The manual does not show the answer for that.')}
 else if(M('B:E')){const L=Object.entries(st.pre).map(([k,s])=>[+k[0],+k.slice(2),s]);st.pre={};L.length?sw(L,1):note('Nothing is preset.')}
 else if(M(`W:([0-7])/${HX},([0-9A-F]{1,2}),([012])`)){const d=n(m[2]),k=key(m[1],d),id=n(m[3]);if(okD(d)){if(!id||id>254)note('Use 1 to FE for the unit number.');else{const o=st.lock[k];if(o&&o[0]!=hx(id))note('Another unit locked this. The manual says that only the unit that locked it can unlock it.');else{if(m[4]=='0')delete st.lock[k];else st.lock[k]=[hx(id),m[4]];out(`W!${m[1]}${hx(d)},${m[4]=='0'?'0':hx(id)},${m[4]}`)}}}}
 else if(M(`W\\?([0-7]),${HX}`)){if(!lan||st.prot!=2)note('This command only works through LAN, with the protocol Crosspoint remote control 2.');else{const d=n(m[2]);if(okD(d)){const o=st.lock[key(m[1],d)]||['0','0'];out(`W!${m[1]}${hx(d)},${o}`)}}}
 else if(M('K\\?([SD])([AK]),([0-9A-F]{3})')){if(!lan||st.prot!=2)note('This command only works through LAN, with the protocol Crosspoint remote control 2.');else if(m[1]+m[2]!='SA')note('The copy only knows the source names of the manual’s first example, page 100: SRC 1 to SRC32. Use K?SA.');else{const a=n(m[3]);out(Array.from({length:32},(_,i)=>a+i).filter(i=>i<nI()).map(i=>`K:SA${hx(i).padStart(3,'0')},`+[...('SRC'+String(i+1).padStart(2))].map(x=>hx(x.charCodeAt(0)).padStart(2,'0')).join('')))}}
 else if(M('A\\?')){if(!lan||st.prot!=2)note('This command only works through LAN, with the protocol Crosspoint remote control 2.');else out('A:A')}
 else if(M('z:([0-7]{1,8})')){note(lan?'This command only works through the SERIAL connector.':'The real unit starts again and then sends its crosspoints. The manual does not say what they are, so the copy leaves everything as it is.')}
 else note(/^@[^ ]/.test(c)?'There must be a space after @.':/^@ ([A-Z][:?].*[a-f]|[xswkpvab][:?])/.test(c)?'Write the letters as capitals, as the manual does.':'The manual has no command like this. Choose one above to see how it is written.')};
const send=t=>{run(t);if(/^@ (A|K|W)\?/.test(t.trim()))out('>','c');draw();const l=$('#log');l.scrollTop=l.scrollHeight};
const opt=(n,v,f)=>Array.from({length:n},(_,i)=>`<option value="${i}"${i==v?' selected':''}>${f(i)}</option>`).join('');
const nm=(a,i)=>`${a} ${i+1} (${hx(i)})`;
const draw=()=>{const f=F[st.f],p=f[4].split(' '),has=x=>p.includes(x);if(st.d>=nO())st.d=nO()-1;if(st.s>=nI())st.s=nI()-1;
 $('#sz').innerHTML=Object.entries(SZ).map(([k,v])=>`<option value="${k}"${k==st.sz?' selected':''}>${v[0]} inputs, ${v[1]} outputs: ${v[2]}</option>`).join('');$('#fn').innerHTML=Object.entries(F).map(([k,v])=>`<option value="${k}"${k==st.f?' selected':''}>${v[0]}</option>`).join('');
 $('#pa').innerHTML=(has('ls')?`<div class="lv"><span>Levels</span>${[0,1,2,3,4,5,6,7].map(i=>`<button data-l="${i}" aria-pressed="${st.ls.includes(i)}">${i}</button>`).join('')}</div>`:'')+(has('l')?`<label>Level <select data-v="lv">${opt(8,st.lv,i=>i)}</select></label>`:'')+(has('d')?`<label>Destination <select data-v="d">${opt(nO(),st.d,i=>nm('Output',i))}</select></label>`:'')+(has('s')?`<label>Source <select data-v="s">${opt(nI(),st.s,i=>nm('Input',i))}</select></label>`:'')+(has('id')?`<label>Unit number <select data-v="id">${['A','B','C'].map(i=>`<option${i==st.id?' selected':''}>${i}</option>`).join('')}</select></label>`:'')+(has('lk')?`<label>Action <select data-v="lk">${[['1','Lock for all units'],['2','Lock for other units'],['0','Unlock']].map(([v,t])=>`<option value="${v}"${v==st.lk?' selected':''}>${t}</option>`).join('')}</select></label>`:'');
 $('#ds').innerHTML=`${f[2]} <a href="${MAN+f[3]}" target="_blank" rel="noopener">Manual, page ${f[3]}</a>`;
 const e=$('#cmd');if(document.activeElement!=e||st.fresh)e.value=build();st.fresh=0;
 $('#log').innerHTML=st.log.length?st.log.map(([t,k])=>`<div class="${k}">${esc(t)}</div>`).join(''):'<div class="n">Send a command to see the answer.</div>';
 $('#port').innerHTML=['LAN','SERIAL'].map(x=>`<option${x==st.port?' selected':''}>${x}</option>`).join('');$('#prot').innerHTML=[1,2].map(x=>`<option value="${x}"${x==st.prot?' selected':''}>Crosspoint remote control${x==2?' 2':''}</option>`).join('');
 const l=+st.vl||0;$('#vl').innerHTML=opt(8,l,i=>'Level '+i);
 $('#mx').innerHTML=`<table><tr><th>Output</th><th>Input</th><th>Ready</th><th>Lock</th></tr>${Array.from({length:nO()},(_,d)=>{const k=key(l,d),o=st.lock[k];return `<tr class="${st.sw?.includes(k)?'new':''}"><td>${d+1} <i>${hx(d)}</i></td><td><select data-x="${d}" aria-label="Input for output ${d+1}">${opt(nI(),X[l][d],i=>`${i+1} (${hx(i)})`)}</select></td><td>${k in st.pre?st.pre[k]+1:''}</td><td>${o?`${o[1]=='1'?'All':'Other'}, unit ${o[0]}`:''}</td></tr>`}).join('')}</table>`;
 parent!==window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{}}},'*')};
const go=g=>{const [f,...a]=String(g).split('|');if(F[f]){st.f=f;if(a[0])st.d=+a[0];if(a[1])st.s=+a[1]}if(f=='x6'){st.f='x';st.sz='32x32';st.ls=[1,2,3,4,5,6];st.d=8;st.s=20}if(f=='size')st.sz=a[0];st.fresh=1;draw()};
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(d.x){const l=+st.vl||0;st.sw=null;note('Switched from another panel: every terminal gets the answer.');sw([[l,+d.x,+t.value]]);draw();$('#log').scrollTop=1e6;return}
 if(d.v){st[d.v]=/^(id|lk)$/.test(d.v)?t.value:+t.value}else if(t.id=='sz'){st.sz=t.value;st.pre={};for(const L of X)for(let i=0;i<32;i++)if(L[i]>=nI())L[i]=i%nI()}else if(t.id=='fn')st.f=t.value;else if(t.id=='port')st.port=t.value;else if(t.id=='prot')st.prot=+t.value;else if(t.id=='vl')st.vl=t.value;else return;st.fresh=1;draw()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l){const l=+b.dataset.l,i=st.ls.indexOf(l);i<0?st.ls.push(l):st.ls.length>1&&st.ls.splice(i,1);st.fresh=1;draw();document.querySelector(`[data-l="${l}"]`)?.focus()}if(b.id=='send')send($('#cmd').value);if(b.id=='clr'){st.log=[];draw()}});
$('#cmd').addEventListener('keydown',e=>{if(e.key=='Enter')send(e.target.value)});
addEventListener('message',e=>{const m=e.data?.guide;if(m?.go!=null)go(m.go);else if(m?.act)send(m.act)});addEventListener('resize',()=>draw());draw();
