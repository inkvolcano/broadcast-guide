/* What the converter does with the settings and the signals. Texts next to the connectors follow the figures in the manuals. */
{
// test signals: n name in the list, f as the software writes it, k kind of SDI, q frames, i interlaced
window.MC_SIG={none:{n:'No signal'},sd:{n:'SD, 720x480i59.94',W:720,H:480,i:1,r:'59.94',k:'sd'},hd:{n:'HD, 1920x1080i59.94',W:1920,H:1080,i:1,r:'59.94',k:'hd'},p30:{n:'HD, 1920x1080p29.97',W:1920,H:1080,r:'29.97',k:'hd'},p60:{n:'3G, 1920x1080p59.94',W:1920,H:1080,r:'59.94',k:'3g'},i60:{n:'3G, 1920x1080p60',W:1920,H:1080,r:'60',k:'3g'},k2:{n:'3G, 2048x1080p59.94',W:2048,H:1080,r:'59.94',k:'3g'},u30:{n:'6G, 3840x2160p29.97',W:3840,H:2160,r:'29.97',k:'6g'},u60:{n:'12G, 3840x2160p59.94',W:3840,H:2160,r:'59.94',k:'12g'},k4:{n:'12G, 4096x2160p59.94',W:4096,H:2160,r:'59.94',k:'12g'}};
const COL={sd:'green',hd:'red','3g':'amber','6g':'purple','12g':'blue'},low=r=>+r<=30,fmt=o=>o.W+'x'+o.H+(o.psf?'PsF':o.i?'i':'p')+o.r,NO='--',DA='------';
const yuv=c=>c.replace(/^(\d):(\d):(\d) (.*)/,'$1$2$3 $4'),vuy=c=>c.replace(/^(\d:\d:\d) (.*)/,'$2 $1'),bit=s=>s.replace(/ ?bit/i,' Bit');
window.MiniConv=class{
 constructor(id){this.id=id;this.C=MC[id];this.big4=id[2]=='4';this.reset()}
 list(){return this.id=='hi4k'?['none','sd','hd','p30','p60','k2']:this.id=='hi12'?['none','sd','hd','p30','p60','k2','u30','u60','k4']:this.C.ha?(this.id[2]=='1'||this.big4?['none','sd','hd','p30','p60','i60','k2','u30','u60','k4']:['none','sd','hd','p30','p60','i60']):['none','sd','hd','p30','p60','k2']}
 fields(){return this.C.tabs.flatMap(t=>t.f||[])}
 fac(){return Object.fromEntries(this.fields().map(f=>[f.k,f.d]))}
 md0(){return ['0.68000','0.32000','0.26500','0.69000','0.15000','0.06000','0.31270','0.32900','0.0005','1000','1000','400']}
 reset(){this.v=this.fac();this.md=this.md0();this.hdr=0;this.sfp='';this.opt='none';this.last='SDI Input';this.name=this.C.name;this.preset=null;this.c1=0;this.up='';this.said='';
  this.in=this.id=='hi4k'?['k2','k2','k2','k2']:[{hi12:'k2',ha12:'hd',ha4k:'hd'}[this.id]||(this.C.ha?'p60':'hd')];this.calc()}
 set(k,x){this.v[k]=x;if(k=='crop'&&x=='On')this.c1=1;this.calc()}
 calc(){this.C.ha?this.ha():this.hi()}
 // ---- SDI to HDMI
 hi(){const v=this.v,S=MC_SIG,R=this.R={note:[],err:''};let s=null;
  if(this.id=='hi12'){const a=this.in[0]!='none',b=!!this.sfp&&this.opt!='none';let p=v.src;
   if(p=='Auto Switch Over'){const w=v.pri=='Last Valid Input'?this.last:v.pri,ok=x=>x=='SDI Input'?a:b;p=ok(w)?w:ok(w=='SDI Input'?'Optical Input':'SDI Input')?(w=='SDI Input'?'Optical Input':'SDI Input'):'SDI Input'}
   if(p=='SDI Input'?a:b)this.last=p;R.sel=p;s=p=='SDI Input'?(a&&S[this.in[0]]):(b&&S[this.opt]);if(!s)R.err=p=='SDI Input'?'There is no signal on SDI IN.':this.sfp?'There is no signal on the optical input.':'This unit has no fiber module, so there is no optical input.'}
  else if(this.id=='hi4k'){const I=this.in.map(i=>i=='none'?null:S[i]),on=I.filter(Boolean).length,quad=I.every(x=>x&&x.k!='sd'&&!x.i&&x===I[0]);let p=v.src;
   if(p=='Auto'){p=quad?'SDI 1-4':on>1&&I[0]&&I[1]&&I[0].k!='sd'&&!I[0].i?'SDI 1-4':'SDI '+(1+Math.max(0,I.findIndex(Boolean)))}
   R.sel=p;
   if(p=='SDI 1-4'){const f=I.find(Boolean);R.use=[0,1,2,3];if(!f)R.err='There is no signal on the SDI inputs.';else if(f.k=='sd'||f.i)R.err='Four signals make 4K only when they are progressive HD, 2K or 3G signals.';else{s={...f,W:f.W*2,H:f.H*2,quad:1};if(on<4)R.note.push(`Only ${on} of the four signals are connected, so parts of the picture are missing.`);else if(!quad)R.note.push('The four signals must have the same format.')}}
   else if(p=='2x3G-SDI'){R.use=[0,1];R.err='This needs two 3G Level B Dual Stream signals. The test signals are Level A.'}
   else if(p=='2x1.5G-SDI'){R.use=[0,1];if(I[0]&&I[1]&&I[0].k=='hd'&&I[0]===I[1])s=I[0];else R.err='This needs two equal 1.5G signals on SDI 1 and SDI 2.'}
   else{const i=+p[4]-1;R.use=[i];s=I[i];if(!s)R.err=`There is no signal on ${p}.`}}
  else{s=this.in[0]!='none'&&S[this.in[0]];if(!s)R.err='There is no signal on the input.'}
  R.s=s;if(!s)return;R.o={...s};
  const o=R.o,scan=v.ivf=='Auto'?(s.i?'Interlaced':'Progressive'):v.ivf;R.scan=scan;
  if(!s.i&&scan=='Interlaced'){R.bad=1;R.note.push('A progressive signal is read as interlaced. That gives an invalid picture on the output.')}
  if(s.i&&scan=='PsF')R.note.push('The unit now reads this signal as PsF. Do this only when the source really sends PsF.');
  const wide=s.W==2048||s.W==4096;R.crop=v.crop=='Auto'?(wide?'On':'Off'):v.crop;if(R.crop=='On'&&wide)o.W=s.W==2048?1920:3840;
  const dvi=v.dvi=='DVI';R.cs=dvi?'444 RGB':v.ocs=='Auto'?'422 YCbCr':yuv(v.ocs);const rgb=/RGB/.test(R.cs),uhd=o.W>=3840,fast=uhd&&!low(o.r);
  if(dvi){R.note.push('DVI carries no sound.');if(v.ocs!='Auto'&&!/RGB/.test(v.ocs))R.note.push('DVI is always 4:4:4 RGB, whatever Color Space says.');if(this.id=='hi12'&&uhd){o.W/=2;o.H/=2;R.note.push('With DVI a 4K picture goes out with a quarter of the pixels, so a normal monitor can show it.')}}
  if(v.h14=='HDMI 1.4'&&uhd&&!(dvi&&this.id=='hi12')&&fast){o.r=o.r=='60'?'30':'29.97';R.note.push('HDMI 1.4 cannot carry this much. This copy drops every other frame. The real unit may also lower the bit depth.')}
  const want=v.bpp&&v.bpp!='Auto'?v.bpp:'';R.bpp='24';
  if(rgb&&!dvi&&!(fast&&/444/.test(R.cs)))R.bpp=want?want.slice(0,2):'30';else if(want&&want!='24 bpp')R.note.push(dvi?'DVI stops at 24 bits per pixel.':rgb?'4K at this frame rate stops at 24 bits per pixel in 4:4:4.':'With YCbCr, HDMI always reports 24 bits per pixel.');
  R.bd=dvi?'8 Bit':v.obd&&v.obd!='Auto'?v.obd:'10 Bit';if(v.obd&&v.obd!='Auto'&&dvi)R.note.push('DVI is limited to 8 bit.');
  R.hr=v.sdr=='Auto'||!v.sdr?(this.hdr?'PQ':'SDR'):v.sdr;R.cl=v.clm=='Auto'||!v.clm?(this.hdr?'BT.2020':'BT.709'):v.clm;
  if(v.hmd=='Custom'&&R.hr=='SDR')R.note.push('The custom values go out only when SDR/HDR is PQ or HLG.')}
 // ---- HDMI to SDI
 ha(){const v=this.v,R=this.R={note:[],err:''},s=this.in[0]!='none'&&MC_SIG[this.in[0]];R.s=s;R.outs=[];if(!s){R.err='There is no signal on HDMI IN, so the SDI output is silent and black.';return}
  const o=R.o={...s};
  if(v.pad=='Pad'){if(o.W==3840)o.W=4096;else if(o.W==1920)o.W=2048;else R.note.push('Pad only works on 1920 or 3840 pixels wide.')}
  if(v.pad=='Crop'){if(o.W==4096)o.W=3840;else if(o.W==2048)o.W=1920;else R.note.push('Crop only works on 2048 or 4096 pixels wide.')}
  if(v.fr=='Fractional'){if(o.r=='60')o.r='59.94';else R.note.push('The frame rate is already fractional, so nothing changes.')}
  if(v.fr=='Integer'){if(o.r=='60')R.note.push('The frame rate is already a whole number, so nothing changes.');else o.r={'59.94':'60','29.97':'30'}[o.r]}
  if(v.psf=='On'){if(!o.i&&low(o.r))o.psf=1;else R.note.push('PsF only works with progressive video up to 30 frames.')}
  R.cs=!v.ocs||v.ocs=='Auto'?'YCbCr 4:2:2':vuy(v.ocs);R.bd=v.obd&&v.obd!='Auto'?v.obd:'10 Bit';
  R.hr=!v.sdr||v.sdr=='Auto'?(this.hdr?'PQ':'SDR'):v.sdr;R.cl=!v.clm||v.clm=='Auto'?(this.hdr?'BT.2020':'BT.709'):v.clm;
  R.k=o.k;if(this.id=='ha4k'){const da=v.da=='On';if(o.H>1080){const two=low(o.r)&&v.lfr!='Quad 1.5 Gbps';R.k=low(o.r)&&!two?'hd':'3g';R.outs=two&&!da?[0,1]:[0,1,2,3];R.note.push(two?`The picture goes out over two cables, SDI OUT 1 and 2${da?', with a copy on 3 and 4':''}.`:`The picture goes out over four cables. You need all of them.`)}
   else if(o.k=='3g'&&v.m3=='2x1.5G-SDI'){R.k='hd';R.outs=da?[0,1,2,3]:[0,1];R.note.push(`The picture goes out over two cables of 1.5G, SDI OUT 1 and 2${da?', with a copy on 3 and 4':''}.`)}
   else{R.outs=da?[0,1,2,3]:[0];R.note.push(da?'All four outputs have the same picture.':'Only SDI OUT 1 has a signal. Turn on DA Function for copies on the others.')}}else R.outs=[0,1]}
 lights(){const L={pw:'green'},c=i=>i&&i!='none'?COL[MC_SIG[i].k]:'off';if(this.id=='hi12'){L.l1=c(this.in[0]);L.l2=this.sfp?c(this.opt):'off'}else if(this.id=='hi4k')this.in.forEach((x,i)=>L['s'+(i+1)]=c(x));else L.l1=this.id=='ha4k'&&this.R.s?COL[this.R.k]:c(this.in[0]);return {L,sfp:this.sfp||null}}
 // text next to a setting: [text, b automatic | k own choice | r cannot work]
 val(f){const v=this.v,R=this.R,x=v[f.k],au=/^Auto/.test(x),C=t=>[t,au?'b':'k'],no=!R.s;if(!f.v)return null;
  if(f.k=='src'){if(no&&!au)return [x,'r'];return [R.sel,no?'r':au?'b':'k']}
  if(f.k=='pri')return [x,x=='Last Valid Input'?'b':'k'];
  if(/^(asrc|ana|npc|unp|acnt)$/.test(f.k)&&this.id[3]=='2')return [DA,/^(npc|unp)$/.test(f.k)?'b':'k'];
  if(f.k=='acnt')return C(au?'2 Channels':x);
  if(['psf','da','dith','asrc','ana','ain'].includes(f.k))return [x,'k'];
  if(no)return [DA,'r'];const o=R.o;
  switch(f.k){
   case'ics':return C(au?'422 YCbCr':yuv(x));case'ibd':return C(au?'10 Bit':x);
   case'irg':return C(au?(this.id[2]=='1'?DA:'SMPTE'):x);
   case'ivf':return C(R.scan);
   case'b3':return C(au?(this.big4||this.id[2]=='1'?DA:'Dual Link'):x);
   case'map':return this.C.ha?(o.H>1080?[x,'k']:[DA,'k']):C(au?'Quadrant':x);
   case'ocs':return C(this.C.ha?R.cs:R.cs);case'obd':return C(R.bd);case'bpp':return C(R.bpp+' bpp');
   case'org':return C(au?(this.id[2]=='1'||this.id=='hi4k'?DA:'SMPTE'):x);
   case'crop':return C(R.crop);case'dvi':return C(x=='DVI'?'DVI':'HDMI');case'h14':return C(x=='HDMI 1.4'?'HDMI 1.4\n10.2 Gbps Max':'HDMI 2.0\n18 Gbps Max');
   case'sdr':return C(R.hr);case'clm':return C(R.cl);case'hmd':return C(x=='Custom'?'Custom':'-----');
   case'pad':return [x,x=='Off'&&this.id=='ha12'?'b':'k'];
   case'm3':return this.C.ha&&this.id.length==4?(R.k=='3g'||o.k=='3g'?[x,'k']:[DA,'b']):[x,'k'];
   case'lfr':return o.H>1080&&low(o.r)?[x,'k']:[DA,'b']}
  return null}
 // ---- text next to the connectors: [x, y, end?, text, colour]
 labels(){const v=this.v,R=this.R,L=[],id=this.id,A=(x,e,y,t,c='b')=>L.push([x,y,e,t,c]),a=k=>v[k]&&!/^Auto/.test(v[k])?'k':'b',H=R.hr+' / '+R.cl,hc=a('sdr')=='k'||a('clm')=='k'?'k':'b',s=R.s,o=R.o,snd=v.dvi=='DVI';
  if(id=='hi12'){A(215,1,123,'Selected Input: '+R.sel,!s?'r':a('src'));const one=(i,y)=>{const q=i!='none'&&MC_SIG[i];if(!q)return A(215,1,y,NO,'r');A(215,1,y,fmt(q));if(q.k=='3g')A(215,1,y+19,'3Gb/s Level A');A(215,1,y+38,this.hdr?'PQ / BT.2020':'SDR / BT.709')};one(this.in[0],166);one(this.sfp?this.opt:'none',276);
   if(this.in[0]!='none'||this.opt!='none')A(14,0,356,'Audio: PCM');A(685,0,116,'Connected');if(!s)return A(685,0,134,NO,'r'),L;
   A(685,0,134,fmt(o),R.bad?'r':'b');A(685,0,154,R.cs,snd?'k':a('ocs'));A(685,0,172,'Bits Per Pixel: '+R.bpp,a('bpp'));A(685,0,191,/RGB/.test(R.cs)&&v.org!='Auto'?v.org:DA,a('org'));A(685,0,210,snd?'DVI':'HDMI',a('dvi'));A(685,0,229,'Crop: '+R.crop,a('crop'));A(685,0,247,'No Audio');A(685,0,277,H,hc);A(685,0,356,'Audio: PCM');return L}
  if(id=='hi4k'){A(278,1,138,'Connected');this.in.forEach((i,n)=>{const y=149+63*n,q=i!='none'&&MC_SIG[i],quad=R.sel=='SDI 1-4';if(quad)A(710,0,y,'Select-4x4K',a('src'));if(!q)return A(710,0,y+19,NO,'r');A(710,0,y+19,fmt(q));if(q.k=='3g')A(862,0,y+19,'3G-A');A(710,0,y+38,this.hdr?'PQ / BT.2020':'SDR / BT.709');if(quad)A(851,0,y+38,v.map=='2SI'?'2SI':'Quad',a('map'))});
   if(!s||!o)return A(278,1,157,NO,'r'),L;A(278,1,157,fmt(o)+(snd?' DVI':' HDMI'),R.bad?'r':a('dvi'));A(278,1,176,R.cs,snd?'k':a('ocs'));A(278,1,195,'Bits Per Pixel: '+R.bpp,a('bpp'));A(278,1,214,'Crop:'+R.crop,a('crop'));const hi=/9/.test(v.asrc),ch=v.acnt=='8 Channels'?(hi?'9-16':'1-8'):(hi?'9-10':'1-2');A(278,1,232,snd?'No Audio':`Audio ${v.ain.replace(' ','')} Ch${ch}`,'k');A(278,1,252,H,hc);if(!snd)A(278,1,269,'Audio: PCM');return L}
  if(id=='ha12'){A(676,0,372,'Connected','k');const X=684;if(!s){A(X,0,155,NO,'r');for(const y of [130,197])A(213,1,y,NO,'r');if(this.sfp)A(254,1,278,'SFP: '+NO,'r');return L}
   [fmt(s),'YCbCr 4:2:2','Bits Per Pixel: 24','-------'].forEach((t,i)=>A(X,0,[155,173,192,211][i],t));A(X,0,229,'HDMI','k');A(X,0,250,this.hdr?'PQ / BT.2020':'SDR / BT.709');A(697,0,344,'Audio: PCM');
   const c=['pad','fr','psf'].some(k=>v[k]!='Off')?'k':'b',c2=a('ocs')=='k'||a('obd')=='k'?'k':'b',one=(x,y,p='')=>{A(x,1,y,p+fmt(o),c);A(x,1,y+20,R.cs+' '+R.bd,c2);A(x,1,y+40,H,hc)};one(213,130);one(213,197);if(this.sfp)one(254,278,'SFP: ');A(12,0,357,'Audio: PCM');return L}
  if(id=='ha4k'){A(279,1,304,'Connected','k');const Y=[156,219,280,341];if(!s){A(279,1,168,NO,'r');Y.forEach(y=>A(711,0,y,NO,'r'));return L}
   ['HDMI',fmt(s),'YCbCr 4:2:2','Bits Per Pixel: 24','Audio: PCM',this.hdr?'PQ / BT.2020':'SDR / BT.709'].forEach((t,i)=>A(279,1,[168,187,205,224,241,263][i],t));
   const c=['pad','fr','psf'].some(k=>v[k]!='Off')?'k':'b';for(const i of R.outs){A(711,0,Y[i],fmt(o),c);A(711,0,Y[i]+18,R.cs,a('ocs'));A(711,0,Y[i]+35,H,hc)}return L}
  if(!this.C.ha){A(276,1,263,'Connected','k');if(!s){A(212,1,189,NO,'r');A(652,0,150,'Connected');A(652,0,169,NO,'r');return L}
   A(212,1,189,fmt(s));A(652,0,150,'Connected');A(652,0,169,snd?'DVI':'HDMI',a('dvi'));A(725,0,169,fmt(o),R.bad?'r':'b');A(652,0,187,/RGB/.test(R.cs)&&v.org!='Auto'?v.org:'SMPTE',a('org'));A(725,0,187,R.cs,snd?'k':a('ocs'));A(820,0,187,R.bd,a('obd'));A(652,0,206,'Dither:'+v.dith,'k');A(774,0,206,'Crop:'+R.crop,'k');
   const hi=/9/.test(v.asrc),two=v.acnt=='2 Channels'||v.acnt=='Auto';A(652,0,225,snd?'No Audio':`Audio SDI1 Ch${two?(hi?'9-10':'1-2'):(hi?'9-16':'1-8')}`,'k');return L}
  A(276,1,270,'Connected','k');if(!s){A(221,1,197,NO,'r');A(656,0,170,NO,'r');return L}
  const sh=q=>(q.H+(q.psf?'PsF':q.i?'i':'p')+q.r);A(221,1,197,sh(o),v.fr!='Off'||v.psf=='On'?'k':'b');A(221,1,212,'YCbCr');A(656,0,170,'HDMI');A(656,0,197,sh(s));A(656,0,211,'YCbCr 4:2:2');return L}
 out(){const R=this.R;return R.err||`${this.C.ha?(this.id.endsWith('f')?'The optical output':'SDI'):'HDMI'} now sends ${fmt(R.o)}${this.v.dvi=='DVI'?' as DVI':''}.`}
};
}
