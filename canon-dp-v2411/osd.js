/* Canon DP-V2411: the on-screen menu as a working copy. Only what the manual pictures is drawn: the Adjustment menu (p. 20), the Picture Mode list (p. 21), the slider (p. 21) and the Gain screen (p. 22).
   drawn(S) tells which. Every other page is a plain text list in menu.html.
   OSD.act(S,action) changes the state, OSD.draw(ctx,w,h,S) draws the whole panel. Used by menu.html and by the screen of the 3D model. */
window.OSD=(()=>{
const D=window.DPV,T=D.T,by=D.by,AJ='Adjustment>',CS='Channel Settings>',PMK='Picture Mode>Picture Mode, L, or Resolution 4K',HID=/^Color Temperature: /,DS='Detail Settings (Boost,LUT Import,...)>';
const init=()=>({on:true,menu:true,tab:0,lvl:[],col:'main',sel:0,li:0,slide:null,V:{},ch:1,cdl:false,msg:''});
const pm=S=>S.V['C'+S.ch+'|'+PMK]??D.CHD[S.ch-1][PMK];
const raw=(S,p)=>{const q=by[p];return S.V[key(S,p)]??dflt(S,q)};
function key(S,p){const t=p.split('>')[0];if(p==AJ+'Picture Mode')return 'C'+S.ch+'|'+PMK;if(t=='Adjustment')return 'P'+pm(S)+'|'+p;
 if(t=='Channel Settings'&&p!=CS+'Select Channel')return 'C'+S.ch+'|'+p.slice(CS.length);
 if(t=='Marker Settings'&&p.includes('>',16))return 'M'+(S.V['Marker Settings>Marker Preset']??'Marker 1')+'|'+p;
 for(const n of ['Peaking','False Color'])if(p.startsWith('Picture Function Settings>'+n+'>')&&!p.endsWith('>Enable')&&raw(S,'Picture Function Settings>'+n+'>Enable')==n+' 2')return '2|'+p;return p}
function dflt(S,q){const p=q.path;if(p==CS+'Select Channel')return 'CH'+S.ch;if(p==AJ+'Picture Mode')return D.CHD[S.ch-1][PMK];
 if(p.startsWith(AJ)){const r=p.slice(AJ.length);if(r=='HDR Range'){const h=D.HR[raw(S,AJ+'Gamma/EOTF')];return h?h[2]:/Gamma LUT/.test(raw(S,AJ+'Gamma/EOTF'))?1023:undefined}if(r=='Backlight Control'&&boost(S))return 'Global Dimming';return D.PM[pm(S)]?.[r]??q.d}
 if(p.startsWith(CS))return D.CHD[S.ch-1][p.slice(CS.length)]??q.d;
 if(key(S,p)[0]=='2'){if(/Monochrome$/.test(p))return 'Off';if(/Frequency$/.test(p))return 'High';if(/Range - SDR$/.test(p))return 'On';if(/Range - HDR$/.test(p))return 'Automatic'}
 if(/Access Point: Channel$/.test(p)&&raw(S,'Network/IMD Settings>Wi-Fi>Access Point: Frequency')=='2.4 GHz')return '1';
 if(/CH [LR] \(SDI\)$/.test(p)&&raw(S,'Audio Settings>SDI Group')=='CH9-CH16')return q.d=='CH1'?'CH9':'CH10';
 return q.d}
const boost=S=>S.V['P'+pm(S)+'|'+AJ+DS+'Boost Contrast']=='On';
const get=(S,p)=>{let v=raw(S,p);const q=by[p];if(q.k=='list'&&v!=null&&!opts(S,q).includes(v)){const d=dflt(S,q);v=opts(S,q).includes(d)?d:opts(S,q)[0]}return v};
/* which curves go with which colour gamut: table on p. 58, first the start value */
const A=['Off','1.0','2.2','2.35','2.4','2.6','ITU-R BT.1886'],PQ='SMPTE ST 2084 (PQ)',GL=Array.from({length:8},(_,i)=>'Gamma LUT '+(i+1)),L1=['Canon Log','Canon Log (HDR)'],L23=['Canon Log 2','Canon Log 2 (HDR)','Canon Log 3','Canon Log 3 (HDR)'],SL=['S-Log2 (HDR)','S-Log3 (HDR)'],HG=['Hybrid Log-Gamma','Hybrid Log-Gamma RGB'];
function curves(g){if(g=='SMPTE-C'||g=='EBU')return [g=='EBU'?'2.35':'2.2',...A,PQ,...L1,...GL];if(/^ITU-R BT\.(709|2020)$/.test(g))return ['2.2',...A,PQ,...HG,...L1,...L23,...SL,...GL];if(g=='Adobe RGB'||/^Gamut LUT/.test(g))return ['2.2',...A,...GL];if(g=='DCI-P3')return ['2.6',...A,PQ,...L1,...L23,...SL,...GL];if(g=='Native')return ['2.2',...A,PQ,...GL];
 if(g=='Cinema Gamut to DCI')return ['Canon Log 2 (HDR)',...L1,...L23];if(/^Cinema Gamut/.test(g))return ['Canon Log 2 (HDR)','2.2',...L1,...L23];if(/^DCI-P3\+/.test(g))return ['Canon Log (HDR)',...L1];if(/^S-Gamut.*DCI$/.test(g))return ['2.6',...A,PQ,...SL,...GL];return ['2.2',...A,PQ,...HG,...SL,...GL]}
const user=S=>/^User|CINEMA/.test(pm(S)),n8=n=>Array.from({length:8},(_,i)=>n+' '+(i+1));
function opts(S,q){const p=q.path;if(p==AJ+'Backlight Control')return boost(S)?['Global Dimming','Off']:q.o;if(p==AJ+'Gamma/EOTF'){const c=curves(raw(S,AJ+'Color Gamut'));return q.o.filter(x=>c.includes(x))}
 if(p==AJ+'CDL/User LUT>CDL/User LUT'&&!/^User/.test(pm(S)))return q.o.filter(x=>/^(CDL|User|Off)/.test(x));
 if(/>Select LUT$/.test(p))return n8(raw(S,p.replace('Select LUT','LUT Type')));
 if(/CH [LR] \(SDI\)$/.test(p)&&raw(S,'Audio Settings>SDI Group')=='CH9-CH16')return q.o.map((x,i)=>'CH'+(i+9));
 if(/Access Point: Channel$/.test(p)&&raw(S,'Network/IMD Settings>Wi-Fi>Access Point: Frequency')=='2.4 GHz')return Array.from({length:13},(_,i)=>''+(i+1));
 if(p==CS+'Select Input Signal'){const i=raw(S,CS+'Input Configuration');return i=='HDMI'?['Automatic']:i=='SD-SDI'?q.o.filter(x=>/^Single/.test(x)):q.o}
 if(p==CS+'Image Division'){const i=raw(S,CS+'Select Input Signal');return ['Automatic','Square Division','2 Sample Interleave',...(/^Quad/.test(i)?['Multi View (Quad)']:/^Dual/.test(i)?['Dual Link 3G-SDI','Multi View (Dual)']:[])]}
 if(p==CS+'Audio Input'){const i=raw(S,CS+'Select Input Signal');return /^Quad/.test(i)?q.o:/A,B/.test(i)?['Automatic','Input A','Input B']:/C,D/.test(i)?['Automatic','Input C','Input D']:['Automatic']}
 if(p==CS+'Format'&&raw(S,CS+'Input Configuration')=='HDMI')return ['Automatic','4:4:4 XYZ 12/10-bit'];return q.o}
function range(S,q){if(q.path==AJ+'Contrast')return [0,boost(S)?10000:6000,1];if(q.path==AJ+'HDR Range'){const g=raw(S,AJ+'Gamma/EOTF'),h=D.HR[g];return h?[h[0],h[1],100]:[512,1023,1]}return [q.min,q.max,q.st]}
/* rows that are only there with a certain setting */
function shown(S,q){const p=q.path;if(HID.test(q.n))return false;const ac=/^ACES/.test(pm(S)),g=raw(S,AJ+'Gamma/EOTF');if(/^Adjustment>(Input|Output) Transform/.test(p))return ac;if(p==AJ+'Gamma/EOTF'||p==AJ+'Color Gamut')return !ac;if(p==AJ+'HDR Range')return !ac&&(!!D.HR[g]||/^Gamma LUT/.test(g));return true}
/* rows that Canon says cannot be set */
function grey(S,q){const p=q.path,r=p.split('>').pop();if(q.k=='info')return false;
 if(p==AJ+'Color Gamut')return !user(S);if(p==AJ+'Color Range')return /^ACES/.test(pm(S));const lut=raw(S,AJ+'CDL/User LUT>CDL/User LUT');if(p==AJ+'Chroma')return !/^(CDL|Off)/.test(lut);
 if(/^Adjustment>CDL\/User LUT>(Power|Saturation|Offset|Slope|Detail Settings|Anchor CDL|Reset CDL)/.test(p))return !/^CDL/.test(lut);
 if(/>(Calibration|HDMI Link|Copy Picture Mode|Picture Mode Name)$/.test(p))return !/^User/.test(pm(S));
 if(/>2020 (Constant Luminance|Gamut Mapping)$/.test(p)||p=='Picture Function Settings>2020 Outside of Gamut View')return raw(S,AJ+'Color Gamut')!='ITU-R BT.2020';
 if(/>Hybrid Log-Gamma System/.test(p))return !HG.includes(raw(S,AJ+'Gamma/EOTF'))||(/value$/.test(p)&&raw(S,p.replace(': Manual value',''))!='Manual');
 const sib=n=>raw(S,p.slice(0,p.lastIndexOf('>')+1)+n);
 if(r=='Aspect Ratio (Variable)')return sib('Aspect Ratio')!='Variable';if(r=='Rate (%)')return sib('Area Size')!='Variable (%)';if(/Safety/.test(p)&&/\(dot\)$/.test(r))return sib('Area Size')!='Variable (dot)';if(/Safety/.test(p)&&r=='Aspect Ratio')return sib('Area Size')=='Variable (dot)';
 if(r=='Line')return sib('Mask')=='Off';if(r=='Select Line')return sib('Display Type')!='Line';if(p=='Display Settings>Film Cadence')return raw(S,'Display Settings>I/P Conversion')!='Image Priority';
 if(p==CS+'Internal Sync')return raw(S,CS+'Image Division')!='Square Division';if(p=='Function Settings>Pixel Value Check')return ![PQ,'Hybrid Log-Gamma'].includes(raw(S,AJ+'Gamma/EOTF'));
 if(r=='Base Color Gamut')return sib('LUT Type')!='Gamut LUT';if(/Payload|Camera CINEMA/.test(r)&&/^Channel/.test(p))return sib('Type')!='Automatic';if(/^Picture Mode R/.test(r))return !/L\/R|4K/.test(sib('Type'))&&sib('Type')!='Automatic';
 return false}
const up=S=>S.lvl.length?by[S.lvl[S.lvl.length-1]]:T[S.tab],rows=S=>up(S).c.filter(q=>shown(S,q));
const fmt=(q,v)=>v==null?'–':q.k=='num'?(+v).toFixed(q.dec):String(v);
const cur=S=>rows(S)[S.sel];
function put(S,p,v){if(p==CS+'Select Channel'){S.ch=+v.slice(2);S.V[p]=v;return}const q=by[p];
 if(p==AJ+'Reset'||p=='System Settings>Reset All Settings'||p==AJ+'Anchor Adjustment'){if(v=='OK'){if(p==AJ+'Anchor Adjustment'){S.A={...(S.A||{})};for(const n of ['Contrast','Brightness','Chroma','Sharpness','HDR Range'])S.A[key(S,AJ+n)]=raw(S,AJ+n);S.msg='Anchor point set. RESET on a slider now returns to these values.'}else if(p==AJ+'Reset'){const k='P'+pm(S)+'|';for(const x in S.V)if(x.startsWith(k))delete S.V[x];S.A={};S.msg='The picture mode is back at its factory settings.'}else{S.V={};S.A={};S.ch=1;S.msg='Everything is back at the factory settings.'}}else S.msg='Cancelled.';return}
 S.V[key(S,p)]=v;
 if(p==AJ+'Color Gamut'){const c=curves(v);if(!c.includes(raw(S,AJ+'Gamma/EOTF')))S.V[key(S,AJ+'Gamma/EOTF')]=c[0]}
 if(p==AJ+'Gamma/EOTF')delete S.V[key(S,AJ+'HDR Range')];
 if(p==AJ+DS+'Boost Contrast'){if(v=='Off'&&raw(S,AJ+'Contrast')>6000)S.V[key(S,AJ+'Contrast')]=6000;delete S.V[key(S,AJ+'Backlight Control')]}}
function edit(S,q,quick){S.msg='';if(!q)return;if(grey(S,q)){S.msg=q.n+' is greyed out: it cannot be set now.';return}
 if(q.k=='sub'){S.lvl.push(q.path);S.sel=0;S.col='sub'}
 else if(q.k=='list'){S.col='list';S.li=Math.max(0,opts(S,q).indexOf(get(S,q.path)))}
 else if(q.k=='num'){S.back=quick?'off':S.col=='slide'?S.back:S.col;S.col='slide';S.slide=q.path;S.rgb=0}
 else if(q.k=='act'){S.msg=q.msg}
 else if(q.k=='text')S.msg='A screen opens to enter characters: left and right pick the place, up and down pick the character, and pressing the jog dial goes to [OK].'}
function nudge(S,d){const q=by[S.slide],[a,b,s]=range(S,q);let v=raw(S,q.path);if(v==null)v=a;
 let st=s;if(q.path==AJ+'HDR Range'&&raw(S,AJ+'Gamma/EOTF')==PQ)st=(d>0?v>=4000:v>4000)?1000:100;if(/Over Range>SMPTE/.test(q.path))st=(d>0?v>=4000:v>4000)?1000:(d>0?v>=1000:v>1000)?100:10;if(/Peak \(Manual\)$/.test(q.path))st=(d>0?v>=4000:v>4000)?1000:100;
 const f=Math.abs(d);v=+(+v+Math.sign(d)*st*f).toFixed(4);S.V[key(S,q.path)]=Math.max(a,Math.min(b,v))}
function endSlide(S){S.slide=null;if(S.back=='off'){S.col='main';S.menu=false}else S.col='sub';S.back=null}
function act(S,a){if(a=='power'){S.on=!S.on;S.menu=false;S.slide=null;S.lvl=[];S.col='main';S.msg='';if(S.on)for(const n of ['Peaking>Enable','False Color>Enable','Over Range>Enable','Monochrome','Blue Only','Red Off','Green Off','Blue Off'])delete S.V['Picture Function Settings>'+n];if(S.on)delete S.V['Function Settings>Test Pattern'];return}
 if(!S.on){S.msg='The display is in standby. Press the power button first.';return}
 const n=S.col=='main'?T.length:S.col=='list'?opts(S,cur(S)).length:rows(S).length;S.msg='';
 if(a=='menu'){if(S.col=='slide'){endSlide(S)}else if(!S.menu){S.menu=true;S.col='main';S.lvl=[];S.sel=0}else if(S.col=='list')S.col='sub';else if(S.col=='sub'){if(S.lvl.length){const l=S.lvl.pop();S.sel=Math.max(0,rows(S).findIndex(q=>q.path==l))}else{S.col='main';S.sel=0}}else S.menu=false;return}
 if(a=='reset'){if(S.col=='slide'){const q=by[S.slide],k=key(S,q.path),an=S.A&&S.A[k];if(/^Adjustment>(Contrast|Brightness|Chroma|Sharpness)$|^Adjustment>CDL.*>(Power|Saturation|Offset|Slope)$/.test(q.path)){if(an!=null)S.V[k]=an;else delete S.V[k];S.msg='Back to the '+(an!=null?'anchor point.':'factory setting.')}else S.msg='Canon names RESET only for Contrast, Brightness, Chroma, Sharpness, Power, Saturation, Offset and Slope.'}else S.msg='RESET works while a slider or a character screen is open.';return}
 if(S.col=='slide'){if(a=='press')endSlide(S);else if(a=='right'||a=='cw')nudge(S,1);else if(a=='left'||a=='ccw')nudge(S,-1);else if(a=='right10')nudge(S,10);else if(a=='left10')nudge(S,-10);return}
 if(!S.menu){S.info=1;S.msg='';return 'closed'}
 const mv=d=>{if(S.col=='main')S.tab=(S.tab+d+n)%n;else if(S.col=='list')S.li=Math.max(0,Math.min(n-1,S.li+d));else S.sel=Math.max(0,Math.min(n-1,S.sel+d))};
 if(a=='up'||a=='ccw')mv(-1);else if(a=='down'||a=='cw')mv(1);
 else if(a=='press'||a=='right'){if(S.col=='main'){S.col='sub';S.sel=0;S.lvl=[]}else if(S.col=='list'){if(a=='press'){const q=cur(S);S.col='sub';put(S,q.path,opts(S,q)[S.li])}else if(cur(S).path==AJ+'Color Temperature')ct(S)}else edit(S,cur(S))}
 else if(a=='left'){if(S.col=='main'){if(S.tab==0&&raw(S,CS+'Picture Mode>Type')=='L/R')S.msg='With L/R this key switches between the left and the right half. This copy sets the left half only.'}else act(S,'menu')}}
function ct(S){const q=cur(S),v=opts(S,q)[S.li];put(S,q.path,v);S.col='sub';edit(S,by[AJ+'Color Temperature: '+(/xy/.test(v)?'x':'Gain R/G/B')])}
function go(S,p){const q=by[p]||T.find(t=>t.path==p);if(!q||!S.on)return;S.msg='';S.slide=null;S.menu=true;S.tab=q.tab??T.indexOf(q);const s=p.split('>');S.lvl=[];for(let i=2;i<s.length;i++)S.lvl.push(s.slice(0,i).join('>'));
 if(s.length<2){S.lvl=[];S.col='main';return}S.col='sub';if(HID.test(q.n)){S.sel=rows(S).findIndex(x=>x.path==AJ+'Color Temperature');edit(S,q);return}const i=rows(S).findIndex(x=>x.path==p);S.sel=Math.max(0,i);if(i<0){S.lvl=[];S.msg=q.n+' is only in the menu with other settings: '+q.w}}
/* ---------- drawing ---------- */
const FN='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
function icon(c,i,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=c.fillStyle=col;c.lineWidth=5;const R=(a,b,w,h)=>c.strokeRect(a,b,w,h),L=(...p)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.stroke()};
 const inn=()=>{L(-22,-6,-22,-20,30,-20,30,22,-22,22,-22,8);L(-32,1,8,1);L(-4,-11,9,1,-4,13)},mon=()=>{R(-29,-24,58,37);c.fillRect(-8,13,16,8);c.fillRect(-20,21,40,5)},inf=()=>{c.beginPath();c.arc(25,14,14,0,7);c.fill();c.fillStyle='#232625';c.font='700 24px '+FN;c.textAlign='center';c.textBaseline='middle';c.fillText('i',25,15)};
 if(i==0){R(-30,-22,60,44);L(-24,-3,-10,-17);L(-24,9,2,-17);c.lineWidth=3;L(-24,2,-4,-17)}
 if(i==1)inn();if(i==2){R(-30,-22,60,44);c.fillRect(-20,-12,40,24)}
 if(i==3){c.fillRect(-29,-9,9,18);c.beginPath();c.moveTo(-16,-8);c.lineTo(-3,-18);c.lineTo(-3,18);c.lineTo(-16,8);c.fill();for(const r of [12,21]){c.beginPath();c.arc(1,0,r,-.8,.8);c.stroke()}}
 if(i==4){R(-31,-22,62,44);L(-18,-22,-18,22);L(18,-22,18,22);L(-31,-11,31,-11);L(-31,11,31,11)}
 if(i==5){R(-30,-22,60,44);L(-24,-12,-4,-12);L(6,-12,24,-12);c.lineWidth=4;for(const d of [2,11]){c.beginPath();c.moveTo(-20,d+3);c.quadraticCurveTo(-13,d-7,-7,d);c.quadraticCurveTo(-1,d+6,5,d-3);c.stroke()}}
 if(i==6){R(-30,-22,60,44);c.lineWidth=3;for(let j=-20;j<24;j+=8)L(j,-20,j+2,-6);c.beginPath();c.moveTo(-26,20);c.lineTo(-10,2);c.lineTo(-2,10);c.lineTo(12,-2);c.lineTo(26,20);c.fill()}
 if(i==7){c.beginPath();c.moveTo(-24,14);c.quadraticCurveTo(-6,-26,2,-4);c.quadraticCurveTo(8,26,24,-10);c.stroke();c.beginPath();c.moveTo(-33,16);c.lineTo(-22,2);c.lineTo(-16,18);c.fill();c.beginPath();c.moveTo(33,-16);c.lineTo(15,-13);c.lineTo(28,-1);c.fill()}
 if(i==8)mon();if(i==9){inn();inf()}if(i==10){mon();inf()}c.restore()}
const RH=75.5;
/* the menu in the size of Canon's picture: 1697 x 1267 */
function menu(c,S,hits){const o=(w,...a)=>{c.fillStyle=w;c.fillRect(...a)},t=(s,x,y,col,mw,sz=46)=>{c.fillStyle=col;c.font='500 '+sz+'px '+FN;c.textBaseline='middle';c.textAlign='left';let q=String(s);if(mw&&c.measureText(q).width>mw){while(q&&c.measureText(q).width>mw)q=q.slice(0,-1)}c.fillText(q,x,y)};
 o('#232625',0,0,1697,1267);const path=[T[S.tab].n,...S.lvl.map(p=>by[p].n.replace(' (Boost,LUT Import,...)',''))];t(path.join(' › '),268,66,'#fff',1360);
 o('#8d9190',196,96,1482,1152);o('#232625',200,110,16,1140);o('#4a4b4b',216,115,1458,1131);
 T.forEach((x,i)=>{const y=115+i*91.6,on=i==S.tab,a=on&&S.col=='main';o('#8d9190',30,y-2,154,80);o(a?'#fff':on?'#000':'#191b1b',34,y+2,on?166:146,72);icon(c,i,113,y+38,1,a?'#232625':on||S.col=='main'?'#fff':'#a9adac');hits&&hits.push([30,y,170,82,'tab:'+i])});
 const R=rows(S),ls=S.col=='list',top=S.col=='sub'||ls?Math.max(0,Math.min(S.sel-13,R.length-15)):0;for(let i=0;i<=15;i++)o('#1b1c1c',216,115+i*RH-1,1458,3);
 R.slice(top,top+15).forEach((q,j)=>{const i=j+top,y=115+j*RH,m=y+RH/2,se=i==S.sel&&S.col!='main',dim=grey(S,q)||(ls&&!se);if(se&&!ls){o('#000',216,y+2,1458,RH-3);o('#fff',204,y+2,14,RH-3);o('#fff',1664,y+2,14,RH-3)}
  if(se&&ls){c.strokeStyle='#fff';c.lineWidth=4;c.strokeRect(218,y+1,716,RH)}
  const col=dim?'#8a8d8d':'#fff';t(q.n,268,m+2,col,q.k=='sub'?1380:ls?650:680);
  if(ls)return;const v=get(S,q.path);if(q.path==AJ+'CDL/User LUT')t(get(S,q.path+'>CDL/User LUT'),1019,m+2,col,640);if(q.k=='num'){const [a,b]=range(S,q),f=v==null?0:(v-a)/(b-a);o('#000',1019,m-7,354,14);c.strokeStyle='#777';c.lineWidth=2;c.strokeRect(1019,m-7,354,14);if(v!=null){o(col,1019+(q.path==AJ+'Contrast'&&!boost(S)?Math.pow(f,.23):f)*346,m-19,7,38)}sicon(c,q,m);t(fmt(q,v),1490,m+2,col)}
  else if(q.k=='list'){let s=v==null?'–':v;if(q.path==AJ+'Color Range'&&v=='Automatic'&&auto(S))s='Automatic ('+auto(S)+')';if(!/^(Reset|Anchor|Reset All)/.test(q.n))t(s,1019,m+2,col,640)}
  else if(q.k=='text'||q.k=='info')t(v??'',1019,m+2,col,640);hits&&hits.push([216,y,1458,RH,'row:'+i])});
 if(R.length>15){const h=1131*15/R.length;o('#232625',1682,115,8,1131);o('#c9cdcc',1682,115+1131*top/R.length,8,h)}
 if(ls){const q=R[S.sel],O=opts(S,q),t0=Math.max(0,Math.min(S.li-13,O.length-15)),n=Math.min(15,O.length),y0=115;o('#4a4b4b',936,y0,720,n*RH);c.strokeStyle='#fff';c.lineWidth=4;c.strokeRect(934,y0,722,n*RH);O.slice(t0,t0+15).forEach((x,j)=>{const i=j+t0,y=y0+j*RH;o('#1b1c1c',938,y+RH-2,716,3);if(i==S.li){o('#000',936,y+2,720,RH-3);o('#fff',908,y+2,28,RH-3);o('#fff',1656,y+2,24,RH-3)}t(x,1024,y+RH/2+2,'#fff',620);hits&&hits.push([936,y,720,RH,'opt:'+i])})}}
function auto(S){const g=raw(S,AJ+'Color Gamut'),e=raw(S,AJ+'Gamma/EOTF');if(raw(S,CS+'Input Configuration')=='HDMI')return '';return pm(S)=='DCI-P3'||['DCI-P3','Cinema Gamut to DCI','DCI-P3+ to DCI'].includes(g)||['Canon Log (HDR)','Canon Log 2 (HDR)','Canon Log 3 (HDR)','S-Log2 (HDR)','S-Log3 (HDR)'].includes(e)?'Full':'Limited'}
function sicon(c,q,m){const n=q.path.slice(AJ.length),d=(x,f)=>{c.save();c.translate(x,m);f();c.restore()},disc=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(0,0,r,0,7);c.fill()},sun=(r)=>{disc(r,'#fff');c.strokeStyle='#fff';c.lineWidth=2.5;for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(r+4,0);c.lineTo(r+8,0);c.stroke()}},half=(a,b)=>{disc(15,a);c.fillStyle=b;c.beginPath();c.arc(0,0,15,-Math.PI/2,Math.PI/2);c.fill()};
 if(n=='Contrast'){d(970,()=>half('#ddd','#999'));d(1420,()=>half('#fff','#111'))}if(n=='Brightness'){d(970,()=>sun(6));d(1420,()=>sun(10))}if(n=='Chroma'){d(970,()=>disc(15,'#fff'));d(1420,()=>{for(let i=0;i<24;i++){c.fillStyle=`hsl(${i*15} 85% 62%)`;c.beginPath();c.moveTo(0,0);c.arc(0,0,15,i*.262,i*.262+.3);c.fill()}disc(5,'#fff')})}
 if(n=='Sharpness'){d(970,()=>half('#aaa','#555'));d(1420,()=>{disc(15,'#fff');c.fillStyle='#333';for(let i=-9;i<12;i+=6)c.fillRect(-12,i,24,2.5)})}}
