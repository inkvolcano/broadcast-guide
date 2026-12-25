/* DashBoard settings of the SHC-8932-F and the SFC-6901, as text for ross-og-shared/ogdb.js. Every row comes from the menu tables in the manual of that card; the page number is behind the @. */
const OGCARDS={};
{
const {ONLY,G,R,A,perm,reset,hard,up,bank,prod}=OGC,sum=(...a)=>a.filter(Boolean).join('\n');
const sfpHw=(p,tx)=>[1,2].map(n=>`== SFP ${n}
SFP ${n} Vendor | ro | only | The maker of the fiber module in this port. | @${p}
SFP ${n} P/N | ro | only | The part number of the module. | @${p}
SFP ${n} Status | ro | sfp${n} | Shows if the card can use the module. | OK: supported, with a good signal; Not Present: no module in the port (yellow); Unsupported: the card does not support this module (red) | @${p}
Temperature ${n} | ro | only | Temperature inside the module, in Celsius. | @${p}
Rx Power ${n} | ro | only | Light that comes in, in dBm. Can be 3 dBm off. | @${p}${tx?`
Tx Power ${n} | ro | only | Light that goes out, in dBm. | @${p}
Wavelength ${n} | ro | only | The color of the light, in nm. | Not Applicable: the module is not a CWDM type | @${p}`:''}`).join('\n');
const board=p=>`Rear Module | ro | only | The rear module that the card sees. | @${p}`;
/* ---------------- SHC-8932-F */
{const F=[['none','No signal'],['12G','2160p/50, single link 12G'],['3G','1080p/50, 3G'],['bad','A format that the card does not support']],H=[1,2],src=n=>[`SDI ${n}`,`SFP ${n}A`,`SFP ${n}B`],key=s=>s.replace(' ','').toLowerCase();
OGCARDS['SHC-8932-F']={id:'SHC-8932-F',name:'SHC-8932-F',skin:'new',x:{b1:0,b2:0},
 sig:H.flatMap(n=>src(n).map(s=>({k:key(s),n:'Signal on '+s,o:F,d:s[4]=='A'?'none':'12G'}))),
 st:sum(`#sig Signal @37,38 What comes in, and what goes to the HDMI outputs.`,...H.map(n=>`== Input ${n} Status
${src(n).map(s=>`${s} | ro | i${key(s)} | Signal on this connector. | Incompatible Video: there is a signal, but in a wrong format or with an error (yellow); No Signal: nothing comes in (red) | @37`).join('\n')}
Primary Input ${n} | ro | pr${n} | The main input of HDMI ${n}. | @37
Backup Input ${n} | ro | bk${n} | The backup input of HDMI ${n}. | @37
Active Input ${n} | ro | ac${n} | The input that is in use now. | @38
Active Input Status ${n} | ro | as${n} | State of the input in use. | OK: no errors; CRC Errors: faults in the signal (yellow); Unsupported Format: the card cannot use this format (yellow); No Signal: nothing comes in, or the frame rate does not match (red) | @38
Active Input Format ${n} | ro | af${n} | Video format of the input in use. | N/A: no usable signal | @38
Audio Status ${n} | ro | only | Which groups of audio are in the signal. A p behind the number means present, an x means missing. | @38
== HDMI ${n} Output
2SI Mode ${n} | ro | si${n} | The choice from the Configuration tab. | @38
Output Format ${n} | ro | of${n} | Video format on the HDMI connector. | @38
Audio Channel Map ${n} | ro | am${n} | Where the audio channels go, as set on the Configuration tab. | @38
--`),prod(38,'',board(38)),hard(39),bank(39),up(39),sfpHw(39)),
 ct:sum(...H.map(n=>`#h${n} Configuration: HDMI ${n} @40,41,42 Everything for the connector HDMI OUT ${n}. In DashBoard this is the lower tab HDMI ${n}.
== HDMI ${n} Video Config
Primary Input | sel ${src(n).map((s,i)=>s+(i?'':'~')).join(', ')} | pri${n} | The main input for this HDMI output. | @25,40
Backup Input | sel ${src(n).map((s,i)=>s+(i==2?'~':'')).join(', ')} | bak${n} | The input that takes over. It cannot be the same as the main one. | @25,26,40
2SI Mode | sel Off*, Sub Image 1, Sub Image 2, Sub Image 3, Sub Image 4 | tsi${n} | Shows one of the four 1080p pictures inside a 2160p signal. | Off: the whole picture goes out; Sub Image 1: only the first of the four; Sub Image 2: only the second; Sub Image 3: only the third; Sub Image 4: only the fourth | @27,28,40
Loss Of Input Fail Over | tog On, Off~ | lof${n} | Takes the backup input when the main one is lost. | On: the card changes by itself; Off: it does not change | @26,40
Force Fail Over | tog Normal~, Forced | ff${n} | Changes to the backup input by hand. | Normal: changes only when the main input is lost; Forced: the backup input is in use now | @26,40
Auto Return | tog On, Off~ | ar${n} | What happens when the main input is good again. | On: the card goes back to it by itself; Off: it stays on the backup | @26,40
== HDMI ${n} Audio Config
Source Channel Selection | tog Ch 1 - 8~, Ch 9 - 16 | ag${n} | The group of eight audio channels that goes to HDMI. You cannot mix the two groups. | Ch 1 - 8: the first eight; Ch 9 - 16: the last eight | @29,40
|| Pair 1 | Pair 2 | Pair 3 | Pair 4
Audio Channel Pair | sel Ch 1 & 2, Ch 3 & 4, Ch 5 & 6, Ch 7 & 8 | ${[1,2,3,4].map(i=>`p${n}${i}`).join(',')} | Which channels of the group go to this pair. Channels that are not in the signal give silence. | @29,41
--
== HDR Static Meta Data Info Frame
HDR Enable | chk ? | hdr${n} | Lets you change the HDR information that goes out over HDMI. | On: the settings below work; Off: the video passes without changes | @31,41
ST352 EOTF | ro | re${n} | The brightness curve in use. | @41
ST352 Colorimetry | ro | rc${n} | The color space in use. | @41
ST352 Bit Range | ro | rb${n} | The bit range in use. | @41
Bit Range | tog ST.352 BIT RANGE (AUTO)~, Full Range, Limited Range | br${n} | The range of the video levels. | ST.352 BIT RANGE (AUTO): follows the information in the SDI signal; Full Range: for a signal outside 4 to 1019; Limited Range: for a signal within the TV levels, 64 to 940 | @32,41
EOTF | tog ST.352 EOTF (Auto)~, SDR, HDR, ST 2084 -PQ, HLG BT.2100-0 | eo${n} | The curve that turns the signal into light. | ST.352 EOTF (Auto): follows the information in the SDI signal; SDR: standard dynamic range; HDR: high dynamic range; ST 2084 -PQ: the PQ curve; HLG BT.2100-0: the HLG curve | @31,32,41
Colorimetry | tog ST.352 Colorimetry (Auto)~, BT.709, BT.2020 | co${n} | The color space of the output. | ST.352 Colorimetry (Auto): follows the information in the SDI signal; BT.709: for HD; BT.2020: the wide color space of UHD | @31,41
== Display Mastering Colorimetry
Mastering values | tog Auto Fill~, Custom | dm${n} | Where the color values of the master display come from. | Auto Fill: they follow the choice at Colorimetry; Custom: you fill them in yourself | @32,41,42
|| Red | Green | Blue | White
X | num 0.0001..0.7400 0.0001 | ${['r','g','b','w'].map(c=>`x${c}${n}`).join(',')} | The X value of this color, in the color chart. | @33,42
Y | num 0.0001..0.8400 0.0001 | ${['r','g','b','w'].map(c=>`y${c}${n}`).join(',')} | The Y value of this color, in the color chart. | @33,42
--
== Display Mastering Luminance
MIN Luminance | num 0.0001..5 0.0001 | mi${n} | The darkest level of the master display, in nits. | @33,42
MAX Luminance | num 5..10000 1 | ma${n} | The brightest level of the master display, in nits. | @33,42
== Display Mastering Light Level
MAX CLL | txt | cll${n} | The brightest single pixel in the program, in nits. | @33,42
MAX FALL | txt | fal${n} | The highest average brightness of a whole picture, in nits. | @33,42`),
 `#al Alarms @42,43 Which problems count as an alarm.`,...H.map(n=>`== Input ${n} Status
${src(n).map(s=>`${s} | ro | a${key(s)} | Signal on this connector. | OK: a good signal; Alarm Suppressed: the card does not watch it; Unsupported Format: the card cannot use it (yellow); Incompatible Video: it does not fit the output format (yellow); Not time to Ref: it does not fit the reference (yellow); No Signal: nothing comes in, or the frame rate is wrong (red) | @42,43`).join('\n')}
${src(n).map(s=>`${s} Alarm Enable | chk* | e${key(s)} | Warns when this input is lost or has a wrong format. | On: the card gives the alarm; Off: no alarm for this input | @43`).join('\n')}
Active Input ${n} Status | ro | ac${n} | The input that is in use now. | @43
Active Input ${n} Alarm Enable | chk* | eac${n} | The alarm for the input in use. | On: the card gives the alarm; Off: no alarm | @43
SFP ${n} Status | ro | sfp${n} | Shows if there is a fault with the fiber module. | @43
SFP ${n} Hardware Alarm Enable | chk* | ehw${n} | Warns when the fiber module is not supported or has a fault. | On: the card gives the alarm; Off: no alarm | @43
--`),`#set Settings @44 Lock the settings, or go back to the factory values.`,perm(44),reset(44)),
 lock(S,k){const n=k.slice(-1),b=k.slice(0,-1);if(/^(br|eo|co|dm|x.|y.|mi|ma|cll|fal)$/.test(b)&&/[12]/.test(n)){if(!S.c['hdr'+n])return true;return /^[xy][rgbw]$/.test(b)&&S.c['dm'+n]!='Custom'}return false},
 lockText:S=>S.c.perm=='Locked'?'The settings are locked. Set Edit Permission to Unlocked first.':'Turn on HDR Enable first. For the X and Y values, also choose Custom.',
 calc(S){const c=S.c,s=S.s,v={only:ONLY},leds={pwr:G},say=[],bad=x=>x=='none'?['err','No Signal']:x=='bad'?['warn','Incompatible Video']:null;let al=null;const worse=x=>{if(x&&x[0]!='ok'&&(!al||x[0]=='err'))al=x};
  for(const n of H){const L=src(n),st=k=>s[key(k)],ok=k=>!bad(st(k));let p=c['pri'+n],b=c['bak'+n];if(p==b)say.push(`HDMI ${n}: Primary Input and Backup Input are the same. The manual does not allow that. Choose another input.`);
   for(const k of L){const q=key(k),e=bad(st(k)),use=k==p||k==b;v['i'+q]=use?e||['ok',st(k)]:['ok','Not selected as primary'];const on=c['e'+q];v['a'+q]=!on||!use?['ok','Alarm Suppressed']:st(k)=='bad'?['warn','Unsupported Format']:e||['ok','OK'];if(on&&use)worse(v['a'+q])}
   const x='b'+n;if(c['ff'+n]=='Forced')S.x[x]=2;else{if(S.x[x]==2)S.x[x]=0;if(c['lof'+n]=='Off')S.x[x]=0;else if(!ok(p)&&ok(b))S.x[x]=1;else if(S.x[x]&&ok(p)&&c['ar'+n]=='On')S.x[x]=0}
   const a=S.x[x]?b:p,f=st(a),si=c['tsi'+n];v['pr'+n]=p;v['bk'+n]=b;v['ac'+n]=a;v['as'+n]=f=='none'?['err','No Signal']:f=='bad'?['warn','Unsupported Format']:['ok','OK'];if(c['eac'+n])worse(v['as'+n]);v['af'+n]=f=='12G'?'SL12G 2160p/50':f=='3G'?'3G 1080p/50':'N/A';v['si'+n]=si;v['of'+n]=f=='none'||f=='bad'?'':si!='Off'?(f=='12G'?'3G 1080p/50':''):v['af'+n];
   if(S.x[x]==1)say.push(`HDMI ${n} runs on the backup input ${b}.${ok(p)&&c['ar'+n]=='Off'?` ${p} is good again, but Auto Return is off. So the card stays on the backup.`:''}`);if(si!='Off'&&f=='3G')say.push(`HDMI ${n}: 2SI Mode needs a 2160p signal.`);
   v['am'+n]=c['ag'+n]=='Ch 1 - 8'?`[ ${[1,2,3,4].map(i=>c['p'+n+i].slice(3).replace(' & ',',')).join(' | ')} ]`:ONLY;const au=(k,t)=>!c['hdr'+n]||/auto/i.test(c[k+n])?ONLY:c[k+n];v['re'+n]=au('eo');v['rc'+n]=au('co');v['rb'+n]=au('br');
   v['sfp'+n]=['ok','OK'];const col=q=>q=='none'?undefined:q=='bad'?R:G;leds['led'+n]=col(s['sdi'+n]);leds['led'+(n*2+1)]=col(s[`sfp${n}a`]);leds['led'+(n*2+2)]=col(s[`sfp${n}b`])}
  if(al)leds.pwr=R;return {v,leds,al,say}},
 onReset(S){for(const n of H)[1,2,3,4].forEach(i=>S.c['p'+n+i]=`Ch ${i*2-1} & ${i*2}`)}};
{const c=OGCARDS["SHC-8932-F"];
/* the four pairs start straight through, as in the picture on page 29 */
c.start=S=>c.onReset(S)}}
/* ---------------- SFC-6901 */
{const SD=[1,2,3,4].map(n=>'SDI '+n),SF=['SFP 1A','SFP 1B','SFP 2A','SFP 2B'],P=[...SD,...SF],key=s=>s.replace(' ','').toLowerCase(),FS=[['3G','3G'],['12G','12G'],['none','No signal'],['bad','A format that the card does not support']],all=P.map((p,i)=>i?p:p+'~').join(', ');
const GM=['Bypass Gearbox~','DEMUX SL 6G -> QL 1.5G','DEMUX SL 12G -> QL 3G','MUX QL 1.5G -> SL 6G','MUX QL 3G -> SL 12G'];
const MOD=[['2R','Two receivers (2R)'],['2T','Two transmitters (2T)'],['no','No module']];
const stT='Signal Not Locked: there is a signal, but the frame rate does not match (red); No Signal: nothing usable comes in (red)';
const port=(p,i)=>{const k=key(p),q=i%4&&i!=0?'&':'',f=i>3;return [`${p} >> IO Mode | ${f?'ro':'sel Input, Output'} | io${k} | ${f?'Direction of this fiber port. The card reads it from the module, you cannot change it.':'Makes this SDI connector an input or an output. Only with Bypass Gearbox.'} | Input: a signal comes in here; Output: a signal goes out here${f?'; Disabled: there is no module in the port':''} | @43,44,54`,
 `${q}${p} >> Output Source | sel ${P.join(', ')} | so${k} | The input that goes to this output. | @44,54`,`${q}${p} >> Status | ro | s${k} | The signal on this port. | Incompatible Video: a wrong format, or a fault (yellow); ${stT} | @54,55`,
 `${q}${p} >> Failover Source | sel ${P.join(', ')} | fs${k} | The backup input for this output. | @45,46,55`,
 `${q}${p} >> Failover Status | ro | ft${k} | Tells what the backup function does. | Failover Armed: ready to take over; Failover Source is Output: the main signal was lost, the backup is in use; Forced to Failover Source: somebody pressed Force; Failover Disabled: Failover Auto Return is off; Failover Input is Invalid: the backup has no good signal; Invalid: Failover Port Same as Source: the backup is the same as the main signal; Only Allowed on Output Ports: this port is an input | @47,55`,
 `${q}${p} >> Failover Control | btn Force | frc:${k} | Force uses the backup now. | @46,55`,`${q}${p} >> Reset | btn Reset | frs:${k} | Reset goes back to the main signal. | @46,55`]};
OGCARDS['SFC-6901']={id:'SFC-6901',name:'SFC-6901',skin:'new',x:{},
 sig:[{k:'m1',n:'Module in SFP 1',o:MOD},{k:'m2',n:'Module in SFP 2',o:MOD},...SF.map(p=>({k:key(p),n:'Fiber into '+p,o:FS})),...SD.map(p=>({k:key(p),n:'Signal at '+p+' as input',o:FS}))],
 st:sum(`#sig Signal @51,52 The signal on every port.
|| Status`,...P.map(p=>`${p} | ro | s${key(p)} | The signal on this port. | Alarm Suppressed: the card does not watch this port; Unsupported Format: the card cannot use the format (yellow); Not time to Ref: the signal does not fit the reference (yellow); ${stT} | @51,52`),prod(52,'',board(52)),hard(53),bank(53),up(53),sfpHw(53,1)),
 ct:sum(`#cfg Configuration @54,55 Gearbox, direction of the ports and backup signals.
Gearbox Mode | sel ${GM.join(', ')} | gm | Joins four signals into one, or splits one into four. | Bypass Gearbox: the gearbox is not used, and you choose the direction of the SDI ports; DEMUX SL 6G -> QL 1.5G: one 6G signal on SFP 1A becomes four HD signals on SDI 1 to 4; DEMUX SL 12G -> QL 3G: one 12G signal on SFP 1A becomes four 3G signals on SDI 1 to 4; MUX QL 1.5G -> SL 6G: four HD signals on SDI 1 to 4 become one 6G signal on SFP 1B; MUX QL 3G -> SL 12G: four 3G signals on SDI 1 to 4 become one 12G signal on SFP 1B | @41,42,54
Gearbox Status | ro | gs | Shows if the gearbox works. | Gearbox DEMUX OK: splitting works; Gearbox MUX OK: joining works; Gearbox Passthru OK: the gearbox is not used, the signals are good | @54
Failover Auto Return | chk ? | far | Lets an output take a backup input, and go back by itself. | On: the backup takes over when the main signal is lost, and the main one comes back when it is stable; Off: no backup | @45,54
|| IO Mode | Output Source | Status | Failover Source | Failover Status | Failover Control | Failover Control`,...P.flatMap(port),
 `#al Alarms @56 Which problems count as an alarm.
SFP 1 Hardware Alarm Enable | chk* | eh1 | The manual describes it as a warning for a lost input or a wrong format. | On: the card gives the alarm; Off: no alarm | @56
SFP 2 Hardware Alarm Enable | chk* | eh2 | The manual describes it as a warning for a lost input or a wrong format. | On: the card gives the alarm; Off: no alarm | @56
Gearbox Alarm Enable | chk* | egb | The alarm of the gearbox. | On: the card reports it when Gearbox Mode is on Bypass; Off: no alarm | @56
== Alarm > Port`,...P.map(p=>`${p} | chk* | e${key(p)} | Warns when the signal on this port is lost or has a wrong format. | On: the card gives the alarm; Off: no alarm for this port | @56`),
 `#set Settings @56 Lock the settings, or go back to the factory values.`,perm(56),reset(56)),
 acts:{frc(S,k){S.x['f'+k]=1;return 'Force: this output now uses its Failover Source. The card goes back when the main signal is stable, or press Reset.'},frs(S,k){S.x['f'+k]=0;return 'Reset: this output uses its Output Source again.'}},
 map(S){/* the factory routing depends on the modules, tables 7 and 8 */const c=S.c;SD.forEach((p,i)=>{const k=key(p),m=S.s[i<2?'m1':'m2'];c['io'+k]=m=='2R'?'Output':'Input';c['so'+k]=SF[i];c['fs'+k]=SF[i^1]});SF.forEach((p,i)=>{const k=key(p);c['so'+k]=SD[i];c['fs'+k]=SD[i^1]})},
 lock(S,k){if(/^fr[cs]:/.test(k))return !!S.x['i'+k.slice(4)];const g=S.c.gm!='Bypass Gearbox';return g&&/^(io|so)/.test(k)&&!/:/.test(k)},
 lockText:S=>S.c.perm=='Locked'?'The settings are locked. Set Edit Permission to Unlocked first.':'The gearbox chooses the inputs and outputs. Set Gearbox Mode to Bypass Gearbox to choose them yourself.',
 calc(S){const c=S.c,s=S.s,v={only:ONLY},ro={},say=[],leds={pwr:G},g=c.gm,de=g.startsWith('DEMUX'),mu=g.startsWith('MUX'),io={},sig={};let al=null;const dir=m=>m=='2R'?'Input':m=='2T'?'Output':'Disabled';
  SF.forEach((p,i)=>io[p]=dir(s[i<2?'m1':'m2']));SD.forEach(p=>io[p]=de?'Output':mu?'Input':c['io'+key(p)]);
  const inp=p=>io[p]=='Input'?s[key(p)]:'none',good=x=>x!='none'&&x!='bad',src=p=>de&&p[1]=='D'?'SFP 1A':mu&&p=='SFP 1B'?'SDI 1':c['so'+key(p)];
  for(const p of P){const k=key(p),o=io[p]=='Output';ro['io'+k]=p[1]=='F'?io[p]:null;if(!o){sig[p]=io[p]=='Disabled'?'none':inp(p);ro['so'+k]=io[p]=='Disabled'?'Disabled':p;ro['fs'+k]='Disabled';v['ft'+k]=p[1]=='F'?'Disabled':'Only Allowed on Output Ports';S.x['f'+k]=0;S.x['i'+k]=1;continue}S.x['i'+k]=0;
   if(mu){ro['fs'+k]='Disabled';ro['so'+k]=p=='SFP 1B'?'SDI 1 to 4':'Disabled'}if(de&&p[1]=='D')ro['so'+k]='SFP 1A';
   const a=src(p),b=c['fs'+k],ga=good(inp(a)),gb=good(inp(b));let use=a,t='Failover Armed';if(b==a)t='Invalid: Failover Port Same as Source';else if(S.x['f'+k]){use=b;t='Forced to Failover Source'}else if(!c.far)t='Failover Disabled';else if(io[b]!='Input'||!gb)t='Failover Input is Invalid';else if(!ga){use=b;t='Failover Source is Output'}
   v['ft'+k]=mu?'Failover Disabled':t;sig[p]=inp(use)}
  let gt=['ok','Gearbox Passthru OK'];if(de){const x=sig['SDI 1'],w=g.includes('12G')?'12G':'6G';if(io['SFP 1A']!='Input'||!good(x)){SD.forEach(p=>sig[p]='none');gt=['err','No Signal'];say.push('DEMUX takes its signal from SFP 1A. That needs a module with receivers in SFP 1, and a signal on the fiber.')}else{gt=['ok','Gearbox DEMUX OK'];SD.forEach(p=>sig[p]=w=='12G'?'3G':'1.5G');if(x!='12G')say.push('In this copy the fiber carries '+x+'. A real DEMUX needs a '+w+' signal.')}}
  if(mu){const w=g.includes('12G')?'12G':'6G',n=SD.filter(p=>good(inp(p)));if(io['SFP 1B']!='Output'||!n.length){sig['SFP 1B']='none';gt=['err','No Signal'];say.push('MUX sends its signal to SFP 1B. That needs a module with transmitters in SFP 1, and signals on the SDI inputs.')}else{sig['SFP 1B']=w;gt=['ok','Gearbox MUX OK'];if(n.length<4)say.push('Not all four SDI inputs have a signal. Page 23 lists what comes out at the other side.')}for(const p of ['SFP 1A','SFP 2A','SFP 2B'])if(io[p]=='Output')sig[p]='none'}
  if(g=='Bypass Gearbox'&&SD.some((p,i)=>io[p]=='Output'&&io[SF[i]]=='Output'&&src(p)==SF[i]))say.push('This routing does not fit the modules. Factory Defaults on the Settings tab makes a routing that does.');
  v.gs=gt;P.forEach((p,i)=>{const k=key(p),x=sig[p],un=io[p]=='Disabled',on=c['e'+k];v['s'+k]=un?['off','Disabled']:!on&&!good(x)?['ok','Alarm Suppressed']:x=='none'?['err','No Signal']:x=='bad'?['warn','Incompatible Video']:['ok',x];if(on&&!un&&!good(x)&&(!al||x=='none'))al=v['s'+k];leds['led'+(i+1)]=un?undefined:good(x)?G:R});
  for(const n of [1,2])v['sfp'+n]=s['m'+n]=='no'?['warn','Not Present']:['ok','OK'];if(al)leds.pwr=R;return {v,ro,leds,al,say}}};
const c=OGCARDS['SFC-6901'];c.onReset=c.start=S=>c.map(S)}
}
