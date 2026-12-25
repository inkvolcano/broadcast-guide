/* AJA KONA HDMI: AJA Control Panel from the KONA HDMI manual v18.0 (pictures on p. 17 to 32). The card only has inputs. Screens: aja-shared/iopanel.js, cut down to what the pictures of this card show. */
const KH_P={win:[16,17,18],app:18,control:22,def:22,pat:22,lock:22,format:[22,23],follow:23,pix:23,input:[23,24],vin:24,ain:24,sdi:24,ssel:24,scs:24,s3g:24,hdmi:24,hsel:24,hswap:24,hin:24,hdr:[25,26],hcap:[25,26],hpb:25,video:24,asetup:24,amon:24,aio:24,mixer:24,mcap:24,mpb:24,host:24,gain:24,key:24,kmode:24,kset:24,lut:[[27,28,29],[27,28],[28,29]],tc:24,ub:24,presets:30,reset:31,fw:[14,31],info:32};
const KH_S={none:['Nothing',null],hd:['HD 1080p59.94',['1080p59.94','YCbCr 8Bit','']],rgb:['HD 1080p59.94 in RGB',['1080p59.94','RGB 8Bit','']],p25:['HD 1080p25',['1080p25','YCbCr 8Bit','']],uhd:['UltraHD 59.94',['UHDp59.94','YCbCr 8Bit','']],hdr:['UltraHD 59.94 with HDR (PQ)',['UHDp59.94','YCbCr 10Bit','2020 PQ']]};
const KH_F=(r,sf)=>[...(sf?[23.98,24,25,...(r==1080?[29.97,30]:[])].map(f=>`${r}sf${f}`):[]),...[23.98,24,25,29.97,30,50,59.94,60].map(f=>`${r}p${f}`)];
const KH_D={k:'kh',id:'kh',title:'KONA HDMI',winT:'AJA ControlPanel',P:KH_P,dev0:'KonaHDMI',dev:'KonaHDMI - 0',ver:'2018/07/17',hw:'KonaHDMI  (0x10767400)  S/N 00U12021',temp:'59.1 deg C / 138.3 deg F',bit:'2018/10/24  18:14:46  Kona HDMI',drv:'15.1.0.122',sdk:'15.1.0 b122',
 ys:[53.4,103.4,153.4,204.5],vh:257,fh:199,fmt:'1080p59.94',src:'HDMI 1',sd:'none',sigs:['none'],cons:[],led:{},bank:1,lg:{nb:1,ty:20,x0:169,xw:226,zy:235,gh:166,fs:9.5},
 fmts:['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30',...KH_F(1080,1),...KH_F('2K',1),...KH_F('UHD'),...KH_F('4K')]};
