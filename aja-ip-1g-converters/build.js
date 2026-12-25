// AJA IPT-1G and IPR-1G, 3D models. Print and left end: measured in AJA's straight photos (px to mm) and its photos at an angle. Right end: measured in the manual, p. 32. The box itself is in aja-shared/mini.js.
{
const sx=5.035,sz=5.044;
// px in the photo: [text, x0, x1, z]; arrows [z, direction]
const PR={txs:{x:122,L:[['L',187,194,71],['AUDIO',186,225,109],['R',187,195,145],['SDI IN',186,222,236],['SDI LOOP',186,244,332],['USB',148,174,398],['POWER',146,191,473],['5-20 VDC',146,191,485],['CONTROL LAN',642,731,155],['READY',687,729,231],['MEDIA LAN',664,731,378],['LOCK',695,729,465],['IPT-1G-SDI',357,520,399],['SDI to IP',407,470,423]],a:148,A:[[71,1],[145,1],[236,1],[332,-1]]},
 txh:{x:124,L:[['L',192,199,73],['AUDIO',191,230,110],['R',192,200,147],['HDMI IN',191,237,265],['USB',148,173,384],['POWER',146,191,472],['5-20 VDC',146,191,484],['CONTROL LAN',644,732,156],['READY',688,730,232],['MEDIA LAN',665,732,387],['LOCK',696,730,464],['IPT-1G-HDMI',347,537,398],['HDMI TO IP',398,482,423]],a:153,A:[[73,1],[147,1],[265,1]]},
 rxs:{x:122,L:[['L',192,199,85],['AUDIO',192,232,120],['R',192,200,155],['SDI OUT 1',192,253,231],['SDI OUT 2',192,253,309],['USB',151,176,383],['POWER',151,197,473],['5-20 VDC',151,197,486],['CONTROL LAN',639,728,168],['READY',685,728,241],['MEDIA LAN',661,728,391],['LOCK',693,728,465],['IPR-1G-SDI',357,521,401],['IP TO SDI',407,476,425]],a:151,A:[[85,-1],[155,-1],[231,-1],[309,-1]]},
 rxh:{x:124,L:[['L',194,201,70],['AUDIO',194,233,108],['R',194,202,144],['HDMI OUT',194,253,262],['USB',151,176,379],['POWER',149,194,468],['5-20 VDC',149,194,480],['CONTROL LAN',644,731,153],['READY',688,730,229],['MEDIA LAN',665,731,383],['LOCK',696,730,460],['IPR-1G-HDMI',346,540,394],['IP TO HDMI',401,485,419]],a:151,A:[[70,-1],[144,-1],[262,-1]]}};
window.IPX_BUILD=id=>k=>{const M=IPX[id],h=!M.sdi,Q0=PR[id],P=AJAParts(k,.075),{put,rg,cy,bx,HOLE,NI,NI2}=P,TH=k.T,lamps=[],turn=g=>{const o=new TH.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},lum=(q,off='#0b0c0d')=>{const m=P.ink(off);lamps.push([m,q,off]);return m};
 const K={led(q){const g=new TH.Group;g.add(P.flat(cy(.8,.06,q?lum(q):HOLE)));return g},
  ...Object.fromEntries([['rcl','#e9e6da'],['rcr','#a3202a']].map(([n,c])=>[n,()=>{const g=new TH.Group;put(g,rg(4.55,3.4,9,NI,.25),0,0,0);put(g,cy(3.4,8.6,P.dk(c,.7)),0,0,0);put(g,rg(1.9,1.1,.35,P.dk(c,.6)),0,0,8.6);put(g,cy(1.1,.05,HOLE),0,0,8.68);return g}])),
  // the picture on p. 32: latch at the top, two dark windows in the lower corners
  rj(q){const g=P.rj45(17.4,12.6,'#cfcfc4','#cfcfc4');for(const [e,c] of [[-1,'y'],[1,'g']])put(g,P.flat(bx(2.9,2,.05,lum(q+c,'#23252a'))),e*7,-4.7,1.9);return turn(g)}};
 const H=24.2,D=113.8,Q=AJAMini(k,{kind:'fold',endc:'#3d3f44',W:128.9,D,H,ar:.93,S:[2.6,125.3,2.6,110.4],K,top:{v:[],s:[[32,10],[97,10]]},
 T:Q0.L.map(([t,a,b,z])=>[t,(a-Q0.x)/sx,(b-Q0.x)/sx,(z-1)/sz,/^[LR]$/.test(t)?2:0]),A:Q0.A.map(([z,r])=>[(Q0.a-Q0.x)/sx,(z-1)/sz,r]),
 l:[['rcl','al',14.3,12.1],['rcr','ar',29.7,12.1],...(h?[['hdmi','vid',53.3,12.1]]:[['bnc','vid',47.2,12.1],['bnc','v2',67,12.1]]),['usbx','usb',h?75.7:80,12.1],['led','pst',h?80.5:82.8,h?17.4:6.2,'pst'],['pwr','power',93.8,12.1]],
 r:[['led','safe',12.9,13.2],['rj','ctl',29.7,11.4,'c'],['led','ready',45.4,17.2,'ready'],['rj','med',75,11.4,'m'],['led','lock',91,17.3,'lock']]});
 Q.follow(st=>{for(const [m,q,off] of lamps){const c=st.L?.[q];m.color.set(c&&c!='off'?c=='yellow'?'#ffd21f':MC_LED[c]:off).convertSRGBToLinear()}})};
}
