/* Evertz EMR Audio: lights and parts on the card edges, pins and TDM cables. Shared by the 3D model and the working copy.
   Page numbers are pages of the PDF (printed number + 14). Heights on the edges are measured in the drawings on p. 25, 40, 45, 53, 56, 59, 63, 93 and 95 (22 = top, 633 = bottom). */
const EA=(()=>{
const up=(a,s,n)=>Array(n).fill(0).map((_,i)=>a+s*i),
 /* [id, side, heights, size (2 = large)] */
 base=[['ul','L',[118],2],['volt','L',up(133,8.14,8),1],['ul','L',[213,226],1]],refs=[['ref2','L',[470],2],['ref1','L',[486],2],['ul','L',[502,517],2],['ul','L',[533],1]],bank=[['ch4','L',[297],1],['ch2','L',[308],1],['ch3','R',[303],1],['ch1','R',[313],1]],aud=[['audl','L',up(335,10.73,12),1],['audr','R',up(340,10.73,12).filter((_,i)=>i!=7),1]],
 aes=[...base,['tdm1','R',[248],1],['tdm2','R',[259],1],['eth2','L',[254],1],['eth1','L',[266],1],...bank,...aud,...refs],
 pa=[['ok','R',141],['disp','R',171],['btn','R',206],['knob','R',231],['bank','R',280],['run','R',416],['reset','R',477]];
return{
U:p=>`https://evertz.com/resources/manuals/?id=122#page=${p}`,L:p=>'p. '+p,C:{g:'#3df04f',o:'#ff9d1e',r:'#ff3322',b:'#3f8cff',_:'#33403a'},
K:{aes:{n:'AES card',l:aes,p:[...pa,['hp','R',514],['dip','R',542]]},aa:{n:'Analog card',l:aes,p:[...pa,['hp','R',514],['dip','R',542]]},ltc:{n:'Time code card',l:aes,p:[...pa,['dip','R',542]]},
 pr:{n:'Data port card EMR-PR48-A',l:[['ul','L',[106],2],['volt','L',up(126,8.14,8),1],['psub','L',[197],1],['psug','L',[209],1],['tdm4','L',[229],1],['tdm3','L',[238],1],['tdm2','L',[248],1],['tdm1','L',[258],1],['tdm6','L',[267],1],['tdm5','L',[277],1],['ch4','L',[291],1],['ch2','L',[303],1],['ch3','R',[296],1],['ch1','R',[308],1],['audl','L',up(328,12,12),1],['audr','R',up(332,12,12).filter((_,i)=>i!=7),1],['ref2','L',[470],2],['ref1','L',[486],2],['ul','L',[502,517,534],2],['eth2','R',[504],1],['eth1','R',[518],1]],p:[['ok','R',130],['disp','R',160],['btn','R',197],['knob','R',224],['bank','R',273],['run','R',414],['reset','R',477],['dip','R',544]]},
 x48:{n:'EMR-ADMX-48X48',l:[['xl','L',up(371,7.96,24),1],['xr','R',up(371,7.96,24),1]],p:[['rj','R',144],['ok','R',173],['disp2','R',235],['knob','R',309]]},
 x16:{n:'EMR-ADMX-16X16A',l:[['xl','L',up(115,15.53,16),2],['ul','L',[367],2]],p:[['ok','R',137],['knob','R',158],['disp2','R',218],['rj','R',288]]},
 ip16:{n:'EMR-IP16-MADI',l:[['xl','L',up(116,15.53,16),2],['ul','R',[271,287],2]],p:[['ok','R',138],['disp','R',168],['run','R',203],['btn','R',386],['knob','R',411],['dip','R',458]]},
 op16:{n:'EMR-OP16-MADI',l:[['xl','L',up(116,15.53,16),2],['ul','R',[271,287],2]],p:[['ok','R',138],['disp','R',168],['run','R',203],['btn','R',386],['knob','R',411],['dip','R',458]]},
 io8:{n:'EMR-IO8-MADI',l:[['xl','L',up(108,15.5,8),2],['ul','L',up(232,15.5,5),2],['tm','L',[312],2],['ul','L',[328],2],['tr','L',[343],2],['ul','L',[360],2]],p:[['ok','R',131],['knob','R',152],['disp2','R',213],['rj','R',283]]}},
/* lights at the start: every signal present */
start(k){const l={ul:'g',volt:'o',ok:'g',f:'_',tdm1:'g',tdm2:'g',tdm3:'_',tdm4:'_',tdm5:'_',tdm6:'_',eth1:'g',eth2:'g',ch1:'g',ch2:'_',ch3:'_',ch4:'_',audl:'g',audr:'g',ref1:'o',ref2:'o',psug:'g',psub:'_',xl:'g',xr:'g',tm:'g',tr:'g'};return{k,l}},
at:(l,id,i)=>(l[id]||'_')[l[id]&&l[id].length>1?i:0]||'_',
/* 50 pin connector: signal n of 16: + on, - on, screen on (p. 24, 30, 39, 44, 62, 67) */
d50:n=>[n%2?33+n:n,17+n,n%2?n:33+n],
/* data port n of 8: Rx+, Rx-, Tx+, Tx-, Sony, 0 V on the card as controller (p. 84) */
prt:n=>({'B+':2*n,'B-':17+2*n,'A+':32+2*n,'A-':16+2*n,Sony:33+2*n,'0 V':2*n-1}),
/* data port cards: connector names in the order of use (p. 72, 87 to 91) */
OUT:['TDM1','TDM3','TDM2','TDM4','REF-OUT 2','REF-OUT 1'],IN:['TDM5','TDM6','MADI1','MADI2','REF-IN 2','REF-IN 1']}})();