/* slider at the bottom right of the screen, p. 21 and 22 */
function slider(c,w,h,S){const q=by[S.slide],v=raw(S,q.path),[a,b]=range(S,q),rgb=/R\/G\/B$/.test(q.n),xy=/: [xy]$/.test(q.n),W=w*.27,k=W/480,H=(rgb?190:88)*k,x=w*.98-W,y=h*.98-H;c.save();c.translate(x,y);c.scale(k,k);const h0=H/k;c.fillStyle='#000';c.fillRect(0,0,480,h0);c.fillStyle='#232625';c.fillRect(0,0,480,40);c.strokeStyle='#4a4b4b';c.lineWidth=2;c.strokeRect(0,0,480,h0);const t=(s,X,Y,al='left')=>{c.fillStyle='#fff';c.font='500 26px '+FN;c.textAlign=al;c.textBaseline='middle';c.fillText(s,X,Y)};
 t(rgb?q.n.replace(/Color Temperature: (\w+).*/,'$1'):xy?'xy':q.path==AJ+'Contrast'&&boost(S)?'Contrast [BOOST]':q.n.replace('Color Temperature: ',''),22,21);if(rgb)t('▲▼  R/G/B',462,21,'right');if(xy)t(q.n.slice(-1),462,21,'right');
 (rgb?['#e0506a','#4fae72','#4a93d8']:['']).forEach((C,i)=>{const Y=64+i*50;c.fillStyle='#000';c.strokeStyle='#777';c.lineWidth=1.5;c.strokeRect(100,Y-4,230,8);const f=v==null?0:(v-a)/(b-a);c.fillStyle='#fff';c.fillRect(98+(q.path==AJ+'Contrast'&&!boost(S)?Math.pow(f,.23):f)*230,Y-13,4,26);if(C){c.fillStyle=C;for(const X of [74,356]){c.beginPath();c.arc(X,Y,9,0,7);c.fill()}}else if(!xy){c.save();c.translate(0,Y);c.scale(.6,.6);c.translate(-846,0);sicon2(c,q);c.restore()}t(v==null?'–':fmt(q,rgb&&i==0&&v==1023&&raw(S,AJ+'Color Temperature')=='D65 Custom'&&S.V[key(S,q.path)]==null?1000:v),462,Y,'right')});c.restore()}
