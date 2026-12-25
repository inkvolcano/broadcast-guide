// FOR-A MFR-RU remote control units: where everything sits on each front panel (mm, x from the middle, y from the top) and the working part of the panels.
// Used by the 3D models (model.js) and by the practice copy (menu.js). Places: drawings on pages 77 to 82 of the MFR-RU manual and FOR-A's product photos.
// Behaviour: pages 12 to 71 of the same manual. The start assignment of the buttons is an example, see EX.
const RU_P=(()=>{
 const row=(n,x0,dx,y,o)=>Array.from({length:n},(_,i)=>({x:x0+dx*i,y,...o})),L1=(x,s,a,b,c)=>({led:[[x,a],[x,b],[x,c]],set:[s,b],rst:[s,c]}),L2=(x,a,b,c,d,e)=>({led:[[x,a],[x,b],[x,c]],set:[x,d],rst:[x,e]});
 const c16={w:15,h:15.6,k:'c'},cW={w:12.2,h:12.2,k:'w'},fW={w:7.6,h:7.6,k:'f'},sm={w:9.2,h:9.2,k:'s'};
 const a16=[...row(4,-158.9,15.9,14.1,{...c16,g:0}),...row(4,-85.9,15.9,14.1,{...c16,g:1}),...row(4,-158.9,15.9,30.3,{...c16,g:0}),...row(4,-85.9,15.9,30.3,{...c16,g:1})];
 const w8=(y,a,b)=>[...row(8,-151,17,y,{...cW,g:a}),...row(8,.8,17,y,{...cW,g:b})];
 const k39=(x0,dx,ys,w,h)=>ys.flatMap(y=>row(13,x0,dx,y,{w,h,k:'o'}).map((k,i)=>({...k,g:i<7?0:1})));
 const P={
 p16ru:{n:'MFR-16RU',H:44,D:34,...L1(-194.9,-184,16,26,35.8),keys:a16,pa:[-14,14],pb:[-14,30.2],max:2},
 p16rud:{n:'MFR-16RUD',H:44,D:34,...L1(-194.9,-184,16.5,26.9,37.2),keys:a16,pa:[-14,14],pb:[-14,30.2],max:2,lcd:[62.8,22,63,19.4],nav:{up:[112,14],enter:[128.9,14],down:[112,30.2],cancel:[128.9,30.2]}},
 p40ru:{n:'MFR-40RU',H:44,D:42,...L1(-194,-183,16.4,26.4,36.2),keys:[17,33].flatMap(y=>[0,1,2,3].flatMap(g=>row(5,-158.9+90.1*g,16,y,{...c16,g}))),max:32,c3:1},
 p16ruw:{n:'MFR-16RUW',H:44,D:27,W:1,...L1(-193.8,-183.6,15.4,25.6,35.6),keys:[...w8(31,0,1),{x:156.9,y:14,...fW,g:2},{x:156.9,y:31.4,...fW,g:2}],max:32},
 p32ruw:{n:'MFR-32RUW',H:44,D:27,W:1,...L1(-193.8,-183.6,15.4,25.6,35.6),keys:[...w8(14,0,1),...w8(31.1,0,1),{x:156.9,y:14,...fW,g:2},{x:156.9,y:31.1,...fW,g:2}],max:32},
 p64ruw:{n:'MFR-64RUW',H:88,D:27,W:1,...L2(-193.6,15.6,25.8,35.8,46,56.3),keys:[...w8(14.1,0,1),...w8(31.3,0,1),...w8(58.1,2,3),...w8(75.3,2,3),...[14.1,31.3,58.1,75.3].map(y=>({x:156.9,y,...fW,g:4}))],max:32},
 p18ru:{n:'MFR-18RU',H:44,D:42,...L1(-194.4,-183.4,16.5,26.4,36.2),keys:row(18,-155.4,18.53,32.1,{w:15.4,h:15.4,k:'n',ny:14}).map((k,i)=>({...k,g:i<9?0:1})),knob:[192.8,22.2,6],max:32,c3:1,strip:[[2.2,14,331,11]]},
 p39ru:{n:'MFR-39RU',H:88,D:44,...L2(-194.6,15.7,26,35.9,46.3,56.1),keys:[...k39(-172.4,20.05,[24.4,50,75.7],19.2,17),...[57.5,75.2].flatMap(y=>row(5,100.7,16.05,y,{w:13,h:13,k:'c',g:2}))],can:[184.5,53],knob:[184.2,73.9,5.4],lcd:[138.8,24.2,77.4,18.6],max:32,c3:1},
 p39rua:{n:'MFR-39RUA',H:88,D:42,...L2(-194.5,16,26.2,36.4,46.5,56.5),keys:[...k39(-173.2,24.17,[21.1,46.1,71.1],21.6,20.2),...[58.6,75.3].flatMap(y=>row(3,165.4,13.1,y,{w:12.4,h:12,k:'c',g:2}))],cd:[145.8,23.6],cs:[174.5,23.6],pg:[[146.3,53],[146.3,74.6]],knob:[200,23.6,5.6],max:32,c3:1},
 p16ruta:{n:'MFR-16RUTA',H:88,D:43,B:215,...L2(-93.6,22.1,32.2,42.2,52.3,62.3),keys:[[31.6,14],[75,57.1]].flatMap(([y,ny],g)=>row(8,-59.4,18.5,y,{w:15.7,h:15.4,k:'n',ny,g})),pa:[-81,31.8],pb:[-81,75.2],lk:[92.2,31.6],knob:[92.7,64.2,6.2],max:32,c3:1,strip:[[5.4,14,147,12],[5.4,57.1,147,12]]}};
 P.p18rua={...P.p18ru,n:'MFR-18RUA'};for(const i in P){P[i].id=i;P[i].bw=P[i].B||430;P[i].nk=P[i].keys.length}
 return P})();
const RU_ND=128,RU_LV=['DESTINATION','SOURCE','LEVEL','PAGE_Grp-All','PAGE_Grp-A','PAGE_Grp-B','PAGE_Grp-C','PAGE_Grp-D','SETTING'];
// Example assignment: MFR-18RUA, 39RUA and 16RUTA as on FOR-A's product photos, the others made up for practice (the manual names no assignment).
const RU_EX=(p,i,pg)=>{const D=n=>({f:'DEST',d:n,l:1}),S=n=>({f:'SRC',s:n,l:1}),w=p.id,k=p.keys[i],M=(...m)=>({f:'MODE',m}),LK=(a,b='NONE')=>({f:'LOCK',a,b,d:0});
 const same=p.keys.filter(q=>q.k==k.k),n=p.keys.slice(0,i).filter(q=>q.g==k.g&&q.k==k.k).length,G=same.filter(q=>q.g==k.g).length;let r;
 if(/16ru$|16rud|16ruta/.test(w)||w=='p16ruw'&&i<16)r=k.g?S(n+1+(pg-1)*8):D(n+1+(pg-1)*8);
 else if(w=='p40ru')r=k.g<2?D(k.g*5+i%5+(i>19?10:0)+1+(pg-1)*20):S((k.g-2)*5+i%5+(i>19?10:0)+1+(pg-1)*20);
 else if(w=='p32ruw'&&i<32)r=k.g?S(n+1+(pg-1)*16):D(n+1+(pg-1)*16);
 else if(w=='p64ruw'&&i<64){const q=n+(k.g>1?16:0)+1+(pg-1)*32;r=k.g%2?S(q):D(q)}
 else if(/18ru/.test(w))r=i<9?D(i+1+(pg-1)*9):S(i-8+(pg-1)*9);
 else if(/39ru/.test(w)&&i<39){const c=i%13,R=i/13|0;r=c<7?D(R*7+c+1+(pg-1)*21):S(R*6+c-6+(pg-1)*18)}
 else if(w=='p39rua')r=[M('PAGE_Grp-A'),M('SETTING'),LK('LOCAL'),M('PAGE_Grp-B'),{f:'NONE'},LK('ALL')][i-39];
 else if(w=='p39ru')r=[M('DESTINATION'),M('SOURCE'),M('LEVEL'),M('PAGE_Grp-All'),M('SETTING'),{f:'TAKE'},{f:'TENKEY'},{f:'SALVO',t:'RU STORE',n:1},LK('OTHER','ALL'),LK('LOCAL')][i-39];
 else r=(w=='p64ruw'?[{f:'TAKE'},{f:'LINK'},LK('OTHER'),LK('LOCAL')]:[{f:'TAKE'},LK('LOCAL')])[i-(p.nk-(w=='p64ruw'?4:2))];
 return r&&((r.d||0)>RU_ND||(r.s||0)>RU_ND)?{f:'NONE'}:r};
