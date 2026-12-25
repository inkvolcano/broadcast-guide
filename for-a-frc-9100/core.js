// FRC-9100 practice copy, shared part: settings, signals, delay table (manual pages 42 to 44) and rules.
const FRC=(()=>{
const DCOL=["2160/59.94p","2160/50p","2160/30p","2160/29.97p","2160/25p","2160/24p","2160/23.98p","1080/60p","1080/59.94p","1080/50p","1080/30p","1080/29.97p","1080/25p","1080/24p","1080/23.98p","1080/60i","1080/59.94i","1080/50i","720/60p","720/59.94p","720/50p"],DTAB={"2160/59.94p":[148,169,210,129,200,229,212,119,120,155,181,69,185,185,176,123,120,154,140,137,168],"2160/50p":[159,178,218,217,216,239,228,147,149,143,188,195,164,188,191,152,151,143,164,168,162],"2160/30p":[230,205,241,270,300,350,335,213,217,213,259,247,274,314,310,217,209,194,276,301,276],"2160/29.97p":[213,240,250,271,319,350,337,217,218,230,249,284,326,311,308,205,190,255,270,254,276],"2160/25p":[287,270,314,319,352,335,363,236,251,260,292,269,320,306,319,266,238,259,278,314,279],"2160/24p":[293,324,350,345,350,334,358,265,283,272,334,333,328,321,338,238,266,284,304,293,321],"2160/23.98p":[259,312,342,364,380,359,348,259,252,298,300,311,349,320,333,331,282,316,305,297,323],"1080/60p":[123,146,85,192,190,203,215,113,109,123,54,147,161,160,166,111,104,129,122,124,144],"1080/59.94p":[131,146,180,87,185,209,199,99,112,130,152,150,73,160,164,103,107,137,120,120,148],"1080/50p":[130,139,190,206,210,216,220,114,112,138,162,175,179,174,176,113,121,138,149,150,158],"1080/30p":[202,214,247,251,280,302,300,170,190,173,231,221,264,276,273,178,182,181,191,240,242],"1080/29.97p":[168,231,235,251,285,310,320,208,177,227,233,228,276,280,285,204,175,220,235,207,250],"1080/25p":[235,228,250,280,300,296,317,222,221,219,253,256,279,279,277,220,222,209,268,266,256],"1080/24p":[247,244,330,325,325,317,312,230,237,252,286,286,301,284,270,222,237,248,264,280,290],"1080/23.98p":[240,268,310,320,331,314,332,242,231,251,287,289,304,276,290,234,221,248,280,263,290],"1080/60i":[171,184,118,226,232,221,247,146,123,163,70,193,195,184,192,146,130,139,151,151,178],"1080/59.94i":[145,177,200,117,215,217,237,131,134,146,193,94,189,195,187,127,148,140,135,153,181],"1080/50i":[160,164,210,228,210,250,240,162,139,158,191,200,197,196,196,196,176,178,180,188,177],"720/60p":[146,159,130,216,213,224,219,129,129,147,85,169,184,182,175,116,121,151,113,114,128],"720/59.94p":[143,164,184,130,200,218,223,122,125,142,176,97,174,184,170,119,120,139,102,114,133],"720/50p":[164,174,200,228,235,226,238,139,140,143,182,188,164,193,183,139,147,157,126,117,135],"525/59.94i":[0,0,0,0,0,0,0,183,168,198,221,168,225,235,239,186,185,200,168,168,212],"625/50i":[0,0,0,0,0,0,0,210,229,235,254,270,250,260,260,225,216,232,218,221,232]};
const Rg=n=>Array.from({length:n},(_,i)=>i+1),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),cp=o=>JSON.parse(JSON.stringify(o));
const HD=['1080/60p-A','1080/59.94p-A','1080/50p-A','1080/60p-B','1080/59.94p-B','1080/50p-B','1080/30p','1080/29.97p','1080/25p','1080/24p','1080/23.98p','1080/60i','1080/59.94i','1080/50i','720/60p','720/59.94p','720/50p'],SD=['525/59.94i','625/50i'],
 UHD=['2160/59.94p-A SQD','2160/59.94p-A 2SI','2160/59.94p-B SQD','2160/59.94p-B 2SI','2160/50p-A SQD','2160/50p-A 2SI','2160/50p-B SQD','2160/50p-B 2SI','2160/30p SQD','2160/29.97p SQD','2160/25p SQD','2160/24p SQD','2160/23.98p SQD'],U12=['2160/59.94p','2160/50p'],
 PG=['5.1+2','5.1+2x1','4+4','4+2x2','4+2+2x1','4+4x1','4x2','3x2+2x1','2x2+4x1','2+6x1','8x1','5.1','4+2','4+2x1','3x2','2x2+2x1','2+4x1','6x1','4','2+2','2+2x1','4x1'];
const enc=()=>({meta:'Internal',rev:'Internal',bit:'20 Bit',prog:'5.1+2'}),dec=()=>({sync:'SDI',inv:'Enable',in:'SDI Ch.3/4',dm:'Auto',prog:'Program 1'}),lv=n=>({master:0,ch:Array(n).fill(0)}),tm=()=>({test:'Off',mute:'Off'}),src16=n=>Rg(n).map(i=>'SDI Ch.'+i);
const chan=()=>({inF:'Auto',outF:'1080/59.94i',gen:'Free Run',ph:0,pv:0,asp:'4:3',
 conv:{mode:'Motion Comp',comp:'Auto',mc:11,scene:'Sports',sense:'Adaptive'},ext:{cut:'Normal',text:'Disable'},mark:'Off',eff:{mask:'Disable',v:null},ta:Rg(4).map(()=>({en:'Disable',v:null})),
 src:{SDI:Array(8).fill('Auto'),AES:Array(8).fill('Auto')},pol:{SDI:Array(16).fill('Normal'),AES:Array(16).fill('Normal'),'DEC-1':Array(10).fill('Normal'),'DEC-2':Array(10).fill('Normal')},
 dm:{mode:'Stereo',sur:'-3dB',cen:'-3dB',mas:'-3dB',as:[1,2,3,5,6].map(i=>'SDI Ch.'+i)},mono:src16(16),map:{SDI:src16(16),AES:src16(16),'ENC-1':src16(8),'ENC-2':src16(8)},
 gain:{SDI:lv(16),AES:lv(16),'ENC-1':lv(8),'ENC-2':lv(8)},delay:{SDI:lv(16),AES:lv(16),'ENC-1':lv(8),'ENC-2':lv(8)},mux:{on:Array(4).fill('Enable'),clk:Array(4).fill('Auto')},
 tm:{SDI:tm(),AES:tm(),'ENC-1':tm(),'ENC-2':tm()},dec:{1:dec(),2:dec()},enc:{1:enc(),2:enc()},mout:'Disable',
 demux:'No Association',mx:{on:'Disable',line:9,as:'No Association',met:'Method A',src:'Demultiplex',prog:'5.1+2'},
 tcr:{in:'AUTO',df:'From Ancillary'},tcg:{out:'LTC&VITC',df:'Non-Drop Frame'},tcm:{mode:'Sync TCR',irr:'Follow',off:'Disable',ro:'Auto',rh:0,go:'Auto',gh:0,run:'Hold'},tct:{trig:[9,58,0,0],start:[0,58,0,0]}});
const S={A:chan(),B:chan(),g:{inT:'3G/HD/SD-SDI',outT:'3G/HD-SDI',proc:'SD/HD to HD',ch:'Single Channel',link:'Disable',ref:'-20 dBFS',grade:'Professional',res:'24 Bit',sil:2,sl:'-60 dBFS',
 dx:[1,2].map(()=>({al:'Disable',clk:'Auto',err:'Normal'})),ev:{start:'Last Setting',load:'Default Setting',save:'Event 1'},test:Array(4).fill('Off'),relay:Array(4).fill('Operate'),ip:[192,168,0,10],pre:24,gw:[0,0,0,0],reb:'Disable'},
 opt:{c2:1,k4:1,da:1,A1:1,A2:0,B1:1,B2:0},sig:{i1:'1080/50i',i2:'1080/59.94i',k4:'2160/50p-A SQD',g1:'B.B.(NTSC)',g2:'Loss',tc:'None',p1:1,p2:1,fan:1},mem:{},bootT:'3G/HD-SDI'};
let msg='';const say=t=>{msg=t};
const get=p=>p.split('.').reduce((o,k)=>o[k],S),put=(p,v)=>{const k=p.split('.'),l=k.pop();k.reduce((o,q)=>o[q],S)[l]=v;norm()};
// text and effective areas: maximum follows the output format (pages 31, 32, 72)
const areaKey=c=>/^2160/.test(S[c].outF)?2160:/^720/.test(S[c].outF)?720:1080;
const ER={1080:[[0,960,2],[960,1920,1918],[0,540,1],[540,1080,1079]],720:[[0,640,2],[640,1280,1278],[0,360,1],[360,720,719]],2160:[[0,1920,2],[1920,3840,3838],[0,1080,1],[1080,2160,2159]]},
 TR={1080:[[0,1918],[2,1920],[1,1079],[2,1080]],720:[[0,1278],[2,1280],[1,719],[2,720]],2160:[[0,3838],[2,3840],[1,2159],[2,2160]]},
 TD={1080:[[100,300,100,300],[1620,1820,100,300],[100,300,780,980],[1620,1820,780,980]],720:[[60,260,60,160],[1020,1220,60,160],[60,260,560,660],[1020,1220,560,660]],2160:[[200,600,200,600],[3240,3640,200,600],[200,600,1560,1960],[3240,3640,1560,1960]]};
const is4=()=>S.g.proc!='SD/HD to HD',dual=()=>!is4()&&S.g.ch=='Dual Channel',in4=()=>/^4K/.test(S.g.proc),out4=()=>/4K$/.test(S.g.proc);
const inList=()=>in4()?(S.g.inT=='12G-SDI'?U12:UHD):S.g.proc=='HD to 4K'?HD:[...HD,...SD],outList=()=>out4()?(S.g.outT=='12G-SDI'?U12:UHD):HD;
const sigIn=c=>in4()?(S.g.inT=='12G-SDI'&&S.sig.k4!='Loss'?S.sig.k4.replace(/-.*/,'').replace(' SQD',''):S.sig.k4):c=='B'?S.sig.i2:S.sig.i1;
const isSD=f=>/^(525|625)/.test(f),inKnown=c=>{const f=S[c].inF=='Auto'?sigIn(c):S[c].inF;return f};
function norm(){const g=S.g,o=S.opt;if(!o.k4){g.proc='SD/HD to HD';g.inT='3G/HD/SD-SDI';g.outT='3G/HD-SDI'}if(!o.c2)g.ch='Single Channel';
 if(!in4()&&g.inT=='12G-SDI')g.inT='3G/HD/SD-SDI';if(!out4()&&g.outT=='12G-SDI')g.outT='3G/HD-SDI';if(!dual())g.link='Disable';
 for(const c of 'AB'){const s=S[c];if(s.inF!='Auto'&&!inList().includes(s.inF))s.inF='Auto';if(!outList().includes(s.outF)){const m=s.outF.split('p-')[0]+'p';s.outF=outList().find(x=>x.startsWith(s.outF.split(/[ -]/)[0]))||(out4()?outList()[0]:'1080/59.94i')}
  if(s.gen=='Input Lock'&&isSD(inKnown(c)))s.gen='Free Run';
  const k=areaKey(c);if(s.ak!=k){s.ak=k;s.eff.v=ER[k].map(r=>r[2]);s.ta.forEach((t,i)=>t.v=[...TD[k][i]])}
  for(const n of [1,2])if(s.enc[n].bit=='16 Bit'&&PG.indexOf(s.enc[n].prog)<11)s.enc[n].prog='5.1'}
 for(const c of 'AB')if(!/59\.94|29\.97/.test(S[c].outF))S[c].tcg.dfx='Non-Drop Frame';else delete S[c].tcg.dfx}
// a limit of the effective area: more than half of the picture must stay inside
const setEff=(c,i,v)=>{const r=ER[S[c].ak],e=S[c].eff.v,o=[...e];o[i]=cl(v,r[i][0],r[i][1]);const a=i<2?0:2;if(o[a+1]-o[a]>r[a+1][1]/2)S[c].eff.v=o;else say('Start and end must be more than 50% of the picture apart (page 31).')};
const setTa=(c,n,i,v)=>{const r=TR[S[c].ak],o=[...S[c].ta[n].v];o[i]=cl(v,r[i][0],r[i][1]);if(o[1]-o[0]>=1&&o[3]-o[2]>=2)S[c].ta[n].v=o;else say('End must stay behind start (page 31).')};
const key=f=>f.replace(/-.*/,'').replace(' SQD','').replace(' 2SI',''),sameHz=c=>{const a=inKnown(c);if(a=='Loss')return 0;const h=f=>key(f).split('/')[1].replace(/[pi]/,'');return h(a)==h(S[c].outF)};
const convMs=(c,b)=>{if(/^ENC/.test(b))return 5;const f=S[c].inF=='Auto'?sigIn(c):S[c].inF;if(f=='Loss')return 5;return (DTAB[key(f)]||[])[DCOL.indexOf(key(S[c].outF))]||5};
const total=(c,b,i)=>cl(convMs(c,b)+S[c].delay[b].master+S[c].delay[b].ch[i],5,1000);
// does the picture come through?
const shows=c=>{const s=sigIn(c);return s!='Loss'&&(S[c].inF=='Auto'?inList().includes(s):s==S[c].inF)};
const has=(c,b)=>/^(ENC|DEC)-/.test(b)?!!(S.opt.da&&S.opt[c+b.slice(-1)]&&(c=='A'||S.opt.c2)):b=='AES'?!!S.opt.da:true;
const nm=(c,s)=>s.replace(/^(SDI|AES) Ch/,`$1 ${c} Ch`).replace(/^(DEC|ENC)-/,`$1 ${c}-`).replace(/^(Down Mix|Mono Out) /,`$1 ${c} `);
const sources=(c,lvl)=>{const L=src16(16);if(has(c,'AES'))L.push(...Rg(16).map(i=>'AES Ch.'+i));for(const n of [1,2])if(has(c,'DEC-'+n)){L.push(...Rg(8).map(i=>`DEC-${n} Ch.${i}`));if(lvl)L.push(`DEC-${n} Down Mix L`,`DEC-${n} Down Mix R`)}
 if(lvl)L.push('Down Mix L','Down Mix R',...Rg(8).map(i=>'Mono Out '+i));if(lvl>1)for(const n of [1,2])if(has(c,'ENC-'+n))L.push('ENC-'+n);if(lvl)L.push('500Hz Tone','1kHz Tone');if(lvl!==0)L.push('Silence');return L};
const refSt=c=>{const s=S[c].gen;return s=='Genlock 1'?S.sig.g1:s=='Genlock 2'?S.sig.g2:s},refLk=c=>/^Genlock/.test(S[c].gen)?(refSt(c)=='Loss'?'loss':'lock'):'off';
const audIn=c=>sigIn(c)!='Loss'?'PCM':'Loss',audOut=(c,b,i)=>{const t=S[c].tm[b];if(t.mute=='On')return 'PCM(Silence)';if(t.test!='Off')return 'PCM';const s=S[c].map[b][i];if(s=='Silence')return 'PCM(Silence)';if(/Tone/.test(s))return 'PCM';if(/^ENC/.test(s))return 'Non-PCM';if(/^(AES|DEC)/.test(s))return 'PCM(Silence)';return audIn(c)=='PCM'?'PCM':'PCM(Silence)'};
// events (pages 57, 58): signals, tests, relay and network are not stored
const snap=()=>{const o={A:cp(S.A),B:cp(S.B),g:cp(S.g)};for(const c of 'AB')o[c].tm=0;for(const k of ['test','relay','ip','pre','gw','ev','reb'])delete o.g[k];return o},recall=o=>{for(const c of 'AB'){const t=S[c].tm;S[c]=cp(o[c]);S[c].tm=t}Object.assign(S.g,cp(o.g));norm()};
norm();const FACT=snap();for(let i=1;i<5;i++)S.mem['Event '+i]=cp(FACT);
const load=e=>{if(e!='Last Setting')recall(e=='Default Setting'?FACT:S.mem[e]);say(e+' loaded.')},save=e=>{S.mem[e]=snap();say('Saved in '+e+'. Wait at least 10 seconds before you turn the power off (page 57).')},boot=()=>{S.bootT=S.g.outT;const e=S.g.ev.start;if(e!='Last Setting')load(e);say('Restarted with '+e+'. The real unit needs one or two minutes.')};
// timecode, 30, 25 or 24 frames in a second
const fps=f=>/(50|25)[pi]/.test(f)?25:/(24|23\.98)p/.test(f)?24:30,fr=(t,f)=>((t[0]*60+t[1])*60+t[2])*f+t[3],tc=(n,f)=>{const d=86400*f;n=((n%d)+d)%d;return [n/f/3600|0,n/f/60%60|0,(n/f|0)%60,n%f|0].map(x=>String(x).padStart(2,'0')).join(':')};
const TCR={A:0,B:0},TCG={A:0,B:0},ON={A:0,B:0};let tcT=0;
const tcWanted=c=>{const w=S[c].tcr.in,h=S.sig.tc;if(h=='None'||w=='OFF'||sigIn(c)=='Loss')return '';if(w=='AUTO')return /LTC/.test(h)?'LTC':'VITC';return h.includes(w)?w:''};
const offs=c=>{const m=S[c].tcm;if(m.off!='Enable'||m.mode!='Sync TCR')return [0,0];const a=f=>fps(f)==30?1:10;return [m.ro=='Auto'?a(inKnown(c)=='Loss'?'60i':inKnown(c)):m.rh,m.go=='Auto'?a(S[c].outF):m.gh]};
const tick=dt=>{for(const c of 'AB'){const m=S[c].tcm,s=S[c],fi=fps(sigIn(c)),fo=fps(s.outF),before=TCR[c];if(tcWanted(c))TCR[c]+=dt;const on=m.mode=='Trigger TCR'?ON[c]:m.run=='Run';
  if(m.mode=='Sync TCR'){if(tcWanted(c)){const [a,b]=offs(c);TCG[c]=TCR[c]+(b-a)*3600}else if(m.irr=='Free Run'&&TCG[c])TCG[c]+=dt}
  else if(m.mode=='Trigger TCR'){const t=fr(s.tct.trig,fi)/fi;if(m.run=='Run'&&tcWanted(c)&&before<=t&&TCR[c]>=t){ON[c]=1;TCG[c]=fr(s.tct.start,fo)/fo}else if(on)TCG[c]+=dt}
  else if(on)TCG[c]+=dt}};
const tcText=c=>[tcWanted(c)?tc(Math.floor(TCR[c]*fps(sigIn(c))),fps(sigIn(c))):'00:00:00:00',tc(Math.floor(TCG[c]*fps(S[c].outF)),fps(S[c].outF))];
const preset=c=>{const f=fps(S[c].outF);TCG[c]=fr(S[c].tct.start,f)/f;ON[c]=0};
const tcSig=v=>{S.sig.tc=v;if(v!='None')for(const c of 'AB'){TCR[c]=(9*60+57)*60+50}};
const mask=n=>[0,8,16,24].map(s=>n<=s?0:n>=s+8?255:256-(1<<(8-(n-s))));
return {S,Rg,cl,cp,HD,SD,UHD,U12,PG,get,put,norm,ER,TR,TD,setEff,setTa,is4,dual,in4,out4,inList,outList,sigIn,isSD,inKnown,sameHz,convMs,total,shows,has,nm,sources,refSt,refLk,audIn,audOut,load,save,boot,tick,tcText,tcWanted,preset,tcSig,mask,offs,say,msg:()=>{const m=msg;msg='';return m}}})();
