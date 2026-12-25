/* Button places of the three Kayak HD control panels, in mm. Measured in the size drawings of the installation manual, pages 51, 53 and 54. x from the left edge, d from the front edge (seen from above). Names: button drawings of the user manual, pages 91 to 140 (DD mode set of keycaps). */
function KAYAK_PANEL(n){
const G=[null,{W:448,D:418,f:260,ox:453.2,sx:1.215,oy:938.3,sy:1.064},{W:809,D:418,f:260,ox:371.3,sx:.805,oy:799.7,sy:.805},{W:1132,D:544,f:386,ox:225.5,sx:.7138,oy:1240.4,sy:.7138}][n];
const X=p=>(p-G.ox)/G.sx,Y=p=>(G.oy-p)/G.sy,B=[],FR=[],DI=[],LV=[],BAR=[],KN=[],SH=[],TX=[],LED=[];
const at=(px,py)=>[X(px),Y(py)],b=(id,x,d,l,w=15,h=w,c)=>B.push({id,x,d,l,w,h,c});
const fr=(x0,d0,x1,d1,t,c)=>FR.push({x0,d0,x1,d1,t,c}),sh=(x,d,w,c)=>SH.push({x,d,w,c});
const keyers=(px,py)=>{const [x,d]=at(px,py),L=[['Border\nOn','k-bord'],['Cursor','k-auto'],['Auto','k-auto'],['FGD\nFade','k-auto'],['Key\nPrior','k-prior'],['Key\nOver','k-prior'],['Key\nInv','k-inv'],['Inhib\nMask','k-mask'],['Force\nMask','k-mask'],['Key\nPVW','k-pvw'],['Freeze\nFill','k-frz'],['Freeze\nKey','k-frz'],['Matte\nFill','k-src'],['Self\nCoupl','k-src'],['Split\nCoupl','k-src'],['Add\nLin','k-type'],['Lum\nLin','k-type'],['Chroma\nKey','k-type'],['Preset\nPattern','k-type'],['DPM','k-dpm']];
 L.forEach(([l,id],i)=>b(id,x+i%5*18,d-(i/5|0)*27.6*(n==1?1:.945),l));const dx=[0,93.8,96.3,112][n];[7.5,30.5,53,76].forEach((y,i)=>b('k-del',x+dx,d-y*(n==1?1:.94),'Key '+(i+1)));
 const s=n==1?1:.945;sh(x+9,d-2*27.6*s,33);sh(x+63,d-2*27.6*s,33);sh(x+27,d-3*27.6*s,69);
 if(n==3)['OPAC','GAIN','CLIP'].forEach((l,i)=>KN.push({id:'k-knob',x:x+91,d:Y([902.8,923.7,944][i]),l}));
 fr(x-12,d+17,x+dx+12,d-83*s-12,'KEYERS')};
const effects=(px,py)=>{const [x,d]=at(px,py),s=n==2?.95:1;[['Trans\nDur','e-dur'],['DPM','e-del'],['Ram','e-del'],['MP','e-del'],['E-MEM','e-del'],['MaKe','e-del'],['Auto\nRecall','e-rec'],['Undo\n.','e-undo'],['Cut\nPause','e-run'],['Auto\nAbort','e-run']].forEach(([l,id],i)=>b(id,x+i%2*20,d-(i/2|0)*20.2*s,l));
 ['Store','Bank','Edit'].forEach((l,i)=>b('e-reg',x+[43.2,66.3,88.9][i],d-14.1*s,l));
 ['7 <<\nINS','8 \u25a0\nMOD','9 >>\nDEL','4 <\nH TM','5 \u275a\u275a\nTR TM','6 >\nTRAJ','1 -\n\u2190','2 V\nVIEW','3 +\n\u2192','Clear\nFREE','0 S\nLOOP','Enter\nNEXT'].forEach((l,i)=>b('e-pad',x+[48.1,66.3,83.5][i%3],d-(31.5+17.9*(i/3|0))*s,l));
 DI.push({id:'e-disp',x:x+68,d:d+1,w:38,h:9});fr(x-11,d+16,x+101,d-85.2*s-11.5,'EFFECTS')};
const trans=(px,py)=>{const [x,d]=at(px,py);['BGD','Key 1','Key 2','Key 3','Key 4'].forEach((l,i)=>{b('t-elem',x+i*18.95,d,l);LED.push({x:x+i*18.95,d:d-11})});
 b('t-ftb',x-14,d-17.9,'FTB\nEnable');b('t-prior',x+89.7,d-17.9,'Prior\nTrans');['DPM','Add','Mix','Wipe'].forEach((l,i)=>b('t-type',x+[7.4,27.6,47.7,68.3][i],d-35.7,l));sh(x+38,d-35.7,78);
 b('t-blk',x-14,d-62,'Black\nPreset');b('t-cut',x+13.6,d-62,'Cut',22);b('t-auto',x+62.1,d-62,'Auto',22);b('t-pvw',x+89.7,d-62,'Trans\nPVW');
 DI.push({id:'t-disp',x:x+38,d:d+18,w:92,h:9});fr(x-25,d+31,x+101,d-76,'TRANSITION')};
const second=(px,py,bar=1)=>{const [x,d]=at(px,py);[1,2,3,4].forEach((k,i)=>{b('u-key',x,d-i*17.6,'Key '+k+'\nCut');b('u-key',x+17.7,d-i*17.6,'Key '+k+'\nMix')});b('u-ftb',x,d-86,'Cut');b('u-ftb',x+17.7,d-86,'Auto');if(bar)for(const y of [73.8,99.2])BAR.push({x:x+8.8,d:d-y});fr(x-11.5,d+11,x+29,d-107)};
const pos=(px,py)=>{const [x,d]=at(px,py),s=n==1?1:.945;[['DPM','p-del'],['Key\nWipe','p-del'],['X\nLock','p-lock'],['Wipe 1','p-del'],['Wipe 2','p-del'],['Y\nLock','p-lock'],['Center','p-ctr'],['Delegate\nLock','p-dlk'],['Z\nLock','p-lock']].forEach(([l,id],i)=>b(id,x+i%3*17.7,d-(i/3|0)*24*s,l));DI.push({id:'p-disp',x:x+18,d:d+21,w:36,h:9});fr(x-11,d+32,X([0,990,1017,1027][n]),d-48*s-12,'POSITIONER')};
const menu=(px,py)=>{const [x,d]=at(px,py),s=n==1?1:.945;['Home','Menu\nLock','Live\nMode','Last\nMenu','User 1','User 2','User 3','User 4'].forEach((l,i)=>b(i<4?['m-home','m-lock','m-live','m-last'][i]:'m-user',x+i%2*18,d-(i/2|0)*24*s,l))};
const pots=(px,bx,py,L)=>py.forEach((y,i)=>{KN.push({id:'m-pot',x:X(px),d:Y(y)});b('m-side',X(bx),Y(y)+(n==1?3:3),L[i])});
const xb=(px,pitch,cols,rows,o)=>{const W=X(px+pitch)-X(px),x=X(px);const [r0,r1,r2,r3]=rows.map(Y);for(let i=0;i<cols;i++){const X0=x+i*W;const l=i==cols-1;
  if(n==1){b('x-del',X0,r0,['Key 1','Key 2','Key 3','Key 4','Aux 1\n6','Aux 2\n7','Aux 3\n8','Aux 4\n9','Aux 5\n10','Util','St 1\nSt 3','St 2\nSt 4','Rec','Del','MaKe','Shift'][i]);b('x-key',X0,r1,['Black\nWhite','1\n13','2\n14','3\n15','4\n16','5\nPGM','6\nPVW','7\nCLNF','8\nCP','9','10\nCol 1','11\nCol 2','12\nCol 3','St 1\nSt 3','St 2\nSt 4','Shift'][i]);
   const t=['Black\nWhite','1\n13','2\n14','3\n15','4\n16','5','6','7','8','9','10\nCol 1','11\nCol 2','12\nCol 3','St 1\nSt 3','St 2\nSt 4','Shift'][i];b('x-pgm',X0,r2,t,19.6,19.6);b('x-pst',X0,r3,t,19.6,19.6)}
  else{b('x-del',X0,r0,l?'Shift':'',n==2?14.5:13.5);b('x-key',X0,r1,l?'Shift':'',n==2?14.5:13.5);b('x-pgm',X0,r2,l?'Shift':'',n==2?20.5:19.6);b('x-pst',X0,r3,l?'Shift':'',n==2?20.5:19.6);DI.push({id:'x-disp',x:X0,d:(r1+r2)/2+(n==2?4:2.5),w:n==2?16:15.5,h:8.5,g:n==3})}}
 if(n==3)for(const r of [r0,r1,r2,r3])LED.push({x:x+(cols-1)*W+16.5,d:r,w:6,h:13,id:'x-uncal'});
 const x0=x-12.5,x1=x+(cols-1)*W+(n==3?23:12.5);if(n==1){fr(x0,r0+17,x1,r1-11,'Delegate');TX.push([x0+8,r1+12,'Key Bus']);fr(x0,r2+17,x1,r3-13,'PGM');TX.push([x0+8,r3+14,'PST'])}
 else{fr(x0,r0+9.5,x1,r3-13,'DELEGATE',o);TX.push([x0+8,(r0+r1)/2,'KEY BUS']);if(n==2)TX.push([x0+8,(r2+r3)/2,o=='#c63a4c'?'PST':'B'])}};
const lever=(px,py)=>LV.push([X(px),Y(py)]);
const del=(xs,ys,C)=>ys.forEach((y,j)=>{xs.forEach((x,i)=>b('d-'+['w','m1','pp','x'][j<ys.length?(n==3?[0,3,1,2][j]:[0,1,2][j]):0],X(x),Y(y),['ME1','ME2','','PP'][i],14));sh((X(xs[0])+X(xs[3]))/2,Y(y),82,C[j])});
let SC;
if(n==1){keyers(484.5,682);effects(642,683.5);trans(810.5,705);second(949,810.5);pos(822.5,585.5);menu(484.5,560.5);pots(750,784,[564,589.5,615,640],['Num\nDef','Num\nDef','Num\nDef','Num\nDef']);xb(484.5,24.7,16,[810.5,836,876.5,910]);lever(905.8,860);SC=[541.4,544.2,707.7,647.8];G.joy=at(930,601)}
if(n==2){keyers(393,509.5);effects(495.5,510.5);menu(683.5,512.5);del([616,630.5,645,659],[515.5,550,567.5],['#e9eef0','#29a9c4','#c63a4c']);fr(X(604),Y(498),X(671),Y(582),'DELEGATE');pots(859.5,882,[516,535,554.5,573],['','','','']);pos(907.5,531.5);
 xb(393,18.47,24,[599,614.5,652,678],'#1f9fae');xb(393,18.47,24,[700,715.5,753.5,779],'#c63a4c');lever(854.5,632);lever(959.5,733);second(883,602,0);second(988.5,703.5);trans(930,627.5);trans(857.5,729);SC=[721,502,831,580];G.joy=at(979,549)}
if(n==3){keyers(558.5,895);menu(732.5,897);del([673,685.5,698.5,711],[897,915,930.5,946],['#e9eef0','#7fae3a','#2f9fd0','#c63a3a']);pots(888,908.5,[898,915,932,949],['ME1','ME2','','PP']);pos(931.5,914.5);
 xb(245,16.32,32,[973,986.5,1020.5,1043],'#7fae3a');xb(245,16.32,32,[1063,1076.5,1110,1132.5],'#2f9fd0');xb(245,16.32,32,[1152.5,1166.5,1199.5,1222.5],'#c63a3a');
 trans(788,998.5);trans(887.5,1088.5);trans(788,1178);second(904.5,975.5);second(1003.5,1065.5);second(904.5,1155.5);effects(945.5,982.5);effects(778.5,1072);effects(945.5,1161.5);lever(878,1008);lever(978,1098);lever(878,1188);SC=[766,887,863,956];G.joy=at(995,929)}
return{...G,B,FR,DI,LV,BAR,KN,SH,TX,LED,sc:[X(SC[0]),Y(SC[1]),X(SC[2]),Y(SC[3])],n}}
