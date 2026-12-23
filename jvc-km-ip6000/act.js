/* What a tap does on the working copy of the CONNECTED CAM STUDIO screen. */
const ccsStart=(m=6)=>({m,cma:'home',sa:'set',sys:'general',st1:0,pt:0,jc:1,mode:'cut',pgm:{k:'cam',n:1},last:1,auto:1,lay:{logo:0,ov:0,cg:0,ing:0},v:{...structuredClone(VAL)},st:{},con:{},gp:{},dlg:null,dd:null,top:null,
 pip:{t:null,src:[],sv:{},live:null},split:{t:null,src:[],sv:{},live:null},du:200,du0:200,dus:{fade:200,trans:100},tpt:0,tp0:0,mo:[0,1,2,3,4],mf:SMP.med.map(m=>({in:null,out:null,at:0,len:(+m[2].slice(-2))*25})),mpv:null,addt:1,ed:1,
 rs:[],ro:null,q:[],fav:0,pl:null,slot:0,ovl:0,cgs:SMP.cg.map(([n,t])=>({n,t})),cg:null,cpv:null,cgp:'list',ce:3,et:0,bk:0,ced:0,seq:[],ctl:0,clock:0,run:0,tst:0,part:1,sc:[0,0],neg:[0,0],
 fd:m==6?[0,-5.6,-5.6,-5.7,-100,-100,0,0,0,0,-11.6,-.1]:[0,0,0,0,0,0,0,0,0,0],af:{},so:null,mt:{},lk:0,inp:1,syn:0,dst:[],pf:null,arm:null,ptzOn:0,ptzgOn:0,pg:{},gg:0,gs:1,gc:1,pre:{1:[1,2,3,4,5],2:[...Array(14).keys()].map(i=>i+1),3:[],4:[],5:[],6:[]},pos:{},grp:{1:{n:'Balcony + CU front',p:[[1,1],[2,9]]},14:{n:'',p:[[1,3],[2,10]]}},jst:0,sel:''});
