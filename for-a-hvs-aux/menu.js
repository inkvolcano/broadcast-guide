// Practice copy of the HVS-AUX panels. The working part is AUX() in panels.js; this file draws the chosen panel and passes on what you press.
const U={a:'https://for-a.com/products/hvs390hs/items/HVSAUX16A-D_32A_64A-E-E6R1.pdf',h:'https://centroaudiovisual.uspceu.com/manuales/HVS490_492OU_WOU_ROU-E-E4R1_MCS.pdf'},$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),pl=(n,u='a',t='page '+n)=>`<a href="${U[u]}#page=${n}" target="_blank" rel="noopener">${t}</a>`;
const R={},LC={g:'#9ae812',r:'#ff3a2c',o:'#ff9a20'};let id='a16',hold=0,tk=0,F={n:1};
const cur=()=>R[id]??=AUX(id);
$('#sel').innerHTML=Object.values(AUX_P).map(p=>`<option value="${p.id}">${p.n}</option>`).join('');
function build(){const r=cur(),p=r.p,W=p.W==430?480:p.W,z=Math.max(W<300?3.2:2.6,Math.min(W<300?4.6:2.6,($('#sc').clientWidth||900)/W)),X=x=>(x+W/2)*z,A=p.W==480,o=[];
 const el=(t,x,y,w,h,a,b='')=>`<${t} style="left:${X(x)}px;top:${y*z}px;width:${w*z}px;height:${h*z}px" ${a}>${b}</${t}>`,tx=(s,x,y,f=1)=>`<span style="left:${X(x)}px;top:${y*z}px;font-size:${f*2.5*z}px">${s}</span>`,B=(k,x,y,w,h,n,c='')=>el('button',x,y,w,h,`data-k="${k}" class="${c}" aria-label="${n}"`),st=(s,x,y,w)=>el('div',x,y,w,3.9,`class="st" style2`,`<b style="font-size:${2.3*z}px">${s}</b>`).replace(' style2','');
 $('#pn').style.cssText=`width:${W*z}px;height:${p.H*z}px`;$('#pn').className=A?'A':'';
 o.push(tx('FOR-A',W<300?-90:-191,5.8,1.6),tx('AUXILIARY UNIT&ensp;<b>'+p.n+'</b>',W<300?74:172,4.7));
 ['POWER','BUSY','LOCK'].forEach((s,i)=>{const [x,y]=p.led[i];o.push(tx(s,x,y-3.7),el('i',x,y,3.6,3.6,`data-l="${i}"`))});
 [['setup','SETUP',p.set],['reset','RESET',p.rst]].forEach(([k,s,[x,y]])=>o.push(tx(s,x,y-3.7),B(k,x,y,4.4,4.4,s,'hole')));
 if(p.strip){const T=W<300,x0=T?-59.4:-151,dx=T?18.5:16.95,bw=T?16:12.9,x2=T?x0:1,y1=p.strip[0],y2=p.strip[1]??y1;['AUX IP','NET MASK','SW IP','AUX ID'].forEach((s,i)=>o.push(st(s,x0+dx*i,y1,bw)));o.push(st('OCTET',x0+dx*5.5,y1,dx*3+bw),el('div',x2+dx*3.5,y2,dx*7+bw,3.9,'class="st"'));[128,64,32,16,8,4,2,1].forEach((n,i)=>o.push(st(n,x2+dx*i,y2,bw)))}
 p.keys.forEach((q,i)=>{if(q.dy)o.push(el('div',q.x,q.dy,12.6,9.6,'aria-hidden="true"',`<canvas data-c="${i}" width="${Math.round(25.2*z)}" height="${Math.round(19.2*z)}" style="width:${12.6*z}px;height:${9.6*z}px"></canvas>`));else o.push(tx(i+1,q.x,q.ny));o.push(B(i,q.x,q.y,q.w-.8,q.h-.8,''))});
 if(p.lk){const w=A?7.4:9.4,d=A?5.5:7.6;o.push(B('lk',...p.lk,w,w,'LOCK'),B('tk',...p.tk,w,w,p.tn),tx('LOCK',p.lk[0],p.lk[1]-d),tx(p.tn,p.tk[0],p.tk[1]-d))}
 if(p.inh)o.push(B('inh',...p.inh,9.4,9.4,'INHIBIT'),tx('INHIBIT',p.inh[0],p.inh[1]-7.6));
 if(p.knob)o.push(B('knob',p.knob[0],p.knob[1],11.6,11.6,'Rotary encoder, press','knob'));$('#pn').innerHTML=o.join('');
 $('#kn').innerHTML=p.knob?'<b>Rotary encoder</b><button data-k="left">↺ Turn left</button><button data-k="knob">Press</button><button data-k="right">Turn right ↻</button>':'';$('#kn').style.display=p.knob?'':'none';F.n=Math.min(F.n,p.all);form();draw()}
