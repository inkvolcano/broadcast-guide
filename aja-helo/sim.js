/* AJA HELO working copy: the unit itself. Behaviour follows the manual v4.3 (pages in the comments). Names, addresses and clips are the examples from its figures. */
const HG='#4dff5e',HA='#ffa31a',HR='#ff3a30',RP='Recording Profiles',SP='Streaming Profiles';
class Helo{
 constructor(){this.hard();this.say='Press RECORD or STREAM, or open the web page.'}
 page(id){const o={};for(const i of HELO_PAGES.find(P=>P.id==id).items)if(i.ty)o[i.k]=i.d??i.x??'';return o}
 defaults(){const v={},me=this;for(const P of HELO_PAGES)if(P.id!=RP&&P.id!=SP)v[P.id]=this.page(P.id);
  // the two profile pages always show the profile that is in use
  Object.defineProperty(v,RP,{get:()=>me.pr.r[me.ix.r]});Object.defineProperty(v,SP,{get:()=>me.pr.s[me.ix.s]});return v}
 profiles(){this.pr={r:[],s:[]};this.ix={r:0,s:0};this.cp={r:1,s:1};for(let i=0;i<10;i++){this.pr.r.push({...this.page(RP),nm:`Recording Profile Name ${i+1}`});this.pr.s.push({...this.page(SP),nm:`Streaming Profile Name ${i+1}`})}}
 hard(){this.profiles();this.v=this.defaults();this.io={sdi:'None',hdmi:'1080i 29.97',usb:0,sd:1,lan:1};this.rec=0;this.on=0;this.fail=0;this.link=0;this.xfer=0;this.boot=0;this.safe=0;this.clock=Date.UTC(2019,3,26,14,58,0);this.flash={};this.pw='';this.net0=null;this.next=null;this.file='';
  const c=(n,s,t)=>({n:`clip_${n}.mp4`,s,t:'2017-09-27 '+t});
  this.clips={SD:[c('005_000001','7.7 MB','11:40:08'),c('006_000001','16.9 MB','11:46:10'),c('007_000108','5.3 MB','11:50:26'),c('007_000109','5.3 MB','11:53:26'),c('007_000110','5.3 MB','11:56:26'),c('007_000111','5.3 MB','11:59:26'),c('007_000112','5.3 MB','12:02:28')],USB:[]};
  this.pn=['Youtube Ru','Preset 2','StreamShark Dedicated','WowzaCloud no auth','WowzaCloud AUTH','Dual Record crash','Spikey','Amino','Bright cove','Tennis Helo Corts 1-6','Youtube CC stream','toWowza test for CC','DaCast','Akamai test stream','Brightcove Nuclear','CloudFront','Preset 17','Preset 18','Preset 19','Preset 20'].map(n=>({n,d:null}));
  this.ev=[];this.live=null;this.log=[];this.note('I','Initializing');this.note('I','Network link is 1000MBit Full-Duplex');this.note('I','Initialization completed')}
 stamp(){return new Date(this.clock).toISOString().replace('T',' ').replace(/-/g,'/').slice(0,23)}
 note(c,t){this.log.push([this.stamp(),c,t])}
 // ---- facts about the state
 sig(){const s=this.v.Config.vsrc;return s=='SDI'?this.io.sdi!='None':s=='HDMI'?this.io.hdmi!='None':true}
 fmt(){const s=this.v.Config.vsrc;return s=='HDMI'?this.io.hdmi:s=='SDI'?this.io.sdi:this.v.Config.tpf}
 ready(w){const R=this.v[RP],m=w=='b'?R.bak:R.main;if(m=='None')return 0;if(m=='USB')return this.io.usb;if(m=='SD')return this.io.sd;return /^SMB/.test(m)?this.io.lan&&!!R.smba:0}
 cfgd(){const S=this.v[SP];return {HLS:1,RTMP:/^rtmp\w*:\/\/.+/.test(S.url)&&!!S.key,RTSP:!['80','443'].includes(String(S.rp)),'RTP/UDP-TS':/^(rtp|udp):\/\/\d+\.\d+\.\d+\.\d+:\d+/.test(S.rtp)}[S.type]?1:0}
 url(){const S=this.v[SP];return {RTMP:S.url,'RTP/UDP-TS':S.rtp}[S.type]||''}
 busy(){return this.rec||this.on}
 // names of the alarms: "Invalid Selection" p. 48, "Scheduler Takes Priority" p. 35, StreamingFailedAlarm p. 58. The others are in our own words
 alarms(){const A=[],R=this.v[RP],C=this.v.Config;if(this.safe)A.push(['r','Safeboot','The basic software is running.']);
  if((/^(SD|USB)$/.test(R.main)&&!this.ready('m'))||(R.bak!='None'&&!this.ready('b')))A.push(['r','No media','The chosen SD card or USB drive is not in the unit.']);
  if(!this.sig())A.push(['r','No video input','There is no picture on the chosen input.']);
  if(this.fail)A.push(['y','Streaming Failed','A network error occurred. '+(this.on?'The unit tries again.':'The stream stopped.')]);if(!this.cfgd())A.push(['y','Invalid Selection','The settings of the stream are not complete.']);
  if(this.v.Scheduler.on=='Enabled'&&C.pus!='Idle')A.push(['y','Scheduler Takes Priority','Set Power Up State to Idle on the Config page.']);return A}
 // ---- lights on the case (p. 10 to 13)
 lights(){const t=Date.now(),fl=ms=>Math.floor(t/ms)%2,L={},g=this.sig(),R=this.v[RP];L.hasU=this.io.usb;L.hasS=this.io.sd;if(this.boot)return L;
  L.p=this.safe?HA:this.v.System.id=='On'?(fl(500)?HG:''):HG;const m=this.ready('m'),b=this.ready('b'),two=R.bak!='None';
  L.m=!m&&!b?HA:!g?(fl(400)?HA:''):this.rec?(fl(400)?HG:''):two&&(!m||!b)?(fl(600)?HA:HG):HG;
  L.s1=!(this.cfgd()&&this.io.lan)?HA:!g?(fl(400)?HA:''):this.on?(fl(400)?HG:''):HG;if(this.flash.rec>t)L.m=HR;if(this.flash.str>t)L.s1=HR;
  const med=(io,k)=>io&&(R.main==k||R.bak==k)?(this.busyMed==k?(fl(130)?HG:''):this.rec?(fl(700)?HG:''):HG):'';L.u=med(this.io.usb,'USB');L.d=med(this.io.sd,'SD');
  const f=x=>x=='None'?'':/^(525|625)/.test(x)?HG:HR;L.sdi=/1080p (50|59|60)/.test(this.io.sdi)?HA:f(this.io.sdi);L.hdmi=f(this.io.hdmi);if(this.io.lan){L.lanr=HA;L.lanl=fl(230)?HG:''}return L}
 // ---- buttons
 blocked(){if(this.boot)return 'The unit is starting.';if(this.xfer)return 'Recording and streaming are off in Data Transfer Mode.';return ''}
 canRec(){const b=this.blocked();if(b)return b;if(!this.sig())return 'There is no picture on the chosen input, so recording cannot start.';if(!this.ready('m')&&!this.ready('b'))return /Network/.test(this.v[RP].main)?'The network share is not set up or not connected.':'There is no media in the chosen slot. Put it in, or choose another place on the Recording Profiles page.';return ''}
 canStr(){const b=this.blocked();if(b)return b;if(!this.io.lan)return 'The network cable is not connected, so streaming cannot start.';if(!this.cfgd())return 'The settings of the stream are not complete. Fill them in on the Streaming Profiles page.';if(!this.sig())return 'There is no picture on the chosen input, so streaming cannot start.';return ''}
 press(w,panel){if(panel&&this.v.System.lock=='On'&&!this.boot){this.flash[w]=Date.now()+900;this.say='The buttons on the front are locked. The light flashes red.';return}
  const go=this.link?['rec','str']:[w],run=w=='rec'?this.rec:this.on;if(this.live&&run){this.live.s='user';this.live=null}
  const out=[];for(const x of go)out.push(x=='rec'?(run?this.stopRec():this.startRec()):(run?this.stopStr():this.startStr()));
  if(this.rec&&this.on&&!this.shared()&&/^1080p (50|59|60)/.test(this.fmt())&&this.v[RP].rate=='Full'&&this.v[SP].rate=='Full')out.push('For 1080p with 50 or more frames per second in both, the manual asks for Use Stream Codec For Record.');this.say=out.filter(Boolean).join(' ')}
 shared(){return /^Use/.test(this.v.Top.cod)}
 startRec(){if(this.rec)return '';const e=this.canRec();if(e)return e;const R=this.v[RP];this.seg=this.next??+R.seg;this.rec=1;this.t0=this.clock;this.file=`${R.pre}_${String(this.seg).padStart(3,'0')}_000001.${R.typ.toLowerCase()}`;this.note('I','Recording started');const w=[this.ready('m')&&R.main,this.ready('b')&&R.bak].filter(Boolean);return `Recording ${this.file} to ${w.join(' and ')}. The light flashes green.`}
 stopRec(){if(!this.rec)return '';this.rec=0;const R=this.v[RP],E=this.shared()?this.v[SP]:R,s=Math.max(1,Math.round((this.clock-this.t0)/1000)),mb=+E.br/8*s/1000,c={n:this.file,s:mb>1000?(mb/1000).toFixed(1)+' GB':mb.toFixed(1)+' MB',t:new Date(this.t0).toISOString().slice(0,19).replace('T',' ')};
  for(const m of [this.ready('m')&&R.main,this.ready('b')&&R.bak])if(this.clips[m])this.clips[m].push({...c});this.next=this.seg+1;this.note('I','Recording stopped');return `Recording stopped. ${c.n} is in the list of recordings.`}
 startStr(){if(this.on)return '';const e=this.canStr();if(e)return e;this.on=1;this.fail=0;this.s0=this.clock;this.note('I','Streaming started');return `Streaming with ${this.v[SP].type}. The light flashes green.`}
 stopStr(){if(!this.on)return '';this.on=0;this.fail=0;this.note('I','Streaming stopped');return 'Streaming stopped.'}
 // the line on the Status page, in the form of the figure on p. 30
 enc(E){const f=this.fmt();if(f=='None')return '';const m=f.match(/^(\d+)([ip]) ([\d.]+)/),r=+m[3],[w,h]=E.geo=='Manual'?[E.w,E.h]:{1080:[1920,1080],720:[1280,720],525:[720,486],625:[720,576]}[m[1]];return `${w}x${h}${E.geo=='Manual'?'p':m[2]} ${+(r/{Full:1,Half:2,Quarter:4}[E.rate]).toFixed(2)}fps H.264 @ ${(E.br/1000).toFixed(2)}Mbps, ${E.gop} GOP, ${{Main:'MP'}[E.h264]||E.h264}, ${E.ent}, ${parseInt(E.abr)}K audio`}
 // ---- changes from outside
 plug(k,x){this.io[k]=x;const C=this.v.Config,n=(k=='sdi'||k=='hdmi')?k.toUpperCase():'';
  if(n){if(x=='None'){if(this.busy()&&!this.sig()){if(this.rec&&C.lov=='Stop'){this.stopRec();this.say='The picture dropped out. The recording stopped, because Loss of Video Behavior is set to Stop.'}else this.say='The picture dropped out. The unit goes on with the test picture and the lights flash amber.';return}this.say=`Nothing on ${n} IN now.`}else{if(k=='sdi')this.note('I',`SDI signal is ${x.replace(' ','')}`);this.say=`A ${x} picture on ${n} IN. The ${n} light on the back shows the kind of signal.`}}
  if(k=='usb'||k=='sd'){const nm=k=='usb'?'USB drive':'SD card';if(!x&&this.rec&&!this.ready('m')&&!this.ready('b')){this.stopRec();this.say=`You took out the ${nm} during a recording. Never do that while its light flashes.`}else this.say=x?`${nm} is in.`:`${nm} is out.`}
  if(k=='lan'){if(!x){if(this.on){this.fail=1;this.note('W','StreamingFailedAlarm: A network error occurred while reading packets.');if(C.auto!='On')this.on=0}}else{if(this.on&&this.fail){this.note('I','Stream auto-recovery engaged');this.note('I','Cleared: StreamingFailedAlarm')}this.fail=0;this.note('I','Network link is 1000MBit Full-Duplex')}this.say=x?'Network connected.':'Network cable out. The web page would not open now, but here you can go on looking.'}}
 soft(){const k=this.v;this.profiles();const n=this.defaults();for(const p of ['System','Network'])n[p]=k[p];n.System={...k.System,lock:'Off',id:'Off'};this.v=n;this.ev=[];this.live=null;this.rec=0;this.on=0;this.link=0;this.xfer=0;this.next=null}
 restart(safe){this.rec=0;this.on=0;this.fail=0;this.boot=1;this.log=[];this.note('I','Initializing');clearTimeout(this.bt);this.bt=setTimeout(()=>{this.boot=0;this.note('I','Initialization completed');const p=this.v.Config.pus;let s='The unit is ready.';if(/Record/.test(p))s=this.startRec();if(/Stream/.test(p))s=this.startStr()+(p.length>7?' '+s:'');this.say=s;this.changed?.()},1500)}
 // ---- presets hold these pages (p. 50 and 51)
 snap(){return JSON.stringify({v:Object.fromEntries(Object.entries(this.v).filter(([k])=>!['System','Network'].includes(k))),pr:this.pr,ix:this.ix})}
 load(j){const o=JSON.parse(j);Object.assign(this.v,o.v);this.pr=o.pr;this.ix=o.ix;this.next=null}
 tick(ms){this.clock+=ms}
}
