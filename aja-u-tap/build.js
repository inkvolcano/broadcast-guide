// AJA U-TAP HDMI and SDI, 3D models. The printed side is measured in AJA's straight photos in the manual (p. 6 and 7), the left end and the screws in AJA's photos at an angle.
const UT_BUILD=id=>k=>{const P=AJAParts(k,.075),{put,cy,bx,rg,rb,pl,HOLE,NI,NI2,GOLD}=P,G=()=>new k.T.Group,SD=id=='sdi',S=SD?12.35:12.05,X0=SD?92:90,Y0=SD?907:25,X=x=>(x-X0)/S,Z=y=>(y-Y0)/S,W=SD?83:83.4,D=60.96,H=25.4,T=(t,a,b,y,h)=>[t,X(a),X(b),Z(y),h],lamps=[],c=SD?'#d5d9da':'#dcdfe0';
 const led=q=>{const g=G(),m=P.ink('#0a0a0a');g.add(rg(.95,.75,.12,P.dk('#0c0c0c',.9)));g.add(P.flat(cy(.78,.14,m)));lamps.push([m,q]);return g};
 // USB 3.0 type B socket: metal shell set back in the case, D-shaped opening, thick tongue with contacts on both sides, narrow part with five contacts
 const usb=()=>{const g=G(),o=G(),BL='#1561b8',bl=P.dk(BL,.45),dn=P.dk('#072f66',.8),op=[[-4.9,-5.1],[4.9,-5.1],[4.9,1.2],[3.3,2.9],[3.3,5.3],[-3.3,5.3],[-3.3,2.9],[-4.9,1.2]];g.add(pl(P.rr(14.6,15,.5),.1,HOLE));put(g,P.holed(P.rr(13.2,13.4,.4),[op],.8,NI,.12),0,0,.05);put(g,pl(op.map(p=>[p[0]*.99,p[1]*.99]),.05,dn),0,0,.12);
  put(g,rb(5.8,3.1,1.1,.7,bl,.25),0,-1.7,.1);for(const x of [-1.25,1.25])for(const y of [-3.3,-.1])put(g,bx(1.1,.3,.7,GOLD),x,y,.2);put(g,bx(6.2,1.2,.6,bl),0,4.4,.12);for(let i=0;i<5;i++)put(g,bx(.45,.3,.65,GOLD),-2.2+i*1.1,3.7,.15);for(const x of [-6.1,6.1])put(g,bx(.12,13,.9,P.dk('#5b5d5e',.4)),x*0+x,0,.05);for(const q of [-1,1])put(g,rb(3.2,.9,.95,.3,NI2,.1),q*3.4,-5.6,.05);g.rotation.z=-Math.PI/2;o.add(g);return o};
 const M=AJAMini(k,{kind:'box',plain:1,coat:'#232021',W,D,H,A:[],top:{v:[],s:[[W/2-20.9,H/2],[W/2+20.9,H/2]]},cz:.97,K:{led,usb},
  T:SD?[T('STATUS',125,226,1133,1.65),T('USB',125,180,1288,1.65),T('POWER',125,224,1444,1.65),T('SDI',1046,1090,1118,1.65),T('IN',1055,1081,1150,1.65),T('LOCK',1014,1088,1288,1.65),T('SDI',1032,1076,1411,1.65),T('LOOP',1017,1091,1443,1.65),T('OUT',1026,1080,1475,1.65)]
     :[T('STATUS',120,219,247,1.65),T('USB',143,197,400,1.65),T('POWER',122,218,553,1.65),T('HDMI',996,1062,384,1.65),T('IN',1016,1041,416,1.65),T('LOCK',993,1066,553,1.65)],
  l:[['led','status',Z(SD?1133:247),7,'status'],['usb','usb',Z(SD?1288:400),13.4],['led','power',Z(SD?1444:553),7,'power']],
  r:SD?[['bnc','sdiin',18.8,H/2],['led','lock',Z(1288),7,'lock'],['bnc','loop',44,H/2]]:[['hdmi','hdmi',Z(400),H/2],['led','lock',Z(553),7,'lock']]});
 const at=(o,x,y)=>put(M.F,o,M.X(X(x)),M.Y(Z(y)),.12);
 at(AJA_LOGO(k,P,(SD?481:472)/S,{r:1}),SD?592:579,SD?1284:394);
 // name, drawn as in the photo: heavy, line, thin
 {const word=(t,a,b,y,h,w)=>{const o=P.text(t,h,{color:c,w}),q=new k.T.Box3().setFromObject(o);o.scale.x*=(b-a)/S*.075/(q.max.x-q.min.x);at(P.flat(o),(a+b)/2,y)};
  const y=SD?1420:530;word('U-TAP',SD?428:388,SD?639:598,y,4.25,700);word(SD?'SDI':'HDMI',SD?682:640,SD?787:799,y,4.25,300);at(P.flat(bx(.2,7.2,.02,P.ink(c))),SD?659:617,SD?1423:532)}
 M.follow(st=>{const L=st.L||{};for(const [m,q] of lamps){const v=L[q]||'off';m.color.set(v=='off'?'#0a0a0a':MC_LED[v]).convertSRGBToLinear()}});return M.root};
