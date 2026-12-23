// AJA HDP3, 3D model. Positions in mm, measured in AJA's product photo. The box itself is in aja-shared/mini.js.
const HDP3_BUILD=k=>{const s=5.418,d=5.791,T=(t,a,b,z)=>[t,(a-486)/s,(b-486)/s,(z-276)/d,0],A=(x,z,r)=>[(x-486)/s,(z-276)/d,r];
 // DVI-D socket: metal plate, shell, white insulator with 24 contacts and a flat slot, two hex posts
 const dvi=()=>{const P=AJAParts(k,.075),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,Gr=k.T.Group,g=new Gr,o=new Gr,f=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-.8],[w/2-.8,h/2],[-w/2+.8,h/2],[-w/2,h/2-.8],[-w/2,-h/2+c]],hx=Array.from({length:6},(_,i)=>[2.7*Math.cos(i*Math.PI/3),2.7*Math.sin(i*Math.PI/3)]);
  put(g,P.holed(f(23.8,8.8,2),[f(22.9,7.9,1.7)],7.5,NI,.1),0,0,0);put(g,pl(f(22.8,7.8,1.7),6.7,P.dk('#eeeeea',.6)),0,0,0);for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,bx(1.05,1.05,.06,HOLE),-9.6+c*1.9,1.95-r*1.95,6.75);put(g,bx(4.6,.6,.06,HOLE),8.4,0,6.75);
  for(const e of [-1,1]){const n=new Gr;n.add(pl(hx,6.5,NI2,.2));put(n,rg(1.9,1.25,.3,NI),0,0,6.5);put(n,cy(1.25,.06,HOLE),0,0,6.52);put(g,n,e*15.45,0,0)}g.rotation.z=-Math.PI/2;o.add(g);return o};
 // RCA socket, longer than on the other units, as in the photo
 const rcal=()=>{const P=AJAParts(k,.075),{put,cy,rg,HOLE,NI,NI2}=P,g=new k.T.Group;put(g,rg(4.1,3.3,9.4,NI,.2),0,0,0);put(g,cy(3.3,8.4,P.dk('#1a1a1b',.8)),0,0,0);put(g,rg(1.75,.95,.6,NI2),0,0,8.4);put(g,cy(.95,.05,HOLE),0,0,8.45);return g};
 const M=AJAMini(k,{kind:'fold',W:116.84,D:78.74,H:25.4,ar:1,S:[3.1,114,6.5,69.9],K:{dvi,rcal},
 T:[T('SDI IN',555,597,351),T('LOCK',511,545,403),T('SDI OUT',555,613,452),T('USB',511,536,560),T('POWER',514,568,638),T('5-20VDC',512,570,654),T('R',1043,1053,352),T('AUDIO',1007,1053,383),T('L',1045,1053,413),T('DVI OUT',997,1055,588),T('HDP3',757,843,574),T('3G/HD/SD-SDI to DVI-D',709,889,601)],
 A:[A(509,351,1),A(509,452,-1),A(1062,352,1),A(1059,413,1),A(1062,588,1)],
 l:[['bnc','sdi',13.8,11.8],['lens','lock',22.6,19.2,'l'],['bnc','out',31.6,11.8],['usbx','usb',50.2,14.8],['pwr','power',64.5,11.8]],
 r:[['rcal','aur',12,11.8],['rcal','aul',25.7,11.8],['dvi','dvi',53.9,11.8]]});M.follow()};
