/* Practice menu of the AW-UB10 and AW-UB50: main tabs, sub tabs, lines, setting list (AW-UB10 manual p. 40-43, AW-UB50 manual p. 41-44). */
window.UB_SIM=m=>{
 const M=UB_MENU(m),$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),pg=p=>'Manual page '+p+'.';
 const val=new Map,flat=new Map,COL=['#ff3b1f','#ff3b1f','#1f7bff','#d9d9d9','#d9d9d9','#3fc46b'],ROWS=8;
 M.forEach(t=>t.subs.forEach(s=>(function w(L){L.forEach(i=>{if(!flat.has(i.n))flat.set(i.n,i);i.kids&&w(i.kids)})})(s.items)));
 /* lines that the manual says are linked keep one value */
 const LINK={'HLG View Assist (HDMI)':'HDMI','HLG View Assist (SDI)':'SDI'},key=i=>LINK[i.n]||(/^(Headphone Volume|Anamorphic Desqueeze Display|LUT View Assist)/.test(i.n)?i.n:i);
 const raw=n=>{const i=flat.get(n);return val.get(key(i))??i.def},opts=i=>i.dyn?i.dyn(raw):i.opts||[];
 const get=i=>{const v=val.get(key(i));if(i.dyn||i.ddyn){const o=opts(i),d=i.ddyn?i.ddyn(raw):i.def;if(v!=null&&o.includes(v))return v;return o.includes(d)?d:''}return v??i.def??''};
 let on=1,lv=0,T=1,S=0,path=[],c=0,pop=null,msg='',mode='Creative Video Mode';
 const mains=()=>T==5?[5]:[0,1,2,3,4],sub=()=>M[T].subs[S],list=()=>path.length?path.at(-1).it.kids:sub().items,cur=()=>list()[c];
 const lock=i=>{const g=raw,n=i.n,f=g('System Frequency').slice(0,2);
  if(n=='Rec. File Format'&&f=='24')return ['MOV','At 24.00Hz it is always MOV.'];
  if(n=='SDI Output Resolution'&&f=='24')return ['1080PsF','At 24.00Hz it is always 1080PsF.'];
  if(n=='Time Code Mode'&&f!='59')return ['NDF','It is always NDF at 50 Hz and 24 Hz.'];
  if(n=='Variable Frame Rate'&&get(flat.get('Rec. File Format'))!='MOV'&&f!='24')return [null,'Set Rec. File Format to MOV first.'];
  if(n=='HDMI Recording Control'&&g('HDMI Time Code Output')!='ON')return [null,'Set HDMI Time Code Output to ON first (Video, Image Format, Time Code).'];
  if(n=='SDI Recording Control'&&g('SDI Time Code Output')!='ON')return [null,'Set SDI Time Code Output to ON first (Video, Image Format, Time Code).'];
  if(n=='Sound Rec Level Disp.'&&g('Sound Rec Level Limiter')=='OFF')return ['ON','It is always ON while Sound Rec Level Limiter is OFF.'];
  if(n=='Streaming Function'&&f=='24')return [null,'Streaming does not work at 24.00Hz.'];
  if(n=='Port'&&g('Mode')!='Listener')return [null,'Only with Mode at Listener.'];
  if((n=='Stream ID'||n=='Streaming Receiver URL'&&path.at(-1)?.it.n=='SRT Setting')&&g('Mode')=='Listener')return [null,'Only with Mode at Client(Caller).'];
  if(n=='Discovery Server Address'&&g('Use Discovery Server')!='ON')return [null,'Set Use Discovery Server to ON first.'];
  if(n=='Synchro Scan'&&!/[SM]/.test(g('Exposure Mode')))return [null,'Set Exposure Mode to S or M first.'];
  if(n=='Master Pedestal Level'&&/^V-Log/.test(g('Photo Style')))return [null,'Not available with '+g('Photo Style')+'.'];
  return null};
 const show=i=>{const k=lock(i);return i.mode?(mode==i.n?'●':''):i.kids&&!i.opts?'':(k&&k[0])||get(i)};
 const I={cam:'<path d="M3 13h9v6H3zM12 15l4-2v6l-4-2z"/><circle cx="6" cy="10" r="2"/><circle cx="10.500" cy="10" r="2"/>',video:'<path d="M3 11h12v8H3zM15 13l6-3v10l-6-3z"/><circle cx="6.500" cy="7.500" r="3"/><circle cx="12.500" cy="7.500" r="3"/>',gear:'<path d="M12 4l1 3 3-1 1 3 3 1-1.500 2.500 1.500 2.500-3 1-1 3-3-1-1 3-1-3-3 1-1-3-3-1 1.500-2.500L4 10l3-1 1-3 3 1z"/><circle cx="12" cy="12.500" r="2.600" fill="#000"/>',spanner:'<path d="M4 18l8-8a5 5 0 016-6l-3 3 2 2 3-3a5 5 0 01-6 6l-8 8z"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 20c0-9 16-9 16 0z"/>',play:'<path d="M4 5h16v14H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8l6 4-6 4z"/>'};
 const svg=k=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${I[k]}</svg>`;
 const short=n=>n.replace(/ \/ (Display|Others)/,'').replace('Image Quality','Quality').replace('Image Format','Format').replace('Monitor','Display').replace('Add','Info').replace('Info/Delete Info.','Info').replace(' My Menu','').replace('Playback Mode','Mode').replace('My Menu','');
 const fit=(s,n)=>String(s).length>n?' class="t"':'';
 function draw(){let h='',say=msg;const L=on?list():[],i=on&&lv>1?cur():null,col=COL[T];
  if(!on)h='<p class="off">Picture from the camera. Press MENU/SET to open the menu.</p>';
  else{const p=Math.floor(c/ROWS)*ROWS,ttl=path.length?path.at(-1).it.n:sub().n;
   h=`<div class="mt">${mains().map(k=>`<button data-m="${k}" class="${k==T?'s':''}${lv==0&&k==T?' f':''}" style="--c:${COL[k]}" aria-label="${M[k].n}">${svg(M[k].icon)}</button>`).join('')}</div><div class="st" style="--c:${col}">${M[T].subs.map((s,k)=>`<button data-s="${k}" class="${k==S?'s':''}${lv==1&&k==S?' f':''}" aria-label="${esc(s.n)}">${esc(short(s.n))}</button>`).join('')}</div>
   <div class="ls" style="--c:${col}"><h1>${esc(ttl)}</h1><ol>${L.slice(p,p+ROWS).map((x,j)=>`<li data-i="${p+j}" class="${lv>1&&p+j==c?'c':''}${lock(x)?' g':''}"><span${fit(x.n,25)}>${esc(x.n)}</span><span${fit(show(x),9)}>${x.kids&&!x.opts?'›':esc(show(x))}</span></li>`).join('')||'<li class="n">Empty until you add items with Edit My Menu, Add.</li>'}</ol>${path.length?'<small>↩</small>':''}
   ${pop?`<div class="pp"><b>${esc(i.n)}</b><ul>${(a=>pop.o.slice(a,a+6).map((x,j)=>`<li data-v="${a+j}" class="${a+j==pop.k?'c':''}"><span${fit(x,18)}>${esc(x)}</span></li>`).join(''))(Math.max(0,Math.min(pop.o.length-6,pop.k-2)))}</ul></div>`:''}</div>`;
   if(!say)say=pop?'Choose with ▲ and ▼ or the dial, then press MENU/SET.':i?i.what+(i.note?' '+i.note:'')+(lock(i)?' Greyed out: '+lock(i)[1]:'')+' '+pg(i.p):lv==1?`${sub().n}. Press ▶ to go to its lines.`:M[T].what+' Press ▶ to go on.'}
  $('#scr').innerHTML=h;$('#say').textContent=say;msg='';
  parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on:!!on,title:on?[M[T].n,sub().n,...path.map(x=>x.it.n)].join(' / '):'',lines:L.map((x,k)=>[lv>1&&k==c,x.n,show(x)])}}},'*')}
 const enter=()=>{const i=cur();if(!i)return;const k=lock(i);if(i.mode){mode=i.n;msg=i.n+' is now active.';return}if(k){msg='This item cannot be set now. '+k[1]+' '+pg(i.p);return}
   if(i.kids&&!i.opts){path.push({it:i,c});c=0;return}const o=i.kids?[...opts(i),'SET']:opts(i);if(o.length<2){msg=(i.note?i.note+' ':'')+(o.length?'Only this value is documented. ':'This opens a screen of its own. The manual describes it in words, so there is no copy here. ')+pg(i.p);return}
   if(i.def==''&&!get(i)&&!i.dyn&&/^(Card Format|File Number Reset|Load Custom|Save to|Delete|Copy Dir|Read LUT|Protect|Rating|Firmware|Online|LAN Function Lock|Create)/.test(i.n)){pop={o,k:0,a:1}}else pop={o,k:Math.max(0,o.indexOf(get(i)))}},
  ok=()=>{const i=cur(),v=pop.o[pop.k];if(i.kids&&v=='SET'){pop=null;path.push({it:i,c});c=0;return}if(!pop.a)val.set(key(i),v);msg=pop.a?`On the camera this carries out ${i.n}: ${v}. Nothing happens in this practice menu.`:`${i.n} is now ${v}.`+(i.n=='System Frequency'||i.n=='IP Address Setting'?' On the camera, switch it off and on now.':i.n=='HDMI RAW Data Output'&&v=='ON'?' The menu now leaves HDMI; use an SDI monitor or LUMIX Tether.':'');pop=null},
  back=()=>{if(pop)pop=null;else if(path.length)c=path.pop().c;else if(lv>0)lv--;else on=0};
 function act(a){
  if(!on){if(a=='set'){on=1;lv=0;T=T==5?1:T;S=c=0;path=[]}else if(a=='play'){on=1;lv=0;T=5;S=c=0;path=[]}return draw()}
  if(a=='play'){on=1;pop=null;path=[];lv=S=c=0;T=T==5?1:5;return draw()}
  if(a=='off'){on=0;pop=null;return draw()}
  if(a=='q'){pop=null;path=[];lv=0;c=0;return draw()}
  const d={up:-1,left2:-1,down:1,right2:1}[a];
  if(d){if(pop)pop.k=Math.max(0,Math.min(pop.o.length-1,pop.k+d));else if(lv==0){const q=mains(),k=q.indexOf(T)+d;if(q[k]!=null){T=q[k];S=c=0}}else if(lv==1){if(M[T].subs[S+d]){S+=d;c=0}}else if(list()[c+d])c+=d;else if(!path.length&&M[T].subs[S+d]){S+=d;c=d>0?0:Math.max(0,sub().items.length-1)}}
  else if(a=='set'||a=='right'){if(pop){if(a=='set')ok()}else if(lv<2){lv++;c=0}else enter()}
  else if(a=='left'||a=='back')back();
  draw()}
 function go(x){const [t,s,...r]=x.split('.').map(Number);if(!M[t]?.subs[s])return;on=1;pop=null;T=t;S=s;lv=2;path=[];c=r[0]||0;for(const k of r.slice(1)){path.push({it:cur(),c});c=k}draw()}
 document.addEventListener('click',e=>{const b=e.target.closest('button,li');if(!b)return;const d=b.dataset;if(d.a)act(d.a);else if(d.m){if(pop)pop=null;T=+d.m;S=c=0;path=[];lv=0;draw()}else if(d.s){pop=null;S=+d.s;c=0;path=[];lv=1;draw()}else if(d.v){pop.k=+d.v;act('set')}else if(d.i&&!pop){lv=2;const k=+d.i;c=k;enter();draw()}});
 $('#scr').addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:'back',q:'q'}[e.key];if(a&&(e.target==$('#scr')||a!='set')){e.preventDefault();act(a);$('#scr').focus()}});
 addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});
 window.__sim={act,go,M,get,draw};addEventListener('resize',draw);document.fonts?.ready.then(draw);draw()};
