/* Evertz 3505FR fiber frames. Page numbers are pages of the PDF (printed number + 12). Connector places in mm from the middle of the back plate, after the drawings on p. 33 and 34. */
const FR={
 U:p=>`https://evertz.com/resources/manuals/?id=221#page=${p}`,L:p=>'p. '+p,
 F:{a:{n:'3505FR-32-BNC4',s:32,k:4,c:'BNC',p:[26,27],r:33},b:{n:'3505FR-64-BNC2',s:64,k:2,c:'BNC',p:[27,28,29],r:33},c:{n:'3505FR-DIN',s:64,k:4,c:'DIN 1.0/2.3',p:[29,30,31],r:34},d:{n:'3505FR-XLINK',s:64,k:0,c:'X-LINK',p:31,r:34}},
 /* f: ports on the front, 4 and 2: connectors on the back for each SFP, x: X-LINK and X-LINK X. i = in, o = out */
 S:[['3405T13-2','3405Txx/yy-2','Dual transmitter: coax to fiber, two channels','oo',{4:'ii',2:'ii',x:'i'}],
  ['3405T13-R','3405Txx-R','Transmitter with reclocking and loop out','o',{4:'iooo',2:'io'}],
  ['3405R-2','','Dual receiver: fiber to coax, two channels','ii',{4:'oooo',2:'oo',x:'oo'}],
  ['3405R-2R','','Dual receiver with reclocking','ii',{4:'oooo',2:'oo'}],
  ['3405R-DA4R','','Receiver with reclocking and more outputs','i',{4:'oooo',2:'oo'}],
  ['3405OO13-DA4','3405OOxx-DA4','Receiver that also sends the signal on over fiber','io',{4:'oooo',2:'oo'}],
  ['3405DA5','','Distribution amplifier for coax, no fiber','io',{4:'oooo',2:'oo'}],
  ['3505T13-2R-C','','Dual transmitter that combines X-LINK and X-LINK X','oo',{x:'ii'}]],
 rear(id){if(FR['_'+id])return FR['_'+id];const o=[];
  if(id=='a'||id=='b'){const q=.2213;for(let r=0;r<8;r++)for(let i=0;i<16;i++){const x=((r%2?342:395)+105*i+(id=='b'?-4:0)-994)*q,y=(240-75-47*r)*q,s=id=='a'?8*(r>>1)+8-(i>>1):16*(r>>1)+(r%2?16:15)-2*(i>>1),c=id=='a'?(r%2?'DC':'BA')[i%2]:(r%2?'AB':'BA')[i%2];o.push([s,c,x,y,1])}}
  if(id=='c'){const q=.2222,Y=[83,147,222,264,339,403],T=[['16B 16C 16A',14,13,11,10,8,7,5,4,2,1],['16D 32B',15,30,12,27,9,24,6,21,3,17],['32D 32C 32A',31,29,28,26,25,23,22,20,19,18],['48B 48C 48A',46,45,43,42,40,39,37,36,34,33],['48D 64B',47,62,44,59,41,56,38,53,35,49],['64D 64C 64A',63,61,60,58,57,55,54,52,51,50]];T.forEach((t,r)=>{const l=t[0].split(' ');t.slice(1).forEach(n=>l.push(...['D','B','C','A'].map(c=>n+c)));l.forEach((e,i)=>o.push([parseInt(e),e.slice(-1),(295+39.57*i-990)*q,(243-Y[r])*q,r==3?-1:1]))})}
  return FR['_'+id]=o},
 xl:n=>({c:Math.ceil(n/16),a:(n-1)%16*2+1}),
 /* SFP n on the front: middle in mm from the middle of the frame, up = cage below its label */
 sfp(id,n){if(id=='a')return[(214+99.5*((n-1)%8)-754)*.338,(198-97-56*((n-1)>>3))*.338,1];const c=(n-1)%16,r=(n-1)>>4,e=c%2;return[-182+16.7*c,(1044-797-137*r-(e?83:0))*.1348,e?0:1]}
};
