/* What the lights of the L 6000 mean, from the Digital 6000 manual v5.4, pages 220 to 222. kind m = main lights, c = light beside a charging slot, s = the same light in storage mode. */
const L6=[
 ['ready','m','White, lit','Ready for operation',['white'],'The charger is ready for operation.',220],
 ['start','m','White, flashing','Starting or updating',['white!'],'The charger is starting, or its firmware is being updated.',220],
 ['fan','m','Red, flashing','Fan damaged',['','red!'],'The fan is damaged.',220],
 ['temp','m','Red, lit','Too hot or too cold',['','red'],'The charger is too hot or too cold, and it has stopped charging.',220],
 ['charge','c','Yellow, lit','Charging, 0 to 80 %',['yellow'],'The battery is being charged. It is between 0 and 80 % full.',221],
 ['almost','c','Green, flashing','Charging, 81 to 96 %',['green!'],'The battery is being charged. It is between 81 and 96 % full.',221],
 ['full','c','Green, lit','Fully charged',['green'],'The battery is fully charged.',221],
 ['regen','c','Yellow, flashing','Being regenerated',['yellow!'],'The battery is being regenerated.',221],
 ['hot','c','Red, flashing','Too hot or too cold',['red!'],'The charging slot or the battery is too hot or too cold, and charging has stopped.',220],
 ['bad','c','Red, lit','Battery defective',['red'],'The battery is defective.',221],
 ['sempty','s','Green and red, flashing','No battery',['green/red'],'Storage mode: no battery is inserted.',222],
 ['sbusy','s','Yellow and red, flashing','Going to 70 %',['yellow/red'],'Storage mode: the battery is being charged or discharged to 70 %.',222],
 ['sdone','s','Green and yellow, flashing','At 70 %',['green/yellow'],'Storage mode: the battery has reached 70 % and can be stored.',222]];
const L6C={white:'#ffffff',red:'#ff3528',yellow:'#ffc933',green:'#33d65a'};
function L6LIGHTS(){let i=4;const act=a=>{i=(i+(a=='next'?1:L6.length-1))%L6.length},go=p=>{const n=L6.findIndex(q=>q[0]==p);if(n>=0)i=n};
 const st=()=>{const q=L6[i];return {main:q[1]=='m'?q[4][0]:'white',warn:q[1]=='m'?q[4][1]||'':'',slot:q[1]=='m'?'':q[4][0]}};
 return {act,go,state:st,info:()=>{const q=L6[i];return {t:q[3],x:[q[5],({m:'This is one of the two lights at the left end of the charger.',c:'This is the light beside a charging slot.',s:'Storage mode is switched on in the Wireless Systems Manager software.'})[q[1]]],p:q[6]}},
 draw:(g,s)=>{const q=L6[i],S=st(),W='#eef1f1';g.save();g.scale(s,s);g.fillStyle='#17191a';g.fillRect(0,0,900,300);const T=(t,x,y,z,c=W,w=600,a='center')=>{g.font=w+' '+z+'px Barlow,Arial,sans-serif';g.textAlign=a;g.fillStyle=c;g.fillText(t,x,y)};
  const L=(x,v,n,on)=>{const [a,b]=v.replace('!','').split('/'),fl=/[!/]/.test(v);g.globalAlpha=on?1:.38;g.beginPath();g.arc(x,120,30,0,7);g.fillStyle=L6C[a]||'#3a3e40';g.fill();if(b){g.beginPath();g.moveTo(x,120);g.arc(x,120,30,-Math.PI/2,Math.PI/2);g.fillStyle=L6C[b];g.fill()}if(fl){g.strokeStyle=L6C[a];g.lineWidth=5;for(let i=0;i<8;i++){const t=i*Math.PI/4+Math.PI/8;g.beginPath();g.moveTo(x+Math.cos(t)*42,120+Math.sin(t)*42);g.lineTo(x+Math.cos(t)*56,120+Math.sin(t)*56);g.stroke()}}T(n,x,218,25);g.globalAlpha=1};
  L(170,S.main,'Power status',q[1]=='m'&&q[4][0]);L(450,S.warn,'Warning',q[1]=='m'&&!q[4][0]);L(730,S.slot,'Charging slot',q[1]!='m');T(q[2],450,272,27,'#a9d8d5');g.restore()}}}
const L6MENU={title:'What the lights mean',intro:'Choose a light to see what it means. The lights on the 3D model follow. Rays around a light mean that it flashes.',frame:'menu.html',tabs:[['m','Charger',220],['c','Charging slots',221],['s','Storage mode',222]].map(([k,n,p])=>({n,p,items:L6.filter(q=>q[1]==k).map(q=>({n:q[2],what:q[5],go:q[0],p:q[6]}))}))};
