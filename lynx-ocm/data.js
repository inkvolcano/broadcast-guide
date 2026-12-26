/* yellobrik OCM 1841, 1842, 1843, 1844, 1891, 1892 and 1800: passive CWDM multiplexers. Drawn with LXBox (LXSlab). Pages: 1, 2 = quick reference; 101.. = datasheet */
const LX=(()=>{
const {cc}=LXH;
const DUST='Keep the dust plug in an opening that you do not use.';
const all=(a,n)=>Array.from({length:n},(_,i)=>a+20*i);
const M=m=>{const P=m.qr?[1,2,101]:[101],nm=m.nm,n=nm.length,big=m.kind=='r';
 const port=i=>({id:'p'+i,no:m.first+i,nm:nm[i]});
 const c=[cc('com','Common connector',big?'COM':'COM','The one fiber to the other end. All channels run through it together, in both directions if you want.',P,{spec:[['Connector','LC/PC, single-mode'],['Return loss','more than 45 dB'],['Input power','500 mW at most']],use:DUST,k:'multiplexed main link fiber'}),
  ...(m.upg?[cc('upg','Upgrade connector','UPG',m.upg,P,{spec:[['Connector','LC/PC, single-mode'],['Loss','1.35 dB normally, 2.7 dB at most']],use:DUST,k:'expansion cascade more channels'})]:[]),
  ...nm.map((w,i)=>cc('p'+i,`Channel ${m.first+i}, ${w} nm`,String(w),`Only light of ${w} nm gets through here. It can be an input or an output, depending on what you connect.`,P,{spec:[['Connector','LC/PC, single-mode'],['Loss',m.loss],['Loss to the next channel','more than 30 dB']],use:DUST,k:'cwdm wavelength port'})),
  ...(m.nc?[{id:'nc',n:'Opening without a name',g:'c',label:'no print',what:'The front prints no name at this half of the first connector, and the papers do not describe it.',p:m.qr?1:101}]:[]),
  {id:'mount',n:big?'Mounting ears':'Threaded studs and slots',g:'b',what:big?'For a 19-inch rack. You can move the ears, so that the front is level with the rack or set back.':'The maker shows the module in the rack tray RFR 1018. The papers do not explain each hole and stud.',p:big?[1,2,101]:m.qr?[2,101]:101,k:'rack fix screw'},
  LXC.label(m.qr?1:101),LXC.front(m.qr?1:101),LXC.case(m.size,m.wt,m.qr?[1,101]:101,{what:'Yellow metal case. Nothing inside needs power.',spec:[['Size with connectors',m.size],['Weight',m.wt],['Power','none']]})];
 const w=nm.join(', ');
 return{id:m.id,n:m.n,intro:m.intro,doc:{qr:m.qr,qn:m.qn,ds:m.ds},zoom:big?3.6:m.kind=='w'?1.7:1.15,brik:{top:m.top,W:m.W,H:m.H},
  build:k=>LXSlab(k,m.slab),views:{all:{n:'Overview',az:-18,el:38,d:big?92:m.kind=='w'?48:33,t:[0,-.3,0]},top:{n:'Top',az:0,el:88,d:big?88:m.kind=='w'?46:34},in:{n:'Left side',az:-90,el:8,d:big?48:28},out:{n:'Right side',az:90,el:8,d:big?48:28},fr:{n:'Long side',az:0,el:6,d:big?86:m.kind=='w'?42:26},...(big?{}:{bk:{n:'Back',az:180,el:6,d:m.kind=='w'?42:26}})},
  c,tasks:[
   T('Send many signals over one fiber','combine, multiplexer, mux, cwdm',P,['com',...nm.map((_,i)=>'p'+i)],null,'Connect each optical transmitter to the channel with its own wavelength. Another wavelength does not get through.','Connect COM to COM of the same kind of module at the other end with one single-mode fiber.','At the other end, take each signal from the channel with the same wavelength.'),
   T('Send in both directions over one fiber','bidirectional, return, demux, demultiplexer',P,['com','p0'],null,'Connect a transmitter to a channel at one end and a receiver to the same channel at the other end.','Do it the other way round on another channel. Any mix works, and there is nothing to set.'),
   ...(m.up?[m.up]:[]),
   T('Find the channel for a wavelength','which port, nm, transmitter',P,nm.map((_,i)=>'p'+i),null,`This module has ${n} channels: ${w} nm.`,'Look up the wavelength of your fiber transmitter and use the connector with the same number.'),
   big?T('Mount the module in a rack','19 inch, half height unit',[1,2,101],['mount'],null,'Set the ears so that the front is level with the rack or set back.','Fix the module in the 19-inch rack. It takes half a height unit and needs no tray.'):T('Mount the module in a rack','19 inch, tray, RFR 1018',m.qr?[2,101]:101,['mount','case'],null,m.kind=='w'?'Put the module in the tray RFR 1018, which takes half a height unit. Two of these modules fit side by side.':'Put the module in the tray RFR 1018, which takes half a height unit. All four modules OCM 1841 to 1844 fit side by side.'),
   T('Work out the loss','optical budget, db, insertion loss',P,['com'],null,`Count ${m.lossT} for each time the light goes through a channel.`,...(m.upg?['Count the same for light that goes through UPG.']:[]))],
  unsure:[...(m.un||[]),'The names of the maker on the top and the front are written in a plain font.','The underside is not shown in any picture.'],gaps:m.gaps||[]}};
const LOSS='1.35 dB normally, 2.7 dB at most',LT='1.35 dB normally and 2.7 dB at most';
// OCM 184x: front 100 mm wide
const small=(id,nm,oth)=>{const n='OCM '+id.slice(3);return M({id,n,top:'ocm184x',nm,first:1,W:100,H:19,size:'100 × 130 × 19 mm',wt:'140 g',loss:LOSS,lossT:LT,ds:'2025/01/OCM184x-rev09.pdf',
 intro:`Puts four signals from ${nm[0]} to ${nm[3]} nm on one fiber, or takes them apart again. It needs no power.`,
 upg:'Lets the other wavelengths through to another module, '+oth+'. With all four modules you get 16 channels.',
 up:T('Add more channels','16 channels, expand, cascade, second module',101,['upg','com'],null,`Connect UPG of this module to COM of another one, ${oth}.`,'Do the same at the other end, with the same modules.'),
 slab:{top:'ocm184x',name:n,W:100,H:19,y0:9.5,dark:'l',lh:2.9,lx:5.8,ly:3.3,hw:11.6,
  ports:[[27.9,'COM','UPG','com','upg'],[50,''+nm[0],''+nm[1],'p0','p1'],[72.1,''+nm[2],''+nm[3],'p2','p3']],
  print:(R,t,B,Y)=>{R(83.6,1.5,13,16);t(n,14.3,9.5,2.6,B,{up:1,m:15});t(n,85.9,9.5,2.6,Y,{up:1,m:15})},
  F0:[['stud','mount',8.3,9.8],['stud','mount',91.8,9.8]],
  L:[['key','mount',110-12,9.5,{d:-1}],['key','mount',110-90.8,9.5,{d:-1}],['hole','mount',110-27.4,9.5,{r:1.5}],['hole','mount',110-81.5,9.5,{r:1.5}]],
  B:[['keys','mount',50,8.6,{w:36.4,h:4.6,r:3.2,c:[-18.2,-8.2,8.2,18.2]}]]},
 un:['The front print was placed from slanted pictures. The holes in the left side and the slot in the back too.','The right side: no picture shows it well.'],
 gaps:['The datasheet has no quick reference next to it. It says that UPG goes to "other OCM 189x modules" in one line, and to the other 4 channel modules in the text.']})};
const wide=(id,first,o)=>{const n='OCM '+id.slice(3),nm=all(first==1?1270:1450,9),l=first==1,C=l?[49.4,73.2,97,120.8,144.9,168.8]:[30.6,54.5,78.2,102.3,126,149.8];
 const ports=C.map((c,i)=>{if(!i)return[c,'COM','','com','nc'];const a=2*(i-1),b=a+1;return[c,''+nm[a],b<9?''+nm[b]:'UPG','p'+a,b<9?'p'+b:'upg',''+(first+a),b<9?''+(first+b):'']});
 return M({id,n,kind:'w',top:id,nm,first,nc:1,W:199,H:18.2,size:'199 × 130 × 19 mm',wt:'230 g',loss:LOSS,lossT:LT,qr:'2025/01/'+id.toUpperCase()+'_QuickRef-R05.pdf',qn:'R05',ds:'2025/01/'+id.toUpperCase()+'-rev08.pdf',
 intro:`Puts nine signals from ${nm[0]} to ${nm[8]} nm on one fiber, or takes them apart again. It needs no power.`,
 upg:`Lets the other wavelengths through to the ${o}. With both modules you get 18 channels.`,
 up:T('Go from 9 to 18 channels','expand, cascade, second module',[2,101],['upg','com'],null,`Connect UPG of this module to the ${o}. The quick reference shows how.`,'Do the same at the other end.'),
 slab:{top:id,fx:9.4,name:n,W:199,H:18.2,y0:8.2,dark:l?'l':'r',lh:2.6,ly:3.9,sy:15.8,
  ports,print:(R,t,B,Y,x,q)=>{const a=l?19.9:163.6,s=l?180:13.7;R(a,3.5,15.3,13);R(a+.5,6.6,14.3,6.5,Y);t(n,a+7.65,5.1,2.4,Y,{m:14});t('CWDM',a+7.65,8.5,2,B);t('MUX / DEMUX',a+7.65,11.2,1.7,B,{w:400,m:12.5});BrikWord(x,'y',(a+1.5)*q,13.6*q,12.3*q,12.3*.205*q,1);R(s,2.7,5.1,14);t('LYNX',s+2.6,9.7,3.4,Y,{up:1,w:900})},
  F0:[['stud','mount',9.2,9],['stud','mount',189.2,9]],
  B:[['keys','mount',199-54.8,6.5,{w:27,h:4.8,r:3.3,c:[-13.5,13.5]}],['keys','mount',199-144.3,6.5,{w:27,h:4.8,r:3.3,c:[-13.5,13.5]}]]},
 un:['The short sides: no picture shows them.'],gaps:['The papers do not describe the half of the first connector that has no name.']})};
const N18=all(1270,18);
return{title:'yellobrik OCM 1841, 1842, 1843, 1844, 1891, 1892 and 1800',example:'1470 nm',modelNote:'All connectors are in the front.',
intro:'Passive boxes that put 4, 9 or 18 fiber signals on one fiber, each with its own colour of light (CWDM). Choose your model at the top.',
models:[
small('ocm1841',all(1270,4),'an OCM 1842, 1843 or 1844'),small('ocm1842',all(1350,4),'an OCM 1841, 1843 or 1844'),small('ocm1843',all(1470,4),'an OCM 1841, 1842 or 1844'),small('ocm1844',all(1550,4),'an OCM 1841, 1842 or 1843'),
wide('ocm1891',1,'OCM 1892'),wide('ocm1892',10,'OCM 1891'),
M({id:'ocm1800',n:'OCM 1800',kind:'r',top:'ocm1800',nm:N18,first:1,nc:1,W:440,H:21.8,size:'482 × 153 × 21.8 mm',wt:'763 g',loss:'1.35 dB normally, less than 3 dB',lossT:'1.35 dB normally and less than 3 dB',qr:'2025/08/OCM1800_QR_R01.pdf',qn:'R01',ds:'2025/08/OCM1800_DS_rev02.pdf',
 intro:'Puts 18 signals from 1270 to 1610 nm on one fiber, or takes them apart again. It fits in a 19-inch rack and needs no power.',
 up:T('Split the channels over two places','two locations, OCM 1891, OCM 1892',2,['com'],null,'Connect COM of the OCM 1800 to COM of an OCM 1891 at the first place. It takes out channels 1 to 9.','Connect UPG of the OCM 1891 to COM of an OCM 1892 at the second place, for channels 10 to 18.'),
 slab:{top:'ocm1800',name:'OCM 1800',W:440,D:136,H:21.8,y0:10,dark:'r',lh:2.3,ly:3.4,lx:5.6,sx:9.6,sy:18.6,sh:2.4,hw:11.6,
  ports:[[144.7,'COM','','com','nc'],...Array.from({length:9},(_,i)=>[174.5+29.67*i,''+N18[2*i],''+N18[2*i+1],'p'+2*i,'p'+(2*i+1),''+(2*i+1),''+(2*i+2)])],
  print:(R,t,B,Y,x,q)=>{R(3,1.5,104,18.8);BrikWord(x,'y',15*q,5.6*q,54*q,54*.205*q,1);t('OCM 1800',88,5.8,4.6,Y,{w:900,m:31});t('18 Channel CWDM',88,11.2,3.2,Y,{w:400,m:31});t('Passive Mux / Demux',88,15.2,3.2,Y,{w:400,m:31});
   x.strokeStyle=B;x.lineWidth=.35*q;x.strokeRect(111*q,5*q,23*q,11.5*q);x.beginPath();x.moveTo(116*q,7*q);x.lineTo(112.4*q,14.6*q);x.lineTo(119.6*q,14.6*q);x.closePath();x.stroke();for(let i=0;i<16;i++){const a=i*Math.PI/8;x.beginPath();x.moveTo(116*q,12*q);x.lineTo((116+Math.cos(a)*1.7)*q,(12+Math.sin(a)*1.7)*q);x.stroke()}t('WARNING',127,7.6,2.4,B,{m:12});t('CLASS 1',127,10.8,2,B);t('Laser Product',127,13.8,1.8,B,{w:400,m:12})},
  F0:[['screw','case',8,10.9,{r:2}],['screw','case',221,10.9,{r:1.8}],['screw','case',434,10.9,{r:2}]],ears:1,lid:[[24,6.5],[219.2,6.5],[414.8,6.5],[7.6,128],[220,128],[432.4,128]]},
 un:['The number and place of the holes in the ears come from a slanted picture.','The back: no picture shows it.'],
 gaps:['The quick reference gives a height of 8.6 inch; the 21.8 mm next to it is 0.86 inch.','The papers do not describe the half of the first connector that has no name.']})]}})();
