// AJA ROI-HDMI, ROI-DP, ROI-DVI and ROI-SDI, 3D models. Positions measured in AJA's product photos (px, converted to mm). The box itself is in aja-shared/mini.js.
{
const Lay=(ox,oy,sx,sz,T,A)=>({T:T.map(([t,a,b,z])=>[t,(a-ox)/sx,(b-ox)/sx,(z-oy)/sz,0]),A:A.map(([x,z,d])=>[(x-ox)/sx,(z-oy)/sz,d])});
const Q={
hdmi:{...Lay(131,42,8.05,8.18,[['HDMI IN',238,316,257],['AUDIO IN',237,328,481],['USB',163,205,581],['POWER',163,240,734],['5-20 VDC',163,240,755],['HDMI OUT',867,968,259],['SDI OUT',885,968,539],['REF IN',901,968,707],['ROI-HDMI',487,732,661],['HDMI TO SDI CONVERTER',442,776,701]],[[165,257,1],[165,481,1],[991,258,1],[991,537,1],[991,705,-1]]),
 l:[['hdmi','vin',28.5,10.2],['jack','audio',53.7,10.8],['usbx','usb',65,7.4],['pled','led',72.2,5.7,'pw'],['pwr','power',84.2,10]],r:[['hdmi','vout',28.5,10.2],['bnc','sdi',61,10.4],['bnc','ref',80.3,10.4]]},
dp:{...Lay(133,42,8.01,8.13,[['DP IN',249,300,223],['AUDIO IN',250,338,461],['USB',176,217,567],['POWER',176,250,725],['5-20 VDC',176,250,746],['DP OUT',875,948,226],['SDI OUT',869,948,522],['REF IN',884,948,702],['ROI-DP',519,694,653],['DISPLAY PORT TO SDI CONVERTER',386,827,695]],[[178,224,1],[181,461,1],[970,225,1],[970,521,1],[970,700,-1]]),
 l:[['dp','vin',24.7,9.6],['jack','audio',51.3,10.8],['usbx','usb',63.4,7.3],['pled','led',71.1,5.7,'pw'],['pwr','power',83.8,10]],r:[['dp','vout',24.7,9.6],['bnc','sdi',60.7,10.4],['bnc','ref',80,10.4]]},
dvi:{...Lay(132,42,8.03,8.13,[['DVI IN',248,305,224],['AUDIO IN',247,335,461],['USB',175,216,568],['POWER',175,250,730],['5-20 VDC',175,250,751],['DVI OUT',869,949,227],['SDI OUT',869,949,523],['REF IN',884,949,702],['ROI-DVI',510,697,652],['DVI TO SDI CONVERTER',455,752,695]],[[177,225,1],[177,461,1],[971,226,1],[971,521,1],[971,700,-1]]),
 l:[['dvi','vin',24.9,10.4],['jack','audio',51.5,10.8],['usbx','usb',63.3,7.4],['pled','led',71.1,5.7,'pw'],['pwr','power',84.2,10]],r:[['dvi','vout',24.9,10.4],['bnc','sdi',61,10.4],['bnc','ref',80.3,10.4]]},
sdi:{...Lay(131,44,8.045,8.15,[['SDI IN',240,299,230],['SDI LOOP',239,336,421],['USB',166,208,572],['POWER',166,242,724],['5-20 VDC',166,242,745],['HDMI OUT',867,967,233],['R',953,966,360],['AUDIO',899,964,397],['L',955,966,436],['SDI OUT',885,967,607],['REF IN',900,967,741],['ROI-SDI',502,696,650],['SDI TO HDMI/SDI CONVERTER',402,796,692]],[[167,231,1],[167,421,-1],[986,232,1],[986,358,1],[986,435,1],[986,605,1],[986,739,-1]]),
 l:[['bnc','vin',26.3,10.4],['bnc','loop',45,10.4],['usbx','usb',67.3,7.4],['pled','led',74,5.7,'pw'],['pwr','power',84.4,10]],r:[['hdmi','vout',23.1,10.2],['rca','aur',38.8,10.4],['rca','aul',51.2,10.4],['bnc','sdi',68.8,10.4],['bnc','ref',86,10.4]]}};
window.ROI_BUILD=id=>k=>{const P=AJAParts(k,.075),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,turn=g=>{const o=new T.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},lamps=[],BL=P.dk('#141517',.6);
 const hex=(r,h,m)=>pl(Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+Math.PI/6),r*Math.sin(i*Math.PI/3+Math.PI/6)]),h,m,.2);
 const K={hdmi:()=>turn(P.hdmi()),
  rca(){const g=new T.Group;g.add(rg(4.6,3.4,.5,NI2));put(g,rg(4.3,3.35,4.8,NI),0,0,.4);put(g,cy(3.35,3.9,P.dk('#1a1a1b',.8)),0,0,.3);put(g,rg(1.75,.95,.6,NI2),0,0,4.1);put(g,cy(.95,.05,HOLE),0,0,4.15);return g},
  jack(){const g=new T.Group;g.add(rg(3.9,2.9,1.3,BL));put(g,rg(3,1.85,.9,BL),0,0,0);put(g,cy(1.85,.06,HOLE),0,0,0);put(g,rg(2.05,1.8,.1,NI2),0,0,.85);return g},
  pled(q){const g=new T.Group,m=P.ink('#4a4d50');lamps.push([m,q]);g.add(rg(.95,.7,.12,HOLE));g.add(P.flat(cy(.7,.1,m)));return g},
  dp(){const g=new T.Group,s=(w,h,c)=>[[-w/2+c,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2],[-w/2,-h/2+c]];g.add(P.holed(s(17.6,6.4,2.6),[s(16.1,4.9,2.2)],.8,P.dk('#26282b',.45),.1));g.add(pl(s(16.2,5,2.2),.08,HOLE));put(g,bx(12.4,1.3,.7,BL),0,.4,.08);for(let i=0;i<10;i++)put(g,bx(.42,.2,.72,GOLD),-5+i*1.1,-.3,.08);return turn(g)},
  dvi(){const g=new T.Group,s=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-.8],[w/2-.8,h/2],[-w/2+.8,h/2],[-w/2,h/2-.8],[-w/2,-h/2+c]],WH=P.dk('#eeeeea',.6);
   put(g,rb(38,11.4,.8,1.2,NI,.1),0,0,0);put(g,P.holed(s(25.4,9.4,2),[s(24.4,8.4,1.7)],4.7,NI,.1),0,0,.1);put(g,pl(s(24.3,8.3,1.7),4,WH),0,0,.1);
   for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,bx(1.05,1.05,.06,HOLE),-9.6+c*1.9,1.95-r*1.95,4.1);put(g,bx(4.6,.6,.06,HOLE),9,0,4.1);
   for(const e of [-1,1]){const n=new T.Group;n.add(hex(3,4.3,NI2));n.add(put(n,rg(1.9,1.25,.3,NI),0,0,4.3));put(n,cy(1.25,.06,HOLE),0,0,4.32);put(g,n,e*15.45,0,.5)}return turn(g)}};
 const q=Q[id],M=AJAMini(k,{kind:'box',ar:.95,W:116.84,D:102.11,H:22.86,S:[2.5,113.6,2.7,99.1],...q,K});
 M.follow(st=>{for(const [m,n] of lamps)m.color.set((st.L||{})[n]?'#35d04c':'#4a4d50').convertSRGBToLinear()})};
}
