/* Display of Canon's IASE S and IRSE S drive units (CJ45ex, HJ40ex, J35ex and others). Screens, order, choices and start values follow the "Information display" manual BT1-D021 (E12-E157); the signs for the stabilizer follow the lens manual BT1-D007-A (E13-E15).
   LongLCD(model) is the working copy: act(key), frame(), open(path). LongLCD.draw(ctx,w,h,frame) paints a frame, also on the 3D model. 128 x 64 dots, letters from the MIT licensed "oled-font-5x7" by Suz Hinton. */
{const F='000000000000005f00000007000700147f147f14242a7f2a12231308646236495522500005030000001c2241000041221c00082a1c2a0808083e080800503000000808080808006060000020100804023e5149453e00427f400042615149462141454b311814127f1027454545393c4a49493001710905033649494936064949291e003636000000563600000008142241141414141441221408000201510906324979413e7e1111117e7f494949363e414141227f4141221c7f494949417f090901013e414151327f0808087f00417f41002040413f017f081422417f404040407f0204027f7f0408107f3e4141413e7f090909063e4151215e7f09192946464949493101017f01013f4040403f1f2040201f7f2018207f63140814630304780403615149454300007f4141020408102041417f000004020102044040404040000102040020545454787f484444383844444420384444487f3854545418087e090102081454543c7f0804047800447d40002040443d00007f10284400417f40007c041804787c0804047838444444387c14141408081414187c7c080404084854545420043f4440203c4040207c1c2040201c3c4030403c44281028440c5050503c4464544c44000836410000007f000000413608000000000000';
const ON='#ece93a',BG='#050605';
const SYM={up:[4,14,31],dn:[31,14,4],rt:[4,6,7,6,4],lt:[1,3,7,3,1],rr:[72,108,126,108,72],ll:[9,27,63,27,9],set:[56,68,64,64,32,16,2,3,7],lr:[36,102,255,102,36],ud:[4,14,31,4,31,14,4],man:[56,40,56,16,124,16,40,40,68],kb:[8191,4097,5461,4097,5397,4097,8191],ss:[0,1755,1755,0,1755,1755,0],
 /* the picture signs, dot by dot from the pictures in the manual */
 i_fol:[1788,1788,0,1791,1791,0,1776,1776],hman:[12,12,0,30,45,12,12,10,10,18],i_switch:[68,116,84,88,48,0,124,254,134,511],i_preset:[28,24,507,24,0,112,495,96],i_iris:[116,238,351,384,455,3,501,238,92],i_zoom:[7175,4097,4353,4353,4993,4993,4993,5057,5057,4353,4353,7175],i_focus:[96,140,290,361,365,301,137,98,12],i_info:[12,12,0,28,12,12,12,31],i_is:[4546,8481,10533,11045,10789,8737,4546]},
 N={up:5,dn:5,lt:3,rt:3,ll:6,rr:7,set:7,lr:8,ud:5,man:7,kb:13,ss:11,hman:6,i_switch:9,i_preset:9,i_iris:9,i_zoom:13,i_focus:9,i_info:6,i_fol:11,i_is:14};
/* a frame is a list of [kind,x,y,text,inverted] */
const draw=(g,w,h,fr)=>{g.fillStyle=BG;g.fillRect(0,0,w,h);const s=Math.min(w/132,h/68),ox=(w-128*s)/2,oy=(h-64*s)/2,d=s*.9;
 const px=(x,y)=>g.fillRect(ox+x*s,oy+y*s,d,d),bits=(x,y,a,n)=>a.forEach((r,j)=>{for(let i=0;i<n;i++)if(r>>(n-1-i)&1)px(x+i,y+j)});
 const str=(x,y,t)=>{for(const c of t){const i=(c.charCodeAt(0)-32)*10;for(let a=0;a<5;a++){const v=parseInt(F.substr(i+a*2,2),16);for(let b=0;b<7;b++)if(v>>b&1)px(x+a,y+b)}x+=6}};
 for(const [k,x,y,t,st] of fr||[]){g.fillStyle=st&&k!='box'?BG:ON;
  if(k=='box')g.fillRect(ox+x*s,oy+y*s,t*s,(st||11)*s);
  else if(k=='disc'){g.beginPath();g.arc(ox+(x+.0)*s,oy+y*s,t*s,0,7);g.fill()}
  else if(k=='line')for(let i=x;i<x+t;i++)px(i,y);
  else if(k=='t')str(x,y,t);
  else if(k=='loz'){for(let i=2;i<13;i++){px(x+i,y);px(x+i,y+10)}for(let j=2;j<9;j++){px(x,y+j);px(x+14,y+j)}for(const [a,b] of [[1,1],[13,1],[1,9],[13,9]])px(x+a,y+b);t=='ss'?bits(x+2,y+2,SYM.ss,11):str(x+(t.length>1?2:5),y+2,t)}
  else bits(x,y,SYM[k]||[],N[k])}};
const two=n=>String(n).padStart(2,'0'),seq=(a,b,f=String)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),OO=['ON','OFF'];
const DEF={aux:'Fr1P',aux1:'Shtl',aux2:'Fr1P',vtr:'VTR',ret:'RET',am:'Norm',saw:'Zoom',ish:'STD',isv:'STD',ofs:'OFF',ma:'Alt',nr:'Normal',f1:'Zoom',f2:'Zoom',zs:'800',zst:'99',zsp:'91',tq:'High',ec:'ON',cl:'OFF',trk:'OFF',mst:'99',msp:'91',men:'99',ssw:'5',dem:'5',max:'99',min:'01',ctrl:'Sped',vr:'ON',ad:'5',td:'OFF',cs:'ON',name:'--------'};
const O={am:['Norm','Reve','Auto','Manu'],saw:['Zoom','Iris'],ish:['STD','HIGH','OFF'],isv:['STD','HIGH','OFF'],ofs:['OFF','STD'],ma:['Alt','Mom'],nr:['Normal','Reverse'],f1:['Zoom','Focus','Z+F'],f2:['Zoom','Focus','Z+F'],zs:seq(1,800),tq:['High','Low'],ec:OO,cl:OO,trk:OO,ssw:seq(1,9),dem:seq(1,9),ctrl:['Sped','Posi'],vr:OO,ad:seq(1,9),td:OO,cs:OO,iga:seq(1,99,two),igr:seq(1,99,two),enc:OO};for(const k of ['zst','zsp','mst','msp','men'])O[k]=seq(0,99,two);
const NUM=new Set(['zs','zst','zsp','mst','msp','men','ssw','dem','max','min','ad','iga','igr']);
const CH='- ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',MODES=['Basic','Analog','Full'],USERS=['1','2','3','4','5','6','7','8','9','0'];
/* lenses with a stabilizer. comp = start value of Comp in the display manual of the HJ40e */
const CFG=window.LCD_CFG||{cj45a:{is:1,comp:'OFF'},cj45b:{is:1,comp:'OFF'},hj40a:{is:1,comp:'OFF'},hj40b:{is:1,comp:'OFF'},j35:{}};
const TOPN={user:'user',ig:'iga',aux:'aux',aux1:'aux1',aux2:'aux2',vtr:'vtr',ret:'ret',am:'am',saw:'saw',trk:'trk',tq:'tq',ish:'ish',isv:'isv'};
const LongLCD=(model='')=>{const cf=CFG[model]||{},is=!!cf.is,typeR=!!cf.r,fresh=()=>({...DEF,ec:cf.comp||'ON'});
 const L={on:false,mode:'Basic',user:'1',lock:false,pw:'',cable:0,note:'',st:[]},U={B:fresh()},G={iga:'50',igr:'90',enc:'OFF'};for(const u of USERS)U[u]=fresh();
 const cu=()=>U[L.mode=='Full'?L.user:'B'],val=k=>k in G?G[k]:cu()[k],put=(k,v)=>{if(k in G)G[k]=v;else cu()[k]=v};
 const FN=k=>['VTR','RET','Fr1P','Fr1F','Fr2P','Fr2F','Sped','Shtl',...(is?['IS']:[]),...(k=='vtr'||k=='ret'?[]:['NON'])];
 const opts=k=>/^(aux|aux1|aux2|vtr|ret)$/.test(k)?FN(k):k=='max'?seq(+val('min'),99,two):k=='min'?seq(1,+val('max'),two):O[k];
 const may=k=>!L.lock||k=='iga'||(L.mode=='Full'&&(k=='trk'||k=='enc'))||(L.note='The settings are locked. Only a few can still be changed: the stored presets and the auto iris gain, in Full mode also the zoom tracking and the encoder output.',false);
 const step=(k,d)=>{if(!may(k))return;const a=opts(k),n=a.length,i=a.indexOf(val(k)),j=NUM.has(k)?Math.max(0,Math.min(n-1,i+d)):(i+d+n)%n;put(k,a[j])};
 const top=()=>L.st[L.st.length-1],push=(id,c=0,x={})=>L.st.push({id,c,...x}),pop=(n=1)=>{while(n--&&L.st.length>1)L.st.pop()},home=()=>{L.st=[{id:'top',c:0,w:0}]};
 const setUser=u=>{if(L.user=='0'&&u!='0')U[0]=fresh();L.user=u};
 const msg=(m,x={})=>{const p={id:'msg',c:0,m,...x};L.st.push(p);if(x.ms)p.at=Date.now()+x.ms};
 const backTo=(id,c)=>{while(L.st.length>1&&top().id!=id)L.st.pop();if(c!=null)top().c=c};
 L.setMode=m=>{L.mode=m};
 const RING=()=>L.mode=='Analog'?['user']:['user','switch',...(is?['is']:[]),'preset','iris','zoom',...(typeR?[]:['focus']),'info','fol'];
 const V=(l,k,x={})=>({l,k,...x}),S=(l,go,x={})=>({l,set:()=>push(go),...x}),YN=(l,set,x={})=>({l,yn:x.y?'y':'n',set,...x}),full=()=>L.mode=='Full';
 const lockd=f=>()=>{if(L.lock){L.note='The settings are locked. Unlock them at Access first.';return}f()};
 const P={
  user:()=>({t:'User',rows:[{l:'Mode:',own:{get:()=>L.mode,set:v=>L.lock?(L.note='The settings are locked. Unlock them at Access first.'):L.setMode(v),o:MODES},w:42},
    ...(full()?[{l:'No. :',own:{get:()=>L.user,set:v=>L.lock?(L.note='The settings are locked. Unlock them at Access first.'):setUser(v),o:USERS}},{l:'Name:',v:val('name'),nobox:1,set:lockd(()=>push('name',0,{s:val('name'),i:0}))}]:[]),
    ...(L.mode!='Analog'?[S('ResetAll','reset',{set:lockd(()=>push('reset'))})]:[]),...(full()?[S('Copy','copy',{set:lockd(()=>push('copy'))}),S('ToOtherLens','toother',{set:lockd(()=>push('toother'))})]:[]),
    {l:'Access:',v:L.lock?'Lock':'Unlock',plain:1,set:()=>push('pw',0,{s:' ',i:0})}]}),
  reset:()=>({t:'User',H:'ResetAll',rows:[YN('User:',y=>{pop();if(y)msg([,(full()?'User '+L.user:'User'),'  Reset Now.'],{ms:1500,then:()=>{pop();U[full()?L.user:'B']=fresh()}})}),...(full()?[YN('AllUser:',y=>{pop();if(y)msg([,'All User','  Reset Now.'],{ms:1500,then:()=>{pop();for(const u in U)U[u]=fresh();top().c=1}})})]:[])]}),
  copy:p=>({t:'User',H:'Copy',rows:[{l:'To No. :',own:{get:()=>p.to||'1',set:v=>p.to=v,o:USERS.slice(0,9)}},YN('Copy:',y=>{if(y)U[p.to||'1']={...cu()};pop()})]}),
  toother:()=>({t:'User',H:'ToOtherLens',rows:[YN('Connect:',y=>{if(!y)return pop();if(!L.cable)return msg([,'Lens Connect','   Error!!'],{err:1,set:()=>backTo('user')});top().id='toother2';top().c=0;delete top().yn})]}),
  toother2:()=>({t:'User',H:'ToOtherLens',rows:[YN('UserCopy:',y=>y?push('touser'):backTo('user'),{y:1}),YN('AllCopy:',y=>y?push('toall'):backTo('user'),{y:1})]}),
  touser:p=>({t:'User',H:'ToOtherLens',rows:[{l:'To No. :',own:{get:()=>p.to||'1',set:v=>p.to=v,o:USERS.slice(0,9)}},YN('Copy:',y=>y?wait():backTo('user'))]}),
  toall:()=>({t:'User',H:'ToOtherLens',rows:[{l:'ToAllUser',skip:1},YN('Copy:',y=>y?wait():backTo('user'))]}),
  switch:()=>({t:'Switch',rows:[V('AUX:','aux',{z:'A'}),V('AUX1:','aux1',{z:'A1'}),V('AUX2:','aux2',{z:'A2'}),...(full()?[V('VTR:','vtr',{z:'V'}),V('RET:','ret',{z:'R'}),V('A/M:','am',{z:'AM'}),V('SSaw:','saw',{z:'ss'})]:[])]}),
  is:()=>({t:'IS',rows:[S('Mode','ismode'),V('OffState:','ofs'),S('SwSetting','issw')]}),
  ismode:()=>({t:'IS',H:'Mode',rows:[V('IS',  'ish',{gl:'lr',x:15}),V('IS','isv',{gl:'ud',x:15})]}),
  issw:()=>({t:'IS',H:'SwSetting',rows:[V('M/A:','ma',{x:15}),V('N/R:','nr',{x:15})]}),
  preset:()=>({t:'Preset',rows:[V('Frame1:','f1'),V('Frame2:','f2'),V('ZSpeed:','zs'),...(full()?[S('ZMovement','zmove')]:[])]}),
  zmove:()=>({t:'Preset',H:'ZMovement',rows:[V('Start:','zst',{x:15,D:1}),V('Stop:','zsp',{x:15,D:1})]}),
  iris:()=>({t:'Iris',rows:[S('[I-Gain]','igain'),V('Torque:','tq'),V('Comp:','ec'),...(val('ec')=='ON'?[V('Close:','cl')]:[])]}),
  igain:()=>({t:'Iris',H:'[I-Gain]',rows:[V('Auto:','iga',{x:15}),V('Remote:','igr',{x:15})]}),
  zoom:()=>({t:'Zoom',rows:[...(full()?[V('Tracking:','trk'),S('Movement','move')]:[]),S('CurveMode','curve'),...(full()?[S('SpeedAdj','sadj'),V('Control:','ctrl')]:[]),V('VR-Dem:','vr')]}),
  move:()=>({t:'Zoom',H:'Movement',rows:[V('Start:','mst',{x:15,D:1}),V('Stop:','msp',{x:15,D:1}),V('End:','men',{x:15,D:1})]}),
  curve:()=>({t:'Zoom',H:'CurveMode',rows:[V('Seesaw:','ssw',{x:15,D:1}),V('Demand:','dem',{x:15,D:1})]}),
  sadj:()=>({t:'Zoom',H:'SpeedAdj',rows:[V('Max:','max',{x:15,D:1}),V('Min:','min',{x:15,D:1})]}),
  focus:()=>({t:'Focus',rows:[S('CurveMode','fcurve')]}),
  fcurve:()=>({t:'Focus',H:'CurveMode',rows:[V('ADemand:','ad',{x:15,D:1})]}),
  info:()=>({t:'Info',rows:[V('3D:','td'),V('Encoder:','enc'),V('CamSeri:','cs')]}),
  fol:()=>({t:'Fol.',rows:[{l:'Iris:',v:'1000',skip:1},{l:'Zoom:',v:'0000',skip:1},{l:'Focus:',v:'0000',skip:1}]})
 };
 const wait=()=>msg([,'Now Data Copy','  Please Wait...'],{ms:2200,then:()=>backTo('user')});
 L.items=()=>L.mode=='Analog'?['menu','ig','basic']:L.mode=='Basic'?['menu','ig',...(is?['ish','isv']:[]),'aux','trk','aux1','aux2','tq','zm']:['menu','user','basic','trk',...(is?['ish','isv']:[]),'aux','gain','aux1','vtr','aux2','ret','tq','zm','am','saw'];
 const LZ={aux:'A',aux1:'A1',aux2:'A2',vtr:'V',ret:'R',am:'AM',saw:'ss'};
 const cell=(id,x,y,s,bl)=>{const f=[],t=(X,q)=>f.push(['t',X,y+2,q,s]),v=TOPN[id]&&id!='user'?val(TOPN[id]):'',w=bl?'':v;
  if(id=='menu'){f.push(['kb',x+1,y+2,0,s]);t(x+16,'MENU')}else if(id=='ig')t(x,'IG: '+w);else if(id=='user'){t(x,'[');f.push(['man',x+7,y+1,0,s]);t(x+16,']');if(!bl)t(L.lock?x+24:x+28,L.lock?'Lock':L.user)}
  else if(id=='ish'||id=='isv'){t(x,'IS');f.push([id=='ish'?'lr':'ud',x+(id=='ish'?13:14),y+(id=='ish'?3:2),0,s]);t(x+23,w)}
  else if(LZ[id]){f.push(['loz',x,y,LZ[id],s]);t(x+18,w)}else t(x,{trk:'[Trk]'+w,tq:'[I-Tq]'+w[0],zm:'[Z.M.]',basic:'[Basic]',gain:'[I-Gain]'}[id].replace('undefined',''));return f};
 const icon=(id,x,inv)=>{const f=[],w=id=='user'?16:id=='zoom'?13:id=='is'?14:id=='fol'?11:9;if(inv)f.push(['box',x-2,1,w+4,12]);if(id=='user')f.push(['hman',x,2,0,inv],['t',x+10,3,{Basic:'B',Analog:'A'}[L.mode]||L.user,inv]);else if(id=='info'){if(!inv)f.push(['disc',x+5,7,5.6]);f.push(['i_info',x+2,3,0,1])}else f.push(['i_'+id,x,id=='zoom'?1:id=='is'?4:2,0,inv]);return f};
 L.tick=()=>{const p=top();if(p&&p.at&&Date.now()>=p.at){p.at=0;p.then();return true}return !!(p&&(p.at||p.ed))};
 L.frame=()=>{const f=[];if(!L.on||!L.st.length)return f;const p=top(),y=r=>r*16+3,T=(x,r,t,s)=>f.push(['t',x,y(r),t,s||0]);
  const at=(r,u,d)=>{if(u)f.push(['up',2,y(r)-1,0]);if(d)f.push(['dn',2,y(r)+5,0]);f.push(['line',0,r*16+15,128])},set=r=>f.push(['set',120,y(r)-1,0]);
  if(p.id=='top'){const a=L.items(),R=Math.ceil(a.length/2),r=p.c>>1;if(!r)p.w=0;else{if(r<p.w+1)p.w=r-1;const mx=Math.max(0,R-4);p.w=L.mode=='Full'?Math.max(0,Math.min(mx,r-2)):Math.max(0,Math.min(mx,r>p.w+3?r-3:p.w))}
   for(let i=0;i<4;i++){const q=i?i+p.w:0;if(q>=R)break;for(const c of [0,1]){const id=a[q*2+c];if(!id)continue;const x=c?69:1,Y=1+i*16,s=p.c==q*2+c?1:0,bl=s&&p.ed&&Math.floor(Date.now()/350)%2;if(s)f.push(['box',x-1,Y,c?59:55]);f.push(...cell(id,x,Y,s,bl));if(s){if(c)f.push(['lt',57,Y+3,0]);else if(a[q*2+1])f.push(['rt',65,Y+3,0]);if(q)f.push(['up',c?61:58,Y,0]);if(q<R-1)f.push(['dn',c?61:58,Y+6,0])}}}return f}
  if(p.id=='gotop'){f.push(['set',30,17,0]);T(42,1,': Go Top');f.push(['dn',31,38,0]);T(42,2,': Back');return f}
  if(p.id=='msg'){p.m.forEach((t,r)=>{if(t)T(18,r,t)});return f}
  if(p.id=='pwq'){T(27,0,'EnterPassword');T(9,3,p.un?'Unlock OK?':'Lock  OK?');yn(f,82,y(3),p.yn);f.push(['line',0,63,128]);set(3);return f}
  if(p.id=='pw'||p.id=='name'){const nm=p.id=='name',x0=nm?39:21;if(nm){T(15,0,'User');heads(f,0);T(9,1,'Name');T(9,2,'Name:')}else T(27,0,'EnterPassword');f.push(['up',x0+p.i*6,y(1)+4,0]);[...p.s].forEach((c,i)=>{if(i==p.i)f.push(['box',x0+i*6-1,y(2)-2,7]);f.push(['t',x0+i*6,y(2),c,i==p.i?1:0])});if(!nm)f.push(['lt',x0-9,y(2)+1,0],['rt',90,y(2)+1,0]);f.push(['line',0,47,128]);set(2);f.push(['dn',x0+p.i*6,y(3)+1,0]);return f}
  const g=P[p.id](p),n=g.rows.length,ord=sel(g),c=p.c,i=ord.indexOf(c),vis=g.H?2:3,wi=Math.max(0,Math.min(n-vis,c-(g.H?1:2)));
  T(c||g.H?18:14,0,g.t);heads(f,!c&&!g.H,g.H);if(!c&&!g.H){if(RING().length>1)f.push(['lt',9,y(0)+1,0],['rt',58,y(0)+1,0]);at(0,1,ord.length>1)}
  if(g.H){T(9,1,g.H);if(!c){at(1,1,ord.length>1);set(1)}}
  for(let r=0;r<vis;r++){const q=g.rows[wi+r];if(!q)continue;const R=r+(g.H?2:1),on=wi+r+1==c;let x=q.x||(g.H?15:9);if(q.z){f.push(['loz',9,y(R)-2,q.z]);x=26}T(x,R,q.l);if(q.gl)f.push([q.gl,x+13,y(R)+(q.gl=='lr'?1:0),0]);
   const v=q.k?val(q.k):q.own?q.own.get():q.v,s0=on&&q.D&&v==DEF[q.k]?'D'+v:v;
   if(q.yn){if(on)yn(f,82,y(R),p.yn||q.yn);else T(82,R,'y / n')}
   else if(v!=null){const vx=Math.min(74,Math.max(60,112-String(v).length*6));if(on&&!q.skip&&(q.k||q.own||q.plain)){if(q.plain)f.push(['box',vx-2,y(R)-2,s0.length*6+3],['t',vx,y(R),s0,1]);else{let l='lt',e='rt';if(q.k&&NUM.has(q.k)){const a=opts(q.k),j=a.indexOf(v),d=q.D?a.indexOf(DEF[q.k]):j;l=j<=0?'':j>d&&q.D?'ll':'lt';e=j>=a.length-1?'':j<d&&q.D?'rr':'rt'}
      const lw=l=='ll'?10:7,rw=e=='rr'?10:7,W=s0.length*6;f.push(['box',vx-lw,y(R)-2,W+lw+rw-1],['t',vx,y(R),s0,1]);if(l)f.push([l,vx-lw+1,y(R)+1,0,1]);if(e)f.push([e,vx+W+1,y(R)+1,0,1])}}else T(q.nobox?Math.min(vx,64):vx,R,s0)}
   if(on){at(R,1,i<ord.length-1);if(q.set&&!q.yn||g.H||q.yn)set(R)}}
  return f};
 const yn=(f,x,y,v)=>{f.push(v=='y'?['box',x-2,y-2,9]:['box',x+22,y-2,9],['t',x,y,'y',v=='y'?1:0],['t',x+12,y,'/',0],['t',x+24,y,'n',v=='n'?1:0])};
 const heads=(f)=>{const R=RING(),b=L.st.find(s=>R.includes(s.id)),i=Math.max(0,R.indexOf(b&&b.id)),n=R.length;if(n==1)return f.push(...icon('user',98,1));f.push(...icon(R[(i+n-1)%n],70,0),...icon(R[i],90,1),...icon(R[(i+1)%n],112,0))};
 const sel=g=>[0,...g.rows.map((x,i)=>x.skip?-1:i+1).filter(x=>x>0)];
 L.act=a=>{L.note='';
  if(/^cable:/.test(a)){L.cable=+a.slice(6);return}
  if(a=='escape'){if(L.lock){L.note='Not possible while the settings are locked.';return}L.on=true;home();const z=full()&&L.user=='0';msg(z?[,'User 0','  Reset Now']:[,'Escape To User 0'],{ms:1500,then:()=>{L.mode='Full';U[0]=fresh();L.user='0';home()}});return}
  const p=top();
  if(a=='disp'){if(L.on&&p&&p.err)return p.set();L.on=!L.on;home();return}
  if(!L.on){L.note='The display is off. Press DISPLAY first.';return}
  const d=a=='right'?1:a=='left'?-1:0;
  if(p.id=='msg'){if(a=='set'&&p.set)p.set();return}
  if(p.id=='gotop'){if(a=='set')home();if(a=='down')pop();return}
  if(p.id=='pw'||p.id=='name'){const c=[...p.s];if(a=='up'||a=='down'){const j=CH.indexOf(c[p.i]);c[p.i]=CH[(j+(a=='up'?1:-1)+CH.length)%CH.length];p.s=c.join('')}else if(d<0)p.i=Math.max(0,p.i-1);else if(d>0){if(p.i<7){p.i++;if(p.i>=c.length)p.s+=' '}}else if(a=='set'){if(p.id=='name'){put('name',p.s);pop()}else push('pwq',0,{s:p.s.trimEnd(),yn:'n',un:L.lock})}return}
  if(p.id=='pwq'){if(d)p.yn=d<0?'y':'n';if(a=='set'){const y=p.yn=='y',s=p.s,un=p.un;pop(2);if(y){if(!un){L.lock=true;L.pw=s}else if(s==L.pw){L.lock=false;L.pw=''}else L.note='That is not the password. It stays locked. The manual does not show what the display says then.'}}return}
  if(p.id=='top'){const I=L.items(),id=I[p.c];
   if(p.ed){if(d){if(id=='user'){if(L.lock){p.ed=0;push('pw',0,{s:' ',i:0});return}setUser(USERS[(USERS.indexOf(L.user)+d+10)%10])}else step(TOPN[id],d)}if(a=='set')p.ed=0;return}
   if(a=='up'&&p.c>1)p.c-=2;if(a=='down'){if(p.c+2<I.length)p.c+=2}if(d<0&&p.c%2)p.c--;if(d>0&&p.c%2==0&&I[p.c+1])p.c++;
   if(a=='set'){if(id=='menu')push('user');else if(id=='basic'){if(L.lock)L.note='The settings are locked. Unlock them first.';else{L.mode='Basic';home()}}else if(id=='gain'||id=='zm'){push(id=='gain'?'igain':'curve',0,{par:id=='gain'?'iris':'zoom'})}else if(id=='user'||may(TOPN[id]))p.ed=1}return}
  const g=P[p.id](p),ord=sel(g),i=ord.indexOf(p.c),q=p.c?g.rows[p.c-1]:null;
  if(a=='down'){if(i<ord.length-1){p.c=ord[i+1];delete p.yn}return}
  if(a=='up'){if(i>0){p.c=ord[i-1];delete p.yn}else if(g.H)pop();else push('gotop');return}
  if(a=='set'){if(q&&q.yn)return q.set((p.yn||q.yn)=='y');if(q&&q.set)return q.set();if(g.H)pop();return}
  if(!p.c){if(!g.H&&RING().length>1){const R=RING();p.id=R[(R.indexOf(p.id)+d+R.length)%R.length]}return}
  if(q.yn)p.yn=d<0?'y':'n';else if(q.k)step(q.k,d);else if(q.own){const o=q.own.o;q.own.set(o[(o.indexOf(q.own.get())+d+o.length)%o.length])}};
 /* where the cursor is: screen|line, the same key as in menus.js */
 L.where=()=>{const p=top();if(!p)return '';if(p.id=='top')return 'top|'+L.items()[p.c];const g=P[p.id]&&P[p.id](p);if(!g)return p.id;const q=p.c?g.rows[p.c-1]:null;return p.id+'|'+(q?(q.gl||q.l):'')};
 const PAR={reset:'user',copy:'user',toother:'user',toother2:'user',touser:'user',toall:'user',name:'user',pw:'user',ismode:'is',issw:'is',zmove:'preset',igain:'iris',move:'zoom',curve:'zoom',sadj:'zoom',fcurve:'focus'};
 /* open a screen: [basic/ full/ analog/]screen|line */
 L.open=g=>{L.note='';let m=/^(basic|full|analog)\//.exec(g);if(m){g=g.slice(m[0].length);L.mode={basic:'Basic',full:'Full',analog:'Analog'}[m[1]]}let [id,l]=g.split('|');L.on=true;home();
  if(id=='top'){if(!m&&l&&!L.items().includes(l))L.mode=['menu','ig'].includes(l)?'Basic':'Full';top().c=Math.max(0,L.items().indexOf(l||'menu'));return}
  if(L.mode=='Analog'&&!m)L.mode='Basic';const row=()=>P[id]({}).rows.findIndex(r=>(r.gl||r.l)==l);if(l&&!m&&row()<0)L.mode='Full';
  if(l=='Close:'&&row()<0)put('ec','ON');
  if(id=='toother2'||id=='touser'||id=='toall')L.cable=1;
  const pr=PAR[id];if(pr){const c=P[pr]({}).rows.findIndex(r=>r.set&&r.l.replace(/\W/g,'').toLowerCase()==({reset:'resetall',copy:'copy',zmove:'zmovement',igain:'igain',move:'movement',curve:'curvemode',sadj:'speedadj',fcurve:'curvemode',ismode:'mode',issw:'swsetting'}[id]||'tootherlens'));push(pr,Math.max(0,c+1))}
  push(id);if(l)top().c=Math.max(0,row()+1)};
 L.par=()=>PAR;L.is=is;return L};
LongLCD.draw=draw;window.LongLCD=LongLCD}
