/* What the status lights of the L 60 charger mean. Table: Digital 9000 manual, PDF page 30. */
const L60=[['off','Off','Standby or no power','','No battery in this compartment, or the charger has no power.',30],
 ['l1','Red, lit','0 to 70 %','red','The battery is being charged. It is up to about 70 % full.',30],
 ['l2','Orange, lit','70 to 100 %','orange','The battery is being charged. It is about 70 to 100 % full.',30],
 ['l3','Green, lit','Full','green','The battery is full. The charger keeps watching it.',30],
 ['l4','Red, flashing','Error, charging has stopped','red!','The battery is, for example, defective, too hot or too cold, or it is not a BA 60 or BA 61. The charger also stops when a battery is not full after about 8 hours.',[30,104,113]]];
const CHC={red:'#ff3528',yellow:'#ffe01a',green:'#1fe03a',purple:'#a34bff',orange:'#ff8a1a'};
function CHLIGHTS(L){let i=1;const act=a=>{i=(i+(a=='next'?1:L.length-1))%L.length},go=p=>{const n=L.findIndex(q=>q[0]==p);if(n>=0)i=n};
 return {act,go,state:()=>({slot:L[i][3]}),info:()=>({t:L[i][2],x:L[i][4],p:L[i][5]}),draw:(g,s)=>{const q=L[i],c=CHC[q[3].replace('!','')]||'#4a4d4e',x=450,y=112;g.save();g.scale(s,s);g.fillStyle='#17191a';g.fillRect(0,0,900,250);g.fillStyle=c;g.beginPath();g.arc(x,y,34,0,7);g.fill();if(q[3].includes('!')){g.strokeStyle=c;g.lineWidth=8;for(let n=0;n<8;n++){const t=n*Math.PI/4+Math.PI/8;g.beginPath();g.moveTo(x+Math.cos(t)*46,y+Math.sin(t)*46);g.lineTo(x+Math.cos(t)*66,y+Math.sin(t)*66);g.stroke()}}g.font='600 30px Barlow,Arial,sans-serif';g.textAlign='center';g.fillStyle='#eef1f1';g.fillText(q[1],x,222);g.restore()}}}
const CHMENU=L=>({title:'What the lights mean',intro:'Choose a light to see what it means. The lights on the 3D model follow. Rays around a light mean that it flashes.',frame:'menu.html',tabs:[{n:'Status lights',p:L[0][5],items:L.map(q=>({n:q[1],what:q[4],go:q[0],p:q[5]}))}]});
