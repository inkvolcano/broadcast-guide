/* V-160HD: the list screens of PRESET MEMORY, MACRO and SEQUENCER as lines of text, from the pictures on pages 55 to 71 of the manual.
   What the lists do is in lists.js. Here: which lines stand on which page, what VALUE and EXIT do on them, and which words the unit uses.
   A = what the panel can do. */
window.V160TEXT=A=>{
const pad=(n,w=2)=>String(n).padStart(w),DASH='-'.repeat(10),ONF=['ON','OFF'],PP='PinP&KEY ON/OFF',INP=Array.from({length:20},(_,i)=>'INPUT '+(i+1)),TM=['AFTER PREVIOUS','SAME AS PREVIOUS'],SF=['PGM TAKE','PRESET MEMORY','MACRO'];
/* only PGM TAKE and PinP&KEY ON/OFF are pictured with their lines; the other names come from the list on page 110 */
const F={'PGM TAKE':{p:[['TAKE TYPE',['AUTO']],['PGM CH',INP]],row:()=>['PGM TAKE',''],run:([t,c])=>A.take(c,t!='AUTO')},
 [PP]:{p:[['TARGET',[1,2,3,4].map(i=>'PinP&KEY '+i)],['TAKE TYPE',['AUTO']],['PGM',ONF,'OFF'],['PVW',ONF,'OFF']],row:v=>[`${v[0]} ON/OFF(${v[1]})`,`PGM:${v[2]}/PVW:${v[3]}`],run:v=>A.layer('p',v[0].at(-1)-1,v[2],v[3])},
 'PGM/PST SELECT':{p:null,row:v=>['PGM/PST SELECT',`PGM:${v[0]}/PST:${v[1]}`],run:v=>A.bus(v[0],v[1])},'SPLIT ON/OFF':{p:null,row:v=>[`SPLIT ${v[0]} ON/OFF`,'SPLIT:'+v[1]],run:v=>A.split(v[0]-1,v[1])},
 'DSK ON/OFF':{p:null,row:()=>['DSK ON/OFF',''],run:v=>A.layer('d',v[0]-1,v[1],v[2])},'OUTPUT FADE':{p:null,row:()=>['OUTPUT FADE',''],run:()=>A.fade()}};
const FN=['PGM TAKE','PGM/PST SELECT','AUX SELECT','INPUT ASSIGN','TRANSITION TIME','TRANSITION TYPE',PP,'PinP&KEY SOURCE','PinP&KEY WINDOW','DSK ON/OFF','DSK SOURCE','SPLIT ON/OFF','SPLIT TYPE','SPLIT POSITION','AUDIO INPUT LEVEL','AUDIO INPUT MUTE','AUDIO OUTPUT LEVEL','AUDIO OUTPUT MUTE','PRESET MEMORY','MEMORY FADE TIME','MEMORY FADE ON/OFF','MACRO','OUTPUT FADE','REC CONTROL','GPO ONE SHOT','GPO ALTERNATE','CAMERA PRESET RECALL','VC-100UHD CONTROL','Yamaha MIXER CONTROL','GRAPHICS PRESENTER','WAIT'];
/* the example of page 58 in macro 1, the example list of page 66, and the file names of pages 56, 64 and 70 */
const data=()=>({th:{},sn:{},mn:{1:'DEMO 1'},unk:[],mac:{1:[...[1,2,3,4].map(i=>({f:PP,v:['PinP&KEY '+i,'AUTO','ON','ON'],t:TM[0]})),{f:'SPLIT ON/OFF',v:[1,'ON'],t:TM[1]},{f:'SPLIT ON/OFF',v:[2,'OFF'],t:TM[1]}]},
 seq:[[1,2],[2,1],[2,10],[1,3],[2,3],[2,4],[2,7],[2,8]].map(([f,v])=>({f:SF[f],v,t:'5sec',...(f==2&&v==1?{n:'MACRO1'}:{})})),files:{preset:[['PRESET_Live001','PRESET_Show01'].map(n=>({n:n+'.V16preset'}))],macro:[['MACRO_settings01','MACRO_settings02'].map(n=>({n:n+'.RMC'}))],seq:[['SEQ_Live001','SEQ_Show01'].map(n=>({n:n+'.RSQ'}))]}});
const FT={preset:['PRESET',[56,57]],macro:['MACRO',[64,65]],seq:['SEQUENCER',[70,71]]};
/* one entry = {id, l: lines}; a line = [left, right] */
const row=(id,...l)=>({id,l}),gap=()=>row(null,['','']),foot=(a,b,l)=>[...l,...Array(Math.max(0,10-l.length)).fill(['','',0]),['            '+(a&&'[ENTER] : '+a),'',0],[(b[0]=='('?`      [ENTER(HOLD)] : ${b.slice(1)}`:b&&'             [EXIT] : '+b),'',0]];
const two=(n,a,b,id)=>row(id,[`${n===''?'  ':pad(n)}${n===''?' ':':'}${a}`,''],['',b]);
/* the pages of a screen: [title, [[entries], ...]] */
function pages(x,v){const P=(t,p)=>({t,p}),mv=x.mv!=null;
 if(x.k=='mlist'||x.k=='mrec'){const e=v.rows.map((r,i)=>mv&&i==x.to?row('r:'+i,[r[2],''],['',r[3]]):two(r[1]?r[0]:'',r[2],r[3],x.k=='mrec'?null:'r:'+i));let n=v.last;if(x.k=='mlist'&&!mv&&e.length<10){e.push(row('add',['   ADD NEW FUNCTION',''],['','']));n++}while(e.length<10)e.push(two(++n,DASH,DASH,null));
  const nm=k=>`${k}: ${v.nm(k).padStart(8)}`,a=e.slice(0,6),b=e.slice(6);if(x.k=='mrec'){b.push(row('b:CLEAR',['CLEAR','EXEC']),row('b:APPLY',['APPLY','EXEC']),gap(),row(null,['             [EXIT] : CANCEL','']));return P(`RECORD TO ${x.n}:${v.name}`,[[{id:'pg',l:[],s:0},...a],b])}
  if(!mv)b.push(gap(),row('pre',['PREVIEW','EXEC']),row('to:0',['COPY MACRO TO',nm(x.to0[0])]),row('to:1',['SWAP MACRO WITH',nm(x.to0[1])]));return P(mv?(x.cp?'COPY FUNCTION':'MOVE FUNCTION'):`${x.n}:${v.name}`,[a,b])}
 if(x.k=='mfn'){const e=[row('fn',['FUNCTION',v.fn]),gap(),...v.p.map((q,i)=>row('p:'+i,[q[0],q[1]]))];while(e.length<8)e.push(gap());e.push(row('tm',['TIMING',v.tm]),row('b:mv',['MOVE THIS FUNCTION','ENTER']),row('b:cp',['COPY THIS FUNCTION','ENTER']),row('b:del',['DELETE THIS FUNCTION','EXEC']));return P('FUNCTION EDIT',[e])}
 if(x.k=='sfn'){const [n,f,s,t]=v.f,k=SF.indexOf(f);return P('FUNCTION EDIT',[[row('f:1',['FUNCTION',f]),row('f:2',[[' -PGM CH',' -LOAD',' -EXEC'][k],s]),k==2?row('ed',['  -EDIT','ENTER']):gap(),gap(),row(null,['NAME',n]),row('nm',[' -EDIT',v.cu?'CUSTOM':'AUTO']),gap(),row('f:3',['AUTO SEQUENCE',t]),gap(),row('b:mv',['MOVE THIS FUNCTION','']),row('b:cp',['COPY THIS FUNCTION','']),row('b:del',['DELETE THIS FUNCTION',''])]])}
 const cut=(l,n)=>{const p=[];for(let i=0;i<Math.max(1,l.length);i+=n)p.push(l.slice(i,i+n));return p};
 if(x.k=='slist'){const e=v.rows.map((r,i)=>row('r:'+i,[mv&&i==x.to?r[1]:`${pad(r[0],4)}:${r[1]}`,r[4]]));if(!mv)e.push(row('add',['     ADD NEW FUNCTION','']));return P(mv?(x.cp?'COPY FUNCTION':'MOVE FUNCTION'):'LIST EDIT',cut(e,12))}
 if(x.k=='seq'){const at=v.at,nm=i=>i?`${pad(v.rows[i-1][0],5)}:${v.rows[i-1][1]}`:'     START',e=[0,...v.rows.map((_,i)=>i+1)].map(i=>row('r:'+i,[(i==at?'▶'+nm(i).slice(1)+'(CURRENT)':nm(i)),i&&v.rows[i-1][4]!='PAUSE'?v.rows[i-1][4]:'']));return P('SEQUENCER',cut(e,8).map(p=>[row(null,['CURRENT','']),row(null,['    '+nm(at).trim(),'']),row(null,['NEXT','']),...p]))}
 if(x.k=='files'){const e=v.l.map((f,i)=>row('f:'+i,[`${pad(i+1)}:${f.n}`,'']));if(x.save)e.push(row('new',['   NEW FILE...','']));return P(`${x.save?'SAVE':'LOAD'} ${FT[x.kind][0]} DATA`,cut(e,10))}}
/* the name screens stand apart: a cursor under a character instead of a chosen line */
const nameLines=x=>{const o=x.up,w=x.kind?['SAVE  EXIT',0,4,6,4]:['CLOSE INIT',0,5,6,4],l=Array.from({length:o},()=>['','',0]),i=x.at,m=i<0?0:i<2?[4+w[i*2+1],w[i*2+2]]:null;l.push(['    '+w[0],'',0,m?{h:m}:null],['     '+x.v.padEnd(16)+(x.kind?A.ext[x.kind]:''),'',0,i<2?null:x.hi?{h:[5+i-2,1]}:{u:5+i-2}]);
 const c=i>1,q=x.kind=='preset'?['SET','SET']:['EDIT','DELETE'];return c?foot(...q,l):i==0?foot('SAVE',x.kind?'EXIT':'CANCEL',l):foot('','',l)};
const recount=(x,v)=>{let l=v.raw;const N=[];let k=0;l.forEach((s,i)=>{if(x.cp&&i==x.mv){N.push(0);return}k+=!k||s.t==TM[0]?1:0;N.push(k)});return [N,k]};
const C={macro:'MACRO',memory:'MEMORY',mems:30,times:['PAUSE','AUTO',...Array.from({length:120},(_,i)=>i+1+'sec')],t0:6,tm:TM,fn:FN,sf:SF,inp:INP,F,ext:A.ext,done:'COMPLETE',mv:'r:',pages:[[1,100]],w:{clear:'CLEAR',apply:'APPLY',swap:'swap',copy:'copy',prot:'MEMORY PROTECT is on.'},data,
 sval:s=>s.f==SF[0]?s.v:`${s.v}: ${s.f==SF[1]?lx.D.sn[s.v]||'MEMORY'+s.v:lx.D.mn[s.v]||'MACRO'+s.v}`,
 ask:{move:[()=>['MOVE FUNCTION'],59],cp:[()=>['COPY FUNCTION'],59],del:[()=>['DELETE FUNCTION'],59],copy:[()=>['COPY MACRO SETTINGS'],62],swap:[()=>['SWAP MACRO SETTINGS'],62],save:[n=>[('SAVE '+n).slice(0,20)]],load:[n=>[('LOAD '+n).slice(0,20)]]},
 view(x,v){v.nm=n=>lx.D.mn[n]||'MACRO'+n;if(x.k=='mlist'){v.raw=lx.D.mac[x.n]||[];const [N,k]=recount(x,v);const l=v.raw.map((s,i)=>[N[i],+(!i||s.t==TM[0]),...(F[s.f]&&s.v?F[s.f].row(s.v):[s.f,''])]);v.last=k;if(x.mv!=null){const [r]=l.splice(x.mv,1);l.splice(x.to,0,r)}v.rows=l}
  if(x.k=='mrec')v.last=v.rows.reduce((a,r)=>Math.max(a,r[0]),0);
  if(x.k=='slist'||x.k=='seq'){let k=0;const l=lx.D.seq.map((s,i)=>[x.cp&&i==x.mv?0:++k,name(s),s.f,'',s.t]);if(x.mv!=null){const [r]=l.splice(x.mv,1);l.splice(x.to,0,r)}v.rows=l}if(x.k=='sfn')v.cu=lx.D.seq[x.i].cu;
  if(x.k=='sfn'){const s=lx.D.seq[x.i];v.f[0]=name(s)}},
 items:v=>v.k=='name'?[{id:'n'}]:pages(v,v).p.flat().filter(e=>e.id),
 kinds:H=>({mlist(x,a,b){const l=lx.D.mac[x.n]=lx.D.mac[x.n]||[];if(x.mv!=null)return put(x,l);if(a=='r')lx.go({k:'mfn',n:x.n,i:+b,cur:'fn'});else if(a=='add')lx.add(x);else if(a=='pre'){const s=A.snap();if(!l.length)return A.note('This macro is empty.');lx.macro(x.n,()=>setTimeout(()=>{A.back(s);A.note('Preview: the picture is back as it was. The manual does not say what the unit does after a preview.');A.post()},700))}else x.ed=1},
  mfn(x,a,b){if(a!='b')return H0.mfn(x,a,b);const l=lx.D.mac[x.n],i=x.i;if(b=='del')return lx.ask('del',()=>{l.splice(i,1);lx.pop()});if(b=='cp'&&l.length>9)return A.note('A macro holds 10 functions at most.');lx.pop();place(lx.T(),l,i,b=='cp')},
  mrec(x,a,b){if(a=='pg')return A.note('Work the panel now. Turn VALUE to the second page for CLEAR and APPLY.');H0.mrec(x,a,b)},
  slist(x,a,b){const l=lx.D.seq;if(x.mv!=null)return put(x,l);if(a=='add'){l.push({f:SF[0],v:INP[0],t:'5sec'});x.cur='r:'+(l.length-1);lx.go({k:'sfn',i:l.length-1,cur:'f:1'})}else lx.go({k:'sfn',i:+b,cur:'f:1'})},
  sfn(x,a,b){const l=lx.D.seq,s=l[x.i];if(a=='ed')return lx.go(mlist(s.v));if(a=='nm'){A.note(s.cu?'':'With CUSTOM you can type a name on the unit. The manual does not show that screen for a step, so it is not rebuilt.');s.cu=s.cu?0:1;return}if(a!='b'){x.ed=1;return}
   if(b=='del')return lx.ask('del',()=>{l.splice(x.i,1);lx.pop()});lx.pop();place(lx.T(),l,x.i,b=='cp')},
  files(x,a,b){if(a=='new')return lx.go({k:'name',t:pagesT(x),v:A.newName[x.kind],max:16,at:2,up:x.kind=='macro'?2:1,kind:x.kind,cur:'n'});H0.files(x,a,b)}})};
const H0={};{const k=C.kinds;C.kinds=H=>{Object.assign(H0,H);return k(H)}}
const pagesT=x=>`${x.save?'SAVE':'LOAD'} ${FT[x.kind][0]} DATA`,name=s=>s.n||(s.f==SF[0]?s.v:s.f==SF[1]?lx.D.sn[s.v]||'MEMORY'+s.v:lx.D.mn[s.v]||'MACRO'+s.v);
const place=(x,l,i,cp)=>{if(cp){l.splice(i,0,JSON.parse(JSON.stringify(l[i])));x.cp=1}Object.assign(x,{mv:i,to:i,cur:'r:'+i})};
const put=(x,l)=>lx.ask(x.cp?'cp':'move',()=>{const {mv,to}=x,[r]=l.splice(mv,1);l.splice(to,0,r);delete x.mv;delete x.to;delete x.cp;x.cur='r:'+to});
const mlist=n=>({k:'mlist',n,to0:[1,1],cur:(lx.D.mac[n]||[]).length?'r:0':'add'});
let after=null;const lx=LISTS(C,{...A,ask(t,p,f){const g=after,x=lx.T();after=null;A.ask(t,x.kind?FT[x.kind][1][x.save===0?1:0]:/^s/.test(x.k)?67:p,()=>{f();g&&g()})}});
/* ---------- VALUE and EXIT, where these screens differ from the other Roland lists ---------- */
const CH=['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',...'abcdefghijklmnopqrstuvwxyz0123456789_- '],o={turn:lx.turn,push:lx.push,exit:lx.exit};
const setCh=(x,c)=>{const l=[...x.v.padEnd(x.at-1)];l[x.at-2]=c;x.v=l.join('')};
Object.assign(lx,{C,mlist,
 turn(d,big){const x=lx.T();if(x.k=='name'){if(x.hi){const c=x.v[x.at-2]||' ',i=CH.indexOf(c);setCh(x,CH[Math.max(0,Math.min(CH.length-1,i+d))])}else x.at=Math.max(0,Math.min(1+Math.min(x.max,x.v.length+1),x.at+d));return}
  if(x.k=='mlist'&&x.ed){const i=+x.cur.slice(3);x.to0[i]=Math.max(1,Math.min(100,x.to0[i]+d*(big?10:1)));return}o.turn(d,big)},
 push(){const x=lx.T();if(x.k=='name'){if(x.at>1){if(x.hi)x.hi=0;else{x.hi=1;if(!x.v[x.at-2])setCh(x,'A')}return}
   if(x.kind){if(x.at)return lx.pop();if(!x.v.trim())return A.note('Enter a name first.');const p=lx.st.at(-2);p.nm=x.v.trimEnd();after=()=>{lx.pop();p.cur='new'};return H0.files(p,'save','')}
   if(x.at){x.v=x.def;return}if(!x.v.trim())return A.note('Enter a name first.');const f=x.cb,v=x.v.trimEnd();lx.pop();return f(v)}
  if(x.k=='mlist'&&x.ed){x.ed=0;const i=+x.cur.slice(3),n=x.to0[i];return n==x.n?A.note('Choose another macro.'):lx.xfer(i?'swap':'copy',x.n,n)}o.push()},
 exit(){const x=lx.T();if(x.k=='name'){if(x.hi)x.hi=0;else if(x.at>1){const i=x.at-2;x.v=x.v.slice(0,i)+x.v.slice(i+1)}else lx.pop();return}
  if(x.cp){const l=x.k=='mlist'?lx.D.mac[x.n]:lx.D.seq;l.splice(x.mv,1);x.cur='r:'+x.mv;delete x.mv;delete x.to;delete x.cp;return}if(x.k=='mrec')A.note('Recording stopped, nothing is kept.');o.exit()},
 /* one page of the present screen, in the form that screen.js draws */
 lines(){const x=lx.T();if(!x)return null;const p=lx.page(x);if(x.k=='name')return {title:x.t,pg:' 1',pgs:x.pgs||' 1',lines:nameLines(x),p};const {t,p:P}=pages(x,lx.view()),i=Math.max(0,P.findIndex(g=>g.some(e=>e.id==x.cur)));let l=P[i].flatMap(e=>e.l.map(q=>[q[0],q[1],e.id&&e.id==x.cur?(x.ed?2:1):0]));
  if(x.k=='files'&&x.save)l=foot(x.cur=='new'?'ENTER':'OVERWRITE',x.kind=='preset'?(x.cur=='new'?'':'(EDIT'):'EXIT',l);return {title:t,pg:pad(i+1),pgs:pad(P.length),lines:l,p}},
 page:x=>({mlist:x.mv!=null?59:x.cur[0]=='t'?62:58,mfn:[58,59],mrec:60,slist:x.mv!=null?67:66,sfn:[66,69],seq:[68,69],files:FT[x.kind]?.[1],name:x.kind?FT[x.kind][1][0]:x.pp})[x.k],
 has:n=>(lx.D.mac[n]||[]).length>0,PP});
return lx};
