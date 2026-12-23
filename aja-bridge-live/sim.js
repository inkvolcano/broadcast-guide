// AJA BRIDGE LIVE family: how the unit behaves (manual v1.20). Names and addresses are the examples in the manual's figures.
class BLive{
 constructor(model='live'){this.model=model;this.reset()}
 get ports(){return this.model=='g8'?8:4}
 get cards(){return this.model=='g8'?['Card #1','Card #2']:['AJA Corvid 44 12G BNC']}
 reset(){this.pw=1;this.io={sdi:Array(8).fill('').map((_,i)=>i<2?'1920x1080p @29.97Hz':''),ref:0,l1:1,l2:1,recv:0,ext:1,dolby:0};this.lic=1;this.jxs=0;this.host='BRIDGE-LIVE';this.adv='Default';this.ssh=0;this.id=0;
  this.net=[{use:'Input/Output and Administration',how:'Statically',ip:'10.6.125.2',mask:'255.255.0.0',gw:'10.6.0.2'},{use:'Input/Output',how:'Statically',ip:'192.168.1.2',mask:'255.255.255.0',gw:''}];this.route=0;this.dns=['10.0.0.8','10.0.0.12'];this.ver='v1.18.0';this.file=0;
  this.P=[];let a=this.add('1-SDI-HLS Pipeline');Object.assign(a.in,{type:'SDI',dev:0,port:1});this.detect(a);this.setIn(a);let o=this.addOut(a);o.type='HLS';this.fix(o);this.save(a,1);
  a=this.add('2-NDI-SDI Pipeline');Object.assign(a.in,{type:'NDI',ndi:'BRIDGE-NDI (2)'});this.detect(a);this.setIn(a);o=this.addOut(a);Object.assign(o,{type:'SDI',dev:0,port:4});this.fix(o);this.save(a,1)}
 add(n='Pipeline'){const p={id:++this.id,n,in:{type:this.cfg?.first||'',dev:'',port:'',ndi:'',key:'',nic:'',ssm:'',iport:5000,mode:'Listener',sip:'',enc:'None',lat:240,url:'',adv:0,group:'',clock:'',prog:0,pn:1,extra:0},det:0,auto:0,vcfg:0,w:'',h:'',rate:'',scan:'progressive',amode:'Manual - After Detection',outs:[],run:0,saved:''};this.P.push(p);return p}
 // one 12G signal (UHD above 30p) switches the other SDI ports off (manual p. 88). The tables of the 12G-4 (p. 14) allow four, so there it is left out
 get big(){return this.model!='live'?-1:this.io.sdi.findIndex((v,i)=>i<4&&/^3840.*(59|60|50)/.test(v))}
 port(i){return this.big>=0&&this.big!=i?'':this.io.sdi[i]}
 // the picture that reaches this input now
 sig(p){const i=p.in,hz='1920x1080p @30Hz';if(i.type=='SDI'){const v=i.port?this.port(i.dev*4+ +i.port-1):'';return v&&v+' 4:2:2 10-bit'}const net=this.io.l1||this.io.l2;if(!net)return '';if(i.type=='NDI')return i.ndi?hz+' 4:2:2 10-bit':'';
  if(!this.io.ext)return '';if(i.type=='RTMP')return i.key&&p.run?hz+' 4:2:0 8-bit':'';if(i.type=='HLS')return i.url?hz+' 4:2:0 8-bit':'';return i.nic!==''&&i.iport?hz+(/SRT/.test(i.type)?' 4:2:2 10-bit':' 4:2:0 8-bit'):''}
 codecIn(p){return {SDI:'Uncompressed',NDI:'NDI'}[p.in.type]||'H.264'}
 detect(p){const s=this.sig(p);p.det=s||0;return s}
 setIn(p){const m=String(p.det).match(/^(\d+)x(\d+)([pi]) @([\d.]+)Hz/);if(!m)return;Object.assign(p,{w:m[1],h:m[2],scan:m[3]=='p'?'progressive':'interlaced',rate:m[4]+' Hz',vcfg:1});for(const o of p.outs)if(!o.w)o.w=m[1],o.h=m[2]}
 addOut(p){const o={n:'Output Stream #'+(p.outs.length+1),type:'MPEG-TS',lat:'',mode:'CBR',tot:'',totu:'Mbit/s',pcr:'Separate',ebp:'',ebpu:'seconds',comp:'Standard',dests:[this.dest(5050)],url:'',ndi:'',ndiadv:0,dev:'',port:'',seg:6,hist:10,pl:'test',video:1,codec:'H.264',w:p.w,h:p.h,bd:'8-bit',cs:'4:2:0',vb:8,vbu:'Mbit/s',osr:'Same as input',scan:p.scan,wrap:'None',pid:'',coding:'CABAC',prof:'High',gop:120,b:2,audio:[],crop:{l:'',t:'',r:'',b:'',m:''},logo:{f:'None',u:'Pixels',x:0,y:0,w:100,h:100}};p.outs.push(o);return o}
 dest(port){return {t:'RTP',nic:'lo',ip:'127.0.0.1',port,mode:'Listener',sid:'',enc:'None',ov:25,lat:240,red:'Disabled',en:1}}
 snap(p){const {saved,run,det,...r}=p;return JSON.stringify(r)}
 dirty(p){return p.saved!==this.snap(p)}
 save(p,run){p.saved=this.snap(p);p.run=run?1:0}
 abandon(p){if(p.saved){Object.assign(p,JSON.parse(p.saved))}else this.del(p)}
 del(p){this.P=this.P.filter(q=>q!=p)}
 act(p){return p.saved?JSON.parse(p.saved):p}
 needLic(o){return o.codec=='JPEG-XS'||o.codec=='JPEG2000'}
 kb(v,u){return +v*({'Mbit/s':1e3,'kbit/s':1,'bit/s':.001}[u]||1)}
 // state of one output: '' ok, W: waits, E: error
 outErr(p,o){const s=this.act(p);
  if(o.type=='RTMP(S)')return /^rtmps?:\/\/.+\/.+/.test(o.url)?this.io.l1||this.io.l2?'':'E:No network cable is connected.':'E:The address with the stream key is missing.';
  if(o.type=='SDI'){if(!o.port)return 'E:Choose an SDI port.';const k=o.dev*4+ +o.port;if(this.big>=0)return 'E:Another port carries 12G-SDI, so this port is off.';for(const q of this.P){if(!q.run)continue;const a=this.act(q);if(a.in.type=='SDI'&&a.in.dev*4+ +a.in.port==k)return `E:Port #${o.port} is already an input of ${q.n}.`;for(const x of a.outs)if(x.type=='SDI'&&x.port&&x.dev*4+ +x.port==k&&!(q==p&&x.n==o.n))return `E:Port #${o.port} is already in use by ${q.n}.`}return ''}
  if(/MPEG/.test(o.type)){if(o.mode!='VBR'&&o.tot&&o.video&&this.kb(o.tot,o.totu)<=this.kb(o.vb,o.vbu))return 'E:The total bitrate is too low for this video bitrate.';const L=o.dests.filter(d=>d.en);if(!L.length)return 'W:No destination is enabled.';if(L.some(d=>d.nic===''))return 'E:Choose a network interface.';if(L.some(d=>d.t=='SRT')&&!this.io.recv)return 'W:No SRT receiver is connected yet.';if(L.some(d=>d.nic===0&&!this.io.l1||d.nic===1&&!this.io.l2))return 'E:The network cable is not connected.'}
  return ''}
 inErr(p){return this.sig(p)?'':'Pipeline is not receiving any data from source.'}
 // colours of the two halves
 st(p){if(!p.run)return ['g','g'];const a=this.act(p),i=!this.sig({...a,run:1})?'r':'ok';if(!a.outs.length)return [i,'g'];const E=a.outs.map(o=>this.outErr(p,o));return [i,E.some(e=>e[0]=='E')||i=='r'?'r':E.some(e=>e[0]=='W')?'y':'ok']}
 errors(){let e=0,w=0;for(const p of this.P)for(const c of this.st(p))c=='r'?e++:c=='y'&&w++;return [e,w]}
 license(p){return !p.outs.length&&!p.saved?'':this.lic?p.outs.some(o=>/MPEG/.test(o.type)&&o.video&&this.needLic(o))&&!this.jxs?'Unavailable':'Unlimited time':'Unavailable'}
 // sound that is found at the input
 pairs(p){if(!p.det)return [];const n=p.in.type;return n=='SDI'?Array.from({length:8},(_,i)=>`[channel pair: ${i+1}] ${this.io.dolby&&i<4?'AES3_DOLBY_E 2-channels 20-bit':'AES3 2-channels'} 48000 Hz`):n=='NDI'?[1,2].map(i=>`[channel pair: ${i}] AES3 2-channels 48000 Hz`):['[channel pair: 101] AAC-HEv2-ADTS 2-channels 48000 Hz 144 kb/s']}
 codecs(o){return o.type=='SDI'?['Uncompressed']:o.type=='HLS'||o.type=='RTMP(S)'?['H.264']:BL_CODEC}
 fix(o){const c=this.codecs(o);if(!c.includes(o.codec))o.codec=c[0]=='JPEG2000'?'H.264':c[0];if(/JPEG|Unc/.test(o.codec)||o.type=='NDI'){o.bd='10-bit';o.cs='4:2:2'}else if(o.codec=='H.262'){o.bd='8-bit';o.cs='4:2:0'}
  const P={'H.262':['High','Main','Simple'],'H.264':['Baseline','Main','High'],'H.265':['Main','Main10']}[o.codec];if(P&&!P.includes(o.prof))o.prof=o.codec=='H.265'?'Main':'High';if(o.codec=='H.264'&&o.prof=='Baseline')o.coding='CAVLC',o.b=0}
 vidErr(o){if(!/MPEG|HLS|RTMP/.test(o.type)||!o.video)return '';if(o.codec=='H.264'&&(o.bd=='10-bit'||o.cs=='4:2:2')&&o.prof!='High')return 'For H.264, 10-bit and 4:2:2 need the profile High (manual p. 97).';if(o.codec=='H.265'&&o.bd=='10-bit'&&o.prof!='Main10')return 'For H.265, 10-bit needs the profile Main10 (manual p. 97).';return ''}
 uid(){return [8,4,4,4,12].map(n=>Array.from({length:n},()=>(Math.random()*16|0).toString(16)).join('')).join('-')}
 lights(){return {pow:this.pw?1:0}}
}
