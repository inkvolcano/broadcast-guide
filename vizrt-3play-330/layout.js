/* Where everything is on the 3P-10 control panel of the 3Play 330, for tcPanel in ../vizrt-tricaster-860-cs/model.js and the practice panel.
   In dots of the photo on page 11 of the manual (942 x 362 dots), which shows the panel straight from above. b: [part, x, y, width, colour, text]. */
const TC_D={};
TC_D.p10=(()=>{const b=[],W=40,L=83,F='#c6cacc',set=(id,l)=>l.forEach(([x,y,t,w])=>b.push([id,x,y,w||W,'w',t]));
 set('p-rec',[[194,86,'REC']]);set('p-cam',[[278,86,'1'],[320,86,'2'],[362,86,'3']]);set('p-in',[[257,167,'MARK IN',L]]);set('p-out',[[341,167,'MARK OUT',L]]);set('p-spd',[[194,247,'25%'],[236,247,'33%'],[278,247,'50%'],[320,247,'75%'],[362,247,'100%']]);
 set('p-alt',[[487,86,'ALT']]);set('p-jump',[[529,86,'-2'],[571,86,'-1'],[613,86,'+1'],[655,86,'+2']]);set('p-live',[[487,167,'LIVE']]);set('p-stop',[[529,167,'@stop']]);set('p-play',[[592,167,'@play',L]]);set('p-high',[[655,167,'@list']]);
 const X=[751,794,839,881],Y=[106,147,188,228,268];set('p-rmv',[[X[0],Y[0],'RMV']]);set('p-cln',[[X[1],Y[0],'CLN']]);set('p-tab',[[X[2],Y[0],'<TAB'],[X[3],Y[0],'TAB>']]);
 set('p-num',[[X[1],Y[4],'0'],...[1,2,3].map((n,i)=>[X[i],Y[3],''+n]),...[4,5,6].map((n,i)=>[X[i],Y[2],''+n]),...[7,8,9].map((n,i)=>[X[i],Y[1],''+n])]);set('p-arr',[[X[3],Y[1],'@up'],[X[3],Y[2],'@down']]);set('p-shft',[[X[3],Y[3],'SHFT']]);set('p-esc',[[X[0],Y[4],'ESC']]);set('p-ent',[[860,Y[4],'ENTER',L]]);
 const line=[[33,43,45,2],[124,43,41,2],[33,43,2,245],[165,43,2,173],[165,214,234,2],[397,214,2,74],[33,286,366,2],  [457,47,86,2],[618,47,70,2],[457,47,2,153],[686,47,2,153],[457,198,231,2],  [709,49,72,2],[861,49,60,2],[709,49,2,259],[919,49,2,259],[709,306,212,2]].map(l=>[...l,F]);
 for(let i=0;i<=10;i++)line.push([107,96+i*16.7,13,1.6,F]);
 return {body:'p-body',w:16.82,d:6.46,s:16.82/942,ox:0,oy:0,H:.95,tilt:.05,edge:'wing',in:.05,th:.12,fi:.02,h:.34,S:.26,sq:W,b,line,zone:[],cl:{w:['#8f9499','#b4b9bd']},live:1,dash:['p-rec','p-cam','p-in','p-out','p-spd','p-alt','p-jump','p-live','p-stop','p-play','p-high'],
  lc:Object.fromEntries(['rec','cam','in','out','spd','alt','jump','live','stop','play','high'].map(i=>['p-'+i,'r'])),kn:[],bar:[['p-bar',87,95,264,66,0,'dark']],bl:1.09,br:.85,jog:[['p-jog',572,278,64]],px:230,sheets:3,sheetsY:1,
  screws:[[472,12],[472,349],[11,62],[11,298],[932,62],[932,298]],
  tx:[['SPEED',101,43,'c',10.5],['100%',126,97,'l',9.5],['Pause',121,263,'l',9.5],['TRANSPORT',580,48,'c',10],['REPLAY LIST',821,49,'c',10],['NewTek',912,27,'r',17,700],['3PLAY',264,314,'c',30,700],['3P-10',323,342,'c',17,700]],
  vx:0,vy:0,vw:942,vh:362,hw:62,hh:28}})();
