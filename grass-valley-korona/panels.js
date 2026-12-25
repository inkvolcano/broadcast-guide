/* Button places of the GV Korona panels in mm.
   Source: straight-on picture of the KOR-PNL-300-25 in the K-Frame catalog (page 17), 861 mm wide. The 2 M/E and 1 M/E panels are the same blocks: 96.25 mm (one group of five source buttons) less wide and 149 mm (one stripe) less deep each time, which agrees with the sizes in the catalog and the drawing and pictures on page 28 of the user manual.
   low: x from the left edge, y from the step between the two parts. up: x from the left edge, y from the back edge. */
const KOR_PANEL=n=>{const q=.914,G=n+2,cut=(3-n)*96.25,W=861-cut,L=[],U=[],LD=[],UD=[],LV=[];
const a=(A,c,x,y,l='',w=11)=>A.push([c,x,y,w,w,l]),X=p=>(p-302)*q,Y=p=>(p-897)*q;
for(let s=0;s<n;s++){const r=n-1-s,o=s*163,left=r%2==1,R=X(302)-cut; /* rows count from the front: the lever is right, left, right */
 for(let g=0;g<G;g++){for(let i=0;i<5;i++){const x=X(356+g*105+i*20.2);a(L,'s-key',x,Y(959+o));a(L,'s-a',x,Y(1027+o),'',14);a(L,'s-b',x,Y(1054.5+o),'',14)}LD.push(['s-disp',X(347+g*105),Y(972+o),X(445+g*105),Y(1007+o),g==G-1])}
 [607,628,649,670,691,711,753,774,794,815,836,857].forEach(p=>a(L,'v-del',X(p)+R,Y(935+o)));
 [['v-two',''],['v-two',''],['v-pri','Pri'],['v-pri','Sec'],['v-shift','3rd'],['v-shift','2nd']].forEach(([c,l],i)=>a(L,c,X(882.5)+R,Y(935+i*24+o),l));
 const d=left?78:0;LD.push(['t-disp',X(909+d)+R,Y(933+o),X(1081+d)+R,Y(994+o)]);
 ['Key\nPrior','Key\n1','Key\n2','Key\n3','Key\n4','Key\n5','Key\n6'].forEach((l,i)=>a(L,i?'t-elem':'t-prior',X(931+d+i*21.4)+R,Y(1009+o),l));
 ['','Mix','Wipe\n1','Wipe\n2','User\n1','User\n2','Trans\nPVW'].forEach((l,i)=>a(L,!i?'t-none':i==6?'t-pvw':'t-type',X(931+d+i*21.4)+R,Y(1031+o),l));
 a(L,'t-elem',X(931+d)+R,Y(1054.5+o),'Bkgd');a(L,'t-cut',X(974+d)+R,Y(1053+o),'Cut',15);a(L,'t-auto',X(1016.5+d)+R,Y(1053+o),'Auto',15);a(L,'t-blk',X(1059+d)+R,Y(1054.5+o),'Pst\nBLK');
 [1,2,3,4,5,6].forEach((k,i)=>a(L,'t-ktr',X(1191.5)+R,Y(935.5+i*24+o),'Key '+k+'\nTrans'));
 LV.push([X(left?943:1131)+R,Y(995.5+o)])}
/* upper part */
const V=p=>(p-657)*q,e=-(3-n)*42;
[825,846,868].forEach(p=>a(U,'m-side',X(p)+e,V(745)));for(let j=0;j<5;j++)[836,857.5].forEach(p=>a(U,'m-side',X(p)+e,V(769+24*j)));
for(let j=0;j<4;j++)[896,918,939,960,982,1003].forEach(p=>a(U,'m-pad',X(p)+e,V(793+24*j)));a(U,'m-pad',X(1003)+e,V(745));a(U,'m-pad',X(1003)+e,V(769));
UD.push(['m-disp',X(889)+e,V(738),X(989)+e,V(777)]);
return{W,low:558*q-(3-n)*149,up:245*q,L,U,LD,UD,LV,usb:[X(939)+e,V(713)],joy:[[612,670,760.4][n-1],V(769)],logo:W-(1244-1149)*q,mw:404*q}};
