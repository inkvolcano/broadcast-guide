// Working copy of the DashBoard window of the Cobalt 9910DA. Behaviour, names and colours: manual V1.7, PDF pages 14, 15 and 22 to 28.
(()=>{
const U='https://cobaltdigital.com/wp-content/uploads/2025/01/9910DA-4Q-3G-OM_V1.7a_1.pdf',$=q=>document.querySelector(q),J=o=>JSON.parse(JSON.stringify(o)),IN=['A','B','C','D'],G=['1-4','5-8','9-12','13-16'];
const VAR={'9910DA-4Q-3G-RCK':[4,1],'9910DA-4Q-3G':[4,0],'9910DA-2Q-3G-RCK':[2,1],'9910DA-2Q-3G':[2,0],'9910DA-1Q-3G-RCK':[1,1],'9910DA-1Q-3G':[1,0]};
const DEF=()=>({rt:['A','B','C','D'],fe:[0,0,0,0],rg:['Return','Return','Return','Return'],fi:['D','C','D','B'],rck:[1,1,1,1],al:{A:'No Alarm',B:'No Alarm',C:'No Alarm',D:'No Alarm'}});
const START=()=>({v:'9910DA-4Q-3G-RCK',set:DEF(),sig:{A:'3G',B:'HD',C:'HD',D:'SD'},sw:[0,1,1,0],sec:[0,0,0,0],pre:[null,null,null,null,null]});
// a model with fewer inputs cannot use C and D
const fit=()=>{const n=nin(),f=x=>IN.indexOf(x)<n?x:IN[IN.indexOf(x)%n];S.set.rt=S.set.rt.map(f);S.set.fi=S.set.fi.map(f)};
let S=START(),tab='src',st='st',mark='',info=null,ask=null,msg='',task=-1,lh=0;
const nin=()=>VAR[S.v][0],has=x=>IN.indexOf(x)<nin(),sig=x=>has(x)&&S.sig[x]&&S.sig[x]!='0'?S.sig[x]:null,loc=()=>S.sw[0];
const mode=()=>S.sw[1]?(S.sw[2]?'quad':'dual'):'single',locok=()=>mode()=='single'||nin()>=(mode()=='quad'?4:2);
const fixed=()=>({quad:['A','B','C','D'],dual:['A','A','B','B'],single:['A','A','A','A']}[mode()]);
// a 1Q card has one input for everything
const prim=i=>nin()==1?'A':S.set.rt[i];
// failover: leave the first input when it is lost, go back when it is there again and Return is chosen
const step=()=>{for(let i=0;i<4;i++){if(!S.set.fe[i]||nin()==1){S.sec[i]=0;continue}const ok=sig(prim(i));if(!ok)S.sec[i]=1;else if(S.set.rg[i]=='Return')S.sec[i]=0}};
const cur=i=>loc()?(locok()?fixed()[i]:null):S.sec[i]?S.set.fi[i]:prim(i);
const tabs=()=>M9910.slice(0,4).filter(t=>!(t.id=='src'&&nin()==1)&&!(t.id=='rck'&&!VAR[S.v][1]));
const state=()=>{const l=IN.filter(x=>has(x)&&!sig(x)),r=l.find(x=>S.set.al[x]=='Error'),y=l.find(x=>S.set.al[x]=='Warn');return r?['r','Loss of Signal In '+r]:y?['y','Loss of Signal In '+y]:['g','OK']};
const D=(c,t,a='')=>`<div class="${c}" ${a}>${t}</div>`,led=c=>`<span class="led ${c}" role="img" aria-label="${{g:'green',y:'yellow',r:'red'}[c]||'off'}"></span>`,B=(t,a,c='',x='',l='')=>`<button class="b ${c}" data-a="${a}" ${x} ${l?`aria-label="${l}"`:''}>${t}</button>`,mk=g=>`data-g="${g}"`+(mark==g?' class2':'');
const PG={
src(){const n=IN.slice(0,nin()),h=`<b></b>`+G.map(g=>D('th','Output '+g)).join(''),dis=loc()?'disabled':'';
 return `<div class="x" data-g="src/rt">${h}${n.map(x=>`<b></b>`+G.map((g,i)=>B('Input '+x,`rt:${i}:${x}`,S.set.rt[i]==x?'gr':'',dis,`Output ${g}: input ${x}${S.set.rt[i]==x?', chosen':''}`)).join('')).join('')}</div>
 <div class="th" style="margin:12px 0 8px">Failover</div><div class="x">${h}<b data-g="src/fe">Failover Enable</b>${G.map((g,i)=>B(S.set.fe[i]?'On':'Off',`fe:${i}:${S.set.fe[i]?0:1}`,S.set.fe[i]?'gr':'rd',dis+' data-g="src/fe"',`Failover output ${g}: ${S.set.fe[i]?'on':'off'}`)).join('')}
 <b data-g="src/rg">Return on Good</b>${G.map((g,i)=>B(S.set.rg[i],`rg:${i}:${S.set.rg[i]=='Return'?'Stay':'Return'}`,S.set.rg[i]=='Stay'?'gy':'',dis+' data-g="src/rg"',`Return on good, output ${g}: ${S.set.rg[i]}`)).join('')}
 <b data-g="src/fs">Failover Status</b>${G.map((g,i)=>{const o=!S.set.fe[i]?'Off':S.sec[i]?'Secondary':'Primary';return D('s1 '+{Primary:'g',Secondary:'r',Off:''}[o],o,'data-g="src/fs"')}).join('')}
 ${n.map(x=>`<b></b>`+G.map((g,i)=>B('Input '+x,`fi:${i}:${x}`,S.set.fi[i]==x?'gr':'',dis+' data-g="src/fi"',`Failover input of output ${g}: input ${x}${S.set.fi[i]==x?', chosen':''}`)).join('')).join('')}</div>`},
rck(){return G.map((g,i)=>`<div class="r" data-g="rck/r"><b>Reclock ${g}</b><div class="c">${B(S.set.rck[i]?'Enabled':'Disabled',`rck:${i}:${S.set.rck[i]?0:1}`,S.set.rck[i]?'gr':'','',`Reclock ${g}: ${S.set.rck[i]?'enabled':'disabled'}`)}</div></div>`).join('')},
alm(){return `<div class="r"><b></b><div class="th">Input Alarms</div></div>`+IN.slice(0,nin()).map(x=>`<div class="r" data-g="alm/a"><b>Input ${x} Loss of Signal</b><select data-k="al:${x}" aria-label="Input ${x} loss of signal" class="${{Warn:'y',Error:'r'}[S.set.al[x]]||'g'}">${['Warn','Error','No Alarm'].map(o=>`<option ${o==S.set.al[x]?'selected':''}>${o}</option>`).join('')}</select></div>`).join('')},
pre(){return `<div style="max-width:220px"><div class="pr" style="border:0" data-g="pre/fd"><span></span>${B('Load Factory Defaults','ask:fd')}</div>${[0,1,2,3,4].map(i=>`<div class="pr"><span>Preset ${i+1}</span>${B('Load Preset','ask:ld:'+i,'','data-g="pre/ld"','Load preset '+(i+1))}${B('Save Preset','ask:sv:'+i,'','data-g="pre/sv"','Save preset '+(i+1))}</div>`).join('')}</div>`}};
const row=(n,l,v,g)=>`<div class="r" data-g="${g}"><b>${n}</b><div class="c">${l==null?'':led(l)}<span class="f">${v||'&nbsp;'}</span></div></div>`;
const left=()=>{if(st=='inf')return row('Product',null,S.v,'inf/p')+row('Manufacturer',null,'Cobalt Digital, Inc','inf/p')+row('Software Revision',null,'','inf/p')+row('Serial Number',null,'','inf/p');
 const sw=i=>{const on=S.sw[i];return i==0?(on?'On':'Off (Local Control Off)'):i==3?(on?'On RESERVED':'Off'):(on?'On':'Off')+(loc()?'':' (Ignored)')};
 return row('Auto save','g','Idle','st/au')+'<hr>'+IN.slice(0,nin()).map(x=>row('Input '+x,sig(x)?'g':'y',sig(x)||'No Input','st/in')).join('')+'<hr>'+G.map((g,i)=>{const c=cur(i),q=c&&sig(c);return row('Output '+g,q?'g':'y',c?(q?`${q} Input from SDI-${c}`:`No Input from SDI-${c}`):'','st/ou')}).join('')+'<hr>'+[0,1,2,3].map(i=>row('Switch '+(i+1),S.sw[i]?'g':'',sw(i),'st/sw')).join('')+'<hr>'+row('Temperature',null,'','st/tm')};
const say=()=>{const l=[];if(loc())l.push(locok()?`<b>Switch 1 is on:</b> the switches decide (${{quad:'quad 1x4',dual:'dual 1x8',single:'single 1x16'}[mode()]}). DashBoard is locked out.`:`<b>This mode does not exist on a ${nin()}Q model.</b> Quad 1x4 needs a 4Q model, dual 1x8 a 4Q or 2Q model.`);
 G.forEach((g,i)=>{const c=cur(i);if(c&&sig(c)=='ASI'&&VAR[S.v][1]&&S.set.rck[i])l.push(`Output ${g} carries ASI. The manual advises to set Reclock ${g} to Disabled.`);if(!loc()&&S.sec[i]&&sig(prim(i)))l.push(`Output ${g} stays on input ${S.set.fi[i]}, although input ${prim(i)} is back, because Return on Good is on Stay.`)});if(msg)l.push(msg);return l.map(x=>`<p>${x}</p>`).join('')||'<p>All four groups follow the settings in DashBoard.</p>'};
const find=x=>M9910.flatMap(t=>t.items).find(i=>i.go==x),pgs=p=>[].concat(p).map(q=>`<a href="${U}#page=${q}" target="_blank" rel="noopener">${q}</a>`).join(', ');
function draw(){step();const t=tabs();if(!t.some(x=>x.id==tab))tab=t[0].id;const cs=state(),ae=document.activeElement?.getAttribute?.('aria-label')||document.activeElement?.dataset?.a,y=$('#pg')?.scrollLeft||0;
 $('#v').value=S.v;for(const x of IN){const e=$('#s'+x);e.value=S.sig[x];e.disabled=!has(x)}[0,1,2,3].forEach(i=>{const b=$('#sw'+i);b.setAttribute('aria-pressed',!!S.sw[i]);b.textContent=`SW${i+1} ${S.sw[i]?'on':'off'}`});
 $('#map').innerHTML=G.map((g,i)=>{const c=cur(i),q=c&&sig(c);return `<div class="${q?c:''}"><b>Outputs ${g}</b>${c?q?`${q} from input ${c}${!loc()&&S.sec[i]?' (backup)':''}`:`nothing: input ${c} has no signal`:'not possible'}</div>`}).join('');$('#say').innerHTML=say();
 $('#inf').innerHTML=info?`<b>${info.n}</b><div>${info.what}</div>${info.opts?`<span class="o">${info.opts}</span>`:''}<div class="note">Manual page ${pgs(info.p)}</div>`:'<div>Tap a field or a button to read what it does.</div>';
 $('#db').innerHTML=`<div class="left"><div class="cs" data-g="st/cs"><div>Slot 18: ${S.v}</div><div>Card state: ${led(cs[0])} ${cs[1]}</div><div>Connection: ${led('g')} ONLINE</div></div><div class="tabs sub" role="tablist">${[['st','Status'],['inf','Product Info']].map(([k,n])=>`<button role="tab" data-a="st:${k}" aria-selected="${st==k}">${n}</button>`).join('')}</div><div class="pg">${left()}</div></div>
 <div class="right"><div class="tabs" role="tablist">${t.map(x=>`<button role="tab" data-a="tab:${x.id}" aria-selected="${tab==x.id}">${x.n}</button>`).join('')}</div><div class="pg" id="pg">${PG[tab]()}</div></div>${ask?`<div class="ov" role="dialog" aria-label="Confirm"><div style="background:#404247;color:#fff"><div>Confirm</div><p>${{fd:'Load Factory Defaults ?',ld:'Load Preset ?',sv:'Save Preset ?'}[ask[0]]}</p>${B('Yes','yes')} ${B('No','no')}</div></div>`:''}`;
 $('#pg').scrollLeft=y;if(mark)document.querySelectorAll(`[data-g="${mark}"]`).forEach((e,i)=>i<1&&e.classList.add('mk'));
 if(ask)$('.ov .b').focus();else if(ae){const e=[...document.querySelectorAll('[aria-label],[data-a]')].find(e=>e.getAttribute('aria-label')==ae||e.dataset.a==ae);e?.focus({preventScroll:true})}
 const T=TASKS[task];$('#steps').innerHTML=T?T[1].map(([n,f])=>`<li class="${f()?'ok':''}">${n}</li>`).join(''):'';
 const g='#35d05a',L={pwr:g};IN.forEach(x=>L['l'+x.toLowerCase()]=sig(x)?g:null);parent.postMessage({sim:{state:{leds:L,dip:{dip:S.sw}}}},'*');size()}
const lock=()=>loc()?(msg='DashBoard is locked out, because switch 1 is on. Set SW1 to off first.',1):0;
const A={tab(t){tab=t},st(t){st=t},go(x){go(x)},sig(x,v){S.sig[x]=v},sw(i,v){S.sw[i-1]=+v},rt(i,x){if(!lock())S.set.rt[i]=x},fe(i,v){if(!lock())S.set.fe[i]=+v},rg(i,v){if(!lock())S.set.rg[i]=v},fi(i,x){if(!lock())S.set.fi[i]=x},rck(i,v){if(!lock())S.set.rck[i]=+v},al(x,v){if(!lock())S.set.al[x]=v},card(v){S.v=v;fit()},
 ask(...a){if(!lock())ask=a},no(){ask=null},yes(){const [k,i]=ask;ask=null;if(k=='fd'){S.set=DEF();fit();msg='The start settings of this copy are back. Saved presets are still there.'}else if(k=='sv'){S.pre[i]=J(S.set);msg=`Saved as Preset ${+i+1}.`}else if(S.pre[i]){S.set=J(S.pre[i]);fit();S.ld=+i+1;msg=`Preset ${+i+1} is loaded.`}else msg=`Nothing is saved in Preset ${+i+1} yet.`}};
const act=a=>a.split('|').forEach(q=>{const i=q.indexOf(':'),k=i<0?q:q.slice(0,i),v=i<0?[]:q.slice(i+1).split(':');A[k]?.(...v)});
const go=x=>{const [t]=x.split('/');if(t=='st'||t=='inf')st=t;else{if(!tabs().some(q=>q.id==t))S.v='9910DA-4Q-3G-RCK';tab=t}mark=x;info=find(x)||null;ask=null;draw();return document.querySelector('.mk')?1:0};
$('#w').innerHTML=`<div class="cn"><div><h3>Card and signals</h3><div class="sig"><label style="grid-column:1/-1">Model<select id="v">${Object.keys(VAR).map(v=>`<option>${v}</option>`).join('')}</select></label>${IN.map(x=>`<label>Input ${x}<select id="s${x}" data-k="sig:${x}">${[['0','No signal'],'3G','HD','SD','ASI'].map(o=>Array.isArray(o)?`<option value="0">${o[1]}</option>`:`<option>${o}</option>`).join('')}</select></label>`).join('')}</div></div><div><h3>Switches on the card</h3><div class="sws">${[0,1,2,3].map(i=>`<button id="sw${i}" data-a="t:${i}"></button>`).join('')}</div><p class="note">SW1 on: the switches decide. SW2 and SW3 choose the mode. SW4 is reserved.</p></div></div>
<h3>What goes out</h3><div class="map" id="map"></div><div id="say" role="status"></div><h3>DashBoard</h3><div id="inf" aria-live="polite"></div><div id="db" class="db dark"></div>
<p class="note">Drawn after the pictures in the manual, which show each tab by itself. The order of the tabs follows the manual. Your rear module can have fewer inputs than the card. The signals and the practice tasks are our own examples. Temperature, firmware and serial number differ per card and stay empty.</p><h3><label for="task">Practice</label></h3><select id="task" class="pick"></select><ol id="steps"></ol>`;
A.t=i=>{S.sw[i]^=1};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]'),g=e.target.closest('[data-g]');if(!b&&!g||e.target.closest('select'))return;mark='';msg='';if(g)info=find(g.dataset.g)||info;if(b){if(/^(tab|st):/.test(b.dataset.a))info=null;act(b.dataset.a)}draw()});
document.addEventListener('change',e=>{const el=e.target;msg='';mark='';if(el.id=='task'){task=+el.value;S=START();info=null;ask=null;const t=TASKS[task];if(t){tab=t[2];st='st';t[3]?.()}}else if(el.id=='v'){S.v=el.value;fit()}else if(el.dataset.k){const g=el.closest('[data-g]');if(g)info=find(g.dataset.g);act(el.dataset.k+':'+el.value)}draw()});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&ask){ask=null;draw()}});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.theme)document.documentElement.dataset.theme=g.theme;if(g.act){mark='';msg='';act(g.act);draw()}if(g.go)go(g.go)});
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const eq=(a,b)=>a.join()==b,TASKS=[
 ['Send input A to all 16 outputs',[['On Output Source, choose Input A in all four columns.',()=>!loc()&&eq(S.set.rt,'A,A,A,A')]],'src'],
 ['Use input B as a backup for input A',[['For Output 1-4, choose Input A at the top and Input B in the lower rows.',()=>S.set.rt[0]=='A'&&S.set.fi[0]=='B'],['Set Failover Enable of Output 1-4 to On.',()=>S.set.fe[0]],['Take the signal on input A away, at the top of this window. Outputs 1-4 now get input B.',()=>!sig('A')&&S.sec[0]]],'src'],
 ['Go back from the backup to input A',[['Input A is back, but outputs 1-4 still get the backup. Set Return on Good of Output 1-4 to Return.',()=>S.set.rg[0]=='Return'&&!S.sec[0]]],'src',()=>{S.set.fe[0]=1;S.set.fi[0]='B';S.set.rg[0]='Stay';S.sec[0]=1}],
 ['Send an ASI signal to outputs 13-16',[['Connect ASI to input D.',()=>S.sig.D=='ASI'],['On Reclock Output, set Reclock 13-16 to Disabled.',()=>!S.set.rck[3]]],'rck'],
 ['Set two groups of eight without DashBoard',[['Set SW1 on, so that the switches decide.',()=>S.sw[0]],['Set SW2 on and SW3 off. A goes to outputs 1 to 8 and B to 9 to 16.',()=>S.sw[0]&&S.sw[1]&&!S.sw[2]]],'src'],
 ['Get a red alarm for input C',[['On Alarms, set Input C Loss of Signal to Error.',()=>S.set.al.C=='Error'],['Take the signal on input C away. Card state turns red.',()=>state()[0]=='r']],'alm'],
 ['Save your routing and bring it back',[['Change the routing on Output Source, then save it as Preset 1.',()=>S.pre[0]&&S.pre[0].rt.join()!='A,B,C,D'],['Press Load Factory Defaults and confirm.',()=>S.pre[0]&&(S.set.rt.join()=='A,B,C,D'||S.ld==1)],['Load Preset 1.',()=>S.ld==1]],'src']];
$('#task').innerHTML='<option value="-1">Choose a task</option>'+TASKS.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('');
function size(){const h=Math.ceil($('#w').getBoundingClientRect().height)+20;if(Math.abs(h-lh)>1){lh=h;parent.postMessage({sim:{h}},'*')}}
new ResizeObserver(size).observe($('#w'));setInterval(()=>{if(!window.__sent){draw();window.__sent=1}},1500);
window.__sim={go:x=>{if(x.includes(':')){const bad=x.split('|').some(q=>!A[q.split(':')[0]]);act(x);draw();return!bad}return go(x)},get S(){return S},act:a=>{act(a);draw()},TASKS};
draw()})();