const KH_X=()=>{const D=KH_D,P=KH_P,X=IO_X({...D,k4:1}),g=t=>X.screens.find(s=>s.t==t),f=(t,k)=>g(t).boxes.flatMap(b=>b.cols.flat()).find(x=>x.k==k),HI=['HDMI 1','HDMI 2','HDMI 3','HDMI 4'];
 X.screens=X.screens.filter(s=>['Control','Format','Input Select','HDMI','HDR','LUT','Presets','Firmware','Info'].includes(s.t));
 X.win=1;X.icons={fb:'Format',in:'Input Select'};X.ctx=Object.fromEntries([1,2,3,4].map(i=>['in'+i,['src']]));X.ctxm='The small menu of this symbol. Choose the input that is recorded.';X.ctxno='A right click opens a small menu here. The manual only shows it for the HDMI inputs, so it is not drawn here. Click to open the screen.';X.winx=[{n:'Small menu of a symbol',go:'win/dia',p:17,what:'Right-click the symbol of an HDMI input for a small menu with the four inputs. Click the symbol to open its screen.',opts:'HDMI 1, HDMI 2, HDMI 3, HDMI 4'}];
 const box=(n,cols,o)=>({n,cols,...o}),def=f('Control','def');Object.assign(def,{o:['Pass Thru (Cap)'],w:'This card only records, so there is nothing to choose here. The manual says that this screen has no active controls.',x:{'Pass Thru (Cap)':'The card takes in the chosen input.'},p:22});Object.assign(g('Control'),{w:'This screen has no active controls, because the card has no outputs.',boxes:[box('Default State',[[def]],{tall:1})]});
 {const s=g('Format'),F=f('Format','follow'),r=f('Format','frg'),x=f('Format','pix');s.w='The format that is recorded. The manual calls it the Primary Format.';s.boxes[0].n='Primary (Frame Buffer) Format';Object.assign(f('Format','fmt'),{n:'Format',w:'Size, kind and number of pictures per second. The letters sf mean PsF. The number behind i counts whole pictures, so 1080i29.97 is 1080i 59.94. The manual does not show the names in this list; they come from its list of formats on p. 33, written as on other AJA cards.',p:[23,33]});F.w='Changes to the format of the incoming signal by itself. The program that records must support it, such as AJA Control Room.';Object.assign(x,{o:['YUV-10','YUV-8','RGB-10','ARGB-8','RGB-12'],d:'YUV-10',x:{}});Object.assign(r,{o:['SMPTE','Full'],d:'SMPTE',w:'The range of the levels in an RGB picture.',x:{Full:'0 to 1023.',SMPTE:'Normally 64 to 940.'}})}
 {const s=f('Input Select','src'),a=f('Input Select','asel'),m=f('Input Select','chmap');Object.assign(s,{o:HI,d:'HDMI 1',w:'The HDMI input that is recorded. The software can use one input at a time.',x:{'HDMI 1':'Up to 4K 60p.','HDMI 2':'Up to 4K 60p.','HDMI 3':'Up to 2K and HD 60p.','HDMI 4':'Up to 2K and HD 60p.'},p:[24,8,16]});Object.assign(a,{o:HI,d:'HDMI 1',w:'The HDMI input that gives the sound. It can be another one than the picture.',x:{}});Object.assign(m,{n:'Map Channels',lb:'Map Channels',o:['1-2','3-4','5-6','7-8'].map(c=>c+' to 1-2'),r:'1-2 to 1-2, up to 7-8 to 1-2',w:'When your program records only two channels: which pair of the eight HDMI channels it gets. The picture in the manual shows 1-2 to 1-2.',p:24});
  g('Input Select').boxes=[box('Video Input',[[s]]),box('Audio Input',[[a],[m]])]}
 {const h={...f('HDMI','hirg'),n:'RGB Range',lb:'RGB Range',o:['SMPTE','Full'],d:'SMPTE',w:'The range of the levels when an RGB signal comes in on HDMI. Match it with the camera or computer.',x:{SMPTE:'Normally 64 to 940.',Full:'0 to 1023.'}};Object.assign(g('HDMI'),{w:'The range of the levels on the HDMI inputs.',boxes:[box('HDMI Input',[[],[h]],{tall:1})]})}
 {const i=X.screens.findIndex(s=>s.t=='HDR'),h=CPS.hdr(P.hdr,{pre:'c',tabn:'HDR Capture'});h.w='The HDR data that is stored with a recording, so that other programs and screens know that it is HDR.';for(const q of h.list)q.p=[25,26];h.x[0].k='chpre';h.x[0].p=25;X.screens[i]=h}
 {const l=g('LUT'),t=l.list.find(x=>x.k=='lut');t.w='A LUT is a table that changes the colors. On this card it only changes RGB recordings.';l.w='Changes the colors of a recording with a table of your own. It needs an RGB pixel format. The card has no output, so you cannot use it for a monitor.'}
 {const i=X.screens.findIndex(s=>s.t=='Firmware');X.screens[i]=CPS.firmware(P.fw,{n:D.dev0,ver:D.ver,colon:':',txt:`Clicking the install button will update the KonaHDMI firmware to the version dated ${D.ver}.`})}
 const T=(n,s,i)=>({n,s,i}),old=Object.fromEntries(X.tasks.map(t=>[t.n,t])),op=t=>(S,U)=>U.scr==t;
 X.tasks=[
  T('Record from the camera on HDMI 2',[['Open the Input Select screen and set Source to HDMI 2.',S=>S.v.src=='HDMI 2'],['Set the audio Select to HDMI 2 too.',S=>S.v.src=='HDMI 2'&&S.v.asel=='HDMI 2']]),
  T('Record 4K from a game console',[['Only HDMI 1 and HDMI 2 take 4K. Below the window, set HDMI 1 gets: UltraHD 59.94 with HDR (PQ).',S=>S.h1=='hdr'],['Open the Input Select screen and set Source to HDMI 1.',S=>S.h1=='hdr'&&S.v.src=='HDMI 1']],S=>{S.v.src=S.v.asel='HDMI 3'}),
  T('Choose an input with the small menu',[['Right-click a blue symbol in the drawing and choose HDMI 3.',S=>S.v.src=='HDMI 3']]),
  T('Work in 1080p25',[['Below the window, set HDMI 1 gets: HD 1080p25.',S=>S.h1=='p25'],['Follow Input is on, so the format changes by itself. Look at it on the Format screen.',(S,U)=>S.h1=='p25'&&S.v.fmt=='1080p25'&&op('Format')(S,U)]]),
  T('Sound from another camera',[['Open the Input Select screen and leave Source on HDMI 1.',(S,U)=>op('Input Select')(S,U)||S.did.asel],['Set the audio Select to HDMI 3.',S=>S.v.src=='HDMI 1'&&S.v.asel=='HDMI 3']]),
  T('Fix washed-out colors from a computer',[['Below the window, HDMI 2 gets RGB. Set Source to HDMI 2 on the Input Select screen.',S=>S.v.src=='HDMI 2'&&S.h2=='rgb'],['The computer sends full range. Open the HDMI screen and set RGB Range to Full.',S=>S.v.src=='HDMI 2'&&S.v.hirg=='Full']]),
  T('Store HDR data with a recording',[['Open the HDR screen.',(S,U)=>op('HDR')(S,U)||S.did.chcol],['Set Colorimetry to 2020 and Transfer to PQ.',S=>S.v.chcol=='2020'&&S.v.chtr=='PQ']]),
  {...old['Make the picture less red with a LUT'],i:null},
  T('Save your settings and load them again',[['Open the Presets screen and click Save Preset...',(S,U)=>U.dlg=='save'||S.did.save],['Type a name and click OK.',S=>S.did.save],['On the Input Select screen, set Source to HDMI 3.',S=>S.did.load||S.did.save&&S.v.src=='HDMI 3'],['Go back to Presets, click the name and click Load Preset.',S=>S.did.load]]),
  old['Update the firmware']];
 return X};
