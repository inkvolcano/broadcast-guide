/* The four Blackmagic 2110 IP Mini Converters. All numbers are millimetres or parts of the depth, measured from Blackmagic's square-on pictures of the top, both ends and the button side.
   Published sizes: IP to HDMI 4.7 x 2.6 x 1.1 in, BiDirect 5.75 x 2.91 x 1.34 in over the connectors. */
{
const O='#f29a1c',txt=(l,x,v,h,E)=>[['Blackmagic 2110 IP',x,v,h[0],O,700,E[0]],[l,x,v+h[2],h[1],'#fff',700,E[1]]],hx=(e,u,r,rows)=>({e,u,r,rows}),B=73.9/588,I=66/588;
const xlr=['k',.754,'talkback','TALKBACK',{y:-1.4,lv:.757}],sdi=[['n',.198,'sdiout','12G-SDI OUT',{y:-4.5,flat:1,lv:.247}],['o',.324,'sdilock','SDI INPUT LOCK',{y:-9.2,lv:.322}],['n',.445,'sdiin','12G-SDI IN',{y:-4.5,flat:1,lv:.44}],xlr],
 side={x:74.7,y:-6.9,w:42.6,h:11,keys:[[61.3,9.4,4.6,'−','minus'],[73.2,9.4,4.6,'+','plus'],[88.2,9.4,4.6,'TALK','talk']]},rv=hx('R',B,1.4,[[40,258,11,27.6],[64,272,10,27.7],[88,258,11,27.6]]),base={H:34,s:.08,c:'#202427',ce:'#1e2123',lh:2.05,flush:1,screws2:[]},
 low=[['c',.488,'usb','USB',{y:-8.7,lv:.486}],['o',.631,'power','',{y:-9.1}],['m',.727,'power','POWER\n+12V',{y:-3.8}],['o',.887,'tally','TALLY',{y:-9.1,c:'#5a1512'}]];
const bi=sfp=>({...base,W:129.4,D:73.9,screws:[.116,.892],side,R:sdi,L:sfp?[['s',.192,'net','10G 2110 IP',{y:-5.4}],['o',.323,'iplock','IP INPUT LOCK',{y:-9.1}],...low]:[['r',.19,'net','10G 2110 IP PoE+',{y:-3.2}],['o',.34,'iplock','IP INPUT LOCK',{y:-9.1,lv:.355}],...low],
 vents:[rv,sfp?hx('L',B,1.4,[[40,38,17,30.9],[68,54,17,30.9],[95,38,17,30.9],[122,208,6,30.9],[148,224,5,30.9]]):hx('L',B,1.4,[[35,36,19,27.8],[59,50,19,27.8],[83,36,19,27.8],[107,217,6,27.8],[131,230,5,27.9],[155,244,4,27.9]])]});
const hd=sfp=>({...base,H:28,W:sfp?105:116,D:66,screws:sfp?[.152,.858]:[.137,.88],R:[['w',.802,0,'',{y:-3.7}],['h',.498,'hdmiout','HDMI 4K OUT',{y:-3.7}],['w',.2,0,'',{y:-3.7,a:.7}]],L:[sfp?['s',.212,'net','10G 2110 IP',{y:-.4}]:['r',.211,'net','10G 2110 IP PoE+',{y:-.4}],['o',.383,'iplock','INPUT LOCK',{y:-6.4}],['c',.545,'usb','USB',{y:-6}],['o',.706,'power','',{y:-6.4}],['m',.818,'power','POWER\n+12V',{y:-1.1}]],
 vents:[hx('R',I,1.4,[[44,46,17,31],[70,62,16,31],[97,46,17,31]]),...(sfp?[]:[hx('L',I,1.4,[[40,40,17,31.1],[66,243,10,31],[94,258,5,31.2],[122,274,4,31]])])]});
window.IPM=[
 {id:'hdmi',n:'IP to HDMI',full:'Mini IP to HDMI',p:34,...hd(0),names:txt('Mini IP to HDMI',.2986,.439,[4.3,5.9,.086],[.651,.7])},
 {id:'hdmi-sfp',n:'IP to HDMI SFP',full:'Mini IP to HDMI SFP',p:37,sfp:1,...hd(1),names:txt('Mini IP to HDMI SFP',.21,.441,[4.3,5.9,.086],[.598,.787])},
 {id:'bidirect',n:'BiDirect 12G',full:'Mini BiDirect 12G',p:40,bi:1,...bi(0),names:txt('Mini BiDirect 12G',.267,.447,[4.3,5.9,.077],[.58,.67])},
 {id:'bidirect-sfp',n:'BiDirect 12G SFP',full:'Mini BiDirect 12G SFP',p:43,bi:1,sfp:1,...bi(1),names:txt('Mini BiDirect 12G SFP',.2115,.447,[4.3,5.9,.077],[.525,.72])}];
}
