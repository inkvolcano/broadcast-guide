/* What the 12GM does with a signal. Rules from the manual v1.16, p. 12 to 23 and the list of conversions on p. 28 and 29. */
{
// practice signals: n name, l number of cables, k rate of each cable, W x H of the whole picture, r frames, i interlaced, lv 3G level, m pixel mapping
const U=[4096,2160],V=[3840,2160],H=[1920,1080];
window.GM_SIG={
 none:{n:'No signal',l:0},
 q3a:{n:'Four 3G Level A, 4096x2160p59.94 (SQD)',l:4,k:'3g',s:U,r:'59.94',lv:'A',m:'SQD'},
 q32:{n:'Four 3G Level A, 3840x2160p59.94 (2SI)',l:4,k:'3g',s:V,r:'59.94',lv:'A',m:'2SI'},
 q3b:{n:'Four 3G Level B-DL, 3840x2160p50 (SQD)',l:4,k:'3g',s:V,r:'50',lv:'B-DL',m:'SQD'},
 q1:{n:'Four 1.5G, 3840x2160p29.97',l:4,k:'hd',s:V,r:'29.97',m:'SQD'},
 d6:{n:'Two 6G, 3840x2160p59.94',l:2,k:'6g',s:V,r:'59.94',m:'2SI'},
 d3:{n:'Two 3G Level A, 3840x2160p29.97',l:2,k:'3g',s:V,r:'29.97',lv:'A',m:'2SI'},
 d1:{n:'Two 1.5G (Dual Link), 1920x1080p59.94',l:2,k:'hd',s:H,r:'59.94',dl:1},
 ds:{n:'Two separate 1.5G, 1920x1080p29.97',l:2,k:'hd',s:H,r:'29.97',two:1},
 s12:{n:'One 12G, 3840x2160p59.94',l:1,k:'12g',s:V,r:'59.94',m:'2SI'},
 s60:{n:'One 12G, 3840x2160p60',l:1,k:'12g',s:V,r:'60',m:'2SI'},
 s6:{n:'One 6G, 3840x2160p29.97',l:1,k:'6g',s:V,r:'29.97',m:'2SI'},
 s3a:{n:'One 3G Level A, 1920x1080p59.94',l:1,k:'3g',s:H,r:'59.94',lv:'A'},
 s3b:{n:'One 3G Level B-DL, 1920x1080p59.94',l:1,k:'3g',s:H,r:'59.94',lv:'B-DL'},
 s3d:{n:'One 3G Level B Dual Stream, two 1920x1080p29.97',l:1,k:'3g',s:H,r:'29.97',lv:'B-DS'},
 hd:{n:'One HD, 1920x1080i59.94',l:1,k:'hd',s:H,r:'59.94',i:1},
 sd:{n:'One SD, 720x480i59.94',l:1,k:'sd',s:[720,480],r:'59.94',i:1}};
const RT={sd:'270Mb/s',hd:'1.5Gb/s','3g':'3Gb/s','6g':'6Gb/s','12g':'12Gb/s'},COL={sd:'green',hd:'red','3g':'amber','6g':'purple','12g':'blue'},low=r=>+r<=30,NO='------';
const std=(o,s=o.s)=>s[0]+'x'+s[1]+(o.psf?'PsF':o.i?'i':'p')+o.r,lvn=l=>l=='B-DS'?'Level B-DS':l?'Level '+l:'';
const FR={'60':'59.94','59.94':'60','30':'29.97','29.97':'30'};
window.GM=class{
 constructor(){this.reset()}
 fields(){return GM_TABS.flatMap(t=>t.f||[])}
 fac(){return Object.fromEntries(this.fields().map(f=>[f.k,f.o[0]]))}
 reset(){this.v=this.fac();this.src='q3a';this.late=0;this.hdr=0;this.name='12GM';this.preset=null;this.up='';this.opened=this.faced=0;this.calc()}
 set(k,x){this.v[k]=x;this.calc()}
 calc(){const v=this.v,S=GM_SIG[this.src],R=this.R={S,note:[],err:'',use:[],outs:[]},fail=t=>{R.err=t};
  // each input on its own; four cables of 4K carry a picture of half the width and height, two cables of 1080p60 the same raster
  R.link=S.l==4?S.s.map(x=>x/2):S.s;
  let c=v.in;if(c=='Auto'){if(!S.l){R.in=NO;return fail('There is no signal on the inputs.')}
   if(S.two){R.in=NO;return fail('These are two separate pictures. The manual does not say what Auto does with them. Set Input SDI to Dual Stream (SDI 1-2) to join them.')}
   c=S.l==4?GM_IN[7]:S.l==2?(S.k=='hd'?GM_IN[5]:GM_IN[6]):S.lv=='B-DS'?GM_IN[11]:GM_IN[1]}
  R.in=c;let o=null;const uhd=S.s&&S.s[1]>1080;
  if(!S.l)return fail('There is no signal on the inputs.');
  if(/^Single/.test(c)){const i=+c.match(/SDI (\d)/)[1];R.use=[i-1];if(i>S.l)return fail(`There is no signal on SDI IN ${i}.`);
   if(S.lv=='B-DS')return fail('This signal holds two pictures. Choose Data Stream A, B or A+B.');
   o={...S,s:R.link,n1:1};if(S.l==4){o.m='';R.note.push('The unit now uses only one of the four cables.')}else if(S.l==2&&uhd)return fail('One cable is half of this picture. Use the Dual Link choice.');else if(S.dl)return fail('One cable is half of this picture. Use the Dual Link choice.')}
  else if(/^Quad/.test(c)){R.use=[0,1,2,3];if(S.l!=4)return fail('Quad Link needs four matching signals.');o={...S}}
  else if(/^Dual Link 1/.test(c)){R.use=[0,1];if(!S.dl)return fail('This choice needs a Dual Link signal of 1.5G on SDI 1 and SDI 2.');o={...S}}
  else if(/^Dual Link 3/.test(c)){R.use=[0,1];if(!(S.l==2&&uhd))return fail('This choice needs a Dual Link signal of 3G or 6G on SDI 1 and SDI 2.');o={...S}}
  else if(/^Dual Stream/.test(c)){R.use=[0,1];if(!S.two)return fail('Dual Stream needs two separate HD signals on SDI 1 and SDI 2.');o={...S,pair:1}}
  else{R.use=[0];if(S.lv!='B-DS')return fail('Data Stream needs a 3G Level B Dual Stream signal on SDI 1.');o={...S,pair:/A\+B/.test(c)?1:0,lv:''};if(!o.pair){o.k='hd';R.note.push(`Only picture ${c[12]} goes on.`)}}
  // mapping of the input, only a choice with four 3G cables
  R.im=!uhd||!o.m?'':S.l==4&&S.k=='3g'?(v.im=='Auto'?S.m:v.im):S.m;if(R.im&&S.l==4&&S.k=='3g'&&R.im!=S.m)R.note.push(`This signal is ${S.m}, but the unit now reads it as ${R.im}.`);
  if(v.im!='Auto'&&!(S.l==4&&S.k=='3g'))R.note.push('Input Mapping counts only for 4K over four 3G cables.');
  R.vf=v.vf=='Auto'?(o.i?'Interlaced':'Progressive'):v.vf;if(!o.i&&R.vf=='Interlaced'){R.bad=1;R.note.push('A progressive signal is read as interlaced. That gives an invalid picture on the output.')}if(o.i&&R.vf=='PsF')o={...o,i:0,psf:1};
  if(S.l==4&&this.late&&/^Quad/.test(c))R.note.push('SDI IN 1 is late: the links are more than 400 ns apart. Look at the Timing tab.');
  // ---- output
  if(v.fr!='Off'){const w=/\./.test(o.r)?'Integer':'Fractional';if(v.fr==w&&FR[o.r]&&(w=='Integer'||FR[o.r].includes('.')))o.r=FR[o.r];else R.note.push(o.r=='50'?'50 has no matching frame rate, so nothing changes.':`The frame rate is already ${v.fr=='Integer'?'a whole number':'fractional'}, so nothing changes.`)}
  if(v.ps=='On'){if(!o.i&&!o.psf&&low(o.r))o.psf=1;else R.note.push('P to PsF works only with progressive video at low frame rates.')}
  const big=o.s[1]>1080,fast=!low(o.r)&&!o.i;let n;const w=v.out=='Auto'?0:/Single/.test(v.out)?1:/Dual/.test(v.out)?2:4;
  if(o.pair){const joined=S.two?w<2:w==1;n=joined?1:2;R.lk=joined?'3g':'hd';R.lv=joined?'B-DS':'';R.pair=1}
  else if(big){n=w||(o.l>1?1:4);R.lk=n==1?(fast?'12g':'6g'):n==2?(fast?'6g':'3g'):fast?'3g':'hd'}
  else if(fast&&o.s[1]==1080){n=w||1;R.lk=n==1?'3g':'hd';if(n==4)return fail('A picture of 1080p does not fit Quad Link. The manual says only “if possible”.')}
  else{n=w||1;R.lk=o.k=='3g'&&low(o.r)?'hd':o.k;if(n>1)return fail(`This signal needs one cable. The manual does not say what ${v.out} does with it.`)}
  R.n=n;R.o=o;
  // 3G level
  if(R.lk=='3g'&&!R.pair){if(v.m3=='Auto'){R.lv=(this.src=='s12'||this.src=='s60')&&n==4||S.dl?'A':n==1&&!big&&o.lv=='A'?'B-DL':'?';if(R.lv=='?')R.note.push('The manual does not say which 3G level Auto gives here. Choose one in 3G-SDI Mode.')}else R.lv=/A$/.test(v.m3)?'A':big&&n==2?'B-DS':'B-DL'}
  else if(v.m3!='Auto')R.note.push('3G-SDI Mode counts only when a 3G signal goes out.');
  // output mapping
  if(big){const ch=n==4&&R.lk=='3g';R.om=ch?(v.om=='Auto'?(R.im=='2SI'?'SQD':'2SI'):v.om):R.lk=='hd'?'SQD':'2SI';if(!ch&&v.om!='Auto'&&v.om!=R.om)R.note.push(`This output is always ${R.om}, whatever Output Mapping says.`)}else R.om='';
  const da=v.da=='On'&&n<4;if(v.da=='On'&&n==4)R.note.push('DA Function does nothing with four outputs.');R.da=da;R.outs=da?[0,1,2,3]:[0,1,2,3].slice(0,n);if(da&&n==2)R.note.push('Outputs 3 and 4 are copies of 1 and 2.');if(da&&n==1)R.note.push('All four outputs carry the same signal.');
  R.ob=v.ob=='Auto'?(v.ib=='Auto'?'10Bit':v.ib.replace(' ','')):v.ob.replace(' ','');
  R.hr=v.sdr=='Auto'?(this.hdr?'PQ':'SDR'):v.sdr;R.cl=v.clm=='Auto'?(this.hdr?'BT.2020':'BT.709'):v.clm;R.ok=1}
 lights(){const L={pw:'green'};for(let i=0;i<4;i++)L['s'+(i+1)]=i<this.R.S.l?COL[this.R.S.k]:'off';return {L}}
 get ibd(){return this.v.ib=='Auto'?'10Bit':this.v.ib.replace(' ','')}
 // text next to a setting: [text, b automatic | k own choice | r cannot work]
 val(f){const v=this.v,R=this.R,x=v[f.k],C=t=>[t,x=='Auto'?'b':'k'],sig=R.S.l;
  if(f.k=='in')return R.err&&!R.o&&x!='Auto'?[x,'r']:R.in==NO?[NO,'r']:C(R.in);if(f.k=='np'||f.k=='un')return [NO,'b'];if(!sig)return [NO,'r'];
  if(f.k=='im')return [R.im||NO,x=='Auto'||!R.im?'b':'k'];if(f.k=='vf')return R.vf?[R.vf,R.bad?'r':x=='Auto'?'b':'k']:[NO,'r'];if(f.k=='ib')return C(this.ibd+'\n(SMPTE)');
  if(f.k=='da')return [x,x=='On'?'k':'b'];if(f.k=='ps')return [x,x=='On'?'k':'b'];if(!R.ok)return [NO,'r'];
  if(f.k=='out')return C(this.outn());if(f.k=='om')return [R.om||NO,x=='Auto'?'b':'k'];if(f.k=='m3')return R.lk=='3g'?C(R.lv=='?'?NO:lvn(R.lv)):[NO,'b'];if(f.k=='ob')return C(R.ob+'\n(SMPTE)');if(f.k=='sdr')return C(R.hr);if(f.k=='clm')return C(R.cl);return null}
 outn(){const n=this.R.n;return n==1?'Single Link (SDI 1)':n==2?'Dual Link (SDI 1-2)':'Quad Link (SDI 1-4)'}
 hdrIn(){return this.hdr?'PQ / BT.2020':'SDR / BT.709'}
 // rows of the two detail tabs
 detail(d){const R=this.R,S=R.S;return [0,1,2,3].map(i=>{if(d=='IN'){if(i>=S.l)return ['No signal'];return [R.use.includes(i)?'Selected':'Disabled',std(S,R.link),RT[S.k],S.m||NO,lvn(S.lv)||NO,'YCbCr 4:2:2',this.ibd,'SMPTE',this.hdrIn()]}
  if(!R.ok||!R.outs.includes(i))return ['Disabled'];const o=R.o,s=R.n==4?o.s.map(x=>x/2):o.s;return ['Enabled',std(o,s),RT[R.lk],R.om||NO,R.lk=='3g'&&R.lv!='?'?lvn(R.lv):NO,'YCbCr 4:2:2',R.ob,'SMPTE',R.hr+' / '+R.cl]})}
 // difference to SDI 1; the late example has the numbers of figure 11
 timing(){const n=this.R.S.l;return [0,1,2,3].map(i=>i>=n||n<2?null:this.late&&n==4&&i?[-61,-61,-60][i-1]:0)}
 get red(){return this.late&&this.R.S.l==4}
 out(){const R=this.R;if(!R.ok)return R.err;const o=R.o,q=std(o)+(R.pair?', two pictures':'');return `${R.n==1?'SDI OUT 1 sends':R.n==2?'SDI OUT 1 and 2 send':'The four outputs send'} ${q} over ${['','one cable','two cables','','four cables'][R.n]} of ${{sd:'270 Mb',hd:'1.5G','3g':'3G','6g':'6G','12g':'12G'}[R.lk]}${R.lk=='3g'&&R.lv!='?'?` (${lvn(R.lv)})`:''}.`}
 // text in the picture: [x, y, anchor, text, colour]
 labels(){const R=this.R,S=R.S,L=[],A=(x,a,y,t,c='b')=>L.push([x,y,a,t,c]),Y=[111,164,217,270];for(let i=0;i<4;i++){const u=R.use.includes(i)&&i<S.l;A(243,'end',Y[i],u?'Selected':'Disabled',u?'b':'r');const e=R.ok&&R.outs.includes(i);A(686,'start',Y[i],e?'Enabled':'Disabled',e?'b':'k')}
  if(this.red)A(92,'middle',145,'Review Timing','r');const a=k=>this.v[k]=='Auto'?'b':'k';
  if(!S.l||R.in==NO)A(86,'middle',175,NO,'r');else{const bad=!R.ok&&!R.o;A(86,'middle',175,R.in,bad?'r':a('in'));A(86,'middle',195,std(S));A(86,'middle',212,(S.l>1?S.l+'x ':'')+RT[S.k]);A(86,'middle',230,'YCbCr 4:2:2 '+this.ibd,a('ib'));A(86,'middle',246,'(SMPTE)');if(S.lv)A(86,'middle',273,lvn(S.lv));A(86,'middle',293,this.hdrIn());if(R.im)A(86,'middle',316,R.im,a('im'));A(12,'start',373,'Audio: PCM')}
  if(!R.ok){A(860,'middle',175,NO,'r');return L}
  A(860,'middle',175,this.outn(),a('out'));A(860,'middle',195,std(R.o),R.bad?'r':this.v.fr=='Off'&&this.v.ps=='Off'?'b':'k');A(860,'middle',213,(R.n>1?R.n+'x ':'')+RT[R.lk]);A(860,'middle',230,'YCbCr 4:2:2 '+R.ob,a('ob'));A(860,'middle',246,'(SMPTE)');if(R.lk=='3g'&&R.lv!='?')A(860,'middle',273,lvn(R.lv),a('m3'));A(860,'middle',296,R.hr+' / '+R.cl,a('sdr')=='k'||a('clm')=='k'?'k':'b');if(R.om)A(860,'middle',316,R.om,a('om'));A(712,'start',370,'Audio: PCM');return L}
};
// the unit in the window, positions from figure 6 (window 952 wide). AJA's logo is left out
const LC={off:'#8b8d91',green:'#19e319',red:'#ff5a1f',amber:'#ffb300',purple:'#a04dff',blue:'#2f6bff'},esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const bnc='<rect width="8" height="38" y="-19" rx="2" fill="#d9d6c8"/><rect x="8" y="-15" width="12" height="30" fill="#cfccbd"/><rect x="20" y="-14" width="35" height="28" rx="2" fill="#efecdf"/><circle cx="42" cy="0" r="3.4" fill="none" stroke="#6b685e"/>',pwr='<path d="M0-19L9-15V15L0 19Z" fill="#33363b"/><rect x="9" y="-11" width="14" height="22" fill="#26292d"/><rect x="23" y="-13" width="12" height="26" rx="2" fill="#33363b"/>';
window.GM_DRAW=S=>{const L=S.lights().L,C={b:'#0a08c4',k:'#111',r:'#c4161c'},Y=[140,193,246,298],tx=(x,y,t,z=15,a='start')=>`<text x="${x}" y="${y+5.5}" font-size="${z}" text-anchor="${a}">${t}</text>`,ar=(x,y)=>`<path d="M${x-9} ${y-7}V${y+7}L${x+10} ${y}Z"/>`;
 return `<svg viewBox="-8 36 968 419" role="img" aria-label="Picture of the 12GM with the signals next to its connectors"><defs><radialGradient id="cs"><stop offset="0" stop-color="#c6c8cb"/><stop offset="1" stop-color="#94969a"/></radialGradient></defs><g stroke="#0006" stroke-width=".8">${Y.map(y=>`<g transform="translate(289 ${y-2}) scale(-1 1)">${bnc}</g><g transform="translate(642 ${y-2})">${bnc}</g>`).join('')}<g transform="translate(289 363) scale(-1 1)">${pwr}</g></g>
<rect x="288.5" y="101" width="354" height="311" rx="4" fill="url(#cs)" stroke="#26282b" stroke-width="2"/><path d="M290 109h351M290 404h351" stroke="#eef0f2" stroke-width="2.4"/>
<g fill="#fff" font-weight="700">${Y.map((y,i)=>ar(311,y)+ar(622,y)+tx(325,y,'SDI IN '+(i+1))+tx(303,y+22,'LOCK')+tx(610,y,'SDI OUT '+(i+1),15,'end')).join('')}${tx(591,360,'USB',13)}${tx(465,325,'12GM',26,'middle')}${tx(465,347,'12G-SDI MUX/DEMUX',14.5,'middle')}</g>
${Y.map((y,i)=>`<ellipse cx="355" cy="${y+22}" rx="4.8" ry="5.8" fill="${LC[L['s'+(i+1)]]}" stroke="#0008"/>`).join('')}
<g font-size="15">${S.labels().map(([x,y,a,t,c])=>`<text x="${x}" y="${y+5.5}" fill="${C[c]}" text-anchor="${a}">${esc(t)}</text>`).join('')}<text x="465" y="449" text-anchor="middle" fill="#111">Version: 1.16&#160; Sn: K0344813</text></g></svg>`};
}
