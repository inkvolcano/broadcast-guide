// FA-9500 front panel copy: state and behaviour (operation manual, pages 18 and 29 to 35). The menus are data in pages-video1.js, pages-video2.js and pages-audio.js.
const PG={},ORDER=[],LRUN=[{on:0,t:0,s:0},{on:0,t:0,s:0}];
var ST={},DEF={},OPT={PS:1,AIO:0,CO:0,DD:0,DE:0,ALA:0,DACBL:0},EVENTS={};
const P=(no,title,btn,p,rows,o={})=>{PG[no]={no,title,btn,p,rows,a:o.a||0,...o};ORDER.push(no)};
const opt=k=>!!OPT[k],fn=v=>typeof v=='function'?v():v;
const rowsOf=no=>{let r=fn(PG[no].rows);return r.map((x,i)=>{let n=0;while(typeof x=='function'&&n++<4)x=x();if(x&&typeof x=='object'){x={...x,k:fn(x.k)||no+'.'+(i+1)};x.def=fn(x.d);if(x.def===undefined&&x.o)x.def=fn(x.o)[0];if(!(typeof x.d=='function'))DEF[x.k]=x.def}return x})};
const g=(k,dv)=>{if(k in ST)return ST[k];if(dv!==undefined)return dv;const m=/^(\d+)\.(\d)$/.exec(k);if(m&&PG[m[1]]){let x=PG[m[1]].rows;if(typeof x!='function'){x=x[m[2]-1];let n=0;while(typeof x=='function'&&n++<4)x=x();if(x&&typeof x=='object')return fn(x.d)}}return DEF[k]};
const val=x=>{const v=ST[x.k];if(v===undefined)return x.def;if(x.o&&!fn(x.o).includes(v))return x.def;if(x.r){const r=fn(x.r);return Math.min(r[1],Math.max(r[0],v))}return v};
const num=(x,v)=>{let s=x.f?v.toFixed(x.f):''+v;if(/^-0(\.0+)?$/.test(s))s=s.slice(1);if(x.sg&&v>=0)s='+'+s;return s.padStart(x.w||0)+(x.u||'')};
const lineText=x=>{if(!x||typeof x=='string')return x||'';if(x.grp)return x.l;const l=fn(x.l),n=x.na&&x.na();if(n!=null&&n!==false)return l+n;const v=val(x);if(x.show){const s=x.show(v);if(s)return l+s}return l+(x.pre?x.pre():'')+(x.o?(x.v?x.v(v):v):num(x,v))};
const isSet=x=>x&&typeof x=='object'&&!(x.na&&x.na()!=null&&x.na()!==false);
// Signals of this copy: the ones that the manual's own pictures show in VIDEO IN STATUS.
const inFmt=()=>g('47.1')=='SDI1'?'1080/59i':'525/60';
const TBL={SD:f=>/50|24/.test(f.split('/')[1])?'625/50':'525/60'};
const outFmt=c=>{const f=inFmt(),m=g(c=='CONV2'?'21.1':'6.1'),pal=/50|24/.test(f.split('/')[1]);
 if(m=='BY-PASS')return f;if(m=='SD')return pal?'625/50':'525/60';if(/PsF/.test(f))return f;
 if(m=='1080i')return pal?'1080/50i':'1080/59i';if(m=='720p')return pal?'720/50p':'720/59p';if(m=='1080PsF')return /^(525|625)/.test(f)?(pal?'1080/24PsF':'1080/23PsF'):f;return pal?'1080/50p':'1080/59p'};
