/* Older ATEM switchers: Production Studio 4K, Broadcast Studio 4K, Television Studio HD, Pro HD and Pro 4K.
   Pages refer to the December 2024 manual (Production and Broadcast Studio) and the June 2020 manual (Television Studio); PDF page = printed page. */
{
const URL='https://documents.blackmagicdesign.com/UserManuals/',MP={name:'ATEM Production Studio manual (PDF)',date:'December 2024',size:'2,835 pages in 13 languages',url:URL+'ATEM_Production_Studio_Switchers_Manual.pdf',offset:0},
 MT={name:'ATEM Television Studio Pro manual (PDF)',date:'June 2020',size:'2,323 pages in 11 languages',url:URL+'ATEM_Television_Studio_Switchers_Manual.pdf',offset:0};
const G=[{id:'src',n:'Source buttons',zoom:7},{id:'aux',n:'Aux buttons and LCD',zoom:7},{id:'mix',n:'Program and preview',zoom:9},{id:'trans',n:'Transitions',zoom:8},{id:'keys',n:'Keyers and fade to black',zoom:8},{id:'audio',n:'Audio',zoom:8},{id:'cam',n:'Camera control and talkback',zoom:7},{id:'menu',n:'LCD, knob and menu buttons',zoom:7},
 {id:'rv',n:'Rear: video',zoom:7},{id:'ra',n:'Rear: audio and talkback',zoom:7},{id:'rd',n:'Rear: power, control and sync',zoom:7}];
const no=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v));
const mat={},M=(k,c)=>mat[c]??=new k.T.MeshLambertMaterial({color:new k.T.Color(c).convertSRGBToLinear()});
/* a picture of our own for the screens */
const shot=(label,wide)=>(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#2f7fc4');s.addColorStop(.62,'#cfe6ee');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#ffd977';g.beginPath();g.arc(w*.7,h*.4,h*.1,0,7);g.fill();for(const [c,y,a] of [['#5d8a62',.66,.09],['#3a6546',.78,.07]]){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let i=0;i<=40;i++)g.lineTo(i/40*w,h*(y+a*Math.sin(i*.27+y*20)));g.lineTo(w,h);g.fill()}
 if(label){g.fillStyle='#f0f2f1';g.fillRect(0,0,w,h*.24);g.fillStyle='#14181a';g.font=`600 ${h*.15}px "Barlow Semi Condensed",Arial`;g.textBaseline='middle';g.fillText('♫ '+label,w*.06,h*.125);g.fillStyle='rgba(10,12,13,.75)';g.fillRect(w*.8,h*.3,w*.15,h*.64);for(const x of [.82,.885])for(let i=0;i<18;i++){g.fillStyle=i>13?'#e8a53a':'#2fc64a';g.fillRect(w*x,h*(.9-i*.032),w*.045,h*.022)}}};
const lifted=R=>(f,...a)=>{const h=R[f](...a);h.position.z+=R.lift;return h},note=(e,x,y,t,h=1.55,al)=>e('lab',x,y,t,h,al);
const brace=(R,x0,x1,y,t,h=1.55)=>{const n=R.g.children.length;R.brace(x0,x1,y,t,h,2.5+t.length*.58);for(const c of R.g.children.slice(n))c.position.z+=R.lift};
const xl=(A,R,e,id,x,y,male,s,o=33)=>{e('xlr',id,x,y,3,{round:1,male}).children[0].scale.multiplyScalar(s);for(const i of [-1,1])R.mm(null,A.screw(2.3),x+i*o/R.s*.3,y+i*o/R.s*.3).position.z+=R.lift};

/* ================= Production Studio 4K and Broadcast Studio 4K =================
   Positions: the maker's photos of front, rear and side; 1986 drawing units = 482.6 mm (19 inch). */
const K=482.6/1986;
const rack=o=>(k,A)=>{
 const P=A.pal,T=k.T,H=o.h*K,sag=o.sag,D=o.dep,C=M(k,o.front||'#353d40'),E=M(k,'#262c2e'),B=M(k,'#2c2e2f'),L=M(k,'#4a4d4e'),R0=(H*H/4+sag*sag)/(2*sag),bow=y=>Math.sqrt(R0*R0-y*y)-(R0-sag),X=u=>(u-993)*K,Y=v=>H/2-v*K;
 /* bowed front in four pieces around the LCD opening */
 const [lx0,lx1,ly0,ly1]=o.lcd,patch=(x0,x1,a,b)=>{const v=[],ix=[],n=20;for(let i=0;i<=n;i++){const y=a+(b-a)*i/n;for(const x of [x0,x1])v.push(x,y+H/2,bow(y));if(i<n){const q=i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);
   const nn=[];for(let i=0;i<=n;i++){const y=a+(b-a)*i/n;for(let j=0;j<2;j++)nn.push(0,y/R0,Math.sqrt(1-y*y/R0/R0))}g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));A.add(k.mesh(g,C))};
 const w=216.3,h2=H/2-.05;patch(-w,X(lx0),-h2,h2);patch(X(lx1),w,-h2,h2);patch(X(lx0),X(lx1),Y(ly0),h2);patch(X(lx0),X(lx1),-h2,Y(ly1));
 for(const i of [-1,1]){const pts=[];for(let j=0;j<=20;j++){const y=-h2+2*h2*j/20;pts.push(new T.Vector2(bow(y),y+H/2))}const g=new T.ShapeGeometry(new T.Shape(pts));g.rotateY(-Math.PI/2);const m=E.clone();m.side=2;const s=k.mesh(g,m);A.add(s,i*w,0,0);A.add(A.ear(i,w-.5,H,[H-26*K,(o.h>200?27:25)*K],3.4,E),0,0,-3.4)}
 for(const y of [H-.35,.35])A.add(A.bx(w*2,.7,3.4,E),0,y,-1.7);A.add(A.bx(w*2,H-1.2,1.6,P.dark),0,H/2,-2.4);
 /* case */
 const W=212.9;A.add(A.bx(W*2,H-1,D-3.4,B),0,H/2,-3.4-(D-3.4)/2);A.add(A.bx(W*2+.5,.5,D-3.6,L),0,H-.9,-3.4-(D-3.4)/2);
 for(const i of [-1,1]){const put=A.wall(i,W,0),d=v=>v-sag,Z=i>0?o:o.left||{screws:[],vents:[]};for(const [a,b] of Z.screws){put(A.screw(3.2,P.dark),d(a),H-b,.1);put(A.bx(2.4,.6,.2,P.pit),d(a),H-b,1.8);put(A.bx(.6,2.4,.2,P.pit),d(a),H-b,1.8)}
  for(const v of Z.vents){const hw=(v[1]-v[0])/2,hh=(v[3]-v[2])/2;put(A.hexes(-hw,hw,-hh,hh,{p:v[4],r:v[4]*(v[6]||.38),pm:P.dark,pale:v[5]?(x,y)=>v[5](x,y):undefined}),d((v[0]+v[1])/2),H-(v[2]+v[3])/2,.05)}}
 /* front controls stand square on the bowed surface */
 const F=A.sheet([0,0],[H,0],{ox:993,oy:H/K,mm:K}),on=(h,v,z=0)=>{const y=Y(v);h.position.z=(bow(y)+z)*A.U;h.rotation.x=-Math.asin(y/R0);return h};
 const cap=M(k,'#4c585c'),key=(id,x,y,t,lit)=>{const q=new T.Group;q.add(A.rb(13.6,9.9,.25,1.7,P.pit,.05));q.add(A.rb(12.9,9.2,2,1.4,lit?A.glow('#ffffff'):cap,.55));if(t){const l=k.text(t,{h:t.includes('\n')?1.45:t.length>3?1.7:1.9,color:'#182124'});l.position.z=2.08;q.add(l)}on(F.mm(id,q,x,y,{press:1,zoom:5}),y)};
 for(const [x,col] of o.keys)col.forEach(([id,t,l],j)=>key(id,x,o.rows[j],t,l));
 const zl=Math.min(bow(Y(ly0)),bow(Y(ly1)))-.6;F.mm(null,A.bx((lx1-lx0)*K+1,(ly1-ly0)*K+1,.4,P.pit),(lx0+lx1)/2,(ly0+ly1)/2).position.z=(zl-.9)*A.U;
 F.lcd('lcd',(lx0+lx1)/2,(ly0+ly1)/2,lx1-lx0-8,ly1-ly0-8,o.big?1100:700,shot('',o.big),{bare:1}).position.z=(zl-.5)*A.U;
 {on(F.lab(153,o.h/2,'ATEM '+o.name,4.9,'left','#f6f8f7'),o.h/2,.12)}
 if(o.tag){F.lab(55,o.h/2+8,'12G',3.4,null,'#f0a13a').position.z=.2*A.U;F.lab(55,o.h/2+27,'SDI',2.2,null,'#f0a13a').position.z=.2*A.U}
 /* rear */
 const R=A.sheet([0,-D],[H,-D],{ox:993,oy:H/K,mm:K,rear:1});R.lift=1.1*A.U;R.mm(null,A.rb(W*2-.6,H-1.4,.8,.8,P.black,.2),993,o.h/2);R.mm(null,A.rb(W*2-3,H-4,1,.8,B,.2),993,o.h/2);const e=lifted(R);o.rear(k,A,R,e)};
/* 1 M/E: two rows of connectors. XLR and RCA block shared by the one-unit models */
const audio1=(A,R,e,y)=>{note(e,1413,y-63,'STEREO IN');e('rca','rca',1413,y-32,'#e9eceb');e('rca','rca',1413,y+27,'#c3282d');note(e,1440,y-32,'L');note(e,1440,y+27,'R');[1508,1602].forEach((x,i)=>{xl(A,R,e,'xin',x,y,0,.88);note(e,x,y+53,'CH '+(i+1))});[1697,1792].forEach((x,i)=>{xl(A,R,e,'xout',x,y,1,.88);note(e,x,y+53,'CH '+(i+1))});brace(R,1393,1647,y+68,'ANALOG AUDIO IN');brace(R,1654,1836,y+68,'ANALOG AUDIO OUT')};
const hd=(e,id,x,y)=>e('hdmi',id,x,y,{rot:Math.PI/2});
const rearPS=(k,A,R,e)=>{e('iec','iec',203,90,{fuse:1});e('led',null,276,145,'#22282a',1.6);e('rj','ctl',328,50);note(e,326,83,'CONTROL');e('usbb','usb',328,122);note(e,326,151,'USB 2.0');
 [396,458,519,581].forEach((x,i)=>{hd(e,'hin',x,110);note(e,x,61,'IN '+(i+1))});brace(R,384,594,162,'HDMI INPUTS');[643,716,789,862].forEach((x,i)=>{e('bnc','sin',x,122);note(e,x,73,'IN '+(i+5))});brace(R,612,894,162,'SDI INPUTS');
 e('bnc','ref',936,122);note(e,936,73,'REF IN');e('bnc','auxo',1008,122);note(e,1008,73,'AUX 1');e('bnc','pgmhd',1082,122);note(e,1082,73,'HD');e('bnc','pgm',1155,122);hd(e,'pgmh',1218,110);brace(R,1051,1233,162,'PROGRAM OUTPUTS');
 e('bnc','mv',1283,122);note(e,1283,73,'HD');hd(e,'mvh',1349,110);note(e,1351,63,'HD');brace(R,1252,1363,162,'MULTI-VIEW',1.4);audio1(A,R,e,97)};
