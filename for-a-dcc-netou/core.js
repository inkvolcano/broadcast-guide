// DCC-NETOU: all rules of the panel, from the operation manual (pages 13 to 29). Used by the practice copy; the 3D model only shows the result.
const NET=(()=>{
const BIG=['a','b','c','d','op','cc','in','clip','spl','grp','gw','gc','gk','bal','dif','sep'],CRT={bal:'BAL',dif:'DIF',sep:'SEPIA'},CUR={gw:'W',gc:'C',gk:'B'},CLP={bal:'RGB',dif:'YBR',sep:'VBS'};
// knobs: name on the display, lowest, highest, UNITY value, unit, step
const pc=(s)=>[s,0,200,100,'%'],KN=[['VIDEO LEVEL',pc('VL')],['Y LEVEL',pc('YL')],['C LEVEL',pc('CL')],['SETUP/BLACK',['SB',-7,25,0,'%']],['HUE',['HUE',-179.9,180,0,'°']],...['WHITE LEVEL','BLACK LEVEL','GAMMA'].flatMap((n,i)=>['R','G','B'].map(c=>[n+' '+c,pc('WBG'[i]+c)]))];
const SEPIA={2:['SL',0,100,25,'%'],4:['SC',-179.9,180,-160,'°']},CLIP={RGB:{1:['RW',50,300,300,'%',100],3:['RB',-200,50,-200,'%',0]},YBR:{1:['YW',50,109,109,'%',100],2:['CW',50,113,113,'%',100],3:['YB',-7,50,-7,'%',0]},VBS:{1:['VW',50,150,150,'%',100],3:['VB',-50,50,-50,'%',0]}};
const chan=()=>{const v={};for(const [,p] of KN)v[p[0]]=p[3];for(const i in SEPIA)v[SEPIA[i][0]]=SEPIA[i][3];for(const m in CLIP)for(const i in CLIP[m])v[CLIP[m][i][0]]=CLIP[m][i][3];return{crt:'BAL',cur:'C',clip:'',v}};
const NW=()=>({ip:'192.168.0.100',sm:'255.255.255.0',gw:'',port:'50000',bz:true}),UN=()=>({1:{ip:'192.168.0.10',name:'',s:{}}}),FR={'192.168.0.10':1,'192.168.0.11':1};
const S={on:true,net:NW(),run:NW(),units:UN(),dir:{},mem:{},mods:{},frames:'One',card:'Single',dip:[0,0,0],direct:false,cur:null,unit:1,slot:1},U={m:'',txt:'',clip:false,sel:-1,memN:0,no:1,nu:1,ns:1,lost:'',info:0,say:'',beep:0};
const say=t=>{U.say=t},beep=()=>{if(S.run.bz)U.beep=1};
const mod=()=>S.cur&&(S.mods[S.cur]??={op:true,inp:1,ch:1,split:0,c:[chan(),chan()],prev:{}}),two=()=>S.card=='Dual',C=()=>{const m=mod();return m&&m.c[two()?m.ch-1:0]};
const there=(u,s)=>{const x=S.units[u];return !!x&&S.run.port=='50000'&&!!FR[x.ip]&&(x.ip=='192.168.0.10'||S.frames=='Two')&&s<=5};
const par=i=>{const c=C();if(!c)return 0;if(U.clip)return c.clip&&CLIP[c.clip][i]||0;const m=mod();if(!m.op)return 0;if(c.crt=='SEPIA'){if(SEPIA[i])return SEPIA[i];if(i>4&&i!=12)return 0}return KN[i][1]};
const fmt=(p,v)=>p[0]=='HUE'?`HUE${v<0?'':' '}${v}°`:`${p[0]}${p[0]=='SC'&&v<=-100&&v%1?'':' '}${v}${p[4]}`;
const label=(u,s)=>{const x=S.units[u]||{s:{}},n=x.s[s];return x.name||n?[x.name,n].filter(Boolean).join(' '):`U${u}S${s}`};
const connect=(u,s,b)=>{U.m='';U.clip=false;U.memN=0;U.sel=-1;if(!there(u,s)){S.cur=null;U.lost=b;U.txt='';const x=S.units[u];say(S.run.port!='50000'?'No connection: the TCP port is not the same as on the UFM-30CTL.':!x||!x.ip?`Unit ${u} has no IP address yet. Set it on the web page Module Name Setting.`:'No UFM-30DCC found there. The light of VIDEO LEVEL blinks. In this copy the cards are in slots 1 to 5.');return}S.cur=(S.units[u].ip)+'/'+s;S.unit=u;S.slot=s;U.lost='';U.txt=S.direct?label(u,s):(S.units[u].s[s]||'SLOT '+s);say(`You now control the UFM-30DCC in slot ${s} of unit ${u}.`)};
const need=()=>{if(S.cur)return 1;say('No UFM-30DCC is connected. Choose one first.');return 0};
const IN=()=>['I'+S.run.ip,'S'+S.run.sm,'G'+(S.run.gw||'0.0.0.0'),'DSP Ver:1.00','FPGA Ver:1.02','FRONT Ver:1.00'];
const setV=(p,v)=>{const c=C();c.v[p[0]]=v;U.memN=0;U.txt=fmt(p,v);U.sel=-1};
const turn=(i,n)=>{if(!S.on)return;if(U.m=='info'){if(i==0){U.info=Math.max(0,Math.min(5,U.info+Math.sign(n)));U.txt=IN()[U.info]}else say('While you see the network address, other knobs do nothing.');return}
 if(U.m=='unit'&&i==0){U.nu=Math.max(1,Math.min(100,U.nu+n));U.txt=S.units[U.nu]?.name||'UNIT '+U.nu;return}if(U.m=='slot'&&i==0){U.ns=Math.max(1,Math.min(12,U.ns+n));U.txt=S.units[U.nu]?.s[U.ns]||'SLOT '+U.ns;return}
 if(!need())return;U.m='';const p=par(i);if(!p)return say(U.clip?(C().clip?'This knob does nothing for this kind of clip.':'First press BAL, DIF or SEPIA to choose the kind of clip.'):!mod().op?'The card is in BYPASS. Press BYPS/OP first.':'This knob does nothing in Sepia mode.');
 const grp=U.grp&&i>4&&!U.clip,L=grp?[0,1,2].map(j=>5+3*Math.floor((i-5)/3)+j).filter(par):[i];let end=0;for(const j of L){const q=par(j),o=C().v[q[0]],v=Math.max(q[1],Math.min(q[2],+(o+n).toFixed(1)));C().v[q[0]]=v;if(j==i&&(v==q[1]||v==q[2]))end=1}setV(p,C().v[p[0]]);if(end){beep();say(S.run.bz?'You are at the end of the range. The buzzer sounds.':'You are at the end of the range.')}else say(grp?'GROUP ADJ is on: red, green and blue change together.':'')};
const unity=i=>{if(!S.on||U.m=='info'||!need())return;const p=par(i);if(!p)return say('This button does nothing now.');const m=mod(),k=(two()?m.ch:1)+p[0],v=C().v[p[0]];if(v!=p[3]){m.prev[k]=v;setV(p,p[3]);say('Back to the UNITY value. Press UNITY again for your value.')}else if(k in m.prev){setV(p,m.prev[k]);say('Your value is back.')}else{U.txt=fmt(p,v);say('It already has the UNITY value.')}};
const order=()=>{const c=C();return U.clip?({RGB:[1,3],YBR:[1,2,3],VBS:[1,3]}[c.clip]||[]):c.crt=='SEPIA'?[0,1,2,3,4,12]:[...Array(14).keys()]};
const pad=n=>String(n).padStart(2,'0'),snap=c=>JSON.stringify(c);
const press=id=>{if(!S.on)return;say('');if(id[0]=='u'&&/^u\d/.test(id))return unity(+id.slice(1));if(U.m=='info'){if(id=='grp'){U.m='';U.txt=''}else say('While you see the network address, other buttons do nothing. Press GROUP ADJ to leave.');return}
 const mem=U.m=='save'||U.m=='load';if('abcd'.includes(id)&&id.length==1){U.grpq=0;if(S.direct){const k='abcd'.indexOf(id)*5,L=[1,2,3,4,5].map(j=>k+j).filter(j=>S.dir[j]);if(!L.length)return say(`No module is set for ID ${k+1} to ${k+5}. Do that on the web page Direct Mode Setting.`);const j=L[(L.indexOf(U.id)+1)%L.length];U.id=j;return connect(...S.dir[j],id)}
  if(id=='a'||id=='b')return say('This button works in Direct mode. Hold 1-5 for 3 seconds to change the mode.');if(id=='c'){U.m='unit';U.nu=S.unit;U.txt=S.units[U.nu]?.name||'UNIT '+U.nu;return say('Turn VIDEO LEVEL to choose the unit. Then press 16-20/SLOT.')}if(U.m=='slot')return connect(U.nu,U.ns,'d');if(U.m!='unit')U.nu=S.unit;U.m='slot';U.ns=S.slot;U.txt=S.units[U.nu]?.s[U.ns]||'SLOT '+U.ns;return say('Turn VIDEO LEVEL to choose the slot. Then press 16-20/SLOT or SELECT.')}
 if(id=='sel'){if(U.m=='slot')return connect(U.nu,U.ns,'d');if(U.m=='unit')return connect(U.nu,S.slot,'c');if(!need())return;U.m='';const L=order();if(!L.length)return say('First press BAL, DIF or SEPIA to choose the kind of clip.');let j=U.sel;j=j<0&&U.last!=null?L.indexOf(U.last)+1:(j+1);U.sel=j%L.length;const p=U.clip?CLIP[C().clip][L[U.sel]]:C().crt=='SEPIA'&&SEPIA[L[U.sel]]||KN[L[U.sel]][1];U.last=null;U.txt=fmt(p,C().v[p[0]]);return say('')}
 if(!need())return;const m=mod(),c=C();
 if(id=='save'||id=='load'){const w=id.toUpperCase();if(U.m!=id){U.m=id;U.no=id=='save'?Math.max(1,U.no):U.no;U.txt=w+' '+pad(U.no);beep();return say(`Choose a number with + and −, then press ${w} again.`)}
  if(id=='save'){S.mem[U.no]=snap(c);say(`Saved in memory ${U.no}.`)}else{if(!U.no){const n=chan();n.crt=c.crt;m.c[m.c.indexOf(c)]=n;say('Memory 0: all settings are back at UNITY.')}else if(S.mem[U.no]){m.c[m.c.indexOf(c)]=JSON.parse(S.mem[U.no]);say(`Memory ${U.no} is loaded.`)}else{U.m='';U.txt='';return say(`Nothing is saved in memory ${U.no} of this copy.`)}}
  beep();U.m='';U.memN=1;U.txt=w+' '+pad(U.no);return}
 if(id=='-'||id=='+'||id=='+-'){if(!mem)return say('These buttons choose a memory number. Press SAVE or LOAD first.');const a=U.m=='save'?1:0;U.no=id=='+-'?a:Math.max(a,Math.min(99,U.no+(id=='+'?1:-1)));U.txt=U.m.toUpperCase()+' '+pad(U.no);beep();return}
 if(id=='clear'){U.m='';U.memN=0;U.txt='';return}
 U.m='';U.sel=-1;
 if(id=='op'){m.op=!m.op;return say(m.op?'OPERATE: your settings are used.':'BYPASS: the picture goes through without correction. The light flashes.')}
 if(id=='cc'){if(!two())return say('This button only works in Dual Channel mode. Choose it below.');m.ch=3-m.ch;U.txt='CHANNEL'+m.ch;return}
 if(id=='in'){if(S.card!='Single')return say('INPUT only works in Single Channel mode.');m.inp=3-m.inp;U.txt='INPUT '+m.inp;return}
 if(id=='spl'){m.split=(m.split+1)%4;U.txt=m.split?'MODE '+m.split:'OFF';return say(['The corrected picture, full screen.','Split upright: before and after next to each other.','Split flat: before and after above each other.','The picture before correction, full screen.'][m.split])}
 if(id=='clip'){if(U.clip){U.clip=false;U.txt='';return say('Back in Color Correction mode.')}return say('Hold CLIP for 5 seconds to open Clip mode.')}
 if(id=='grp'){if(U.clip)return;U.grp=!U.grp;return say(U.grp?'Red, green and blue of a group now change together.':'Each knob works alone again.')}
 if(CUR[id]){if(U.clip||!m.op)return say('This button does nothing now.');c.cur=CUR[id];U.memN=0;U.txt='GAMMA '+c.cur;return}
 if(CRT[id]){if(U.clip){const k=CLP[id];c.clip=c.clip==k?'':k;U.memN=0;U.txt=c.clip?k+' ON':'CLIP OFF';return}if(!m.op)return say('The card is in BYPASS. Press BYPS/OP first.');c.crt=CRT[id];U.memN=0;U.txt={BAL:'BALANCE',DIF:'DIFFERENTIAL',SEPIA:'SEPIA'}[c.crt]}};
const hold=id=>{if(!S.on)return;say('');if(id=='a'){if(U.m=='info')return;S.direct=!S.direct;U.m='';U.txt=S.direct?'DIRECT MODE':'UNIT MODE';return say(S.direct?'Direct mode: each button calls up fixed modules.':'Unit mode: choose a unit and a slot.')}
 if(id=='clip'){if(!need()||U.m=='info')return;U.clip=true;U.m='';U.sel=-1;U.txt='';beep();return say('Clip mode: the light flashes. Press BAL for RGB, DIF for YPbPr or SEPIA for composite.')}if(id=='grp'){U.m='info';U.info=0;U.txt=IN()[0];beep();return say('Turn VIDEO LEVEL for the next line. Press GROUP ADJ to leave.')}};
const tick=(i,n)=>{const o=U.txt;turn(i,n);if(U.txt!=o)U.last=i};
const start=()=>{if(S.dip[0]){S.net=NW()}if(S.dip[1]){S.units=UN();S.dir={}}if(S.dip[2])S.mem={};S.run={...S.net};Object.assign(U,{m:'',txt:'',clip:false,sel:-1,memN:0,grp:false,lost:'',id:0});S.on=true;connect(S.direct?S.unit:1,S.direct?S.slot:1,'d');say(S.dip.some(Boolean)?'Those settings are back to the factory values. Turn the power off and set the switches back to Off.':'The panel is on. On the real unit, connecting can take up to a minute and a half.');if(S.dip.some(Boolean))beep()};
const power=()=>{if(S.on){S.on=false;say('The power is off.')}else start()};
// lights: 0 off, 1 green, 2 orange, +4 = flashing
const view=()=>{const b={},l=[];if(!S.on)return{t:'',b,l:KN.map(()=>[0,0,0])};const m=mod(),c=C();
 if(U.lost){}else if(S.cur){if(S.direct&&U.id)b['abcd'[Math.floor((U.id-1)/5)]]=1;else if(U.m=='unit')b.c=1;else b.d=1}if(U.m=='unit')b.c=1;if(U.m=='slot')b.d=1;
 if(c){b.op=m.op?1:5;if(two())b.cc=m.ch==1?1:5;b.clip=U.clip?5:0;b.spl=m.split?1:0;b.grp=U.grp?1:0;if(U.clip){for(const k in CLP)if(CLP[k]==c.clip)b[k]=1}else{for(const k in CRT)if(CRT[k]==c.crt)b[k]=1;for(const k in CUR)if(CUR[k]==c.cur)b[k]=1}}
 KN.forEach((_,i)=>{const p=c&&U.m!='info'&&par(i),x=[0,0,0];if(p){const v=c.v[p[0]];if(U.clip){const e=v==p[1]||v==p[2]?4:0;if(v==p[5])x[1]=1;else x[v<p[5]?0:2]=2+e}else if(v==p[3])x[1]=1;else x[v<p[3]?0:2]=2}l.push(x)});if(U.lost||U.m=='unit'||U.m=='slot')l[0]=U.lost?[0,5,0]:[0,1,0];
 return{t:U.txt,mf:U.m=='save'||U.m=='load',b,l}};
return{S,U,KN,BIG,press,hold,turn:tick,view,power,start,par,mod,C,connect,NW,UN,say,clean:()=>{U.say=''}}})();