function sicon2(c,q){if(!/^Adjustment>(Contrast|Brightness|Chroma|Sharpness)$/.test(q.path))return;const f=(x,X)=>{};const o=c.translate.bind(c);c.translate=(x,y)=>o(x==970?970:x==1420?1440:x,y);try{sicon(c,q,0)}finally{delete c.translate}}
/* the picture: a chart of our own, so that every setting has something to work on */
const BARS=[[1,1,1],[1,1,0],[0,1,1],[0,1,0],[1,0,1],[1,0,0],[0,0,1],[0,0,0]];
function picture(c,w,h,S){const F='Picture Function Settings>',on=n=>raw(S,F+n)=='On',tp=raw(S,'Function Settings>Test Pattern');
 if(!tp||tp=='Off'){if(raw(S,CS+'Input Configuration')=='— (Not set)'){c.fillStyle='#050505';c.fillRect(0,0,w,h);return}}
 const con=Math.pow(raw(S,AJ+'Contrast')/(D.PM[pm(S)]?.Contrast||1000),.35),br=raw(S,AJ+'Brightness')/1400,ch=raw(S,AJ+'Chroma')/1000;
 const C=(r,g,b)=>{const Y=.2126*r+.7152*g+.0722*b;[r,g,b]=[r,g,b].map(v=>(Y+(v-Y)*ch)*Math.min(1.25,con)+br);if(on('Red Off'))r=0;if(on('Green Off'))g=0;if(on('Blue Off'))b=0;if(on('Blue Only'))r=g=b;if(on('Monochrome'))r=g=b=.2126*r+.7152*g+.0722*b;return 'rgb('+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v*255)))).join()+')'};
 const bars=(y,H,v)=>BARS.forEach((q,i)=>{c.fillStyle=C(...q.map(z=>z*v));c.fillRect(Math.floor(i*w/8),y,Math.ceil(w/8)+1,H)}),ramp=(y,H,f=x=>[x,x,x])=>{for(let i=0;i<128;i++){c.fillStyle=C(...f(i/127));c.fillRect(Math.floor(i*w/128),y,Math.ceil(w/128)+1,H)}},flat=v=>{c.fillStyle=C(v,v,v);c.fillRect(0,0,w,h)};
 if(tp&&tp!='Off'){if(/^White/.test(tp))flat(/940/.test(tp)?.92:1);else if(tp=='Gray')flat(.5);else if(/^Black/.test(tp))flat(0);else if(tp=='Ramp')ramp(0,h);else if(/^Color/.test(tp))bars(0,h,.75);else{flat(.03);[.0,.06,.1].forEach((v,i)=>{c.fillStyle=C(v,v,v);c.fillRect(w*(.2+i*.12),h*.2,w*.06,h*.6)});c.fillStyle=C(.9,.9,.9);c.fillRect(w*.65,h*.3,w*.15,h*.4)}}
 else{c.fillStyle=C(.1,.11,.12);c.fillRect(0,0,w,h);bars(0,h*.5,.75);ramp(h*.5,h*.14);const sk=[[.45,.32,.27],[.76,.59,.51],[.38,.48,.61],[.34,.42,.26],[.51,.5,.69],[.4,.74,.67],[.84,.49,.17],[.31,.36,.65],[.76,.35,.38],[.37,.24,.42],[.62,.73,.25],[.88,.64,.18]];sk.forEach((q,i)=>{c.fillStyle=C(...q);c.fillRect(w*(.03+i*.0795),h*.69,w*.066,h*.13)});ramp(h*.86,h*.14,x=>[.5+.5*Math.cos(6.28*x),.5+.5*Math.cos(6.28*(x-.33)),.5+.5*Math.cos(6.28*(x-.67))])}
 if(!tp||tp=='Off')marks(c,w,h,S)}