function draw(){const r=cur(),p=r.p,v=r.view(),off=tk%2,A=p.W==480,G=A?'#fff,#a6e22e 75%':'#fff,#5ddc3f 75%',B0=A?'#7f9a92':'#e4e8e8';
 v.led.forEach((c,i)=>{const e=document.querySelector(`[data-l="${i}"]`),q=c[1]=='*'&&off?'':LC[c[0]];e.style.cssText+=`;border-radius:50%;background:${q||'#2b2522'};box-shadow:${q?'0 0 8px '+q:'0 0 0 1px #0a080a'}`});
 v.k.forEach((o,i)=>{const b=document.querySelector(`[data-k="${i}"]`),on=o.on&&!(o.bl&&off);b.style.background=on?`radial-gradient(circle,${G})`:B0;b.style.filter=on?`brightness(${.6+v.hi*.05})`:'';b.setAttribute('aria-label',`Button ${i+1}${o.nm?': '+o.nm:o.t?': '+o.t.replace('\n',' '):''}${o.on?', lit':''}`);b.title=o.nm||'';
  const c=document.querySelector(`[data-c="${i}"]`);if(c)AUX_TXT(c.getContext('2d'),c.width,c.height,o.t,{c:o.dc,top:o.top,x:o.x})});
 for(const k of ['lk','tk','inh']){const b=document.querySelector(`#pn [data-k="${k}"]`);if(b)b.style.background=v.x[k]&&!(v.x[k]==2&&off)?'radial-gradient(circle,#fff,#5ddc3f 75%)':'#dfe3ea'}
 $('#msg').textContent=r.S.msg||'Buttons 1 to 8 select an AUX output, buttons 9 to 16 choose its picture.';$('#hl').innerHTML=r.S.held?'Held down: <b>INHIBIT</b>. Press it again to let go.':hold?'Your next press is a long press.':'';
 extra(v);parent!==window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{aux:{p:id,v,t:tk}}}},'*')}
// what shows under the panel: the state of the outputs, or in the SETUP menu the values
let last='';function extra(v){const r=cur(),S=r.S,q=S.setup,I=a=>a.join('.');let h;
 if(!q)h=`<h2>What the panel controls</h2><p>Selected bus: <b>${S.sel}</b>, shows <b>${r.sig(S.sel)}</b>. Router destination: <b>${S.rd}</b>, source <b>${S.rs[S.rd]||'SRC01'}</b>.${r.p.lcd?` Page <b>${S.pg}</b>.`:S.shift?' <b>SHIFT is on.</b>':''}</p>`;
 else{const c=q.ch?q.v:S.cfg;h=`<h2>SETUP menu</h2><p>AUX IP ${I(q.v.ip)}, netmask ${I(q.v.mask)}, gateway ${I(q.v.gw)}, switcher ${I(q.v.sw)}, AUX ID ${q.v.id[0]}${r.p.lcd?', FMT '+q.v.fmt:''}.${q.ch?' <b>Not stored yet.</b>':''}</p>`;
  if(!r.p.lcd)h+=`<div class="row"><button data-k="gate">Press AUX IP and NET MASK together</button></div>`;
  const l=v.lo2;if(l&&(l.L.length||l.save))h+=`<p>The manual names these values, but not the buttons for them (${pl(15)}). Press and hold a number, then turn the encoder.</p><div class="row">${l.L.map(g=>`<b>${g.n}</b>${g.v.map((x,o)=>`<button data-k="~${g.g}.${o}" aria-pressed="${g.o===o&&!!g.e}">${x}</button>`).join('')}`).join('')}${l.save?'<button data-k="cancl">CANCL</button><button data-k="save">SAVE</button>':''}</div>`}
 if(h!=last){last=h;const a=document.activeElement?.dataset?.k;$('#set').innerHTML=h;if(a&&/^[~gsc]/.test(a))document.querySelector(`#set [data-k="${a}"]`)?.focus()}}
function press(k,long=hold){const r=cur();if(k!==''&&!isNaN(+k))r.key(+k,long);else r.other(k,long);if(hold)setHold(0);draw()}
function setHold(v){hold=v;$('#t0').setAttribute('aria-pressed',!v);$('#t1').setAttribute('aria-pressed',!!v)}
// ---- menu of the switcher: SETUP > AUX UNIT > UNIT1, pages 2 to 4 of the HVS-490
function form(){const r=cur(),p=r.p,m=r.S.m,a=F.f?[F.f,F.t]:r.fn(F.n),fn=AUX_FN.find(x=>x[0]==a[0]),O=(L,v)=>L.map(x=>`<option${x==v?' selected':''}>${esc(x)}</option>`).join(''),S=(k,n,L,v)=>`<label>${n}<select data-f="${k}">${O(L,v)}</select></label>`;
 $('#asg').innerHTML=`<h2>Menu of the switcher: SETUP &gt; AUX UNIT &gt; UNIT1</h2><p>What the buttons do is set in the switcher. These are the settings of the HVS-490 (${pl(189,'h','its manual, page 189')}). Other switchers have their own lists.</p><div class="fm">${S('n','BUTTON SELECT',Array.from({length:p.all},(_,i)=>'BTN'+String(i+1).padStart(2,'0')),'BTN'+String(F.n).padStart(2,'0'))}${S('f','FUNCTION',AUX_FN.map(x=>x[0]),a[0])}${S('t','TARGET',fn[1],a[1])}</div><p>${esc(fn[2]||'The button does nothing.')}</p><div class="fm">${p.tn=='TAKE'?'':S('shift','SHIFT',['OFF','TOGGLE','PUSH'],m.shift)}${S('take','TAKE',['OFF','ON'],m.take)}${S('lockb','LOCK BUTTON',['DISABLE','ENABLE'],m.lockb)}${S('lockm','LOCK MODE',['LIT OFF','LIT ON'],m.lockm)}${S('hi','BRIGHTNESS HIGH',[5,6,7,8],m.hi)}${S('lo','BRIGHTNESS LOW',[1,2,3,4],m.lo)}</div>`}
