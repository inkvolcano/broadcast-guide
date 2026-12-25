// AJA IPR-10G-HDMI, 3D model. Print, left end and the slots on the right: measured in AJA's straight photo (px to mm) and its photo at an angle. The end plate itself follows the photo of the sister models in the manual, p. 59. The box is in aja-shared/mini.js.
{
const x0=123,sx=5.0,sz=5.044,A=[[71,-1],[144,-1],[262,-1]];
const L=[['L',194,201,71],['AUDIO',194,232,108],['R',194,202,144],['HDMI OUT',194,253,262],['USB',151,175,380],['POWER',149,194,468],['5-20 VDC',149,194,480],['CONTROL LAN',642,729,155],['READY',686,728,230],['LINK/ACT',672,728,329],['MEDIA LAN',663,729,413],['LOCK',694,728,482],['IPR-10G-HDMI',337,547,395],['IP TO HDMI',400,483,419]];
window.IPX_BUILD=k=>{const P=AJAParts(k,.075),{put,rg,cy,bx,HOLE,NI,NI2}=P,TH=k.T,lamps=[],turn=g=>{const o=new TH.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},lum=(q,off='#0b0c0d')=>{const m=P.ink(off);lamps.push([m,q,off]);return m};
 const K={led(q){const g=new TH.Group;g.add(P.flat(cy(.8,.06,q?lum(q):HOLE)));return g},
  ...Object.fromEntries([['rcl','#e9e6da'],['rcr','#a3202a']].map(([n,c])=>[n,()=>{const g=new TH.Group;put(g,rg(4.55,3.4,9,NI,.25),0,0,0);put(g,cy(3.4,8.6,P.dk(c,.7)),0,0,0);put(g,rg(1.9,1.1,.35,P.dk(c,.6)),0,0,8.6);put(g,cy(1.1,.05,HOLE),0,0,8.68);return g}])),
  rj(q){const g=P.rj45(17.4,12.6,'#cfcfc4','#cfcfc4');for(const e of [-1,1])put(g,P.flat(bx(2.9,2,.05,lum(q,'#5c5d55'))),e*5.6,4.7,1.9);return turn(g)},sfp:()=>turn(P.sfp(15.4,10.5))};
 const D=113.8,Q=AJAMini(k,{kind:'fold',endc:'#3d3f44',W:128.9,D,H:24.2,ar:.93,S:[2.6,125.3,2.6,110.4],K,top:{v:[],s:[[32,10],[97,10]]},
 T:L.map(([t,a,b,z])=>[t,(a-x0)/sx,(b-x0)/sx,z/sz,/^[LR]$/.test(t)?2:0]),A:A.map(([z,r])=>[(151-x0)/sx,z/sz,r]),
 l:[['rcl','al',14.3,12.1],['rcr','ar',29.7,12.1],['hdmi','vid',52.2,12.1],['usbx','usb',75.7,12.1],['led','pst',80.5,17.4,'pst'],['pwr','power',93.8,12.1]],
 r:[['led','safe',12.9,13.2],['rj','ctl',29.7,11.4,'ctl'],['led','ready',45.6,17.2,'ready'],['led','l1',65.2,17.2,'l1'],['sfp','m1',82.5,12.4],['led','lock',95.6,17.2,'lock']]});
 Q.follow(st=>{for(const [m,q,off] of lamps){const c=q=='pst'?0:st.L?.[q];m.color.set(c&&c!='off'?MC_LED[c]:off).convertSRGBToLinear()}})};
}
