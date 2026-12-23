/* Display of the drive unit of Canon's portable 4K lenses (IASE T). Screens, names, order and defaults follow the manual BT1-D046-C, p. 6-53.
   LensLCD(model) is the working copy: act(key) and frame(). LensLCD.draw(ctx,w,h,frame) paints a frame, also on the 3D model. 128 x 64 dots, letters from the MIT licensed "oled-font-5x7" by Suz Hinton. */
{const F='000000000000005f00000007000700147f147f14242a7f2a12231308646236495522500005030000001c2241000041221c00082a1c2a0808083e080800503000000808080808006060000020100804023e5149453e00427f400042615149462141454b311814127f1027454545393c4a49493001710905033649494936064949291e003636000000563600000008142241141414141441221408000201510906324979413e7e1111117e7f494949363e414141227f4141221c7f494949417f090901013e414151327f0808087f00417f41002040413f017f081422417f404040407f0204027f7f0408107f3e4141413e7f090909063e4151215e7f09192946464949493101017f01013f4040403f1f2040201f7f2018207f63140814630304780403615149454300007f4141020408102041417f000004020102044040404040000102040020545454787f484444383844444420384444487f3854545418087e090102081454543c7f0804047800447d40002040443d00007f10284400417f40007c041804787c0804047838444444387c14141408081414187c7c080404084854545420043f4440203c4040207c1c2040201c3c4030403c44281028440c5050503c4464544c44000836410000007f000000413608000000000000';
const ON='#ece93a',DIM='#8f8a22',BG='#050605';
const SYM={up:[4,14,31],dn:[31,14,4],lt:[1,3,7,3,1],rt:[4,6,7,6,4],set:[56,68,64,64,32,16,2,3,7],man:[24,24,60,90,153,24,36,66,66]};
/* frame: list of [kind,x,y,text,style]; style 0 plain, 1 inverted, 2 dim */
const draw=(g,w,h,fr)=>{g.fillStyle=BG;g.fillRect(0,0,w,h);const s=Math.min(w/132,h/68),ox=(w-128*s)/2,oy=(h-64*s)/2,d=s*.9;let col=ON;
 const px=(x,y)=>g.fillRect(ox+x*s,oy+y*s,d,d),bits=(x,y,a,n)=>a.forEach((r,j)=>{for(let i=0;i<n;i++)if(r>>(n-1-i)&1)px(x+i,y+j)});
 const str=(x,y,t)=>{for(const c of t){const i=(c.charCodeAt(0)-32)*10;for(let a=0;a<5;a++){const v=parseInt(F.substr(i+a*2,2),16);for(let b=0;b<7;b++)if(v>>b&1)px(x+a,y+b)}x+=6}};
 const N={up:5,dn:5,lt:3,rt:3,set:7,man:8};
 for(const [k,x,y,t,st] of fr||[]){col=st==2?DIM:ON;g.fillStyle=col;
  if(k=='box'){g.fillRect(ox+x*s,oy+y*s,t*s,11*s)}
  else if(k=='line')for(let i=x;i<x+t;i++)px(i,y);
  else if(k=='t'){if(st==1)g.fillStyle=BG;str(x,y,t)}
  else if(k=='loz'){if(st==1)g.fillStyle=BG;for(let i=2;i<13;i++){px(x+i,y);px(x+i,y+10)}for(let j=2;j<9;j++){px(x,y+j);px(x+14,y+j)}for(const [a,b] of [[1,1],[13,1],[1,9],[13,9]])px(x+a,y+b);str(x+(t.length>1?2:5),y+2,t)}
  else{if(st==1)g.fillStyle=BG;bits(x,y,SYM[k]||[],N[k])}}};
const two=n=>String(n).padStart(2,'0'),seq=(a,b,f=String)=>Array.from({length:b-a+1},(_,i)=>f(a+i));
const FN=['VTR','RET','Fr1P','Fr1F','Fr2P','Fr2F','Sped','Shtl','NON'],R28=seq(2,8,n=>'RET'+n);
/* id: [default, options, keep on reset] */
const DEF={aux:['Fr1P'],aux1:['Shtl'],aux2:['Fr1P'],vtr:['VTR'],ret:['RET'],am:['Norm',['Norm','Reve','Auto','Manu']],r28:['OFF',['ON','OFF']],f1:['Zoom',['Zoom','Focus','Z+F']],f2:['Zoom',['Zoom','Focus','Z+F']],zs:['800',seq(1,800)],zst:['99',seq(0,99,two)],zsp:['91',seq(0,99,two)],
 tq:['High',['High','Low']],ec:['ON',['ON','OFF']],cl:['OFF',['ON','OFF']],trk:['OFF',['ON','OFF']],mst:['99',seq(0,99,two)],msp:['91',seq(0,99,two)],men:['99',seq(0,99,two)],ssw:['5',seq(1,9)],dem:['5',seq(1,9)],max:['99',seq(1,99,two)],min:['01',seq(1,99,two)],ctrl:['Speed',['Speed','Position']],zsa:['Ssaw+Dem',['Ssaw+Dem','Ssaw']],ad:['5',seq(1,9)],fbc:['OFF',['ON','OFF']],
 vr:['OFF',['ON','OFF'],1],cs:['Allow',['Allow','-----'],1]};
const GL={iga:['50',seq(1,99,two)],igr:['90',seq(1,99,two)]};
const PW=' ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-';
const SETP=['user','switch','preset','iris','zoom','focus','system'],STP=['status','control','position'];
const LensLCD=(model,o={})=>{
 const xs=o.xs!==false,L={on:false,usb:0,lock:false,pw:'',st:[],files:{},date:['2024','01','01'],log:{cy:'Short',ac:'Low',sw:'Enable',tg:'All'},fw:'D:0558.01.01',note:''};
 const fresh=()=>Object.fromEntries(Object.entries(DEF).map(([k,v])=>[k,v[0]]));
 const U={TEMP:fresh(),1:fresh(),2:fresh(),3:fresh()},G={iga:'50',igr:'90'};L.user='1';
 const val=k=>k in G?G[k]:U[L.user][k];
 const opts=k=>{if(GL[k])return GL[k][1];if(DEF[k][1]){if(k=='max')return DEF.max[1].filter(v=>v>val('min'));if(k=='min')return DEF.min[1].filter(v=>v<val('max'));return DEF[k][1]}const f=(k=='vtr'||k=='ret')?FN.slice(0,-1):FN;return val('r28')=='ON'?[...f.slice(0,2),...R28,...f.slice(2)]:f};
 const put=(k,v)=>{if(k in G)G[k]=v;else U[L.user][k]=v};
 const may=k=>!L.lock||k=='trk'||k=='iga'||(L.note='Locked: only auto iris gain, zoom track and the stored presets can be changed (p. 27).',false);
 const step=(k,d,wrap)=>{if(!may(k))return;const a=opts(k),i=a.indexOf(val(k));let j=i<0?0:i+d;j=wrap?(j+a.length)%a.length:Math.max(0,Math.min(a.length-1,j));put(k,a[j])};
 const setUser=u=>{if(L.user=='TEMP'&&u!='TEMP')U.TEMP=fresh();L.user=u};
 const resetU=u=>{for(const k in DEF)if(!DEF[k][2])U[u][k]=DEF[k][0]};
 const top=()=>L.st[L.st.length-1],push=(id,c=0,x={})=>L.st.push({id,c,...x}),pop=(n=1)=>{while(n--&&L.st.length>1)L.st.pop()};
 const msg=(m,x={})=>{const p={id:'msg',c:0,m,...x};L.st.push(p);if(x.ms){p.at=Date.now()+x.ms}return p};
 /* rows */
 const V=(l,k,x={})=>({l,k,...x}),S=(l,go,x={})=>({l,set:()=>push(go),...x});
 const noUsb=()=>msg([,'Please Connect','USB Device'],{set:()=>pop()});
 const copying=done=>msg(['Please Wait','Copying Data','','Copy cancel'],{spin:1,ms:2600,then:()=>{pop();done()},set:()=>{pop();done('cancel')}});
 const usbBack=()=>{while(top().id!='usb')L.st.pop()};
 const exec=(imp)=>{const p=top();p.yn='n';
  const go=()=>copying(c=>{if(c)return msg(['','Copy Cancelled'],{mid:1,set:usbBack});const u=L.user=='TEMP'?'TEMP':p.tg;if(imp){U[u]={...fresh(),...L.files[p.df]}}else L.files[p.df]={...U[u]};msg(['','Copy Completed'],{set:usbBack})});
  if(!L.usb)return msg([,'Please Connect','USB Device'],{set:usbBack});
  if(imp&&L.lock)return msg(['','User setting','locked'],{mid:1,set:usbBack});
  if(imp&&p.df=='---')return usbBack();
  if(!imp&&L.files[p.df])return msg(['','File exists','overwrite it?'],{yn:'n',yx:36,yl:3,set:()=>{const y=top().yn;pop();y=='y'?go():usbBack()}});go()};
 const logRun=home=>{const p=top();if(p.yn!='y'){pop(2);return}pop();const back=()=>{while(top().id!=home)L.st.pop()};if(!L.usb)return msg(['','Please Connect','USB Device'],{set:back});msg(['Please Wait','Copying Data','','Copy cancel'],{spin:1,ms:2600,then:()=>{pop();msg(['','Export','Completed'],{set:back})},set:()=>{pop();msg(['','Export','Cancelled'],{set:back})}})};
 const dateRows=(p,first)=>[{l:first,set:first=='Set'?()=>push(p.id=='slexp'?'slrun':'logrun',1,{yn:'n'}):()=>{L.date=[...p.d];pop()}},...['YYYY','MM','DD'].map((n,i)=>({l:n+':',x:i?21:15,own:{get:()=>p.d[i],set:v=>p.d[i]=v,o:i?seq(1,i==1?12:31,two):seq(2024,2100)}}))];
 const P={
  top:()=>({t:'<Top>',r:'Sub',rows:[S('Status','status'),S('Setting','user'),S('Support','support')]}),
  status:()=>({t:'<Status>',nd:1,cyc:STP,rows:[{l:'CamIf:',v:'Parallel'},{l:'IrisMode:',v:'Manual'},{l:'F-Hold:',v:'OFF'}],bs:1}),
  control:()=>({t:'<Control>',nd:1,cyc:STP,rows:[{l:'Iris:',v:'Manual'},{l:'Zoom:',v:'Manual'},{l:'Focus:',v:'Manual'}],bs:1}),
  position:()=>({t:'<Position>',nd:1,cyc:STP,rows:[{l:'Iris:',v:o.f||'F1.8'},{l:'Zoom:',v:'0000'},{l:'Focus:',v:'0000'}],bs:1}),
  user:()=>({t:'<User>',cyc:SETP,rows:[{l:'User No.:',own:{get:()=>L.user,set:v=>L.lock?(L.note='Locked: unlock at Access first (p. 28).'):setUser(v),o:['TEMP','1','2','3'],wrap:1}},S('Copy','copy'),S('ResetData','resetd'),{l:'Access',v:L.lock?'Lock':'Unlock',colon:1,box:1,set:()=>push('pw',0,{s:' ',i:0,from:'user'})}]}),
  copy:()=>({t:'<User>',H:'Copy',rows:[{l:'UserCopy',x:15,set:()=>push('ucopy',2,{yn:'n'})},{l:'USB Device',x:15,set:()=>msg(['','Please Wait'],{ms:900,then:()=>{pop();L.usb?push('usb'):noUsb()}})}]}),
  ucopy:p=>({t:'<UserCopy>',rows:[{l:'User No.:',v:L.user,skip:1},{l:'Copy to:',own:{get:()=>p.to||'1',set:v=>p.to=v,o:['1','2','3'],wrap:1}},{l:'Copy:',x:15,yn:1,set:()=>{if(p.yn=='y'){if(L.lock)L.note='Locked: nothing was copied (p. 22).';else U[p.to||'1']={...U[L.user]}}pop()}}]}),
  usb:()=>({t:'<USB Device>',bs:1,rows:[{l:'Export',set:()=>push('exp',0,{tg:'1',df:'A',yn:'n'})},{l:'Import',set:()=>push('imp',0,{tg:'1',df:Object.keys(L.files).sort()[0]||'---',yn:'n'})}]}),
  exp:(p,imp)=>({t:imp?'<Import>':'<Export>',bs:1,rows:[{l:'Target',colon:1,plain:1,own:{get:()=>L.user=='TEMP'?'TEMP':'User'+p.tg,set:v=>{if(L.user!='TEMP')p.tg=v.slice(4)},o:['User1','User2','User3'],wrap:1},set(){}},{l:'Datafile',colon:1,plain:1,own:{get:()=>p.df,set:v=>p.df=v,o:imp?(Object.keys(L.files).sort().length?Object.keys(L.files).sort():['---']):[...'ABCDEF'],wrap:1},set(){}},{l:'Execute',colon:1,yn:1,set:()=>p.yn=='y'?exec(imp):usbBack()}]}),
  imp:p=>P.exp(p,1),
  resetd:()=>({t:'<User>',H:'ResetData',rows:[{l:'User',x:15,set:()=>push('rst',0,{yn:'n',who:'User'})},{l:'AllUsers',x:15,set:()=>push('rst',0,{yn:'n',who:'AllUsers'})}]}),
  switch:()=>({t:'<Switch>',cyc:SETP,rows:[V('AUX:','aux',{z:'A'}),V('AUX1:','aux1',{z:'A1'}),V('AUX2:','aux2',{z:'A2'}),V('VTR:','vtr',{z:'V'}),V('RET:','ret',{z:'R'}),V('A/M:','am',{z:'AM'}),S('Option','option')]}),
  option:()=>({t:'<Switch>',H:'Option',rows:[V('RET2-8:','r28')]}),
  preset:()=>({t:'<Preset>',cyc:SETP,rows:[V('Frame1:','f1'),V('Frame2:','f2'),V('Z-speed:','zs',{n:1}),S('Z-movement','zmove')]}),
  zmove:()=>({t:'<Preset>',H:'Z-movement',rows:[V('Start:','zst',{x:15,D:1,n:1}),V('Stop:','zsp',{x:15,D:1,n:1})]}),
  iris:()=>({t:'<Iris>',cyc:SETP,rows:[S('Iris-Gain','igain'),V('Torque:','tq'),V('Ext-Comp:','ec'),...(val('ec')=='ON'?[V('Close:','cl')]:[])]}),
  igain:()=>({t:'<Iris>',H:'Iris-Gain',rows:[V('Auto:','iga',{x:15}),V('Remote:','igr',{x:15})]}),
  zoom:()=>({t:'<Zoom>',cyc:SETP,rows:[V('Tracking:','trk'),S('Movement','move'),S('CurveMode','curve'),S('SpeedAdj','sadj'),V('Ctrl:','ctrl'),V('Z.S.:','zsa')]}),
  move:()=>({t:'<Zoom>',H:'Movement',rows:[V('Start:','mst',{x:15,D:1}),V('Stop:','msp',{x:15,D:1}),V('End:','men',{x:15,D:1})]}),
  curve:()=>({t:'<Zoom>',H:'CurveMode',rows:[V('Seesaw:','ssw',{x:15,D:1}),V('Demand:','dem',{x:15,D:1})]}),
  sadj:()=>({t:'<Zoom>',H:'SpeedAdj',rows:[V('Max:','max',{x:15,D:1}),V('Min:','min',{x:15,D:1})]}),
  focus:()=>({t:'<Focus>',cyc:SETP,rows:[S('CurveMode','fcurve')]}),
  fcurve:()=>({t:'<Focus>',H:'CurveMode',rows:[V('ADemand:','ad',{x:15,D:1})]}),
  system:()=>({t:'<System>',cyc:SETP,rows:[...(xs?[V('FocusBC:','fbc')]:[]),V('VR-Out:','vr'),V('CamSeri:','cs')]}),
  support:()=>({t:'<Support>',nd:1,bs:1,rows:[S('SerialNo.','serial'),S('ModelName','mname'),S('Firmware','firm'),S('Log','log'),S('Func','func'),{l:'Adjust',set:()=>L.note='Adjust is for maintenance only. The manual does not show its screens (p. 45).'}]}),
  serial:()=>({t:'<SerialNo.>',nd:1,bs:1,rows:[{l:'00000000',skip:1}]}),
  mname:()=>({t:'<ModelName>',nd:1,bs:1,rows:[{l:model.slice(0,15),skip:1},{l:model.slice(15,30)||' ',skip:1}]}),
  firm:()=>({t:'<Firmware>',nd:1,bs:1,rows:[{l:L.fw,...(L.usb==2&&L.fw!='D:0558.01.02'?{set:()=>push('fw1',0,{yn:'n'})}:{})}]}),
  log:()=>({t:'<Log>',nd:1,bs:1,rows:[{l:'Export',set:()=>push('logexp',0,{d:[...L.date]})},{l:'RecordDate',set:()=>push('recd',0,{d:[...L.date]})},{l:'TextReset',set:()=>push('trst',0,{yn:'n'})}]}),
  logexp:p=>({t:'<Log>',nd:1,bs:1,rows:dateRows(p,'Set')}),
  recd:p=>({t:'<Log>',nd:1,bs:1,rows:dateRows(p,'RecordDate')}),
  slog:()=>({t:'<ServiceLog>',nd:1,bs:1,rows:[S('Setting','slset'),{l:'Start Logging',set:()=>msg(['<ServiceLog>','Now Logging.','','Stop Logging'],{prog:1,pt:'%3 % done.',ms:5000,then:()=>{pop();msg(['','Logging','Completed'],{set:()=>pop()})},set:()=>{pop();msg(['','Logging','Completed'],{set:()=>pop()})}})},{l:'Export',set:()=>push('slexp',0,{d:[...L.date]})}]}),
  slset:()=>({t:'<ServiceLog>',nd:1,bs:1,rows:[['Cycle:','cy',['Short','Long']],['Accuracy:','ac',['Low','High']],['Switch:','sw',['Enable','------']],['Target:','tg',['All','Pin1','Pin2','Pin3','USB','Camera']]].map(([l,k,a])=>({l,own:{get:()=>L.log[k],set:v=>L.log[k]=v,o:a,wrap:1}}))}),
  slexp:p=>({t:'<ServiceLog>',nd:1,bs:1,rows:dateRows(p,'Set')}),
  logrun:(p,s)=>({t:s?'<ServiceLog>':'<Log>',nd:1,noT:1,rows:[{l:'Execute:',yn:1,solo:1,set:()=>logRun(s?'slog':'log')}]}),
  slrun:p=>P.logrun(p,1),
  func:()=>({fx:1})
 };
 /* screens that end in a y / n question */
 const DLG={rst:p=>({m:['',p.who=='User'?['User',L.user]:p.who,'',''],q:'  Reset?',set:()=>{const y=p.yn=='y',w=p.who;pop();if(!y)return;if(L.lock){L.note='Locked: nothing was reset (p. 26).';return}msg(['','Data','Resetting Now.'],{ms:1500,then:()=>{if(w=='User')resetU(L.user);else for(const u in U)resetU(u);pop()}})}}),
  trst:p=>({m:['<Log>','Are you sure','you want to'],q:'reset data?',set:()=>{const y=p.yn=='y';pop();if(y)msg(['','Please Wait','Reset Data'],{ms:1500,then:()=>{pop();msg(['','Reset','Completed'],{set:()=>pop()})}})}}),
  fw1:p=>({m:['<Firmware>','D:0558.01.02','DriveUnit'],q:'Update?',set:()=>{const y=p.yn=='y';pop();if(y)push('fw2',0,{yn:'n'})}}),
  fw2:p=>({m:['<Firmware>','Are you sure','you want to'],q:'Update?',set:()=>{const y=p.yn=='y';pop();if(y)msg(['<Firmware>','DO NOT turn off','Updating now.',''],{prog:1,pl:3,pt:'%0% done.',ms:4000,then:()=>{pop();L.fw='D:0558.01.02';msg(['<Firmware>','Update','Completed','D:0558.01.02'],{set:()=>{L.on=false;L.note='The lens restarts with the new firmware and its screen goes off (p. 47).'}})}})}}),
  pwq:p=>({m:['EnterPassword','','  '+p.s,''],q:p.un?'Unlock OK?':'Lock  OK?',set:()=>{const y=p.yn=='y';if(!y){pop(2);return}if(!p.un){L.lock=true;L.pw=p.s;pop(2);return}if(p.s==L.pw){L.lock=false;L.pw='';pop(2);return}pop(2);msg(['The password','is incorrect.','','     OK'],{ln:3,set:()=>{pop();if(p.from=='sub')L.st=[{id:'top',c:2},{id:'user',c:0}]}})}})};
 const SUB=[['iga','[IG]'],['user','[]'],['aux','A'],['vtr','V'],['am','AM'],['ret','R'],['aux1','A1'],['aux2','A2'],['tq','[I-Tq]'],['trk','[Trk]'],['copy','[Copy]'],['curve','[Z.M.]']];
 const sv=k=>k=='user'?(L.lock?'Lock':L.user):k=='tq'?val('tq')[0]:k=='copy'||k=='curve'?'':val(k);
 const sel=(pg,p)=>{const r=[0];if(pg.noT)r.pop();pg.rows.forEach((x,i)=>{if(!x.skip)r.push(i+1)});return r};
 const ynD=(f,x,y,v)=>{f.push(v=='y'?['box',x-2,y-2,9]:['box',x+22,y-2,9]);f.push(['t',x,y,'y',v=='y'?1:0],['t',x+12,y,'/'],['t',x+24,y,'n',v=='n'?1:0])};
 L.tick=()=>{const p=top();if(p&&p.id=='msg'&&p.at&&Date.now()>=p.at){const f=p.then;p.at=0;f();return true}return !!(p&&(p.at||p.ed))};
 L.frame=()=>{const f=[];if(!L.on||!L.st.length)return f;const p=top(),y=r=>r*16+3,T=(x,r,t,s)=>f.push(['t',x,y(r),t,s||0]),now=Date.now();
  if(p.id=='msg'){p.m.forEach((t,r)=>{if(t)T(p.mid?Math.round((128-t.length*6)/2):9,r,t)});if(p.spin){T(54,2,['---','///','|||','***'][Math.floor(now/400)%4])}
   if(p.prog){const n=Math.max(0,Math.min(100,Math.round(100-(p.at-now)/p.ms*100)));T(9,p.pl||2,p.pt.replace('%3',String(n).padStart(3,'0')).replace('%0',n))}
   if(p.yn)ynD(f,p.yx,y(p.yl),p.yn);if(p.m[3]&&p.set&&!p.prog||p.prog&&p.set){f.push(['line',0,63,128],['set',120,y(3),''])}return f}
  if(p.id=='pw'){const n=p.s.length;T(9,0,'EnterPassword');const x0=15,w=n*6;f.push(['up',x0+p.i*6,y(1)+2,''],['lt',x0-6,y(2)+1,'']);[...p.s].forEach((c,i)=>{if(i==p.i)f.push(['box',x0+i*6-1,y(2)-2,7]);f.push(['t',x0+i*6,y(2),c,i==p.i?1:0])});f.push(['rt',88,y(2)+1,''],['set',120,y(2),''],['line',0,47,128],['dn',x0+p.i*6,y(3)+2,'']);return f}
  if(DLG[p.id]){const d=DLG[p.id](p);d.m.forEach((t,r)=>{if(Array.isArray(t)){T(9,r,t[0]);T(72,r,t[1])}else if(t)T(r==0&&t[0]=='<'?15:9,r,t)});T(9,3,d.q);ynD(f,82,y(3),p.yn);f.push(['line',0,63,128],['set',120,y(3),'']);return f}
  if(p.id=='func'){['Chr-Abb data',' : Available','Lumi-Comp data',' : Available'].forEach((t,r)=>T(9,r,t));const r=p.c?2:0;f.push(['up',1,y(r)-1,'']);if(!r)f.push(['dn',1,y(r)+5,'']);if(!r)f.push(['set',120,y(r),'']);f.push(['line',0,r*16+15,128]);return f}
  if(p.id=='sub'){const a=p.c;T(9,0,'Top');if(a<0)f.push(['box',78,1,32]);T(79,0,'<Sub>',a<0?1:0);if(a<0)f.push(['lt',56,y(0)+1,''],['dn',63,y(0)+4,'']);
   const row=a<0?-1:a>>1,w=Math.max(0,Math.min(3,row-1));for(let r=0;r<3;r++)for(let c=0;c<2;c++){const i=(w+r)*2+c,[k,l]=SUB[i],on=i==a,x=c?71:3,Y=y(r+1);let v=sv(k),xe;const blink=p.ed!=null&&on&&Math.floor(now/350)%2,s=on?1:0;
     const wd=(k=='user'?26:l[0]=='['?l.length*6+(v?6:0):18)+v.length*6;if(on)f.push(['box',x-2,Y-2,wd+2]);
     if(k=='user'){f.push(['t',x,Y,'[',s],['man',x+7,Y-1,'',s],['t',x+15,Y,']',s]);xe=x+24}else if(l[0]=='['){f.push(['t',x,Y,l,s]);xe=x+l.length*6+3}else{f.push(['loz',x,Y-2,l,s]);xe=x+18;if(!on&&DEF[k]&&val(k)!=DEF[k][0])f.push(['line',x+17,Y+9,v.length*6])}
     if(l[0]=='['&&!on&&DEF[k]&&val(k)!=DEF[k][0])f.push(['line',xe,Y+9,v.length*6]);if(!blink)f.push(['t',xe,Y,v,s])}
   if(row>=0&&p.ed==null){const Y=y(row-w+1);if(a%2)f.push(['lt',54,Y+1,'']);else f.push(['rt',63,Y+1,'']);f.push(['up',57,Y-2,'']);if(row<5)f.push(['dn',57,Y+6,''])}return f}
  const g=P[p.id](p),n=g.rows.length,ord=sel(g,p),c=p.c,up=ord.indexOf(c)>0||(c==0&&L.st.length>1),dn=ord.indexOf(c)<ord.length-1;
  const vis=g.H?2:3,wi=Math.max(0,Math.min(n-vis,c-(g.H?1:2))),at=r=>f.push(...(up?[['up',1,y(r)-1,'']]:[]),...(dn?[['dn',1,y(r)+5,'']]:[]),['line',0,r*16+15,128]);
  T(g.nd||g.t=='<Top>'?18:15,0,g.t,!g.nd&&g.t!='<Top>'&&(c>0||g.H)?2:0);if(g.r)T(79,0,g.r);if(g.t=='<Top>'&&c==0)f.push(['rt',63,y(0)+1,'']);
  if(g.cyc&&(c==0||g.cyc==STP)){if(g.cyc==STP)f.push(['lt',93,y(0)+1,''],['rt',101,y(0)+1,'']);else f.push(['lt',9,y(0)+1,''],['rt',69,y(0)+1,''])}
  if(g.H){T(9,1,g.H);if(c==0){at(1);f.push(['set',120,y(1),''])}}else if(c==0){at(0);if(g.bs)f.push(['set',120,y(0),''])}
  for(let r=0;r<vis;r++){const q=g.rows[wi+r];if(!q)continue;const R=r+(g.H?2:1),on=wi+r+1==c;let x=q.x||9;if(q.z){f.push(['loz',9,y(R)-2,q.z]);x=26}T(x,R,q.l);if(q.colon)T(63,R,':');const v=q.k?val(q.k):q.own?q.own.get():q.v,vx=74;
   if(q.yn){if(on)ynD(f,82,y(R),p.yn||'n');else T(82,R,'y / n')}
   else if(v!=null){if(on&&(q.k||q.own||q.box)){const D=q.D&&v==DEF[q.k][0]?'D':'',s=D+v,ar=!q.plain&&!q.box;let rt=ar,lt=ar;if(q.n){const a=opts(q.k),i=a.indexOf(v);lt=i>0;rt=i<a.length-1}f.push(['box',ar?vx-7:vx-2,y(R)-2,s.length*6+(ar?13:3)],['t',vx,y(R),s,1]);if(lt)f.push(['lt',vx-5,y(R)+1,'',1]);if(rt)f.push(['rt',vx+s.length*6+1,y(R)+1,'',1])}else T(vx,R,v)}
   if(on){at(R);if(q.set||g.H)f.push(['set',120,y(R),''])}}
  return f};
 const cyc=(g,d)=>{const p=top(),i=g.cyc.indexOf(p.id);p.id=g.cyc[(i+d+g.cyc.length)%g.cyc.length];if(g.cyc==SETP)p.c=0};
 L.act=a=>{L.note='';let m;
  if(m=/^usb:(\d)/.exec(a)){L.usb=+m[1];return}
  if(a=='disp'){L.on=!L.on;L.st=L.on?[{id:'top',c:0}]:[];return}
  if(a=='reset'){if(L.lock){L.note='A reset is not possible while the user is set to Lock (p. 7).';return}L.on=true;L.st=[{id:'top',c:0}];if(L.user=='TEMP')msg(['','Data','Resetting Now.'],{ms:1500,then:()=>{resetU('TEMP');L.st=[{id:'top',c:0}]}});else msg(['','Escape','to User TEMP'],{ms:1500,then:()=>{U.TEMP=fresh();L.user='TEMP';L.st=[{id:'top',c:0}]}});return}
  if(!L.on){L.note='The display is off. Press DISPLAY first.';return}
  const p=top();
  if(a=='hold10'){if(p.id=='log'){push('slog')}else L.note='This works on the Log screen, with the cursor on TextReset (p. 50).';return}
  if(p.id=='msg'){if(p.yn&&(a=='left'||a=='right'))p.yn=a=='left'?'y':'n';if(a=='set'&&p.set){p.at=0;p.set()}return}
  if(p.id=='pw'){const c=[...p.s];if(a=='up'||a=='down'){const i=PW.indexOf(c[p.i]);c[p.i]=PW[(i+(a=='up'?1:-1)+PW.length)%PW.length];p.s=c.join('')}else if(a=='left')p.i=Math.max(0,p.i-1);else if(a=='right'){if(p.i<7){p.i++;if(p.i>=c.length)p.s+=' '}}else if(a=='set')push('pwq',0,{s:p.s.trimEnd(),yn:'n',un:L.lock,from:p.from});return}
  if(DLG[p.id]){if(a=='left')p.yn='y';if(a=='right')p.yn='n';if(a=='set')DLG[p.id](p).set();return}
  if(p.id=='func'){if(a=='down')p.c=1;if(a=='up'){if(p.c)p.c=0;else pop()}if(a=='set'&&!p.c)pop();return}
  if(p.id=='sub'){if(p.ed!=null){const k=SUB[p.c][0],d=a=='right'?1:a=='left'?-1:0;if(d){if(k=='user'){if(L.lock){p.ed=null;push('pw',0,{s:' ',i:0,from:'sub'});return}const o=['TEMP','1','2','3'];setUser(o[(o.indexOf(L.user)+d+4)%4])}else step(k,d,k!='iga')}if(a=='set')p.ed=null;return}
   if(p.c<0){if(a=='left'){pop()}else if(a=='down')p.c=1;return}
   if(a=='up')p.c=p.c<2?-1:p.c-2;if(a=='down'&&p.c<10)p.c+=2;if(a=='left'&&p.c%2)p.c--;if(a=='right'&&p.c%2==0)p.c++;
   if(a=='set'){const k=SUB[p.c][0];if(k=='copy')push('copy');else if(k=='curve')push('curve');else if(k=='user'||may(k))p.ed=1}return}
  const g=P[p.id](p),ord=sel(g,p),i=ord.indexOf(p.c),q=p.c?g.rows[p.c-1]:null,home=()=>pop();
  if(a=='down'){if(i<ord.length-1){p.c=ord[i+1]}return}
  if(a=='up'){if(i>0)p.c=ord[i-1];else if(!g.noT)home();return}
  if(a=='set'){if(q&&q.set)return q.set();if(q?g.H:(g.H||g.bs))home();return}
  const d=a=='right'?1:-1;
  if(g.t=='<Top>'&&!p.c){if(d>0)push('sub',-1);return}
  if(g.cyc==STP)return cyc(g,d);if(g.cyc&&!p.c)return cyc(g,d);
  if(q){if(q.yn)p.yn=d<0?'y':'n';else if(q.k)step(q.k,d,!q.n);else if(q.own){const o=q.own.o,j=Math.max(0,o.indexOf(q.own.get()))+d;q.own.set(o[q.own.wrap?(j+o.length)%o.length:Math.max(0,Math.min(o.length-1,j))])}}};
 /* open a screen straight away: id of a screen, or screen|row */
 const PAR={copy:['user',2],resetd:['user',3],ucopy:['user',2,'copy',1],option:['switch',7],zmove:['preset',4],igain:['iris',1],move:['zoom',2],curve:['zoom',3],sadj:['zoom',4],fcurve:['focus',1],serial:['support',1],mname:['support',2],firm:['support',3],log:['support',4],func:['support',5],logexp:['support',4,'log',1],recd:['support',4,'log',2],slog:['support',4,'log',3],slset:['support',4,'log',3,'slog',1]};
 L.open=path=>{let [id,c0]=path.split('|'),c=+c0||0;L.note='';L.on=true;L.st=[{id:'top',c:0}];if(id=='top'){L.st[0].c=c;return}if(id=='sub'){push('sub',c-1);return}
  if(id=='usb')L.usb=L.usb||1;const a=id=='usb'?['user',2,'copy',2]:PAR[id]||[],f=a[0]||id;L.st[0].c=STP.includes(f)?1:SETP.includes(f)?2:3;for(let i=0;i<a.length;i+=2)push(a[i],a[i+1]);
  push(id,c,id=='ucopy'?{yn:'n'}:/logexp|recd/.test(id)?{d:[...L.date]}:{});if(id=='ucopy'&&!c)top().c=2;if(c0&&isNaN(c0)&&P[id]){const i=P[id](top()).rows.findIndex(r=>r.l==c0);top().c=i+1}};
 L.val=val;L.U=U;L.rows=()=>{const p=top();return p&&P[p.id]&&p.id!='func'?P[p.id](p):null};L.SUB=SUB;return L};
LensLCD.draw=draw;LensLCD.DEF=DEF;window.LensLCD=LensLCD}
