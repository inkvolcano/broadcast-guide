/* ADVC G2: meaning of the switches (manual pages 6 and 7) and the input/output table (pages 15 and 16). */
const G2=(()=>{
const M=['Through','Down convert, Letter Box 16:9','Down convert, Letter Box 14:9','Down convert, Letter Box 13:9','Down convert, Squeeze','Down convert, Edge Crop','Through','Through','Through','Through'];
const n=', 480i59.94',p=', 576i50',L59='1080i59.94, 1080p29.97, 1080p23.98, 1080psf23.98, 720p59.94, 480i59.94',L50='1080i50, 1080p25, 720p50, 720p25, 576i50';
/* [format, analog, SDI, down-convert, sync signals] ; 1 = same as the input, 0 = none */
const A=[['1080p60',0,1,'PAL','1080i60'],['1080p59.94',0,1,'NTSC','1080i59.94'+n],['1080p50',0,1,'PAL','1080i50'+p],['1080i60',1,1,'PAL','1080i60'],['1080i59.94',1,1,'NTSC','1080i59.94'+n],['1080i50',1,1,'PAL','1080i50'+p],['1080p30',1,1,'PAL','1080p30'],['1080p29.97',1,1,'NTSC','1080p29.97'+n],['1080p25',1,1,'PAL','1080p25'+p],['1080p24',1,1,'PAL','1080p24'],['1080p23.98',1,1,'NTSC','1080p23.98'+n]],
B=[['720p60',1,1,'PAL','720p60'],['720p59.94',1,1,'NTSC','720p59.94'+n],['720p50',1,1,'PAL','720p50'+p],['720p30',1,1,'PAL','720p30'],['720p29.97',1,1,'NTSC','720p29.97'],['720p25',1,1,'PAL','720p25'],['720p24',1,1,'PAL','720p24'],['720p23.98',1,1,'NTSC','720p23.98'+n]],
H=[...A,...B,['480p60/59.94','480i59.94','480i59.94',0,L59],['576p50','576i50','576i50',0,L50],['640x480p59.94','480i59.94','480i59.94',0,L59],['480i60/59.94','480i59.94','480i59.94',0,L59],['576i50',1,1,0,L50]],
S=[...A,['1080PsF24',1,1,'PAL','1080psf24'],['1080PsF23.98',1,1,'NTSC','1080psf23.98'+n],['1035i60',1,1,'PAL','1080i60'],['1035i59.94',1,1,'NTSC','1080i59.94'+n],...B,['480i59.94',1,1,0,L59],['576i50',1,1,0,L50]];
const N=['Sync source','SDI or HDMI input','3G-SDI type','Analog video output','SD black level','SD component level','Channels for analog sound','Channels for analog sound','Analog audio level','Reserved','Reserved','Reserved'];
const out=(q,m)=>{if(!q)return null;const down=m>0&&m<6,g=v=>v===1?q[0]:v||0;if(!down)return{down,a:g(q[1]),s:g(q[2]),ref:q[4]};const v=q[3]=='PAL'?'576i50':q[3]?'480i59.94':0;return{down,a:v,s:v,std:q[3],ref:v?'Same as '+v:0}};
return{M,H,S,N,out,list:w=>w[1]?H:S,ch:w=>['1/2','3/4','5/6','7/8'][w[6]+2*w[7]]}})();
if(typeof module!='undefined')module.exports=G2;