const rear1=(k,A,R,e)=>{const a=49,b=122,n=(x,y,t)=>note(e,x-38,y-27,t);e('iec','iec',197,90,{fuse:1});e('rj','ctl',312,50);note(e,318,84,'SWITCHER CONTROL',1.5);e('usbb','usb',301,125);note(e,301,155,'USB 2.0');hd(e,'hin',412,110);note(e,410,155,'HDMI IN');note(e,385,93,'1');
 [477,550,624,698,770].forEach((x,i)=>{e('bnc','sin',x,a);n(x,a,String(2*i+1));e('bnc','sin',x,b);n(x,b,String(2*i+2))});brace(R,446,801,164,'SDI INPUTS');e('bnc','ref',844,b);note(e,844,164,'REF IN');
 e('bnc','auxo',917,a);n(917,a,'1');e('bnc','auxo',917,b);n(917,b,'2');e('bnc','auxo',991,a);n(991,a,'3');note(e,917,164,'AUX 1-3');e('bnc','pvwo',991,b);note(e,991,164,'PREVIEW');
 e('bnc','pgm',1064,a);n(1064,a,'1');e('bnc','pgm',1064,b);n(1064,b,'2');e('bnc','pgmhd',1137,b);n(1137,b,'HD');hd(e,'pgmh',1203,110);note(e,1178,93,'4');brace(R,1034,1223,164,'PROGRAM OUTPUTS');
 note(e,1280,19,'REMOTE');e('db','remote',1280,49);e('bnc','mv',1280,b);note(e,1246,93,'HD');hd(e,'mvh',1351,110);note(e,1322,93,'HD');brace(R,1252,1367,164,'MULTI-VIEW',1.4);audio1(A,R,e,96)};
const rear2=four=>(k,A,R,e)=>{const dy=four?-3:0,a=(four?222:229),b=(four?297:303),ln=four?336:346,n=(x,y,t)=>note(e,x-32,y-30,t,1.4);
 e('iec','iec',211,93+dy,{fuse:1});e('iec','iec',347,93+dy,{fuse:1});e('db','remote',514,(four?117:134));note(e,514,(four?150:167),'REMOTE');for(const x of [428,445])e('led',null,x,156+dy,'#161a1b',2);
 const y=four?92:107;[[664,'tci','TIMECODE'],[758,'xin','CH 1'],[853,'xin','CH 2'],[1696,'tbi','IN']].forEach(([x,i,t])=>{xl(A,R,e,i,x,y,0,.88);note(e,x,y+57,t)});[[1171,'tco','TIMECODE'],[1266,'mon','MONITOR CH 1'],[1360,'mon','MONITOR CH 2'],[1455,'xout','CH 1'],[1550,'xout','CH 2'],[1792,'tbo','OUT']].forEach(([x,i,t])=>{xl(A,R,e,i,x,y,1,.88);note(e,x,y+57,t,1.4)});
 note(e,941,y-62,'STEREO IN');e('rca','rca',941,y-33,'#e9eceb');e('rca','rca',941,y+26,'#c3282d');note(e,968,y-33,'L');note(e,968,y+26,'R');brace(R,716,962,y+69,'ANALOG AUDIO IN');brace(R,1223,1595,y+69,'ANALOG AUDIO OUT');brace(R,1648,1835,y+69,'TALKBACK');
 e('rj','ctl',183,four?213:230);note(e,183,four?247:264,'CONTROL');e('usbb','usb',183,four?287:305);note(e,183,four?321:339,'USB 2.0');if(!four){hd(e,'hin',314,293);note(e,316,339,'HDMI IN');note(e,290,274,'1')}
 for(let i=0;i<10;i++){const x=393+73.7*i;e('bnc','sin',x,a);n(x,a,String(2*i+1));e('bnc','sin',x,b);n(x,b,String(2*i+2))}brace(R,364,1088,ln,'SDI INPUTS');e('bnc','ref',1129,b);note(e,1129,ln,'REF IN');
 [1202,1276,1349].forEach((x,i)=>{e('bnc','auxo',x,a);n(x,a,String(2*i+1));e('bnc','auxo',x,b);n(x,b,String(2*i+2))});brace(R,1173,1380,ln,'AUX OUTPUTS');e('bnc','pvwo',1422,b);note(e,1422,ln,'M/E 1 PVW',1.4);
 e('bnc','pgm2',1496,a);note(e,1452,a-33,'M/E 2',1.4);e('bnc','pgmhd',1496,b);n(1496,b,'HD');e('bnc','pgm',1570,a);n(1570,a,'1');e('bnc','pgm',1570,b);n(1570,b,'2');brace(R,1465,four?1597:1645,ln,'PROGRAM OUTPUTS',four?1.3:1.55);
 e('bnc','mv',1696,a);n(1696,a,four?'1':'HD 1');e('bnc','mv',1696,b);n(1696,b,four?'2':'HD 2');if(four)note(e,1696,ln,'MULTI-VIEW');else{hd(e,'pgmh',1631,293);hd(e,'mvh',1761,293);hd(e,'mvh',1822,293);note(e,1733,272,'HD 1',1.3);note(e,1795,272,'HD 2',1.3);brace(R,1664,1835,ln,'MULTI-VIEW')}};

/* front keys: columns from left to right */
const c=(...t)=>t.map(s=>{const l=s[0]=='!';if(l)s=s.slice(1);const [i,...r]=s.split(':');return [i,r.join(':'),l]});
const ONE={h:180,dep:219.9-3,sag:4,rows:[41,90,139],lcd:[1417,1611,17,161]};
const kPS=[[960,c('num:1','num:2','num:3')],[1024,c('num:4','num:5','num:6')],[1087,c('num:7','num:8','bb:BLK')],[1151,c('col:COL 1','mp:MP 1','mp:MP 2')],[1214,c('!col:COL 2','mpk:MP 1\nKEY','mpk:MP 2\nKEY')],[1277,c('cf:CLEAN\nFEED 1','cf:CLEAN\nFEED 2','mask:KEY\nMASK')],[1340,c('bb:BARS','pv:PVW','pv:PGM')]];
const k1=[[821,c('num:1','num:2','num:3')],[884,c('num:4','num:5','num:6')],[948,c('num:7','!num:8','num:9')],[1011,c('num:10','blank:','bb:BLK')],[1075,c('col:COL 1','mp:MP 1','mp:MP 2')],[1138,c('col:COL 2','mpk:MP 1\nKEY','mpk:MP 2\nKEY')],[1201,c('cf:CLEAN\nFEED 1','cf:CLEAN\nFEED 2','mask:KEY\nMASK')],[1264,c('bb:BARS','pv:PVW','pv:PGM')],[1340,c('!aux:1','aux:2','aux:3')]];
const k2=f=>[[688,c(...[1,2,3,4,5,6].map(i=>'num:'+i))],[751,c(...[7,8,9,10,11,12].map(i=>'num:'+i))],[815,c(...[13,14,15,16,17,18].map(i=>'num:'+i))],[878,c('num:19','num:20','mask:KEY\nMASK','bb:BLK','mp:MP 1','mp:MP 2')],[941,c('col:COL 1','col:COL 2','cf:CLEAN\nFEED 1','cf:CLEAN\nFEED 2',f?'mpk:MP 1\nKEY':'mpk:MP 1K',f?'mpk:MP 2\nKEY':'mpk:MP 2K')],[1005,c('bb:BARS','!ss:SPR\nSRC','pv:ME 2\nPVW','pv:ME 2\nPGM','pv:ME 1\nPVW','pv:ME 1\nPGM')],[1081,c('aux:AUX 1','aux:AUX 2','!aux:AUX 3','aux:AUX 4','aux:AUX 5','aux:AUX 6')]];
const TWO={h:366,dep:219,sag:3.6,rows:[57,107,157,208,258,307],lcd:[1158,1611,55,310],big:1};