const RU_HEX=m=>m.toString(16).toUpperCase().padStart(4,'0');
function RU(id){
 const p=RU_P[id],S={as:{},xp:Array.from({length:RU_ND},(_,d)=>Array(8).fill(d+1)),d:1,s:1,lv:1,pg:[1,1,1,1,1],mode:'DESTINATION',lock:{},local:0,takeMode:'Preset',take:0,pre:{},pick:null,rec:null,salvo:{},link:0,mon:0,prev:0,fl:0,msg:'',held:null,setup:null,menu:null,ten:null,ip:[192,168,1,100],busy:0,ud:null,inhD:{},inhS:{},name:'ASCII',brt:8,pageMode:'UP/DOWN',wrap:1,max:p.max,dst:'Assign',disp:'DST',stat:0,back:{},v:{},asg:null};
 const knob=!!p.knob,m39=id=='p39ru',C=p.keys.map((k,i)=>i);
 const as=(i,pg=S.pg[p.keys[i].g]??1)=>S.as[i+'.'+pg]||RU_EX(p,i,pg)||{f:'NONE'};
 const lvs=m=>[...Array(8).keys()].filter(b=>m>>b&1),low=()=>(lvs(S.lv)[0]??0),src=d=>S.xp[d-1][low()];
 const DN=d=>S.name=='PHY NUM'?'OUT'+d:'DST'+d,SN=s=>S.name=='PHY NUM'?'IN'+s:'SRC'+s,LN=m=>S.name=='PHY NUM'?'LV'+RU_HEX(m):'Level-'+(Math.log2(m&-m)+1);
 const say=t=>{S.msg=t},flash=t=>{S.fl=6;say(t)};
 const put=(d,s,m=S.lv)=>{for(const b of lvs(m))S.xp[d-1][b]=s};
 const locked=d=>{const l=S.lock[d];return l&&(l.t=='ALL'||l.id!=100)};
 const can=d=>{if(S.local){flash('Locked: LOCK LOCAL is on, so this panel cannot change a source.');return 0}if(locked(d)){flash(`Locked: ${DN(d)} has LOCK ${S.lock[d].t}.`);return 0}if(S.inhD[d]){say(`${DN(d)} is inhibited.`);return 0}return 1};
 const takeOn=()=>S.takeMode=='Direct'||S.take;
 const hasTake=()=>C.some(i=>as(i).f=='TAKE');
 function pickD(d){if(d<1||d>RU_ND)return;if(S.rec){S.rec.cur=d;say(`${DN(d)} chosen for the salvo. Now press a source.`)}else{if(S.d==d&&!S.take){S.stat=1;const l=S.lock[d];say(S.local?`${DN(d)}: LOCK LOCAL is on.`:l?`${DN(d)}: LOCK ${l.t}, set by unit ${l.id}.`:`${DN(d)}: not locked.`)}else{S.stat=0;say(`Current destination: ${DN(d)}. It shows ${SN(src(d))}.`)}S.d=d;S.s=src(d);if(S.mon)S.msg+=` MONITOR OUT ${S.mon} now shows this output.`}S.ud=null}
 function pickS(s,d=S.d){if(s<1||s>RU_ND)return;if(S.rec){if(!S.rec.cur){say('Press a destination first.');return}S.rec.x[S.rec.cur]=s;say(`${DN(S.rec.cur)} gets ${SN(s)} in the salvo. Add more, or press SALVO again.`);return}
  if(!can(d))return;if(S.inhS[s]){say(`${SN(s)} is inhibited.`);return}S.s=s;S.stat=0;
  if(hasTake()&&takeOn()){S.pre[d]=s;say(`${DN(d)} gets ${SN(s)} when you press TAKE.`+(S.prev?` The preview output shows ${SN(s)}.`:''));return}put(d,s);say(`Switched: ${DN(d)} now shows ${SN(s)}${S.lv==1?'':' on '+lvs(S.lv).map(b=>'level '+(b+1)).join(', ')}.`)}
 const gset=o=>o.gr||[0,1,2,3];
 function page(g,to){const M=S.max;let n=to;if(n>M)n=S.wrap?1:M;if(n<1)n=S.wrap?M:1;for(const q of g)S.pg[q]=n;S.pg[4]=S.pg[0]}
 function lock(t,d){if(t=='NONE')return;if(t=='LOCAL'){S.local=+!S.local;say(S.local?'LOCK LOCAL is on: this panel can no longer change sources. You can still pick a destination.':'LOCK LOCAL is off.');return}d=d||S.d;const l=S.lock[d];if(l&&l.t==t){delete S.lock[d];say(`${DN(d)} is unlocked.`)}else{S.lock[d]={t,id:100};say(t=='OTHER'?`LOCK OTHER: only this panel can still change ${DN(d)}.`:`LOCK ALL: no panel can change ${DN(d)}, this one included.`)}}
 function run(i,long){const a=as(i),f=a.f;
  if(f=='NONE')return say('No function is assigned to this button on this page.');
  if(f=='DEST')return pickD(a.d);if(f=='SRC')return pickS(a.s);
  if(f=='BUS'){if(can(a.d)){put(a.d,a.s,a.l);say(`Bus button: ${DN(a.d)} now shows ${SN(a.s)}. The current destination stays ${DN(S.d)}.`)}return}
  if(f=='PAGE'){const g=gset(a),k=S.pg[g[0]];if(a.t=='UP')g.forEach(q=>page([q],S.pg[q]+1));else if(a.t=='DOWN')g.forEach(q=>page([q],S.pg[q]-1));else if(a.fw>S.max)return say('That page is over the maximum page number.');else if(k==a.fw){const b=a.rv||S.back[i]||1;page(g,b)}else{S.back[i]=k;page(g,a.fw)}return say(`Page ${S.pg[g[0]]} for group ${g.map(q=>'ABCD'[q]).join(', ')}.`)}
  if(f=='MODE'){const L=a.m,j=L.indexOf(S.mode);S.mode=L[(j+1)%L.length];S.menu=null;S.pick=null;if(S.mode=='SETTING'&&m39)S.menu={k:'SETTING',i:0,st:-1,v:{}};return say(S.mode=='SETTING'?(m39?'Setting mode: turn CONTROL to a menu and press it.':'Setting mode. The list of its menus is under the panel.'):`CONTROL now works in ${S.mode} mode.`)}
  if(f=='LOCK')return lock(long?a.b:a.a,a.d);
  if(f=='TAKE'){if(S.takeMode=='Preset'&&!S.take){S.take=1;return say('TAKE is on. Choose crosspoints, then press TAKE again.')}if(S.local)return flash('Locked: LOCK LOCAL is on.');const L=Object.entries(S.pre).filter(([d])=>!locked(+d));for(const [d,s] of L)put(+d,s);S.pre={};S.take=0;return say(L.length?`TAKE: ${L.length} crosspoint${L.length>1?'s':''} switched at once.`:'Nothing was chosen, so nothing switched.')}
  if(f=='LEVEL'){S.lv=a.l;return say('Current level: '+lvs(S.lv).map(b=>b+1).join(', ')+'.')}
  if(f=='LINK'){S.link=+!S.link;return say(S.link?'LINK is on: crosspoints that are linked in the web control follow the one you switch.':'LINK is off.')}
  if(f=='TENKEY'){if(!/39/.test(id))return say('Only the MFR-39RU and 39RUA have a ten-key mode.');S.ten={c:'SRC-A',n:''};return say('Ten-key mode: choose a category, then type the number.')}
  if(f=='SKIP'){const n=a.t=='BWD'?-(a.n||5):a.n||5;if(S.mode=='SOURCE'){S.pick=Math.min(RU_ND,Math.max(1,(S.pick||src(S.d))+n));return say(`${SN(S.pick)} is chosen. Press CONTROL to switch.`)}if(S.mode=='DESTINATION')return pickD(Math.min(RU_ND,Math.max(1,S.d+n)));return say('SKIP does nothing in this mode.')}
  if(f=='MON'){S.mon=S.mon?0:a.n||1;return say(S.mon?`Monitor output is on. Press a destination to see it on MONITOR OUT ${S.mon}. This needs an MFR-5000 or MFR-8000.`:'Monitor output is off.')}
  if(f=='PREV'){S.prev=S.prev?0:a.d||1;return say(S.prev?`Operation preview is on, at output ${DN(S.prev)}.`:'Operation preview is off.')}
  if(f=='SALVO'){if(a.t=='RU STORE'){if(!/39/.test(id))return say('Only the MFR-39RU and 39RUA can store a salvo on the panel.');if(!S.rec){S.rec={x:{},cur:0};return say('SALVO is ready. Press a destination and then a source, as often as you need.')}if(!Object.keys(S.rec.x).length){S.rec=null;return say('No crosspoints were chosen.')}S.rec.st=S.rec.st||1;return say('Turn CONTROL to a salvo number and press it to store.')}
   if(a.t=='MU RECALL')return say(`Salvo ${a.n} of the main unit is empty here. Main unit salvos are made in the web control.`);const q=S.salvo[a.n];if(!q)return say(`Salvo ${a.n} is empty. Store one with a SALVO button set to RU STORE.`);if(S.local)return flash('Locked: LOCK LOCAL is on.');for(const d in q)if(!locked(+d))put(+d,q[d]);return say(`Salvo ${a.n}: ${Object.keys(q).length} crosspoint(s) switched at once.`)}
  if(f=='DISP'){S.disp=a.t;return say(a.t=='SRC'?'The displays over the destination buttons now show their sources.':'The displays show the destination names.')}}
 // ---------------- ten-key mode (p. 60)
 const TK=['DST-A','DST-B','','SRC-A','SRC-B','','','','7','8','9','0','TENKEY\nCANCEL','DST-C','DST-D','','SRC-C','SRC-D','','','','4','5','6','CANCEL','','DST-E','DST-F','PAGE\nNEXT','SRC-E','SRC-F','PAGE\nNEXT','','','1','2','3','ENTER',''],CAT={A:[1,13],B:[14,20]};
 function tenKey(i){const t=TK[i],T=S.ten;if(!t)return;const z=S.v['TENKEY NO']??1,dir=S.v['TENKEY MOD']=='DIRECT',go=()=>{const r=CAT[T.c[4]];if(!r)return say(`Category ${T.c} is empty in this copy.`);if(T.n==='')return;const n=r[0]+ +T.n-z;T.n='';if(n<r[0]||n>r[1])return say(`${T.c} only holds ${r[0]} to ${r[1]}.`);T.c[0]=='D'?pickD(n):pickS(n)};
  if(t.startsWith('TENKEY')){S.ten=null;return say('Ten-key mode is off.')}if(/^(DST|SRC)-/.test(t)){T.c=t;T.n='';return say(`Category ${t}.`)}if(t=='CANCEL'){T.n='';return say('Number cleared.')}if(t=='ENTER')return go();if(/\d/.test(t)){T.n=(T.n+t).slice(-3);if(dir)go();else say(`${T.c}: ${T.n}. Press ENTER.`)}else say('This copy has no more categories.')}
 // ---------------- SETUP of the panels with plain buttons (p. 46 to 49) and with names (p. 50, 51, 55, 56)
 const NET={RU:{IP:()=>S.eip||S.ip,MASK:()=>[255,255,255,0]},MU:{IP:()=>[192,168,1,12],MASK:()=>[255,255,255,0],GW:()=>[192,168,1,1]}};
 const MAP={p16ru:{d:0,h:4,i:8,b:'pa',c:'pb'},p40ru:{b:9,c:29,D:[12,13,14,15],H:[16,17,18,19],I:[32,33,34,35,36,37,38,39]},p16ruw:{d:0,h:4,i:8,b:16,c:17},p32ruw:{d:8,h:12,i:24,b:32,c:33},p64ruw:{d:8,h:12,i:24,b:64,c:65}};MAP.p16rud=MAP.p16ru;
 const mp=(()=>{const m=MAP[id];if(!m)return;const r=(a,n)=>Array.from({length:n},(_,i)=>a+i);return{b:m.b,c:m.c,D:m.D||r(m.d,4),H:m.H||r(m.h,4),I:m.I||r(m.i,8)}})();
 const restart=()=>{S.setup=null;S.eip=null;S.busy=3;say('Saved. The panel restarts by itself with the new address.')};
 const boot=()=>{S.setup.run=6;say('The PC-LAN port of the main unit restarts. This has no effect with an MFR-4000.')};
 function bits(i,long){const Q=S.setup,m=mp;
  if(i===m.b){S.eip=null;Object.assign(Q,{net:Q.net=='MU'?'RU':'MU',f:'IP',o:Q.o??0,ed:0,ch:0});return say(Q.net=='MU'?'Button B is lit: now you see PC-LAN of the main unit.':'Now you see the panel’s own network settings.')}
  if(i===m.c){S.eip=null;Object.assign(Q,{net:Q.net=='BOOT'?'RU':'BOOT',f:'IP',ed:0,ch:0,k:0});return say(Q.net=='BOOT'?'Button C is lit: hold K, then hold L, to restart PC-LAN.':'Now you see the panel’s own network settings.')}
  if(Q.net=='BOOT'){if(i==m.D[0]){if(!long)return say('Hold this button (K).');Q.k=1;return say('Button L blinks. Hold it to restart PC-LAN.')}if(i==m.D[3]&&Q.k){if(!long)return say('Hold this button (L).');return boot()}return}
  const F=['IP','MASK','GW'],j=m.D.indexOf(i);if(j>=0&&j<3){if(!NET[Q.net][F[j]])return say('Only PC-LAN of the main unit has a gateway.');Q.f=F[j];Q.ed=0;return say(`${Q.net=='RU'?'Panel':'PC-LAN'}: ${{IP:'IP address',MASK:'subnet mask',GW:'default gateway'}[Q.f]}.`)}
  if(j==3){if(!Q.ch)return;if(!long)return say('Hold this button (G) to save.');S.ip=[...S.eip];return restart()}
  const h=m.H.indexOf(i);if(h>=0){Q.o=h;if(long&&Q.net=='RU'&&Q.f=='IP'){Q.ed=1;S.eip=S.eip||[...S.ip];return say('The button blinks. Now the eight buttons below change the number.')}if(Q.ed&&!long){S.eip[h]=0;Q.ch=1;return say('Number cleared to 0.')}Q.ed=0;return say(`Number ${h+1} is ${NET[Q.net][Q.f]()[h]}.`)}
  const b=m.I.indexOf(i);if(b>=0){if(!Q.ed)return say('These eight buttons show the number. Hold a number button (H) to change it.');S.eip[Q.o]^=128>>b;Q.ch=1;say(`Number ${Q.o+1} is now ${S.eip[Q.o]}. Hold G, which blinks, to save.`)}}
 const T16=id=='p16ruta';
 function nameKeys(){const Q=S.setup,o={},two=['IP','MASK','GW'];if(Q.net=='BOOT'){o[2]=Q.run?'PC-LAN\nStartup':'PC-LAN\n[MU]NET';o[T16?7:14]='REBOOT';if(Q.k)o[T16?15:17]='EXEC';return o}
  const N=NET[Q.net];if(T16){const f=Object.keys(N)[Q.fi||0];o[3]=f;N[f]().forEach((v,i)=>o[4+i]=String(v))}else Object.keys(N).forEach((f,j)=>{o[3+j*5]=f;N[f]().forEach((v,i)=>o[4+j*5+i]=String(v))});if(Q.ch)o[T16?15:17]='SAVE';return o}
 function names(i,long){const Q=S.setup;if(i<3){S.eip=null;Object.assign(Q,{net:['RU','MU','BOOT'][i],ed:null,ch:0,k:0,fi:0});return say(['IP address and subnet mask of this panel.','PC-LAN of the main unit: IP address, subnet mask and gateway.','Hold REBOOT, then hold EXEC, to restart PC-LAN of the main unit.'][i])}
  if(Q.net=='BOOT'){if(i==(T16?7:14)){if(!long)return say('Hold REBOOT.');Q.k=1;return say('EXEC appears. Hold it.')}if(i==(T16?15:17)&&Q.k){if(!long)return say('Hold EXEC.');return boot()}return}
  if(T16&&i==3){Q.fi=((Q.fi||0)+1)%Object.keys(NET[Q.net]).length;Q.ed=null;return say(['IP address.','Subnet mask.','Default gateway.'][Q.fi])}
  if(Q.ch&&i==(T16?15:17)){if(!long)return say('Hold SAVE.');S.ip=[...S.eip];return restart()}
  if(Q.net=='RU'&&i>3&&i<8&&!(T16&&Q.fi)){if(!long)return say('Hold this button to change the number above it.');S.eip=S.eip||[...S.ip];if(Q.ed===i-4){S.eip[i-4]=0;Q.ch=1;return say('Number cleared to 0.')}Q.ed=i-4;return say('The number blinks. Turn CONTROL to change it.')}}
 // ---------------- menu display of the MFR-39RU (p. 29 to 36 and 52 to 54)
 const FN=['(NONE)','DEST','SRC','BUS','PAGE','MODE','LOCK','TAKE','LEVEL','LINK','TENKEY','SKIP','MON-OUT','O-PREVIEW','SALVO'],ch=n=>({r:[1,n]}),OO=['OFF','ON'],LV={r:[1,255]},hx=v=>RU_HEX(v),LKS=['NONE','OTHER','ALL','LOCAL'];
 const one=(n,l,o,d,w)=>({n,st:[{k:n,l,...o,d,w}]});
 const btnSt=v=>{const L=[{k:'b',l:'  BTN NO:',r:[1,p.nk],d:1},{k:'p',l:'  PAGE:',r:[1,p.max],d:1},{k:'f',l:'  FUNC:',o:FN,d:'DEST'}],A=(k,l,o,d)=>L.push({k,l:'  '+l+':',...o,d}),D=()=>A('d','DEST',ch(RU_ND),1),SR=()=>A('s','SRC',ch(RU_ND),1),V=()=>A('l','LEVEL',{...LV,x:hx},1);
  switch(v.f){case'DEST':D();V();break;case'SRC':SR();V();break;case'BUS':D();SR();V();break;case'LEVEL':V();break;case'PAGE':A('t','MODE',{o:['JUMP','UP','DOWN']},'JUMP');if((v.t||'JUMP')=='JUMP'){A('fw','PAGE',{r:[1,p.max]},1);A('rv','RETPAGE',{r:[0,p.max],x:n=>n?String(n):'PREV PAGE'},0)}for(const g of 'ABCD')A('g'+g,'GROUP-'+g,{o:OO},'ON');break;case'MODE':for(const m of RU_LV)A('m'+m,m,{o:OO},'ON');break;
   case'LOCK':A('a','LOCK[S]',{o:LKS},'OTHER');if(/OTHER|ALL/.test(v.a||'OTHER'))A('ad','DEST',{r:[0,RU_ND],x:n=>n?String(n):'CURRENT'},0);A('bb','LOCK[L]',{o:LKS},'NONE');if(/OTHER|ALL/.test(v.bb||''))A('bd','DEST',{r:[0,RU_ND],x:n=>n?String(n):'CURRENT'},0);break;
   case'SKIP':A('sk','MODE',{o:['FWD','BWD']},'FWD');A('n','COUNT',ch(128),5);break;case'MON-OUT':A('n','OUT',{r:[1,4]},1);break;case'O-PREVIEW':D();break;case'SALVO':A('sa','MODE',{o:['MU RECALL','RU RECALL','RU STORE']},'MU RECALL');if((v.sa||'MU RECALL')!='RU STORE')A('n','NO',ch(32),1)}
  L.push({k:'x',l:'  EXEC:',o:['NO','YES'],d:'NO'});return L};
 const SETTING=[one('DEF MODE','  ',{o:RU_LV},'DESTINATION'),one('DEF DEST','  DEF  DEST:',ch(RU_ND),1),one('DEF LEVEL','  DEF  LEVEL:',{...LV,x:hx},1),one('DEF PAGE','  DEF PAGE: ',{o:['LAST','SELECT']},'LAST'),...'ABCD'.split('').map(g=>one('DEF PAGE '+g,`  GRP.${g} PAGE: `,{r:[1,32]},1)),one('PAGE MODE','  PAGE MODE :',{o:['UP/DOWN','JUMP']},'JUMP'),one('PAGEASSIGN','  ASIGN : ',{o:['ONE PAGE','ALL PAGE']},'ONE PAGE'),one('WRAPAROUND','  WRAPAROUND: ',{o:OO},'OFF'),
  {n:'DSTINHIBIT',st:[{k:'inD',l:'  DST ',r:[1,RU_ND],d:1},{k:'on',l:' : ',o:OO,d:'OFF',j:1}]},{n:'SRCINHIBIT',st:[{k:'inS',l:'  SRC ',r:[1,RU_ND],d:1},{k:'on',l:' : ',o:OO,d:'OFF',j:1}]},{n:'NAME TYPE',st:[{k:'nt',l:'  ',o:['DST BTN','SRC BTN','LVL BTN'],d:'DST BTN'},{k:'ty',l:' :',o:['PHY NUM','ASCII','KANJI','BITMAP'],d:'PHY NUM',j:1}]},one('TENKEY MOD','  INPUT MODE:',{o:['ENTER','DIRECT']},'ENTER'),one('TENKEY NO','  INPUT START NO:',{r:[0,1]},1),{n:'SALVO CLR',st:[{k:'sc',l:'  NO: ',r:[1,32],d:1}]},{n:'BTN ASSIGN',st:btnSt},{n:'EXIT',st:[]}];
 const VER=['Ver.0.05.1','PS1： Normal'],SETUP=[{n:'IP ADDRESS[RU]',st:[0,1,2,3].map(i=>({k:'ip'+i,ip:i,r:[0,255]})).concat({k:'ask',l:'  RESTART:',o:['NO','YES'],d:'NO'})},{n:'SUBNET MASK[RU]',ro:['255.255.255.000']},{n:'PC-LAN[MU]',st:[{k:'pl',l:'  ',o:['NET','GUI REBOOT'],d:'NET'}]},one('RU CONN ID','  UNIT ID:',{r:[0,255]},0),one('RU CONNECT','  ENABLE:',{o:OO},'OFF'),{n:'BRIGHTNESS',st:[{k:'BTN',l:'  BTN:',r:[1,8],d:8},{k:'MENU',l:' MENU:',r:[1,8],d:8,j:1}]},{n:'BTN ASSIGN',st:btnSt},{n:'VER/ALARM',ro:VER},{n:'REBOOT',st:[{k:'rb',l:'  EXEC:',o:['NO','YES'],d:'NO'}]},{n:'EXIT',st:[]}];
 const steps=()=>{const M=S.menu,it=(M.k=='SETUP'?SETUP:SETTING)[M.i];return it.ro?null:typeof it.st=='function'?it.st(M.v):it.st},item=()=>(S.menu.k=='SETUP'?SETUP:SETTING)[S.menu.i],val=q=>q.ip!=null?S.menu.v[q.k]??S.ip[q.ip]:S.menu.v[q.k]??(q.k.length>3?S.v[q.k]:undefined)??q.d;
 const HL=s=>'\u0001'+s+'\u0002',sub=[['PC-LAN[MU]>IP ADDRESS','192.168.001.012 <ENT>'],['PC-LAN[MU]>SUBNET MASK','255.255.255.000 <ENT>'],['PC-LAN[MU]>GATEWAY','000.000.000.000 <ENT>']];
 function lines(){const M=S.menu;
  if(S.rec?.st)return['SALVO  STORE','  NO: '+HL(String(S.rec.st).padStart(5))+(S.salvo[S.rec.st]?'':' (NEW)')+' <ENT>'];
  if(M){const it=item(),pre=M.k+'>';if(M.sub!=null)return M.sub=='run'?['PC-LAN[MU]>GUI REBOOT','  Startup…']:M.sub=='ask'?['PC-LAN[MU]>GUI REBOOT','  EXEC: '+HL(val({k:'ex',d:'NO'}))+' <ENT>']:sub[M.sub];
   if(M.st<0)return(pre+it.n).length>18?[pre+HL(it.n),'      <ENT>']:[pre+HL(it.n)+' '.repeat(18-(pre+it.n).length)+'<ENT>',''];
   if(it.ro)return it.n=='VER/ALARM'?[HL(VER[0]),VER[1]]:[pre+it.n,'  '+it.ro[0]];
   const L=steps(),q=L[M.st];if(q.ip!=null||q.k=='ask'){const a=[0,1,2,3].map(i=>String(M.v['ip'+i]??S.ip[i]).padStart(3,'0'));if(q.k=='ask')return['RESTART THE UNIT?',q.l+HL(val(q))+' <ENT>'];return[pre+it.n,' '+a.map((x,i)=>i==M.st?HL(x):x).join('.')+'<ENT>']}
   if(it.n=='SALVO CLR'&&!Object.keys(S.salvo).length)return['SALVO DELETE','  (NO SALVO DATA)'];
   const T=(z,on)=>{const v=z.x?z.x(val(z)):String(val(z));return z.l+(on?HL(v.padStart(z.r&&!z.x?String(z.r[1]).length:0)):v)};
   if(q.j||L[M.st+1]?.j){const a=q.j?M.st-1:M.st;return[pre+it.n,T(L[a],!q.j)+T(L[a+1],!!q.j)+' <ENT>']}return[it.n=='SALVO CLR'?'SALVO DELETE':pre+it.n,T(q,1)+' <ENT>']}
  const D=`DST :${String(S.d).padStart(4)} [${DN(S.d).padEnd(11)}]`,lk=S.lock[S.d],P=S.pageMode;
  if(S.mode=='SOURCE')return[`SRC :${String(S.pick||src(S.d)).padStart(4)} [${SN(S.pick||src(S.d)).padEnd(11)}]`,''];
  if(S.mode=='LEVEL')return[`LVL :${RU_HEX(S.lv)} [${LN(S.lv).padEnd(11)}]`,''];
  if(S.mode.startsWith('PAGE')){const g=S.mode.slice(9);return['PAGE ('+P+')',g=='ll'||S.mode=='PAGE_Grp-All'?'  Grp-'+'ABCD'.split('').map((x,i)=>`${x}: ${S.want&&P=='JUMP'?S.want:S.pg[i]}`).join(' '):`  Grp-${g}: ${S.want&&P=='JUMP'?S.want:S.pg['ABCD'.indexOf(g)]}`]}
  if(S.stat)return[D,S.local?'LK-LOCAL [PANEL LOCK  ]':lk?`LK-ID: ${lk.id}[${lk.t=='ALL'?'ALL PANELS  ':'OTHER PANELS'}]`:'LK-OFF   [NOT LOCKED  ]'];
  return[D,`LVL :${RU_HEX(S.lv)} [${LN(S.lv).padEnd(11)}]`]}
 const toAs=v=>{const g=[0,1,2,3].filter(i=>(v['g'+'ABCD'[i]]??'ON')=='ON');switch(v.f??'DEST'){case'(NONE)':return{f:'NONE'};case'DEST':return{f:'DEST',d:v.d||1,l:v.l||1};case'SRC':return{f:'SRC',s:v.s||1,l:v.l||1};case'BUS':return{f:'BUS',d:v.d||1,s:v.s||1,l:v.l||1};case'PAGE':return{f:'PAGE',t:v.t||'JUMP',fw:v.fw||1,rv:v.rv||0,gr:g};case'MODE':{const m=RU_LV.filter(x=>(v['m'+x]??'ON')=='ON');return m.length?{f:'MODE',m}:{f:'NONE'}}case'LOCK':return{f:'LOCK',a:v.a||'OTHER',b:v.bb||'NONE',d:v.ad||0};case'LEVEL':return{f:'LEVEL',l:v.l||1};case'SKIP':return{f:'SKIP',t:v.sk||'FWD',n:v.n||5};case'MON-OUT':return{f:'MON',n:v.n||1};case'O-PREVIEW':return{f:'PREV',d:v.d||1};case'SALVO':return{f:'SALVO',t:v.sa||'MU RECALL',n:v.n||1};default:return{f:v.f}}};
 const saved=t=>{S.busy=3;say((t||'Saved.')+' Leave the power on until BUSY goes out.')};
 function commit(){const M=S.menu,it=item(),v=M.v;M.st=-1;M.v={};
  if(it.n=='BTN ASSIGN'){if(v.x!='YES')return say('Not changed.');S.as[(v.b||1)-1+'.'+(v.p||1)]=toAs(v);return saved(`Button ${v.b||1} on page ${v.p||1} now has ${v.f||'DEST'}.`)}
  if(it.n=='SALVO CLR'){if(!Object.keys(S.salvo).length)return;const n=v.sc||1;delete S.salvo[n];return saved(`Salvo ${n} is cleared.`)}
  if(it.n=='IP ADDRESS[RU]'){if([0,1,2,3].some(i=>v['ip'+i]!=null)){S.ip=[0,1,2,3].map(i=>v['ip'+i]??S.ip[i]);if(v.ask=='YES'){S.menu=null;S.busy=3;return say('The panel restarts with the new address.')}return saved('The address is stored. It works after a restart.')}if(v.ask=='YES'){S.menu=null;S.busy=3;return say('The panel restarts.')}return}
  if(it.n=='REBOOT'){if(v.rb=='YES'){S.menu=null;S.busy=3;return say('The panel restarts.')}return}
  if(it.n.endsWith('INHIBIT')){const q=it.n[0]=='D',n=v[q?'inD':'inS']||1;(q?S.inhD:S.inhS)[n]=v.on=='ON'?1:0;return saved((q?DN(n):SN(n))+(v.on=='ON'?' can no longer be chosen; its button is crossed out.':' can be chosen again.'))}
  if(it.n=='NAME TYPE'){const t=v.ty||'PHY NUM';if(/KANJI|BITMAP/.test(t))return say('This copy has no Japanese names or pictures.');S.name=t;return saved('The buttons show '+(t=='ASCII'?'names.':'numbers.'))}
  if(it.n=='BRIGHTNESS'){S.brt=v.BTN??S.brt;S.v.MENU=v.MENU??S.v.MENU??8;return saved()}
  for(const k in v)S.v[k]=v[k];if(it.n=='PAGE MODE')S.pageMode=v['PAGE MODE']||'JUMP';if(it.n=='WRAPAROUND')S.wrap=+((v.WRAPAROUND||S.v.WRAPAROUND)=='ON');saved()}
 function mTurn(n){const M=S.menu,A=M.k=='SETUP'?SETUP:SETTING;if(M.sub!=null){if(M.sub=='ask')M.v.ex=M.v.ex=='YES'?'NO':'YES';else if(M.sub!='run')M.sub=(M.sub+n+3)%3;return}if(M.st<0){M.i=(M.i+n+A.length)%A.length;return}const q=steps()?.[M.st];if(!q)return;let v=val(q);if(q.r){v+=n;v=v>q.r[1]?q.r[0]:v<q.r[0]?q.r[1]:v}else v=q.o[(q.o.indexOf(v)+n+q.o.length)%q.o.length];M.v[q.k]=v}
 function mPress(){const M=S.menu,it=item();if(M.sub!=null){if(M.sub=='ask'){if(M.v.ex=='YES'){M.sub='run';M.t=6;return say('The PC-LAN port restarts. Not possible with an MFR-4000.')}M.sub=null;M.st=-1;M.v={};return}if(M.sub=='run')return;M.sub=null;M.st=-1;return}
  if(it.n=='EXIT'){S.menu=null;S.mode='DESTINATION';return say('Menu closed.')}if(it.ro){M.st=M.st<0?0:-1;return}if(M.st<0){M.st=0;return}
  if(it.n=='PC-LAN[MU]'){const v=M.v.pl||'NET';M.v={};M.sub=v=='NET'?0:'ask';return}
  M.st++;if(M.st>=steps().length)commit()}
 // ---------------- display of the MFR-16RUD (p. 43 to 45)
 const UF=['(NONE)','DESTINATION','SOURCE','BUS','LOCK','TAKE','LINK','MON-OUT','PREVIEW','SALVO'],LX={NON:'NONE',OTH:'OTHER',ALL:'ALL',LOC:'LOCAL'},rx=t=>Object.keys(LX).find(k=>LX[k]==t);
 const uSteps=A=>({DESTINATION:[['d',ch(RU_ND)]],SOURCE:[['s',ch(RU_ND)]],BUS:[['d',ch(RU_ND)],['s',ch(RU_ND)]],LOCK:[['a',{o:Object.keys(LX)}],['b',{o:Object.keys(LX)}]],'MON-OUT':[['n',{r:[1,4]}]],PREVIEW:[['d',ch(RU_ND)]],SALVO:[['t',{o:['MU','RU']}],['n',ch(32)]]})[A.f]||[];
 function uLines(){const A=S.asg;if(A){const n=x=>String(x).padStart(4),b=(i,x)=>A.st==i&&A.st?HL(x):x,F=A.f;
   if(A.st==0)return[HL(F),''];if(F=='DESTINATION'||F=='PREVIEW')return[F.padEnd(11)+'▷'+b(1,n(A.v.d)),`[${DN(A.v.d).padEnd(14)}]`];if(F=='SOURCE')return[F.padEnd(11)+'▷'+b(1,n(A.v.s)),`[${SN(A.v.s).padEnd(14)}]`];
   if(F=='BUS')return['BUS D▷'+b(1,n(A.v.d)),'    S▷'+b(2,n(A.v.s))];if(F=='LOCK')return['LOCKS▷ '+b(1,A.v.a)+'  CUR','LOCKL▷ '+b(2,A.v.b)+'  CUR'];if(F=='MON-OUT')return['MON-OUT▷'+b(1,n(A.v.n)),''];if(F=='SALVO')return['SALVO▷ '+b(1,A.v.t)+' '+b(2,n(A.v.n)),''];return[F,'']}
  const u=S.ud;return[(u=='S'?'D : ':'D ▸ ')+(DN(S.d).padStart(8)),(u=='S'?'S ▸ ':'S : ')+(u=='S'?HL(SN(S.pick||src(S.d)).padStart(8)):SN(src(S.d)).padStart(8))]}
 function nav(k,long){const A=S.asg,n=k=='up'?1:k=='down'?-1:0;
  if(A){if(k=='cancel'){S.asg=null;return say('Not changed.')}if(n){if(A.st==0){A.f=UF[(UF.indexOf(A.f)+n+UF.length)%UF.length];return say(`Function: ${A.f}. Press ENTER.`)}const [q,o]=uSteps(A)[A.st-1];let v=A.v[q];if(o.r){v+=n;v=v>o.r[1]?o.r[0]:v<o.r[0]?o.r[1]:v}else v=o.o[(o.o.indexOf(v)+n+o.o.length)%o.o.length];A.v[q]=v;return}
   if(++A.st>uSteps(A).length){const v=A.v,R={'(NONE)':{f:'NONE'},DESTINATION:{f:'DEST',d:v.d,l:1},SOURCE:{f:'SRC',s:v.s,l:1},BUS:{f:'BUS',d:v.d,s:v.s,l:1},LOCK:{f:'LOCK',a:LX[v.a],b:LX[v.b],d:0},TAKE:{f:'TAKE'},LINK:{f:'LINK'},'MON-OUT':{f:'MON',n:v.n},PREVIEW:{f:'PREV',d:v.d},SALVO:{f:'SALVO',t:v.t+' RECALL',n:v.n}}[A.f];S.as[A.i+'.'+S.pg[p.keys[A.i].g]]=R;S.asg=null;return saved(`Button ${A.i+1} now has ${A.f}.`)}return say('Choose the value with ↑ or ↓, then press ENTER.')}
  if(k=='enter'&&long){S.held=S.held=='enter'?null:'enter';return say(S.held?'ENTER is held down. Now press the button that needs another function.':'ENTER released.')}
  if(S.ud=='S'){if(k=='cancel'){S.ud=null;S.pick=null;return say('Not switched.')}if(k=='enter'){const s=S.pick||src(S.d);S.ud=null;S.pick=null;return pickS(s)}S.pick=((S.pick||src(S.d))+n-1+RU_ND)%RU_ND+1;return say(`${SN(S.pick)} blinks. Press ENTER to switch.`)}
  if(n){S.d=(S.d+n-1+RU_ND)%RU_ND+1;S.stat=0;return say(`Destination ${DN(S.d)}. Press ENTER, then choose the source.`)}if(k=='enter'){S.ud='S';S.pick=null;return say('The arrow is on the source line. Choose with ↑ or ↓.')}}
 // ---------------- everything you can press
 function key(i,long){S.stat=0;if(S.busy>0&&!S.setup)S.busy=Math.min(S.busy,1);
  if(S.setup){if(S.setup.run)return;return mp?bits(i,long):p.keys[0].k=='n'?names(i,long):0}
  if(typeof i!='number')return;const k=p.keys[i];if(S.ten&&k.k=='o')return tenKey(i);
  if(S.menu&&item().n=='BTN ASSIGN'&&S.menu.st>=0){S.menu.v.b=i+1;S.menu.st=1;return say(`Button ${i+1} chosen. Now the page.`)}
  if(S.held=='enter'){S.held=null;const a=as(i),f={DEST:'DESTINATION',SRC:'SOURCE',MON:'MON-OUT',PREV:'PREVIEW',NONE:'(NONE)'}[a.f]||a.f;S.asg={i,f,st:0,v:{d:a.d||1,s:a.s||1,a:rx(a.a)||'OTH',b:rx(a.b)||'NON',n:a.n||1,t:(a.t||'MU').slice(0,2)}};return say(`Button ${i+1} blinks. Choose a function with ↑ or ↓, then ENTER.`)}
  if(S.asg&&S.asg.kn){if(S.asg.i==i){S.asg=null;return say('Not changed.')}return}
  if(S.held=='knob'){S.held=null;const a=as(i);if(id=='p39ru'||!/DEST|SRC|NONE/.test(a.f))return say('CONTROL only changes source, destination and empty buttons.');if(a.f=='DEST'&&S.dst=='Disable')return say('Set to Disable in the web control: nothing happens.');S.asg={kn:1,i,x:a.f=='DEST'&&S.dst=='Crosspoint',f:a.f=='DEST'?'DEST':'SRC',n:a.f=='DEST'?(S.dst=='Crosspoint'?src(a.d):a.d):a.s||1,d:a.d};return say(S.asg.x?`Turn CONTROL to choose the source for ${DN(a.d)}, then press it.`:'Turn CONTROL to the channel for this button, then press CONTROL.')}
  const a=as(i);if(typeof S.held=='number'){const A=as(S.held);if(i==S.held){S.held=null;return say('Button released.')}if(a.f=='SRC'){const s=S.xp[S.d-1][low()];S.chop=S.chop?0:a.s;S.chopK=S.chop?i:null;if(S.chop)say(`CHOP: ${DN(S.d)} shows ${SN(a.s)} as long as you press it. Press once more to let go.`);else say(`CHOP: back to ${SN(A.s)}.`);return}}
  if(long&&a.f=='SRC'&&!S.rec&&!takeOnly()){pickS(a.s);if(src(S.d)==a.s){S.held=i;S.chop=0;say(`${SN(a.s)} is on ${DN(S.d)} and held down. Now press another source to compare (CHOP).`)}return}
  run(i,long)}
 const takeOnly=()=>hasTake()&&takeOn();
 function other(k,long){// setup, reset, pa, pb, lk, up, down, enter, cancel, cd, cs, left, right, knob
  if(k=='reset'){const n=RU(id);Object.assign(S,n.S);return say('RESET: the panel starts again. This copy also goes back to its first example.')}
  if(k=='setup'){S.ten=S.asg=S.rec=null;S.held=null;if(S.setup||S.menu?.k=='SETUP'){S.setup=S.menu=null;S.eip=null;return say('Setup closed.')}
   if(m39){S.menu={k:'SETUP',i:0,st:-1,v:{}};return say('Setup menu: turn CONTROL to an item and press it.')}if(id=='p39rua'){S.setup={x:1};return say('Setup is open and BUSY is orange. The manual lists the menus (below), but does not picture them on the buttons.')}S.setup={net:'RU',f:'IP',o:0,ed:mp?0:null};return say(mp?'Setup Menu mode: all lights are orange. The lit button in the group of four shows which number of the IP address you see.':'Setup Menu mode: the displays show the IP address and the subnet mask.')}
  if(S.setup){if(k=='cs'&&S.setup.x){S.setup=null;return say('EXIT: setup closed.')}if(mp&&(k=='pa'||k=='pb'))return bits(k,long);if((k=='left'||k=='right')&&S.setup.ed!=null&&!mp){const e=S.setup.ed,n=k=='left'?-1:1;S.eip[e]=(S.eip[e]+n+256)%256;S.setup.ch=1;return say(`Number ${e+1} is now ${S.eip[e]}. Hold SAVE when you are ready.`)}return}
  if(['up','down','enter','cancel'].includes(k)&&p.nav)return nav(k,long);
  if(k=='cancel'){if(S.menu){if(S.menu.sub!=null){S.menu.sub=null;S.menu.st=-1;return}if(S.menu.st>=0){S.menu.st=-1;S.menu.v={};return say('Back to the list.')}S.menu=null;S.mode='DESTINATION';return say('Menu closed.')}S.rec=null;return}
  if(k=='pa'||k=='pb'){const g=k=='pa'?0:1;if(p.max==2){if(long)return lock(g?'ALL':'LOCAL');page([g],S.pg[g]%2+1);return say(`Group ${'AB'[g]}: page ${S.pg[g]}.`)}const m='PAGE_Grp-'+'AB'[g];S.mode=S.mode==m?'DESTINATION':m;return say(S.mode==m?`CONTROL now changes the page of group ${'AB'[g]}.`:'CONTROL chooses the destination again.')}
  if(k=='lk')return lock(long?'ALL':'OTHER');
  if(k=='cd'){if(S.rec?.st){S.rec=null;return}S.stat=+!S.stat;return say(S.stat?'The button now shows the lock status.':'The button now shows the level.')}
  if(k=='cs'){if(S.rec?.st){S.rec=null;return say('Not stored.')}if(S.mode=='SETTING'){S.mode='DESTINATION';return say('Setting mode closed.')}return}
  if(!knob)return;const n=k=='left'?-1:k=='right'?1:0;
  if(S.rec?.st){if(n){S.rec.st=(S.rec.st+n+31)%32+1;return say(`Salvo ${S.rec.st}${S.salvo[S.rec.st]?'':' is new'}. Press CONTROL to store.`)}S.salvo[S.rec.st]={...S.salvo[S.rec.st],...S.rec.x};const q=S.rec.st;S.rec=null;return saved(`Salvo ${q} is stored on this panel.`)}
  if(S.menu)return n?mTurn(n):mPress();
  if(S.asg?.kn){const A=S.asg;if(n){A.n=(A.n+n-1+RU_ND)%RU_ND+1;return say(`${A.f=='SRC'||A.x?SN(A.n):DN(A.n)}. Press CONTROL to confirm.`)}S.asg=null;if(A.x){if(can(A.d)){put(A.d,A.n);say(`${DN(A.d)} now shows ${SN(A.n)}.`)}return}S.as[A.i+'.'+S.pg[p.keys[A.i].g]]=A.f=='DEST'?{f:'DEST',d:A.n,l:1}:{f:'SRC',s:A.n,l:1};return saved('The button has a new channel.')}
  if(k=='knob'&&long){S.held=S.held=='knob'?null:'knob';return say(S.held?'CONTROL is held down. Now press the button you want to change.':'CONTROL released.')}
  if(S.mode=='DESTINATION'){if(n){S.d=(S.d+n-1+RU_ND)%RU_ND+1;S.stat=0;S.pick=null;say(`Current destination: ${DN(S.d)}.`)}return}
  if(S.mode=='SOURCE'){if(n){S.pick=((S.pick||src(S.d))+n-1+RU_ND)%RU_ND+1;return say(`${SN(S.pick)} is chosen. Press CONTROL to switch.`)}if(S.pick){const s=S.pick;S.pick=null;pickS(s)}return}
  if(S.mode=='LEVEL'){if(n){const b=(low()+n+8)%8;S.lv=1<<b;say(`Level ${b+1}.`)}return}
  if(S.mode.startsWith('PAGE')){const g=S.mode=='PAGE_Grp-All'?[0,1,2,3]:['ABCD'.indexOf(S.mode.slice(-1))];if(n){if(S.pageMode=='JUMP'){S.want=((S.want||S.pg[g[0]])+n-1+S.max)%S.max+1;return say(`Page ${S.want}. Press CONTROL to go there.`)}g.forEach(q=>page([q],S.pg[q]+n));return say(`Page ${S.pg[g[0]]}.`)}if(S.want){page(g,S.want);S.want=0;say(`Page ${S.pg[g[0]]}.`)}}}
 // ---------------- what the panel shows
 const COL=(i,a)=>{const c=i%13;if(id=='p39rua'&&i<39)return'wwyyggccbbmmr'[c];if(id=='p18rua')return i<6?'y':i<12?'r':'g';if(a.f=='SRC')return'g';if(a.f=='DEST')return p.c3?'y':'g';return p.c3?'w':'g'};
 function face(i){const a=as(i),f=a.f,o={t:'',on:0,c:COL(i,a)};
  if(f=='DEST'){o.t=DN(a.d);if(S.disp=='SRC'&&p.keys[i].k=='n')o.t=SN(src(a.d));o.on=+(S.d==a.d);if(S.pre[a.d]&&takeOn())o.bl=1;if(S.rec&&(S.rec.cur==a.d||S.rec.x[a.d]))o.bl=o.on=1;if(S.lock[a.d]&&S.d==a.d&&p.c3)o.c='r';if(S.inhD[a.d])o.x=1}
  if(f=='SRC'){o.t=SN(a.s);const now=S.chop||(S.pre[S.d]&&takeOn()?S.pre[S.d]:S.mode=='SOURCE'&&S.pick?S.pick:src(S.d));o.on=+(now==a.s);if(S.pre[S.d]==a.s&&takeOn())o.bl=1;if(S.rec){o.on=+Object.values(S.rec.x).includes(a.s);o.bl=o.on}if(S.local||S.inhS[a.s])o.x=1}
  if(f=='BUS'){o.t=SN(a.s)+'\n'+DN(a.d);o.on=+(src(a.d)==a.s);if(S.local)o.x=1}
  if(f=='PAGE'){const g=gset(a),G=g.length==4?'All':g.map(q=>'ABCD'[q]).join('');o.t=a.t=='UP'?'PageUp\n'+G:a.t=='DOWN'?'PageDwn\n'+G:`Page> ${a.fw}\n${G}`;o.on=+(a.t=='JUMP'&&S.pg[g[0]]==a.fw);if(a.t=='JUMP'&&a.fw>S.max)o.x=1}
  if(f=='MODE'){const m=a.m.includes(S.mode)?S.mode:a.m[0];o.on=+a.m.includes(S.mode);o.t=m=='DESTINATION'?DN(S.d):m=='SOURCE'?SN(S.pick||src(S.d)):m=='LEVEL'?`LVL ${String(low()+1).padStart(3)}\n${LN(S.lv)}`:m=='SETTING'?'MODE\nSETTING':m=='PAGE_Grp-All'?'Page\nGrp-All':`Page ${S.want&&o.on?S.want:S.pg['ABCD'.indexOf(m.slice(-1))]}\nGrp-${m.slice(-1)}`}
  if(f=='LOCK'){const two=a.a!='NONE'&&a.b!='NONE',t=a.a!='NONE'?a.a:a.b,l=S.lock[a.d||S.d],on=[a.a,a.b].find(x=>x=='LOCAL'?S.local:l&&l.t==x);o.t=on?'LOCK\n'+on:two?'LOCK':t=='LOCAL'?'LOCK\nLOCAL':a.d?`LOCK\n${t=='OTHER'?'OTH':'ALL'} ${a.d}`:'LOCK\n'+t;o.on=+!!on;if(on&&S.fl)o.bl=1}
  if(f=='TAKE'){o.t='TAKE';o.on=+takeOn();o.bl=+(Object.keys(S.pre).length>0)}if(f=='LEVEL'){o.t=LN(a.l);o.on=+(S.lv==a.l)}if(f=='LINK'){o.t='LINK';o.on=S.link}if(f=='TENKEY')o.t='TENKEY';if(f=='SKIP')o.t='SKIP\n'+a.t;if(f=='MON'){o.t='MONITOR\nOUT  '+a.n;o.on=+!!S.mon}if(f=='PREV'){o.t='PREVIEW\n    '+a.d;o.on=+!!S.prev}if(f=='SALVO'){o.t=a.t=='RU STORE'?'SALVO':`SALVO\n${a.t.slice(0,2)}  ${a.n}`;o.on=+(a.t=='RU STORE'&&!!S.rec)}if(f=='DISP'){o.t=a.t+'\nNAME';o.on=+(S.disp==a.t)}
  if(S.asg?.i==i){o.bl=o.on=1;if(S.asg.kn)o.t=S.asg.f=='SRC'||S.asg.x?SN(S.asg.n):DN(S.asg.n)}if(S.held===i)o.dn=1;return o}
 function view(){const Q=S.setup,o={k:[],led:['g',0,0],x:{}};
  if(S.busy)o.led[1]='o';const l=S.lock[S.d];o.led[2]=S.local?'g':l?(l.t=='ALL'||l.id!=100?'r':'o'):0;if(S.fl&&S.fl%2)o.led[2]=0;
  if(Q&&!Q.x)o.led=['o','o','o'];if(Q?.x)o.led[1]='o';if(S.menu?.k=='SETUP')o.led=['o','o','o'];
  if(Q&&mp){const on={},bl={};if(Q.run){if(Q.run%2)mp.I.forEach(i=>on[i]=1);on[mp.c]=1}else if(Q.net=='BOOT'){on[mp.c]=1;if(Q.k)bl[mp.D[3]]=1}else{if(Q.net=='MU')on[mp.b]=1;on[mp.D[['IP','MASK','GW'].indexOf(Q.f)]]=1;(Q.ed?bl:on)[mp.H[Q.o]]=1;const v=NET[Q.net][Q.f]()[Q.o];mp.I.forEach((i,b)=>{if(v&128>>b)on[i]=1});if(Q.ch)bl[mp.D[3]]=1}
   o.k=C.map(i=>({t:'',c:'g',on:+!!(on[i]||bl[i]),bl:+!!bl[i]}));for(const q of ['pa','pb'])if(on[q])o.x[q]=1}
  else if(Q&&!Q.x){const N=nameKeys(),sv=T16?15:17,lit={RU:0,MU:1,BOOT:2}[Q.net];o.k=C.map(i=>({t:N[i]||'',c:'g',w:1,on:+(i==lit||(Q.ch&&i==sv)||(Q.net=='BOOT'&&i==(T16?7:14)&&Q.k)),bl:+(Q.ed===i-4&&i>3&&i<8||Q.ch&&i==sv)}))}
  else if(S.ten)o.k=C.map(i=>i<39?{t:TK[i],c:/^(DST|SRC)/.test(TK[i])?'g':'y',on:+(S.ten.c==TK[i]||(/^TENKEY/.test(TK[i])&&0)),...(TK[i].startsWith('TENKEY')&&S.ten.n?{t:'TENKEY\n'+S.ten.n}:{})}:face(i));
  else if(Q?.x)o.k=C.map(i=>({t:'',c:'w',on:0}));else o.k=C.map(face);
  if(!Q){if(p.max==2){if(S.pg[0]==2)o.x.pa=1;if(S.pg[1]==2)o.x.pb=1}else{if(S.mode=='PAGE_Grp-A')o.x.pa=1;if(S.mode=='PAGE_Grp-B')o.x.pb=1}if(S.lock[S.d])o.x.lk=1}
  if(m39)o.l=lines();if(p.nav)o.l=uLines();
  if(p.cd){const l=S.lock[S.d],r=S.rec?.st;o.cd=r?'STORE\n'+String(r).padStart(7):DN(S.d)+(S.stat?'\n'+(S.local?'LK LOCAL':l?'LK '+l.id:'LK OFF'):'');o.cs=r?'CANCEL':S.mode=='SETTING'||Q?'EXIT':SN(S.pick||src(S.d));o.pg=S.pg.slice(0,4).map(n=>String(n).padStart(2,'0'));o.pgh=S.mode=='PAGE_Grp-All'?[0,0,0,0]:'ABCD'.split('').map(g=>+(S.mode.startsWith('PAGE_Grp-')&&S.mode!='PAGE_Grp-'+g))}
  o.h=S.held;o.b=S.brt;return o}
 const live=()=>S.fl||S.busy||S.setup?.run||S.menu?.sub=='run'||0;
 function tick(){if(S.fl)S.fl--;if(S.busy)S.busy--;if(S.setup?.run&&!--S.setup.run){S.setup.k=0;say('PC-LAN is ready again.')}if(S.menu?.sub=='run'&&!--S.menu.t){S.menu.sub=null;S.menu.st=-1;say('PC-LAN is ready again.')}}
 return{S,p,key,other,view,tick,live,as,say,SETUP,SETTING,set:(i,pg,a)=>{S.as[i+'.'+pg]=a;saved(`Button ${i+1}, page ${pg}: ${a.f}.`)}}}
