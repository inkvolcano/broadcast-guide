// The front of the card: 8-character display, up and down switch, knob and UNITY button. MENU() in the data file gives the categories and lines.
let TAB='sys',MSG='',CAT='sys',IT=0,ED=0,VAL,NEW,OFF=0,SCR='',SP=0,TM=0;const T={},LIST={};
const say=m=>{MSG=m;draw()};
const isW=()=>TAB.startsWith('w-'),cats=()=>MENU(),cat=()=>{const L=cats();return L.find(c=>c.id==CAT)||L[0]};
// rows of a category: its name first, then its lines
const rows=()=>{const c=cat();return c.s?[{cat:1,n:c.n,s:c.s,no:c.no,x:c.x},...c.it]:c.it},cur=()=>rows()[Math.min(IT,rows().length-1)];
const unit=(k,x=v(k))=>P[k].o?x:num(k,x)+(P[k].ou||'');
const txt=()=>{if(SCR)return SCR.slice(SP,SP+8);if(OFF)return 'UFM30DCC';const r=cur();return String(ED?r.k?unit(r.k,VAL):r.ro():r.s).slice(0,8)};
const scroll=(t,f)=>{clearInterval(TM);SCR=t.padEnd(8);SP=0;if(t.length>8)SCR+='  ';TM=setInterval(()=>{SP++;if(SP+8>SCR.length){clearInterval(TM);SCR='';f&&f();return draw()}draw(1)},t.length>8?190:1200)};
const quiet=()=>{clearInterval(TM);SCR=''};
const why=r=>(cat().by&&cat().by())||(r.no2&&r.no2())||'';
const wake=()=>{quiet();if(isW())TAB=cat().id;if(v('lk')=='Lock'){scroll('Lock');say('The front is locked. Hold the knob for 2 seconds to unlock it.');return 0}if(OFF){OFF=0;IT=0}return 1};
const opts=r=>P[r.k].o.filter(q=>q!=r.hide);
const turn=n=>{if(!wake())return;const r=cur();if(ED){if(!r.k)return say('This line only shows information. Press the knob to go back.');const p=P[r.k];if(p.o){const L=opts(r);VAL=L[Math.min(L.length-1,Math.max(0,L.indexOf(VAL)+n))]}else VAL=+Math.min(p.b,Math.max(p.a,VAL+n*p.st)).toFixed(p.dp);NEW=VAL;return say(r.un?'Press UNITY to do it.':VAL===v(r.k)?'':'Press the knob to use this value.')}IT=Math.min(rows().length-1,Math.max(0,IT+n));say('')};
const move=n=>{if(!wake())return;const r=cur();if(ED&&r.k&&NEW!==undefined){VAL=n<0?v(r.k):NEW;return say(n<0?'The old value is back. Move the switch down to see your new value again.':'This is your new value again. Press the knob to use it.')}ED=0;const L=cats(),i=L.findIndex(c=>c.id==cat().id);CAT=L[Math.min(L.length-1,Math.max(0,i+n))].id;TAB=CAT;IT=0;say('')};
const KEY={cw(){turn(1)},ccw(){turn(-1)},cw9(){turn(10)},ccw9(){turn(-10)},up(){move(-1)},down(){move(1)},
 push(){if(!wake())return;const r=cur();if(r.cat)return say('This is the name of a group. Turn the knob, or press UNITY, to see what is in it.');
  if(!ED){const w=why(r);if(w){scroll(w);return say(w+'.')}ED=1;if(r.k){VAL=v(r.k);if(r.hide&&!opts(r).includes(VAL))VAL=opts(r)[0];NEW=undefined}return say(r.un?'Turn the knob to choose, then press UNITY.':r.k?'Turn the knob to change the value. Press it to use the value.':'')}
  ED=0;if(!r.k)return say('');const c=VAL!==v(r.k);NEW=undefined;if(c)set(r.k,VAL);if(c&&r.k=='cc')return say('You now change color corrector '+VAL.slice(-1)+'.');say(c&&!r.un?r.n+' is now '+unit(r.k)+'. Wait 3 seconds before you turn the power off.':'')},
 unity(){if(!wake())return;const r=cur();if(r.cat){const t=`${r.no} ${r.n}`;scroll(t,()=>{IT=1});return say('The full name scrolls by. Then the first line of the group comes.')}
  if(!r.k)return say('There is no default here. This line only shows information.');const w=why(r);if(w){scroll(w);return say(w+'.')}
  if(r.un){if(!ED)return say('First press the knob and choose an event.');set(r.k,VAL);const m=r.k=='el'?evL(VAL):evS(VAL);ED=0;return say(m)}
  set(r.k,P[r.k].d);VAL=P[r.k].d;NEW=undefined;say(r.n+' is back at the default: '+unit(r.k)+'.')},
 hold(){quiet();if(isW())TAB=cat().id;if(v('lk')!='Lock')return say('The front is not locked.');set('lk','Operate');ED=0;say('The front is unlocked.')},
 power(){quiet();if(isW())TAB=cat().id;OFF=1;ED=0;CAT=cats()[0].id;TAB=CAT;IT=0;const s=v('su'),a=v('au')=='Enable';say('After power on, the display shows UFM30DCC. '+(a?evL('VID FRMT'):s=='Last Set'?'The last settings are back.':evL(s)))}};