const prodText=o=>no({
 num:{n:`Input buttons 1 to ${o.ins}`,label:`1 to ${o.ins}`,g:'src',what:'Send an input to the auxiliary output you selected. The LCD shows the picture straight away.',use:'Press an aux button first'+(o.aux>1?'':'; this model has only one auxiliary output, so you can press a source directly')+'.',warn:'These buttons do not switch the program. You do that with ATEM Software Control or a control panel.',p:[o.p,165]},
 col:{n:'Color generators',label:'COL 1, COL 2',g:'src',what:'Send one of the two plain colors that the switcher makes itself.',use:'Set the color in the color palette of ATEM Software Control.',p:[128]},
 bb:{n:'Bars and black',label:'BARS, BLK',g:'src',what:'Send color bars or black, both made by the switcher. Bars are useful for checking an output.',p:[128,165]},
 mp:{n:'Media players',label:'MP 1, MP 2',g:'src',what:'Send the still'+(o.me?' or clip':'')+' that is loaded in a media player.',pos:o.me==4&&[['Double-press MP 1','Media player 3; the button flashes'],['Double-press MP 2','Media player 4; the button flashes']],p:o.me==4?[129,146]:[146]},
 mpk:{n:'Media player keys',label:o.me==2?'MP 1K, MP 2K':'MP 1 KEY, MP 2 KEY',g:'src',what:'Send the key (alpha channel) of the graphic in a media player: a black and white picture of its shape.',pos:o.me==4&&[['Double-press','Key of media player 3 or 4']],p:o.me==4?[129,146]:[129,146]},
 mask:{n:'Key mask',label:'KEY MASK',g:'src',what:'Sends the mask of your key to the auxiliary output, so you can record it.',use:'Useful when a chroma key will be refined later. Record the green screen picture from the program output at the same time.',p:[146]},
 cf:{n:'Clean feeds',label:'CLEAN FEED 1, CLEAN FEED 2',g:'src',what:'Send the program without one or both downstream keys, so without a logo or bug.',use:'Handy for a clean master recording.',p:[165]},
 pv:{n:o.me>1?'M/E preview and program':'Preview and program',label:o.me>1?'ME 1 PVW, ME 1 PGM, ME 2 PVW, ME 2 PGM':'PVW, PGM',g:'src',what:o.me>1?'Send the preview or program picture of mix effects row 1 or 2.':'Send the preview or program picture.',use:'Program gives you an extra program output. Preview on the LCD helps you set up a chroma key.',p:[153,165]},
 ss:o.me>1&&{n:'SuperSource',label:'SPR SRC',g:'src',what:'Sends the SuperSource: several sources arranged together in one picture.',use:'Set it up in ATEM Software Control.',p:[48,167]},
 blank:o.me==1&&{n:'Button without a label',g:'src',what:'A button in the maker\'s photo that has no name. The manual does not explain it.',p:[9]},
 aux:o.aux>1&&{n:`Aux buttons 1 to ${o.aux}`,label:o.me>1?'AUX 1 to AUX 6':'1 to 3',g:'aux',what:'Choose which auxiliary output you control. The LCD shows that output.',pos:[['Lit white','The selected output']],use:'Then press a source button on the left.',p:[o.p,165]},
 lcd:{n:'LCD screen',g:'aux',what:'Shows the picture on the selected auxiliary output, so you can check a source or connection at a glance.',use:'It lights up as soon as the switcher has power.',p:[o.p,10,165]},
 hin:o.me!=4&&{n:o.me?'HDMI input':'HDMI inputs 1 to 4',label:o.me?'HDMI IN':'HDMI INPUTS',g:'rv',what:o.me?'Shares input 1 with the first SDI input. You choose which connector is used in the switcher settings.':'Take a camera or computer with HDMI as inputs 1 to 4.',use:'Set a computer to the resolution and frame rate of the switcher.',warn:'Copy-protected sources, such as many players and set-top boxes, give no picture.',p:o.me?[o.p,18,21]:[9,21,22]},
 sin:{n:o.me?`SDI inputs 1 to ${o.ins}`:'SDI inputs 5 to 8',label:'SDI INPUTS',g:'rv',what:'Connect cameras and other SDI sources. The switcher synchronizes every input itself.',use:o.me==4?'One 12G-SDI cable carries Ultra HD up to 2160p59.94.':'They take SD, HD and Ultra HD.',p:o.me==4?[10,21]:[o.p,21]},
 auxo:{n:o.aux>1?`Auxiliary outputs 1 to ${o.aux}`:'Auxiliary output',label:o.aux>1?'AUX 1 to '+o.aux:'AUX 1',g:'rv',what:'Send any source you choose: an input, a clean feed, a media player, program or preview.',use:'The output switches cleanly, so you can use it as an extra cut-only switcher, for example for a screen on stage.',spec:[['Sound','Program sound in the SDI signal']],p:[31,165]},
 pvwo:o.me&&{n:o.me>1?'M/E 1 preview output':'Preview output',label:o.me>1?'M/E 1 PVW':'PREVIEW',g:'rv',what:'Shows the preview picture'+(o.me>1?' of mix effects row 1':'')+' in full size, including a rehearsed transition.',p:[31]},
 pgm:{n:o.me?'Program outputs':'Program output',label:'PROGRAM OUTPUTS',g:'rv',what:'Sends the finished program over SDI, in the format the switcher works in.',p:[30]},
 pgm2:o.me>1&&{n:'M/E 2 program output',label:'M/E 2',g:'rv',what:'Sends the program of mix effects row 2 as a separate picture.',p:[31]},
 pgmhd:{n:'HD program output',label:'HD',g:'rv',what:'Sends the program in HD, for equipment that cannot take Ultra HD.',use:o.me==4?'From 2160p59.94 it gives 1080p29.97.':'When the switcher runs in Ultra HD, this output always gives 1080i.',p:[30,65]},
 pgmh:o.me!=4&&{n:'HDMI program output',label:'PROGRAM OUTPUTS',g:'rv',what:'Sends the program to an HDMI screen or recorder.',p:[30]},
 mv:{n:o.me>1?'SDI multiview outputs 1 and 2':'SDI multiview output',label:'MULTI-VIEW',g:'rv',what:'Shows preview, program and eight other pictures on one screen.',use:o.me==4?'This model can send the multiview in HD or Ultra HD.':'The multiview is always HD, even when the switcher works in another format.',p:[10,30,65]},
 mvh:o.me!=4&&{n:o.me>1?'HDMI multiview outputs 1 and 2':'HDMI multiview output',label:'MULTI-VIEW',g:'rv',what:'The multiview for an HDMI television or monitor.',use:'No picture? Check that the television supports the video standard of the switcher.',p:[10,11,30]},
 rca:{n:'Stereo input',label:'STEREO IN',g:'ra',what:'Takes sound from a player or other consumer equipment into the audio mixer.',spec:[['Connector','RCA, left and right']],p:[22,43]},
 xin:{n:'Analog audio inputs',label:'ANALOG AUDIO IN CH 1, CH 2',g:'ra',what:'Take balanced analog sound into the built-in audio mixer.',spec:[['Connector','XLR, female']],p:[43,197]},
 xout:{n:'Analog audio outputs',label:'ANALOG AUDIO OUT CH 1, CH 2',g:'ra',what:'Send the mix from the audio mixer.',use:o.me>1?undefined:'In the audio settings, you choose program sound or monitor sound for these outputs. Monitor sound lets you listen to one input with SOLO.',spec:[['Connector','XLR, male']],p:o.me>1?[43]:[43,52,65]},
 mon:o.me>1&&{n:'Monitor outputs',label:'MONITOR CH 1, MONITOR CH 2',g:'ra',what:'Feed speakers for the operator. You can listen to one input with SOLO or lower the sound with DIM, without changing the program.',p:[52,53,65]},
 tbi:o.me>1&&{n:'Talkback in and out',label:'TALKBACK IN',g:'ra',what:'Takes the sound of your existing talkback system into the switcher.',spec:[['Level','Balanced line level, XLR']],p:[197]},
 tbo:o.me>1&&{n:'Talkback output',label:'TALKBACK OUT',g:'ra',what:'Sends talkback sound to your existing talkback system.',spec:[['Level','Balanced line level, XLR']],p:[197]},
 tci:o.me>1&&{n:'Timecode input',label:'TIMECODE',g:'rd',what:'Takes timecode from another device, as an audio-like signal.',spec:[['Signal','SMPTE linear timecode, XLR']],p:[197]},
 tco:o.me>1&&{n:'Timecode output',label:'TIMECODE',g:'rd',what:'Sends timecode that is synchronized to the video frames.',spec:[['Signal','SMPTE linear timecode, XLR']],p:[197]},
 ref:{n:'Reference input',label:'REF IN',g:'rd',what:'Takes a sync signal, so the switcher runs in time with your other equipment.',use:'You do not need it for your cameras: every input is synchronized by itself.',p:[21]},
 remote:o.me&&{n:'Remote (RS-422)',label:'REMOTE',g:'rd',what:'Controls remote camera heads with VISCA, or works with older GVG100 editing equipment.',use:'Choose which one in the remote tab of the switcher settings.',spec:[['Connector','9-pin D, RS-422'],['Pins','8 and 3 receive -/+, 2 and 7 transmit -/+, 1, 4, 6 and 9 ground']],p:[22,44,71,203]},
 ctl:{n:'Ethernet control port',label:o.me==1?'SWITCHER CONTROL':'CONTROL',g:'rd',what:'Connects a control panel or a computer with ATEM Software Control, directly or through a network.',use:'Everything works directly from the box when you connect one cable. In a network, give the switcher a fixed IP address.',p:[11,14,22]},
 usb:{n:'USB port',label:'USB 2.0',g:'rd',what:'Connects a computer with ATEM Setup, to update the switcher or change its network address.',p:[23,28]},
 iec:{n:o.me>1?'Two mains inputs':'Mains power',g:'rd',what:o.me>1?'Take standard IEC power cables.':'Takes a standard IEC power cable. The LCD and buttons light up when it has power.',use:o.me>1?'Two inputs let you connect two power sources; the manual describes this backup for the control panels, not for this switcher.':'',p:[10,11]}
});
/* settings on the computer: the front has no menu */
const prodMenu=o=>({title:'Settings in ATEM Software Control',intro:'The front panel has no menu. You change the settings on a computer that is connected over Ethernet.',tabs:[
 {n:'General and audio',p:[63,65],items:[
  {n:'Video standard',what:'The resolution and frame rate the whole switcher works in. Set it to match your sources.',warn:'Changing it can clear the stills and clips you loaded, so do this first.',p:[44,63]},
  {n:'3G-SDI output',what:'Chooses how 3G-SDI is packed, for equipment that accepts only one kind.',opts:'Level A, level B (default)',p:65},
  {n:'Audio out',what:'Chooses what the XLR outputs carry.',opts:'Program audio, monitor audio',p:65}]},
 {n:'Inputs and labels',p:[18,44],items:[
  ...(o.me&&o.me<4?[{n:'Input 1 connector',what:'Chooses between the HDMI input and SDI input 1.',opts:'HDMI, SDI',p:18}]:[]),
  {n:'Input labels',what:'A short name of up to 4 characters for the software, and a longer name of up to 20 for multiview and panels.',p:18},
  {n:'Multiview layout',what:'Two large and eight small pictures. Choose a source for each view.',p:18}]},
 {n:'HyperDeck and remote',p:44,items:[
  {n:'HyperDeck',what:'Links a HyperDeck recorder by its IP address, with auto roll and a frame offset.',p:44},
  {n:'Remote',what:'Sets what the RS-422 port is used for, such as remote camera heads or GVG100 equipment.',p:44}]}]});

