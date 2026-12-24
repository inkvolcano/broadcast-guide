/* The list screens of the practice panel: scene memories, macros, sequencer, file lists and the keyboard. Same file in every Roland guide that uses it.
   Only what the steps in the manual describe happens here. How a screen looks is in screen.js (places of the parts: C.items). C = what differs per device, A = what the panel can do.
   A screen is plain data: {k: kind, cur: the part that VALUE stands on, ed: 1 while a value is being changed, ...} */
window.LISTS=(C,A)=>{const st=[],D=C.data(),T=()=>st[st.length-1],W=C.w,copy=x=>JSON.parse(JSON.stringify(x));
const nums=l=>{let k=0;return l.map((s,i)=>!i||s.t==C.tm[0]?++k:k)},text=s=>{const q=C.F[s.f];return q&&s.v?q.row(s.v):[s.f,'']};
const mname=n=>D.mn[n]||C.macro+n,glab=n=>D.mn[n]||String(n),has=n=>(D.mac[n]||[]).length>0||D.unk.includes(n);
const mrows=n=>{const l=D.mac[n]||[],N=nums(l);return l.map((s,i)=>[N[i],+(!i||s.t==C.tm[0]),...text(s)])};
const qn=n=>C.qn?C.qn(n,D):mname(n),sval=s=>C.sval?C.sval(s,D):s.f==C.sf[0]?s.v:s.f==C.sf[1]?`${s.v}: ${C.memory}${s.v}`:`${s.v}:   ${D.mn[s.v]||C.macro+s.v}`,sname=s=>s.n||(s.f==C.sf[0]?s.v:s.f==C.sf[1]?C.memory+s.v:qn(s.v)),srows=()=>D.seq.map((s,i)=>[i+1,sname(s),s.f,sval(s),s.t]);
const moved=(l,x)=>{if(x.mv==null)return l;const q=l.slice(),[r]=q.splice(x.mv,1);q.splice(x.to,0,r);return q};
/* what the screen has to draw */
function view(x){const v=copy({...x,cb:null}),i=st.indexOf(x);
 if(x.k=='scene'||x.k=='thumb')v.th=D.th;if(x.k=='mgrid')v.g=C.pages.map(([a,b])=>Array.from({length:b-a+1},(_,j)=>[a+j,glab(a+j),+has(a+j)]))[x.pg];
 if(x.k=='mlist'){v.name=mname(x.n);v.rows=moved(mrows(x.n),x);v.unk=+D.unk.includes(x.n)}if(x.k=='mfn'){const s=D.mac[x.n][x.i],q=C.F[s.f];v.fn=s.f;v.full=text(s)[0];v.p=q?.p&&s.v?q.p.map((p,j)=>[p[0],s.v[j]]):[];v.tm=s.t}
 if(x.k=='mrec'){const N=nums(x.r);v.rows=x.r.map((s,i)=>[N[i],1,...text(s)]);v.name=mname(x.n)}if(x.k=='slist'||x.k=='seq'){v.rows=moved(srows(),x);v.rep=A.repeat()}if(x.k=='sfn'){const s=D.seq[x.i];v.f=[sname(s),s.f,sval(s),s.t]}
 if(x.k=='files')v.l=D.files[x.kind][x.md].map(({v,...f})=>f);if(i>0&&(C.under||/^(mfn|sfn|thumb|pop)$/).test(x.k))v.u=view(st[i-1]);C.view?.(x,v,{mrows,srows,moved,mname});return v}
const items=x=>C.items(view(x)),fix=x=>{const l=items(x);if(l.length&&!l.some(i=>i.id==x.cur))x.cur=(l.find(i=>i.id.split(':')[0]==String(x.cur).split(':')[0])||l[0]).id};
const go=x=>{st.push(x);fix(x)},pop=()=>{st.pop();if(T())fix(T())};
/* copy or swap two macros */
const xfer=(mode,s,n,end)=>{const f=()=>{const q=[copy(D.mac[s]||[]),D.mn[s],D.unk.includes(s)],r=[copy(D.mac[n]||[]),D.mn[n],D.unk.includes(n)],w=(k,[l,nm,u])=>{D.mac[k]=l;nm?D.mn[k]=nm:delete D.mn[k];D.unk=D.unk.filter(z=>z!=k).concat(u?[k]:[])};w(n,q);if(mode==W.swap)w(s,r);A.note(mode==W.swap?`Macros ${s} and ${n} have changed places.`:`Macro ${s} is copied to ${n}. The manual does not say if the name goes along; here it does.`);end&&end()};ask(mode==W.swap?'swap':'copy',f,s,n)};
const ask=(k,f,...a)=>{if(C.ask[k]===0)f();else if(C.ask[k])A.ask(C.ask[k][0](...a),C.ask[k][1],f);else{f();A.note((A.said()?A.said()+' ':'')+'On the unit a question comes first; the manual does not show it.')}};
const kb=(t,v,max,cb)=>go({k:'kb',t,v,at:v.length,max,sh:0,cur:'k:q',cb});
/* ---------- playing ---------- */
let busy=0,jobs=[];const later=(s,f)=>{const j=setTimeout(()=>{jobs=jobs.filter(q=>q!=j);f()},s*1000);jobs.push(j)},stop=()=>{jobs.forEach(clearTimeout);jobs=[];busy=0};
function play(l,end,lv=0){let i=0;const next=()=>{if(i>=l.length)return end&&end();let t=0;do{const s=l[i++],q=C.F[s.f];if(q?.run&&s.v)t=Math.max(t,q.run(s.v)||0)}while(i<l.length&&l[i].t!=C.tm[0]);A.post();later(t+.06,next)};next()}
function macro(n,end){if(D.unk.includes(n)){A.note(`${mname(n)} is a demo of the factory. The manual does not print what it does, so nothing happens here.`);return end&&end()}const l=D.mac[n]||[];if(!l.length){A.note(`Macro ${n} is empty.`);return end&&end()}
 const no=l.filter(s=>!C.F[s.f]?.run||!s.v);play(l,end);A.note(`${mname(n)} runs.${no.length?' Not every function in it is rebuilt here; those lines are skipped.':''}`)}
function sstep(i,end){const s=D.seq[i];if(s.f==C.sf[2])macro(s.v,end);else if(s.f==C.sf[1]){A.load(s.v);later(.1,end)}else later(A.take(s.v)+.1,end)}
/* the running sequencer: at = the last step that was played, 0 = Start */
const Q={at:0,run:0,auto:0,past:[]};let wait=0;
function next(){if(Q.run)return;let i=Q.at+1;if(i>D.seq.length){if(!A.repeat()||!D.seq.length){Q.auto=0;return A.note(D.seq.length?'That was the last step.':'The list is empty.')}i=1}clearTimeout(wait);Q.past.push([Q.at,A.snap()]);Q.run=1;Q.at=i;
 sstep(i-1,()=>{Q.run=0;if(Q.auto){const l=Q.at>=D.seq.length&&!A.repeat(),t=D.seq[Q.at-1]?.t;if(l){Q.auto=0;A.note('The last step is done, so the auto sequence stops.')}else if(t==C.times[0])A.note('This step is set to pause. Press NEXT to go on.');else wait=setTimeout(()=>{if(Q.auto&&A.on()){next();A.post()}},t==C.times[1]?60:parseInt(t)*1000)}A.post()});sync()}
const sync=()=>{const x=T();if(x?.k=='seq'){Object.assign(x,{at:Q.at,run:Q.run,auto:Q.auto});x.cur='r:'+Q.at}};
/* ---------- what a push on each part does ---------- */
const H={
 scene(x,a,b){if(a=='pg'){x.pg=+b;if(x.pg)A.note('The manual pictures memories 1 to 8 only. The others show just their number here, unless you save something in them.')}else if(C.scene&&a!='m'&&a!='b')C.scene(a,api);else if(a=='lay')A.note(b==16?'The manual does not show the view with 16 memories, so it is not rebuilt.':'');
  else if(a=='b'){x.mode=x.mode==b?'':b;if(x.mode){A.note(`${b} blinks. Now choose the memory.`);x.cur=items(x).find(i=>/^m:/.test(i.id)).id}}
  else if(a=='m'){const n=+b,o=x.mode;x.mode='';if(!o)return A.load(n);if(o==W.save)A.save(n);else if(o==W.init){if(A.prot())return A.note(W.prot);A.note(`Memory ${n} is empty now.`);ask('sinit',()=>{delete D.th[n];A.clear(n)},n)}else if(o==W.name)kb(C.kbm+n,D.sn[n]||C.memory+n,8,v=>{D.sn[n]=v;A.note(`Memory ${n} is now called ${v}. The manual does not show where this screen puts the name.`)});else if(D.th[n])go({k:'thumb',n,cur:'t:0'});else A.note(`Memory ${n} is empty.`)}},
 thumb(){A.note('The manual names no other positions than the ones in its picture, so this cannot be changed here.')},
 mgrid(x,a,b){if(a=='pg'){x.pg=+b;return}if(a=='mode')return C.mode(x,b,api);const n=+b;if(x.mode==W.exe)return macro(n);if(x.mode==W.edit)return go({k:'mlist',n,inn:0,cur:'list'});
  const m=x.mode,s=x.src;if(n==s)return A.note('Choose another macro.');xfer(m,s,n,pop)},
 mlist(x,a,b){const l=D.mac[x.n]=D.mac[x.n]||[];if(x.mv!=null){const {mv,to}=x,f=()=>{const [r]=l.splice(mv,1);l.splice(to,0,r);delete x.mv;delete x.to;x.cur='r:'+to};return ask('move',f,nums(l)[mv],nums(l)[to])}
  if(a=='prev'||a=='next'){x.n=Math.max(1,Math.min(100,x.n+(a=='next'?1:-1)));return}if(a=='list'){x.inn=1;x.cur='r:0';fix(x);if(D.unk.includes(x.n))A.note('A demo of the factory. The manual does not print what is in it.');return}
  if(a=='r'){if(C.row)return C.row(x,+b,api);return go({k:'mfn',n:x.n,i:+b,cur:'fn'})}if(a=='add')return api.add(x);if(a=='del')return api.del(x.n,+b,0);
  if(b==W.name)kb(C.kbn+x.n,mname(x.n),8,v=>{D.mn[x.n]=v;A.note(`Macro ${x.n} is now called ${v}.`)});else if(b==W.copy||b==W.swap)go({k:'mgrid',mode:b,src:x.n,pg:C.pages.findIndex(p=>x.n<=p[1]),cur:'m:'+x.n});
  else if(b==W.init)api.clear(x.n);else if(b==W.exe)macro(x.n);else if(b==W.pre){const s=A.snap();macro(x.n,()=>later(.7,()=>{A.back(s);A.note('Preview: the picture is back as it was.');A.post()}))}else if(b==W.rec){go({k:'mrec',n:x.n,r:[],cur:C.recCur||'b:'+W.apply});A.note('Recording. Use CUT, AUTO or the PinP & KEY buttons; each step comes into the list.')}},
 mfn(x,a,b){const l=D.mac[x.n],s=l[x.i];if(a=='b'){pop();const p=T();if(b==W.move){Object.assign(p,{inn:1,mv:x.i,to:x.i,cur:'r:'+x.i});A.note('Turn VALUE to choose the new place, and push it.')}else if(b==W.dup)api.dup(x.n,x.i);else api.del(x.n,x.i,1);return}
  x.ed=1;if(a=='p'&&C.F[s.f].p[+b][1].length<2){x.ed=0;A.note(`The manual only shows “${s.v[+b]}” here.`)}},
 mrec(x,a,b){if(b==W.clear)x.r=[];else if(b==W.apply){D.mac[x.n]=x.r;D.unk=D.unk.filter(z=>z!=x.n);const e=x.r.length;pop();A.note(e?'The steps are kept in this macro.':'Nothing was recorded, so the macro is empty.')}else{pop();A.note('Recording stopped, nothing kept.')}},
 slist(x,a,b){const l=D.seq;if(x.mv!=null){const {mv,to}=x;return ask('move',()=>{const [r]=l.splice(mv,1);l.splice(to,0,r);delete x.mv;delete x.to;x.cur='r:'+to},mv+1,to+1)}if(a=='list'){x.inn=1;x.cur='r:0';fix(x)}else if(a=='rep')A.repeat(1);else if(a=='add'){l.push({f:C.sf[0],v:C.inp[0],t:C.times[C.t0]});if(C.row)return;x.cur='r:'+(l.length-1);go({k:'sfn',i:l.length-1,cur:'f:1'})}else if(C.row)C.row(x,+b,api);else go({k:'sfn',i:+b,cur:'f:1'})},
 sfn(x,a,b){const l=D.seq,s=l[x.i];if(a=='b'){pop();const p=T();if(b==W.move){Object.assign(p,{inn:1,mv:x.i,to:x.i,cur:'r:'+x.i});A.note('Turn VALUE to choose the new place, and push it.')}else if(b==W.dup){l.push(copy(s));A.note('The copy is the last line of the list.')}else ask('sdel',()=>{l.splice(x.i,1);fix(p)},x.i+1);return}if(b==0)return kb('Name',sname(s),8,v=>s.n=v);x.ed=1},
 seq(x,a,b){if(a=='r'){if(+b){Q.past.push([Q.at,A.snap()]);Q.at=+b;Q.run=1;sstep(+b-1,()=>{Q.run=0;sync();A.post()});A.note('This step is now set as done. NEXT plays the one after it.')}else Q.at=0;sync()}else if(a=='auto'){Q.auto=1-Q.auto;if(Q.auto){if(Q.at>=D.seq.length)Q.at=0;next()}else clearTimeout(wait);x.auto=Q.auto;x.cur='auto'}else if(a=='rep')A.repeat(1);else if(a=='max')x.max=1-(x.max||0);else if(a=='next')next();else if(a=='prev')api.prev();else if(a=='setup')go({k:'slist',inn:0,cur:C.row?'add':'list'})},
 files(x,a,b){const l=D.files[x.kind][x.md];if(a=='md'){x.md=+b;if(x.sel){x.sel=0;x.cur='f:0'}return}if(a=='list'){x.inn=1;x.cur='f:0';if(!l.length){x.inn=0;x.cur='list';A.note('No files on this storage here.')}return}if(a=='name')return kb(C.kbf,x.nm,32,v=>x.nm=v);if(a=='up')return A.note('This goes to the folder above. The manual does not show that list.');
  const write=n=>{const i=l.findIndex(f=>f.n==n),f={n,s:'',d:'',t:'',v:A.pack(x.kind,D)};i<0?l.push(f):l[i]=f;A.note(`${n} is saved here in the practice panel. The unit shows “${C.done}” when it is done.`)};
  if(a=='save')return ask('save',()=>write(x.nm+C.ext[x.kind]),x.nm+C.ext[x.kind],x.kind);const f=l[+b];if(x.save){if(C.pick){x.nm=f.n.replace(C.ext[x.kind],'');x.cur='save';return}return ask('save',()=>write(f.n),f.n,x.kind)}
  ask('load',()=>{if(f.v)A.unpack(x.kind,f.v,D);A.note(f.v?`${f.n} is loaded.`:`${f.n} is the example of the manual. It has no contents here, so nothing changes. Files that you save yourself can be loaded.`)},f.n,x.kind)},
 kb(x,a,b){const put=c=>{if(x.v.length>=x.max)return A.note(`This name can hold ${x.max} characters.`);x.v=x.v.slice(0,x.at)+c+x.v.slice(x.at);x.at++};
  if(a=='k'){put(x.sh?b.toUpperCase():b);x.sh=0}else if(a=='sp')put(' ');else if(a=='sh'){x.sh=1-x.sh;A.note(x.sh?'The next letter is a capital. The manual only shows the keyboard with small letters.':'')}else if(a=='num')A.note('This opens the figures. The manual does not show that keyboard, so it is not rebuilt.');else if(a=='bs'){if(x.at){x.v=x.v.slice(0,x.at-1)+x.v.slice(x.at);x.at--}}else if(a=='l')x.at=Math.max(0,x.at-1);else if(a=='r')x.at=Math.min(x.v.length,x.at+1);else if(a=='enter'){if(!x.v.trim())return A.note('Type a name first.');const v=x.v,f=x.cb;pop();f(v)}},
 pop(x,a,b){x.cb(b)}};
Object.assign(H,C.kinds?.(H));
/* ---------- VALUE, EXIT and touch ---------- */
const cyc=(l,v,d)=>l[Math.max(0,Math.min(l.length-1,Math.max(0,l.indexOf(v))+d))];
function edit(x,d){const [a,b]=x.cur.split(':');if(x.k=='mfn'){const s=D.mac[x.n][x.i];if(a=='fn'){const f=cyc(C.fn,s.f,d);if(f!=s.f){s.f=f;s.v=C.F[f]?.p&&C.F[f].p.map(p=>p[2]??p[1][0]);if(!C.F[f]?.p)A.note(`The manual names ${f} but does not show which lines belong to it, so they stay empty.`)}}else if(a=='tm')s.t=cyc(C.tm,s.t,d);else s.v[+b]=cyc(C.F[s.f].p[+b][1],s.v[+b],d)}
 else if(x.k=='sfn'){const s=D.seq[x.i];if(b==1){const f=cyc(C.sf,s.f,d);if(f!=s.f){s.f=f;s.v=f==C.sf[0]?C.inp[0]:1;delete s.n}}else if(b==2){s.v=s.f==C.sf[0]?cyc(C.inp,s.v,d):Math.max(1,Math.min(s.f==C.sf[1]?C.mems:100,s.v+d));delete s.n}else s.t=cyc(C.times,s.t,d)}}
function act(x){const i=x.cur.indexOf(':');H[x.k](x,i<0?x.cur:x.cur.slice(0,i),i<0?'':x.cur.slice(i+1));if(T())fix(T())}
/* x.L = an open list of choices: o the texts, i the one under the frame, set what a choice does */
const pickL=x=>{const L=x.L;delete x.L;L.set(L.i);if(T())fix(T())};
const api={D,Q,kb,xfer,ask,rows:mrows,save:A.save,fresh:C.data,st,go,pop,T,macro,next,stop,view:()=>T()?view(T()):null,open(x){stop();st.length=0;x.back?.forEach(y=>go(y));delete x.back;go(x)},close(){st.length=0},
 turn(d,big){const x=T();if(x.L){x.L.i=Math.max(0,Math.min(x.L.o.length-1,x.L.i+d*(big?5:1)));return}if(x.ed)return edit(x,d*(big?5:1));if(x.mv!=null){const n=x.k[0]=='m'?D.mac[x.n].length:D.seq.length;x.to=Math.max(0,Math.min(n-1,x.to+d));x.cur=(C.mv||'r:')+x.to;return}const l=items(x),i=l.findIndex(q=>q.id==x.cur);x.cur=l[Math.max(0,Math.min(l.length-1,i+d))].id},
 push(){const x=T();if(x.L)return pickL(x);if(x.ed){x.ed=0;return}act(x)},
 tap(id){const x=T();if(x.L){if(id.slice(0,2)=='o:'){x.L.i=+id.slice(2);pickL(x)}else delete x.L;return}if(x.ed){x.ed=0;if(x.cur==id)return}x.cur=id;act(x)},
 exit(){const x=T();if(x.L)delete x.L;else if(x.ed)x.ed=0;else if(x.mv!=null){x.cur=(C.mv||'r:')+x.mv;delete x.mv;delete x.to}else if(x.mode&&x.k=='scene')x.mode='';else if(x.inn){x.inn=0;x.cur='list'}else pop();return !!T()},
 add(x){const l=D.mac[x.n]=D.mac[x.n]||[];if(D.unk.includes(x.n))return A.note('This demo is kept as it is, because the manual does not print what is in it. Take an empty macro.');if(l.length>=10)return A.note('A macro holds 10 functions at most.');l.push({f:C.fn[C.f0||0],v:C.F[C.fn[C.f0||0]].p.map(p=>p[2]??p[1][0]),t:C.tm[0]});x.cur='r:'+(l.length-1);go({k:'mfn',n:x.n,i:l.length-1,nw:1,cur:'fn'})},
 dup(n,i){const l=D.mac[n];if(l.length>=10)return A.note('Copying is off when the macro already holds 10 functions.');l.push(copy(l[i]));A.note('The copy is the last line of the list.')},
 del(n,i,q){const l=D.mac[n],f=()=>{l.splice(i,1);if(T())fix(T())};q&&C.ask.del?ask('del',f,nums(l)[i]):f()},
 clear(n){ask('minit',()=>{D.mac[n]=[];delete D.mn[n];D.unk=D.unk.filter(z=>z!=n);A.note(`Macro ${n} is empty now.`)},n)},
 rec(s){const x=T();if(x?.k!='mrec')return;if(x.r.length>=10)return A.note('A macro holds 10 functions at most.');x.r.push(s)},recording:()=>T()?.k=='mrec',
 seqOn(){Object.assign(Q,{at:0,run:0,auto:0,past:[]});st.length=0;go({k:'seq',at:0,run:0,auto:0,cur:'r:0'})},seqOff(){Q.auto=Q.run=0;clearTimeout(wait);stop();if(st.some(x=>x.k=='seq'))st.length=0},
 prev(){if(Q.run)return;clearTimeout(wait);const p=Q.past.pop();if(!p)return A.note('There is no step before this one.');A.back(p[1]);Q.at=p[0];sync()},sync,auto(on){Q.auto=on;if(on){if(Q.at>=D.seq.length)Q.at=0;next()}else clearTimeout(wait);sync()}};
return api};
