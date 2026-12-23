/* AJA OG-ColorBox working copy: the card itself. Behaviour follows the OG-ColorBox manual v1.0. File names, addresses and names are the examples in AJA's own pictures. */
const CB_IN={none:null,
 a:{n:'1080i59.94, SDR',f:'1080i59.94',b:'1080',cs:'SDR / BT.709'},
 b:{n:'1080p29.97, HLG',f:'1080p29.97',b:'1080',cs:'HLG / BT.2020'},
 f:{n:'1080p59.94, SDR',f:'1080p59.94',b:'1080',cs:'SDR / BT.709'},
 c:{n:'UltraHD p59.94, HLG',f:'UHDp59.94',b:'UHD',dn:'1080p59.94',cs:'HLG / BT.2020'},
 d:{n:'UltraHD p59.94, SDR',f:'UHDp59.94',b:'UHD',dn:'1080p59.94',cs:'SDR / BT.709'},
 e:{n:'4K 4096x2160p23.98, SDR',f:'4096x2160p23.98',b:'4K',dn:'2048x1080p23.98',crop:'UHDp23.98',dcrop:'1080p23.98',cs:'SDR / BT.709'}};
const CB_PL={acp:['AJA Color',7],cf:['Colorfront'],orion:['ORION-CONVERT'],bbc:['BBC HLG LUTs'],nbcu:['NBCU LUTs'],aces:['ACES']};
const CB_FILES={d1:['RGBSMPTEtoFULL1DLut.cube','RGBFULLtoSMPTE1DLut.cube','1DLUTUnity.cube','1DLUTInverse.cube'],d3:['Alexa LogC to Rec709.cube','SLog3-SGamut3 to LC-709.cube','SLog3-SGamut3 to SLog2-709.cube','Sony SLog2 to Rec709.cube'],m3:[],im:['HDR_Bars_HLG.tiff','SDR_Bars_100.tiff','Fall_Colors_Aerial.tiff','Fall_Colors_Leaves.tiff','Fall_Colors_Waterfall.tiff','Fall_Colors_Mountain.tiff'],ol:['AClassic_16x9_2K_1.0 (2) (2).png','4K-4K 2_39_1_85.png','HD_1.0 2_39_1_85.png'],al:[]};
const CB_LIB={d1:['1D LUTs','1D','your file.cube'],d3:['3D LUTs','3D','your file.cube'],m3:['3x3 Matrix','3x3','your file.spimtx'],im:['Image','IM','your picture.tiff'],ol:['Overlay','OL','your frame lines.png'],al:['AMF','AL','NATURE_HD_HDR.amf']};
const cbTy=n=>[2,6].includes(n)?'m3':n==4?'d3':'d1';
class ColorBox{
 constructor(){this.changed=()=>{};this.say='';this.reset()}
 one(id){const o={};for(const i of CB_SET.find(g=>g.id==id).items)if(i.d!==undefined)o[i.k]=i.d;return o}
 pipes(){const cc=()=>this.one('cc'),pa=()=>this.one('pa'),P={acp:{on:{},m:{},f:{},cc:{},pa:{}},cf:{on:{main:1},v:this.one('cf'),tv:this.one('tv'),live:this.one('live'),dv:this.one('dv')},orion:{on:{main:1},v:this.one('or')},bbc:{on:{main:1},cc:cc(),pa:pa(),sel:null},nbcu:{on:{main:1},cc:cc(),pa:pa(),sel:null},aces:{on:{main:1},v:this.one('aces'),sel:null}};
  for(let i=1;i<8;i++){P.acp.m[i]=cbTy(i)=='m3'?'Matrix':'LUT';P.acp.f[i]=null;if(cbTy(i)=='d1')P.acp.cc[i]=cc();if(cbTy(i)=='m3')P.acp.pa[i]=pa()}return P}
 reset(){// also the Factory Reset button: licenses stay
  this.on=1;this.boot='';this.hw=0;this.heat=0;this.fan=0;this.in='b';this.lic=this.lic||{orion:0,bbc:0,cf:0};this.licNew=0;
  this.lib={};for(const k in CB_LIB)this.lib[k]=Array.from({length:16},(_,i)=>CB_FILES[k][i]||'');
  this.g={fs:this.one('fs'),ov:{...this.one('ov'),in:{f:0,r:0,h:0,b:0},out:{f:0,r:0,h:0,b:0}},out:this.one('out'),ctl:this.one('ctl'),net:this.one('net'),sys:this.one('sys'),um:this.one('um')};
  this.pl='acp';this.P=this.pipes();this.fsOn=0;this.ovOn=0;this.byp=0;this.img=null;this.olf=null;this.name='ColorBox';this.pw='admin';this.logged=1;
  this.pre={};this.start={};for(const p in CB_PL){this.pre[p]=Array(10).fill(null);this.start[p]=-1}}
 clear(){const L=this.lic;this.reset();for(const k in this.lib)this.lib[k]=Array(16).fill('');this.lic=L}
 // ---- presets hold the pipeline, bypass, overlay and frame store (p. 16)
 snap(n){const {fs,ov}=this.g;return {n,s:JSON.stringify({P:this.P[this.pl],byp:this.byp,ov,ovOn:this.ovOn,fs,fsOn:this.fsOn,img:this.img,olf:this.olf,ctl:this.g.ctl,L:this.files()})}}
 files(){const a=this.P.acp;return this.pl!='acp'?[]:Object.entries(a.f).filter(([,f])=>f).map(([i,f])=>[cbTy(+i),f])}
 recall(i,p=this.pl){const q=this.pre[p][i];if(!q)return 0;const o=JSON.parse(q.s);this.P[p]=o.P;this.byp=o.byp;Object.assign(this.g.ov,o.ov);Object.assign(this.g.fs,o.fs);this.ovOn=o.ovOn;this.fsOn=o.fsOn;this.img=o.img;this.olf=o.olf;if(p=='acp'||p=='aces')this.g.ctl=o.ctl;let miss=0;
  for(const [k,f] of o.L)if(!this.lib[k].includes(f)){const e=this.lib[k].indexOf('');if(e<0)miss++;else this.lib[k][e]=f}return miss?2:1}
 factory(){this.P[this.pl]=this.pipes()[this.pl];if(this.pl=='acp'||this.pl=='aces')this.g.ctl=this.one('ctl');this.byp=0}
 // ---- power
 power(on,safe){if(on&&!this.on){this.on=1;this.boot=safe?'safe':'';this.licNew=0;if(this.start[this.pl]>=0)this.recall(this.start[this.pl])}else if(!on){this.on=0;this.hw=0;this.boot=''}this.logged=this.g.um.auth!='Enabled'}
 restart(safe){this.power(0);this.power(1,safe)}
 get sig(){return this.on&&CB_IN[this.in]||null}get bypass(){return this.hw||this.byp}
 get alarms(){const a=[];if(this.heat)a.push(['Overtemp','r']);if(this.fan)a.push(['Fan Failure','r']);if(this.boot=='safe')a.push(['Safeboot','y']);return a}
 leds(){if(!this.on)return{};const L={};if(this.sig&&this.boot!='safe')L.lock='#4dff5e';const id=this.g.sys.id=='Enable';if(this.heat||this.fan){L.st='#ff3a30';if(id)L.bl=1}else if(id){L.st='#3a7bff';L.bl=1}else if(this.boot=='safe')L.st='#ffa31a';else L.st=this.bypass?'#b45cff':'#4dff5e';return L}
 // ---- what comes out
 lit(){return !this.lic}
 water(){// watermark while an option runs without a license (p. 12, 35 to 36)
  if(this.bypass||!this.P[this.pl].on.main)return '';const p=this.pl;if(p=='orion'&&!this.lic.orion)return 'ORION-CONVERT';if(p=='bbc'&&!this.lic.bbc)return 'BBC HLG LUTs';if(p=='cf'&&!this.lic.cf)return 'Colorfront';return ''}
 inCs(){return this.fsOn&&!this.bypass?this.sig?.cs||'SDR / BT.709':this.sig?.cs||''}
 outCs(){const p=this.pl,P=this.P[p],I=this.inCs();if(this.bypass)return this.sig?.cs||'';if(p=='acp'||p=='aces')return `${this.g.ctl.tc} / ${this.g.ctl.oc}`;if(!P.on.main)return I;
  if(p=='cf'){const v=P.v;if(v.mode=='TV')return this.cs(v.out);if(v.mode=='Live')return P.live.sp=='On'&&/PQ|HLG|Hybrid/.test(v.lout)?'SDR / BT.709':this.cs(v.lout);return P.dv.by=='On'?I:'PQ / BT.2020'}
  if(p=='orion'){const d=P.v.dir,o=/Compress/.test(d)?d.split(' ')[0]:d.split(' to ')[1];return o=='SDR'?'SDR / BT.709':o+' / BT.2020'}
  const L=p=='bbc'?CB_BBC:CB_NBCU;return P.sel==null?I:L[P.sel][1]}
 cs(t){const h=/PQ/.test(t)?'PQ':/HLG|Hybrid/.test(t)?'HLG':/SDR/.test(t)?'SDR':t.replace(/ (S-|BT|Wide).*/,'');return h+' / '+(/709/.test(t)?'BT.709':/P3D65/.test(t)?'P3D65':/S-Gamut3 Cine/.test(t)?'S-Gamut3 Cine':/S-Gamut3/.test(t)?'S-Gamut3':/Gamut 4/.test(t)?'Wide Gamut 4':/Wide Gamut/.test(t)?'Wide Gamut':'BT.2020')}
 outs(){const s=this.sig||(this.on&&this.fsOn&&!this.bypass?CB_IN.b:null),o=this.g.out;if(!s)return null;const rgb=o.cs=='4:4:4 RGB',big=/UHD|4K/.test(s.b),sp=rgb?'4:4:4 RGB':'4:2:2 YCbCr',hs=o.hf!='Follow Input'&&big,ss=o.sf!='Follow Input'&&big,f=x=>x&&s.dn||s.f,wide=s.b=='4K',hi=s.b=='UHD'&&!hs;
  const crop=wide&&(o.cr=='On'||o.cr=='Auto'&&hs),hb=o.hb=='Auto'?rgb&&hi?'8':rgb?'12':'10':o.hb.split('-')[0];
  return {cs:this.outCs(),sp,sdi:{f:f(ss),b:rgb?'12':'10'},hdmi:{f:crop?(hs?s.dcrop:s.crop):f(hs),b:rgb&&hi?'8':hb,crop:crop?'On':'Off'}}}
 // ORION-CONVERT: which sliders count (table 1, p. 44 to 45)
 orion(){const d=this.P.orion.v.dir;return /Compress/.test(d)?['compression',0]:/^SDR|^HLG to PQ/.test(d)?['expansion',1]:['compression',1]}
 setDir(v){const o=this.P.orion.v,a=o.dir;o.dir=v;const r=a.split(' to ').reverse().join(' to ');if(r==v&&/ to /.test(a)){[o.k1,o.k2]=[o.k2,o.k1];[o.a1,o.a2]=[o.a2,o.a1];return 1}return 0}
 // ---- which nodes the chosen pipeline has, in order
 nodes(){const p=this.pl;return p=='acp'?[1,2,3,4,5,6,7].map(String):p=='bbc'||p=='nbcu'?['cc','pa','main']:p=='aces'?['it','main','ot']:['main']}
 label(n){const p=this.pl;if(n=='fs')return'Frame Store';if(n=='ov')return'Overlay';if(p=='acp'){const m=this.P.acp.m[n];return m=='Color Corrector'?'RGB CC':m=='ProcAmp'?'ProcAmp':{d1:'1D LUT',m3:'3x3 Matrix',d3:'3D LUT'}[cbTy(+n)]}return {cc:'RGB CC',pa:'ProcAmp',it:'Input Transform',ot:'Output Transform',main:p=='aces'?'AMF':CB_PL[p][0]}[n]}
 // corner of a node: 1 = a file is loaded, 2 = it works as a corrector
 corner(n){const P=this.P[this.pl];if(n=='fs')return this.img?1:0;if(n=='ov')return 0;if(n=='cc'||n=='pa')return 2;if(this.pl=='acp'){const m=P.m[n];return m=='Color Corrector'||m=='ProcAmp'?2:(m=='LUT'||m=='Matrix')&&P.f[n]?1:0}return 0}
 isOn(n){return n=='fs'?this.fsOn:n=='ov'?this.ovOn:this.P[this.pl].on[n]?1:0}
 toggle(n){if(n=='fs'){this.fsOn=this.fsOn?0:1;return this.fsOn}if(n=='ov'){this.ovOn=this.ovOn?0:1;return this.ovOn}const o=this.P[this.pl].on;o[n]=o[n]?0:1;return o[n]}
 used(k,f){if(this.pl!='acp'||!f)return [];const a=this.P.acp;return Object.keys(a.f).filter(i=>cbTy(+i)==k&&a.f[i]==f)}
 // ---- corrections we can calculate for the preview: [kind, values]. Named LUTs stay as they are
 chain(){if(this.bypass)return [];const p=this.pl,P=this.P[p],o=[],cc=c=>o.push(['cc',c]),pa=c=>o.push(['pa',c]);
  if(p=='acp')for(const n of this.nodes())if(P.on[n]){const m=P.m[n];if(m=='Color Corrector')cc(P.cc[n]);else if(m=='ProcAmp')pa(P.pa[n]);else if(m=='SMPTE Narrow to SMPTE FULL')o.push(['nf']);else if(m=='SMPTE FULL to SMPTE Narrow')o.push(['fn']);else if(P.f[n]=='1DLUTInverse.cube'&&m=='LUT')o.push(['inv']);else if(P.f[n]=='RGBSMPTEtoFULL1DLut.cube'&&m=='LUT')o.push(['nf']);else if(P.f[n]=='RGBFULLtoSMPTE1DLut.cube'&&m=='LUT')o.push(['fn'])}
  if(p=='bbc'||p=='nbcu'){if(P.on.cc)cc(P.cc);if(P.on.pa)pa(P.pa)}return o}
 // steps in the picture that this copy cannot calculate
 looks(){if(this.bypass)return [];const p=this.pl,P=this.P[p],o=[];if(p=='acp'){for(const n of this.nodes())if(P.on[n]){const m=P.m[n];if(m=='Dynamic')o.push(`node ${n}, Dynamic`);else if(m=='ARRI WVO to LogC4 Decoder')o.push(`node ${n}, ${m}`);else if((m=='LUT'||m=='Matrix')&&P.f[n]&&!/^(1DLUT|RGBSM|RGBFU)/.test(P.f[n]))o.push(P.f[n])}}
  else if(p=='aces'){if(P.on.main&&P.sel!=null)o.push(this.lib.al[P.sel]);if(P.on.it&&P.v.it)o.push(P.v.it);if(P.on.ot&&P.v.ot)o.push(P.v.ot)}else if(P.on.main){if(p=='cf')o.push('Colorfront '+P.v.mode);else if(p=='orion')o.push('ORION-CONVERT '+P.v.dir);else if(P.sel!=null)o.push((p=='bbc'?CB_BBC:CB_NBCU)[P.sel][0])}return o}
}
// kind of SDI signal: name and colour of the SDI LOCK light (p. 8)
const OG_KIND={a:['1.5G','#ff3a30'],b:['1.5G','#ff3a30'],f:['3G','#ffa31a'],e:['6G','#b45cff'],c:['12G','#3a7bff'],d:['12G','#3a7bff']};
// The card: d = switches (1 = right), seat 0 = out of the frame, 1 = fully in, 2 = only the first click, fr = started with switch 3 on RESET
class OGColorBox extends ColorBox{
 reset(){super.reset();this.d=[0,0,0,0,0,0,0,0];this.seat=1;this.ident=0;this.noauth=0;this.fr=0;this.cname='OG-ColorBox'}
 clear(){const {d,seat,heat,boots}=this,i=this.in;super.clear();Object.assign(this,{d,seat,heat,boots,in:i})}
 power(on){if(!on){this.on=0;this.boot='';this.fr=0;return}if(this.on)return;if(this.d[2])this.clear();this.on=1;this.fr=this.d[2];this.boot=this.d[1]?'safe':'';this.ident=0;if(this.noauth){this.noauth=0;this.g.um.auth='Disabled'}if(!this.fr&&this.start[this.pl]>=0)this.recall(this.start[this.pl]);this.logged=this.g.um.auth!='Enabled'}
 restart(){this.power(0);this.power(1)}
 get sig(){return this.on&&this.seat==1&&CB_IN[this.in]||null}
 get alarms(){const a=[];if(this.heat)a.push(['Overtemp','r']);if(this.boot=='safe')a.push(['Safeboot','y']);return a}
 leds(){if(!this.on||!this.seat)return{};const L={};if(this.seat==2||this.heat)L.pwr='#ff3a30';else if(this.ident){L.pwr='#ffa31a';L.bl=1}else{L.pwr='#3dff57';if(this.g.sys.id=='Enable')L.bl=1}if(this.sig&&this.boot!='safe')L.lock=OG_KIND[this.in][1];L.status=this.boot=='safe'?'#ffa31a':this.fr?'#ff3a30':this.bypass?'#b45cff':'#3dff57';return L}
}
if(typeof module!='undefined')module.exports={ColorBox,OGColorBox};