function change(e){const k=e.dataset.f,r=cur(),v=e.value;if(k=='n'){F={n:+v.slice(3)};form();return}
 if(k=='f'||k=='t'){const f=k=='f'?v:$('[data-f=f]').value,t=k=='t'?v:AUX_FN.find(x=>x[0]==f)[1][0];r.set(F.n,f,t)}else{r.S.m[k]=k=='hi'||k=='lo'?+v:v;if(k=='shift')r.S.shift=0;if(k=='take')r.S.pend=null;if(k=='lockb'&&v=='DISABLE')r.S.lock=0;r.say(`${{shift:'SHIFT',take:'TAKE',lockb:'LOCK BUTTON',lockm:'LOCK MODE',hi:'BRIGHTNESS HIGH',lo:'BRIGHTNESS LOW'}[k]}: ${v}.`)}form();document.querySelector(`[data-f=${k}]`)?.focus();draw()}
function open(i){if(id!=i){id=i;F={n:1}}$('#sel').value=i;build()}
function go(t){const [i,a,x]=t.split('|');R[i]=AUX(i);id=i;F={n:+x||1};setHold(0);const r=cur(),S=r.S;
 if(a=='setup'){r.other('setup');const n={ip:0,mask:1,sw:2,id:3}[x];if(n!=null&&!r.p.lcd)r.key(n);if(x=='gw'&&!r.p.lcd)r.other('gate');if(i=='c16'&&x)r.key({ip:0,mask:0,gw:1,id:1,fmt:1,sw:2}[x])}
 if(a=='shift'){S.m.shift='TOGGLE';r.say('SHIFT is set to TOGGLE. Press SHIFT/TAKE for more buttons.')}
 if(a=='take'){S.m.take='ON';r.say('TAKE is ON. Press a button, then TAKE within 5 seconds.')}
 if(a=='lock')r.say('Choose “Press and hold” and press LOCK.');
 if(a=='inhibit')r.say('Choose “Press and hold” and press INHIBIT. Then press button 1.');
 if(a=='page')r.say('Turn the rotary encoder.');
 if(a=='router'){if(r.p.lcd)S.pg=3;else if(i!='a64'){r.set(1,'ROUTER DST','DST3');r.set(2,'ROUTER SRC','SRC05')}r.say(r.p.lcd?'Page 3: buttons 1 to 8 choose a destination, 9 to 16 a source.':i=='a64'?'Buttons 33 to 40 choose a destination, 41 to 48 a source.':'Example: button 1 is destination 3, button 2 is source 5.')}
 if(a=='one'){r.set(1,'AUX03','M/E1 PGM');r.say('Button 1 puts M/E1 PGM on AUX03. Press it.')}
 if(a=='two'){r.set(1,'AUX SELECT','AUX03');r.set(2,'AUX XPT','M/E1 PGM');r.say('Press button 1, then button 2: AUX03 shows M/E1 PGM.')}
 $('#sel').value=i;build();if(a=='menu')setTimeout(()=>$('#asg').scrollIntoView({block:'nearest'}),30)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='t0')return setHold(0),draw();if(b.id=='t1')return setHold(1),draw();if(b.dataset.k!=null)press(b.dataset.k)});
document.addEventListener('change',e=>{if(e.target.id=='sel')open(e.target.value);else if(e.target.dataset.f)change(e.target)});
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)return go(m.go);if(m.act){const [q,f]=m.act.split('@'),[a,b]=q.split('|');if(f){const P=cur().p,k=a=='hold'?b:a;if(/^(left|right|knob)$/.test(k)?!P.knob:k=='inh'?!P.inh:k=='tk'||k=='lk'?!P.lk&&P.id!='c16':0)open(f)}const c=cur().p.id=='c16'?{lk:17,tk:16}:{},K=k=>c[k]??k;if(a=='hold')press(K(b),1);else if(a!='key')press(K(a),0);else press(+b,0)}});
setInterval(()=>{tk++;if(cur().tick())draw()},500);addEventListener('resize',()=>{clearTimeout(open.t);open.t=setTimeout(build,150)});build();
