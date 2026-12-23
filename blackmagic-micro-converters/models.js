/* Micro Converter models. Positions: Blackmagic's connection drawings and product photos. Published size over the connectors: 3.07 x 1.80 x 0.98 in, BiDirectional 3.13 x 2.32 x 0.98 in. */
{
const O='#f2a02c',one=(a,b,h)=>({W:61.6,D:45.7,H:24.9,s:.135,screws:[.135,.65],lh:1.75,L:[['o',.07,0,'',{y:0}],['n',.305,a[0],a[1]],['n',.695,b[0],b[1]]],R:[['o',.075,0],['c',.225,'usb'],['p',.225,0,'USB\nPOWER',{y:4.9}],['h',.7,h[0],h[1],{lv:.722}]]}),
nm=(n,x,v,h,e,E)=>[['Micro Converter',x,v,h,O,700,E]].concat(n.map((t,i)=>[t,x,v+(i+1)*(n.length>1?.096:.113),h*(n.length>1?1.38:1.4),'#fff',700,e[i]]));
const bi=g=>({W:62.6,D:58.9,H:24.9,s:.125,screws:[.22,.75],lh:1.75,L:[['h',.255,'hdmiout','HDMI OUT'],['o',.5,0,'',{y:-9}],['h',.742,'hdmiin','HDMI IN']],R:[['o',.06,0,'',{y:-1}],['c',.17,'usb'],['p',.17,0,'USB\nPOWER',{y:4.9}],['n',.465,'sdiout','SDI OUT'],['n',.775,'sdiin','SDI IN']],names:nm(['BiDirectional','SDI/HDMI '+g],.203,.39,4.1,[.775,g=='12G'?.83:.79],.698)});
window.MICRO=['3G','12G'].flatMap(g=>[
 {id:'sdi-hdmi-'+g,n:'SDI to HDMI '+g,p:g=='3G'?13:16,...one(['sdiin','SDI IN'],['sdiloop','SDI LOOP OUT'],['hdmiout','HDMI OUT']),names:nm(['SDI to HDMI '+g],.145,.436,4.1,[g=='12G'?.887:.845],.66)},
 {id:'hdmi-sdi-'+g,n:'HDMI to SDI '+g,p:g=='3G'?19:22,...one(['sdiout','SDI OUT'],['sdiout','SDI OUT'],['hdmiin','HDMI IN']),names:nm(['HDMI to SDI '+g],.145,.436,4.1,[g=='12G'?.887:.845],.66)},
 {id:'bidirectional-'+g,n:'BiDirectional '+g,p:g=='3G'?25:29,...bi(g)}]);
}
