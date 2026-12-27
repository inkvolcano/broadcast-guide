/* Practice copy of the BT-LH1850: buttons, rotary knob, menus and what the screen shows, as described on pages 11 to 41 and 51 to 55. */
(()=>{
const $=q=>document.querySelector(q),M=LH18_MENUS,PC=LH18_PIC,INP=['VIDEO','SDI1','SDI2','HDMI','DVI-I'],PP=['CENTER','LT','RT','RB','LB'],mi=id=>M.findIndex(m=>m.id==id),cp=x=>JSON.parse(JSON.stringify(x)),fk=f=>f.key||f.n,key=(m,f)=>m.id+'.'+fk(f),lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const wb=(c,u)=>({ct:c,u,L:['---','---','---',0,0,0]}),factory=()=>{const V={};for(const m of M)for(const f of m.f){if(m.id=='WHITE BALANCE'||!(f.o||f.r))continue;V[key(m,f)]=f.d;for(const [o,L] of Object.entries(f.num||{}))V[key(m,f)+'#'+o]=L.map(q=>q[3]??0)}for(const v of [1,2,3])V['WB'+v]=wb('D65',0);return V},facP=()=>Object.fromEntries(Object.entries(PC).map(([n,q])=>[n,q[2]]));
const s={on:true,inp:'SDI1',V:factory(),P:facP(),file:'FACTORY',vol:0,muted:false,slots:{},m:null,ask:null,stat:true,fnShow:0,fs:'',hv:0,blue:0,black:0,foc:0,subw:'',pp:0,ppos:0,tr:0,tg:0,low:'',var:1,msg:['SDI1','The picture is plain grey here, as in the manual. Press MENU, PICTURE, RETURN or a FUNCTION button.']};
const v=(m,n)=>s.V[m+'.'+n],set=(m,n,x)=>s.V[m+'.'+n]=x,say=(a,b)=>s.msg=[a,b||''];let tS,tF,tP;
const status=()=>{s.stat=true;clearTimeout(tS);tS=setTimeout(()=>{s.stat=false;draw()},3000)},fnT=()=>{clearTimeout(tF);tF=setTimeout(()=>{s.fnShow=0;s.fs='';draw()},2000)},picT=()=>{clearTimeout(tP);tP=setTimeout(()=>{if(s.m&&/^(pic|adj|vol)$/.test(s.m.k)){s.m=null;draw()}},10000)};
const lock=()=>v('CONTROL','CONTROL')=='REMOTE',sdi=()=>/SDI/.test(s.inp),sg=()=>s.inp=='INT-SG',dvi=()=>v('INPUT SELECT','DVI-I')=='ANALOG'?v('INPUT SELECT','ANALOG'):'DVI-'+v('INPUT SELECT','DIGITAL'),pc=()=>s.inp=='DVI-I'&&/COMP/.test(dvi()),inName=()=>s.inp=='DVI-I'?dvi():s.inp;
const MAIN=M.filter(m=>!m.from).map(m=>m.id),W=()=>s.V['WB'+s.var],free=(q,f)=>!lock()||q.id=='CONTROL'&&/^(CONTROL|LOCAL ENABLE)$/.test(f.n);
/* text of a choice with its numbers */
const cv=(f,x,n)=>{if(x==null)return '--';if(!f.num||!f.num[x])return String(x);const L=f.num[x],pct=x!='H.V.'&&f.n!='COLOR TEMP.'?'%':'';return (x=='H.V.'?'':x+' ')+L.map((q,i)=>q[0]+n[i]+pct).join(' ')};
const vals=(q,f,i)=>{if(q.id=='WHITE BALANCE'){const c=W();if(f.n=='COLOR TEMP.')return c.ct=='USER'?'USER '+c.u:c.ct;if(f.show)return c.L[i<6?i-2:i-3];return '▼'}if(f.sub||f.act)return '▼';if(f.show)return f.v;const k=key(q,f);return cv(f,s.V[k],s.V[k+'#'+s.V[k]])};
const evals=(f,e)=>e.nums?cv(f,e.x,e.nums):e.x=='H.V.'?'H. V.':String(e.x??'--');
const open=(pg,i=0)=>{s.m={k:'pg',pg,i,back:s.m};tell()};
const tell=()=>{const m=s.m;if(!m)return;if(m.k=='top')say(['MAIN MENU','FUNCTION','INPUT SELECT'][m.i],['All settings.','The jobs F1 to F5, without the buttons.','Another way to choose the input. Only here you find INT-SG, the test chart.'][m.i]);else if(m.k=='pg'){if(m.pg<0)say(MAIN[m.i],M[mi(MAIN[m.i])].w);else say(M[m.pg].id+': '+M[m.pg].f[m.i].n,M[m.pg].f[m.i].w)}};
const rgbOn=()=>v('INPUT SELECT','DVI-I')=='ANALOG'&&v('INPUT SELECT','ANALOG')=='RGB-COMP.';
const wbOpen=cur=>{s.m={k:'wb',cur,edit:null,back:s.m};say('White balance on the picture','Turn to R, G or B, press, turn to change the number and press again. RETURN goes back.')};
const WP={PEAKING:'Sharper edges in the picture.',PHASE:'Hue of the colours.',CHROMA:'Strength of the colours.',BRIGHT:'Brightness of the dark parts.',CONTRAST:'Contrast.',BACKLIGHT:'Brightness of the lamp behind the picture.','F-IN-R':'How easily FOCUS-IN-RED marks an edge in red.'},PN=Object.keys(PC);
const picBad=n=>/PHASE|CHROMA/.test(n)&&v('VIDEO CONFIG','MONO')=='ON'?'It doesn’t work while MONO is on.':n=='BRIGHT'&&s.hv?'It doesn’t work during HV DELAY.':/CONTRAST|BACKLIGHT/.test(n)&&s.black?'It doesn’t work in BLACK MODE.':n=='F-IN-R'&&!s.foc?'It works only while FOCUS-IN-RED is on.':'';
/* ---- pressing the knob ---- */
const commit=(q,f,e)=>{const k=key(q,f),m=s.m;m.edit=null;
 if(q.id=='WHITE BALANCE'){const c=W();if(e.x!=c.ct||e.nums&&e.nums[0]!=c.u)s.ask={t:'COLOR TEMP.',l:e.nums?'USER '+e.nums[0]:e.x,cur:1,yes:()=>{s.V['WB'+s.var]=wb(e.x,e.nums?e.nums[0]:c.u);say('Colour temperature changed','Gains and biases are back at the values for it.')}};return}
 if(f.ask){s.ask={t:f.n,l:e.x,cur:1,yes:()=>{if(f.n=='SETUP SAVE'){set(q.id,f.n,e.x);s.slots[e.x]=cp({V:s.V,P:s.P});say('Stored in '+e.x,'SETUP LOAD brings these settings back.')}else{load(e.x);set(q.id,f.n,e.x);say('Loaded '+e.x,e.x=='FACTORY'||s.slots[e.x]?'':'Nothing was stored there yet, so it holds the factory settings.')}}};return}
 if(e.nums)s.V[k+'#'+e.x]=e.nums;s.V[k]=e.x;
 if(f.n=='COLOR TEMP.'&&/VAR/.test(e.x)){s.var=+e.x[3];open(mi('WHITE BALANCE'));return}
 if(q.id=='FUNCTION'&&e.x=='WFM/VECTOR'){open(mi('WFM/VECTOR SELECT'));return}
 if(q.id=='INPUT SELECT'&&pc()){s.subw='';s.hv=0;s.pp=0}
 if(k=='DISPLAY SETUP.WFM/VECTOR'&&e.x=='VECTOR'&&!sdi())say('VECTOR','The vectorscope appears with an SDI input only.');if(f.n=='TIME CODE'&&!sdi())say('TIME CODE','It appears with an HD-SDI input only.');if(f.n=='IN MONITOR DISPLAY'&&e.x=='ON')say('IN MONITOR DISPLAY','The name comes from a controller on the RS-485 socket. This copy shows CAM1, the example of the manual.');status()};
const press=()=>{if(!s.on)return;const a=s.ask;if(a){s.ask=null;if(!a.run&&!a.cur)a.yes();return}
 const m=s.m;if(!m){if(lock()){say('Locked','The knob doesn’t work while CONTROL is on REMOTE.');return}s.fnShow=0;s.fs='';s.m={k:'pic',i:0};picT();say('PICTURE','Turn to a line and press.');return}
 if(m.k=='vol'){s.m=null;say('VOLUME','Saved.');return}
 if(m.k=='top'){if(m.i==0){s.m={k:'pg',pg:-1,i:0,back:m};tell()}else if(m.i==1){s.m={k:'fnm',i:0,st:'',back:m};say('FUNCTION menu','Turn to a line. Each press does the job.')}else{s.m={k:'inm',i:Math.max(0,[...INP,'INT-SG'].indexOf(s.inp)),back:m};say('INPUT SELECT menu','Turn to an input and press.')}return}
 if(m.k=='fnm'){if(lock()&&!/FUNC/.test(v('CONTROL','LOCAL ENABLE'))){say('Locked','FUNCTION doesn’t work now.');return}m.st=doFn(fnName(m.i));tellFn(m.i,m.st);return}
 if(m.k=='inm'){const n=[...INP,'INT-SG'][m.i];if(n=='INT-SG'&&s.subw){say('INT-SG','It can’t be chosen while the split screen is on.');return}input(n,1);return}
 if(m.k=='pic'){const n=PN[m.i],b=picBad(n);if(b){say(n,b);return}s.m={k:'adj',n,v0:s.P[n],i:m.i};picT();say(n,`${WP[n]} ${PC[n][0]} to ${PC[n][1]}, factory value ${PC[n][2]}.`);return}
 if(m.k=='adj'){s.m={k:'pic',i:m.i};picT();say(m.n,'Saved.');return}
 if(m.k=='wb'){if(m.edit!=null){W().L[m.cur]=m.edit;m.edit=null}else{let x=W().L[m.cur];if(x=='---'){x=512;say('Gain','The real monitor starts at its own factory value. This copy starts in the middle, at 512.')}m.edit=x}return}
 if(m.pg<0){if(lock()&&MAIN[m.i]!='CONTROL'){say('Locked','Only the CONTROL page works while the front is locked.');return}open(mi(MAIN[m.i]));return}
 const q=M[m.pg],f=q.f[m.i],e=m.edit;if(!free(q,f)){say('Locked','Set CONTROL to LOCAL first.');return}
 if(e){if(e.nums){if(e.ni<e.nums.length-1){e.ni++;say(f.n,'Now set '+f.num[e.x][e.ni][0]+'and press.');return}commit(q,f,e);return}
  const L=f.num&&f.num[e.x];if(L){const c=W(),k=key(q,f)+'#'+e.x;e.nums=q.id=='WHITE BALANCE'?[c.u]:[...s.V[k]];e.ni=0;say(f.n,`Set ${L[0][0]}${L[0][1]} to ${L[0][2]} and press.`);return}commit(q,f,e);return}
 if(f.sub){if(f.sub=='RGB-COMP.'&&!rgbOn()){say('RGB-COMP.','First set DVI-I to ANALOG and ANALOG to RGB-COMP.');return}if(f.sub[0]=='=')wbOpen(+f.sub[3]);else open(mi(f.sub));return}
 if(f.act){if(q.id=='CALIBRATION'){s.ask={t:f.n,l:'',cur:1,yes:()=>{const r=f.n=='RESET'?'COMPLETE':'INCOMPLETE';s.ask={t:f.n,run:r};say(r,f.n=='RESET'?'Switch the monitor off and on again.':'This copy has no colour analyzer, so it says what the real monitor says without one.')}};return}
  s.ask={t:f.n,l:'',cur:1,yes:()=>{if(q.id=='WHITE BALANCE')s.V['WB'+s.var]=wb(W().ct,W().u);else for(const g of q.f)if(g.r)set(q.id,g.n,g.d);say('RESET','The values are back.')}};if(q.id!='CALIBRATION'){const y=s.ask.yes;s.ask=null;y()}return}
 if(f.show){say(f.n,f.w);return}if(f.n=='LOCAL ENABLE'&&!lock()){say('LOCAL ENABLE','It can be set only when CONTROL is REMOTE.');return}
 const x=q.id=='WHITE BALANCE'?W().ct:s.V[key(q,f)];m.edit={x:x??(f.r?f.r[0]:f.o[0])}};
/* ---- turning the knob ---- */
const turn=d=>{if(!s.on)return;const a=s.ask,m=s.m;if(a){if(!a.run)a.cur=d>0?1:0;return}if(!m){say('PICTURE knob','Press it first, or press MENU or RETURN.');return}
 if(m.k=='vol'){s.vol=lim(s.vol+d,0,60);if(s.muted){s.muted=false;say('VOLUME','Changing the volume also ends the mute.')}picT();return}
 if(m.k=='adj'){s.P[m.n]=lim(s.P[m.n]+d,PC[m.n][0],PC[m.n][1]);picT();return}
 const st=Math.sign(d);if(m.k=='wb'){if(m.edit!=null)m.edit=m.cur<3?lim(m.edit+d,0,1023):lim(m.edit+d,-512,511);else m.cur=lim(m.cur+st,0,5);return}
 if(m.k!='pg'){m.i=lim(m.i+st,0,{top:2,fnm:4,inm:5,pic:6}[m.k]);if(m.k=='fnm')m.st='';if(m.k=='pic')picT();if(m.k=='top')tell();return}
 const e=m.edit;if(e){const f=M[m.pg].f[m.i];if(e.nums){const q=f.num[e.x][e.ni];e.nums[e.ni]=lim(e.nums[e.ni]+d,q[1],q[2])}else if(f.r)e.x=lim(e.x+d,f.r[0],f.r[1]);else e.x=f.o[lim(f.o.indexOf(e.x)+st,0,f.o.length-1)];return}
 m.i=lim(m.i+st,0,(m.pg<0?MAIN.length:M[m.pg].f.length)-1);tell()};
const menu=()=>{if(!s.on)return;s.fnShow=0;s.fs='';if(s.ask||s.m){s.ask=s.m=null;status();say('Menu closed');return}s.m={k:'top',i:0};tell()};
const ret=()=>{if(!s.on)return;if(s.ask){s.ask=null;return}const m=s.m;if(!m){s.fnShow=0;s.fs='';s.m={k:'vol'};picT();say('VOLUME','Turn the knob: 0 to 60. From the factory it is 0.');return}
 if(m.k=='pg'&&m.edit){m.edit=null;tell();return}if(m.k=='wb'&&m.edit!=null){m.edit=null;return}if(m.k=='adj'){s.P[m.n]=m.v0;s.m={k:'pic',i:m.i};picT();say(m.n,'Not changed.');return}
 if(m.back){s.m=m.back;tell()}else{s.m=null;status();say('Menu closed')}};
const load=u=>{const q=u=='FACTORY'?null:s.slots[u],c=Object.fromEntries(Object.entries(s.V).filter(([k])=>/^RGB-COMP\.\./.test(k)||k=='CONTROL.CONTROL'));s.V=Object.assign(q?cp(q.V):factory(),c);s.P=q?cp(q.P):facP();s.file=u};
const changed=n=>{const b=s.slots[s.file]?.P||facP();return s.P[n]!=b[n]};
/* ---- FUNCTION buttons, pages 30 to 37 ---- */
const cyc=(m,n,L)=>{const x=L[(L.indexOf(v(m,n))+1)%L.length];set(m,n,x);return x},fnName=i=>v('FUNCTION','FUNCTION'+(i+1)),wfm=()=>v('DISPLAY SETUP','WFM/VECTOR'),scoped=()=>/WFM/.test(wfm())&&!pc()&&!sg()||wfm()=='VECTOR'&&sdi(),hd=()=>s.inp!='VIDEO'&&!pc()&&!sg();
const bad=n=>({'HV DELAY':s.subw||/WFM/.test(wfm())||s.pp||pc()||sg(),'GAMMA SELECT':pc(),'SD ASPECT':s.inp!='VIDEO'||s.subw=='STILL',SCAN:s.subw||s.pp||pc(),'SUB WINDOW':pc()||sg(),'WFM/VECTOR':s.subw||s.pp||pc()||sg(),MARKER:s.subw||s.pp||pc(),'WHITE BALANCE':!/VAR/.test(v('VIDEO CONFIG','COLOR TEMP.')),'PIXEL TO PIXEL':!hd()||s.subw,'PIXEL POSITION':!hd(),'FOCUS-IN-RED':sg()||s.blue||s.subw||pc(),'TIME CODE':!sdi(),'CLOSED CAPTION':pc()}[n]);
const mk=x=>x=='USER'||x=='VAR.'?null:x.replace('CNSCO ','CNSCO').replace('%',' %'),mkT=(n)=>{const x=v('MARKER',n);if(x=='OFF')return '';const q=s.V[`MARKER.${n}#${x}`];return x=='USER'?q[0]+'%':x=='VAR.'?q.join('%/')+'%':mk(x)};
const doFn=n=>{if(n=='UNDEF')return '';if(bad(n))return 'INVALID FUNCTION';switch(n){
 case 'HV DELAY':s.hv=(s.hv+1)%4;return ['DELAY OFF','H DELAY','V DELAY','HV DELAY'][s.hv];
 case 'BLUE ONLY':s.blue=!s.blue;if(s.blue)s.foc=0;return 'BLUE ONLY '+(s.blue?'ON':'OFF');
 case 'GAMMA SELECT':return 'GAMMA '+cyc('VIDEO CONFIG','GAMMA SELECT',['STANDARD','FILM','STDIO/PST']);
 case 'SD ASPECT':return cyc('VIDEO CONFIG','SD ASPECT',['4:3','16:9']);
 case 'SCAN':return cyc('VIDEO CONFIG','SCAN',['NORMAL','UNDER'])+' SCAN';
 case 'SUB WINDOW':s.subw=!s.subw?v('SYSTEM CONFIG','SUB WINDOW'):s.subw=='STILL'?'':'STILL';return s.subw||'SINGLE';
 case 'WFM/VECTOR':{const L=['OFF',...['WFM Y','WFM R','WFM G','WFM B'].filter(x=>v('WFM/VECTOR SELECT',x+' ON')=='ON'),...(sdi()&&v('WFM/VECTOR SELECT','VECTOR')=='ON'?['VECTOR']:[])],x=cyc('DISPLAY SETUP','WFM/VECTOR',L);return x=='OFF'?'WFM/VECTOR OFF':x=='VECTOR'?'VECTOR'+v('DISPLAY SETUP','VECTOR MODE'):x+' ON'}
 case 'MARKER':{if(cyc('MARKER','MARKER',['OFF','ON'])=='OFF')return 'MARKER OFF';const L=[mkT('16:9'),mkT('4:3')].filter(Boolean);return L.length?L.join('/')+' MARKER':'MARKER ON'}
 case 'WHITE BALANCE':s.var=+v('VIDEO CONFIG','COLOR TEMP.')[3];s.fnShow=0;wbOpen(0);return '';
 case 'PIXEL TO PIXEL':s.pp=s.pp?0:1;status();return 'PIXEL TO PIXEL '+(s.pp?PP[s.ppos]:'OFF');
 case 'PIXEL POSITION':if(!s.pp)return 'PIXEL TO PIXEL OFF';s.ppos=(s.ppos+1)%5;return 'PIXEL TO PIXEL '+PP[s.ppos];
 case 'FOCUS-IN-RED':s.foc=!s.foc;return 'FOCUS-IN-RED '+(s.foc?'ON':'OFF');
 case 'LEVEL METER':return 'METER '+(cyc('AUDIO','LEVEL METER',['OFF','ON'])=='ON'?chs()+'CH':'OFF');
 case 'CROSS HATCH':return 'CROSS HATCH '+cyc('MARKER','CROSS HATCH',['OFF','LOW','HIGH']);case 'MONO':return 'MONO '+cyc('VIDEO CONFIG','MONO',['OFF','ON']);
 case 'BLACK MODE':s.black=!s.black;return 'BLACK MODE '+(s.black?'ON':'OFF');
 case 'TIME CODE':return cyc('DISPLAY SETUP','TIME CODE',['OFF','ON'])=='ON'?v('DISPLAY SETUP','MODE SELECT'):'TC OFF';
 case 'CLOSED CAPTION':return cyc('DISPLAY SETUP','CLOSED CAPTION',['OFF','ON'])=='ON'?ccT():'CC OFF';
 case 'AUDIO MUTE':s.muted=!s.muted;status();return 'AUDIO MUTE '+(s.muted?'ON':'OFF')}return ''};
const chs=()=>v('AUDIO','INPUT SELECT')=='ANALOG'||!sdi()?2:parseInt(v('AUDIO','CH SELECT')),ccT=()=>{const t=v('DISPLAY SETUP','CC TYPE');return /608/.test(t)?v('DISPLAY SETUP','CAPTION CHANNEL'):t=='CEA-708'?v('DISPLAY SETUP','CAPTION SERVICE'):t};
const WF={'HV DELAY':'Shows the blanking of the picture. This copy shows only the name, because the manual has no picture of it.','BLUE ONLY':'Shows only blue, to set chroma and phase with colour bars.','SUB WINDOW':'Compares a frozen picture (left) with the live one.','PIXEL TO PIXEL':'Shows an HD signal at its real size.','PIXEL POSITION':'Chooses the part of the picture for PIXEL TO PIXEL.','LEVEL METER':'Sound level at the top of the picture.',MARKER:'Shows or hides the marker chosen in the MARKER menu.','WFM/VECTOR':'Waveform of Y, R, G and B, then the vectorscope with SDI, then off. The real trace depends on your picture.','TIME CODE':'Shows the time code of an HD-SDI signal.','CLOSED CAPTION':'Subtitles in an SDI or VIDEO signal.','CROSS HATCH':'Dim grid, bright grid, off.','FOCUS-IN-RED':'Edges that are in focus turn red. Set how easily with F-IN-R in the picture menu.','BLACK MODE':'Less backlight and more contrast, to judge dark parts. Bright parts are cut off at 75 %.','AUDIO MUTE':'Switches the speaker and headphones off or on.'},NEED={'PIXEL TO PIXEL':'It needs an HD signal and no split screen.','TIME CODE':'It needs an HD-SDI signal.','SD ASPECT':'It works with an SD signal only: press VIDEO.','WHITE BALANCE':'First set COLOR TEMP. to VAR1, VAR2 or VAR3.'};
const tellFn=(i,st)=>{const n=fnName(i);say('FUNCTION'+(i+1)+': '+n,st=='INVALID FUNCTION'?'Not possible now. '+(NEED[n]||'Leave the split screen, the scope or PIXEL TO PIXEL first, or choose another input.'):WF[n]||'')};
const fn=i=>{if(!s.on)return;if(lock()&&!/FUNC/.test(v('CONTROL','LOCAL ENABLE'))){say('Locked','The FUNCTION buttons don’t work now. LOCAL ENABLE in the CONTROL menu can free them.');return}if(s.m&&/^(pic|adj)$/.test(s.m.k)){say('FUNCTION'+(i+1),'It doesn’t work while the picture menu is open.');return}if(s.m||s.ask){say('FUNCTION'+(i+1),'Close the menu first. The manual doesn’t say what the button does while a menu is open.');return}
 const d=v('FUNCTION','FUNCTION DISPLAY'),n=fnName(i);if(d=='ON2'&&!s.fnShow){s.fnShow=1;s.fs='';say('FUNCTION'+(i+1)+': '+n,'The first press shows the names. Press again within 2 seconds to do the job.')}else{s.fnShow=d=='OFF'?0:1;s.fs=doFn(n);if(s.m){s.fnShow=0;return}tellFn(i,s.fs)}fnT()};
const WI={VIDEO:'Composite video on VIDEO IN.',SDI1:'HD or SD on SDI IN 1.',SDI2:'HD or SD on SDI IN 2.',HDMI:'The HDMI socket.','DVI-I':'The DVI-I socket: digital or analogue, video or computer. The INPUT SELECT page of the main menu sets which.','INT-SG':'The test chart of the monitor itself. All input lamps are off.'};
const input=(n,stay)=>{if(!s.on)return;if(lock()&&!/INPUT/.test(v('CONTROL','LOCAL ENABLE'))){say('Locked','INPUT SELECT doesn’t work now. LOCAL ENABLE in the CONTROL menu can free it.');return}if(!stay)s.m=s.ask=null;s.inp=n;if(!hd())s.pp=0;if(pc()||sg()){s.subw='';s.hv=0;s.foc=0}status();say(n,WI[n])};
const power=()=>{s.on=!s.on;s.m=s.ask=null;s.fnShow=0;s.fs='';s.low='';if(!s.on){s.hv=0;s.blue=0;s.black=0;s.subw='';say('Off')}else{const p=v('SYSTEM CONFIG','POWER ON SETUP');if(p!='LAST')load(p);status();say('On','The settings follow POWER ON SETUP.')}};
const clear=()=>{s.m=s.ask=null;s.fnShow=0;s.fs='';s.subw='';s.pp=0;s.hv=0;s.blue=0;s.black=0;s.foc=0;s.low='';set('DISPLAY SETUP','WFM/VECTOR','OFF')};
const act=a=>{if(a=='pw'){if(s.on)say('POWER','To switch off, hold it for at least three seconds. Use “Hold POWER” below.');else power();return}if(a=='pwh'){if(s.on)power();else say('The monitor is off','A short press switches it on.');return}if(a=='on'){if(!s.on)power();return}
 if(/^t[rg]/.test(a)){const q=a.slice(0,2);s[q]=a[2]=='1'?1:a[2]=='0'?0:s[q]?0:1;say('Tally',s.tr&&s.tg?'Red and green together give amber.':'A contact on the GPI socket switches the lamp.');return}
 if(!s.on){say('The monitor is off','Press POWER.');return}
 if(a=='x')clear();else if(a=='low'){s.low=!s.low?'#2438ff':s.low=='#2438ff'?'#ff2b20':'';say(s.low?'LOW VOLTAGE':'12 V supply is good',s.low=='#2438ff'?'Blue and flashing: the 12 V supply is down to about 11.3 V.':s.low?'Red: below about 11.0 V. The monitor goes off about 4 seconds later.':'')}
 else if(a=='menu')menu();else if(a=='ret')ret();else if(a=='push')press();else if(a.startsWith('i:'))input(a.slice(2));else if(/^f[1-5]$/.test(a))fn(+a[1]-1);else if(a[0]=='k'){const n=parseInt(a.slice(1))||(a[1]=='-'?-1:1);turn(n)}
 else if(a.startsWith('F:')){s.m=s.ask=null;set('FUNCTION','FUNCTION1',a.slice(2));s.fnShow=1;fn(0)}
 else if(a.startsWith('P:')){s.m={k:'pic',i:PN.indexOf(a.slice(2))};press()}
 else if(a[0]=='='){const [m,n,x]=a.slice(1).split('~');set(m,n,x)}};
function go(q){const [m,a,b]=String(q).split('|');if(!s.on)power();if(m=='m'){const P=M[+a],fr=P.from,i=+b||0;if(lock()&&P.id!='CONTROL')set('CONTROL','CONTROL','LOCAL');clear();s.m={k:'top',i:0};s.m={k:'pg',pg:-1,i:Math.max(0,MAIN.indexOf(fr||P.id)),back:s.m};
  if(P.id=='RGB-COMP.'){set('INPUT SELECT','DVI-I','ANALOG');set('INPUT SELECT','ANALOG','RGB-COMP.');s.inp='DVI-I'}if(P.id=='WHITE BALANCE'){s.var=1;set('VIDEO CONFIG','COLOR TEMP.','VAR1')}
  if(fr){const F=M[mi(fr)];open(mi(fr),Math.max(0,F.f.findIndex(f=>f.sub==P.id||P.id=='WHITE BALANCE'&&f.n=='COLOR TEMP.'||P.id=='WFM/VECTOR SELECT'&&f.n=='FUNCTION2')))}open(+a,i);status()}else if(m=='act')a.split(',').forEach(act)}
const view=()=>{const X=n=>v('MARKER',n),u=x=>x=='OFF'?'':x,Y=n=>v('DISPLAY SETUP',n),nv=n=>{const x=X(n),q=s.V[`MARKER.${n}#${x}`];return x=='OFF'?'':x=='USER'?[q[0],q[0]]:x=='VAR.'?q:x};
 const D={on:s.on,inp:inName(),fmt:sdi()?'1080/60i':'',sg:sg(),blue:!!s.blue,mono:v('VIDEO CONFIG','MONO')=='ON',subw:s.subw,full:v('SYSTEM CONFIG','SUB WINDOW'),pp:!!s.pp,film:v('VIDEO CONFIG','GAMMA SELECT')=='FILM'&&!pc(),lock:lock(),mute:s.muted,chg:PN.some(changed),sd43:s.inp=='VIDEO'&&v('VIDEO CONFIG','SD ASPECT')=='4:3',low:s.low,mpos:v('SYSTEM CONFIG','MENU POSITION')};
 const sd=v('SYSTEM CONFIG','STATUS DISPLAY');D.stat=sd=='CONTINUE'||sd!='OFF'&&(s.stat||!!s.pp);if(X('CROSS HATCH')!='OFF')D.hatch={c:X('CROSS HATCH'),s:X('SIZE')};
 if(X('MARKER')=='ON'&&!s.pp&&!pc())D.mark={a:nv('16:9'),b:nv('4:3'),c:X('CENTER')=='ON',x:X('CROSS')=='OFF'?0:s.V['MARKER.CROSS#H.V.'],col:X('COLOR'),back:X('BACK'),type:X('MARKER TYPE')};
 if(scoped()&&!s.pp){D.scope=wfm();D.pos=Y('WFM POSITION');D.vm=Y('VECTOR MODE');D.vs=Y('VECTOR SCALE')}
 if(v('AUDIO','LEVEL METER')=='ON')D.meter={n:chs(),point:v('AUDIO','POINT LINE')=='ON',info:v('AUDIO','CH INFO.')=='ON'};
 if(Y('TIME CODE')=='ON'&&sdi()){const q=Y('MODE SELECT');D.tc={t:q+(/UB/.test(q)?' 01 02 10 02':' 01:02:10:02'),pos:Y('TC POSITION'),large:Y('FONT SIZE')=='LARGE'}}
 if(Y('CLOSED CAPTION')=='ON'&&(sdi()||s.inp=='VIDEO'))D.cc=/608/.test(Y('CC TYPE'))||Y('CC TYPE')=='CEA-708'?Y('CC TYPE')+' '+ccT():Y('CC TYPE');
 if(Y('IN MONITOR DISPLAY')=='ON')D.imd={pos:Y('IMD POSITION'),col:Y('CHAR. COLOR')};
 const m=s.m,lk=lock();let P=null;
 if(s.ask)P={k:'ask',t:s.ask.t,l:s.ask.l,cur:s.ask.cur,run:s.ask.run};
 else if(m){if(m.k=='top')P={k:'list',t:'TOP MENU',rows:['MAIN MENU','FUNCTION','INPUT SELECT'],cur:m.i,key:lk,foot:['EXIT']};
  else if(m.k=='fnm')P={k:'list',t:'FUNCTION',rows:[0,1,2,3,4].map(i=>`F${i+1}:${fnName(i)}`),cur:m.i,st:m.st||'',key:lk,foot:['EXIT','RETURN']};
  else if(m.k=='inm')P={k:'list',t:'INPUT SELECT',rows:['VIDEO','SDI1','SDI2','HDMI',dvi(),'INT-SG'],cur:m.i,key:lk,foot:['EXIT','RETURN']};
  else if(m.k=='pic')P={k:'list',t:'PICTURE',rows:[`SETTING[${s.file}]`,...PN],cur:m.i+1,star:[0,...PN.map(n=>n!='F-IN-R'&&changed(n))],foot:['EXIT']};
  else if(m.k=='adj')P={k:'bar',t:m.n,v:s.P[m.n],a:PC[m.n][0],b:PC[m.n][1]};else if(m.k=='vol')P={k:'bar',t:'VOLUME',v:s.vol,a:0,b:60,mute:s.muted};
  else if(m.k=='wb')P={k:'wb',v:W().L.map((x,i)=>i==m.cur&&m.edit!=null?m.edit:x),cur:m.cur,edit:m.edit!=null};
  else if(m.pg<0)P={k:'menu',t:'MAIN MENU',cur:m.i,key:lk,rows:MAIN.map(n=>({n,v:'▼',dim:lk&&n!='CONTROL'}))};
  else{const q=M[m.pg],f=q.f[m.i],e=m.edit;if(e&&/SHARPNESS [HV]/.test(f.n))P={k:'bar',t:f.n,v:e.x,a:0,b:30};else P={k:'menu',t:q.id=='WHITE BALANCE'?'WHITE BALANCE VAR'+s.var:q.id,cur:m.i,key:lk,names:q.id=='INPUT NAME SETUP',edit:e?(e.nums?'b':'g'):0,rows:q.f.map((f,i)=>({n:f.n,s:f.s,dim:!free(q,f)||f.n=='LOCAL ENABLE'&&!lk||f.sub=='RGB-COMP.'&&!rgbOn(),v:i==m.i&&e?evals(f,e):vals(q,f,i)}))}}}
 else if(s.fnShow||s.fs)P={k:'list',t:'FUNCTION',plain:1,rows:s.fnShow?[0,1,2,3,4].map(i=>`F${i+1}:${fnName(i)}`):[],cur:-1,st:s.fs,key:lk&&s.fnShow};
 if(P){if(P.k!='list'&&P.k!='wb')D.meter=D.mark=D.hatch=D.scope=null;D.panel=P}return D};
const B=(a,t,o='')=>`<button data-a="${a}" ${o}>${t}</button>`;
function draw(){const D=view(),g=$('#c').getContext('2d');LH18_DRAW(g,1366,768,D);const ta=!s.on?'':s.tr&&s.tg?'a':s.tr?'r':s.tg?'g':'',led=on=>`<i class="led ${on?'on':''}"></i>`;$('#t').className=ta;const foc=document.activeElement?.dataset?.a;
 $('#i').innerHTML=B('pw',led(s.on)+'POWER')+INP.map(n=>B('i:'+n,led(s.on&&s.inp==n)+n)).join('');
 $('#f').innerHTML=[1,2,3,4,5].map(i=>B('f'+i,i,`aria-label="FUNCTION ${i}"`)).join('');
 $('#k').innerHTML=B('menu','MENU')+B('k-1','↺ Turn left')+B('push','PICTURE<small>Press the knob</small>')+B('k+1','Turn right ↻')+B('ret','RETURN<small>VOLUME</small>');
 $('#x').innerHTML=B('tr','Red tally',`aria-pressed="${!!s.tr}"`)+B('tg','Green tally',`aria-pressed="${!!s.tg}"`)+B('low','12 V supply gets low')+B('pwh','Hold POWER for 3 s')+B('x','Clear the screen');$('#s').innerHTML=`<b>${s.msg[0]}</b>${s.msg[1]}`;if(foc)document.querySelector(`[data-a="${foc}"]`)?.focus({preventScroll:true});
 const h=document.documentElement.offsetHeight;try{parent.postMessage({sim:{h,state:cp({D,ta,inp:INP.indexOf(s.inp),on:s.on})}},'*')}catch(e){}}
let Rp,T0,used=0;const end=()=>{clearInterval(Rp);clearTimeout(T0)};
addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;used=0;end();if(a&&/^k[+-]/.test(a)){let n=0;T0=setTimeout(()=>{used=1;Rp=setInterval(()=>{n++;act(n>25&&s.m&&(s.m.k=='wb'&&s.m.edit!=null||s.m.edit)?a[0]+a[1]+'9':a);draw()},70)},420)}});for(const t of ['pointerup','pointercancel'])addEventListener(t,end);
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(used){used=0;return}act(b.dataset.a);draw()});addEventListener('contextmenu',e=>e.target.closest('[data-a]')&&e.preventDefault());
$('#c').addEventListener('wheel',e=>{if(!s.m&&!s.ask)return;e.preventDefault();act(e.deltaY>0?'k+1':'k-1');draw()},{passive:false});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act){g.act.split(',').forEach(act);draw()}if(g?.go){go(g.go);draw()}});addEventListener('resize',()=>draw());
window.__sim={s,act,go,view,draw,M};status();draw();document.fonts?.ready.then(()=>draw());
})();