const RSETS=()=>[['15:19:45','','S'],['15:18:37','','S'],['15:16:18','','M'],['15:10:45','Name / Tag','S'],['22:10:57','Name / Tag','S']].map(([t,n,c])=>({t,n,c,cams:[1,2,3,4],md:'',star:[]}));
const STEP={ibuf:100,idel:100,ilat:100};
/* returns extra text for the explanation, or nothing */
function ccsAct(s,a){
 const [id,x,y]=a.split(':'),n=+x,V=s.v,put=q=>{for(const k of ['pip','split'])if(s.top==k&&s[k].t!=null){const N=areas(k,s[k].t).length;if(s[k].src.length<N)s[k].src.push(q);return s[k].src.length==N?'All areas are filled. GO LIVE is now red.':`Area ${'ABCD'[s[k].src.length]} is next.`}},cut=q=>{const p=put(q);if(p)return p;if(s.pgm.k=='cam')s.last=s.pgm.n;s.auto=s.last;s.pgm=q;if(q.k=='cam')s.last=q.n},same=q=>s.pgm.k==q.k&&s.pgm.i==q.i&&(q.r==null||s.pgm.r==q.r);
 if(id!='dd'&&id!='x')s.dd=null;
 const cma=k=>{s.cma=k;s.arm=null},swap=(L,i,d)=>{const j=i+d;if(j>=0&&j<L.length)[L[i],L[j]]=[L[j],L[i]]};
 switch(id){
 case'x':s.dd=null;return;case'dx':s.dlg=null;return;
 case'new':s.rs=[];s.ro=null;s.dlg=null;cma('media');return;
 case'load':case'loaddlg':s.dlg='proj';return;case'proj':s.dlg=null;s.rs=n==2?[]:RSETS().slice(0,n?3:5);s.ro=null;cma('media');return;case'create':s.dlg=null;s.rs=[];cma('media');return;case'ren':case'del':return'The copy keeps the list as it is.';
 case'lay':s.lay[x]^=1;return x=='cg'&&s.cg==null?'No title is chosen yet, so nothing shows.':'';
 case'cam':return cut({k:'cam',n});
 case'mix':s.mode=x;return;
 case'hold':s.top=s.top==x?null:x;if(x=='pip'||x=='split'){s[x].t=null;s[x].src=[]}else{s.du=s.dus[x];s.tp0=s.tpt}return;
 case'tpt':s.tpt=n;return;case'dur':s.du=Math.max(10,Math.round(n*200)*10);return;case'ok':if(s.top=='fade'||s.top=='trans'){s.dus[s.top]=s.du;s.mode=s.top}s.top=null;return;case'cancel':s.tpt=s.tp0;s.top=null;return;
 case'auto':s.auto=n;return;
 case'endclip':if(['media','rep','pl'].includes(s.pgm.k)){s.pgm={k:'cam',n:s.auto};s.last=s.auto;s.q=[]}return;
 case'pip':case'split':if(s.top==id){s.top=null;return}if(!s[id].live)return'There is no layout yet. Hold the button to make one.';cut({k:id});return;
 case'tpl':{const p=s[s.top];if(!p)return;p.t=n;p.src=p.sv[n]?[...p.sv[n]]:[];return}
 case'area':{const p=s[s.top];if(p&&p.src.length==areas(s.top,p.t).length)p.src=p.src.slice(0,n);return}
 case'golive':{const k=s.top,p=s[k];if(!p||p.t==null||p.src.length<areas(k,p.t).length)return'Fill all areas first.';p.live={t:p.t,src:[...p.src]};if(s.pgm.k=='cam')s.last=s.pgm.n;s.pgm={k};s.top=null;return}
 case'back':{const p=s[s.top];p?.src.pop();return}case'psave':{const p=s[s.top];if(p&&p.t!=null){p.sv[p.t]=[...p.src];p.t=null;p.src=[]}return}case'px':{const p=s[s.top];if(p?.t!=null){p.t=null;p.src=[]}else s.top=null;return}
 case'ptz':case'ptzg':if(!Object.values(s.con).some(Boolean))return'No JVC PTZ camera is connected yet. Connect one under JVC, IP CONNECT.';s[id+'On']^=1;s.pg={};s.gg=0;return;
 case'pgrid':s.pg[n]^=1;return;case'phot':s.jc=n;s.sa='jvc';s.pt=4;cma('jvc');return;case'pp':{const [c,p]=x.split('.').map(Number);if(!s.pre[c].includes(p))return'Nothing is stored here.';s.pos[c]=p;return}
 case'ggrid':s.gg^=1;return;case'ghot':s.sa='jvc';s.pt=5;cma('jvc');return;
 case'gmove':{const q=s.grp[s.gs];if(!q)return'This group is empty.';let w='';for(const [c,p] of q.p)if(s.pgm.k=='cam'&&s.pgm.n==c)w=`CAM ${c} is live and waits.`;else s.pos[c]=p;return w}
 case'gpio':if(V.gdev=='NONE')return'Not active yet: choose a GPIO device in the settings first.';if(V[n==1?'bmode':'bmode2']=='TRIGGER'||(n==1&&(V.bmode||'On / Off')!='On / Off'))return'Sends one short signal.';s.gp[n]^=1;return;
 case'tab':s.top=s.top=='fade'||s.top=='trans'?null:s.top;cma(x);if(x=='cg')s.cgp='list';if(x=='rep'){s.ro=null;if(s.sa=='set'||s.sa=='jvc')s.sa='rep'}return;
 case'sa':s.sa=x;if(x=='aud')cma('aud');if(x=='jvc')cma('jvc');if(x=='rep'&&s.cma!='cg'){cma('rep');s.ro=null}if(x=='set'&&['aud','jvc','rep'].includes(s.cma))cma('media');return;
 case'sys':s.sa='set';s.sys=x;s.st1=0;s.pf=null;cma('sys');return;
 case'pt':if(s.cma=='sys')s.st1=n;else s.pt=n;s.pf=null;s.arm=null;return;
 case'dd':s.dd=s.dd==x?null:x;return OPT[x].length<2?'The manual shows only this value.':'';case'set':V[x]=OPT[x][+y];s.dd=null;return;
 case'mtop':s.addt=1;return;case'mbot':s.addt=0;return;
 case'play':{if(s.top=='pip'||s.top=='split'){const p=put({k:'media',i:n});if(p)return p}if(same({k:'media',i:n})){s.pgm={k:'cam',n:s.last};return}s.mpv=null;return cut({k:'media',i:n})}
 case'mprev':s.mpv=s.mpv==n?null:n;return;case'mloop':s.mf[n].loop^=1;return;case'mmute':s.mf[n].mute^=1;return;case'mup':swap(s.mo,s.mo.indexOf(n),-1);return;case'mdn':swap(s.mo,s.mo.indexOf(n),1);return;
 case'edit':if(s.pgm.k=='media'&&s.pgm.i==n)return'The file is live, so this is off.';s.ed=n;cma('edit');return;
 case'toPl':s.dlg='pl';s.add=n;return;case'plpick':s.dlg=null;s.pl??={n:'CCS',it:[],op:1};if(s.add!=null)s.pl.it.push(s.add);s.add=null;return'The item is in the playlist CCS.';
 case'eexit':cma('media');return;case'ereset':{const q=s.mf[s.ed];q.in=q.out=null;return}
 case'goin':{const q=s.mf[s.ed];q.at=q.in??0;return}case'goout':{const q=s.mf[s.ed];q.at=q.out??q.len;return}
 case'markin':{const q=s.mf[s.ed];if(q.at>=(q.out??q.len))return'The in point must be before the out point.';q.in=q.at;q.out??=q.len;return}
 case'markout':{const q=s.mf[s.ed];if(q.at<=(q.in??0))return'The out point must be after the in point.';q.out=q.at;q.in??=0;return}
 case'line':{const q=s.mf[s.ed];q.at=Math.round(n*q.len);return}
 case'nav':{const q=s.mf[s.ed],d=[-1e9,-25,-1,0,1,25,1e9][n];q.at=Math.min(q.len,Math.max(0,q.at+d));return}
 case'cap':{const on=V.rcs;if(!on.length||!V.beh[0])return'Nothing is saved: the replays are off in the settings.';const d=new Date();s.rs.unshift({t:[d.getHours(),d.getMinutes(),d.getSeconds()].map(q=>String(q).padStart(2,'0')).join(':'),n:'',c:x,cams:[...on],md:'',star:[]});if(s.cma!='cg'){cma('rep');s.ro=null}return'The new set is at the top of the list.'}
 case'rprev':s.ro=s.ro==n?null:n;return;case'srp':case'drcs':{const r=s.rs[n];if(!r)return;r.md=r.md==id?'':id;s.q=[];return}
 case'rcam':{const [i,c]=x.split('.').map(Number),r=s.rs[i];if(!r)return;const q={k:'rep',i,c:r.cams.includes(c)?c:r.cams[c]??r.cams[0]};const p=put(q);if(p)return p;if(r.md){if(V.beh[1])s.ro=i;if(r.md=='srp'){s.q.push(q.c);if(s.pgm.k=='rep'&&s.pgm.i==i)return`CAM ${q.c} plays next.`}}if(s.pgm.k=='rep')s.pgm=q;else cut(q);return}
 case'star':{const [i,c]=x.split('.').map(Number),L=s.rs[i].star,k=L.indexOf(c);k<0?L.push(c):L.splice(k,1);return}
 case'rpl':return'The playlist window opens, as with a media file.';
 case'tag':return'The copy has no keyboard.';case'rup':swap(s.rs,n,-1);return;case'rdn':swap(s.rs,n,1);return;case'rdel':if(s.pgm.k=='rep')s.pgm={k:'cam',n:s.last};s.rs.splice(n,1);s.ro=null;return;case'fav':s.fav=1;s.ro=null;return;case'all':s.fav=0;s.ro=null;return;
 case'plplay':if(!s.pl.it.length)return'The playlist is empty.';if(s.pgm.k=='pl'){s.pgm={k:'cam',n:s.last};return}return cut({k:'pl',i:s.pl.it[0],r:0});case'plipl':{const q={k:'pl',i:s.pl.it[n],r:n};if(same(q)){s.pgm={k:'cam',n:s.last};return}if(s.pgm.k=='pl'){s.pgm=q;return}return cut(q)}
 case'plpause':s.pl.pz^=1;return;case'plauto':s.pl.ap^=1;return;case'plexp':s.pl.op^=1;return;case'plloop':s.pl.lp^=1;return;case'plaud':s.pl.au^=1;return;case'plup':swap(s.pl.it,n,-1);return;case'pldn':swap(s.pl.it,n,1);return;case'pldel':if(s.pgm.k=='pl')s.pgm={k:'cam',n:s.last};if(x==null)s.pl=null;else s.pl.it.splice(n,1);return;
 case'oall':case'odrop':s.ovl=1;return;case'slot':if(!s.ovl)return'The slots are empty. Tap LOAD ALL first.';s.slot=n;return;
 case'cgproj':s.dlg='cgp';return;case'cgpick':s.dlg=null;return;case'cgnew':s.cgs.unshift({n:'New '+{T:'text',C:'crawl',S:'timer / score'}[x],t:x});if(s.cg!=null)s.cg++;s.cgp='list';return;
 case'timing':s.cgp=s.cgp=='timing'?'list':'timing';return;case'thot':if(s.cma=='cg'&&s.cgp=='timing')s.cgp='list';else{cma('cg');s.cgp='timing'}return;case'cgseq':s.cgp='seq';return;
 case'cg':s.cg=n;return;case'cgprev':s.cpv=s.cpv==n?null:n;return;case'cgaddseq':s.dlg='seq';s.add=n;return;case'seqpick':s.dlg=null;if(s.add!=null)s.seq.push(s.add);s.add=null;return'The title is in the sequence.';
 case'cgset':s.ce=n;s.et=0;s.bk=0;s.ced=0;s.cgp='edit';return;case'cgdup':s.cgs.splice(n+1,0,{...s.cgs[n]});if(s.cg>n)s.cg++;return;case'cgaddp':s.dlg='cgp';return;case'cgup':case'cgdn':{const d=id=='cgup'?-1:1,j=n+d;if(j<0||j>=s.cgs.length)return;swap(s.cgs,n,d);if(s.cg==n)s.cg=j;else if(s.cg==j)s.cg=n;return}
 case'cgdel':s.cgs.splice(n,1);s.seq=s.seq.filter(i=>i!=n).map(i=>i>n?i-1:i);s.cpv=null;if(s.cg==n)s.cg=null;else if(s.cg>n)s.cg--;return;
 case'et':s.et=n;s.bk=s.ced=0;return;case'ecancel':case'esave':s.cgp='list';return;case'bucket':s.bk^=1;return;case'cedit':s.ced^=1;return;case'cloop':V.cloop^=1;return;case'cdir':V.cdir=x;return;case'style':if(x=='B'||x=='I')V['st'+x]^=1;else V.al=n;return;
 case'tst':s.tst=Math.max(0,s.tst+(x=='+'?60:-60));return'The manual does not give the step. The copy uses one minute.';case'tcount':case'tdisp':V[id]=x;return;case'tset':s.clock=s.tst;s.tsv=s.tst;return;case'tcan':s.tst=s.tsv||0;return;case'treset':s.clock=s.tst;s.run=0;return;case'tpart':s.part=Math.max(1,s.part+(x=='+'?1:-1));return;case'tsreset':s.sc=[0,0];return;
 case'ctl':s.ctl=x!=null?n:s.ctl^1;if(s.ctl&&s.sa!='aud')s.sa='rep';return;case'time':s.clock=Math.max(0,s.clock+(x=='+'?1:-1));return'The manual does not give the step. The copy uses one second.';case'start':s.run^=1;return;case'score':s.sc[n]=Math.max(0,s.sc[n]+(s.neg[n]?-1:1));return;case'neg':s.neg[n]^=1;return;
 case'xed':s.cgp='xml';return;case'xedit':s.cgp='xmle';return;case'xexit':s.cgp='timing';return;case'xsave':s.cgp='xml';return;case'xsel':V.xsel=x;return;case'xvar':{const A=['SCORE','CLOCK','PERIOD'];if(x=='ALL')V.xvar=V.xvar.length==3?[]:A;else V.xvar=V.xvar.includes(x)?V.xvar.filter(q=>q!=x):[...V.xvar,x];return}
 case'fader':{const L=s.fd.length;s.fd[n]=0;if(s.lk&&n>=L-2)s.fd[L-1]=s.fd[L-2]=0;return'The copy puts it at 0.0 dB, as a double click does.'}case'afv':s.af[n]^=1;return;case'solo':s.so=s.so==n?null:n;return;case'mute':s.mt[n]^=1;return;case'lock':s.lk^=1;return;
 case'grid':V.grid=n;return;case'inp':s.inp=n;return;case'smode':V.smode=x;return;
 case'snum':if(s.syn)return'Push STOP SYNC first.';if(V.smode=='MASTER'){if(!V.sync.includes(n))return'Add this input with SYNC first.';V.master=n}else V.sync=V.sync.includes(n)?V.sync.filter(q=>q!=n):[...V.sync,n];return;
 case'sgo':s.syn=1;return;case'sstop':s.syn=0;return;
 case'plat':s.pf=n;return;case'ssave':if(x!='x'&&s.pf!=null)s.dst.push({p:s.pf,on:0});s.pf=null;s.st1=x=='x'?1:0;return;case'stgo':if(s.dst[n])s.dst[n].on^=1;s.st.stream=s.dst.some(d=>d.on);return;case'stdel':s.dst.splice(n,1);return;case'sted':if(s.dst[n]){s.pf=s.dst[n].p;s.dst.splice(n,1);s.st1=1}return;case'stall':case'stoall':s.dst.forEach(d=>d.on=id=='stall'?1:0);s.st.stream=s.dst.some(d=>d.on);return s.dst.length?'':'Add a destination first.';case'strec':s.st.strec^=1;return;
 case'rgo':s.st.hd^=1;return;case'igo':if(!V.rcs.length)return'Choose replay cameras first.';s.st.iso^=1;return;
 case'key':V.key^=1;return;case'rcs':{const h=V.rcs.includes(n);if(!h&&V.rcs.length>=4)return'Only four channels can be used. Switch another camera off first.';V.rcs=(h?V.rcs.filter(q=>q!=n):[...V.rcs,n]).sort();return}
 case'beh':V.beh[n]^=1;return;case'wact':V.wact[n]^=1;return;case'wrr':V.wrr^=1;return;case'pshad':V.sh=V.sh===0?1:0;return;
 case'adel':V.adel+=n;return;case'exit':s.dlg='exit';return;case'close':case'off':s.dlg='off';s.offm=id=='off'?'The system is off. Tap to start again.':'The software is closed. Tap to start again.';return;
 case'jcam':s.jc=n;return;case'conn':s.con[s.jc]^=1;if(!Object.values(s.con).some(Boolean))s.ptzOn=s.ptzgOn=0;return;case'jstart':s.jst^=1;return;
 case'cgain':V.gain=x;return;case'cshut':if(x.length>1)V.shut=x;return;case'cwb':if(x!='AWB')V.wb=x;return;case'foc':if(x=='AUTO'||x=='MANUAL')V.foc=x;return;
 case'prel':V.prel=V.prel?0:1;return;case'pset':s.arm=s.arm=='set'?null:'set';return'Now tap a number.';case'pclr':s.arm=s.arm=='clr'?null:'clr';return'Now tap a number.';
 case'pbtn':{const L=s.pre[s.jc];if(s.arm=='set'){if(!L.includes(n))L.push(n);s.arm=null;return'Stored.'}if(s.arm=='clr'){s.pre[s.jc]=L.filter(q=>q!=n);if(s.pos[s.jc]==n)s.pos[s.jc]=0;s.arm=null;return'Erased.'}if(!L.includes(n))return'Nothing is stored here. Use SET first.';s.pos[s.jc]=n;return}
 case'gsel':if(s.arm=='gclr'){delete s.grp[n];return'Erased.'}s.gs=n;return;case'gcam':if(s.arm=='gclr'){const q=s.grp[s.gs];if(q)q.p=q.p.filter(p=>p[0]!=n);return}s.gc=n;return;
 case'gpre':{if(!s.pre[s.gc].includes(n))return'This camera has no such preset yet.';const q=s.grp[s.gs]??={n:'',p:[]},o=q.p.find(p=>p[0]==s.gc);if(o)o[1]=n;else if(q.p.length<4)q.p.push([s.gc,n]);return}
 case'gcon':if(s.arm=='gclr')s.grp[s.gs]?.p.splice(n,1);return;case'gclr':s.arm=s.arm=='gclr'?null:'gclr';return;
 case'home':{const m=s.m;for(const k in s)delete s[k];Object.assign(s,ccsStart(m));return}
 }
 if(STEP[id]&&(x=='+'||x=='-')){V[id]=Math.max(0,V[id]+(x=='+'?1:-1)*STEP[id]);return}
 if(x!=null&&['std','sdi','ndi','retv','tcount','ifbs','ifbt','xon','laysw','bgloop','cauto','jtal','jret','jifb'].includes(id)){V[id]=x;return}
 if(id=='iris'){V.iris=x;return}
 if(x=='+'||x=='-')return'The manual does not give the step, so the value stays.'}
function ccsGo(m,k){let s=ccsStart(m);const T=TIP[k];if(!T)return [s,null];for(const a of T.go.split(' ')){if(a=='home')continue;if(a=='load'){s.rs=RSETS();s.cma='media';s.sa='rep';continue}if(a=='conn'){s.con[1]=s.con[2]=1;continue}if(a=='exit'||a.includes(':')||TIP[a]||a=='loaddlg')ccsAct(s,a)}
 if(T.go.includes('tab:pl')){s.pl={n:'CCS',it:[0,1,2],op:1}}if(T.go.includes('tab:ov'))s.ovl=1;if(T.go==SY('streaming'))s.dst=[{p:2,on:0},{p:11,on:1}],s.st.stream=1;s.sel=k;if(k.startsWith('hold:')){ccsAct(s,k);s.sel=k=='hold:fade'?'dur':k=='hold:trans'?'tpt':'tpl'}return [s,k]}
