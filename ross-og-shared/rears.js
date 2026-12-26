/* Rear modules of Ross openGear cards. Places in mm, from the top left corner of the plate, measured in the drawings of the manuals. A function per module: give it the control ids of the connectors in reading order (left, right, next row), it returns the plate. */
const OGRR=(()=>{
const W=30.5,GRY='#75777a',rowsOf=(ids,xs,ys)=>ys.flatMap((y,r)=>xs.map((x,c)=>[x,y,ids[r*xs.length+c]])),keep=l=>l.filter(c=>c[2]);
/* 8320 series: five rows of two BNCs, or nine rows of two HD-BNCs */
const bnc=(ids,{box=[],code,split}={})=>{const ys=[7.5,22.6,37.7,53,68.3],b=[[0,1.2,13.9,14.2],[16.6,1.2,13.9,14.2],[0,61.6,13.9,14.2],[16.6,61.6,13.9,14.2]];return {W,H:76.2,type:'bnc',boxc:GRY,box:box.map(i=>b[i]),c:keep(rowsOf(ids,[6.9,23.7],ys)),rect:split?[[15.2,.2,.1,75.6]]:[],sc:split?null:[15.2,2.4],
 txt:[...ys.flatMap((y,r)=>[[String(r*2+1),12.6,r<4?y+5.6:y-4.5,2.4],[String(r*2+2),17.9,r<4?y+5.6:y-4.5,2.4]]),...(code?[[code,2.2,1.6,1.4]]:[])]}};
const hd9=(ids,{box=[]}={})=>{const ys=[6.1,14.2,22.1,30.2,38.1,46.1,54,61.9,69.9];return {W,H:76.2,type:'hd',boxc:GRY,box:box.map(i=>[i%2?18.6:4,ys[i>>1]-2.9,7.6,6.6]),c:keep(rowsOf(ids,[7.6,22],ys)),txt:ys.flatMap((y,r)=>[[String(r*2+1),11.4,y+3.2,1.3],[String(r*2+2),25.8,y+3.2,1.3]])}};
/* 8322 series, flat plate with HD-BNCs. sc = the screw, near the top */
const hd=(xs,ys,ids,{box=[],code,sx=15.2}={})=>({W,H:76.2,type:'hd',boxc:GRY,box:box.map(i=>[xs[i%xs.length]-4.4,ys[(i/xs.length)|0]-4.4,8.8,8.8]),c:keep(rowsOf(ids,xs,ys)),sc:[sx,2.3],txt:code?[[code,2.8,2.4,2]]:[]});
/* SDI and SFP plate of the SHC-8932 and SFC-6901 */
const sfp=(ids,name,x={})=>({W,H:71.6,tab:1,xr:46,type:'hds',boxc:'#101113',rect:[[.8,2.2,12.6,34.5],[16,15,12.8,21.4]],
 c:keep([[4.2,5.2,ids[0]],[4.2,13.8,ids[1]],[4.2,22.4,ids[2]],[4.2,31,ids[3]],...[18.6,21.8,30,33.2].map((y,i)=>[25,y,ids[4+i],'',0,0,0,'sfp'])]),
 clr:[[12.4,6,2,2.3],[16.6,14.6,3.7,.8]],
 blk:[['sil',21.3,16,7.6,8.4,1.6,1.2],['sil',21.3,27.4,7.6,8.4,1.6,1.2],['sil',19,14,12,24,-36,34.5]],
 arr:[5.2,13.8,22.4,31].map(y=>[8.4,y,-1]).concat([18.6,21.8,30,33.2].map(y=>[20.4,y,1])),
 og:[4.6,45.6,14.5,90],name:[[16.4,45.5,2]],txt:[['DA',2,1.1,1.5],['SDI',13.2,7.1,1.6],['SFP',18.4,15,1.5],...['1','2','3','4'].map((n,i)=>[n,10.1,5.2+i*8.6,1.6]),...['1B','1A','2B','2A'].map((n,i)=>[n,18.4,[18.6,21.8,30,33.2][i],1.4])],...x});
/* plates of the passive fiber boxes: a pair of LC ports and one or two rows of four */
const lc=(pair,l,r)=>{const ys=[42.3,48.5,54.6,60.7];return {W,H:76.2,noedge:1,noback:1,type:'lc',sc:[15.2,2.3],c:[[6.9,16,pair[0]],[6.9,22.2,pair[1]],...ys.map((y,i)=>[6.9,y,l[i]]),...(r?ys.map((y,i)=>[23.5,y,r[i]]):[])],
 blk:[6.9,...(r?[23.5]:[])].flatMap(x=>[['gry',x-4.6,34.6,9.2,4.3,1.6,2],['gry',x-4.6,64,9.2,4.4,1.6,2],['hole',x-.9,35.8,1.8,1.8,3.6,.05],['hole',x-.9,65.6,1.8,1.8,3.6,.05]]).concat([['gry',4.8,11.5,4.2,1.6,1.6,5],['gry',4.8,25.3,4.2,1.6,1.6,5]])}};
/* 8320 series with 3-pin sockets: a = the newer kind with three chambers */
const weco=(ids,{box=[],split,a}={})=>{const ys=[7.9,22.9,37.9,52.9,67.9],xs=a?[7.4,23.2]:[7.7,22.9],b=[[0,1.5,a?13.8:13.7,14],[16.6,1.5,13.9,14]],up=a?-4.6:-5.4;return {W,H:76.2,type:a?'weca':'weco',boxc:GRY,box:box.map(i=>b[i]),c:keep(rowsOf(ids,xs,ys)),rect:split?[[15.2,.2,.1,75.6]]:[],sc:[15.2,2.4],txt:[...ys.flatMap((y,r)=>[[String(r*2+1),12.7,r<4?y+5.4:y-4.4,2.2],[String(r*2+2),17.8,r<4?y+5.4:y-4.4,2.2]]),...(a?[]:ys.flatMap(y=>[2.1,28.4].flatMap(x=>[['+',x,y-3.3,1.7],['G',x,y,1.6],['-',x,y+3.3,1.7]])))]}};
/* DED-8420: eight BNCs, and two 3-pin blocks in the lowest row (the left one is not used) */
const ded=ids=>{const p=bnc([],{box:[0,1]}),ys=[7.7,22.9,38.1,53.2],b=[];p.boxc='#c9cacb';ys.forEach((y,r)=>[6.85,23.4].forEach((x,i)=>b.push([x,y,ids[r*2+i]])));p.c=[...b,[7.2,68,ids[8],'',0,0,0,'wecb'],[23.3,68,ids[9],'',0,0,0,'wecb']];p.txt=p.txt.map(t=>t[0]=='9'?['9',12.7,63.6,2.4]:t[0]=='10'?['10',17.4,63.6,2.4]:t);return p};
/* 8320AR-044 and -045: LC pairs at the top, six BNCs below. ids: one pair (upper, lower), or two pairs for the split plate (left card, right card), then the BNCs in reading order */
const fib=(ids,{split,box=[]}={})=>{const n=split?4:2,xs=split?[7.65,22.9]:[7.75],bx=split?[7.4,23.1]:[7.8,22],ys=[38.1,53.2,67.3];return {W,H:76.2,type:'bnc',boxc:GRY,box:box.map(i=>[i%2?16:.8,ys[i>>1]-6.9,13.8,13.8]),sc:[15.2,2.6],rect:split?[[15.2,4.5,.1,71.6]]:[],
 c:[...xs.flatMap((x,i)=>[[x,13.7,ids[i*2],'',0,0,0,'lc'],[x,19.9,ids[i*2+1],'',0,0,0,'lc']]),...rowsOf(ids.slice(n),bx,ys)],blk:xs.flatMap(x=>[['gry',x-2.1,9.2,4.2,1.5,1.6,5],['gry',x-2.1,22.9,4.2,1.5,1.6,5]]),
 txt:ys.flatMap((y,r)=>[[String(r*2+5),r==2?12.7:13.2,y+(r==2?6.9:5.9),2.1],[String(r*2+6),17.3,y+(r==2?6.9:5.9),2.1]])}};
/* DFR-8310 plates of the FSR-6201 and FST-6202: two ST fiber ports and five BNCs */
const st=(f1,f2,ids,box)=>{const ys=[7.6,22.8,37.9,53.1,68.3];return {W,H:76.2,type:'bnc',boxc:GRY,box:box?[[16.3,1.6,14,14]]:[],sc:[15.2,2.6],c:[[7,17.6,f1,'',0,0,0,'st'],[7,46.9,f2,'',0,0,0,'st'],...ys.map((y,i)=>[23.4,y,ids[i]])],txt:[...ys.map((y,i)=>[String(i+1),17.7,i<4?y+5.4:y-4.7,2.3]),['6',13.9,17.6,2.3],['7',13.9,46.9,2.3]]}};
/* 8320AR-056 and -057 of the Ethernet cards. e = ids of Ethernet 1, 2, 3 and 4 (-056 only); r and l = ids of the right and the left LC pair (upper, lower) */
const eth=(e,r,l)=>({W,H:76.2,type:'rj',sc:[15.2,2.1],c:[[10.7,38.8,e[2]],[10.7,52.9,e[1]],[10.7,67.1,e[0]],...(l?[]:[[8.2,19.1,e[3],'',0,0,0,'rjt']]),...[[23.6,r],...(l?[[6.8,l]]:[])].flatMap(([x,p])=>[[x,15.7,p[0],'',0,0,0,'lc'],[x,22.5,p[1],'',0,0,0,'lc']])],
 blk:[23.6,...(l?[6.8]:[])].flatMap(x=>[['gry',x-4.9,10.9,9.8,1.8,1.6,5],['gry',x-4.9,25.5,9.8,1.8,1.6,5]])});
/* 8310AR-036, 8320AR-036 and -036A: six BNCs, and two rows of 3-pin sockets below. a = the -036A, with the newer sockets. box: rows that are gray in the drawing */
const mix=(ids,{a,box=[]}={})=>{const ys=[7.7,21.9,36.9,53.4,68.7],xs=a?[7.4,23.2]:[7.5,23.1],t=a?'weca':'weco';return {W,H:76.2,type:'bnc',boxc:GRY,box:box.flatMap(r=>[[0,ys[r]-7.1,13.9,14.1],[16.6,ys[r]-7.1,13.9,14.1]]),sc:[15.2,2.4],
 c:[...rowsOf(ids.slice(0,6),[7.4,23.2],ys.slice(0,3)),...rowsOf(ids.slice(6),xs,ys.slice(3)).map(c=>[...c,'',0,0,0,t])],
 txt:[...ys.flatMap((y,r)=>[[String(r*2+1),12.7,r<4?y+5.5:y-4.7,2.2],[String(r*2+2),17.8,r<4?y+5.5:y-4.7,2.2]]),...(a?[]:ys.slice(3).flatMap(y=>[2.1,28.4].flatMap(x=>[['+',x,y-3.3,1.7],['G',x,y,1.6],['-',x,y+3.3,1.7]])))]}};
return {
 mix,eth,fib,st,weco,ded,bnc,hd9,sfp,lc,
 r336:(ids,name)=>{const p=sfp(ids,name);p.rect.push([4.4,54.9,21.6,12.6]);p.clr.push([12.2,54.4,6,1]);p.c.push([10.2,61.1,ids[8],'',0,0,0,'hdmi'],[22,61.1,ids[9],'',0,0,0,'hdmi']);p.txt.push(['HDMI',15.2,54.9,1.6],['1',7.2,57.6,1.5],['2',18.6,57.6,1.5],['OUT',7.1,61,1.1],['OUT',18.4,61,1.1]);p.arr.push([7.4,63,1],[18.7,63,1]);p.br=ids[10];return p},
 r311:(ids,o)=>hd([6.25,24],[9.3,27,35.9,44.8,53.6],ids,{code:'BF',box:[0,1],...o}),
 r312:ids=>hd([15.2,24],[9.3,18.1,27,36,44.7,53.5],ids,{code:'BG',box:[1]}),
 r313:ids=>hd([15,24],[9.4,18.2,27.1,35.9,44.7,53.7],ids,{code:'BH',box:[1,3]}),
 r314:ids=>hd([6.3,15.2,23.8],[9.3,18.2,27.1,35.9,44.8,53.7],ids,{code:'BI',box:[2,5]}),
 /* newer plates with a tab for the screw */
 r338:(ids,name)=>{const ys=[10.4,19.1,27.7,36,44.4,52.7];return {W,H:71.6,tab:1,type:'hd',boxc:'#101113',box:[[16.9,3.7,10.2,10.6]],c:keep(rowsOf(ids,[5.2,21.8],ys)),og:[15.2,63,24],name:[[15.2,67.5,2.4]],wtxt:[['INPUT',22,5,1.6],['A',26.2,10.6,1.6]],txt:[['DB',1.9,1.7,1.5],['OUTPUT',4.9,4.7,1.7],...ys.flatMap((y,i)=>[[String(i+5),10,y+.4,1.5],i?[i==1?'B':String(i-1),26.4,y+.4,1.5]:null]).filter(Boolean)]}},
 r339:ids=>{const ys=[9.7,19.3,26.9,34.4,42.2,50];return {W,H:71.6,tab:1,type:'hd',boxc:'#101113',box:[[.6,3.6,10.8,10.4],[15.2,3.6,10.8,10.4]],c:keep(rowsOf(ids,[5.8,20.2],ys)),og:[15.2,63,24],name:[[15.2,67.5,2.4]],wtxt:[['IN',9.7,5,1.5],['IN',24.2,5,1.5]],txt:[['DD',1.9,1.7,1.5],...[1,2,3,4,5].flatMap(i=>[[String(i),10.7,ys[i]+.2,1.5],[String(i),25,ys[i]+.2,1.5]])]}},
 r337:ids=>{const ys=[5.5,15,24.6,34.2,43.9,53.5];return {W,H:71.6,tab:1,type:'hds',c:keep(rowsOf(ids,[7.6,22.9],ys)),box:[3.4,18.7].flatMap(x=>[[x,2.4,8.4,.5],[x,20,8.4,.5]]).concat([[3.4,2.4,.5,18],[26.6,2.4,.5,18],[11.4,2.4,.5,2],[11.4,8.6,.5,3.6],[11.4,18.2,.5,2.2],[18.7,2.4,.5,2],[18.7,8.6,.5,3.6],[18.7,18.2,.5,2.2]]),og:[15.2,69,15],
  txt:[['BO',1.8,1.2,1.3],['INPUT',15.2,6.6,1.7],['BYPASS',15.2,14.2,1.6],['IN',15.2,16.2,1.6],['PROTECT',15.2,24.4,1.5],['OUTPUT',7.6,58,1.4],['OUTPUT',22.9,58,1.4],...[2,3,4,5].flatMap(i=>[[String(i-1),11.7,ys[i]+(i==2?2:.6),1.4],[String(i-1),27,ys[i]+(i==2?2:.6),1.4]])],name:[[7.8,60.6,1.7],[22.9,60.6,1.7]]}}
}})();