const reset=()=>{quiet();ED=0;IT=0;const L=cats();if(!L.some(c=>c.id==CAT))CAT=L[0].id;if(!isW())TAB=CAT};
const go=t=>{let k=0;if(t.includes('/'))[t,k]=t.split('/');if(!T[t])return;quiet();MSG='';ED=0;OFF=0;if(t.startsWith('w-')){TAB=t;return draw()}if(t=='sel'&&mode()!='Dual'){S['x.two']='Installed';set('op','Dual')}if(!cats().some(c=>c.id==t))S['x.ctl']='Web browser';if(k=='src')set('op','Single');if(k=='od'&&mode()=='Link')set('op','Dual');CAT=TAB=t;IT=k?Math.max(0,rows().findIndex(r=>r.k==k)):0;draw()};
const post=()=>parent!=window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{ufm:{txt:txt(),in:inOK()?1:0}}}},'*');
const dsp=()=>`<div class="dsp${ED?' bl':''}" role="img" aria-label="Display: ${esc(txt())}">${txt().padEnd(8).split('').map(c=>`<b>${c==' '?'&nbsp;':esc(c)}</b>`).join('')}</div>`;
function draw(q){if(q&&$('.dsp')){$('.dsp').outerHTML=dsp();return post()}
 // the menu can get shorter when the mode changes
 if(!cats().some(c=>c.id==CAT)){CAT=cats()[0].id;IT=0;if(!isW())TAB=CAT}IT=Math.min(IT,rows().length-1);
 const w=isW(),t=T[TAB],a=document.activeElement,D=a&&a.dataset||{},fk=['k','nk','sk','ix','a','t','up','unity','x','c'].map(q=>D[q]&&`[data-${q}="${D[q]}"]${a.type=='radio'?`[value="${a.value}"]`:''}`).find(Boolean),sx=$('#sc')?$('#sc').scrollLeft:0,r=cur(),c=cat();
 $('#mode').innerHTML=`<button data-t="${CAT}" aria-pressed="${!w}">Front of the card</button><button data-t="w-${WEB.tabs[0][3]?WEB.tabs[0][3][0]:WEB.tabs[0][0]}" aria-pressed="${w}">Pages in the browser</button>`;
 $('#v').innerHTML=w?(web()?`<div id="sc" tabindex="-1">${webPage(TAB.slice(2))}</div>`:'<div class="bx"><p>These pages only work when the card is set to the web browser. Choose it below at Signals and options.</p></div>'):`<div class="fp"><div class="lg2"><span><i class="${inOK()?'on':''}"></i>INPUT</span><span><i class="on"></i>POWER</span></div><div class="sw"><button data-a="key|up" aria-label="Switch up">▲</button><button data-a="key|down" aria-label="Switch down">▼</button></div>${dsp()}<div class="kn"><button data-a="key|ccw" aria-label="Turn the knob left">↺ Turn</button><button data-a="key|cw" aria-label="Turn the knob right">Turn ↻</button><button data-a="key|ccw9">↺ 10 steps</button><button data-a="key|cw9">10 steps ↻</button><button class="w" data-a="key|push">Press the knob</button></div><button data-a="key|unity">UNITY</button></div><p class="full"><b>${OFF?'After power on':esc((r.no?r.no+' ':'')+r.n)}</b>${OFF?'':' '+(r.cat?r.x:r.x||P[r.k].x)}</p><div class="bar" style="margin-top:8px"><button data-a="key|hold">Hold the knob 2 seconds</button><button data-a="key|power">Turn the power off and on</button></div>`;
 $('#msg').textContent=MSG;const man=(q,p)=>`<a href="${MAN[q][0]}#page=${p+MAN[q][1]}" target="_blank" rel="noopener">${MAN[q][2]}, page ${p}</a>`;
 const L=w?t.n():c.it.map(i=>[i.n,i.x||P[i.k].x,i.s]);
 $('#nt').innerHTML=`<h2>${w?t.t:c.n}</h2><p>${w?t.x:c.x} ${man(w?'w':'m',w?t.p:c.p)}</p><dl>${L.map(([a,b,s])=>`<dt${!w&&!r.cat&&a===r.n?' class="on"':''}>${a}${s?`<br><code>${esc(s)}</code>`:''}</dt><dd>${b}</dd>`).join('')}</dl>`;
 $('#ex').innerHTML='';
 $('#op').innerHTML=SIG.map(([k,l,o])=>`<label>${l}<select data-x="${k}">${o.map(q=>`<option${q==X(k)?' selected':''}>${q}</option>`).join('')}</select></label>`).join('');
 if($('#sc'))$('#sc').scrollLeft=sx;if(fk){const e=$(fk);e&&e.focus({preventScroll:true})}post()}
ACT.key=k=>KEY[k]();
const boot=()=>{for(const i in T_)T['w-'+i]=T_[i];for(const i of IDS)T[i]={};OFF=1;CAT=TAB=cats()[0].id;draw()};
addEventListener('resize',post);
