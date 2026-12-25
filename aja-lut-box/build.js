// AJA LUT-box, 3D model. Places in AJA's straight-on product photo, in 1/7.746 mm from the left end and 1/8.128 mm from the upper long edge. The box itself is in aja-shared/mini.js.
const LUTBOX_BUILD=k=>{const X0=150,Y0=12,s=7.746,d=8.128,T=(t,a,b,y,h=0)=>[t,(a-X0)/s,(b-X0)/s,(y-Y0)/d,h],A=(x,y)=>[(x-X0)/s,(y-Y0)/d,1];
 const M=AJAMini(k,{kind:'fold',W:116.84,D:78.74,H:25.4,ar:.97,S:[3.4,113.9,2,76.3],rz:1.12,
  T:[T('SDI IN 1',284,358,125),T('LOCK',209,258,192),T('SDI IN 2',284,355,263),T('USB',211,249,403),T('POWER',211,280,532),T('5-20 VDC',211,280,552),T('SDI OUT',854,930,110),T('HDMI OUT',829,930,279),T('R',920,931,446,2),T('AUDIO',870,932,506),T('L',921,930,565,2),T('LUT-box',530,681,473),T('IN-LINE COLOR TRANSFORM',475,735,506)],
  A:[A(211,125),A(211,263),A(949,109),A(949,276),A(949,443),A(949,563)],
  l:[['bnc','in1',13,11.8],['lens','lock',21.5,19.2,'l'],['bnc','in2',30.8,11.8],['usbx','usb',48,14.8],['pwr','power',64.5,11.8]],
  r:[['bnc','out',13,11.8],['hdmi','hdmi',32.5,11.8],['rca','aur',54,11.8],['rca','aul',67.9,11.8]]}),{u}=M;
 // switches: label as in the manual (p. 7, version 2.0), place taken over from the HD10MD3 in the same case
 const kn=M.dips([1,2,3,4,5,6,7,8],-3.2,5.3,'#4f86ad').kn;M.label(LUTBOX_DIP.map(q=>[q.l,q.u,q.r]),'',-3.2,5.3,{dark:1});
 M.follow((st,u2)=>(st.dip||[]).forEach((x,i)=>{if(kn[i])kn[i].position.x=u2(x?.4:-1.6)}));return M.root};
