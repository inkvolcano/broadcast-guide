/* Button places of the Karrera panels in mm, from the left and back edge.
   Places: straight-on picture of the KARR-PNL-300-35 in the K-Frame catalog (page 13). Names, and the transition area with six keyers: figures 30, 65, 102 and 105 of the user manual.
   One entry: [control, x, y, width, height, legend]. */
const KAR_PANEL=big=>{const K=[],D=[],s=9.4,b=12.4,a=(c,x,y,l='',w=s,h=w)=>K.push([c,+x.toFixed(1),+y.toFixed(1),w,h,l]),dx=big?0:-186.6,dy=big?0:-130,G=big?7:5;
const row=(c,x,y,p,L)=>L.forEach((l,i)=>l!=null&&a(c,x+i*p,y,l));
const stripe=y=>{for(let g=0;g<G;g++){for(let i=0;i<5;i++){const x=49+g*93.4+i*18;a('s-key',x,y+77.6);a('s-a',x,y+134.9,'',b);a('s-b',x,y+156.3,'',b)}D.push(['s-disp',41+g*93.4,y+89,128.5+g*93.4,y+120])}
 const x=dx+707.5;row('d-key',dx+589,y+56.3,18.45,['Key\n1','Key\n2','Key\n3','Key\n4','Key\n5','Key\n6']);a('d-bus',x,y+56.3,'U1');a('d-bus',x+18.5,y+56.3,'U2');a('d-hold',x+37.5,y+56.3,'Src\nHold');
 a('d-emem',x,y+77.6,'EMEM');a('d-mac',x+18.5,y+77.6,'Macro');a('d-rules',x+37.5,y+77.6,'Rules\nHold');a('d-pri',x,y+105.8,'Pri');a('d-pri',x+18.5,y+105.8,'Sec');
 [['A','C','3rd'],['B','D','2nd']].forEach((r,j)=>r.forEach((l,i)=>a(i==2?'d-shift':'d-bus',x+i*18.7,y+134.9+j*21.4,l)))};
const pad=(m,x,y)=>{/* x, y = first button of the first row of numbers */
 D.push([m+'-disp',x-8,y-47.5,x+80,y-15]);a(m+'-menu',x+92,y-43.2,'Menu');a(m+'-none',x+92,y-21.4);
 [['Lrn','7','8','9','Bank\n3/7','Pause'],['Seq','4','5','6','Bank\n2/6','Rev'],['Diss','1','2','3','Bank\n1/5','Rwd'],['Bank','\u2022','0','-/+','Bank\n0/4','Run']].forEach((r,j)=>r.forEach((l,i)=>a(m+'-'+(i==0?['lrn','seq','dis','bank'][j]:i==4?'bnk':i==5?['pause','rev','rwd','run'][j]:l=='-/+'?'sign':'num'),x+i*18.4,y+j*21.4,l)))};
const trans=(x,y)=>{/* x = left edge of the display, y = stripe */
 D.push(['t-disp',x,y+45,x+142,y+100]);const c=x+14.4,p=18.9;row('t-elem',c+p,y+113.6,p,['Key\n1','Key\n2','Key\n3','Key\n4','Key\n5','Key\n6']);a('t-prior',c,y+113.6,'Key\nPrior');
 a('t-none',c,y+134.9);row('t-type',c+p,y+134.9,p,['Mix','Wipe\n1','Wipe\n2','User\n1','User\n2']);a('t-pvw',c+6*p,y+134.9,'Trans\nPVW');
 a('t-elem',c,y+156.3,'Bkgd');a('t-cut',c+37.5,y+155.6,'Cut',15);a('t-auto',c+76,y+155.6,'Auto',15);D.push(['t-ratedisp',c+47.5,y+149.5,c+66,y+163]);a('t-blk',c+6*p,y+156.3,'Pst\nBLK');
 [1,2,3,4,5,6].forEach((n,i)=>a('t-ktr',x+232,y+50+i*21.25,'Key '+n+'\nTrans'));L.push([x+182,y+110])};
const L=[],o=big?0:dy,Y=big?[0,150,299.7]:[20,169.7];
Y.forEach(stripe);
if(big){trans(777,0);pad('l',1050,91.9)}
const y2=Y[big?1:0],y3=Y[big?2:1];
pad('l',dx+774.5,y2+91.9);trans(dx+889,y2);trans(dx+777,y3);
/* multi-function area, figure 30 and figure 65 */
const mx=dx+1174,ry=dx+1316,h=j=>y2+48.9+j*21.45;
row('f-me',mx,h(0),18.9,['ME\n1','ME\n2','ME\n3','ME\n4','PGM','eDPM']);row('f-key',mx,h(1),18.9,['Key\n1','Key\n2','Key\n3','Key\n4','Key\n5','Key\n6']);row('f-bus',mx,h(2),18.9,['A','B','C','D','U1','U2']);
a('f-idpm',mx,h(3),'iDPM\nOn');a('f-2dpm',mx+18.9,h(3),'2DPM\nOn');a('f-adel',mx+46.5,h(3),'Auto\nDeleg');a('f-glob',mx+76,h(3),'Pri\nGlob');a('f-glob',mx+95,h(3),'Sec\nGlob');
a('f-addv',mx+9,h(4),'Addv\nKey');a('f-fill',mx+28,h(4),'Matte\nFill');a('f-setup',mx+47,h(4),'Auto\nSetup');a('f-vkey',mx+66,h(4),'Video\nKey');a('f-show',mx+85,h(4),'Show');row('f-ktype',mx+19,h(5),18.9,['Lin','Lum','Chr','Pst\nPtn']);
a('f-dpm',ry,h(0),'DPM');a('f-dpm',ry+18.9,h(0),'2DPM');a('f-shdw',ry,h(1),'Shdw');a('f-menu',ry+18.9,h(1),'Menu');a('f-wipe',ry,h(2),'Wipe\n1');a('f-wipe',ry+18.9,h(2),'Wipe\n2');a('f-kwipe',ry,h(3),'Key\nWipes');a('f-src',ry+18.9,h(3),'Src');
row('f-pos',ry,h(4),18.9,['Loc\n3D','Size\nLoc','Spin']);row('f-axis',ry,h(5),18.9,['X','Y','Z']);a('f-det',ry+56.7,h(5),'Det\nCtr');
/* master keyer transitions, figure 105 */
const kx=dx+1050;a('k-pri',kx+37,y3+48.3,'Pri');a('k-pri',kx+55,y3+48.3,'Sec');row('k-me',kx+9,y3+70.5,18.3,['ME\n1','ME\n2','ME\n3','ME\n4','PGM']);row('k-cut',kx,y3+113.3,18.3,[1,2,3,4,5,6].map(n=>'Key'+n+'\nCut'));for(let i=0;i<6;i++)a('k-auto',kx+i*18.3,y3+134.9,'Key'+(i+1)+'\nAuto',b);
/* master E-MEM */
const x4=dx+1187;['Auto\nRecall','Auto\nRun','Select\nAll'].forEach((l,i)=>a(['m-arec','m-arun','m-all'][i],x4-9+i*18.2,y3+48.3,l));a('m-edit',x4+55,y3+48.3,'EMEM\nEdit');a('m-edpm',x4+73,y3+48.3,'eDPM');
['ME 1','ME 2','ME 3','ME 4','PGM'].forEach((n,j)=>['Pri','Sec'].forEach((q,i)=>a('m-lev',x4+i*18.4,y3+70.5+j*21.35,n+'\n'+q)));
[['Misc\n1','Misc\n5'],['Misc\n2','Misc\n6'],['Misc\n3','Misc\n7'],['Misc\n4','Misc\n8'],['eDPM\nPri','eDPM\nSec']].forEach((r,j)=>r.forEach((l,i)=>a(j==4?'m-lev':'m-misc',x4+55+i*18.4,y3+70.5+j*21.35,l)));pad('m',dx+1296,y3+92);
/* system bar, figures 65 and 74 */
const ys=y3+46;for(let g=0;g<(big?2:1);g++){const x=58+g*187;a('b-cue',x,ys,'Cue/\nLoad');a('b-play',x+17.5,ys,'Play');a('b-prev',x+129.5,ys,'Prev');a('b-prev',x+147,ys,'Next');D.push(['b-disp',x+29,ys-15,x+116,ys+15])}
row('b-aux',dx+424,y3+56.1,18.3,['A1\nA9','A2\nA10','A3\nA11','A4\nA12','A5\nA13','A6\nA14','A7\nA15','A8\nA16']);['Macro\nCtrl','Aux','Sw\nPVW','ALT'].forEach((l,i)=>a(['b-mac','b-aux2','b-sw','b-alt'][i],dx+497+i*18.3,y3+36.7,l));
return {w:big?1440.6:1254,h:big?492:362,k:K,d:D,lever:L,knob:[210,253,295].map(q=>[dx+1291.5,q-150+y2]),joy:[dx+1372,71+y2]}};
