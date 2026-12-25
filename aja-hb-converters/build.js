// AJA HDBaseT converters, 3D models. Places measured in AJA's straight-on product photos of the HB-T-SDI and HB-T-HDMI; the HB-R models have the same case. The box itself is in aja-shared/mini.js.
const HB_BUILD=id=>k=>{const sdi=id[1]=='s',tx=id[0]=='t',[X0,Y0,s,d]=sdi?[155,10,7.677,7.726]:[153,14,7.617,7.95],D=sdi?101.6:78.74,T=(t,a,b,y,h=0)=>[t,(a-X0)/s,(b-X0)/s,(y-Y0)/d,h],A=(x,y,r)=>[(x-X0)/s,(y-Y0)/d,r],z=y=>(y-Y0)/d;
 // network socket and 3.5 mm sockets
 const K={rj:()=>{const P=AJAParts(k,.075),g=new k.T.Group,o=new k.T.Group;g.add(P.rj45(17.2,13.8,'#2b2b26','#2b2b26'));g.rotation.z=-Math.PI/2;o.add(g);return o},
  trs:()=>{const {put,cy,rg,HOLE,GOLD,dk}=AJAParts(k,.075),g=new k.T.Group;put(g,rg(3.1,1.8,2.3,dk('#141415',.5),.15),0,0,-.4);put(g,cy(1.8,.1,HOLE),0,0,.1);put(g,rg(1.8,1.55,.5,GOLD),0,0,.3);return g}};
 const L=sdi?{y:201,l:261,u:513,p:648,q:667}:{y:143,l:206,p:512,q:532},ax=sdi?[197,960]:[195,956],Z=sdi?{rj:198,v:205,t:[405,515,617],p:655}:{rj:155,v:149,t:[296,405,515],p:524};
 const text=[tx?T('HDBaseT OUT',sdi?263:265,sdi?396:402,L.y):T('HDBaseT IN',sdi?263:265,sdi?374:380,L.y),T('LINK',ax[0]+1,ax[0]+46,L.l),T('POWER',ax[0]+1,ax[0]+74,L.p),T('5-20 VDC',ax[0]+1,ax[0]+74,L.q),
  ...(sdi?[T('USB',200,242,513),tx?T('SDI IN',882,942,201):T('SDI OUT',859,942,201),T('LOCK',953,1007,261),T('RS-232',945,1009,405),T('IR IN',900,943,513),T('IR OUT',878,942,622),T(tx?'HB-T-SDI':'HB-R-SDI',495,707,579),T(tx?'SDI TO HDBaseT':'HDBaseT TO SDI',493,705,617)]
   :[tx?T('HDMI IN',860,936,144):T('HDMI OUT',837,936,144),T('LOCK',949,1005,206),T('RS-232',938,1005,287),T('IR IN',891,936,401),T('IR OUT',867,935,516),T(tx?'HB-T-HDMI':'HB-R-HDMI',462,732,446),T(tx?'HDMI TO HDBaseT':'HDBaseT TO HDMI',481,712,487)])];
 const M=AJAMini(k,{kind:'box',plain:1,W:116.84,D,H:25.4,ar:.97,S:sdi?[2.9,113.7,1.5,98.5]:[3.3,113.8,1.8,75.7],K,T:text,A:[A(ax[0],L.y,tx?-1:1),A(ax[1],L.y,tx?-1:1),A(ax[1]+(sdi?2:0),sdi?513:401,-1),A(ax[1]+(sdi?2:0),sdi?622:516,1)],
  dots:[['link',(sdi?259:269)-X0,L.l,'k'],['pled',(sdi?228:232)-X0,sdi?692:562,'p'],['lock',(sdi?939:917)-X0,L.l,'l']].map(([i,x,y,l])=>[i,x/s,z(y),l]),
  l:[['rj','hb',z(Z.rj),10.3],...(sdi?[['usbx','usb',z(513),16.8]]:[]),['pwr','power',z(Z.p),11.8]],r:[sdi?['bnc','sdi',z(Z.v),11.8]:['hdmi','hdmi',z(Z.v),15.7],['trs','rs',z(Z.t[0]),11.8],['trs','iri',z(Z.t[1]),11.8],['trs','iro',z(Z.t[2]),11.8]]});
 M.follow();return M.root};