const byp=c=>outFmt(c)==inFmt();
const slotName=s=>{const a=[];if(opt('AIO'))a.push('FA-95AIO');if(opt('DACBL'))a.push('FA-95DACBL');if(opt('DE'))a.push('FA-95DE-E');else if(opt('DD'))a.push('FA-95D-D');if(opt('ALA'))a.push('FA-95ALA');return a[s=='A'?0:1]||'NONE'};
const BTN=['PROCESS','CC','CONV1','CONV2','AVO','CLIP','INSEL','OUTSEL','VIDEOOP','VIDEOSYS','STATUS','MODE'];
const CAP={PROCESS:['PROCESS','SDI AUDIO'],CC:['C C','AES AUDIO'],CONV1:['CONV1','ANALOG'],CONV2:['CONV2','MASTER'],AVO:['A V O','MAPPING'],CLIP:['CLIP','DELAY'],INSEL:['IN SEL','DOWNMIX'],OUTSEL:['OUT SEL','MODE'],VIDEOOP:['VIDEO OP','AUDIO OP'],VIDEOSYS:['VIDEO SYS','AUDIO SYS'],STATUS:['STATUS','OTHER'],MODE:['VIDEO','AUDIO']};
const JUMP={'0CONV1':99,'0CONV2':641,'0INSEL':502,'0OUTSEL':511,'1PROCESS':561,'1CC':569,'1CONV1':571,'1AVO':531,'1VIDEOOP':573};
const SAFE=new Set([6,21,36,47,48,72,73,74,75,91,94,95,99,100,115,122,124,133,135,145,147,155,165,166,175,181,182,183,184,195,301,302,303,304,306,307,308]);
const DIA=new Set([1,2,6,21,36,45,47,72,401,91,501,502,511,531,535,539,543,545,561,565,569,571,573,641,671,681,121,131,141,151,155,161,165,175,301,305,321,340,181,195]);
const F={pwr:1,mode:0,btn:'STATUS',no:502,lock:0,byp:0,cons:0,pend:null,msg:'',ev:0};
const avail=no=>{const p=PG[no];return p&&(!p.on||p.on())};
const list=()=>F.ev?[191,192,193]:ORDER.filter(n=>n!=191&&n!=192&&n!=193&&PG[n].a==F.mode&&(F.cons||PG[n].btn==F.btn)&&avail(n));
const show=no=>{F.no=no;const p=PG[no];if(p.btn!='EVENT'){F.btn=p.btn;F.mode=p.a;F.ev=0}else F.ev=1};
const first=()=>{const c=F.cons;F.cons=0;const l=list();F.cons=c;if(l.length){show(l[0]);return 1}return 0};
const say=s=>F.msg=s;
const can=()=>{const l=list(),i=l.indexOf(F.no);return {up:i>0,down:i>=0&&i<l.length-1,dup:!F.ev&&(i>0),ddown:!F.ev&&l.some((n,j)=>j>i&&DIA.has(n))}};
const blocked=()=>{if(!F.pwr)return say('The unit is off. Press POWER.'),1;if(F.lock)return say('The front panel is locked. Hold LOCK for a few seconds.'),1;return 0};
const pendBlock=()=>F.pend?(say('Confirm the change with ▼ or cancel it with ▲ first (LIVE SAFE).'),1):0;
const arrow=d=>{if(blocked())return;if(F.pend){const q=F.pend;F.pend=null;if(d<0){q.old===undefined?delete ST[q.k]:ST[q.k]=q.old;say('Cancelled. The old value is back.')}else{applied(q.k);say('Confirmed. The change now works.')}return}const l=list(),i=l.indexOf(F.no)+d;if(l[i]){show(l[i]);say('')}else say(d>0?'This is the last menu here.':'This is the first menu here.')};
const dbl=d=>{if(blocked()||pendBlock())return;if(F.ev)return;const l=list(),i=l.indexOf(F.no);let t=null;if(d<0){for(let j=i-1;j>=0;j--)if(DIA.has(l[j])||j==0){t=l[j];break}}else for(let j=i+1;j<l.length;j++)if(DIA.has(l[j])){t=l[j];break}if(t){show(t);say('')}else say(d<0?'This is the first menu of the button.':'There is no further group of menus here.')};
const both=()=>{if(blocked()||pendBlock())return;if(F.ev)return say('This does not work in the EVENT menus.');F.cons=!F.cons;say(F.cons?'Consecutive display: ▲ and ▼ now go through the menus of all buttons.':'Consecutive display is off.')};
const press=(b,hold)=>{
 if(b=='POWER'){F.pwr=!F.pwr;F.pend=null;if(F.pwr){F.cons=0;ST['47.4']&&delete ST['47.4'];delete ST['92.1'];delete ST['151.4'];ST['36.4']&&delete ST['36.4'];const s=g('193.1');if(s=='DEFAULT')reset();else if(s!='LAST SETTING')eventLoad(s,1);show(502);say('Started. The display shows the signals at the inputs.')}else say('Off. OUT1 and OUT3 now carry SDI IN1 and IN2 straight through.');return}
 if(!F.pwr)return say('The unit is off. Press POWER.');
 if(b=='LOCK'){if(F.pend)return pendBlock();if(!F.lock){F.lock=1;say('Locked. Only LOCK still works.')}else if(hold){F.lock=0;say('Unlocked.')}else say('Hold LOCK for a few seconds to unlock.');return}
 if(blocked()||pendBlock())return;
 if(b=='BY-PASS'){F.byp=!F.byp;return say(F.byp?'BY-PASS on: the input signals go straight to the outputs.':'BY-PASS off.')}
 if(b=='EVENT'){F.cons=0;const n={191:192,192:193,193:191}[F.no]||191;show(n);return say({191:'EVENT LOAD (green).',192:'EVENT SAVE (red).',193:'EVENT SETUP (orange).'}[n])}
 if(b=='MODE'){F.ev=0;F.mode=F.mode?0:1;if(!first()){F.btn='PROCESS';first()}return say(F.mode?'Audio menus: the buttons are orange.':'Video menus: the buttons are green.')}
 if(hold){const j=JUMP[F.mode+b];if(j&&avail(j)){show(j);return say('Page jump to '+fn(PG[j].title)+'.')}return say('This button has no page jump in this mode.')}
 const old=F.btn,oe=F.ev;F.ev=0;F.btn=b;if(first())say('');else{F.btn=old;F.ev=oe;say('The audio menus of this button need the option FA-95D-D, FA-95DE-E or FA-95ALA.')}};