// Draws the text of one small display (name display, OLED button, menu display)
function RU_TXT(c,w,h,t,o={}){const L=String(t).split('\n'),R={r:'#ff4038',g:'#3fe04a',y:'#ffd83a',o:'#ff9a2e',b:'#3f9bff',w:'#e9f4f6',c:'#3fe0da',m:'#c065ff'},f=R[o.c]||R.w,inv=o.on;c.fillStyle=inv?f:'#06070a';c.fillRect(0,0,w,h);if(t){c.fillStyle=inv?'#0a0b0d':f;c.textAlign='center';c.textBaseline='middle';const n=Math.max(...L.map(l=>l.length),4),z=Math.min(w*1.55/n,h*(L.length>1?.42:.6));c.font=`600 ${z}px "Roboto Mono","DejaVu Sans Mono",Consolas,monospace`;L.forEach((l,i)=>c.fillText(l,w/2,h*(L.length>1?.28+.45*i:.53),w*.94))}if(o.x){c.strokeStyle=inv?'#0a0b0d':f;c.lineWidth=Math.max(1,h*.05);c.beginPath();c.moveTo(w*.08,h*.12);c.lineTo(w*.92,h*.88);c.moveTo(w*.92,h*.12);c.lineTo(w*.08,h*.88);c.stroke()}}
function RU_LCD(c,w,h,L,n,col){const [bg,fg]=col;c.fillStyle=bg;c.fillRect(0,0,w,h);const cw=w*.94/n,z=Math.min(cw*1.62,h*.42);c.font=`500 ${z}px "Roboto Mono","DejaVu Sans Mono",Consolas,monospace`;c.textBaseline='middle';c.textAlign='center';(L||[]).forEach((l,r)=>{let x=0,hi=0;for(const q of l){if(q=='\u0001'){hi=1;continue}if(q=='\u0002'){hi=0;continue}const X=w*.03+cw*(x+.5),Y=h*(.28+.44*r);if(hi){c.fillStyle=fg;c.fillRect(X-cw/2,Y-h*.2,cw+.6,h*.4)}c.fillStyle=hi?bg:fg;if(q!=' ')c.fillText(q,X,Y,cw*1.05);x++}})}
if(typeof module!='undefined')module.exports={RU,RU_P,RU_EX};
