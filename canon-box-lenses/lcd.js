/* Information display of Canon's box lenses. Screens, names, order and start values follow the manual BT1-D005-C, p. 4-29.
   LensLCD(model,{is,af,nesd}) is the working copy: act(key) and frame(). LensLCD.draw(ctx,w,h,frame) paints a frame, also on the 3D model. 128 x 64 dots, letters from the MIT licensed "oled-font-5x7" by Suz Hinton. */
{const F='000000000000005f00000007000700147f147f14242a7f2a12231308646236495522500005030000001c2241000041221c00082a1c2a0808083e080800503000000808080808006060000020100804023e5149453e00427f400042615149462141454b311814127f1027454545393c4a49493001710905033649494936064949291e003636000000563600000008142241141414141441221408000201510906324979413e7e1111117e7f494949363e414141227f4141221c7f494949417f090901013e414151327f0808087f00417f41002040413f017f081422417f404040407f0204027f7f0408107f3e4141413e7f090909063e4151215e7f09192946464949493101017f01013f4040403f1f2040201f7f2018207f63140814630304780403615149454300007f4141020408102041417f000004020102044040404040000102040020545454787f484444383844444420384444487f3854545418087e090102081454543c7f0804047800447d40002040443d00007f10284400417f40007c041804787c0804047838444444387c14141408081414187c7c080404084854545420043f4440203c4040207c1c2040201c3c4030403c44281028440c5050503c4464544c44000836410000007f000000413608000000000000';
const ON='#eef1f0',DIM='#8b908f',BG='#070808';/* the manual only shows it in black on white; the colour of the real display is not stated */
const SYM={up:[4,14,31],dn:[31,14,4],lt:[1,3,7,3,1],rt:[4,6,7,6,4],set:[56,68,64,64,32,16,2,3,7],man:[24,24,60,90,153,24,36,66,66]};
/* frame: list of [kind,x,y,text,style]; style 0 plain, 1 inverted, 2 dim */
const draw=(g,w,h,fr)=>{g.fillStyle=BG;g.fillRect(0,0,w,h);const s=Math.min(w/132,h/68),ox=(w-128*s)/2,oy=(h-64*s)/2,d=s*.9;let col=ON;
 const px=(x,y)=>g.fillRect(ox+x*s,oy+y*s,d,d),bits=(x,y,a,n)=>a.forEach((r,j)=>{for(let i=0;i<n;i++)if(r>>(n-1-i)&1)px(x+i,y+j)});
 const str=(x,y,t)=>{for(const c of t){if(c=='×'){bits(x,y+1,[17,10,4,10,17],5);x+=6;continue}const i=(c.charCodeAt(0)-32)*10;for(let a=0;a<5;a++){const v=parseInt(F.substr(i+a*2,2),16);for(let b=0;b<7;b++)if(v>>b&1)px(x+a,y+b)}x+=6}};
 const N={up:5,dn:5,lt:3,rt:3,set:7,man:8};
 for(const [k,x,y,t,st] of fr||[]){col=st==2?DIM:ON;g.fillStyle=col;
  if(k=='box'){g.fillRect(ox+x*s,oy+y*s,t*s,11*s)}
  else if(k=='line')for(let i=x;i<x+t;i++)px(i,y);
  else if(k=='t'){if(st==1)g.fillStyle=BG;str(x,y,t)}
  else if(k=='loz'){if(st==1)g.fillStyle=BG;for(let i=2;i<13;i++){px(x+i,y);px(x+i,y+10)}for(let j=2;j<9;j++){px(x,y+j);px(x+14,y+j)}for(const [a,b] of [[1,1],[13,1],[1,9],[13,9]])px(x+a,y+b);str(x+(t.length>1?2:5),y+2,t)}
  else{if(st==1)g.fillStyle=BG;bits(x,y,SYM[k]||[],N[k])}}};
const two=n=>String(n).padStart(2,'0'),seq=(a,b,f=String)=>Array.from({length:b-a+1},(_,i)=>f(a+i));
const YN=['ON','OFF'],bin=seq(0,15,n=>n.toString(2).padStart(4,'0')),thr=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(n?3:3,'0');
/* id: [start value, options, 1 = kept on reset, 1 = factory value that the manual does not give]. null = not given */
const DEF={ig:['50',seq(1,99,two),1],rbf:[null,seq(0,999,n=>String(n).padStart(3,'0')),1,'000'],ind:['ON',YN],tal:['ON',YN],cafs:['ON',YN],vr:['OFF',YN,1],cs:['ON',YN,1],tb:[null,seq(1,99,two),0,'62'],lc:['0000',bin],led:['IS',['IS','Look']],aux:['IS',['IS','Look']],
 st:['3',seq(1,9)],ms:['5',seq(1,9)],hz:['000',seq(-18,15,thr)],vt:['000',seq(-20,14,thr)],mst:['50',seq(0,99,two)],msp:['50',seq(0,99,two)],men:['99',seq(0,99,two)],pst:['99',seq(0,99,two)],psp:['91',seq(0,99,two)],dem:['5',seq(1,9)],cam:['0',seq(0,5)],ctl:['Sped',['Sped','Posi']],cur:['STD',['STD','FAR','NEAR']],
 igr:['90',seq(1,99,two),1],comp:['ON',YN],cl:[null,YN,0,'OFF'],ml:['OFF',YN,1],sw:['Alt',['Alt','Mom'],1],off:['OFF',['OFF','Std'],1],ope:['Std',['Std','L1-2×','1×-L1']],qc:['OFF',['OFF','ON']]};
const RING=new Set(['ind','tal','cafs','vr','cs','led','aux','ctl','cur','comp','cl','ml','sw','off','ope','qc','lc']);
/* o: is = image stabilizer, af = autofocus, nesd = Novel Look */
const LensLCD=(model,o={})=>{
 const L={on:false,st:[],dem:0,nesd:!!o.nesd,note:''},V0=()=>Object.fromEntries(Object.entries(DEF).map(([k,v])=>[k,v[0]]));let S=V0();
 const val=k=>(k=='led'||k=='aux')&&!o.is?'---':k=='qc'&&S.ope!='Std'?'---':S[k];
 const opts=k=>(k=='led'||k=='aux')&&!L.nesd?[val(k)]:k=='qc'&&S.ope!='Std'?['---']:DEF[k][1];
 const step=(k,d)=>{const a=opts(k);if(a.length<2){L.note=k=='qc'?'QuickClick can only be changed while OpeMode is Std (p. 24).':'This value is fixed on this lens (p. 14).';return}if(S[k]==null){S[k]=DEF[k][3];return}const i=a.indexOf(S[k]);S[k]=RING.has(k)?a[(i+d+a.length)%a.length]:a[Math.max(0,Math.min(a.length-1,i+d))]};
 const top=()=>L.st[L.st.length-1],push=(id,c=0,x={})=>L.st.push({id,c,...x}),pop=()=>{if(L.st.length>1)L.st.pop()};
 const reset=()=>{for(const k in DEF)if(!DEF[k][2])S[k]=DEF[k][0]};
 const R=(l,k,x={})=>({l,k,...x}),G=(l,go)=>({l,set:()=>push(go)}),I=(l,v)=>({l,v});
 const P={
  top:()=>({t:'<Top>',home:1,rows:[G('Status','s1'),G('Setting','setting'),G('Support','support')]}),
  s1:()=>({t:'<Status> 1/3',cyc:1,rows:[...(o.af?[I('AF:','ON')]:[]),I('Cafs:',val('cafs')),...(o.is?[I('IS:','ON')]:[]),I('CamIf:','Parallel'),I('IrisMode:','Auto')]}),
  s2:()=>({t:'<Status> 2/3',cyc:1,rows:[I('I-Ctl:','Camera'),I('Z-Ctl:','D-dem'),I('F-Ctl:','A-dem')]}),
  s3:()=>({t:'<Status> 3/3',cyc:1,rows:[I('Indicator:',val('ind')),I('Tally:',val('tal')),I('VR-Out:',val('vr')),I('F-Hold:','ON'),...(o.is?[I('Mech.Lock:',val('ml'))]:[])]}),
  setting:()=>({t:'<Setting>',rows:[R('I-Gain:','ig'),R('RBF:','rbf'),G('System','system'),...(o.af?[G('AF','af')]:[]),G('Zoom','zoom'),G('Focus','focus'),G('Iris','iris'),...(o.is?[G('IS','is')]:[]),...(L.nesd?[G('Look','look')]:[]),{l:'Reset All',set:()=>push('rall',0,{yn:'n'})}]}),
  system:()=>({t:'<System>',rows:[R('Indicator:','ind'),R('Tally:','tal'),R('Cafs:','cafs'),R('VR-Out:','vr'),R('CamSeri:','cs'),R('TalBrtness:','tb'),R('LensCode:','lc'),R('DemISLED:','led'),R('AUX.Conn:','aux')]}),
  af:()=>({t:'<AF Frame>',rows:[R('Steps:','st'),R('MoveSpeed:','ms'),G('Size','size')]}),
  size:()=>({t:'<Size>',rows:[R('Horz:','hz'),R('Vert:','vt'),{l:'ResetSize',set:()=>push('rsize',0,{yn:'y'})}]}),
  zoom:()=>({t:'<Zoom>',rows:[G('Movement','move'),G('PreMovement','pre'),G('CurveMode','curve'),G('CamMode','cam'),R('Control :','ctl')]}),
  move:()=>({t:'<Zoom>',H:'Movement',rows:[R('Start:','mst',{x:18}),R('Stop:','msp',{x:18}),R('End:','men',{x:18})]}),
  pre:()=>({t:'<Zoom>',H:'PreMovement',rows:[R('Start:','pst',{x:18,D:1}),R('Stop:','psp',{x:18,D:1})]}),
  curve:()=>({t:'<Zoom>',H:'CurveMode',rows:[R('Demand:','dem',{x:18,D:1})]}),
  cam:()=>({t:'<Zoom>',solo:1,rows:[R('CamMode','cam',{D:1,ok:1})]}),
  focus:()=>({t:'<Focus>',rows:[R('Curve:','cur')]}),
  iris:()=>({t:'<Iris>',rows:[G('[ I-Gain ]','igain'),R('Comp:','comp'),...(S.comp=='ON'?[R('Close:','cl')]:[])]}),
  igain:()=>({t:'<Iris>',H:'[ I-Gain ]',rows:[R('Auto:','ig'),R('Remote:','igr')]}),
  is:()=>({t:'<IS>',rows:[R('Mech.Lock :','ml'),R('SwSetting:','sw'),R('OffState:','off'),R('DemISLED:','led'),R('Aux. Conn :','aux')]}),
  look:()=>({t:'<Look>',rows:[R('DemISLED','led'),R('Aux. Conn','aux'),R('OpeMode','ope'),R('QuickClick','qc')]}),
  support:()=>({t:'<Support>',rows:[I('Interface:','-S*'),G('SerialNo.','serial'),G('LensModelNo.','lname'),G('Firmware','firm'),I('SMJ-Z:','---'),I('SMJ-F:','---'),G('Demand','demand'),G('Func','func'),{l:'Adjust',set:()=>L.note='Adjust is for service technicians only. The manual does not show its screens (p. 26).'}]}),
  serial:()=>({t:'<SerialNo.>',rows:[]}),
  lname:()=>({t:'<LensModelNo.>',rows:o.af?[{l:'UJ122x8.2B AF I',x:9,skip:1},{l:'ESD',x:9,skip:1}]:[]}),
  firm:()=>({t:'<Firmware>',rows:[I('1234.01.01'),I('1234.01.01'),I('1234.01.01')]}),
  demand:()=>({t:'<Demand>',rows:[{l:'Right',set:()=>push('dr',0,{s:'R'})},{l:'Left',set:()=>push('dr',0,{s:'L'})}]}),
  dr:p=>({t:'<Demand '+p.s+'>',rows:L.dem==2?[I('Response:','1000'),I('VF:','All'),I('FrameSize:','M'),I('Direction:','Norm'),I('F-Curve:','STD'),I('Mode:','Full-time'),{l:'Firmware',set:()=>L.note='Shows the firmware of the demand. The manual has no picture of that screen (p. 28).'}]:L.dem==1?[{l:'Status Check',skip:1},{l:'Non-Supported',skip:1}]:[{l:'Non-connected',skip:1}]}),
  func:()=>({fx:1}),rsize:()=>({dlg:1}),rall:()=>({dlg:1})
 };
 const sel=g=>{const r=g.home||g.solo?[]:[0];g.rows.forEach((x,i)=>x.skip||r.push(i+1));return r};
 L.tick=()=>{const p=top();if(p&&p.id=='all'&&Date.now()>=p.at){L.st=[{id:'top',c:1}];return true}return !!(p&&p.id=='all')};
 L.frame=()=>{const f=[];if(!L.on||!L.st.length)return f;const p=top(),y=r=>r*16+3,T=(x,r,t,s)=>f.push(['t',x,y(r),t,s||0]);
  if(p.id=='all'){T(30,1,'All Data');T(30,2,'Reset Now.');return f}
  if(p.id=='rsize'||p.id=='rall'){const a=p.id=='rsize',r=a?1:3;T(a?15:18,a?0:1,a?'ResetSize':'Reset All');T(a?52:18,r,'OK?');const x=82,v=p.yn;f.push(v=='y'?['box',x-2,y(r)-2,9]:['box',x+22,y(r)-2,9],['t',x,y(r),'y',v=='y'?1:0],['t',x+12,y(r),'/'],['t',x+24,y(r),'n',v=='n'?1:0],['line',0,r*16+15,128],['set',120,y(r),'']);return f}
  if(p.id=='func'){['Chr-Abb data',':Available','Lumi-Comp data',':None'].forEach((t,r)=>T(r==0||r==2?9:18,r,t));f.push(['up',1,y(0)-1,''],['dn',1,y(0)+5,''],['set',120,y(0),''],['line',0,15,128]);return f}
  const g=P[p.id](p),n=g.rows.length,ord=sel(g);if(!ord.includes(p.c))p.c=ord[0];const c=p.c,vis=g.H?2:3,wi=Math.max(0,Math.min(n-vis,c-2)),i=ord.indexOf(c);
  const at=r=>{if(i>0||c==0||g.solo)f.push(['up',1,y(r)-1,'']);if(i<ord.length-1)f.push(['dn',1,y(r)+5,'']);f.push(['line',0,r*16+15,128])};
  T(c?18:9,0,g.t,g.H||g.solo?2:0);if(c==0&&!g.H){at(0);if(g.cyc)f.push(['lt',86,y(0)+1,''],['rt',94,y(0)+1,'']);f.push(['set',120,y(0),''])}
  if(g.H){T(9,1,g.H);if(c==0){at(1);f.push(['set',120,y(1),''])}}
  for(let r=0;r<vis;r++){const q=g.rows[wi+r];if(!q)continue;const Rw=r+(g.H?2:1),on=wi+r+1==c;T(q.x||9,Rw,q.l);const v=q.k?(val(q.k)??'---'):q.v;
   if(v!=null){if(on&&q.k){const s=(q.D&&v==DEF[q.k][0]?'D':'')+v,a=opts(q.k),j=a.indexOf(v),rg=RING.has(q.k),lt=a.length>1&&(rg||j>0||j<0),rt=a.length>1&&(rg||j<a.length-1),x=Math.min(84,110-s.length*6);f.push(['box',x-8,y(Rw)-2,s.length*6+15],['t',x,y(Rw),s,1]);if(lt)f.push(['lt',x-6,y(Rw)+1,'',1]);if(rt)f.push(['rt',x+s.length*6+2,y(Rw)+1,'',1])}else T(Math.min(84,116-v.length*6),Rw,v)}
   if(on){at(Rw);if(q.set||g.H||q.ok)f.push(['set',120,y(Rw),''])}}
  return f};
 L.act=a=>{L.note='';let m;
  if(m=/^dem:(\d)/.exec(a)){L.dem=+m[1];return}
  if(m=/^nesd:(\d)/.exec(a)){L.nesd=!!+m[1];if(!L.nesd){S.led='IS';S.aux='IS';if(top()&&top().id=='look')L.st=[{id:'top',c:2},{id:'setting',c:0}]}return}
  if(a=='disp'){L.on=!L.on;L.st=L.on?[{id:'top',c:1}]:[];if(!L.on)L.note='The display is off. Your changes are saved now (p. 4).';return}
  if(a=='reset'){L.on=true;reset();L.st=[{id:'all',c:0,at:Date.now()+2000}];return}
  if(!L.on){L.note='The display is off. Press DISPLAY first.';return}
  const p=top();if(p.id=='all')return;
  if(p.id=='rsize'||p.id=='rall'){if(a=='left')p.yn='y';if(a=='right')p.yn='n';if(a=='set'){const y=p.yn=='y',w=p.id;pop();if(y){if(w=='rsize'){S.hz='000';S.vt='000'}else reset()}L.note=y?(w=='rsize'?'The frame size is back at 000 (p. 16).':'The settings are back at their start values. Those marked as kept did not change (p. 5).'):'Nothing was reset.'}return}
  if(p.id=='func'){if(a=='set')pop();return}
  const g=P[p.id](p),ord=sel(g),i=ord.indexOf(p.c),q=p.c?g.rows[p.c-1]:null;
  if(a=='down'){if(i<ord.length-1)p.c=ord[i+1];return}
  if(a=='up'){if(i>0)p.c=ord[i-1];return}
  if(a=='set'){if(q&&q.set)return q.set();if(!q||g.H||q.ok)pop();return}
  const d=a=='right'?1:-1;if(g.cyc){const n=+p.id[1];p.id='s'+((n-1+d+3)%3+1);p.c=0;return}
  if(q&&q.k)step(q.k,d)};
 const PAR={s1:['top',1],setting:['top',2],support:['top',3],system:['setting','System'],af:['setting','AF'],size:['af','Size'],zoom:['setting','Zoom'],move:['zoom','Movement'],pre:['zoom','PreMovement'],curve:['zoom','CurveMode'],cam:['zoom','CamMode'],focus:['setting','Focus'],iris:['setting','Iris'],igain:['iris','[ I-Gain ]'],is:['setting','IS'],look:['setting','Look'],serial:['support','SerialNo.'],lname:['support','LensModelNo.'],firm:['support','Firmware'],demand:['support','Demand'],dr:['demand','Right'],func:['support','Func'],rall:['setting','Reset All'],rsize:['size','ResetSize']};PAR.s2=PAR.s3=PAR.s1;
 const row=(id,l)=>{const r=P[id]({s:'R'}).rows;return typeof l=='number'?l:r&&Math.max(0,r.findIndex(q=>q.l==l)+1)};
 /* open a screen straight away: id, or id|label of the row */
 L.open=path=>{let [id,c]=path.split('|');L.note='';if(id=='look'&&o.look)L.nesd=true;if(!P[id])id='top';L.on=true;const ch=[];for(let q=id;q!='top';q=PAR[q][0])ch.unshift(q);L.st=[{id:'top',c:1}];for(const q of ch){top().c=row(PAR[q][0],PAR[q][1]);push(q,0,q=='dr'?{s:'R'}:q=='rall'?{yn:'n'}:q=='rsize'?{yn:'y'}:{})}if(c)top().c=isNaN(c)?row(id,c):+c};
 L.val=val;L.S=S;L.rows=()=>{const p=top();return p&&P[p.id]&&!/func|rsize|rall|all/.test(p.id)?P[p.id](p):null};return L};
LensLCD.draw=draw;LensLCD.DEF=DEF;window.LensLCD=LensLCD}
