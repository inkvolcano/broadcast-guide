/* What the lights of the L 70 USB and CHG 70N-C chargers mean. Table: EW-D manual v6.1, pages 487 and 496. */
const CHL=(p,save)=>[
 ['l1','Green, lit','Fully charged','green','The battery is full, 100 %.',p],
 ['l2','Green, flashing','More than 60 %','green!','The battery is being charged. It is more than 60 % full.',p],
 ['l3','Yellow, flashing','More than 20 %','yellow!','The battery is being charged. It is more than 20 % full.',p],
 ['l4','Red, flashing','More than 0 %','red!','The battery is being charged. It is still nearly empty, up to 20 %.',p],
 ['l5','Red, lit','Error','red','Something is wrong with the charging. The manual does not say what to do.',p],
 ...(save?[['l6','Purple, lit','Power saving mode','purple','Power saving mode is on. The battery is charged once, and the charger cannot be reached over the network.',save]]:[])];
const CHC={red:'#ff3528',yellow:'#ffe01a',green:'#1fe03a',purple:'#a34bff'};
function CHLIGHTS(L){let i=1;const act=a=>{i=(i+(a=='next'?1:L.length-1))%L.length},go=p=>{const n=L.findIndex(q=>q[0]==p);if(n>=0)i=n};
 return {act,go,state:()=>({slot:L[i][3]}),info:()=>({t:L[i][2],x:L[i][4],p:L[i][5]}),draw:(g,s)=>{const q=L[i],c=CHC[q[3].replace('!','')],x=450,y=112;g.save();g.scale(s,s);g.fillStyle='#17191a';g.fillRect(0,0,900,250);g.fillStyle=c;g.beginPath();g.arc(x,y,34,0,7);g.fill();if(q[3].includes('!')){g.strokeStyle=c;g.lineWidth=8;for(let n=0;n<8;n++){const t=n*Math.PI/4+Math.PI/8;g.beginPath();g.moveTo(x+Math.cos(t)*46,y+Math.sin(t)*46);g.lineTo(x+Math.cos(t)*66,y+Math.sin(t)*66);g.stroke()}}g.font='600 30px Barlow,Arial,sans-serif';g.textAlign='center';g.fillStyle='#eef1f1';g.fillText(q[1],x,222);g.restore()}}}
const CHMENU=L=>({title:'What the lights mean',intro:'Choose a light to see what it means. The lights on the 3D model follow. Rays around a light mean that it flashes.',frame:'menu.html',tabs:[{n:'Charging slots',p:L[0][5],items:L.map(q=>({n:q[1],what:q[4],go:q[0],p:q[5]}))}]});
const L70=CHL(487);