const applied=k=>{if(k=='47.1'){const n=inFmt();if(F.fmt&&n!=F.fmt&&g('193.2')=='ENABLE')EVENTS['V'+n]?eventLoad('VIDEO FORMAT'):0;F.fmt=n}if(k=='91.1'){for(const q in ST)if(/^9[67][vw]/.test(q))delete ST[q];if(/LINE|AVDL/.test(g(k)))delete ST['92.1']}};
const write=(x,v)=>{const safe=g('196.1')=='LIVE SAFE'&&SAFE.has(F.no);if(safe){if(F.pend&&F.pend.k!=x.k)return say('Confirm the change with ▼ or cancel it with ▲ first (LIVE SAFE).');if(!F.pend)F.pend={k:x.k,old:ST[x.k],i:F.line};say('LIVE SAFE: ▼ confirms the change, ▲ cancels it.')}ST[x.k]=v;x.set&&x.set();if(x.k=='91.4'||x.k=='91.3'){if(g('47.1')=='COMPOSITE'&&g('91.1')=='FRAME'&&g('91.4')!='OFF'&&g('91.3')=='OFF')ST['91.3']='1 FRAME'}if(!safe){F.fmt??='1080/59i';applied(x.k)}PREV[x.k]=undefined};
const PREV={};
const turn=(i,d,fast)=>{if(blocked())return;const p=PG[F.no];if(p.f&&p.f[i]&&d)return;const x=rowsOf(F.no)[i-1];F.line=i;
 if(x&&x.grp){const K=x.grp,st=x.step*(fast?10:1)*d,v=K.map(k=>g(k,x.gd)),m=Math.max(...v),t=Math.min(x.max,Math.max(0,m+st));if(m<=0)K.forEach(k=>ST[k]=t);else K.forEach((k,j)=>ST[k]=Math.round(v[j]*t/m/x.step)*x.step);return say('')}
 if(!isSet(x))return say(x&&x.l?'This setting cannot be changed now.':'Knob F'+i+' does nothing on this line.');
 const v=val(x);let n;if(x.o){const o=fn(x.o);n=o[Math.min(o.length-1,Math.max(0,o.indexOf(v)+d*(fast?10:1)))]}else{const r=fn(x.r);n=Math.min(r[1],Math.max(r[0],+(v+d*r[2]*(fast?10:1)).toFixed(3)))}
 if(n===v)return;say('');write(x,n)};
