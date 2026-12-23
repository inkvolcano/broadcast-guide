// AJA 12GM, 3D model. Positions in mm, measured in AJA's product photo. The box itself is in aja-shared/mini.js.
const GM_BUILD=k=>{const Y=[12.4,32.3,51.6,69.8],O=[12.4,32.3,51.5,70.7],C=[13,30.7,49.4,68.3],D=[13,30.7,49.4,67.5],K=[23.1,42.9,61.2,78.3];
 AJAMini(k,{kind:'box',W:116.84,D:102.11,H:22.86,S:[2.3,113.9,2.3,99.4],
 T:[...Y.map((z,i)=>['SDI IN'+(i?' '+(i+1):''),13,i?22.7:20.4,[12.6,33.3,51.6,69.5][i],1.9]),...K.map(z=>['LOCK',6,11.9,z,1.7]),...O.map((z,i)=>['SDI OUT '+(i+1),91.1,103.4,z,1.9]),['POWER',5.4,15,89.5,2],['5-16 VDC',5.3,15.3,92.2,1.6],['USB',106,110.6,86.7,1.7],['12GM',51,66.8,76,4.4],['12G-SDI MUX/DEMUX',43.8,74,80.5,2.2]],
 A:[...Y.map(z=>[5.1,z,1]),...O.map(z=>[105.7,z,1])],
 l:[...C.map((z,i)=>['bncg','in'+(i+1),z,9.8]),['pwr','power',88.5,9.9]],r:[...D.map((z,i)=>['bncg','out'+(i+1),z,9.8]),['usb','usb',86.7,8]],
 dots:K.map((z,i)=>['lock',13.5,z,'s'+(i+1)])}).follow()};