function marks(c,w,h,S){const M='Marker Settings>',pre=raw(S,M+'Marker Preset');if(pre=='Off')return;const g=p=>raw(S,M+p),k=w/4096,CO={White:'255,255,255',Red:'255,0,0',Green:'0,255,0',Blue:'0,0,255',Yellow:'255,255,0',Cyan:'0,255,255',Magenta:'255,0,255',Gray:'128,128,128'};
 const pen=m=>{const b=g(m+'>Line Brightness');c.strokeStyle=c.fillStyle=`rgba(${CO[g(m+'>Line Color')]},${{High:1,Low:.75,Half:.45}[b]})`;c.lineWidth=Math.max(1,({Thick:10,Normal:6,Thin:3})[g(m+'>Line Width')]*k)},ratio=m=>{const a=g(m+'>Aspect Ratio');return a=='Variable'?+g(m+'>Aspect Ratio (Variable)'):a.includes(':')?(([x,y])=>x/y)(a.split(':').map(Number)):1.78},fit=(r,s=1)=>{let W=w,H=w/r;if(H>h){H=h;W=h*r}return [W*s,H*s]},mask=(v,f)=>{if(v=='Off')return;c.fillStyle=v=='Black'?'#000':'rgba(128,128,128,.6)';f()};
 if(g('Aspect Marker>Enable')=='On'){const [W,H]=fit(ratio('Aspect Marker')),x=(w-W)/2,y=(h-H)/2,m=g('Aspect Marker>Mask');mask(m,()=>{c.fillRect(0,0,w,y);c.fillRect(0,h-y,w,y);c.fillRect(0,y,x,H);c.fillRect(w-x,y,x,H)});if(m=='Off'||g('Aspect Marker>Line')=='On'){pen('Aspect Marker');if(x>1)for(const X of [x,w-x]){c.beginPath();c.moveTo(X,0);c.lineTo(X,h);c.stroke()}if(y>1)for(const Y of [y,h-y]){c.beginPath();c.moveTo(0,Y);c.lineTo(w,Y);c.stroke()}}}
 for(const n of [1,2]){const m='Safety Zone Marker '+n;if(g(m+'>Enable')!='On')continue;const a=g(m+'>Area Size'),[W,H]=a=='Variable (dot)'?[g(m+'>Width (dot)')*k,g(m+'>Height (dot)')*k]:fit(ratio(m),a=='Variable (%)'?g(m+'>Rate (%)')/100:parseInt(a)/100),x=(w-W)/2,y=(h-H)/2,s=g(m+'>Shape');pen(m);if(s=='Box')c.strokeRect(x,y,W,H);else if(s=='Brackets'){const l=W*.06;for(const [X,Y,p,q] of [[x,y,1,1],[x+W,y,-1,1],[x,y+H,1,-1],[x+W,y+H,-1,-1]]){c.beginPath();c.moveTo(X+p*l,Y);c.lineTo(X,Y);c.lineTo(X,Y+q*l);c.stroke()}}else{for(const X of [x,x+W]){c.beginPath();c.moveTo(X,0);c.lineTo(X,h);c.stroke()}for(const Y of [y,y+H]){c.beginPath();c.moveTo(0,Y);c.lineTo(w,Y);c.stroke()}}}
 if(g('Area Marker>Enable')=='On'){const [x,y,W,H]=['H Position','V Position','Width (dot)','Height (dot)'].map(n=>g('Area Marker>'+n)*k),m=g('Area Marker>Mask');mask(m,()=>c.fillRect(x,y,W,H));if(m=='Off'||g('Area Marker>Line')=='On'){pen('Area Marker');c.strokeRect(x,y,W,H)}}
 if(g('Center Marker>Enable')=='On'){pen('Center Marker');const s=({Large:.07,Middle:.045,Small:.025})[g('Center Marker>Size')]*h;c.beginPath();c.moveTo(w/2-s,h/2);c.lineTo(w/2+s,h/2);c.moveTo(w/2,h/2-s);c.lineTo(w/2,h/2+s);c.stroke()}
 if(g('Grid Marker>Enable')=='On'){pen('Grid Marker');c.lineWidth=Math.max(.7,c.lineWidth*.5);const s=parseInt(g('Grid Marker>Distance'))*k;c.beginPath();for(let x=s;x<w;x+=s){c.moveTo(x,0);c.lineTo(x,h)}for(let y=s;y<h;y+=s){c.moveTo(0,y);c.lineTo(w,y)}c.stroke()}}
