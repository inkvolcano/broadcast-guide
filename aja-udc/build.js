// AJA UDC, 3D model. Positions in mm, measured in AJA's product photo. The box itself is in aja-shared/mini.js.
const UDC_BUILD=k=>{const s=5.383,d=5.753,T=(t,a,b,z)=>[t,(a-229)/s,(b-229)/s,(z-278)/d,0],A=(x,z,r)=>[(x-229)/s,(z-278)/d,r];
 const M=AJAMini(k,{kind:'fold',W:116.84,D:78.74,H:25.4,ar:.97,S:[3,113.9,3.1,76.3],
 T:[T('SDI IN',300,341,352),T('LOCK',257,291,406),T('REF IN',300,345,456),T('USB',257,282,567),T('POWER',261,314,646),T('5-20 VDC',261,314,660),T('SDI OUT',733,790,352),T('HDMI OUT',721,790,456),T('R',778,788,592),T('AUDIO',743,788,622),T('L',781,788,655),T('UDC',510,579,596),T('UP/DOWN/CROSS CONVERTER',425,663,621)],
 A:[A(256,352,1),A(256,456,1),A(797,352,1),A(797,456,1),A(797,592,1),A(794,655,1)],
 l:[['bnc','sdi',13.7,11.8],['lens','lock',22.4,19.2,'l'],['bnc','ref',31.6,11.8],['usbx','usb',50.2,14.8],['pwr','power',64.3,11.8]],
 r:[['bnc','out',13.9,11.8],['hdmi','hdmi',30.9,11.8],['rca','aur',54.2,11.8],['rca','aul',67.6,11.8]]}),{P,put,rb,part,wid,B}=M,G=k.T.Group;
 const w=M.dips([1,2,3,4,5,6,7,8],-18.4,7.9,'#3f7db8'),g=new G,t=(q,x,y,h=1.5,mw)=>{const o=P.text(q,h,{color:'#e3e5e7',w:700}),b=new G,z=wid(o);if(mw&&z>mw)o.scale.x*=mw/z;b.add(o);put(g,P.flat(b),x,y,.18)};
 put(g,rb(30,24,.12,1.2,P.paint('#2a2c2f',.75),0),0,0,.03);UDC_X().dip.forEach((r,i)=>[r.l,r.u||'',r.r].forEach((q,j)=>q&&t(q,(j-1)*9.4,8.9-i*2.54,1.35,j==1?9:8.6)));
 put(B,g,6,7.9,0);part('dip',g,{zoom:6});
 M.follow((st,u)=>(st.dip||[]).forEach((x,i)=>{if(w.kn[i])w.kn[i].position.x=u(x?.4:-1.6)}))};