const SHAPE={n:'Maker\'s technical specifications: size, photos and connection drawings (used for the shape only)',url:'https://www.blackmagicdesign.com/products/atemconstellation/techspecs'};
const LEFT={n:'Maker\'s launch message, 2018 (picture of the left side, used for the shape only)',url:'https://www.blackmagicdesign.com/email/2018/megalaunch-2018/en'};
const def=(id,title,intro,X,o)=>{X.groups=G;ATEM.texts[id]=X;ATEM.def(id,{family:id,title,intro,floor:0,ids:Object.keys(X).filter(i=>i!='groups'),...o})};
const vr=(H,D,W)=>{const y=H/2;return {panel:{n:'Front',az:0,el:3,d:W*1.46,t:[0,y,0]},over:{n:'Whole unit',az:-26,el:22,d:W*1.63,t:[0,y,-D/2]},keys:{n:'Buttons',az:0,el:3,d:8.5,t:[W*.07,y,0]},lcd:{n:'LCD',az:0,el:3,d:6.5,t:[W*.27,y,0]},side:{n:'Side',az:90,el:3,d:W/2+Math.max(7,D*2.4),t:[0,y,-D/2]},rear:{n:'Connections',az:180,el:3,d:W*1.46,t:[0,y,-D]}}};
for(const [id,title,intro,t,r] of [
 ['ps-4k','ATEM Production Studio 4K','One-unit Ultra HD rack switcher with 4 HDMI and 4 SDI inputs.',{ins:8,aux:1,me:0,p:9},{...ONE,name:'Production Studio 4K',dep:128.5,keys:kPS,rear:rearPS,screws:[[14.6,37],[113,34.5]],vents:[[50.2,68.3,5.6,16.2,2.75]]}],
 ['ps-1me-4k','ATEM 1 M/E Production Studio 4K','One-unit Ultra HD rack switcher with 10 inputs and 3 auxiliary outputs.',{ins:10,aux:3,me:1,p:9},{...ONE,name:'1 M/E Production Studio 4K',keys:k1,rear:rear1,screws:[[16,36.8],[206.6,36.8]],vents:[[31.4,73.4],[87.7,130],[144.3,186.7]].map(([a,b])=>[a,b,5.2,38.6,2.74,(x,y)=>Math.hypot(x,y)>18.2])}],
 ['ps-2me-4k','ATEM 2 M/E Production Studio 4K','Two-unit Ultra HD rack switcher with 20 inputs, 6 auxiliary outputs and two multiviews.',{ins:20,aux:6,me:2,p:10},{...TWO,name:'2 M/E Production Studio 4K',keys:k2(0),rear:rear2(0),screws:[[15.7,82.3],[205,82.3]],vents:[[44,104.8],[116,176.6]].map(([a,b])=>[a,b,8.8,81,2.68,(x,y)=>Math.hypot(x,y-7)>29.5])}],
 ['bs-4me-4k','ATEM 4 M/E Broadcast Studio 4K','Two-unit 12G-SDI rack switcher with 20 inputs, 4 M/E and 4 media players.',{ins:20,aux:6,me:4,p:10},{...TWO,front:'#2f3334',name:'4 M/E Broadcast Studio 4K',tag:1,keys:k2(1),rear:rear2(1),screws:[[15.7,82.8],[206.5,82.8]],vents:[[37.1,192,14.3,73.2,4.1,(x,y)=>x>-6.4&&x<6.9,.36]],
  /* left side: measured from the maker's launch picture, which is taken at an angle */
  left:{screws:[[213.6,81]],vents:[[29,156,6.5,72.5,3.97,0,.36],[169.6,209.6,43,79,3.97,0,.36]]}}]]){
 const U=12/482.6,H=r.h*K*U,D=(r.dep+4)*U;def(id,title,intro,prodText(t),{U,manual:MP,sources:r.left?[SHAPE,LEFT]:[SHAPE],center:[0,H/2,-D/2],dist:19,views:vr(H,D,12),menus:prodMenu(t),build:rack(r),
 gaps:['The manual gives no size or drawing of the controls. The shape comes from the maker\'s photos and size drawings of the front, rear and right side. '+(r.left?'The vents on the left side come from a launch picture taken at an angle, so their places are less exact, and the end behind the rack ear is not visible.':'No official picture shows the left side, so it is left plain here.')+' The top and bottom are plain too.',...(t.me==1?['The manual does not explain the button without a label.']:[]),...(t.me>1?['The manual does not explain the second mains input for this switcher.']:[]),'The small printed safety and approval marks on the rear are left out.']})}

/* ================= ATEM Television Studio HD =================
   Positions: the manual's square-on drawings of the front (page 135) and rear (page 196). 1 unit = .1414 mm.
   Size, depth, feet, vents and screws: size drawing on page 4 of the maker's spec sheet */
const hdBuild=(k,A)=>{const P=A.pal,T=k.T,s=279.9/1980,W=279.9,H=42.9,f=1.55,D=151.6,C=M(k,'#121417'),B=M(k,'#232628');
 for(const i of [-1,1])for(const d of [41.6,130])A.solid([[d-10.1,3.3],[d-7.6,0],[d+7.6,0],[d+10.1,3.3]],()=>116,P.pit,0,{side:i,t:18});
 A.add(A.bx(W-.6,41.2,D-8.2,B),0,3.25+20.6,-(D+8.2)/2);
 const g=A.skin([[-8.3,0,0],[-3,0,0],[-.6,.3,3.4],[0,.7,4]].map(([a,i,v])=>A.loop(-W/2+i,W/2-i,-H/2+v,H/2-v,1.2,a)),C);g.rotation.x=Math.PI/2;A.add(g,0,f+H/2,0);
 {const put=A.wall(1,W/2-.3,0),d=q=>(q-80)*.0999,h=258;put(A.hexes(-40.6,40.6,-14.5,14.5,{p:3.735,r:1.42}),d(839),44.45-(h-40)*.0975,.05);
  for(const q of [387,1296]){put(A.screw(3),d(q),23.1,.1);put(A.bx(3,.7,.2,P.pit),d(q),23.1,1.7);put(A.bx(.7,3,.2,P.pit),d(q),23.1,1.7)}}
 const F=A.sheet([f,0],[f+H,0],{ox:995,oy:302,mm:s}),xs=[245,355,466,574,684,794,903,1010];
 [[85,'hp'],[222,'mic']].forEach(([y,i])=>{const q=new T.Group;q.add(A.la([[3.2,.2],[3.2,1.6],[3.6,2],[4.6,1.6],[5,.6],[5,0]].reverse(),P.nickel));q.add(A.cy(3.2,.2,P.pit));F.mm(i,q,107,y,{zoom:4})});
 F.lab(107,33,'PHONES',1.3);F.lab(107,167,'MIC',1.3);
 const kn=(id,x,y,w,h,t,st)=>F.key(id,x,y,w,h,t,st,{d:2.2,f:h<30?1.5:1.05});
 xs.forEach((x,i)=>{kn('on',x,46,90,27,'ON','KKRKKRRR'[i]);kn('afv',x,97,90,27,'AFV','WRKWWKKK'[i]);[-32,-11,12,33].forEach((d,j)=>F.led('led',x+d,142,j<[3,4,2,3,2,2,4,2][i]?['#25d64c','#25d64c','#ffc531','#ff4a30'][j]:'#30363a',1.7));
  F.cap('src',x,224,106,106,String(i+1),i==1?'R':i==3?'G':'L',{d:6.5,h:3})});
 [['dsk','DSK 1\nMIX',1138,67],['ftb','FTB',1228,67],['mp','MP 1',1138,155],['mp','MP 2',1228,155],['cut','CUT',1138,244],['auto','AUTO',1228,244],['auxb','AUX',1892,67],['menu','MENU',1892,155],['set','SET',1892,244]].forEach(([i,t,x,y])=>kn(i,x,y,66,66,t,i=='cut'||i=='auto'?'W':'K'));
 F.lcd('lcd',1463,156,316,236,700,shot('Master'),{});F.knob('knob',1761,156,17.5,7.5);
 const e2=279.9/1966,R=A.sheet([f-.4,-D],[f+H,-D],{ox:995,oy:965,mm:e2,rear:1}),e=lifted(R);R.lift=.9*A.U;R.mm(null,A.rb(W-.8,41,.5,1,P.black,.15),995,810);R.mm(null,A.rb(W-3,38.6,.8,1,B,.15),995,805);
 rearTV(A,R,e,{iec:[136,803],rj:[320,745,803],usb:[320,872,925],db:[592,717,769],hx:[432,536,643,750],hy:852,hn:791,hb:[411,770],bx:[855,979,1103,1227],by:[738,868],n:[-66,-34],b1:802,b2:939,ax:1352,mx:1477,hm:1586,xx:[1712,1870],xy:822,xl:915,xb:[1650,1945]},.86)};
/* rear connectors shared by Television Studio HD and Pro HD */
const rearTV=(A,R,e,o,sc)=>{e('iec','iec',...o.iec,{fuse:1});e('rj','ctl',o.rj[0],o.rj[1]);note(e,o.rj[0],o.rj[2],'CONTROL',1.4);e('usbb','usb',o.usb[0],o.usb[1]);note(e,o.usb[0],o.usb[2],'USB 2.0',1.4);{const h=e('db','remote',o.db[0],o.db[1]);if(o.dbr)h.children[0].rotation.z=Math.PI/2}note(e,o.db[0],o.db[2],'REMOTE',1.4);
 if(o.hx){o.hx.forEach((x,i)=>{hd(e,'hin',x,o.hy);note(e,x+o.hb[0]-o.hx[0],o.hn,String(i+1),1.4)});brace(R,...o.hb,o.b2,'HDMI INPUTS',1.4)}
 o.bx.forEach((x,i)=>{const n=String(i+(o.hx?5:1));['sout','sin'].forEach((id,j)=>{e('bnc',id,x,o.by[j]);note(e,x+o.n[0],o.by[j]+o.n[1],n,1.4)})});const w=o.n[0]*-.8,a=o.bx[0]-w,b=o.bx[o.bx.length-1]+w;brace(R,a,b,o.b1,'SDI OUTPUTS',1.4);brace(R,a,b,o.b2,'SDI INPUTS',1.4);
 for(const [id,x,j,t] of [['auxo',o.ax,0,'AUX'],['mv',o.mx,0,'MULTI-VIEW'],['ref',o.ax,1,'REF IN'],[A.rearPgm||'pgm',o.mx,1,'PGM']]){e('bnc',id,x,o.by[j]);note(e,x,j?o.b2:o.b1,t,1.4)}
 hd(e,'mvh',o.hm,o.hy);note(e,o.hm,o.b2,'MULTI-VIEW',1.25);o.xx.forEach((x,i)=>{xl(A,R,e,'xin',x,o.xy,0,sc);note(e,x,o.xl,'CH '+(i+1),1.4)});brace(R,...o.xb,o.b2,'ANALOG AUDIO IN',1.4)};

