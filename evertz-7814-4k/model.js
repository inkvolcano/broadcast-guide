/* 7814UDX-4K back plates after the drawings in the frame planner of Evertz (100 x 316 px); card edge after p. 25, board after p. 61. */
function V84Model(k,id){
 const g12=id.endsWith('12'),aes=id.startsWith('a'),X=87.5,st=21.3,nm='7814UDX-'+(aes?'AES8-':'')+'4K'+(g12?'-12G':'');
 const io=['ina','inb','inc','ind','oa1','oa2','ob1','ob2','oc1','oc2','od1','od2'],lb=['A','B','C','D','A1','A2','B1','B2','C1','C2','D1','D2'],y0=g12?36.2:20.8;
 const items=[['hd15f','gpio',24.5,260],['meta','meta',14.3,g12?170:161],['mmx','mmx',60.3,g12?94.8:126],['scr','',25,7.7],['scr','',75,7.7],['scr','',25,308],['scr','',75,308],['hole','',50,7.7],['hole','',50,308],['scr','',13.5,g12?46:44.7],['scr','',13.5,g12?213:208.6]],text=[['GPIO',4.6,258,5.6,1],['METADATA',g12?27.7:30,g12?164:161,5.4,1]];
 if(aes)text.push(['MMX AES AUDIO BREAK OUT',47.4,g12?91.5:126,g12?4.8:5.4,1]);
 io.slice(0,g12?8:12).forEach((i,j)=>{items.push(['din',i,X,y0+j*st]);text.push([lb[j],96.4,y0+j*st-9.2,4.8,1])});
 let lines;
 if(g12){items.push(['din','oc1',X,206.7],['din','oc2',62.4,185.3],['din','od1',62.4,206.7],['din','od2',37.4,206.7],['din','refin',37.4,185.3],['sfp','sfp1',29.7,72.4],['sfp','sfp2',29.7,113.8],['rj','eth',71.8,239,{r:-1,w:17,h:16.6}],['rj','eth2',71.8,281,{r:-1,w:17,h:16.6}]);
  text.push(['C1',96.7,216,4.8,1],['C2',73.4,194,4.8,1],['D1',73.4,215,4.8,1],['D2',48.4,216,4.8,1],['OUT',50.5,191,4.8,1],['REF IN',37.4,162.6,5.2,1],['PGM IN',75.3,67.6,5,1],['OUT',75.3,153.5,5,1],['SFP',30.6,45.8,5.4,1],['ETHERNET',96.7,281,5,1],[nm,6.2,95.7,aes?5.2:5.6,1]);for(const[n,y]of[['1',70],['2',112]])text.push(['IN',14.5,y-11,5,1],[n,14.5,y,5,1],['OUT',14.5,y+14,5,1]);
  lines=[[[75.3,35],[75.3,54]],[[75.3,82],[75.3,102]],[[75.3,121],[75.3,143]],[[75.3,165],[75.3,185]],[[47,206.7],[79,206.7]],[[62.4,194],[62.4,198]]]}
 else{items.push(['din','refin',62.4,234],['rj','eth',71.8,283,{w:18.4,h:14.8}]);text.push(['REF',62.5,248,4.6],['IN',62.5,253,4.6],['PGM IN',75.3,54.5,4.8,1],['PGM OUTPUT',75.3,160,4.8,1],['ETHERNET',97,284,4.8,1]);aes?text.push(['7814UDX-AES8',39.5,19.8,6.6],['-4K',39.5,27,6.6]):text.push([nm,43,23.5,6.6]);
  lines=[[[75.5,17],[75.5,44]],[[75.5,65],[75.5,91]],[[75.5,99],[75.5,144]],[[75.5,177],[75.5,260]]]}
 const led=(L,s)=>L.map((i,j)=>['led',i,47.4-j*5.4]);
 C78Model(k,{slots:2,name:nm,mezz:g12?120:0,plate:{items,text,lines},edge:[['enc','enc',43.5],['st','mok','lf',36],...(g12?[...led(['lina','linb','lref','lg1','lg2','lg3','lg4','lnu']),['led','llink',-9.8],['led','l100',-15.2]]:[...led(['lina','linb','linc','lind','lref','laud','lnu']),['led','lfan',3.7]]),['ej','eject']],
  board(h){const{at,chip,pins,jump,fan,sink,G,bx,IC}=h;at(fan(),149,28.8,'fan');at(fan(),149,-18.5,'fan');at(sink(71,77),205,-1.6,'sink');at(jump(x=>{x.fillText('J7',4,8)},0),14,48.4,'j7');at(pins(3,2),17,26,'j3');chip(5,68,55,.8,7);chip(6,76,274,9.8,8);at(bx(20,5,4,IC),87,41,'sb',95,-3)}});
}
