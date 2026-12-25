// AJA 4K2HD, 3D model. Places in mm: the front from AJA's product photo (5.43 x 5.5 px per mm), the left side from Markertek's photo at an angle. The box itself is in aja-shared/mini.js.
const K42_BUILD=k=>{const P=AJAParts(k,.075),{put,rg,cy,HOLE}=P,T=k.T,lamps=[];
 const lamp=q=>{const g=new T.Group,m=P.ink('#4a4d50');lamps.push([m,q]);g.add(rg(1.25,.95,.12,HOLE));g.add(P.flat(cy(.95,.1,m)));return g};
 const px=x=>(x-278)/5.43,pz=y=>y/5.5,Z=[109,219,331,441];
 const M=AJAMini(k,{kind:'box',W:116.84,D:102.11,H:22.86,S:[2.5,114.4,2.6,99.4],
 T:[...[['HDMI OUT',352,418,107],['SDI OUT',352,406,244],['USB',304,332,359],['POWER',304,354,455],['5-20 VDC',304,354,469],['4K2HD',538,649,407],['4K TO HD DOWN CONVERTER',468,720,434]],...Z.map((y,i)=>['SDI IN '+(i+1),785,835,y])].map(([t,a,b,y])=>[t,px(a),px(b),pz(y),0]),
 A:[...[107,244].map(y=>[px(304),pz(y),-1]),...Z.map(y=>[px(850),pz(y),-1])],K:{lamp},
 l:[['hdmi','hdmi',22,10.2],['bnc','sdo',45,10.4],['usbx','usb',65,7.4],['lamp','led',72.5,5.7,'pw'],['pwr','power',84.4,10]],
 r:[20,39.8,60.5,80.4].flatMap((z,i)=>[['bnc','in'+(i+1),z,10.4],['lamp','l'+(i+1),z+9,10.4,'s'+(i+1)]])});
 M.follow(st=>{for(const [m,q] of lamps){const c=(st.L||{})[q];m.color.set(c==1?'#35d04c':c&&c!='off'?MC_LED[c]:'#4a4d50').convertSRGBToLinear()}})};