/* ================= ATEM Television Studio Pro HD and Pro 4K =================
   All positions in mm. The spacing inside each group of buttons comes from the manual's square-on drawings
   (pages 89 to 101). Their place on the deck was worked out by fitting a camera to the maker's photo:
   the 41 points land within about 2 pixels on a photo of 2010 pixels, and the width comes out at the 422.9 mm of the published size. */
/* rear of the Pro 4K: connection drawing on page 2 of the maker's spec sheet, 1322 units = 422.9 mm wide */
const rear4k=(k,A,Z)=>{const s=422.9/1322,oy=598,ox=661,B=A.sheet([3.4,Z(240)],[96.5,Z(298)],{ox,oy,mm:s,rear:1}),e=lifted(B);B.lift=1.3*A.U;
 {const pl=A.pl([[77,325],[1245,325],[1257,337],[1257,370],[1218,552],[1202,564],[120,564],[104,552],[65,370],[65,337]].map(([x,y])=>[(x-ox)*s,(oy-y)*s]).reverse(),1.2,M(k,'#1d2022'),.3),g=k.put(B.g,new k.T.Group,0,0,0);g.scale.setScalar(A.U);k.put(g,pl,0,0,0)}
 for(const x of [173,441,811,1057])e('mm',null,A.screw(2.4),x,342);
 e('xlr','dc',132,495,4,{male:1,round:1}).children[0].scale.multiplyScalar(.92);for(const [x,y] of [[102,462],[164.5,524.5]])e('mm',null,A.screw(2.3),x,y);note(e,132,542,'12-30V ⎓ 6A',1.4);
 rearTV(A,B,e,{iec:[232,490],rj:[366.5,453,479.5],usb:[367,513,541],db:[311,486,542.5],dbr:1,bx:[425,482,538.5,596,652.5,709.5,766,822.5],by:[459,517.5],n:[-25,-14],b1:489,b2:547.5,ax:880,mx:936,hm:982.5,hy:501,xx:[1040,1113],xy:490,xl:538,xb:[1010,1147]},.86);
 [['hp',464,'PHONES'],['mic',520,'MIC']].forEach(([i,y,t])=>{e('trs',i,1193,y);note(e,1158,y-12,t,1.3)})};
const pro=uhd=>(k,A)=>{const P=A.pal,T=k.T,zf=151,Z=d=>zf-d,S=16.9;
 const edge=d=>d<43?8+.35*d:Math.min(50,23+(d-43)*.1426),X=(d,h)=>{let x=204+Math.min(d,262)*.0286;if(d<26)x-=(26-d)*.35;const e=edge(d);return h<=e?x-(e-h)*.42:x-(h-e)*.04};
 A.solid([[0,7],[1.5,3.4],[45,3.4],[45,23.4],[41,22.7],[36,21],[30,18.6],[4,9.6]],X,P.black,zf);A.solid([[45,3.4],[240,3.4],[240,51.5],[45,23.4]],X,P.black,zf);
 A.solid([[240,3.4],[298,96.5],[303,101.6],[301.3,105],[300.4,103.9],[264,58],[261,55],[257,53.8],[240,51.5]],X,P.black,zf);
 for(const i of [-1,1]){const o={side:i,t:3};A.solid([[240,3.4],[247.5,4.5],[303.4,96],[303,101.6],[298,96.5]],X,P.black,zf,{side:i,t:17});
  const Y=(d,h)=>X(d,h)+1;A.solid([[2.5,3.2],[26,3.2],[26,15.6],[6,8.8]],Y,P.silver,zf,o);A.solid([[26,3.2],[224.4,3.2],[235.5,14],[241.5,48.2],[43,20.4],[26,14.6]],Y,P.silver,zf,o);
  A.solid([[236,47.4],[262,52],[303.8,102.2],[301.6,105.3],[260.6,55.2],[236,50.8]],Y,P.silver,zf,o);
  A.solid([[192,34],[163,18.8],[166,17.6],[230,23.4],[233.6,26.5],[233,37.6],[230,39.6]],(d,h)=>X(d,h)+1.5,P.pit,zf,{side:i,t:3});for(let j=0;j<9;j++){const d=186+j*5;A.solid([[d,24.5],[d+1.3,24.5],[d+1.3,33.5],[d,33.5]],(a,h)=>X(a,h)+1.7,P.dark,zf,{side:i,t:2})}}
 A.solid([[293,88.5],[299.6,90],[303.4,96],[303,101.6],[298,96.5]],X,P.black,zf);
 A.feet([[-150,Z(34),34,18],[150,Z(34),34,18],[-150,Z(222),34,14],[150,Z(222),34,14]],3.4);
 /* deck: F(u, up the slope) */
 const F=A.sheet([23.1,Z(42.9)],[54.6,Z(261.3)],{ox:174.9,oy:85,mm:1}),cap=(id,u,v,t,st)=>F.cap(id,u,-v,S,S,t,st),kw=12.7,kh=8.7,ky=(id,u,v,t,st='K',o={})=>F.key(id,u,-v,kw,kh,t,st,{d:2.4,f:1.35,...o});
 ['MP 1','MP 1K','MP 2','MP 2K','BG 1','BG 2','BLACK','BARS'].forEach((t,i)=>{for(const [id,v,on] of [['pgm',0,3],['pvw',-29.6,1]]){const h=cap(id,i*S,v,t+'\n'+(i+1),i==on?(v?'G':'R'):'L'),l=A.bx(9.6,.22,.08,P.pit);l.position.z=9.12;h.children[0].add(l)}});
 cap('shift',151.9,0,'SHIFT');cap('shift',151.9,-29.6,'SHIFT');
 cap('cut',199.8,-27.7,'CUT');cap('auto',234.1,-27.7,'AUTO','R');cap('kcut',234.1,1.6,'KEY 1\nCUT');cap('bkgd',217.2,34.9,'BKGD');cap('ktie',234.1,34.9,'KEY 1\nTIE');
 cap('dtie',300.5,34.9,'DSK 1\nTIE','Y');cap('dtie',317.4,34.9,'DSK 2\nTIE');cap('dcut',300.5,-11,'DSK 1\nCUT','R');cap('dcut',317.4,-11,'DSK 2\nCUT');cap('dauto',300.5,-27.7,'DSK 1\nAUTO');cap('dauto',317.4,-27.7,'DSK 2\nAUTO');cap('ftb',353.8,-28.5,'FTB');F.fins(353.8,28.5,24,19,8.5);
 {const q=new T.Group;q.add(A.rb(30.3,78.3,.8,1.6,P.key,.2));const t=A.rb(2.6,66,.2,.8,P.pit,.02);t.position.set(5.2,0,.8);q.add(t);for(let i=0;i<16;i++){const b=A.bx(6.6,.5,.08,A.glow(i>9?'#f4f7f6':'#565b5e'));b.position.set(-7.6,33.2-i*4.43,.86);q.add(b)}F.mm('fader',q,267.6,-4.5);
  const h=new T.Group,b=A.pl([[-7.5,0],[7.5,0],[9,6],[9,8],[5.5,12.5],[-7,13.5],[-8.6,11],[-8.6,4]],10.4,P.key,.8);b.rotation.set(0,Math.PI/2,0);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));b.position.set(-5.2,0,.8);h.add(b);F.mm('fader',h,272.8,-14)}
 ['KEY 1\nCUT','KEY 1\nFILL','DSK 1\nCUT','DSK 1\nFILL','DSK 2\nCUT','DSK 2\nFILL','DVE\nCUT','DVE\nFILL','DIP','BORD'].forEach((t,i)=>ky('sel',-5+i*S,41.1,t,i==3?'R':'K'));ky('macro',-5+11*S,41.1,'MACRO');for(let i=0;i<12;i++)ky('ksrc',-5+i*S,29.3,String(i+1),i==10?'R':'K',{f:1.6});
 for(let i=0;i<8;i++){const u=-5.5+i*S;ky('afv',u,75.2,'AFV',i==1?'R':'K');ky('on',u,63.4,'ON','RKRKRKKR'[i]);F.knob('aknob',u,-99.2,10.6,18);[-3.9,-1.3,1.3,3.9].forEach((d,j)=>F.mm('led',A.rb(1.5,3.4,.4,.7,A.glow(j<[2,3,1,2,3,1,2,2][i]?['#25d64c','#25d64c','#ff9a26'][j]:'#30363a'),.1),u+d,-88.6))}
 /* transition types and patterns: drawn as small pictures, as on the buttons */
 const w='#eef1f0',ic=f=>({icon:(g,W,H)=>{g.fillStyle='#101112';g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle=w;const r=(x,y,a,b)=>g.fillRect(W*x,H*y,W*a,H*b),ar=(x,y,dx,dy)=>{g.save();g.translate(W*x,H*y);g.rotate(Math.atan2(dy,dx));const s=H*.2;g.beginPath();g.moveTo(s,0);g.lineTo(0,-s*.9);g.lineTo(0,-s*.4);g.lineTo(-s,-s*.4);g.lineTo(-s,s*.4);g.lineTo(0,s*.4);g.lineTo(0,s*.9);g.fill();g.restore()};f(r,ar,g,W,H)},iw:.84,ih:.8}),d=(px,py,q)=>{/* DVE: box on one side, arrow points to it */const sq=q?.8:1;return ic((r,ar)=>{const bx=px<0?.05:px>0?.55:.18,by=py<0?.05:py>0?.55:.1,bw=px?.4:.64,bh=py?.38:.8;if(!px&&!py)return;const X0=px?bx:.18,Y0=py?(py<0?.06:.56):.1;r(X0,Y0,px&&!py?.32:bw,bh*sq);if(q)r(X0,Y0+(py<0?bh*sq+.05:-.09),px&&!py?.32:bw,.05);ar(px&&!py?.5-px*.22:.5-px*.24,py?.5-py*.26:.5,px,py)})};
 const box=(x,y,a=.36,b=.34)=>ic(r=>r(x,y,a,b)),tri=l=>ic((r,ar,g,W,H)=>{g.beginPath();g.moveTo(W*.1,H*.1);g.lineTo(W*.9,H*.1);g.lineTo(W*(l?.1:.9),H*.9);g.fill()}),shp=f=>ic((r,ar,g,W,H)=>{g.beginPath();f(g,W,H);g.fill()});
 const PT=[['MIX',box(.58,.1),box(.58,.56),box(.06,.56),box(.32,.08),box(.56,.33),box(.32,.58),box(.08,.33),tri(1),tri(0)],
  ['DIP',ic(r=>r(.06,.08,.4,.84)),ic(r=>r(.06,.06,.88,.42)),ic(r=>{r(.04,.08,.42,.84);r(.54,.08,.42,.84)}),d(-1,-1),d(0,-1),d(1,-1),d(-1,-1,1),d(0,-1,1),d(1,-1,1)],
  ['LOGO',ic(r=>{r(.06,.08,.88,.38);r(.06,.54,.88,.38)}),ic(r=>{for(const x of [.06,.53])for(const y of [.06,.54])r(x,y,.41,.4)}),box(.3,.3,.4,.4),d(-1,0),'DVE\nPUSH',d(1,0),d(-1,0,1),'DVE\nSQZ',d(1,0,1)],
  ['INVERT',shp((g,W,H)=>{g.moveTo(W*.5,H*.1);g.lineTo(W*.72,H*.5);g.lineTo(W*.5,H*.9);g.lineTo(W*.28,H*.5)}),shp((g,W,H)=>g.arc(W*.5,H*.5,H*.36,0,7)),shp((g,W,H)=>g.ellipse(W*.5,H*.5,W*.4,H*.32,0,0,7)),d(-1,1),d(0,1),d(1,1),d(-1,1,1),d(0,1,1),d(1,1,1)]];
 PT.forEach((r,j)=>r.forEach((t,i)=>{const str=typeof t=='string',id=!i?(j==3?'inv':'ttype'):str||i>3&&j&&i<10?'dve':'wipe';ky(id,146.7+i*S,99-j*11.77,str?t:'',!i&&!j?'W':'K',str?{}:t)}));
 [['7','8','9'],['4','5','6'],['1','2','3'],['ENTER','0','CLEAR']].forEach((r,j)=>r.forEach((t,i)=>ky('pad',325.9+i*S,99.4-j*11.86,t,'K',{f:t.length>2?1.4:1.8})));
 [['1',342.4,42.4],['2',342.4,30.5],['3',359.3,42.4],['4',359.3,30.5]].forEach(([n,u,v])=>ky('pip',u,v,'DVE\nPIP '+n));
 /* sloping rear part */
 const C=A.sheet([54.6,Z(261.3)],[105.5,Z(301.7)],{ox:174.9,oy:0,mm:1}),kc=(id,u,v,t,st='K')=>C.key(id,u,-v,12.8,8.6,t,st,{d:2.2,f:1.3});
 [[1,2,3,4],[5,6,7,8]].forEach((r,j)=>r.forEach((n,i)=>kc('camn',-4.2+15.2*i,42.5-10.95*j,String(n),n==1?'W':'K')));[5,6,7,8].forEach((n,i)=>kc('talk',-4.2+15.2*i,20.6,'DIRECT\nTALK '+n));
 [['prim','PRIM\nCOLOR'],['offs','OFFSET\nCOLOR'],['ptz','PTZ']].forEach(([i,t],j)=>kc(i,63.6,42.5-10.95*j,t));[[['tone','GAIN'],['dbg','dB\nGAIN'],['airis','AUTO\nIRIS']],[['tone','GAMMA'],['shut','SHUT'],['af','AUTO\nFOCUS']],[['tone','LIFT'],['wb','W/BAL'],['call','CALL']]].forEach((r,j)=>r.forEach(([i,t],n)=>kc(i,85.7+15.15*n,42.5-10.95*j,t)));
 [[['ylev','LEVEL'],['ylev','Y ADJ'],['sat','SAT']],[['iris','IRIS'],['focus','FOCUS'],['zoom','ZOOM']]].forEach((r,j)=>r.forEach(([i,t],n)=>{const u=138.7+22.8*n,v=41.5-19*j;C.knob(i,u,-v,11.4,17);C.lab(u,-(v-9),t,1.5)}));
 {const q=new T.Group;q.add(A.la([[18.4,0],[18.4,1.6],[17.6,2.4],[14,2.4],[13.4,1.2],[13.4,0]],P.dark,56));q.add(A.cy(13.4,.6,P.pit,48));const b=k.mesh(new T.SphereGeometry(14,48,20,0,Math.PI*2,0,1.25).rotateX(Math.PI/2),k.mat('#08090a',{roughness:.12,metalness:.1,envMapIntensity:.9}));b.position.z=-6;q.add(b);for(const i of [-1,1]){const m=A.rb(3,1.2,.2,.6,P.pit,.05);m.position.set(0,i*15.8,2.35);q.add(m)}C.mm('ball',q,216.6,-31.7,{zoom:5})}
 ['RESET\nRGB','RESET\nALL','RESET\nLEVEL'].forEach((t,j)=>kc('reset',255.1,[43.4,31.8,20.2][j],t));C.lcd('lcd',293.7,-32,46,34.4,700,shot('Master'),{});C.knob('knob',334.8,-31.8,17,14);['auxb:AUX','menu:MENU','set:SET'].forEach((t,j)=>{const [i,l]=t.split(':');kc(i,353,[43.8,31.8,19.8][j],l,j==2?'W':'K')});
 /* rear: the manual's square-on drawing of the Pro HD (page 97), 1 unit = .2887 mm */
 const s=.2887,B=A.sheet([3.4,Z(240)],[96.5,Z(298)],{ox:735,oy:1990,mm:s,rear:1}),e=lifted(B);B.lift=1.3*A.U;
 if(uhd)return rear4k(k,A,Z);
 {const pl=A.pl([[92,1698],[1378,1698],[1393,1712],[1358,1950],[112,1950],[77,1712]].map(([x,y])=>[(x-735)*s,(1990-y)*s]).reverse(),1.2,M(k,'#1d2022'),.3),g=k.put(B.g,new T.Group,0,0,0);g.scale.setScalar(A.U);k.put(g,pl,0,0,0)}
 for(const x of [192,492,901,1177])e('mm',null,A.screw(2.4),x,1715);
 e('xlr','dc',170,1884,4,{male:1,round:1}).children[0].scale.multiplyScalar(.92);for(const [x,y] of [[136,1849],[205,1918]])e('mm',null,A.screw(2.3),x,y);note(e,170,1938,'12-30V ⎓ 3A',1.4);
 const Q={iec:[294,1875],rj:[414,1843,1871],usb:[413,1907,1938],db:[552,1825,1852],hy:1897,b1:1872,b2:1938,by:[1840,1906],ax:937,mx:1003,hm:1054,xx:[1116,1201],xy:1884,xl:1929,xb:[1090,1228],n:[-31,-14]};
 rearTV(A,B,e,{...Q,hx:[470,523,576,630],hn:1870,hb:[459,642],bx:[684,746.5,809,872]},.86);
 [['hp',1842,'PHONES'],['mic',1902,'MIC']].forEach(([i,y,t])=>{e('trs',i,1307,y);note(e,1268,y,t,1.3)})};

