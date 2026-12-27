/* AV-HS400A practice panel. Screens and steps follow the operating instructions, pages 9 to 17 and 23 to 100, and the setting menu table on pages 109 to 115. */
(()=>{const $=q=>document.querySelector(q),M=HS400_MENUS,esc=t=>String(t).replace(/[&<>"]/g,m=>`&#${m.charCodeAt()};`),mi=id=>M.findIndex(m=>m.id==id),FN=['F2','F3','F4','F5'],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const xdef=n=>n==1?'Black':n==10?'CBGD':'IN'+(n-1),ab=v=>({Black:'B',CBGD:'G',CBAR:'C',FMEM1:'F1',FMEM2:'F2',None:'—'})[v]||v.slice(2);
const s={on:true,m:mi('KEY'),sub:{},v:{},pend:{},ask:null,over:null,msg2:null,brd:{I1:'',I2:'',O1:'',O2:''},nm:{},
 bus:{PGM:'IN1',PST:'IN2',KEYF:'IN3',KEYS:'IN4',PinP:'IN5',DSKF:'IN6',DSKS:'IN7',AUX:'IN1'},del:'KEY',src:{KEY:0,DSK:0},air:'PGM',
 ly:{KEY:0,PinP:0,DSK:0,FTB:0},run:{},sel:{BKGD:1,KEY:0},mode:{BKGD:'MIX',KEY:'MIX'},fader:0,end:0,auto:null,nr:0,rev:0,
 func:1,pad:'BKGD',page:{BKGD:0,KEY:0},pat:{BKGD:[0,5],KEY:[0,5]},store:{},fm:{},card:null,files:[],sc:{mode:null,sel:null,yes:0,f:0}};
let msg='<b>Practice panel</b>Press FUNC, so that it is lit, and then one of the 12 pattern buttons to open its menu. F1 chooses the sub menu, F2 to F5 change the values above them.';const say=(a,b='')=>{msg=`<b>${esc(a)}</b>${esc(b)}`};
const PAGES=['WIPE','SQ','SL','3D'],nopat=(p,n)=>p==1&&n==11||p==2&&n>9;
/* ---- menu values ---- */
const menu=()=>M[s.m],fi=(m,b,n)=>M[m].subs[b].f.findIndex(x=>x&&x.n==n),loc=(m,sub,n)=>{const a=mi(m),b=M[a].subs.findIndex(x=>x.n==sub);return [a,b,fi(a,b,n)]},gv=(m,sub,n,by)=>{const [a,b,i]=loc(m,sub,n);return s.v[`${a}|${b}|${i}`+(by!=null?'|'+by:'')]??M[a].subs[b].f[i].d},pv=(m,sub,n,v,by)=>{const [a,b,i]=loc(m,sub,n);s.v[`${a}|${b}|${i}`+(by!=null?'|'+by:'')]=v};
const cur=()=>{const m=menu(),n=s.sub[s.m]||0;return {m,S:m.subs[n],no:n+1,f:m.subs[n].f,k:`${s.m}|${n}`}};
const fmt=()=>gv('SYSTEM','Format','Mode'),sd=()=>/^(480|576)/.test(fmt()),fps=()=>({'59.94i':30,'50i':25,'59.94p':60,'50p':50})[fmt().split('/')[1]],hz50=()=>/50[ip]/.test(fmt());
const board=n=>{const q=/^IN([5-8])$/.exec(n);if(q)return s.brd[q[1]<7?'I1':'I2'];const w=/^OUT([3-6])$/.exec(n);return w?s.brd[w[1]<5?'O1':'O2']:''},slotOf=n=>({'IN-SL1':'I1','IN-SL2':'I2','OUT-SL1':'O1','OUT-SL2':'O2'})[n];
const mv=c=>c.S.n=='Multi1',byv=(c,f)=>mv(c)&&f.mv?raw(c,0)+raw(c,2):raw(c,f.by),key=(c,i)=>{const f=c.f[i];return c.k+'|'+i+(f&&f.by!=null?'|'+byv(c,f):'')};
function opts(c,f){if(!f.o)return null;if(f.mv&&/^Upper/.test(raw(c,2)))return ['PGM','PVW','AUX','KeyOut'];if(f.pos){const n=parseInt(raw(c,0));return n==4?f.o.slice(0,4):n==8?[...f.o.slice(0,6),...f.o.slice(8)]:f.o}
 if(c.S.n=='Input'&&f.n=='Mode'){const g=raw(c,0),L=['Normal'];if(/^1080/.test(fmt()))L.push('D by D');if(/[5-8]/.test(g)){L.push('UC');if(board(g)=='M1')L.push('Auto')}return L}
 if(f.n=='Trim'&&c.m.id=='WIPE'&&sd())return ['Off','On'];if(f.n=='Size'&&raw(c,1)=='Ana')return f.o.slice(0,4);if(f.n=='Scale'&&c.S.n=='DVIOut'&&raw(c,2)!='SXGA')return f.o.slice(0,3);if(f.n=='Delay'&&hz50())return ['75H','1F'];if(f.n=='CTL'&&gv('SYSTEM','System','Protcol')=='P/TDirt')return ['1','None'];return f.o}
const HP={'1080/59.94i':[-1100,1099],'1080/50i':[-1320,1319],'720/59.94p':[-825,824],'720/50p':[-990,989],'480/59.94i':[-429,428],'576/50i':[-432,431]},rng=f=>f.n=='H-Phase'?[...HP[fmt()],0]:f.r;
const OD={OUT1:'Multi',OUT2:'AUX',OUT3:'Multi',OUT4:'AUX',OUT5:'Multi',OUT6:'AUX'};
function raw(c,i){const f=c.f[i];if(!f)return '';if(f.xsig){const n=raw(c,0);return n=='—'?'—':s.v['x'+n]??xdef(+n)}if(f.board)return HS400_BOARDS[s.brd[slotOf(raw(c,0))]][1];
 if(f.by!=null&&!f.mv&&raw(c,f.by)=='—')return '—';if(c.S.n=='Input'&&f.n=='Mode'&&sd())return 'Normal';if(f.n=='FS'&&(board(raw(c,0))=='M3'||gv('IN/OUT','OutPhs','System')=='0H'))return 'On';if(c.S.n=='Output'&&f.n=='Output')return s.v[key(c,i)]??OD[raw(c,0)];
 const v=s.v[key(c,i)];if(f.mv){const p=raw(c,2);return v??(p=='Upper-L'?'PGM':p=='Upper-R'?'PVW':'IN'+p)}const L=f.o&&(f.pos||f.n=='Trim'&&c.m.id=='WIPE'||f.n=='Delay')?opts(c,f):null;if(L){const x=v??f.d;return L.includes(x)?x:f.n=='Trim'?(x=='Off'?'Off':sd()?'On':'16:9'):L[0]}if(f.n=='BBSetup'&&hz50())return '0IRE';return v??f.d}
const PT=()=>/^P\/T/.test(gv('SYSTEM','System','Protcol')),KT=()=>gv('KEY','KEY','Type');
const shut=(c,i)=>{const f=c.f[i],n=f&&f.n;if(!f)return 'Nothing is set here.';if(f.by!=null&&!f.mv&&raw(c,f.by)=='—')return 'Choose the signal with F2 first.';if(f.xsig&&raw(c,0)=='—')return 'Choose the button with F2 first.';
 if(f.brd){const g=raw(c,0);if(!f.brd.includes(board(g)))return `${g} has no board for this setting. It needs the ${f.brd.map(b=>HS400_BOARDS[b][0]).join(', or the ')} board. You can put one in below the panel.`}
 if(c.S.n=='Input'&&n=='Mode'){if(sd())return 'In an SD format the mode is always Normal.';if(frz(raw(c,0)))return 'The mode cannot change while the input is frozen.'}if(n=='FS'){if(board(raw(c,0))=='M3')return 'A DVI input always has its frame synchronizer on.';if(gv('IN/OUT','OutPhs','System')=='0H')return 'With 0H in OutPhs all frame synchronizers are on.'}
 if(c.m.id=='KEY'&&c.S.n=='Adjust'&&(n=='Clip'&&/Chroma|Full/.test(KT())||n=='Gain'&&/Chroma|Full/.test(KT())))return 'Clip and Gain do not work with '+KT()+'.';if(n=='LumKey'&&KT()!='Lum')return 'LumKey works when Type is Lum.';if(n=='4:3Auto'&&sd())return '4:3Auto works with HD formats only.';if(n=='16:9SQ'&&!sd())return '16:9SQ can be chosen in an SD format only.';if(n=='BBSetup'&&hz50())return 'At 50 Hz the level is always 0 IRE.';if(n=='EditEN'&&PT())return 'With a camera protocol EditEN shows a dash.';if((n=='Tally'&&c.S.n=='CamCTL1'||n=='Power'&&c.S.n=='CamCTL2')&&gv('SYSTEM','System','Protcol')!='P/TDirt')return n+' works only when Protcol is P/TDirt, in the sub menu System.';if(n=='Hue'&&c.S.n=='CmpsitIn'&&hz50())return 'Hue works in the 59.94 formats only.';if(n=='XPT'&&c.S.n=='PSMEM'&&raw(c,0)!='Recall')return 'XPT counts for Recall.';return ''};
const dash=(c,i)=>{const f=c.f[i];return c.m.id=='KEY'&&c.S.n=='Adjust'&&/Clip|Gain/.test(f.n)&&/Chroma|Full/.test(KT())||f.n=='EditEN'&&PT()};
const num=v=>String(v).replace(/^-(?=\d)/,'−'),pend=(c,i)=>s.pend[key(c,i)],frz=n=>gv('FREEZE','Freeze','Freeze',n)=='On';
/* ---- the two lines ---- */
const P7=(t,n=7)=>String(t).padStart(n).slice(-n),N7=(t,n=7)=>String(t).padEnd(n).slice(0,n);
const list=()=>s.files.filter(f=>s.sc.sel==2?/^S/.test(f[0]):/^I/.test(f[0])).map(f=>f[1]);
function cardLines(t1,t2){const c=s.sc,md=s.card==null?'No Card':(c.pend??c.mode??'—'),star=md==c.mode;const sel=c.sel==null?'—':c.mode=='Delete'&&c.sel<2?'FMEM':['FMEM1','FMEM2','System'][c.sel],F=list()[c.f]||'';let h=N7('',15),b=N7('',15);
 if(star&&c.mode=='Init'){h='Init?  |  Exec↓';b=P7(c.yes?'Yes':'No')+'|       '}else if(star&&c.mode=='Save')h='SaveFile  Exec↓';else if(star&&c.mode=='Load'){h='LoadFile  Exec↓';b=N7(F,15)}else if(star&&c.mode=='Delete'){h='DelFile?'+P7(c.yes?'Yes↓':'No');b=N7(F,15)}
 return [t1+'Mode↓  |Select |'+h,t2+P7((star?'✽':'')+md)+'|'+P7(sel)+'|'+b]}
const nameOf=n=>s.nm[n]??={p:'CAM',n:1,u:('CAM'+n.slice(2)).padEnd(6),c:0,ch:'A'};
function lines(){if(!s.on)return [null,''];if(s.over)return s.over;const c=cur(),S=c.S,A=N7(S.n,8)+'|',t2=N7(`${c.no}/${c.m.subs.length}`.padStart(5),8)+'|',col=(f,g)=>[1,2,3,4,5,6,7,8,9,10].map(n=>String(f(n)).padEnd(Math.max(String(n).length,g(n).length)+1)).join('');
 if(S.card){if(s.msg2)return s.msg2;return cardLines(A,t2)}
 if(S.frz)return [A+'FRZ:'+col(n=>frz(sig(n))?'✽':'',n=>''),t2+'XPT:'+col(n=>n,n=>'')];
 if(S.xs)return [A+'SIG:'+col(n=>ab(sig(n)),n=>ab(sig(n))),t2+'XPT:'+col(n=>n,n=>ab(sig(n)))];
 if(S.ip){const four=S.f.length==4;return [A+N7(S.ip,23)+(four?'|  Save↓':''),t2+(four?c.f.map((f,i)=>P7(raw(c,i))).join('|'):'')]}
 if(S.n=='CardInfo')return [A+'Images |FreeSpace      |GetInf↓',t2+P7(s.card==null?'—':s.files.filter(f=>f[0]=='I').length)+'|'+P7('—',15)+'|'];
 const a=[],b=[];for(let i=0;i<4;i++){const f=c.f[i],q=f&&pend(c,i);if(!f){a.push(N7(''));b.push(N7(''));continue}
  if(f.time){const sec=raw(c,2)=='Sec';a.push(N7('TransTime',15));b.push(sec?P7(Math.floor(tm(c)/fps())+'s')+'|'+P7(tm(c)%fps()+'f'):N7('',8)+P7(tm(c)+'f'));i++;continue}
  if(f.name){const g=raw(c,0),ty=raw(c,1),N=nameOf(g);if(g=='—'||ty=='Defalt'){a.push(N7('Name',15));b.push(P7(g=='—'?'—':'INPUT'+g.slice(2))+N7('',8))}else if(ty=='Preset'){a.push('Name   |NO.(✽)↓');b.push(P7(N.p+'✽')+'|'+P7(N.n))}else{a.push('Name   |  (■)↓ ');b.push(P7([...N.u].map((x,j)=>j==N.c?'■':x).join(''))+'|'+P7(N.ch))}break}
  if(f.span==2){a.push(N7(f.n+(f.a?'↓':''),15));b.push(P7((q==null?'✽':'')+(q??raw(c,i)),15));i++;continue}
  let v=dash(c,i)?'—':num(q??raw(c,i));if(f.act)v=f.ask&&s.ask?(s.ask.yes?'YES':'No'):f.copy?(raw(c,0)=='KEY'?'BKGD':'KEY'):f.to||'';else if(f.a&&!f.tog&&f.n!='Load'&&!f.act2&&q==null&&v!='—')v='✽'+v;if(f.act2&&q==null&&v!='—'&&s.v[key(c,i)])v='✽'+v;
  if(c.S.n=='PSMEM'&&f.n=='NO.Sel')v=(s.store[v]?'■':'')+v;if(f.mv&&v=='AUX')v='['+(({CBGD:'CBG',CBAR:'BAR',FMEM1:'FM1',FMEM2:'FM2'})[s.bus.AUX]||s.bus.AUX)+']';
  a.push(N7(f.ask&&s.ask?'Init?':f.n+(f.a?'↓':'')));b.push(f.to||f.copy?N7(v):P7(v))}
 return [A+a.join('|'),t2+b.join('|')]}
const tm=c=>Math.min(999,+(s.v[c.k+'|t']??fps())),layT=n=>{const b=M[0].subs.findIndex(x=>x.n==n);return Math.min(999,+(s.v[`0|${b}|t`]??fps()))/fps()*1000};
const fix=(x,p)=>x.toFixed(p).replace(/^-(0(\.0+)?)$/,'$1');
/* ---- dials ---- */
function turn(n,d,big=1){if(!s.on)return;s.over=null;s.msg2=null;const m=menu(),dir=Math.sign(d);if(s.ask&&n!=2)s.ask=null;
 if(n==1){s.pend={};s.sub[s.m]=clamp((s.sub[s.m]||0)+dir,0,m.subs.length-1);const c=cur();return say('F1: '+c.S.n,`Sub menu ${c.no} of ${m.subs.length} in ${m.id}.`)}
 const i=n-2,c=cur(),f=c.f[i];if(c.S.card)return cardTurn(i,dir);
 if(c.f[i-1]?.time||f?.time){const sec=raw(c,2)=='Sec';s.v[c.k+'|t']=clamp(tm(c)+dir*(f?.time&&sec?fps():big),0,999);return say('Transition time','Longest time: 999 frames, that is '+Math.floor(999/fps())+' s '+999%fps()+' f in this video format.')}
 if(c.S.n=='Multi3'&&i>1){const g=raw(c,0),ty=raw(c,1);if(g=='—'||ty=='Defalt')return say(FN[i]+' does nothing','Choose the input, then Preset or User at Type, and press F3.');const N=nameOf(g);if(ty=='Preset'){const L=['C','CAM','CG','CGV','CGK','PC','V','VTR','VCR'];if(i==2)N.p=L[clamp(L.indexOf(N.p)+dir,0,8)];else N.n=clamp(N.n+dir,1,9)}else if(i==2)N.c=clamp(N.c+dir,0,5);else{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ';N.ch=L[(L.indexOf(N.ch)+dir+L.length)%L.length]}return say(FN[i]+' name','Press F5 to enter it.')}
 const why=shut(c,i);if(why)return say(FN[i]+(f?': '+f.n:''),why);if(f.show)return say(f.n,f.w);if(f.ask){if(s.ask)s.ask.yes=dir>0?1:0;return say(f.n,s.ask?'Press F2 to confirm.':f.w)}if(f.act)return say(f.n,f.w);if(f.tog)return say(f.n,'Press F5.');
 let v=pend(c,i)??raw(c,i);if(f.o){const L=opts(c,f);v=L[clamp((L.indexOf(v)<0?(dir>0?-1:0):L.indexOf(v))+dir,0,L.length-1)]}else{const [a,b,p]=rng(f),u=10**-p,o=c.f.findIndex(x=>x&&x.n=={Left:'Right',Right:'Left',Top:'Bottom',Bottom:'Top'}[f.n]);let x=v=='—'?a:+v+dir*u*big;x=clamp(x,a,b);if(o>=0){const y=+raw(c,o);x=/Left|Bottom/.test(f.n)?Math.min(x,y):Math.max(x,y)}v=fix(x,p);if(o>=0&&c.S.n=='TrimAdj'&&gv('PinP','Trim','Manual')=='Pair')s.v[key(c,o)]=fix(-x,p)}
 if(f.xsig)s.v['x'+raw(c,0)]=v;else if(f.a&&!f.part){v==raw(c,i)&&!f.act2&&f.n!='Load'?delete s.pend[key(c,i)]:s.pend[key(c,i)]=v}else s.v[key(c,i)]=v;
 if(f.n=='Marker'&&v=='On')pv('KEY','KEY','Type','Chroma');if(c.S.n=='KEY'&&f.n=='Type'&&v!='Linear'){s.src.KEY=0}if(c.S.n=='DSK'&&f.n=='Type'&&v=='Lum')s.src.DSK=0;
 say(FN[i]+': '+f.n+' '+num(v),(f.a&&!f.part?'Press '+FN[i]+' to use it. ':'')+f.w)}
function reset(n){if(!s.on||n<2)return press(n);const c=cur(),i=n-2,f=c.f[i];if(c.f[i-1]?.time||f?.time){delete s.v[c.k+'|t'];return say('Start value','1 second.')}if(!f||!f.r||f.part||f.blank||shut(c,i))return press(n);delete s.pend[key(c,i)];s.v[key(c,i)]=f.d;say('Held down: '+f.n+' '+num(f.d),'Holding a dial brings a number back to its start value. The network, date and time do not do this.')}
function press(n){if(!s.on)return;s.over=null;const c=cur(),i=n-2,f=c.f[i];if(n==1)return say('F1','Turn F1 to choose the sub menu.');if(c.S.card)return cardPress(i);
 if(c.S.n=='Multi3'&&i==3){const g=raw(c,0),ty=raw(c,1);if(g=='—'||ty=='Defalt')return say('F5 does nothing yet','Choose the input, then Preset or User at Type.');const N=nameOf(g);if(ty=='User')N.u=N.u.slice(0,N.c)+N.ch+N.u.slice(N.c+1);return say('Entered','The multi view display shows '+g.slice(2)+' : '+(ty=='User'?N.u.trim():N.p+N.n)+'.')}
 const why=shut(c,i);if(why)return say(FN[i],why);
 if(f.tog){const v=raw(c,i)=='On'?'Off':'On';s.v[key(c,i)]=v;if(v=='On')pv('IN/OUT','Input','FS','On',raw(c,0));return say('Freeze '+v,v=='On'?'The lamp ON beside the pattern buttons is lit now.':'')}
 if(f.ask){if(!s.ask){s.ask={yes:0};return say(f.ask,'Turn F2 to YES or No and press again.')}const y=s.ask.yes;s.ask=null;if(!y)return say('Cancelled');const k=mi('SYSTEM'),keep=['NetWork1','NetWork2','NetWork3','Date','Time'].map(x=>k+'|'+M[k].subs.findIndex(S=>S.n==x)+'|');s.v=Object.fromEntries(Object.entries(s.v).filter(([q])=>keep.some(x=>q.startsWith(x))));s.nm={};s.pat={BKGD:[0,5],KEY:[0,5]};s.page={BKGD:0,KEY:0};s.nr=s.rev=0;s.sel={BKGD:1,KEY:0};s.mode={BKGD:'MIX',KEY:'MIX'};return say('Factory settings are back','Network, date and time stay as they were.')}
 if(f.act){if(f.copy){const a=raw(c,0),b=a=='KEY'?'BKGD':'KEY';for(const j of [1,2])s.v[c.k+'|'+j+'|'+b]=raw(c,j);return say('Copied to '+b)}
  if(f.n=='Sample')return raw(c,0)=='On'?say('Sample taken','On the switcher Adjust1 and Adjust2 now get the values of that colour. Here they stay, because there is no picture.'):say('Set Marker to On first');
  if(c.S.n=='PSMEM'){const md=raw(c,0),no=raw(c,1);if(md=='—')return say('Choose Store, Recall or Clear with F2 first');if(md=='Store'){s.store[no]=snap();return say('Stored in number '+no)}if(!s.store[no])return say('Number '+no+' is empty');if(md=='Clear'){delete s.store[no];return say('Number '+no+' is empty now')}if(raw(c,2)=='—')return say('Choose at XPT first','Enable also brings back the chosen pictures.');apply(s.store[no],raw(c,2)=='Enable');return say('Number '+no+' is back',raw(c,2)=='Enable'?'With the chosen pictures.':'The chosen pictures stay.')}
  if(c.S.n=='FMEM'){const fm=raw(c,1);s.fm[fm]=1;return say('Still stored in '+fm,'Taken from the AUX bus. To use it, give '+fm+' a picture button in the XPT menu. It is lost when you switch off.')}
  if(f.n=='Set'){if([0,1,2].some(j=>raw(c,j)=='—'))return say('Not set yet','Fill in all three values first.');return say(c.S.n+' set')}return say(f.n,f.w)}
 if(!f.a||f.show)return say(FN[i]+': '+f.n,f.r?'Hold the dial down to go back to the start value.':'No press needed here. The setting counts as soon as you turn.');
 if(c.S.ip)return say('Saved','Switch the switcher off and on to use the new address.');
 const v=pend(c,i)??raw(c,i);delete s.pend[key(c,i)];
 if(f.n=='Load'){s.v[key(c,i)]=v;const set=(...a)=>a.forEach((x,j)=>s.v[c.k+'|'+j]=x);if(v=='White')set('0.0','0.0','100.0');else if(v=='Black')set('0.0','0.0','0.0');else{set('—','—','—');return say(v+' loaded','Hue, Sat and Lum change with it. The manual does not list their numbers, so they show a dash here.')}return say(v+' loaded')}
 if(f.act2){v=='Init'?delete s.v[key(c,i)]:s.v[key(c,i)]=v;return say(v=='Init'?'Back to the factory levels':'Automatic setting: '+v,v=='Init'?'':'A star shows that it was done.')}
 s.v[key(c,i)]=v;if(c.S.n=='Input'&&f.n=='Mode'&&v!='Normal')pv('IN/OUT','Input','FS','On',raw(c,0));say(f.n+' set to '+num(v),f.w)}
/* ---- memory card ---- */
function cardTurn(i,d){const c=s.sc,L=['Load','Save','Init','Delete'];if(s.card==null)return say('No card','Put a memory card in with the button below the panel.');
 if(i==0){const x=c.pend??c.mode,v=L[clamp((x==null?(d>0?-1:0):L.indexOf(x))+d,0,3)];v==c.mode?delete c.pend:c.pend=v;return say('F2: '+v,'Press F2, so that a star stands at it.')}
 if(!c.mode||c.pend)return say(FN[i]+' does nothing yet','Press F2 first to choose the mode.');if(i==1&&c.mode!='Init'){const k=c.mode=='Delete'?[0,2]:[0,1,2],q=k.indexOf(c.sel);c.sel=k[clamp((q<0?(d>0?-1:0):q)+d,0,k.length-1)];c.f=0;return say('F3: '+(c.sel==2?'all settings':'a still'))}
 if(i==2&&/Load|Delete/.test(c.mode)){c.f=clamp(c.f+d,0,Math.max(0,list().length-1));return say('F4: file',list().length?'':'There is no such file on the card.')}if(i==3&&/Init|Delete/.test(c.mode)){c.yes=d>0?1:0;return say('F5: '+(c.yes?'Yes':'No'),c.yes?'Press F5 to go on.':'')}say(FN[i],'Nothing to turn here.')}
function cardPress(i){const c=s.sc;s.msg2=null;if(s.card==null)return say('No card','Put a memory card in with the button below the panel.');
 if(i==0){if(c.pend){c.mode=c.pend;delete c.pend}c.yes=0;c.sel=null;c.f=0;if(!c.mode)return say('Turn F2 first');if(c.mode!='Init'&&!s.card){c.mode=null;s.msg2=['SDCard  |This card is not usable','  3/4   |Please initialize it'];return say('Card not usable yet','Choose Init with F2 first. That erases the card.')}return say(c.mode+' chosen',c.mode=='Init'?'Turn F5 to Yes and press F5. Everything on the card is erased.':'Choose with F3 and press F5.')}
 if(i!=3||!c.mode||c.pend)return say(FN[i],'Nothing to press here.');if(c.mode=='Init'){if(!c.yes)return say('Not started','Turn F5 to Yes first.');s.card=1;s.files=[];c.yes=0;c.mode=null;return say('Card formatted','It now has the folders HS400/SYSTEM and HS400/IMAGE.')}
 if(c.sel==null)return say('Choose with F3 first');const F=list(),t=c.sel==2?'S':'I';if(c.mode=='Save'){let n=0;const nm=()=>'HS0705311000'+String(n).padStart(2,'0');while(s.files.some(f=>f[1]==nm()&&f[0]==t))n++;s.files.push([t,nm()]);s.msg2=['SDCard  |∙∙∙Saving File∙∙∙','  3/4   |'+nm()];return say('Saved',(t=='I'?'A still becomes a BMP file.':'The settings become a file with the ending hs4.')+' The name is the example from the manual. Turn a dial to go back to the menu.')}
 if(!F.length)return say('No file','Save something on the card first.');if(c.mode=='Load'){s.msg2=['SDCard  |∙∙∙Loading File∙∙∙','  3/4   |'+F[c.f]];return say('Loaded',c.sel==2?'All settings come back.':'The still is now in FMEM'+(c.sel+1)+'.')}if(!c.yes)return say('Not deleted','Turn F5 to Yes first.');s.files.splice(s.files.findIndex(f=>f[0]==t&&f[1]==F[c.f]),1);c.f=0;c.yes=0;say('File deleted')}
/* ---- preset memory ---- */
const cp=x=>JSON.parse(JSON.stringify(x)),KEEP=['TIME','WIPE','COLOR','KEY','CHR KEY','DSK','PinP'],mine=k=>KEEP.includes(M[+k.split('|')[0]]?.id);
const snap=()=>cp({bus:s.bus,sel:s.sel,mode:s.mode,nr:s.nr,ly:s.ly,pat:s.pat,v:Object.fromEntries(Object.entries(s.v).filter(([k])=>mine(k)))});
function apply(x,xp){x=cp(x);if(xp)Object.assign(s.bus,x.bus);s.sel=x.sel;s.mode=x.mode;s.nr=x.nr;s.ly=x.ly;s.pat=x.pat;s.run={};s.auto=null;s.fader=s.end;for(const k in s.v)if(mine(k))delete s.v[k];Object.assign(s.v,x.v)}
/* ---- the 12 buttons, FUNC and the pattern buttons ---- */
let dn=0,dt0=0;const jump=(m,sub)=>{s.over=null;s.msg2=null;s.pend={};s.m=mi(m);s.sub[s.m]=M[s.m].subs.findIndex(x=>x.n==sub);say(m+' menu, '+sub,'Pressing a button twice quickly opens its menu.')};
function num12(n){const k=s.pad,p=s.page[k];if(s.func){s.over=null;s.msg2=null;s.pend={};s.ask=null;s.m=n-1;return say(menu().id+' menu',menu().w)}
 const dbl=dn==n&&Date.now()-dt0<450;dn=n;dt0=Date.now();if(nopat(p,n))return say('No pattern here','Page '+PAGES[p]+' has no pattern '+n+'.');s.pat[k]=[p,n];say('Pattern '+PAGES[p]+' no. '+n,'For the '+(k=='KEY'?'key':'main picture')+'. Choose WIPE in the transition area to use it.');
 if(dbl&&n==5){if(p==0||p==1){const q=p?'SQPos':'WIPEPos';pv('WIPE',q,'Select',k);jump('WIPE',q)}else if(p==2&&k=='KEY')jump('KEY','FlyKEY')}}
/* ---- picture buttons ---- */
const sig=n=>s.v['x'+n]??xdef(n),row=r=>r!='AUX'?r:s.del=='KEY'||s.del=='DSK'?s.del+(s.src[s.del]?'S':'F'):s.del;
const onAir=v=>{const A=[s.bus[s.air]];if(s.auto||s.fader!=s.end)A.push(s.bus[other()]);return A.includes(v)||s.ly.KEY&&s.bus.KEYF==v||s.ly.DSK&&s.bus.DSKF==v||s.ly.PinP&&s.bus.PinP==v};
function xpt(r,n){const v=sig(n);if(v=='None')return say('Button '+n+' has no signal','The picture does not change.');s.bus[row(r)]=v;s.over=['XPTStats|SIG:'+v,'        |XPT:'+n];say((r=='AUX'?({KEYF:'Key fill',KEYS:'Key source',DSKF:'DSK fill',DSKS:'DSK source',PinP:'PinP',AUX:'AUX output'})[row(r)]:r)+': '+v,'Button '+n+'. The LCD shows the signal of a button while you hold it down. Turn a dial or open a menu to go on.')}
function dele(k){s.over=null;const dbl=lk==k+'!'&&Date.now()-lt<450;if((k=='KEY'||k=='DSK')&&s.del==k){const lum=k=='KEY'?KT()!='Linear':gv('DSK','DSK','Type')=='Lum';if(lum){s.src[k]=0;return say(k+': fill only','With this key type there is no separate key signal, so the button stays amber.')}s.src[k]^=1}s.del=k;
 say(k+(k=='KEY'||k=='DSK'?(s.src[k]?' source (green)':' fill (amber)'):''),'The AUX row now chooses '+(k=='AUX'?'the picture of the AUX output.':k=='PinP'?'the small picture.':s.src[k]?'the signal that cuts the hole.':'the picture that fills the hole.'))}
/* ---- transitions ---- */
let raf=null,last=0;const other=()=>s.air=='PGM'?'PST':'PGM',busy=()=>!!(s.auto&&s.auto.go)||Object.keys(s.run).length>0;
function swap(){if(gv('SYSTEM','System','BusMode')=='PGM/PST')[s.bus.PGM,s.bus.PST]=[s.bus.PST,s.bus.PGM];else s.air=other();if(s.nr)s.rev^=1}
const finish=()=>{if(s.sel.BKGD)swap();if(s.sel.KEY)s.ly.KEY^=1};
function tick(t){const dt=last?t-last:16;last=t;const a=s.auto;if(a&&a.go){a.p+=dt/a.t;if(a.p>=1){s.auto=null;finish();s.fader=s.end;say('Transition ready')}else s.fader=s.end?100-a.p*100:a.p*100}for(const k in s.run){const r=s.run[k];r.p+=dt/r.t*r.d;if(r.p>=1||r.p<=0){s.ly[k]=r.p>=1?1:0;delete s.run[k]}}if(busy())raf=requestAnimationFrame(tick);else{raf=null;last=0}draw(1)}
const start=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
function auto(){if(s.auto){s.auto.go^=1;start();return say(s.auto.go?'AUTO goes on':'AUTO is held','Press AUTO again to '+(s.auto.go?'hold it.':'go on.'))}s.auto={go:1,p:Math.abs(s.fader-s.end)/100,t:Math.max(1,layT(s.sel.BKGD?'BKGD':'KEY'))};start();say('AUTO','The transition takes '+(s.auto.t/1000).toFixed(1)+' seconds, set in the TIME menu.')}
function layer(k){const r=s.run[k];if(r){r.d*=-1;return say(k+' turns back')}s.run[k]={p:s.ly[k]?.999:.001,d:s.ly[k]?-1:1,t:Math.max(1,layT(k))};start();say(k+(s.ly[k]?' goes out':' comes in'),k=='FTB'?'Fade to black of the whole programme. The red picture button turns amber.':'')}
function fader(x){if(!s.on)return;x=+x;s.auto=null;s.fader=x;if(s.end?x<=0:x>=100){s.end=s.end?0:100;s.fader=s.end;finish();say('Transition ready')}else say('Fader','The transition is ready when the fader reaches the other end.')}
/* ---- positioner ---- */
function joy(x,y,z){const c=cur(),id=c.m.id,go=(m,sub,n,d,step,by)=>{const [a,b,i]=loc(m,sub,n),f=M[a].subs[b].f[i],[lo,hi,p]=f.r;pv(m,sub,n,fix(clamp(+gv(m,sub,n,by)+d*step,lo,hi),p),by)};
 if(id=='PinP'){go(id,'Position','X-Pos',x,1);go(id,'Position','Y-Pos',y,1);go(id,'Position','Size',z,1);return say('Positioner: PinP',`X ${num(gv(id,'Position','X-Pos'))}, Y ${num(gv(id,'Position','Y-Pos'))}, size ${gv(id,'Position','Size')}`)}
 if(id=='WIPE'&&/Pos$/.test(c.S.n)){const b=raw(c,0);go(id,c.S.n,'X-Pos',x,1,b);go(id,c.S.n,'Y-Pos',y,1,b);return say('Positioner: '+c.S.n+', '+b,`X ${num(raw(c,1))}, Y ${num(raw(c,2))}`)}
 if(c.S.n=='FlyKEY'){go(id,'FlyKEY','X-Pos',x,1);go(id,'FlyKEY','Y-Pos',y,1);go(id,'FlyKEY','Size',z,1);return say('Positioner: flying key',`X ${num(raw(c,0))}, Y ${num(raw(c,1))}, size ${raw(c,2)}`)}
 if(id=='CHR KEY'&&c.S.n=='Auto')return raw(c,0)=='On'?say(z?'The sample frame changes size':'The sample frame moves','Press Z to take the sample.'):say('Set Marker to On first');
 if(/^CamCTL/.test(c.S.n)){if(!PT())return say('No camera control yet','Set Protcol to P/TCont or P/TDirt in the sub menu System first.');return say(gv('SYSTEM','CamCTL2','PosCont')=='PanTilt'?(x?'Camera pans':y?'Camera tilts':'Z does nothing here'):(x?'Camera focuses':y?'Camera zooms':'Z does nothing here'),'Pressing Z changes between pan and tilt, and zoom and focus.')}
 say('The positioner does nothing in this menu','It works in PinP, in WIPEPos and SQPos, in FlyKEY, in CHR KEY Auto and in CamCTL1 and CamCTL2.')}
function zp(hold){const c=cur();if(hold){const S=c.m.id=='PinP'?['PinP','Position']:c.S.n=='FlyKEY'?['KEY','FlyKEY']:c.m.id=='WIPE'&&/Pos$/.test(c.S.n)?['WIPE',c.S.n]:null;if(!S)return say('Holding Z','Nothing to put back in this menu.');const by=S[0]=='WIPE'?raw(c,0):null;for(const f of M[mi(S[0])].subs.find(x=>x.n==S[1]).f)if(f&&f.r)pv(S[0],S[1],f.n,f.d,by);return say('Place and size are back at the start values')}
 if(c.S.n=='Auto'&&c.m.id=='CHR KEY')return press(5);if(/^CamCTL/.test(c.S.n)){const v=gv('SYSTEM','CamCTL2','PosCont')=='PanTilt'?'Zm/Focs':'PanTilt';pv('SYSTEM','CamCTL2','PosCont',v);return say('Positioner: '+(v=='PanTilt'?'pan and tilt':'zoom and focus'))}say('Z','Hold Z down to put the place and the size back.')}
/* ---- user buttons ---- */
const UF={PinPPVW:['PinP','PinP','PVW'],DSKPVW:['DSK','DSK','PVW'],EditEN:['SYSTEM','System','EditEN'],GPIEN:['SYSTEM','GPI','GPIEN'],OSD:['IN/OUT','OSD','OSD']},uf=i=>gv('SYSTEM','Button','USER'+i),ulit=i=>{const f=uf(i);return UF[f]&&!(f=='EditEN'&&PT())?gv(...UF[f])=='On':false};
function user(i){const f=uf(i);if(/^Str/.test(f)){s.fm['FMEM'+f.slice(-1)]=1;return say('Still stored in FMEM'+f.slice(-1),'Taken from the AUX bus. The button is lit for a moment only.')}if(f=='EditEN'&&PT())return say('EditEN does not work now','A camera protocol is chosen.');const v=gv(...UF[f])=='On'?'Off':'On';pv(...UF[f],v);say(f+': '+v)}
/* ---- everything by name ---- */
let lk='',lt=0;function act(a,hold){const dbl=a==lk&&Date.now()-lt<450;let q;const done=()=>{lk=a;lt=Date.now()};
 if(a=='pow'){s.on=!s.on;if(!s.on){s.fm={};s.auto=null;s.run={}}return say(s.on?'Switcher on':'Switcher off',s.on?'':'The switch is on the rear. The stills in FMEM1 and FMEM2 are gone.')}
 if(a=='card'){s.card=s.card==null?0:null;s.files=[];s.msg2=null;s.sc={mode:null,sel:null,yes:0,f:0};return say(s.card==null?'Card taken out':'New card put in',s.card==null?'':'The switcher must format it first: MEMORY menu, SDCard, Init.')}
 if(!s.on)return say('The switcher is off','Switch it on first.');
 if(q=a.match(/^t(\d)([+-])$/))return turn(+q[1],q[2]=='+'?1:-1,hold||1);if(q=a.match(/^p(\d)$/))return hold?reset(+q[1]):press(+q[1]);if(q=a.match(/^(PGM|PST|AUX)(\d+)$/))return xpt(q[1],+q[2]);if(q=a.match(/^u(\d)$/))return user(+q[1]);if(q=a.match(/^n(\d+)$/))return num12(+q[1]);
 if(q=a.match(/^D(KEY|DSK|PinP|AUX)$/)){if(dbl&&q[1]!='AUX'){done();const k=q[1];if(k!='PinP')s.src[k]=0;return k=='PinP'?jump('PinP','Position'):k=='DSK'?jump('DSK','Adjust'):KT()=='Chroma'?jump('CHR KEY','Auto'):jump('KEY','Adjust')}done();return dele(q[1])}
 if(q=a.match(/^S(CLN|PVW|PGM)$/)){if(s.del!='AUX')return say(q[1],'This button works when AUX is lit at AUX BUS DELEGATION.');s.bus.AUX=q[1];return say('AUX output: '+q[1],({CLN:'The programme without the DSK title.',PVW:'The preview.',PGM:'The programme.'})[q[1]])}
 if(a=='FUNC'){s.func=1;return say('FUNC','The 12 buttons now open the menus that are printed below them.')}
 if(q=a.match(/^P(BKGD|KEY)$/)){const k=q[1];if(!s.func&&s.pad==k)s.page[k]=(s.page[k]+1)%4;s.func=0;s.pad=k;return say(k+' PATT, page '+PAGES[s.page[k]],'The 12 buttons now choose a wipe pattern. Press again for the next page.')}
 if(a=='BKGD'||a=='KEY'){if(dbl){lk='';return jump('TIME',a)}done();s.sel={BKGD:+(a=='BKGD'),KEY:+(a=='KEY')};return say(a+' chosen','On the switcher you press BKGD and KEY together to choose both. Here there is a button for that.')}
 if(a=='both'){s.sel={BKGD:1,KEY:1};return say('BKGD and KEY chosen','Both go in the same transition.')}
 if(a=='MIX'||a=='WIPE'){for(const k of ['BKGD','KEY'])if(s.sel[k])s.mode[k]=a;if(dbl&&a=='WIPE'){lk='';return jump('WIPE','Border')}done();return say(a,a=='MIX'?'The pictures dissolve.':'The transition uses the chosen pattern.')}
 if(a=='CUT'){s.auto=null;s.fader=s.end;finish();return say('CUT','The change is there at once.')}if(a=='AUTO')return auto();
 if(a=='LFTB'){const f=gv('SYSTEM','Button','FTB');return f=='Disable'?say('The FTB button is switched off','You can change that in SYSTEM, Button.'):layer(f=='FTB'?'FTB':'KEY')}if(q=a.match(/^L(\w+)$/))return layer(q[1]);
 if(a=='NR'){s.nr^=1;return say('N/R '+(s.nr?'on':'off'),s.nr?'The wipe changes direction after each transition.':'')}if(a=='R'){s.rev^=1;return say('R '+(s.rev?'on':'off'),s.rev?'The wipe runs the other way.':'The wipe runs in the normal direction.')}
 if(a=='zp')return zp(hold);if(q=a.match(/^j([lrudio])$/))return joy(q[1]=='l'?-1:q[1]=='r'?1:0,q[1]=='u'?1:q[1]=='d'?-1:0,q[1]=='i'?1:q[1]=='o'?-1:0);if(q=a.match(/^b([IO][12])(M\d)?$/)){s.brd[q[1]]=q[2]||'';s.pend={};return say(slotName[q[1]]+': '+HS400_BOARDS[q[2]||''][0],'The menu IN/OUT follows the boards.')}if(q=a.match(/^f(\d+)$/))return fader(q[1])}
const slotName={I1:'Input slot 1',I2:'Input slot 2',O1:'Output slot 1',O2:'Output slot 2'};
/* ---- the page ---- */
const sm=t=>`<small>${t}</small>`,B=(a,t,l,c='')=>`<button type="button" data-a="${a}"${l?` aria-label="${esc(l)}"`:''}${c?` class="${c}"`:''}>${t}</button>`;
$('#d').innerHTML=[1,2,3,4,5].map(n=>`<div class="k"><b>F${n}</b>${B(`t${n}-`,'−',`F${n}, turn left`)}${B(`t${n}+`,'+',`F${n}, turn right`)}${n>1?B('p'+n,'Press',`F${n}, press`,'w'):''}</div>`).join('');
$('#n').innerHTML=M.map((m,i)=>B('n'+(i+1),(i+1)+sm(m.id),(i+1)+', '+m.id)).join('');$('#pt').innerHTML=B('FUNC','FUNC')+B('PBKGD','BKGD PATT')+B('PKEY','KEY PATT');
$('#x').innerHTML=`<div class="g" style="margin-bottom:8px">${['KEY','DSK','PinP','AUX'].map(k=>B('D'+k,k)).join('')}${['CLN','PVW','PGM'].map(k=>B('S'+k,k+sm('to AUX'))).join('')}</div>`+['AUX','PGM','PST'].map(r=>`<h3>${{AUX:'AUX',PGM:'PGM/A',PST:'PST/B'}[r]}</h3><div class="r">`+Array.from({length:10},(_,i)=>B(r+(i+1),'')).join('')+'</div>').join('');
$('#t').innerHTML=B('BKGD','BKGD')+B('KEY','KEY')+B('both','BKGD + KEY')+B('MIX','MIX')+B('WIPE','WIPE')+B('CUT','CUT')+B('AUTO','AUTO')+B('NR','N/R')+B('R','R')+B('LFTB','FTB')+B('LPinP','PinP')+B('LDSK','DSK');
$('#j').innerHTML=B('u1','')+B('u2','')+B('jl','←','Positioner left')+B('jr','→','Positioner right')+B('ju','↑','Positioner up')+B('jd','↓','Positioner down')+B('jo','Z −','Z dial left')+B('ji','Z +','Z dial right')+B('zp','Press Z')+B('card','Memory card')+B('pow','POWER');
$('#b').innerHTML=Object.keys(slotName).map(k=>`<label>${slotName[k]}<select id="s${k}">${Object.entries(HS400_BOARDS).filter(([,b])=>!b[2]||b[2]==(k[0]=='I'?'in':'out')).map(([i,b])=>`<option value="${i}">${b[0]}</option>`).join('')}</select></label>`).join('');
const btn=a=>document.querySelector(`[data-a="${a}"]`);
function draw(anim){const L=lines();s.l1=L[0];s.l2=L[1];s.light=gv('SYSTEM','System','LCD-BL')!='Off';const c=$('canvas');HS400_LCD.draw(c.getContext('2d'),c.width,c.height,s);if(!anim){c.setAttribute('aria-label','LCD: '+(s.l1?s.l1+' / '+s.l2:'off'));$('#s').innerHTML=msg}
 const on=s.on,ftb=s.ly.FTB&&!s.run.FTB,LT={},lit=(a,l)=>{l=on&&l||'';LT[a]=l;const b=btn(a);l?b.setAttribute('data-l',l):b.removeAttribute('data-l');b.setAttribute('aria-pressed',!!l)};
 for(const r of ['AUX','PGM','PST']){const v=s.bus[row(r)],src=r=='AUX'&&/S$/.test(row(r));let done=0;for(let i=1;i<11;i++){let l='';if(!done&&sig(i)==v&&v!='None'){done=1;const air=r=='PGM'||r=='PST'?(r==s.air||s.auto||s.fader!=s.end||onAir(v)):onAir(v);l=air?(ftb?(src?'g':'a'):'r'):r=='AUX'?(src?'g':'a'):'g'}lit(r+i,l);if(!anim){btn(r+i).innerHTML=i+sm(sig(i)=='None'?'—':sig(i));btn(r+i).setAttribute('aria-label',r+' button '+i+', '+sig(i))}}}
 for(const k of ['KEY','DSK','PinP','AUX'])lit('D'+k,s.del==k&&(s.src[k]?'g':'a'));for(const k of ['CLN','PVW','PGM'])lit('S'+k,s.del=='AUX'&&s.bus.AUX==k&&'a');
 for(const i of [1,2]){lit('u'+i,ulit(i)&&'a');if(!anim)btn('u'+i).innerHTML='USER '+i+sm(uf(i))}
 lit('BKGD',s.sel.BKGD&&'a');lit('KEY',s.sel.KEY&&'a');const md=s.sel.BKGD?s.mode.BKGD:s.mode.KEY;lit('MIX',md=='MIX'&&'a');lit('WIPE',md=='WIPE'&&'a');lit('AUTO',s.auto&&(s.auto.go?'a':'g'));lit('CUT','');lit('NR',s.nr&&'a');lit('R',s.rev&&'a');
 const fk=gv('SYSTEM','Button','FTB');for(const [b,k] of [['FTB',fk=='KEYAuto'?'KEY':fk=='FTB'?'FTB':''],['PinP','PinP'],['DSK','DSK']]){const r=k&&s.run[k];lit('L'+b,k&&(r||s.ly[k])&&'r');btn('L'+b).toggleAttribute('data-b',!!r&&r.d>0)}
 for(let i=1;i<13;i++)lit('n'+i,s.func?s.m==i-1&&'a':s.pat[s.pad][0]==s.page[s.pad]&&s.pat[s.pad][1]==i&&'a');lit('FUNC',s.func&&'a');lit('PBKGD',!s.func&&s.pad=='BKGD'&&'a');lit('PKEY',!s.func&&s.pad=='KEY'&&'a');lit('pow','g');lit('card',s.card!=null&&'a');
 $('#pg').textContent=s.func?'FUNC is lit: each button opens the menu below its number.':'Pattern page '+PAGES[s.page[s.pad]]+' ('+(s.pad=='KEY'?'key':'main picture')+')';$('#f').value=s.fader;for(const k in slotName)$('#s'+k).value=s.brd[k];
 LT.pg=s.func?-1:s.page[s.pad];LT.air=s.air;LT.both=!!s.auto||s.fader!=s.end;LT.ky=s.ly.KEY||!!s.run.KEY;LT.mb=s.mode.BKGD;LT.mk=s.mode.KEY;LT.fz=[1,2,3,4,5,6,7,8].some(n=>frz('IN'+n));
 const h=document.documentElement.offsetHeight;if(!anim||h)try{parent.postMessage({sim:{h,state:JSON.parse(JSON.stringify({l1:s.l1,l2:s.l2,light:s.light,LT:on?LT:{},fader:s.fader,on}))}},'*')}catch(e){}}
/* tap, hold (0.7 s for a dial) and repeat while turning */
let T=null,R=null,used=0;const end=()=>{clearTimeout(T);clearInterval(R);T=R=null};
addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a]');used=0;if(!b)return;const a=b.dataset.a;end();if(/^t\d/.test(a))T=setTimeout(()=>{used=1;let n=0;R=setInterval(()=>{n++;act(a,n>45?100:n>18?10:1);draw()},70)},420);else if(/^p\d/.test(a)||a=='zp')T=setTimeout(()=>{used=1;act(a,1);draw()},700)});
for(const t of ['pointerup','pointercancel','pointerleave'])addEventListener(t,end);
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(used){used=0;return}act(b.dataset.a);draw()});addEventListener('contextmenu',e=>e.target.closest('[data-a]')&&e.preventDefault());
addEventListener('keydown',e=>{const b=e.target.closest?.('[data-a]');if(b&&e.key=='h'){act(b.dataset.a,1);draw()}});
$('#f').addEventListener('input',e=>{fader(e.target.value);draw()});for(const k in slotName)$('#s'+k).addEventListener('change',e=>{act('b'+k+e.target.value);draw()});
function go(q){const [m,a,b,i]=String(q).split('|');s.on=true;s.over=null;s.pend={};s.ask=null;s.msg2=null;if(m=='m'){s.func=1;s.m=+a;s.sub[s.m]=+b||0;const c=cur(),f=c.f.find(x=>x&&x.brd);if(f){const g=/^OUT|^DVIOut|^DownConv/.test(c.S.n)?'O1':'I1';if(c.S.n!='Input'&&c.S.n!='Output'){if(!f.brd.includes(s.brd[g]))s.brd[g]=f.brd[0];if(raw(c,0)=='—')s.v[c.k+'|0']=c.f[0].o[0]}}say(c.m.id+', '+c.S.n,c.f[+i]?.w||c.m.w)}else if(m=='act')a.split(',').forEach(x=>act(x));draw()}
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act){act(g.act);draw()}if(g?.go)go(g.go)});addEventListener('resize',()=>draw());
window.__sim={s,act,go,M,msg:()=>msg,draw,lines};draw();document.fonts?.ready.then(()=>draw());
})();
