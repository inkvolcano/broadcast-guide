/* Menu of the Sennheiser evolution wireless G4 devices: one state machine, used by all receivers and transmitters of the series.
   G4({tree,v,homes,...}) ; every item of the tree: {n,k,p,what,use,opts,warn, vals|text|preset|tune|flow|sub|exit|none}. Pages are PDF pages of the ew G4 manual v1.2. */
const G4M={url:'https://assets.sennheiser.com/download/assets/ew-g4_instruction_manual_05_2026_en.pdf/e2588810e7b611f08cbd2a34179bc91d',
 man:{name:'Manual: ew G4, for ew 100, ew 300-500, ew 100 P and ew 500 P (PDF)',date:'version 1.2, May 2026',size:'18 MB',note:'This is the manual that Sennheiser links on its product pages. One manual covers the whole series; the page links open the pages for this device.'}};
const g4Spec=(n,url)=>({n:'Product specification '+n+', with the dimension drawing',url:'https://assets.sennheiser.com/download/assets/'+url});
const G4AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 -';
function G4(C){
 const D={C},ONOFF=['Inactive','Active'];let on,v,st,h,path,i,e,sg,msg,lock,dlg,mute,rf,t0;
 const it=()=>list()[i],list=()=>path.length?path.at(-1).sub:C.tree,title=()=>path.length?path.at(-1).t||path.at(-1).n:'Menu';
 const reset=()=>{v=JSON.parse(JSON.stringify(C.v));on=true;st='home';h=0;path=[];i=0;msg=null;lock=false;dlg=null;mute=false;rf=true};reset();
 const vals=m=>m.vals=='onoff'?ONOFF:m.vals,fmt=(m,x)=>m.fmt?m.fmt(x):String(x),freq=(b,c)=>v.f[b+'.'+c]||'';
 const ch=(b,c)=>b+'.'+String(c).padStart(2,' '),home=()=>{st='home';path=[];i=0;if(v.lock=='Active'&&!lock){lock=true;msg='Auto Lock is on, so the device locks itself about 10 seconds after you stop.'}};
 const store=(m,t)=>{const pre=m.store||m.n;st='stored';dlg={n:pre,p:m.p};msg=t||null};
 const go=()=>{const m=it();if(m.act){st=m.act;return}if(m.exit){if(path.length){const q=path.pop();i=(path.length?path.at(-1).sub:C.tree).indexOf(q)}else home();return}
  if(m.sub){path.push(m);i=m.first||0;return}sg=0;e=m.vals||m.text?v[m.k]:m.preset?[v.b,v.c]:m.tune?[v.tb,v.tc,v.tf]:null;st=m.none&&!m.vals?'none':'edit';if(m.flow)e={s:0,b:m.bank,c:m.chan}};
 D.act=a=>{msg=null;const m=it();
  if(a=='power'){if(!on){if(C.escOnPower){msg='Hold ON/OFF to switch it on.';return}on=true;home();return}if(C.escOnPower){if(['menu','edit','stored','none','sync','rfq'].includes(st)){a='esc'}else{if(st!='home'){home();return}if(lock&&C.power!='home'){msg='The device is locked. Press SET first.';return}if(C.power=='home'){h=(h+1)%C.homes.length;return}st='rfq';return}}else{if(st=='home'){if(lock){msg='The device is locked. Press '+(C.btn?'SET':'the jog dial')+' first.';return}st='rx';return}msg='Go to the home screen first, then press STANDBY to mute the output.';return}}
  if(a=='hold'){if(on&&lock&&!C.lockOff){msg='The device is locked. Unlock it first.';return}on=!on;lock=false;if(on)home();return}
  if(!on){if(a=='mute')mute=!mute;return}
  if(C.act&&C.act(a,D,{get v(){return v},say:t=>msg=t,get st(){return st},set st(x){st=x},get mute(){return mute},set mute(x){mute=x},get rf(){return rf},set rf(x){rf=x},get h(){return h},set h(x){h=x},get lock(){return lock}}))return;
  if(a=='home'){if(lock)st='home';else home();return}
  if(a=='sync'&&C.sync){if(st=='edit'&&m.flow&&e.s==2)v.b=e.b,v.c=e.c;st='sync';return}
  if(a=='tx'){st='syncok';return}
  if(st=='sync'){if(a=='esc')st='syncx';return}if(st=='syncok'||st=='syncx'){home();return}
  if(st=='rx'){if(a=='set'){mute=!mute;home();msg=mute?'The output is muted.':'The output is no longer muted.'}else home();return}
  if(st=='rfq'){if(a=='set'){rf=!rf;home();msg=rf?'The radio signal is on again.':'The radio signal is off.'}else home();return}
  if(lock){if(a=='esc'){st='home';return}if(st=='home'){if(a=='set'||!C.lcd&&!C.btn)st='lk1'}else if(st=='lk1'){if(a!='set'||!C.lcd&&!C.btn)st='lk2'}else if(a=='set'){lock=false;st='home';msg='Unlocked for now.'}return}
  if(st=='stored'){st='menu';dlg=null;return}
  const d=a=='down'?1:-1,up=-d;
  if(a=='set2'){if(st=='menu'&&m.tune){go();sg=2;return}msg='Holding SET only does something on the Tune item.';return}
  if(st=='home'){if(a=='set'){st='menu';i=C.first||0;path=[]}else if(a!='esc'){if(C.homeTurn&&C.homeTurn(a,v,t=>msg=t))return;h=(h+d+C.homes.length)%C.homes.length}return}
  if(st=='none'){st='menu';return}
  if(st=='menu'){if(a=='esc'){if(path.length){const q=path.pop();i=list().indexOf(q)}else home();return}if(a=='set'){go();return}i=(i+d+list().length)%list().length;return}
  /* editing */
  if(a=='esc'){st='menu';return}
  if(m.vals){const V=vals(m);if(a=='set'){if(m.box&&!sg){sg=1;return}if(m.k=='reset'){if(e=='Yes'){const k=v,mu=mute;reset();for(const x of C.keep||[])v[x]=k[x];mute=mu;store({n:m.store||m.n,p:m.p},C.resetNote)}else st='menu';return}v[m.k]=e;store(m);return}
   if(sg&&m.box){v[m.k+'_s']=!v[m.k+'_s'];return}const j=V.indexOf(e);let n=j+(m.rev?-up:up);if(m.wrap)n=(n+V.length)%V.length;if(V[n]!=null)e=V[n];else msg=m.end||'This is the end of the range.';return}
  if(m.text){if(a=='set'){sg++;if(sg>=m.max){v[m.k]=e.trimEnd();store(m)}else if(sg>=e.length)e=e.padEnd(sg+1);return}const q=G4AB.indexOf(e[sg]??' '),n=G4AB[(q+d+G4AB.length)%G4AB.length];e=e.slice(0,sg)+n+e.slice(sg+1);return}
  if(m.preset){const B=C.banks;if(a=='set'){if(!sg){sg=1;return}[v.b,v.c]=e;store(m,'Remember to synchronize the transmitter.');return}
   if(!sg)e=[B[(B.indexOf(e[0])+up+B.length)%B.length],e[1]];else e=[e[0],(e[1]-1+up+C.chans)%C.chans+1];if(!freq(e[0],e[1]))msg='The frequency of this preset is in a separate frequency table, not in the manual.';return}
  if(m.tune){if(a=='set'){if(sg==2&&C.uBanks>1){sg=3;return}if(sg>=2){sg=0;return}if(!sg){sg=1;return}v.tb=e[0];v.tc=e[1];v.tf=e[2];v.b=e[0];v.c=e[1];v.f[e[0]+'.'+e[1]]=e[2];store({n:m.store||m.n,p:m.p},'Remember to synchronize the transmitter.');return}
   if(sg==2&&C.uBanks>1){const q=+e[0][1];e=['U'+((q-1+up+C.uBanks)%C.uBanks+1),e[1],e[2]];return}if(sg>=2){e=[e[0],(e[1]-1+up+C.uChans)%C.uChans+1,e[2]];return}
   let q=Math.round(+e[2]*1000)+up*(sg?25:1000);if(q<m.lo*1000||q>m.hi*1000){msg='This is the end of the frequency range in this copy, '+m.lo+' to '+m.hi+' MHz.';return}e=[e[0],e[1],(q/1000).toFixed(3)];return}
  if(m.flow){if(a=='set'){if(e.s==0&&m.scan){e.s=1;return}if(e.s==2){v.b=e.b;v.c=e.c;v.f[e.b+'.'+e.c]=m.f;store({n:'Frequency Preset',p:m.p},'Now synchronize the transmitter.');return}e.s=2;return}
   if(e.s==1||!m.scan&&!e.s)msg='The other banks depend on what your scan finds. The manual shows bank '+m.bank+'.';else if(e.s==2)msg='The next free frequency depends on your scan.'}};
 D.go=g=>{on=true;lock=false;dlg=null;msg=null;if(g=='base'||g[0]=='h'){st='home';path=[];h=+g[1]||0;return}if(g=='rx'||g=='sync'||g=='rfq'){path=[];st=g;return}path=[];const q=g.split('.');q.forEach((x,j)=>{i=+x;if(j<q.length-1)path.push(list()[i])});st='menu'};
 D.scr=()=>{if(!on)return {k:'off'};const L=list(),m=L[i];
  if(st=='menu')return {k:'menu',t:title(),a:L[(i+L.length-1)%L.length].n,b:m.n,c:L[(i+1)%L.length].n,sub:!!path.length,v:m.exit||m.sub||m.flow||m.act||m.hide?'':m.vals?(m.k=='ip'?(v.ip=='Automatic'?'0.  0.  0.  0':'192.168.178.100'):fmt(m,v[m.k])):m.text?v[m.k]:m.preset?'B.Ch: '+ch(v.b,v.c):m.tune?v.tf+' MHz':m.v||'',q:m.k=='eq'?v.eq:null,ic:m.ic};
  if(st=='stored')return {k:'stored',t:dlg.n};
  if(st=='edit'&&m.none)return {k:'none'};
  if(st=='edit'){const r={k:'edit',t:m.et||m.n,ic:m.ic,w:m.w,n:m.text};
   if(m.vals){const x=fmt(m,e),u=m.u||'';r.a=[[u&&x.endsWith(u)?x.slice(0,-u.length).trimEnd():x,sg?0:1],...(u?[[' '+u,0]]:[])];if(m.k=='eq'||m.k=='lcut')r.q=e;if(m.box)r.box=[!!v[m.k+'_s'],sg];if(m.k=='ip'){r.ip=e=='Automatic'?'0.  0.  0.  0':'192.168.178.100'}if(m.l2)r.b=[[m.l2,0]]}
   else if(m.text)r.a=[[e.slice(0,sg),0],[e[sg]??' ',1],[e.slice(sg+1),0]];
   else if(m.preset){const c=String(e[1]).padStart(2,' ');r.l=1;r.a=[['B.Ch: ',0],[e[0].padStart(2,' '),!sg],['.',0],[c,sg==1]];r.b=[[freq(e[0],e[1])?freq(e[0],e[1])+' MHz':'',0]]}
   else if(m.tune){const [x,y]=e[2].split('.');r.f=1;r.a=[[x,sg==0],['.',0],[y,sg==1],[' MHz',0]];r.b=[['B.Ch: ',0],[C.uBanks>1?e[0]:'U',sg==2&&C.uBanks>1],['.',0],[String(e[1]).padStart(2,' '),sg==3||sg==2&&!(C.uBanks>1)]]}
   else if(m.flow){if(!e.s&&m.scan)return {k:'scan',t:m.n,r:m.range};if(e.s==2){r.t=C.btn?'Scan New List':'Easy Setup';r.l=1;r.a=[['B.Ch: '+String(e.b).padStart(2,' ')+'.',0],[String(e.c).padStart(2,' '),1]];r.b=[[m.f+' MHz',0]];r.name=v.name;return r}return {k:'menu',t:'Easy Setup',bk:1,a:'Bank   '+(m.bank-1),b:'Bank   '+m.bank,c:'Bank   '+(+m.bank+1),v:'Free: '+m.free,sub:1}}
   return r}
  return {k:st,h,mute,rf}};
 D.state=()=>({on,st,h,lock,mute,rf,v:{...v,f:0},fr:freq(v.b,v.c),s:D.scr(),led:C.led(D,{on,st,mute,lock,rf,v})});
 D.draw=(g,z,s)=>C.draw(g,z,s);
 D.info=()=>{const K=C.keys,m=msg?[msg]:[];if(!on)return {t:'Off',x:C.offText,p:C.pOff};const q=it();
  if(st=='home')return {t:C.homes[h].n,x:[...m,C.homes[h].x,lock?'The device is locked. Press '+K.set+' to unlock it.':K.set1+' to open the menu.'],more:C.homes[h].more,p:C.homes[h].p};
  if(st=='rx')return {t:mute?'RX Mute Off?':'RX Mute On?',x:[...m,K.set1+(mute?' to unmute the output.':' to mute the output.')],p:C.pRx};if(st=='rfq')return {none:C.lcd&&'The manual names this question, but shows no picture of it.',t:rf?'RF Mute On?':'RF Mute Off?',x:[...m,K.set1+(rf?' to switch the radio signal off.':' to switch the radio signal on.')],p:C.pRf};
  if(st=='lk1')return {none:C.lcd&&'The manual names this message, but shows no picture of it.',t:'Locked',x:C.lcd||C.btn?'Press UP or DOWN.':K.set1+' again.',p:C.pLock};if(st=='lk2')return {none:C.lcd&&'The manual names this question, but shows no picture of it.',t:'Unlock?',x:K.set1+' to unlock the device for now.',p:C.pLock};
  if(st=='sync')return {none:C.lcd&&'Sync appears here. The manual describes it, but shows no picture.',t:'Synchronizing',x:C.syncText,p:C.pSync,btn:[['Hold the transmitter in front of it','tx']]};
  if(st=='syncok')return {t:'Synchronized',none:'A tick appears here. The manual describes it, but shows no picture.',x:'The settings are in the transmitter now. The receiver goes back to its home screen.',p:C.pSync};
  if(st=='syncx')return {t:'Synchronizing stopped',none:'An X appears here. The manual describes it, but shows no picture.',x:'The X also appears when no transmitter is found within 30 seconds, or when it is not compatible.',p:C.pSync};
  if(st=='stored')return {none:C.lcd&&'Stored appears here. The manual describes it, but shows no picture.',t:'Stored',x:[...m,'The setting is saved.'],p:dlg.p};
  if(q.exit)return {t:'Exit',x:path.length?'Goes back to the menu above.':'Goes back to the home screen.',p:C.pMenu};
  const none=q.none?(typeof q.none=='string'?q.none:'The manual describes this item, but shows no picture of it.'):0,x=[...m,q.what,...(q.use?[q.use]:[]),...(q.opts?[q.opts]:[]),...(q.warn?['Careful: '+q.warn]:[])];
  if(st=='menu')return {t:q.n,none:q.np?none||'The manual describes this menu, but shows no picture of it.':0,x:[...x,K.set1+' to open it.'],p:q.p};
  if(st=='edit'&&q.none&&q.vals)x.push('Now: '+fmt(q,e)+(q.box?', and Sync is '+(v[q.k+'_s']?'ticked.':'not ticked.'):'.'));
  return {t:q.n,none,x:[...x,q.flow?'':q.text?'Turn to change the marked character, and press for the next one.'.replace('Turn',K.turn).replace('press',K.press):q.preset||q.tune?K.set1+' to go to the next part. After the last part it is saved.':st=='none'?'':K.chg+' to change it, '+K.set+' to save, '+K.esc+' to cancel.'].filter(Boolean),p:q.p}};
 D.values=()=>v;return D}
/* list for the menu section of the page */
const g4List=(L,pre='')=>L.flatMap((m,j)=>m.exit?[]:[{n:m.n,what:m.what+(m.use?' '+m.use:''),opts:m.opts,warn:m.warn,p:m.p,go:pre+j,m:m.m},...(m.sub&&m.list!==false?[]:[])]);
const g4Tabs=(T,p)=>{const o=[{n:'Menu',p,items:g4List(T)}];const w=(L,pre)=>L.forEach((m,j)=>{if(m.sub){o.push({n:m.n,p:[].concat(m.p)[0],items:g4List(m.sub,pre+j+'.')});if(m.deep!==false)w(m.sub,pre+j+'.')}});w(T,'');return o};
