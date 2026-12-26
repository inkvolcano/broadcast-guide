/* Where everything is on the TimeWarp panel, for tcPanel in ../vizrt-tricaster-860-cs/model.js and the practice panel. Measured in the photo from above on page 395 of the TriCaster manual (850 TW), in half dots of that photo at 1100 dots wide. */
const TC_D={};
TC_D.tw=(()=>{const b=[],set=(id,w,l)=>l.forEach(([x,y,t])=>b.push([id,x/2,y/2,w/2,'w',t]));
 set('w-ddr',84,[[144,427,'DDR 1'],[230,427,'DDR 2']]);set('w-both',84,[[316,427,'DDR 1|DDR 2']]);
 set('w-esc',84,[[424,340,'ESC']]);set('w-rem',84,[[511,340,'REMOVE']]);set('w-copy',84,[[424,427,'COPY']]);set('w-paste',84,[[511,427,'PASTE']]);
 set('w-shift',71,[[739,161,'SHIFT']]);set('w-ctrl',71,[[813,161,'CTRL']]);set('w-rec',71,[[950,161,'REC']]);set('w-alt',71,[[168,1047,'ALT']]);
 set('w-loop',84,[[777,341,'LOOP']]);set('w-single',84,[[863,341,'SINGLE']]);set('w-auto',84,[[948,341,'AUTO|PLAY']]);set('w-p',84,[691,777,863,948].map((x,i)=>[x,427,'P'+(i+1)]));
 set('w-prev',84,[[691,563,'@prev']]);set('w-stop',84,[[777,563,'@stop']]);set('w-play',84,[[863,563,'@play']]);set('w-next',84,[[948,563,'@next']]);set('w-fast',84,[[945,650,'FAST|JOG']]);
 set('w-spd',72,[599,674,747,821,894].map((y,i)=>[167,y,['100%','75%','50%','33%','25%'][i]]));set('w-in',84,[[427,1047,'IN']]);set('w-out',84,[[511,1047,'OUT']]);
 const s=.0173,F='#d5d8da',ln=(x,y,w,h)=>[x/2,y/2,w/2,h/2,F];
 return {body:'w-body',w:10.2,d:11.6,s,ox:.73,oy:0,H:.62,tilt:.13,h:.36,edge:'wing',in:.45,th:.3,fi:.02,face:'#0b0c0d',S:.36,sq:43,b,kn:[],bl:1.06,br:.9,px:300,sheets:2,sheetsY:2,live:1,
  cl:{w:['#6f757a','#959b9f']},zone:[],line:[ln(115,523,32,3),ln(262,523,299,3),ln(115,523,3,437),ln(558,523,3,437),ln(115,957,446,3)],
  tx:[['NewTek',88,63,'l',17,700],['TriCaster',88,94,'l',31,600],['850TW',268,117,'r',12,600],['PLAY SPEED',102,262,'c',9]],
  bar:[['w-tbar',185.5,320,443,444,0,'plain']],jog:[['w-jog',409,446,64]],vx:0,vy:0,vw:550,vh:600,hw:61,hh:34}})();