/* ---- texts ---- */
const tvText=o=>{const pr=o.pro,k4=o.uhd,H=(a,b)=>pr?b:a;return no({
 pgm:pr&&{n:'Program row',g:'mix',what:'Puts a source on air the moment you press it.',pos:[['Red','This source is on air'],['Blinking','A shifted source, such as a media player']],use:'The top name on a button is its shifted source: hold SHIFT to reach it.',p:[89,90]},
 pvw:pr&&{n:'Preview row',g:'mix',what:'Lines up the source that goes to air with the next transition.',pos:[['Green','This source is next'],['Blinking','A shifted source is next'],['Double-press','Picks the shifted source']],use:'In A/B direct mode the two rows swap roles at every transition.',p:[89,90]},
 shift:pr&&{n:'Shift buttons',label:'SHIFT',g:'mix',what:'Give the buttons their second function, such as media players, colors, black and bars on the source rows.',pos:[['With MIX','Selects a stinger transition'],['With a camera button','Talks to that camera only'],['With an audio knob','Sets the right channel of a split input']],p:[90,93,100]},
 src:!pr&&{n:'Source buttons 1 to 8',label:'1 to 8',g:'mix',what:'One row for both preview and program. Inputs 1 to 4 are HDMI and 5 to 8 are SDI.',pos:[['Red','This input is on air'],['Green','This input is next'],['Two red','A transition is running'],['White','Aux mode: you are choosing the auxiliary output']],use:'Press the next source, then CUT or AUTO. In cut bus mode the source goes on air at once.',p:[81,83,87]},
 cut:{n:'Cut',label:'CUT',g:'trans',what:'Swaps the preview source to program at once.',use:H('In cut bus mode it lights up and makes every source change a hard cut.','Upstream keys you selected for the next transition change with it.'),p:H([81,83,84],[106,107])},
 auto:{n:'Auto',label:'AUTO',g:'trans',what:'Runs the selected transition at its set rate.',use:H('Choose the transition type and rate in the Transition menu. In cut bus mode it makes every source change use that transition.','Set the rate in the Transition menu. Each transition type remembers its own rate.'),p:H([81,82,84,108],[90,91,108])},
 fader:pr&&{n:'Transition slider',g:'trans',what:'Runs the transition by hand, at your own speed. The lights beside it follow the movement.',use:'You can stop halfway for a double exposure, and slide back to the original source.',p:[91]},
 ttype:pr&&{n:'Transition type buttons',label:'MIX, DIP, LOGO',g:'trans',what:'Choose how AUTO and the slider change the picture.',pos:[['MIX','Dissolves from one source to the other'],['DIP','Dissolves through a third source, such as a color'],['SHIFT and MIX','A stinger: an animated clip that covers the change']],use:'The manual lists LOGO as a transition button, but does not explain it further.',p:[90,110,111]},
 wipe:pr&&{n:'Wipe pattern buttons',g:'trans',what:'Choose a wipe and its shape in one press, such as a horizontal line, diagonal, circle or box.',use:'Border, softness and direction are in the Transition menu. The trackball moves the center of a pattern.',p:[90,113,114]},
 dve:pr&&{n:'DVE push and squeeze buttons',label:'DVE PUSH, DVE SQZ',g:'trans',what:'Move the old picture off the screen: push slides it away, squeeze presses it flat. The arrow shows the direction.',use:'Press DVE PUSH or DVE SQZ, or directly one of the eight buttons around it.',warn:'Not available while the upstream key uses the DVE.',p:[90,115]},
 inv:pr&&{n:'Invert',label:'INVERT',g:'trans',what:'Reverses the direction of a wipe. A diamond then closes from the edges instead of growing from the center.',p:[90]},
 dsk:!pr&&{n:'Downstream key 1 mix',label:'DSK 1 MIX',g:'keys',what:'Fades downstream key 1 on or off air, for example a logo.',use:'Set the key and its rate in the downstream key menu first.',p:[86,144]},
 mp:!pr&&{n:'Media players 1 and 2',label:'MP 1, MP 2',g:'mix',what:'Select the still in a media player as a source. You cut or fade to it like a camera.',p:[82,105]},
 bkgd:pr&&{n:'Background',label:'BKGD',g:'keys',what:'Includes the background in the next transition. Turn it off to bring only a key on or off air.',use:'Press BKGD and KEY 1 TIE together to change both at once.',p:[100,102,143]},
 ktie:pr&&{n:'Key 1 tie',label:'KEY 1 TIE',g:'keys',what:'Links the upstream key to the next transition and shows it on preview.',p:[100,127,143]},
 kcut:pr&&{n:'Key 1 cut',label:'KEY 1 CUT',g:'keys',what:'Puts the upstream key on or off air at once. It is lit while the key is on air.',p:[100,143]},
 dtie:pr&&{n:'Downstream key tie',label:'DSK 1 TIE, DSK 2 TIE',g:'keys',what:'Links a downstream key to the next transition and shows it on preview.',p:[101,144]},
 dcut:pr&&{n:'Downstream key cut',label:'DSK 1 CUT, DSK 2 CUT',g:'keys',what:'Puts a downstream key on or off air at once. It is lit while the key is on air.',p:[101,144]},
 dauto:pr&&{n:'Downstream key auto',label:'DSK 1 AUTO, DSK 2 AUTO',g:'keys',what:'Fades a downstream key on or off air at the rate in the downstream key menu.',p:[101,144]},
 sel:pr&&{n:'Source select buttons',label:'KEY 1 CUT to BORD',g:'keys',what:'Choose which part of a key you want to give a source, such as the fill or the cut (key) of key 1.',use:'Then press a numbered button in the row below.',p:[101,102]},
 ksrc:pr&&{n:'Source buttons for keyers',label:'1 to 12',g:'keys',what:'Pick the source for the key element you selected above. With MACRO on, they record and run macros.',p:[101,102]},
 macro:pr&&{n:'Macro',label:'MACRO',g:'keys',what:'Turns the row of 12 source buttons into macro buttons.',p:[101]},
 pip:pr&&{n:'Picture in picture buttons',label:'DVE PIP 1 to 4',g:'keys',what:'Place a small picture at one of four preset positions, shown on preview first.',use:'Choose the source with KEY 1 FILL, then press CUT or AUTO to bring it on air.',warn:'They change key 1 to a DVE key, and there is only one DVE.',p:[102]},
 pad:pr&&{n:'Number keys',label:'0 to 9, ENTER, CLEAR',g:'menu',what:k4?'A set of number keys. This manual does not explain what you can type with them.':'Shown in the photos. The manual mentions them only to choose a remote camera head.',p:[97]},
 ftb:{n:'Fade to black',label:'FTB',g:'keys',what:'Fades the whole program to black, with every layer on it. The button flashes while the program is black.',use:'Press it again to come back. The rate is in the LCD menu.',p:H([87],[103])},
 aknob:pr&&{n:'Audio knobs',g:'audio',what:'Set the level of each input, one knob above each channel.',use:'After you split a mono input, the knob sets the left channel; hold SHIFT for the right one.',p:[92,93]},
 led:{n:'Audio meters',g:'audio',what:'Four small lights show the level of each input.',pos:[['Flashing red','This input is too loud']],use:H('To correct it, press the source button of that input and turn the knob beside the LCD.','Turn down the knob of that input, not the master level.'),p:H([84,85,86],[92])},
 on:{n:'On buttons',label:'ON',g:'audio',what:'Keep the sound of that input on all the time, also when its picture is not on air.',p:H([85],[92])},
 afv:{n:'Audio follows video',label:'AFV',g:'audio',what:'The sound of that input is on only while its picture is on air.',p:H([85],[92])},
 camn:pr&&{n:'Camera buttons',label:'1 to 8',g:'cam',what:'Choose the camera you want to adjust or, with SHIFT, talk to.',use:'It works with Blackmagic cameras that receive a program return over SDI.',p:[93,94,100]},
 talk:pr&&{n:'Direct talk buttons',label:'DIRECT TALK 5 to 8',g:'cam',what:'Press all four to talk to all eight cameras at once. The line stays open until you press them again.',p:[100]},
 prim:pr&&{n:'Primary color',label:'PRIM COLOR',g:'cam',what:'Lets you change the camera colors with LIFT, GAMMA, GAIN and the trackball.',p:[95,96]},
 offs:pr&&{n:'Offset color',label:'OFFSET COLOR',g:'cam',what:'Does nothing in this version: the manual says the feature comes in a future update.',p:[97]},
 ptz:pr&&{n:'PTZ',label:'PTZ',g:'cam',what:'Lets the trackball steer a remote camera head: pan, tilt and zoom.',use:'Set the REMOTE port to VISCA in the Settings menu first. The buttons of connected heads light up.',p:[97,98,99]},
 tone:pr&&{n:'Lift, gamma and gain',label:'LIFT, GAMMA, GAIN',g:'cam',what:'Choose which brightness range you color with the trackball.',pos:[['LIFT','Shadows'],['GAMMA','Mid tones'],['GAIN','Highlights']],p:[95,96]},
 dbg:pr&&{n:'dB gain',label:'dB GAIN',g:'cam',what:'Steps through the light sensitivity of the camera (ISO on URSA Mini).',p:[94]},
 shut:pr&&{n:'Shutter',label:'SHUT',g:'cam',what:'Steps through the shutter speeds or shutter angles of the camera.',p:[93,94]},
 wb:pr&&{n:'White balance',label:'W/BAL',g:'cam',what:'Steps through the white balance settings of the camera.',p:[95]},
 airis:pr&&{n:'Auto iris',label:'AUTO IRIS',g:'cam',what:'Makes the camera set its iris for a good exposure.',use:'It needs a compatible lens with auto iris.',p:[94]},
 af:pr&&{n:'Auto focus',label:'AUTO FOCUS',g:'cam',what:'Makes the camera focus by itself.',use:'It needs a compatible lens, with auto focus switched on at the lens.',p:[94,95]},
 call:pr&&{n:'Call',label:'CALL',g:'cam',what:'Flashes the tally lights of all connected cameras, as a standby sign for the operators.',p:[99]},
 iris:pr&&{n:'Iris knob',label:'IRIS',g:'cam',what:'Opens or closes the iris of the selected camera.',use:'It needs a lens with servo control.',p:[93,94,95]},
 focus:pr&&{n:'Focus knob',label:'FOCUS',g:'cam',what:'Focuses the selected camera or remote head.',p:[95,99]},
 zoom:pr&&{n:'Zoom knob',label:'ZOOM',g:'cam',what:'Zooms the selected camera or remote head.',pos:[['Right','Zooms a remote head in'],['Left','Zooms a remote head out']],p:[95,99]},
 ylev:pr&&{n:'Level and Y adjust',label:'LEVEL, Y ADJ',g:'cam',what:'Change the brightness of the selected range.',pos:[['LEVEL','Brightness and all colors together'],['Y ADJ','Only the luminance']],p:[96]},
 sat:pr&&{n:'Saturation',label:'SAT',g:'cam',what:'Raises or lowers the amount of color in the picture.',p:[96]},
 reset:pr&&{n:'Reset buttons',label:'RESET RGB, RESET ALL, RESET LEVEL',g:'cam',what:'Undo color changes in the range you selected.',pos:[['RGB','Resets the colors, keeps the brightness'],['LEVEL','Resets brightness and color channels'],['ALL','Resets everything, also hue and contrast']],p:[96]},
 ball:pr&&{n:'Trackball',g:'cam',what:'Roll it towards a color to tint the selected range, or steer a remote camera head in PTZ mode. It also moves the center of a wipe.',use:'A faster roll gives a faster move. You can reverse the tilt direction in the Settings menu.',p:[96,98,99,114]},
 lcd:{n:'LCD screen',g:'menu',what:'Shows the program with audio meters, or a menu. The label at the top tells you what the knob controls.',p:H([85,88],[91,92,102])},
 knob:{n:'Knob',g:'menu',what:'Sets the master sound level. In a menu, turn it to move through the list and change a value.',use:H('Press a source button first to change the level of that input. After a few moments it returns to master.',undefined),p:H([85,86,88],[92,103])},
 auxb:{n:'Aux',label:'AUX',g:'menu',what:'Switches the source buttons to aux mode: they now choose what the auxiliary output shows. Press it again to go back.',warn:'You do not control the program while this button is on.',p:H([87,147],[103,147])},
 menu:{n:'Menu',label:'MENU',g:'menu',what:'Opens the menus on the LCD, and goes back a step.',p:H([82,88],[91,103])},
 set:{n:'Set',label:'SET',g:'menu',what:'Opens the highlighted menu or confirms a setting.',use:H('Outside the menus, it returns the knob to the master level.',undefined),p:H([82,86,88],[91,103])},
 hp:{n:'Headphones',g:pr?'ra':'audio',what:'Connects the headphones of your headset, for talkback and program sound.',use:'Set the balance in the audio mixer of ATEM Software Control.',p:[40,43]},
 mic:{n:'Microphone',g:pr?'ra':'audio',what:'Connects the microphone of your headset, for talkback or a voice-over.',p:[43]},
 hin:!k4&&{n:'HDMI inputs 1 to 4',label:'HDMI INPUTS',g:'rv',what:'Take cameras or a computer with HDMI as inputs 1 to 4.',use:'Set the source to the video standard of the switcher.',warn:'Copy-protected sources give no picture.',p:[11,12]},
 sin:{n:k4?'SDI inputs 1 to 8':'SDI inputs 5 to 8',label:'SDI INPUTS',g:'rv',what:k4?'Take HD or Ultra HD sources. Each input converts to the format of the switcher.':'Take cameras and other SDI sources as inputs 5 to 8.',use:k4?'For an HDMI source you need an HDMI to SDI converter.':'All sources must use the video standard of the switcher.',spec:k4&&[['Signal','12G-SDI, up to 2160p60']],p:k4?[9,10,11,12]:[9,11,16]},
 sout:{n:k4?'SDI outputs 1 to 8':'SDI outputs 5 to 8',label:'SDI OUTPUTS',g:'rv',what:'Send picture back to the cameras. Tally, camera control and talkback travel in the same signal.',use:'Connect each output to the camera with the same number.',p:[64]},
 auxo:{n:'Auxiliary output',label:'AUX',g:'rv',what:'Sends any source you choose, such as an input, a clean feed or a media player. It switches cleanly.',use:'Choose the source with the AUX button.',p:[146,147]},
 pgmo:{n:'Program output',label:'PGM',g:'rv',what:'Sends the finished program.',p:[9]},
 mv:{n:'SDI multiview output',label:'MULTI-VIEW',g:'rv',what:'Shows preview, program and eight sources on one screen.',p:[10,11]},
 mvh:{n:'HDMI multiview output',label:'MULTI-VIEW',g:'rv',what:'The same multiview for an HDMI television.',use:'No picture? Check that the television supports the video standard of the switcher.',p:[10]},
 xin:{n:'Analog audio inputs',label:'ANALOG AUDIO IN CH 1, CH 2',g:'ra',what:'Take balanced analog sound into the audio mixer.',use:'For consumer equipment you can use an RCA to XLR adapter.',spec:[['Connector','XLR, female']],p:[57,196]},
 ref:{n:'Reference input',label:'REF IN',g:'rd',what:'Takes a reference signal. The manual does not explain it; it does say that you need no genlock for your cameras.',spec:[['Signal','Tri-Sync or Black Burst (spec sheet)']],p:[11]},
 remote:{n:'Remote (RS-422)',label:'REMOTE',g:'rd',what:'Controls remote camera heads with VISCA, or works with GVG100 equipment.',use:H('Choose which one in the switcher settings of ATEM Software Control.','Several heads can be linked in a chain. Set each head to auto identity.'),spec:[['Connector','9-pin D, RS-422']],p:H([59,60],[97,98])},
 ctl:{n:'Ethernet control port',label:'CONTROL',g:'rd',what:'Connects a computer with ATEM Software Control, a control panel or HyperDeck recorders, directly or through a network.',p:[11,13,14]},
 usb:{n:'USB port',label:'USB 2.0',g:'rd',what:'Connects a computer with ATEM Setup, to update the switcher or change its network address.',p:[24,26]},
 iec:{n:'Mains power',g:'rd',what:'Takes a standard IEC power cable. The LCD and buttons light up when it has power.',spec:[['Power use (spec sheet)',k4?'70 W':'40 W'],['Mains (spec sheet)',pr&&!k4?'110 to 240 V AC':'100 to 240 V AC']],p:[10]},
 dc:pr&&{n:'DC power input',label:k4?'12-30V 6A':'12-30V 3A',g:'rd',what:'A 4 pin connector for external DC power.',use:'The spec sheet lists it next to the mains input. The manual describes a 12 V DC input as backup for other hardware, such as from a battery or UPS, but not for this model.',spec:[['Printed at the connector',k4?'12-30V, 6A':'12-30V, 3A']],p:[97,178]}
})};
const tvMenu=pr=>({title:'LCD menus',intro:'Press MENU, turn the knob to a menu and press SET. Press MENU a few times to return to the picture.',tabs:[
 {n:'Sources',p:pr?102:[82,83],items:[{n:'Program',what:'Puts any source on air at once, also one without a button, such as color bars.',warn:'It goes straight to air. Use Preview when you can.',p:[82,83]},{n:'Preview',what:'Lines up any source, so you can check it before CUT or AUTO.',p:83},{n:'Aux source',what:'Chooses the source of the auxiliary output, from more sources than the buttons offer.',p:[87,147]},{n:'Color generators',what:'Hue, saturation and luminance of the two colors. The deepest colors are at 50% luminance.',p:104}]},
 {n:'Transition',p:[82,91],items:[{n:'Type',what:'Chooses the transition for AUTO.',opts:'Mix, dip, wipe, DVE and others',p:[82,110]},{n:'Rate',what:'How long the transition takes. Each type has its own rate.',p:[91,108,110]},{n:'Dip source',what:'The picture between the old and new source.',p:112},{n:'Wipe: pattern, symmetry, position X and Y',what:'The shape of the wipe, its proportions and its center.',p:114},{n:'Wipe: direction and flip flop',what:'Normal grows from the center, reverse closes in. Flip flop changes the direction every time.',p:114},{n:'Wipe: border softness, width and fill',what:'The edge of the wipe. The fill can be any source, for example a sponsor picture.',p:[113,114]},{n:'DVE: pattern, fill source and key source',what:'The movement, and an optional graphic that moves over the change.',p:116}]},
 {n:'Keys',p:[127,140],items:[{n:'Upstream key: key and next transition',what:'Puts the key on or off air, or includes it in the next transition.',opts:'On air, off air; next transition on, off',p:[127,140]},{n:'Upstream key: key type',what:'How the key is made.',opts:'Luma, chroma, pattern, DVE',p:[127,133,136]},{n:'Upstream key: fill source',what:'The picture you want to place over the background.',p:127},{n:'Upstream key: border',what:'Color, width, softness and bevel of the edge around a DVE key, with an optional shadow.',p:[138,139]},{n:'Mask',what:'Crops the left, right, top and bottom of a key.',p:140},{n:'Downstream key: tie, rate, key and auto',what:'Links the key to the next transition, sets its fade time, cuts it on or off air, or fades it.',p:144}]},
 {n:'Audio and media',p:85,items:[{n:'Audio',what:'The settings of the audio mixer, as another way to set levels.',p:pr?93:85},{n:'Fade to black rate',what:'How long FTB takes.',p:pr?103:87}]},
 {n:'Settings',p:pr?[97,98]:83,items:[{n:'Video standard',what:'The resolution and frame rate of the switcher.',p:[10,16]},{n:'Switching mode',what:'Chooses how the source buttons work.',opts:pr?'Program/preview, A/B direct':'Program/preview (default), cut bus',p:pr?60:83},...(pr?[{n:'Remote',what:'Sets the REMOTE port for remote camera heads: choose VISCA.',p:[97,98]},{n:'VISCA: baud rate and connections',what:'Set the speed of the head. Press SET on the connections line to find connected heads; they get camera buttons 1 to 7.',p:98},{n:'PTZ',what:'The tilt direction of the trackball.',opts:'Normal, inverted',p:98}]:[])]}]});
