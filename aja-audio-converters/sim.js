/* What the unit does with the DIP switches, the settings and the signals. The rules are those of the tables "DIP Switch Setting Descriptions" and "Channel Mapping" in the manuals. */
{
// practice signals: f text in the window of the 12G units, s text in the window of the 3G units, k kind of SDI, lim at most 8 sound channels
window.MC_SIG={none:{n:'No signal'},sd:{n:'SD, 720x480i59.94',f:'720x480i59.94',s:'480i59.94',k:'sd'},hd:{n:'HD, 1920x1080i59.94',f:'1920x1080i59.94',s:'1080i59.94',k:'hd'},k2:{n:'HD, 2048x1080p29.97 (at most 8 sound channels)',f:'2048x1080p29.97',s:'2048x1080p29.97',k:'hd',lim:1},p60:{n:'3G, 1920x1080p59.94',f:'1920x1080p59.94',s:'1080p59.94',k:'3g'},lb:{n:'3G Level B, two pictures 1080i59.94',f:'1920x1080i59.94',s:'1080i59.94',k:'3g',two:1},u30:{n:'6G, 3840x2160p29.97',f:'3840x2160p29.97',k:'6g'},u60:{n:'12G, 4096x2160p60',f:'4096x2160p60',k:'12g'}};
window.MC_GRP={0:'No sound',1:'Sound in group 1',2:'Sound in groups 1 and 2',4:'Sound in groups 1 to 4'};
const COL={sd:'green',hd:'red','3g':'amber','6g':'purple','12g':'blue'},NO='--';
window.MC_SFP=[['','No module'],['r','LC receiver (-R)'],['t','LC transmitter (-T)'],['tr','LC receiver and transmitter (-TR)'],['rst','ST receiver (-R-ST)'],['tst','ST transmitter (-T-ST)']];
window.MiniConv=class{
 constructor(id){this.id=id;this.C=MC[id];this.N=this.C.aes?8:4;this.src=this.C.aes?'AES':'Analog';this.reset()}
 list(){return ['none','sd','hd','k2','p60','lb',...(this.C.big?['u30','u60']:[])]}
 fields(){return MC_FIELDS(this.id)}
 fac(){return Object.fromEntries(this.fields().map(f=>[f.k,f.d]))}
 reset(){this.v=this.fac();this.dip=Array(8).fill(0);this.in=this.C.big?'u60':'hd';this.opt='none';this.sfp='';this.grp=4;this.aud='pcm';this.name=this.C.name;this.preset=null;this.up='';this.calc()}
 set(k,x){this.v[k]=x;this.calc()}
 get remote(){return !!this.dip[0]}
 // the settings that count now: from the software, or from the switches
 eff(){const v=this.v,d=this.dip,A=this.C.aes,n=this.N/2;if(this.remote)return {e:Array.from({length:n},(_,i)=>v['e'+(i+1)]=='On'),eg:v.eg&&this.fields().find(f=>f.k=='eg').o.indexOf(v.eg),dg:this.fields().find(f=>f.k=='dg').o.indexOf(v.dg),pass:v.hanc=='Pass'};
  return {e:Array.from({length:n},(_,i)=>!d[1+i]),eg:A?d[5]:d[3]+2*d[4],dg:A?d[6]:d[5]+2*d[6],pass:!d[7]}}
 rx(){return /^(r|tr|rst)$/.test(this.sfp)}tx(){return /^t/.test(this.sfp)}
 calc(){const v=this.v,S=MC_SIG,E=this.E=this.eff(),R=this.R={note:[],err:''},a=this.in!='none',b=this.C.big&&this.rx()&&this.opt!='none',N=this.N;
  R.sel=!this.C.big?'SDI':v.ins=='Auto'?(a||!b?'SDI':'SFP'):v.ins;
  const s=R.sel=='SDI'?(a?S[this.in]:null):(b?S[this.opt]:null);R.s=s;R.gen=this.C.big&&v.gen=='On';
  // sound that comes in with the picture
  const g=s?Math.min(this.grp,s.lim?2:4):0;R.inGrp=g;const inc=ch=>!R.gen&&ch<g*4;
  R.lim=!R.gen&&!!s?.lim;R.o=R.gen?{f:{720:'1280x720',1080:'1920x1080'}[v.gf.match(/^\d+/)[0]]+v.gf.replace(/^\d+/,''),s:v.gf,k:'hd'}:s;
  R.map=Array(16).fill(null);R.dis=Array(N).fill(null);
  if(!R.o){R.err=R.sel=='SFP'?(this.rx()?'There is no signal on the optical input.':'There is no fiber receiver in the unit, so there is no optical input.'):'There is no signal on SDI IN, so there is no picture to put sound in.';return}
  const any=E.e.some(Boolean),clear=!E.pass||(R.lim&&any);R.clear=clear;
  for(let c=0;c<16;c++)if(!clear&&inc(c))R.map[c]=['in',c+1];
  E.e.forEach((on,i)=>{if(on)for(const j of [0,1]){const c=E.eg*N+i*2+j;if(c<16)R.map[c]=[this.aud=='none'?'nil':'new',i*2+j+1]}});
  for(let i=0;i<N;i++){const c=E.dg*N+i;R.dis[i]=inc(c)?c+1:null}
  if(R.gen)R.note.push('The signal generator is on, so the input signal is not used.');
  if(R.lim){R.note.push('This format carries at most 8 sound channels.');if(any&&E.pass)R.note.push('With new sound going in, all sound of the input is deleted, whatever PASS HANC says.')}
  if(any&&this.aud=='none')R.note.push(`Nothing is connected to the ${this.src} inputs. The manual does not say what these channels carry then.`);
  if(s?.two&&!R.gen)R.note.push(`This cable has two pictures. The unit works with the sound of ${v.lb} only.`);
  if(R.dis.every(x=>!x))R.note.push(`Nothing goes to the ${this.src} outputs, because the SDI input has no sound in ${N==8?`groups ${E.dg*2+1} and ${E.dg*2+2}`:`group ${E.dg+1}`}.`);
  if(this.aud=='dolby'&&any){const on=[1,2,3,4].filter(i=>E.e[i-1]&&v['s'+i]=='On').map(i=>`${2*i-1}/${2*i}`);if(on.length)R.note.push(`Sample rate conversion is On for channels ${on.join(', ')}. That spoils the Dolby sound. Use Auto or Off.`);else R.note.push('The Dolby sound goes in unchanged.')}}
 col(k){return k=='6g'&&this.id=='am12'?'blue':COL[k]}
 lights(){const L={pw:'green'},c=i=>i&&i!='none'?this.col(MC_SIG[i].k):'off';L.l1=c(this.in);if(this.C.big)L.l2=this.rx()?c(this.opt):'off';return {L,sfp:this.sfp||null,dip:this.dip}}
 groups(){const g=[];for(let i=0;i<4;i++)if(this.R.map.slice(i*4,i*4+4).some(Boolean))g.push('Grp'+(i+1));return g.join(' ')||'No Audio'}
 // text next to a setting: [text, b automatic | k own choice | r cannot work]
 val(f){const v=this.v,R=this.R;if(!f.v)return null;if(f.k=='ins')return [R.sel,!R.s?'r':v.ins=='Auto'?'b':'k'];return R.s?.two&&!R.gen?[v.lb,'k']:['------','b']}
 // ---- text next to the connectors: [x, y, end?, text, colour]
 labels(){const v=this.v,R=this.R,E=this.E,L=[],A=(x,e,y,t,c='b')=>L.push([x,y,e,t,c]),N=this.N,ig=(i,s)=>{const n=Math.min(this.grp,MC_SIG[i].lim?2:4);return Array.from({length:n},(_,i)=>'Grp'+(i+1)).join(' ')||'No Audio'},
  prs=[1,2,3,4].map(i=>this.aud=='none'?'----':`Ch${2*i-1}/${2*i}`).join(' '),dg=N==8?`Grp${E.dg*2+1} Grp${E.dg*2+2}`:'Grp'+(E.dg+1);
  if(this.C.big){A(223,1,156,'Selected Input: '+R.sel,!R.s?'r':v.ins=='Auto'?'b':'k');
   const one=(i,x,y)=>{if(!i||i=='none')return A(x,1,y,NO,'r');[MC_SIG[i].f,ig(i),'4:2:2 YCbCr 10Bit','SDR / BT.709'].forEach((t,n)=>A(x,1,y+[0,20,41,62][n],t))};one(this.in,223,187);one(this.rx()?this.opt:'none',272,299);
   if(N==8){A(687,0,211,'AES Input:');A(687,0,237,prs);A(687,0,278,'AES Output:','k');A(687,0,305,dg,'k')}else{A(687,0,246,'Analog Audio Output:','k');A(687,0,272,dg,'k')}
   A(687,0,395,'SDI/SFP Video Output:','k');if(!R.o)A(687,0,423,NO,'r');else{A(687,0,423,R.o.f,R.gen?'k':'b');A(687,0,445,this.groups())}return L}
  A(242,1,283,'Connected','k');if(!R.s){A(165,1,151,NO,'r');A(165,1,213,NO,'r')}else{A(165,1,151,R.s.s);A(165,1,172,ig(this.in));A(165,1,213,R.o.s);A(165,1,235,this.groups())}
  if(N==8){A(726,0,230,'IN');A(726,0,255,prs);A(712,0,295,'OUT','k');A(712,0,323,dg,'k')}else{A(712,0,230,'OUT','k');A(712,0,258,dg,'k')}return L}
 out(){const R=this.R;if(R.err)return R.err;const n=R.map.filter(x=>x&&x[0]!='in').length,o=R.map.filter(x=>x&&x[0]=='in').length;return `SDI OUT sends ${this.C.big?R.o.f:R.o.s} with ${n?`${n} channels from the ${this.src} inputs`:'no new sound'}${o?` and ${o} channels of the input signal`:''}.`}
};
}