/* is this state pictured in the manual? */
function drawn(S){if(S.slide)return /^Adjustment>(Contrast|Brightness|Chroma|Sharpness|Color Temperature: Gain R\/G\/B)$/.test(S.slide);
 if(!S.menu)return true;if(S.tab||S.lvl.length)return false;if(rows(S).length!=14)return false;return S.col!='list'||cur(S).path==AJ+'Picture Mode'}
function box(w,h,S){const k=h*(raw(S,'System Settings>OSD Settings>OSD Size')=='Small'?.62:.84)/1267;return [w*.03,(h-1267*k)/2,k]}
function draw(c,w,h,S,hits){c.save();c.fillStyle='#030303';c.fillRect(0,0,w,h);if(S&&S.on){picture(c,w,h,S);if(!drawn(S)){c.restore();return}if(S.menu&&S.col!='slide'){const [x,y,k]=box(w,h,S),H=[];c.translate(x,y);c.scale(k,k);menu(c,S,H);if(hits)for(const [a,b,W,Q,z] of H)hits.push([x+a*k,y+b*k,W*k,Q*k,z])}else if(S.slide)slider(c,w,h,S)}c.restore()}
return {init,act,go,draw,get,raw,by,T,rows,cur,opts,range,grey,fmt,put,edit,pm,shown,HID,drawn,nudge}})();
