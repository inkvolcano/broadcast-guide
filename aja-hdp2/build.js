// AJA HDP2, 3D model. Positions in mm, measured in AJA's product photo. The box itself is in aja-shared/mini.js.
const HDP2_BUILD=k=>{const s=5.726,d=5.95,T=(t,a,b,z,...q)=>[t,(a-382)/s,(b-382)/s,(z-10)/d,0,...q],A=(x,z,r)=>[(x-382)/s,(z-10)/d,r];
 // DVI-D socket: metal plate, shell, white insulator with 24 contacts and a flat slot, two hex posts
 const dvi=()=>{const P=AJAParts(k,.075),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,Gr=k.T.Group,g=new Gr,o=new Gr,f=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-.8],[w/2-.8,h/2],[-w/2+.8,h/2],[-w/2,h/2-.8],[-w/2,-h/2+c]],hx=Array.from({length:6},(_,i)=>[2.7*Math.cos(i*Math.PI/3),2.7*Math.sin(i*Math.PI/3)]);
  put(g,P.holed(f(23.8,8.8,2),[f(22.9,7.9,1.7)],4.2,NI,.1),0,0,0);put(g,pl(f(22.8,7.8,1.7),3.4,P.dk('#eeeeea',.6)),0,0,0);for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,bx(1.05,1.05,.06,HOLE),-9.6+c*1.9,1.95-r*1.95,3.45);put(g,bx(4.6,.6,.06,HOLE),8.4,0,3.45);
  for(const e of [-1,1]){const n=new Gr;n.add(pl(hx,3.2,NI2,.2));put(n,rg(1.9,1.25,.3,NI),0,0,3.2);put(n,cy(1.25,.06,HOLE),0,0,3.22);put(g,n,e*15.45,0,0)}g.rotation.z=-Math.PI/2;o.add(g);return o};
 // RCA sockets with a red (right) or white (left) insulator, as in the photos
 const rca=c=>()=>{const P=AJAParts(k,.075),{put,cy,rg,HOLE,NI,NI2}=P,g=new k.T.Group;put(g,rg(4.1,3.3,5.6,NI,.2),0,0,0);put(g,cy(3.3,4.9,P.dk(c,.6)),0,0,0);put(g,rg(1.75,.95,.5,NI2),0,0,4.9);put(g,cy(.95,.05,HOLE),0,0,4.95);return g},rcr=rca('#b3262a'),rcw=rca('#e9e8e2');
 const M=AJAMini(k,{kind:'fold',W:116.84,D:78.74,H:25.4,ar:.95,endc:'#86703f',S:[3.3,113.2,4.9,69.6],K:{dvi,rcr,rcw},
 T:[T('HD-SDI',463,513,71),T('INPUT',463,506,85),T('LOCK',419,454,132),T('HD-SDI',463,513,176),T('OUT',463,491,190),T('USB',419,445,293),T('POWER',423,478,373),T('5-18V',431,470,389),T('R',966,976,80,2),T('AUDIO',929,976,112),T('L',967,976,143,2),T('DVI',954,978,321),T('HDTV',652,802,163,1),T('MODEL HDP2',660,780,314),T('HD/SD-SDI TO DVI-D',630,811,333)],
 A:[A(418,79,1),A(418,183,-1),A(985,80,1),A(982,143,1),A(985,322,1)],
 l:[['bnc','sdi',12.8,11.8],['lens','lock',21.3,19.2,'l'],['bnc','out',30.9,11.8],['usbx','usb',47.6,14.8],['pwr','power',65,11.8]],
 r:[['rcr','aur',10.9,11.8],['rcw','aul',24.7,11.8],['dvi','dvi',53.8,11.8]]});M.follow()};