const KH_CLS=(X,D)=>class extends IO_CLS(X,{...D,k4:1}){
 start(){super.start();Object.assign(this,{h1:'hd',h2:'rgb',h3:'hd',h4:'none'})}
 cap(){return true}
 n(){return +this.v.src[5]}
 on(i){return KH_S[this['h'+i]][1]}
 src(){return this.v.src}
 inp(){const q=this.on(this.n());return q?{f:q[0],h:q[2]}:{f:'',why:`Nothing comes in on ${this.v.src}.`}}
 pix(){return this.v.pix}
 dia(){const v=this.v,me=this.n(),Y=[0,...D.ys],ins=[1,2,3,4].map(i=>{const s=this.on(i),bad=!s||s[0]!=v.fmt;return {id:'in'+i,k:'hdmi',x:102,y:Y[i],c:bad?'red':'blue',wc:bad?'r':'',tc:bad?'r':'',on:s&&me==i?1:0,t:s?[s[0],'HDMI In '+i,s[1]]:['No Video','HDMI In '+i]}}),fb=[this.pix()];if(v.follow)fb.push(['Follow In','f']);if(!/^(Auto|Linear)$/.test(v.lut))fb.push('LUT');return {fb:{fmt:v.fmt,t:fb,mode:'Mode: Capture',x:227,w:75,h:D.fh},ins,outs:[],bun:[],vh:D.vh,txt:[]}}
 res(k){return /^ch(col|tr|lum)$/.test(k)?super.res(k):k=='src'?this.inp().f:''}
 dis(k){return k=='def'?true:/^(fmt|follow)$/.test(k)?!!this.app:/^c(mmin|mmax|cll|fall)$/.test(k)?false:super.dis(k)}
 asrc(){return this.v.asel}
 inSnd(){return this.on(+this.v.asel[5])?-14:-60}
 ok(){return true}
 inPic(q,W,H){const i=this.inp();if(!i.f){q.fillStyle='#000';q.fillRect(0,0,W,H);return}this.cam(q,W,H,this.v.src);const c=[,'#7a4fb000','#b06a1e55','#1e7d6a55','#9c2f5555'][this.n()];q.fillStyle=c;q.fillRect(0,0,W,H);if(this.on(this.n())[1]=='RGB 8Bit'&&this.v.hirg!='Full'){q.fillStyle='#fff5';q.fillRect(0,0,W,H)}}
 fbPic(q,W,H){this.inPic(q,W,H)}
 pics(){const bad=!this.inp().f&&'No picture:|no signal on this input';return CPS.pics(this,[{n:'What your program gets',t:bad}])}
 say(){const v=this.v,i=this.inp(),L=[];if(!i.f)L.push(i.why);else if(i.f!=v.fmt)L.push(`The input is ${i.f} but the card is set to ${v.fmt}. Turn on Follow Input, or choose the same format.`);else L.push(`${v.src} is recorded in ${v.fmt}.`);if(i.f&&this.on(this.n())[1]=='RGB 8Bit'&&v.hirg!='Full')L.push('The colors are pale: this computer sends full range.');
  if(!/^(Auto|Linear)$/.test(v.lut)&&!this.rgb())L.push('A LUT needs an RGB pixel format.');L.push(this.inSnd()<=-60?'There is no sound.':v.asel==v.src?'The sound comes from the same input.':`The sound comes from ${v.asel}.`);return L.join(' ')}
 sigs(){const o=u=>Object.entries(KH_S).filter(([k])=>u||!/^(uhd|hdr)$/.test(k)).map(([k,s])=>[k,s[0]]);return [...[1,2,3,4].map(i=>({k:'h'+i,n:`HDMI ${i} gets`,v:this['h'+i],o:o(i<3)})),{k:'app',n:'Program in control',v:this.app?this.apm:'',o:[['','None'],['cap','Control Room records']]}]}
 lights(){return {}}
};
const KH_LIST=()=>CP_LIST(KH_X()),KH_RUN=(m,go,act)=>{const X=KH_X();X.S=new (KH_CLS(X,KH_D))(X);CPUI(X);if(go)HU.go(go);if(act){HU.act(act);HU.draw()}};
