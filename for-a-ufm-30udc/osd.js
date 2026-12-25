// The menu on the monitor at OSD OUT, with the four buttons of the card. MN: menus {id:{n,p,x,it:[{k|ro|do,n,x}]}}, first the order of the main menu.
let TAB='osd',MSG='',ON=0,CU=0,ED=0,CF=0,AT=null;const T={};
const say=m=>{MSG=m;draw()};
const rows=()=>TAB=='osd'?[...ORD,...(CF?['config']:[])].map(i=>({n:MN[i].n,to:i})):MN[TAB].it;
const go=t=>{if(!T[t])return;TAB=t;ED=0;AT=null;CU=0;if(!t.startsWith('w-')){ON=1;if(t=='config')CF=1}MSG='';draw()};
const isW=()=>TAB.startsWith('w-');
const KEY={
 menu(){if(isW()){TAB='osd';ON=0}if(!ON){ON=1;TAB='osd';CU=0;ED=0;return say('')}if(ED){ED=0;AT=null;return say('')}if(TAB=='osd'){ON=0;CF=0;return say('The menu is closed.')}const o=TAB;TAB='osd';CU=Math.max(0,rows().findIndex(r=>r.to==o));say('')},
 select(){if(!need())return;const r=rows()[CU];if(r.to){TAB=r.to;CU=0;return say('')}if(r.ro)return say('This page only shows information. There is nothing to change.');if(!ED){ED=1;AT=r.k?v(r.k):null;return say(r.k?'Change the value with UP and DOWN, then press SELECT.':'Press SELECT again to do it, or MENU OSD to cancel.')}ED=0;if(r.k){const c=v(r.k)!=AT;AT=null;return say(c?r.n+' is now '+unit(r.k)+'. Wait 5 seconds before you turn the power off.':'')}r.do()},
 up(){mv(-1)},down(){mv(1)},
 both(){if(!need())return;const r=rows()[CU];if(!ED||!r.k)return say('First put the cursor on a value with SELECT.');set(r.k,P[r.k].d);say('Back to the default value.')},
 conf(){if(isW()||ON){TAB='osd';ON=0}ON=1;CF=1;ED=0;TAB='osd';CU=0;say('Configuration is now at the bottom of the menu.')}};
const need=()=>{if(isW()){TAB='osd';ON=0}if(ON)return 1;say('The menu is closed. Press MENU OSD first.');return 0};
const unit=k=>P[k].o?v(k):num(k,v(k))+(P[k].ou||'');
const mv=n=>{if(!need())return;if(ED){const k=rows()[CU].k;if(!k)return;const p=P[k];if(p.o){const L=p.o.filter(q=>q!='-');set(k,L[(Math.max(0,L.indexOf(v(k)))+n+L.length)%L.length])}else set(k,v(k)-n*p.st)}else{const m=rows().length;CU=(CU+n+m)%m}say('')};
const osdText=()=>{if(!ON)return `<p>${VIEW()}</p>`;const L=rows(),nav=TAB!='osd';let i=CU;const top=Math.max(0,i-9);return `<div class="tx"><div>&lt;${nav?MN[TAB].t||MN[TAB].n:'Menu'}&gt;</div>${L.slice(top,top+11).map((r,j)=>{j+=top;const val=r.k?unit(r.k):r.ro?r.ro():r.do&&(j==CU||r.on)&&(ED||r.on)?r.w||'Press Select':'';return `<div><span${j==CU&&!ED&&!r.ro?' class="cu"':''}>${esc(r.n)}</span><span${j==CU&&ED?' class="cu"':''}>${esc(val)}</span></div>`}).join('')}</div>`};
const X=k=>S['x.'+k]??SIG.find(s=>s[0]==k)[3];
const post=()=>parent!=window&&parent.postMessage({sim:{h:document.body.scrollHeight+4,state:{ufm:LED()}}},'*');
function draw(){const t=T[TAB],w=isW(),a=document.activeElement,D=a&&a.dataset||{},fk=['k','nk','sk','ix','a','t','up','unity','x','c'].map(q=>D[q]&&`[data-${q}="${D[q]}"]${a.type=='radio'?`[value="${a.value}"]`:''}`).find(Boolean),sx=$('#sc')?$('#sc').scrollLeft:0;
 $('#mode').innerHTML=`<button data-t="osd" aria-pressed="${!w}">Menu on the monitor</button><button data-t="w-${WEB.tabs[0][0]}" aria-pressed="${w}">Pages in the browser</button>`;
 $('#v').innerHTML=w?(X('ctl')=='No'?'<div class="bx"><p>These pages come from the control card UFM-30CTL. Choose it below at Signals.</p></div>':`<div id="sc" tabindex="-1">${webPage(TAB.slice(2))}</div>`):`<div id="os"><div class="mon" role="img" aria-label="Monitor at OSD OUT">${osdText()}</div><div class="kb"><button data-a="key|menu">MENU OSD</button><button data-a="key|select">SELECT</button><button data-a="key|up">UP</button><button data-a="key|down">DOWN</button><button class="wd" data-a="key|both">UP and DOWN together</button><button class="wd" data-a="key|conf">Hold DOWN 10 seconds, then MENU OSD</button></div></div>`;
 $('#msg').textContent=MSG;const cur=w?0:ON&&TAB!='osd'&&rows()[CU].n,man=(q,p)=>`<a href="${MAN[q][0]}#page=${p+MAN[q][1]}" target="_blank" rel="noopener">${MAN[q][2]}, page ${p}</a>`;
 const L=w?t.n():TAB=='osd'?ORD.map(i=>[MN[i].n,MN[i].x]):MN[TAB].it.map(r=>[r.n,typeof r.x=='function'?r.x():r.x||(r.k&&P[r.k].x)]);
 $('#nt').innerHTML=`<h2>${t.t}</h2><p>${t.x} ${man(w?'w':'m',t.p)}</p><dl>${L.map(([a,b])=>`<dt${a===cur?' class="on"':''}>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
 $('#ex').innerHTML=EXTRA(TAB);
 $('#op').innerHTML=SIG.map(([k,l,o])=>`<label>${l}<select data-x="${k}">${o.map(q=>`<option${q==X(k)?' selected':''}>${q}</option>`).join('')}</select></label>`).join('');
 if($('#sc'))$('#sc').scrollLeft=sx;if(fk){const e=$(fk);e&&e.focus({preventScroll:true})}post()}
ACT.key=k=>KEY[k]();
const boot=()=>{T.osd={t:'Main menu',x:'Move the cursor with UP and DOWN and open a line with SELECT.',p:MP};for(const i in MN)T[i]={t:MN[i].n,x:MN[i].x,p:MN[i].p};draw()};
addEventListener('resize',post);