const knobPress=i=>{const p=PG[F.no];if(p.f&&p.f[i]&&!blocked())p.f[i]()};
const unity=i=>{if(blocked())return;const p=PG[F.no];if(p.u&&p.u[i])return p.u[i]();const x=rowsOf(F.no)[i-1];F.line=i;if(x&&x.grp){x.grp.forEach(k=>delete ST[k]);return say('All three are back at the default value.')}if(!isSet(x))return say('There is nothing to reset on this line.');const v=val(x);if(v!==x.def){write(x,x.def);PREV[x.k]=v;say('Default value. Press UNITY again for the value before.')}else if(PREV[x.k]!==undefined){const o=PREV[x.k];write(x,o);say('The value from before the reset is back.')}else say('This is the default value already.')};
const reset=()=>{const keep={};for(const k in ST)if(NOEV(k))keep[k]=ST[k];ST=keep};
const NOEV=k=>/^(47\.4|92\.1|151\.4|193\.|19[5-9]|322\.1|332\.1|191n|192n)/.test(k);
const eventSave=n=>{const c={};for(const k in ST)if(!NOEV(k))c[k]=ST[k];EVENTS[n=='VIDEO FORMAT'?'V'+inFmt():n]=c;say('Saved in '+(n=='VIDEO FORMAT'?'the memory for '+inFmt():n)+'.')};
const eventLoad=(n,q)=>{if(n=='DEFAULT'){reset();return q||say('All settings are back at their defaults.')}const c=EVENTS[n=='VIDEO FORMAT'?'V'+inFmt():n];if(!c)return q||say('Nothing is saved there yet in this copy. Save something with EVENT SAVE first.');reset();ST={...ST,...c};q||say('Loaded '+n+'.')};
const loudTime=c=>{const L=LRUN[c-1];return L.t+(L.on?(Date.now()-L.s)/1000:0)},loudKey=c=>{const L=LRUN[c-1];if(L.on)L.t=loudTime(c);else L.s=Date.now();L.on=!L.on;say(L.on?'Measuring. This copy has no audio, so the levels show NA.':'Stopped.')},loudClr=c=>{const L=LRUN[c-1];L.t=0;L.s=Date.now();say('Levels and time cleared.')};
const setOpt=(k,v)=>{OPT[k]=v?1:0;if(!opt('AIO')&&/YP|RGB|Y\/C/.test(ST['47.1']||''))delete ST['47.1'];if(!opt('CO'))delete ST['47.4'];if(!avail(F.no)&&!first())show(502)};
const lcd=()=>{if(!F.pwr)return null;const p=PG[F.no];let r=rowsOf(F.no).map(lineText);if(F.byp){if(F.no==502)r=r.map((s,i)=>i<3?s.replace(/:.*/,':BY-PASS'):s);if(F.no==511)r=r.map(s=>s.replace(/:.*/,':BY-PASS'));if(F.no>=561&&F.no<=568)r=r.map(s=>s.replace(/:.*/,':BY-PASS'))}return {t:fn(p.title),n:F.no,r:[0,1,2,3].map(i=>r[i]||'')}};
const lights=()=>{const o={};if(!F.pwr)return o;const c=can(),x=rowsOf(F.no);o.btn={};const bl=F.pend?0:1;for(const b of BTN)o.btn[b]=F.mode?'o':'g';o.cur=F.ev?'':F.btn;o.flash=g('92.1')=='ON'&&!/LINE|AVDL/.test(g('91.1'))||g('95.1')!='OFF'||g('95.2')!='OFF';o.up=c.up;o.down=c.down;o.dup=c.dup;o.ddown=c.ddown;o.pend=F.pend?F.pend.i:0;o.cons=F.cons;o.k=[0,1,2,3].map(i=>isSet(x[i])||!!(PG[F.no].f&&PG[F.no].f[i+1]));o.u=[0,1,2,3].map(i=>!!(x[i]&&x[i].grp?x[i].grp.every(k=>g(k,x[i].gd)==x[i].gd):isSet(x[i])&&val(x[i])===x[i].def));o.lock=F.lock;o.byp=F.byp;o.ev={191:'g',192:'r',193:'o'}[F.no]||'';o.vin=1;o.gen=g('91.1')!='INPUT';o.rem=g('195.1')=='REMOTE';return o};
