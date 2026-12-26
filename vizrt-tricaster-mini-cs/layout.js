/* Where everything is on the three small panels, for tcPanel in ../vizrt-tricaster-860-cs/model.js and the practice panel.
   mini and c40: in dots of the square-on drawing in the TriCaster manual of 2014 to 2016, page 387 (1099 x 441 dots). The first texts of the 40 CS come from a photo.
   tcm: in dots of the drawing in the TriCaster family manual of 2019, page 257 (1342 x 650 dots).
   b: [part, x, y, width, colour, text]; zone: [x, y, w, h, colour]; tx: [text, x, y, align, height]. */
const TC_D={};
{
const old=v1=>{const b=[],set=(id,c,w,y,x0,p,l)=>l.forEach((t,i)=>b.push([id,x0+p*i,y,w,c,t])),
 fx=v1?['@prev_|1','@stop_|2','@play_|3','@next_|4','NET|1','NET|2','DDR','GFX1','GFX2','BLACK']:['@prev_|1','@stop_|2','@play_|3','@next_|4','NET 1','NET 2','DDR1','DDR2','GFX 2_|GFX 1','BLACK_|BFR'],
 row=v1?['1','2','3','4','NET|1','NET|2','DDR','GFX1','GFX2','BLACK','V1','V2','V3','V4']:['1','2','3','4','NET 1','NET 2','DDR1','DDR2','GFX 2_|GFX 1','BLACK_|BFR','M/E|1','M/E|2','M/E|3','M/E|4'];
 set('m-fx','w',38,169,96,49.4,fx);set('m-shift','w',39,169,699,41,['SHIFT']);set('m-alt','w',39,169,740,41,['ALT']);
 set('m-pgm','r',47,248,94,49.75,row);set('m-pvw','g',47,326,94,49.75,row);
 set('m-swd','w',39,90,576,41,['MAIN']);b.push(...(v1?['V1','V2','V3','V4']:['M/E 1','M/E 2','M/E 3','M/E 4']).map((t,i)=>['m-swd',617+41*i,90,39,v1?'w':'o',t]));
 set('m-deleg','w',39,169,811,40.7,['BKGD','DSK 1','DSK 2']);set('m-ftb','w',39,169,933,0,['FTB']);set('m-take','w',50,327,818.5,0,['TAKE']);set('m-auto','w',50,327,885,0,['AUTO']);
 const s=.015,G='#565b60',ln=(x,y,w,h)=>[x,y,w,h,'#e8eaeb'];
 return {body:'m-body',w:16.56,d:8,s,ox:(16.56-1099*s)/2,oy:.4,H:.8,tilt:.181,h:.36,edge:'shell',r:.6,taper:.3,fi:.12,face:'#060607',S:.3,sq:50,b,kr:.19,kh:.62,bl:.95,br:.82,px:250,live:1,
  cl:{w:['#6f757a','#8f959a'],o:['#8a5214','#b0711f'],r:['#8a2226','#a84a4d'],g:['#176629','#438a56']},
  zone:[[64,135,718,81,G],[543,47,227,76,G],[782,111,299,264,G]],line:[ln(832,137,1.6,8),ln(832,137,14,1.6),ln(909,137,1.6,8),ln(896,137,14,1.6),ln(790,193,1.6,9),ln(790,201,23,1.6),ln(952,193,1.6,9),ln(929,201,24,1.6)],
  tx:[['TriCaster',30,57,'l',27,500],['FX/',63,161,'r',9],['OVERLAY',63,175,'r',9],['PROGRAM',63,248,'r',9],['PREVIEW',63,326,'r',9],['SWITCHER DELEGATE',657,59,'c',9],['OVERLAY',871,126,'c',9],['DELEGATE',871,138,'c',9],['TRANSITION DELEGATE',871,201,'c',9],['SELECT',816,273,'c',9],['RATE',886,273,'c',9],['NewTek',1080,398,'r',19]],
  kn:[['m-sel',816,245],['m-rate',886,245]],bar:[['m-tbar',1028,212,339,330,0,'plain']],led:[[991,218],[991,331]],vw:1099,vh:441,kv:19,hw:58,hh:26}};
TC_D.mini=old(0);TC_D.c40=old(1);
TC_D.tcm=(()=>{const b=[],set=(id,c,w,y,x0,p,l)=>l.forEach((t,i)=>b.push([id,x0+p*i,y,w,c,t])),row=['1','2','3','4','5','6','7','8','DDR|1','DDR|2','M/E|1','M/E|2','M/E|3','M/E|4'];
 set('m-fx','b',48,225,98,59.8,['@prev_|1','@stop_|2','@play_|3','@next_|4','ME/1_|5','ME/2_|6','ME/3_|7','ME/4_|8','DDR|1','DDR|2']);set('m-shift','w',47,225,825,0,['SHIFT']);set('m-alt','w',47,225,874,0,['ALT']);
 set('m-pgm','r',56,321,95.5,59.9,row);set('m-pvw','g',56,417,95.5,59.9,row);set('m-swd','w',47,131,676,0,['MAIN']);b.push(...[1,2,3,4].map(i=>['m-swd',676.5+49.7*i,131,47,'o','M/E|'+i]));
 set('m-deleg','w',47,225,959,49,['BKGD','DSK 1','DSK 2']);set('m-ftb','w',47,225,1108,0,['FTB']);set('m-take','w',57,417,970,0,['TAKE']);set('m-auto','w',57,417,1048,0,['AUTO']);
 const s=16.56/1333,ln=(x,y,w,h)=>[x,y,w,h,'#e8eaeb'];
 return {body:'m-body',w:16.56,d:8,s,ox:-5*s,oy:-4*s,H:.8,tilt:.181,h:.36,edge:'shell',r:.12,taper:.05,fi:.7,face:'#08090a',S:.3,sq:57,b,kr:.23,kh:.62,bl:.95,br:.82,px:250,live:1,
  cl:{w:['#6f757a','#8f959a'],o:['#8a5214','#b0711f'],r:['#8a2226','#a03c40'],g:['#176629','#327f46'],b:['#194a7c','#336fa8']},
  zone:[],line:[[69,154,562,3,'#1b8fd0'],ln(987,180,1.8,15),ln(987,180,14,1.8),ln(1076,180,1.8,15),ln(1063,180,14,1.8),ln(935,256,1.8,9),ln(935,264,27,1.8),ln(1129,256,1.8,9),ln(1103,264,27,1.8)],
  tx:[['TriCaster',69,100,'l',47,500],['DSK/KEY',69,184,'l',12],['PROGRAM',69,275,'l',12],['PREVIEW',69,371,'l',12],['SWITCHER DELEGATE',774,84,'c',12],['DSK/KEY',1031,166,'c',12],['DELEGATE',1031,181,'c',12],['TRANSITION DELEGATE',1032,264,'c',12],['SELECT',965,351,'c',11],['RATE',1049,351,'c',11],['NewTek',1276,563,'r',24]],
  kn:[['m-sel',965,317],['m-rate',1049,317]],bar:[['m-tbar',1221,275,433,421,0,'plain']],vx:4,vy:4,vw:1334,vh:638,kv:23,hw:76,hh:34}})();
}