/* the maker's spec sheets are gone from its own site; these are the maker's sheets as dealers keep them */
const SR=(u,at)=>[{n:`Blackmagic's technical specifications for this model (copy at ${at}): size, connections and drawings`,url:u},{n:'Blackmagic ATEM products (this model is no longer listed)',url:'https://www.blackmagicdesign.com/products/atemtelevisionstudio'}],FC='https://www.fullcompass.com/common/files/',
 S_HD=SR(FC+'37402-ATEMTelevisionStudioHDTechnicalSpecifications.pdf','Full Compass'),S_4K=SR(FC+'46450-BlacmagicDesignATEMTelevisionStudioPro4KTechnicalSpecifications.pdf','Full Compass'),S_PRO=SR('https://www.markertek.com/Attachments/Specifications/Blackmagic/BMD-SWATEMTVSTU!PROHD-Specifications.pdf','Markertek');
{const U=10/279.9,X=tvText({});X.pgm=X.pgmo;delete X.pgmo;def('tvs-hd','ATEM Television Studio HD','Compact HD switcher with 4 HDMI and 4 SDI inputs, and all controls on a small front panel.',X,{U,manual:MT,sources:S_HD,center:[0,.9,-2.7],dist:17,views:{panel:{n:'Front',az:0,el:3,d:15,t:[0,.9,0]},over:{n:'Whole unit',az:-26,el:24,d:17,t:[0,.8,-2.7]},keys:{n:'Buttons',az:0,el:3,d:8,t:[-1.8,.9,0]},lcd:{n:'LCD and menu',az:0,el:3,d:7,t:[2.9,.9,0]},side:{n:'Side',az:90,el:3,d:17,t:[0,.9,-2.7]},rear:{n:'Connections',az:180,el:3,d:15,t:[0,.9,-5.4]}},menus:tvMenu(0),build:hdBuild,
 gaps:['The size (279.9 x 44.5 x 175 mm with connectors) and the right side come from Blackmagic\'s spec sheet, front and rear from the drawings in the manual.','No official source shows the left side or the underside, so they are plain here.','The front uses small symbols for headphones and microphone; here they are written as words.','The manual does not explain REF IN; the spec sheet only names the signal it takes. The size of the headphone and microphone plugs is not given.']})}
