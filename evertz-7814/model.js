/* 7814 back plates after p. 23 and 24 of the manual and the drawings in the frame planner of Evertz (100 x 316 px); card edge after p. 33, board after p. 157. */
function V14Model(k,id){
 const aes=id.startsWith('a'),fib=id.endsWith('f'),X=87.5,nm='7814UDX-'+(aes?'AES8-':'')+'3G'+(fib?'-F':'')+'-2';
 const io=['i1a','i1b','i2a','i2b','o1a','o1b','o1c','o1d','o2a','o2b','o2c','o2d'];
 const items=[['hd15f','gpio',24.5,260],['meta','meta',14.3,161],['mmx','mmx',60.3,126],['scr','',25,7.7],['scr','',75,7.7],['scr','',25,308],['scr','',75,308],['hole','',50,7.7],['hole','',50,308],['scr','',13.5,44.7],['scr','',13.5,208.6],['din','refin',62.4,234],['rj','eth',71.8,283,{w:18.4,h:14.8}]];
 const text=[['GPIO',4.6,258,5.6,1],['METADATA',30,161,5.4,1],['REF',62.5,248,4.6],['IN',62.5,253,4.6],['PGM IN1',75.4,32.7,4.8,1],['PGM IN2',75.4,71.3,4.8,1],['OUT 1',75.4,137.3,5,1],['OUT 2',75.4,224.6,5,1],['ETHERNET',97,284,4.8,1]];
 aes?text.push(['7814UDX-AES8',39.5,19.8,6.6],[nm.slice(12),36.5,27,6.6]):text.push([nm,40,24.8,6.6]);
 if(aes||fib)text.push(['MMX AES AUDIO BREAK OUT',47.4,126,5.4,1]);
 io.forEach((i,j)=>{items.push(['din',i,X,20.8+j*21.3]);text.push([i[2].toUpperCase(),96.4,11.6+j*21.3,4.8,1])});
 if(fib){items.push(['sfp','fin',18,71],['sfp','fout',18,107.4],['scr','',37.6,60.7,{R:2}],['scr','',37.6,118,{R:2}]);text.push(['FIBER IN',2.9,71,4,1],['FIBER OUT',2.9,107,4,1],['1',34,68,4,1],['2',34,81,4,1],['1',34,98,4,1],['2',34,111,4,1])}
 C78Model(k,{slots:2,name:nm,plate:{items,text,lines:[[16,22.5],[43,49],[54,60.5],[82,89.5],[99,127],[148,173],[185,214],[236,260]].map(([a,b])=>[[75.4,a],[75.4,b]])},
  edge:[['enc','enc',43.5],['st','mok','lf',36],...['l11','l12','l21','l22','lref','la1','la2'].map((i,j)=>['led',i,47.4-j*5.4]),['led','lfan',3.7],['ej','eject']],
  board(h){const{at,chip,pins,jump,fan,sink,bx,IC}=h;at(fan(),149,28.8,'fan');at(fan(),149,-18.5,'fan');at(sink(71,77),205,-1.6,'sink');at(jump(x=>{x.fillText('J7',4,8)},0),14,48.4,'j7');at(pins(3,2),17,26,'j3');chip(5,68,55,.8,7);chip(6,76,274,9.8,8);at(bx(20,5,4,IC),87,41,'sb',95,-3)}});
}
