/* AJA FiDO fiber converters: facts from the two manuals, and the 3D models. Read by the guides and by the working copy (fidoui.js).
   Model id: t r 2t 2r tr 4t 4r, then -sc or -st for the connector, then 12 for the 12G series. */
{
const IMG='https://d26ddnfpy9hzf8.cloudfront.net/aja-web/public/assets/products/img/';
// tx: optical power min and max, rx: sensitivity (function of the rate for 12G) and overload, all in dBm. io, bd, sp: pages with the connections, block diagram and specifications
const S3={tx:[-5,0],rx:[-18,-3]},ST3={tx:[-8,-3],rx:[-18,-3]};
const F=window.FIDO={
't':{t:'FiDO-T',k:'t',...S3,w:'2 W',lb:'0.3 kg',io:7,bd:6,sp:13,mm:26,ph:'109/fido_t_3600px.png'},
'r':{t:'FiDO-R',k:'r',...S3,w:'2 W',lb:'0.3 kg',io:7,bd:6,sp:14,mm:27,ph:'108/fido_r_3600px.png'},
'tr':{t:'FiDO-TR',k:'tr',...S3,w:'3 W',lb:'0.2 kg',io:8,bd:6,sp:12,mm:25,ph:'123/fido_tr_3600px.png'},
'2t':{t:'FiDO-2T',k:'2t',...S3,w:'3 W',lb:'0.3 kg',io:8,bd:6,sp:15,mm:28,ph:'111/fido_2t_3600px.png'},
'2r':{t:'FiDO-2R',k:'2r',...S3,w:'3 W',lb:'0.3 kg',io:8,bd:6,sp:16,mm:29,ph:'110/fido_2r_3600px.png'},
'4t':{t:'FiDO-4T',k:'4t',...S3,w:'5 W',lb:'0.4 kg',io:10,bd:6,sp:17,mm:30,ph:'105/fido_4t_3600px_v2.png'},
'4r':{t:'FiDO-4R',k:'4r',...S3,w:'5 W',lb:'0.4 kg',io:10,bd:6,sp:18,mm:31,ph:'104/fido_4r_3600px.png'},
't-sc':{t:'FiDO-T-SC',k:'t',c:'SC',...S3,w:'2 W',lb:'0.3 kg',io:7,bd:6,sp:19},
'r-sc':{t:'FiDO-R-SC',k:'r',c:'SC',...S3,w:'2 W',lb:'0.3 kg',io:7,bd:6,sp:20},
't-st':{t:'FiDO-T-ST',k:'t',c:'ST',...ST3,w:'2 W',lb:'0.3 kg',io:7,bd:6,sp:21},
'r-st':{t:'FiDO-R-ST',k:'r',c:'ST',...ST3,w:'2 W',lb:'0.3 kg',io:8,bd:6,sp:22},
'4t-st':{t:'FiDO-4T-ST',k:'4t',c:'ST',...ST3,w:'5 W',lb:'0.4 kg',io:9,bd:6,sp:23},
'4r-st':{t:'FiDO-4R-ST',k:'4r',c:'ST',...ST3,w:'5 W',lb:'0.4 kg',io:9,bd:6,sp:24},
't12':{t:'FiDO-T-12G',k:'t',g:1,tx:[-5,.5],rx:[-14,-2,-10,-10],io:5,bd:4,sp:9,ph:'322/fido_t_12g_3600px.png'},
't12-st':{t:'FiDO-T-12G-ST',k:'t',c:'ST',g:1,tx:[-5,2],rx:[-14,-2,-10,-10],io:6,bd:4,sp:10},
'2t12':{t:'FiDO-2T-12G',k:'2t',g:1,tx:[-5,.5],rx:[-10,-2,-10,-9],io:6,bd:5,sp:11,ph:'304/fido_2t_12g_3600px.png'},
'r12':{t:'FiDO-R-12G',k:'r',g:1,tx:[-5,.5],rx:[-14,-2,-10,-10],io:6,bd:5,sp:12,ph:'316/fido_r_12g_3600px.png'},
'r12-st':{t:'FiDO-R-12G-ST',k:'r',c:'ST',g:1,tx:[-5,2],rx:[-14,-2,-10,-10],io:7,bd:5,sp:13},
'2r12':{t:'FiDO-2R-12G',k:'2r',g:1,tx:[-5,.5],rx:[-10,-2,-10,-9],io:7,bd:5,sp:14,ph:'298/fido_2r_12g_3600px.png'},
'tr12':{t:'FiDO-TR-12G',k:'tr',g:1,tx:[-5,2],rx:[-14,-2,-10,-10],io:7,bd:5,sp:15,ph:'328/fido_tr_12g_3600px_v2.png'}};
for(const id in F){const f=F[id];f.c??='LC';if(f.g)Object.assign(f,{w:'2 W',lb:'0.2 kg'});if(f.ph)f.ph=IMG+f.ph}
window.FIDO_MM={tx:[-7,-2],rx:[-15,0]};
window.FIDO_RATES={sd:['SD-SDI','270 Mbps',3],hd:['HD-SDI','1.5 Gbps',3],'3g':['3G-SDI','3 Gbps',3],'6g':['6G-SDI','6 Gbps',12],'12g':['12G-SDI','12 Gbps',12],asi:['DVB-ASI','compressed video stream',3],oth:['Another rate','inside the range of the unit',3]};
window.FIDO_MAN={3:{name:'FiDO 3G series manual (PDF)',url:'https://www.aja.com/support/item-download/10342/AJA_FiDO-3G-Series_Manual_v1.3.pdf',date:'version 1.3'},12:{name:'FiDO 12G series manual (PDF)',url:'https://www.aja.com/support/item-download/9429/AJA_FiDO-12G-Series_Manual_v1.4.pdf',date:'version 1.4'}};
// channels: which connector feeds which outputs, and the light that shows a locked input. s SDI side, f fiber side
const n4=[1,2,3,4];
window.FIDO_CH=f=>({t:[{i:'in',l:'sdi',o:['f1','out']}],r:[{i:'f1',l:'opt',o:['out1','out2']}],tr:[{i:'in',l:'sdi',o:['f1']},{i:'f2',l:'opt',o:['out']}],
 '2t':[1,2].map(n=>({i:'in'+n,l:'sdi'+n,o:['f'+n]})),'2r':[1,2].map(n=>({i:'f'+n,l:'opt'+n,o:['out'+n]})),'4t':n4.map(n=>({i:'in'+n,l:'lk'+n,o:['f'+n]})),'4r':n4.map(n=>({i:'f'+n,l:'lk'+n,o:['out'+n]}))}[f.k]);
window.FIDO_NAME=(f,p)=>{const n=p.match(/\d$/)?.[0]||'',s=/[24]/.test(f.k);if(p[0]=='f'){const out=/t$/.test(f.k)||f.k=='tr'&&n==1;return `Optical ${out?'out':'in'}${s?' '+n:''}`}return `SDI ${p.startsWith('in')?'in':'out'}${n&&s?' '+n:f.k=='r'?n==1?' (upper)':' (lower)':''}`};

// ---- 3D models. Print measured in AJA's photos: U converts photo pixels to mm. H height of a line in the photo, w start and end
const lay=(ox,oy,e,sx=13.17,sz=sx)=>{const X=v=>+((v*(e.f||1)-ox)/sx).toFixed(2),Z=v=>+((v*(e.f||1)-oy)/sz).toFixed(2);return {T:e.T.map(([t,a,b,z])=>[t,X(a),X(b),Z(z),0]),A:e.A.map(([x,z,d])=>[X(x),Z(z),d]),dots:e.D.map(([id,x,z,l])=>[id,X(x),Z(z),l])}};
const two=(a,b,x0,x1,y,h,w)=>[[a,x0,x1,y],[b,(x0+x1)/2-w/2,(x0+x1)/2+w/2,y+h]],P12='12G-SDI',SUB='SD/HD/3G SDI';
// name and lights of the versions with another connector, from the pictures in the manual
const alt=(e,from,to,w,drop)=>({...e,T:e.T.map(q=>{if(q[0]!=from)return q;const c=(q[1]+q[2])/2;return [to,c-w/2,c+w/2,q[3]]}),D:e.D.filter(d=>d[0]!=drop)});
const L={
t:[162,23,{T:[...two('OPTICAL','OUT',297,408,171,31,53),['POWER',211,307,424],['5-20 VDC',211,306,449],['PWR',528,588,330],['SDI',744,787,330],['FiDO-T',694,908,432],[SUB+' TO OPTICAL FIBER',536,1064,484],['SDI',1206,1248,167],['IN',1214,1239,197],['SDI',1218,1261,419],['OUT',1213,1266,449]],A:[[212,183,-1],[1279,184,-1],[1281,432,1]],D:[['pwr',557,369,'pw'],['sdi',767,369,'l0']]}],
r:[163,20,{T:[...two('OPTICAL','IN',305,416,132,30,24),['POWER',219,314,407],['5-20 VDC',219,314,431],['PWR',538,597,330],['OPT',643,696,330],['FiDO-R',699,920,416],['OPTICAL FIBER TO '+SUB,544,1074,467],['SDI',1223,1265,127],['OUT',1217,1270,158],['SDI',1223,1265,402],['OUT',1217,1270,432]],A:[[219,144,1],[1290,144,1],[1290,414,1]],D:[['pwr',566,366,'pw'],['opt',670,366,'l0']]}],
tr:[163,20,{T:[...two('OPTICAL','OUT',309,420,148,31,54),...two('OPTICAL','IN',309,420,252,30,25),['POWER',222,317,424],['5-20 VDC',222,317,449],['PWR',541,600,324],['OPT',651,703,324],['SDI',759,801,324],['FiDO-TR',684,946,434],['OPTICAL FIBER - '+SUB+' TRANSCEIVER',444,1185,484],['SDI',1223,1265,173],['IN',1232,1256,203],['SDI',1236,1279,419],['OUT',1231,1283,450]],A:[[222,160,-1],[222,266,1],[1298,189,-1],[1298,432,1]],D:[['pwr',560,367,'pw'],['opt',668,367,'l1'],['sdi',773,367,'l0']]}],
'2t':[170,23,{T:[...two('OPTICAL','OUT1',304,415,143,30,65),...two('OPTICAL','OUT2',304,415,246,30,66),['POWER',222,317,417],['5-20 VDC',222,317,442],['PWR',536,595,322],['SDI1',642,698,322],['SDI2',745,801,322],['FiDO-2T',683,934,427],['DUAL '+SUB+' TO OPTICAL FIBER',493,1123,477],['SDI',1214,1256,184],['IN1',1216,1253,214],['SDI',1227,1268,412],['IN2',1229,1267,442]],A:[[218,154,-1],[218,259,-1],[1288,200,-1],[1288,426,-1]],D:[['pwr',566,369,'pw'],['sdi1',672,369,'l0'],['sdi2',776,369,'l1']]}],
'2r':[170,25,{T:[...two('OPTICAL','IN2',309,420,153,30,39),...two('OPTICAL','IN1',309,420,256,30,38),['POWER',227,322,422],['5-20 VDC',227,322,447],['PWR',541,600,329],['OPT2',643,708,329],['OPT1',745,809,329],['FiDO-2R',683,941,436],['DUAL OPTICAL FIBER TO '+SUB,500,1122,486],['SDI',1217,1258,162],['OUT2',1204,1270,192],['SDI',1217,1258,408],['OUT1',1204,1269,437]],A:[[224,164,1],[224,269,1],[1290,179,1],[1290,422,1]],D:[['pwr',564,369,'pw'],['opt2',671,369,'l1'],['opt1',775,369,'l0']]}],
t12:[177,23,{T:[...two('OPTICAL','OUT',311,422,179,30,53),['POWER',230,325,433],['5-20 VDC',230,325,458],['PWR',543,601,328],['SDI',759,801,328],['FiDO-T-12G',635,993,441],[P12+' TO OPTICAL FIBER',597,1032,493],['SDI',1220,1262,174],['IN',1229,1254,204],['SDI',1233,1275,428],['OUT',1227,1279,458]],A:[[225,190,-1],[1294,190,-1],[1295,440,1]],D:[['pwr',571,367,'pw'],['blank',678,367,'x'],['sdi',782,367,'l0']]}],
r12:[163,22,{f:1.29,T:[...two('OPTICAL','IN',232,317,133,24,20),['POWER',165,239,330],['5-20 VDC',165,239,350],['PWR',413,459,249],['OPT',505,544,249],['FiDO-R-12G',482,768,337],['OPTICAL FIBER TO '+P12,455,795,377],['SDI',941,974,129],['OUT',936,978,153],['SDI',943,975,327],['OUT',938,979,351]],A:[[164,142,1],[999,142,1],[1001,337,1]],D:[['pwr',436,286,'pw'],['opt',519,286,'l0'],['blank',600,286,'x']]}],
tr12:[163,22,{f:1.29,T:[...two('OPTICAL','OUT',232,317,106,24,42),...two('OPTICAL','IN',232,317,186,24,20),['POWER',165,239,319],['5-20 VDC',165,239,339],['PWR',412,457,260],['OPT',497,537,260],['SDI',581,612,260],['FiDO-TR-12G',466,781,326],['OPTICAL FIBER '+P12+' TRANSCEIVER',380,866,366],['SDI',939,971,121],['IN',946,965,144],['SDI',949,981,316],['OUT',945,985,339]],A:[[165,115,-1],[165,197,1],[996,133,-1],[996,325,1]],D:[['pwr',435,285,'pw'],['opt',518,285,'l1'],['sdi',599,285,'l0']]}],
'2t12':[163,23,{f:1.29,T:[...two('OPTICAL','OUT1',232,318,117,23,51),...two('OPTICAL','OUT2',232,318,197,24,52),['POWER',169,243,330],['5-20 VDC',169,243,349],['PWR',412,457,257],['SDI1',495,537,257],['SDI2',575,618,257],['FiDO-2T-12G',469,776,337],['DUAL '+P12+' TO OPTICAL FIBER',415,832,376],['SDI',938,971,138],['IN1',939,968,161],['SDI',948,981,325],['IN2',949,979,349]],A:[[166,126,-1],[166,208,-1],[996,150,-1],[996,336,-1]],D:[['pwr',434,286,'pw'],['sdi1',516,286,'l0'],['sdi2',597,286,'l1']]}],
'2r12':[163,22,{f:1.29,T:[...two('OPTICAL','IN1',232,318,116,23,28),...two('OPTICAL','IN2',232,318,196,23,29),['POWER',169,243,325],['5-20 VDC',169,243,345],['PWR',412,457,253],['OPT2',492,543,253],['OPT1',572,621,253],['FiDO-2R-12G',467,779,336],['DUAL OPTICAL FIBER TO '+P12,415,832,375],['SDI',938,971,132],['OUT2',930,980,155],['SDI',938,971,313],['OUT1',930,980,337]],A:[[166,125,1],[166,206,1],[996,144,1],[996,325,1]],D:[['pwr',434,286,'pw'],['opt2',516,286,'l1'],['opt1',597,286,'l0']]}],
'4t':[138,42,{T:[...[2,1,4,3].map((n,i)=>['OPTICAL OUT '+n,238,388,[155,287,418,549][i]]),['POWER',174,247,714],['5-20 VDC',174,247,733],['FiDO-4T',490,691,622],['QUAD '+SUB+' TO OPTICAL FIBER',342,838,660],...n4.flatMap((n,i)=>[['SDI IN '+n,893,967,[200,362,524,686][i]],['LOCK',974,1029,[235,396,556,720][i]]])],A:[...[155,287,418,549].map(z=>[174,z,-1]),...[200,362,524,686].map(z=>[982,z,-1])],D:[['pwr',207,759,'pw'],...n4.map((n,i)=>['lk'+n,953,[233,394,553,720][i],'l'+i])]},7.98,8.08],
'4r':[137,42,{T:[...n4.flatMap((n,i)=>[['OPTICAL IN '+n,238,366,[136,275,414,553][i]],['LOCK',170,226,[179,318,457,596][i]]]),['POWER',170,244,727],['5-20 VDC',170,244,747],['FiDO-4R',485,687,628],['QUAD OPTICAL FIBER TO '+SUB,338,833,670],...n4.map((n,i)=>['SDI OUT '+n,862,957,[184,355,526,697][i]])],A:[...[136,275,414,553].map(z=>[171,z,1]),...[184,355,526,697].map(z=>[977,z,1])],D:[['pwr',205,769,'pw'],...n4.map((n,i)=>['lk'+n,244,[180,318,457,596][i],'l'+i])]},7.98,8.08]};
const V=(b,f)=>[b[0],b[1],f(b[2]),...b.slice(3)];
L['t-sc']=V(L.t,e=>alt(e,'FiDO-T','FiDO-T-SC',416));L['t-st']=V(L.t,e=>alt(e,'FiDO-T','FiDO-T-ST',407));L['r-sc']=V(L.r,e=>alt(e,'FiDO-R','FiDO-R-SC',427));L['r-st']=V(L.r,e=>alt(e,'FiDO-R','FiDO-R-ST',418));
L['t12-st']=V(L.t12,e=>alt(e,'FiDO-T-12G','FiDO-T-12G-ST',522,'blank'));L['r12-st']=V(L.r12,e=>alt(e,'FiDO-R-12G','FiDO-R-12G-ST',420,'blank'));
L['4t-st']=V(L['4t'],e=>{const a=alt(e,'FiDO-4T','FiDO-4T-ST',276);let i=0;a.T=a.T.map(q=>/^OPT/.test(q[0])?['OPTICAL OUT '+(++i),...q.slice(1)]:q);return a});
L['4r-st']=V(L['4r'],e=>{const Z=[153,288,423,558],m=z=>{const i=[136,275,414,553].indexOf(z),j=[179,180,318,457,596].indexOf(z);return i>=0?Z[i]:j>=0?Z[Math.max(0,j-1)]+43:z},a=alt(e,'FiDO-4R','FiDO-4R-ST',283);return {...a,T:a.T.map(q=>/^(OPT|LOCK)/.test(q[0])?[q[0],q[1],q[2],m(q[3])]:q),A:a.A.map(q=>q[0]==171?[q[0],m(q[1]),q[2]]:q),D:a.D.map(q=>q[0]=='pwr'?q:[q[0],q[1],m(q[2]),q[3]])}});

window.FIDO_BUILD=id=>k=>{const f=F[id],big=/4/.test(f.k),q=lay(...[L[id][0],L[id][1],L[id][2],L[id][3],L[id][4]]),P=AJAParts(k,.075),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T;
 const CER=P.dk('#e9e6dc',.4),BLUE=P.dk('#0c1c86',.5),LBL=P.dk('#0c3a70',.6),CAST=P.paint('#85888a',.45),part=(i,g,o={})=>k.part(i,g,{zoom:4,press:0,...o});
 const hex=(r,h,m)=>pl(Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+Math.PI/6),r*Math.sin(i*Math.PI/3+Math.PI/6)]),h,m,.35),thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.75)put(g,rg(r,r-.6,.42,m),0,0,z);put(g,rg(r-.35,r-1.4,b-a,m),0,0,a)};
 // bayonet of an ST connector: open cylinder with a slot and two lugs
 const bay=(g,z0,z1)=>{const h=z1-z0;put(g,rg(4.1,3.2,h*.42,NI),0,0,z0);const a=.17,A=Math.PI+a,B=2*Math.PI-2*a,at=(r,i)=>[r*Math.cos(A+B*i/40),r*Math.sin(A+B*i/40)],arc=[];for(let i=0;i<=40;i++)arc.push(at(4,i));for(let i=40;i>=0;i--)arc.push(at(3.2,i));put(g,pl(arc,h*.58,NI),0,0,z0+h*.42);put(g,cy(3.2,h*.45,HOLE),0,0,z0);put(g,cy(1.25,h*.7,CER),0,0,z0);for(const e of [1,-1]){const l=new T.Group;l.add(cy(.7,1,NI,{seg:16}));l.rotation.x=-e*Math.PI/2;put(g,l,0,e*3.9,z0+h*.62)}};
 const cage=o=>{const g=P.sfp(15.4,10.6);g.rotation.z=-Math.PI/2;o.add(g)},turn=g=>{g.rotation.z=-Math.PI/2;return g};
 // one LC port, q -1 upper, 1 lower; blocked ports are filled with metal
 const port=(z,open)=>{const g=new T.Group;if(open){put(g,bx(4.9,5.8,.1,HOLE),0,0,.03);put(g,cy(1.25,.5,CER),0,-.3,.04);put(g,bx(2,1.3,.12,HOLE),0,3.4,.03);put(g,rg(1.9,1.3,.12,NI2),0,-.3,.05)}else{put(g,rb(5.3,6.6,1.2,.3,CAST,.2),0,.2,0);put(g,bx(3.4,.5,.1,NI2),0,1.6,1.2)}return g};
 const lc=(up,lo)=>()=>{const o=new T.Group,g=new T.Group,D=f.g?9.2:big?11.2:8.8;cage(o);put(g,rb(13.3,8.7,D-2,.3,big?NI:f.g?CAST:NI,.15),0,0,2);
  if(f.g){put(g,rb(12.9,.5,2,.1,LBL,.05),0,4.45,4.7);const tri=(x,d)=>{const t=P.flat(pl([[d*1.3,0],[-d*.9,1],[-d*.9,-1]],.04,P.ink('#ffffff'))),h=new T.Group;t.rotation.x=-Math.PI/2;h.add(t);put(g,h,x,4.72,5.7)};const out=/t$/.test(f.k);
   // white marks on the blue strip: away from the unit for an output, to the unit for an input
   const mark=(x,o2)=>{const m=P.flat(pl(o2?[[-1,-.8],[1,-.8],[0,.9]]:[[-1,.8],[1,.8],[0,-.9]],.05,P.ink('#ffffff'))),h=new T.Group;m.rotation.x=-Math.PI/2;m.scale.y=-1;h.add(m);put(g,h,x,4.98,5.7)};if(up)mark(-4,f.k=='tr'||out);if(lo)mark(4,f.k!='tr'&&out);put(g,rb(13.7,9.1,2.4,.4,CAST,.2),0,0,D-2.4)}
  else if(!big){put(g,rb(8.4,1,1.5,.35,BLUE,.2),0,4.9,6.1);for(const e of [-1,1]){put(g,bx(.55,.55,5.4,NI2),e*6.4,4.6,4);put(g,bx(.55,9.2,.55,NI2),e*6.4,0,D+.1)}put(g,bx(13.3,.55,.55,NI2),0,-4.5,D+.1);for(const e of [-1,1])put(g,bx(1.4,1.4,.2,HOLE),e*3.6,4.3,2.6)}
  else for(const e of [-1,1]){put(g,rb(4.6,.5,5,.2,NI2,.1),e*3.4,4.5,4.4);put(g,bx(1.6,.3,2.4,HOLE),e*1.1,4.45,4)}
  put(g,bx(.5,8.2,.3,NI2),0,0,D);o.add(turn(g));part('sfp'+(lc.n?lc.n:''),o,{at:[0,0,.1]});
  const w=new T.Group;for(const [i,x] of [[up,-3.15],[lo,3.15]]){const h=port(D,!!i);put(g,h,x,0,D);if(i)part(i,h,{zoom:3})}w.add(o);return w};
 const K={
  mod(){return lc(...{t:['f1',0],r:[0,'f1'],tr:['f1','f2'],'2t':['f1','f2'],'2r':f.g?['f1','f2']:['f2','f1']}[f.k])()},
  m1(){lc.n=1;const g=lc(...(f.k=='4t'?['f2','f1']:['f1','f2']))();lc.n='';return g},m2(){lc.n=2;const g=lc(...(f.k=='4t'?['f4','f3']:['f3','f4']))();lc.n='';return g},
  sc(){const o=new T.Group,g=new T.Group,W=13.4,H=10,D=13;cage(o);put(g,P.holed(P.rr(W,H,.4),[P.rr(9.4,7.8,.2,0,-.3)],D-2,NI,.15),0,0,2);put(g,bx(9.4,7.8,.1,P.dk('#17181a',.8)),0,-.3,5);put(g,rg(2.6,1.3,5,P.dk('#0e0f10',.7)),0,-.3,5);put(g,cy(1.25,4.4,CER),0,-.3,5);for(const e of [-1,1])put(g,bx(1.3,5.6,5.5,P.dk('#141516',.7)),e*4.1,-.3,5.1);put(g,rb(9.6,1.1,1.6,.35,BLUE,.2),0,5.1,8);for(const e of [-1,1]){put(g,bx(.55,.55,D-7.6,NI2),e*6.3,5,8);put(g,bx(.55,10.6,.55,NI2),e*6.4,0,D+.05)}put(g,bx(13.2,.55,.55,NI2),0,-5.1,D+.05);const sl=bx(3.6,.2,1.1,HOLE);put(g,sl,2.6,5.02,5);o.add(turn(g));part('sfp',o,{at:[0,0,.1]});const h=new T.Group;put(h,bx(8.8,7.2,.05,P.dk('#101112',.9)),0,0,0);put(g,h,0,-.3,5.02);const hit=new T.Group;put(hit,rg(2.7,1.3,.1,P.dk('#2a2c2e',.6)),0,0,0);put(g,hit,0,-.3,10);part('f1',hit,{zoom:3});const w=new T.Group;w.add(o);return w},
  stm(){const o=new T.Group,g=new T.Group,j=new T.Group;cage(o);put(g,rb(13.2,9,5.4,.3,CAST,.15),0,0,2);for(const e of [-1,1]){const h=new T.Group;h.add(cy(1.4,.5,NI));put(h,bx(1.7,.35,.06,HOLE),0,0,.48);put(h,bx(.35,1.7,.06,HOLE),0,0,.48);h.rotation.x=-Math.PI/2;put(g,h,e*4.6,4.5,4.8)}put(g,rb(3,.3,3,.2,HOLE,.1),0,4.45,3.4);put(g,rb(15,9.4,.8,.3,CAST,.1),0,-.2,7.2);o.add(turn(g));part('sfp',o,{at:[0,0,.1]});thread(j,4.9,8,11.4,NI);bay(j,11,19.4);put(g,j,0,0,0);part('f1',j,{zoom:4});const w=new T.Group;w.add(o);return w},
  st(){const o=new T.Group,g=new T.Group;put(g,cy(8,.8,NI2));put(g,hex(big?7.6:7.4,2.5,NI),0,0,.6);thread(g,5.4,3,4.4,NI);bay(g,4,big?14.4:13.6);o.add(turn(g));return o}};
 const Q=big?{kind:'box',ar:.94,W:116.84,D:102.11,H:21.6,S:[2.7,113.5,2.8,99],l:[...(f.c=='ST'?q.A.filter(a=>a[0]<10).map((a,i)=>['st','f'+(i+1),a[1],10.8]):[['m1',null,22.4,10.8],['m2',null,54.6,10.8]]),['pwr','power',84.2,10.4]],r:[19.7,40.4,61,80.2].map((z,i)=>['bnc',(f.k=='4t'?'in':'out')+(i+1),z,10.8])}
  :{kind:'plate',ar:.8,coat:'#3c3e41',W:93.8,D:43.5,H:21.6,S:[1.3,91.9,2.45,41],cz:.86,top:{v:[[10,8],[18.5,8],[75.3,8],[83.8,8]],s:[[27.9,8],[65.9,8]]},l:[[f.c=='SC'?'sc':f.c=='ST'?f.g?'stm':'st':'mod',f.c=='ST'&&!f.g?'f1':null,13.5,10.9],['pwr','power',33,10.3]],r:({t:['in','out'],r:['out1','out2'],tr:['in','out'],'2t':['in1','in2'],'2r':['out2','out1']}[f.k]).map((p,i)=>['bncs',p,i?31.5:12,10.8])};
 const M=AJAMini(k,{...Q,...q,K});
 if(!big)for(const [a,b,z] of [[17.8,74.3,1.65],[20.5,76.5,41.95]]){put(M.F,bx(b-a,1.25,.12,P.dk('#101113',.8)),M.X((a+b)/2),M.Y(z),-.16)}
 M.follow(()=>{})};
}
