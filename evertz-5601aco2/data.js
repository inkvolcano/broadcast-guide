/* Evertz 5601ACO2: the 28 inputs in the order of the front lights (p. 25), with the names of the serial menu (p. 42) and of VistaLINK (p. 48).
   n = our name, m = serial menu, no = number in that menu, g = group on the front, f = text under the light */
const ACO={SIG:[...[1,2,3,4,5,6].map(i=>({n:'SYNC '+i,m:'Sync '+i,no:i,g:'SYNC',f:''+i})),{n:'10 MHz',m:'Ten MHz',no:11,g:'',f:'10M'},{n:'Word clock',m:'Word Clock',no:12,g:'',f:'WC'},
 ...['1-1','1-2','2-1','2-2','3-1','3-2','4-1','4-2'].map((q,i)=>({n:'SDI TG '+q,m:'TG '+q,no:21+i,g:'3G/HD/SDI TG',f:q[2]})),...[1,2].map(i=>({n:'ATG '+i,m:'ATG '+i,no:12+i,g:'ATG',f:''+i})),
 ...[1,2].map(i=>({n:'AES '+i+' unbalanced',m:'Unbalanced AES '+i,no:17+i,g:'AES',f:''+i})),{n:'DARS unbalanced',m:'Unbalanced DARS',no:20,g:'DARS',f:''},...[1,2].map(i=>({n:'AES '+i+' balanced',m:'Balanced AES '+i,no:14+i,g:'AES',f:''+i})),{n:'DARS balanced',m:'Balanced DARS',no:17,g:'DARS',f:''},
 ...[1,2].map(i=>({n:'LTC '+i,m:'LTC '+i,no:6+i,g:'LTC',f:''+i})),...[1,2].map(i=>({n:'MSC GPO '+i,m:'GPO '+i,no:8+i,g:'MSC GPI',f:''+i}))],
 /* the 14 lights below the rows; x and y are pixels of the drawing on p. 25 */
 LED:[['AUTO',270,755],['MAN',325,755],['GPI mode',436,755],['FRONT PANEL',491,755],['SELECT A',601,755],['SELECT B',656,755],['ACTIVE A',877,755],['ACTIVE B',877,806],['GPI 1',1098,755],['GPI 2',1098,806],['GPO 1',1208,755],['GPO 2',1208,806],['PSU 1',1429,755],['PSU 2',1429,806]],
 /* the lights at the start of the copy: automatic, everything present, A active */
 start:{L:'2'.repeat(56)+'20110020002022',d:'00000000',p:[1,1]},
 /* the door, drawn in millimetres; one drawing for the 3D model and the copy */
 X:p=>(p-989.5)*.1743,Y:p=>(725-p)*.1743,W:314,H:86.5,
 print(x,lw){const X=p=>157+ACO.X(p),Y=p=>43.25-ACO.Y(p),F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',t=(s,p,q,h=2.5,w=700)=>{x.font=`${w} ${h}px ${F}`;x.fillText(s,X(p),Y(q))},l=(...a)=>{x.beginPath();a.forEach((c,i)=>x[i?'lineTo':'moveTo'](X(c[0]),Y(c[1])));x.stroke()};
  x.fillStyle=x.strokeStyle='#eef0f1';x.lineWidth=.28;x.textAlign='center';x.textBaseline='middle';l([270,639],[1797,639]);l([270,683],[1797,683]);
  const grp=(s,a,b,y)=>{const m=(a+b)/2,h=s.length*5.4;t(s,m,y);if(b-a>h*2+20){l([a,y],[m-h-6,y]);l([m+h+6,y],[b,y])}};
  grp('SYNC',260,558,616);grp('3G/HD/SDI TG',701,1113,616);grp('ATG',1139,1224,616);grp('AES',1249,1334,616);grp('DARS',1374,1374,616);grp('AES',1414,1500,616);grp('DARS',1539,1539,616);grp('LTC',1580,1665,616);t('MSC GPI',1733,616);
  ACO.SIG.forEach((s,i)=>t(s.f,270+i*55.2,661,2.3));t('A',1807,639,3);t('B',1807,683,3);[1,2,3,4].forEach(i=>grp(''+i,590+i*110.4,668+i*110.4,705));t('UNBALANCED',1319,705);t('BALANCED',1484,705);
  t('AUTO',270,733);t('MAN',325,733);t('GPI',436,733);t('FRONT',491,716);t('PANEL',491,733);t('A',601,733);t('B',656,733);t('CHANGEOVER',298,777);t('MANUAL',464,777);t('CONTROL',464,794);t('MODE',464,811);t('SELECT',629,777);l([350,733],[380,733],[381,776],[424,776]);l([518,733],[546,733],[547,776],[598,776]);
  for(const[s,p]of[['ACTIVE',877],['GPI',1098],['GPO',1208],['PSU',1429]]){t(s,p,781);t(s=='ACTIVE'?'A':'1',p+21,755,2.3);t(s=='ACTIVE'?'B':'2',p+21,806,2.3)}
  t('AUTOMATIC',1669,730,5);t('CHANGEOVER',1669,763,5);t('model 5601ACO2',1669,794,4,500)},
 led:c=>c=='2'?'#54e81f':c=='1'?'#2c6a1a':'#3b3f3c'};
/* VistaLINK tabs in the order of the pictures: groups of [title, rows] */
ACO.FAULTS={'Analog Faults':[['Analog TG',['A','B'].flatMap(b=>[1,2].map(i=>['Analog TG Loss Bank '+b+' TG '+i,b,15+i]))],['Analog Sync',['A','B'].flatMap(b=>[1,2,3,4,5,6].map(i=>['Analog Sync Loss Bank '+b+' Ch '+i,b,i-1]))]],
 '3G HD SDI TG Faults':[['3G HD SDI TG',['A','B'].flatMap(b=>['1-1','1-2','2-1','2-2','3-1','3-2','4-1','4-2'].map((q,i)=>['TG Loss Bank '+b+' Ch '+q,b,8+i]))]],
 'AES DARS Faults':[['AES DARS',['A','B'].flatMap(b=>[['Balanced 1',21],['Balanced 2',22],['Balanced',23],['Unbalanced 1',18],['Unbalanced 2',19],['Unbalanced',20]].map(([n,i])=>['DARS Loss Bank '+b+' '+n,b,i]))]],
 'LTC Faults':[['LTC',['A','B'].flatMap(b=>[1,2].map(i=>['LTC Loss Bank '+b+' Ch '+i,b,23+i]))]],
 'MSC GPO Faults':[['MSC GPO',['A','B'].flatMap(b=>[1,2].map(i=>['Bank '+b+' GPO '+i+' Active',b,25+i]))]],
 'Faults':[['Ten MHz',[['10 MHz Loss Bank A','A',6],['10 MHz Loss Bank B','B',6]]],['Word Clock',[['Word Clock Loss Bank A','A',7],['Word Clock Loss Bank B','B',7]]],['Current Output',[['Switch 2 Bank A','x'],['Switch 2 Bank B','x']]],['Power Supply',[['Right Power Supply','p',1],['Left Power Supply','p',0]]],['Fan',[['Left Front Fan','f',0],['Left Rear Fan','f',1],['Right Front Fan','f',2],['Right Rear Fan','f',3]]],['Door Open',[['Door Open','d']]]]};