const vp={panel:{n:'Panel',az:0,el:60,d:23,t:[0,1.2,0]},over:{n:'Whole unit',az:-28,el:30,d:25,t:[0,1.1,0]},mix:{n:'Transitions',az:0,el:58,d:9.5,t:[2.6,1.1,.9]},cam:{n:'Camera control',az:0,el:44,d:10.5,t:[-1.2,2.2,-3.7]},lcd:{n:'LCD and menu',az:0,el:44,d:7,t:[4,2.2,-3.7]},side:{n:'Side',az:90,el:2,d:23,t:[0,1.4,0]},rear:{n:'Connections',az:180,el:5,d:20,t:[0,1.3,-3]}};
for(const u of [0,1]){const X=tvText({pro:1,uhd:u}),Y={};for(const i in X)Y[i=='pgmo'?'pgo':i]=X[i];
 const o={U:12/422.9,manual:MT,sources:u?S_4K:S_PRO,center:[0,1,0],dist:25,views:vp,menus:tvMenu(1)};
 const b=pro(u);def(u?'tvs-pro-4k':'tvs-pro-hd',u?'ATEM Television Studio Pro 4K':'ATEM Television Studio Pro HD',u?'Desk switcher with 8 SDI inputs for Ultra HD, a full control panel, camera control and a trackball.':'Desk switcher with 4 HDMI and 4 SDI inputs, a full control panel, camera control and a trackball.',Y,{...o,build:(k,A)=>{A.rearPgm='pgo';b(k,A)},
 gaps:['The width and depth (422.9 x 302 mm) come from Blackmagic\'s spec sheet. It gives no height, so the height was measured from its drawing of the rear.','The spacing inside each group of buttons comes from the square-on drawings in the manual. The place of each group on the deck was worked out from the maker\'s photo, to within a few millimetres.',
  u?'The rear follows the connection drawing in the spec sheet; the manual does not show it.':'The rear follows the drawing in the manual.','The underside and the exact curve of the case are not shown, so they are approximate.','The drawing on manual page 91 names the two buttons at the top right BKGD and KEY 1 TIE. The text on pages 101 and 144 and the photos say DSK 1 TIE and DSK 2 TIE, and so does this page.',
  u?'The manual does not explain the number keys or LOGO. Offset color was planned for a later update.':'The manual does not explain the number keys, LOGO, REF IN or the DC power input for this model. Offset color was planned for a later update.']})}
}
