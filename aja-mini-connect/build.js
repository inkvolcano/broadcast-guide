// AJA Mini-Connect, 3D model. Print and left end: measured in the straight photo at Markertek (px to mm) and the picture at an angle in the manual, p. 7. The box itself is in aja-shared/mini.js.
{
const sx=7.147,sz=7.29,L=[['LAN',161,200,175],['READY',161,229,300],['USB CONFIG',161,283,372],['POWER',161,234,507],['5-20 VDC',161,234,527],...[1,2,3,4].flatMap((n,i)=>[['USB',881,922,98+133.3*i],['PORT '+n,867,936,122+133.3*i]]),['MINI-CONNECT',361,730,452],['ETHERNET TO USB',427,663,492]];
window.MCN_BUILD=k=>{const P=AJAParts(k,.075),{put,rg,cy,HOLE}=P,TH=k.T,lamps=[],turn=(g,a=-1)=>{const o=new TH.Group;g.rotation.z=a*Math.PI/2;o.add(g);return o};
 const K={led(q){const g=new TH.Group,m=P.ink('#0b0c0d');if(q)lamps.push([m,q]);g.add(P.flat(cy(.8,.06,m)));return g},rj:()=>turn(P.rj45(17.4,12.6,'#8f9391','#8f9391'),1),ua:()=>turn(P.usba(0,'#17181a'))};
 const Q=AJAMini(k,{kind:'box',plain:1,coat:'#363845',sheet:'#383a44',W:116.84,D:78.74,H:25.4,S:[.7,115.2,3.6,77.6],K,top:{v:[],s:[[29.2,12.7],[88,12.7]]},T:L.map(([t,a,b,z])=>[t,(a-133)/sx,(b-133)/sx,(z-26)/sz,0]),A:[],
 l:[['rj','lan',17.8,10.2],['led','ready',35.1,14.8,'ready'],['usbx','usb',44.8,13.4],['led','pled',50.8,14.9],['pwr','power',61.3,12]],r:[0,1,2,3].map(i=>['ua','u'+(i+1),11.5+18.3*i,12.7])});
 Q.follow(st=>{for(const [m,q] of lamps){const c=st.L?.[q];m.color.set(c&&c!='off'?MC_LED[c]:'#0b0c0d').convertSRGBToLinear()}})};
}
