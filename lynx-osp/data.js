/* yellobrik OSP 1812, OSP 1812 M and OSP 1814: passive optical splitters. Drawn with LXBox (LXSlab). Pages: 101 = datasheet (there is no quick reference) */
const LX=(()=>{
const {cc}=LXH,P=101;
const M=m=>{const nc=m.outs.length==2;
 const outs=m.outs.map(([id,nl,pc,db],i)=>cc(id,`${nl=='MON'?'Monitoring output':'Output '+(i+1)}, ${pc}`,nl,nl=='MON'?'Gives 10 % of the light, for a monitor or a measuring device.':`Gives ${pc} of the light from the input.`,P,{spec:[['Loss',db+' dB, with the connector'],['Connector','LC/PC, single-mode']],k:'split copy '+(nl=='MON'?'monitor test tap':'')}));
 const [a,b,c,d]=outs.map(o=>o.id),L=m.outs.map(o=>o[1]),pc=m.outs.map(o=>o[2]);
 const slab={top:m.top,name:m.p,W:100,H:19,y0:9.5,dark:'l',lh:2.9,lx:5.8,ly:3.3,hw:11.6,sup:1,sx:9.6,sy:10.4,sh:2.9,sw:700,
  ports:[[27.9,'IN','UPG','in','upg','100%'],...(nc?[[50,L[0],'(n.c)',a,'nc',pc[0]],[72.1,L[1],'(n.c)',b,'nc',pc[1]]]:[[50,L[0],L[1],a,b,pc[0],pc[1]],[72.1,L[2],L[3],c,d,pc[2],pc[3]]])],
  print:(R,t,B,Y)=>{R(83.6,1.5,13,16);t(m.p,14.3,9.5,2.5,B,{up:1,m:15});t(m.p,85.9,9.5,2.5,Y,{up:1,m:15})},
  F0:[['stud','mount',8.3,9.8],['stud','mount',91.8,9.8]],R:[['pin','mount',110-10.6,9.5],['pin','mount',110-90.7,9.5]]};
 return{id:m.id,n:m.n,intro:m.intro,doc:{ds:'2025/01/OSP181x-rev05.pdf'},zoom:1.15,brik:{top:m.top,W:100,H:19},build:k=>LXSlab(k,slab),
  views:{all:{n:'Overview',az:-18,el:38,d:33,t:[0,-.3,0]},top:{n:'Top',az:0,el:88,d:34},in:{n:'Left side',az:-90,el:8,d:28},out:{n:'Right side',az:90,el:8,d:28},fr:{n:'Long side',az:0,el:6,d:26}},
  c:[cc('in','Input','IN','Connect the fiber with the signal that you want to split.',P,{spec:[['Wavelengths','1260 to 1650 nm'],['Input power','500 mW at most'],['Connector','LC/PC, single-mode'],['Return loss','more than 55 dB']],k:'source fiber 100 percent'}),...outs,
   {id:'upg',n:'Opening with the print UPG',g:'c',label:'UPG',what:'The front prints UPG here. The datasheet lists only one input and the outputs, and does not explain this one.',p:P},
   ...(nc?[{id:'nc',n:'Openings with the print (n.c)',g:'c',label:'(n.c)',what:'The front prints (n.c) at the second half of each output connector. The datasheet does not list them as outputs.',p:P}]:[]),
   {id:'mount',n:'Threaded studs and pins',g:'b',what:'The maker shows the module in the rack tray RFR 1018. The papers do not explain each stud.',p:P},
   LXC.label(P),LXC.front(P),LXC.case('100 × 130 × 19 mm','120 g',P,{what:'Yellow metal case. Nothing inside needs power.',spec:[['Size with connectors','100 × 130 × 19 mm'],['Size without connectors','100 × 110 × 19 mm'],['Weight','120 g'],['Room temperature','-40 to 70 °C'],['Humidity','90 % at most, no condensation'],['Power','none']]})],
  tasks:[m.id=='osp1812m'?T('Watch a fiber signal without cutting it','monitor, tap, test point',P,['in','o1','o2'],null,'Connect the fiber with the signal to IN.','Connect the fiber that goes on to the output with 90 %.','Connect the monitor or measuring device to MON. It gets 10 % of the light.'):T(`Split a fiber signal in ${m.outs.length}`,'copy, distribute, two receivers',P,['in',...outs.map(o=>o.id)],null,'Connect the fiber with the signal to IN.',`Connect a receiver to each output. Each one gets ${pc[0]} of the light.`),
   T('Join fiber signals','combine, combiner, reverse',P,['in',...outs.map(o=>o.id)],null,'The datasheet says that the module can also combine signals.','It gives no drawing for this use.'),
   T('Work out the loss','optical budget, db, insertion loss',P,outs.map(o=>o.id),null,m.lossS),
   T('Mount the module in a rack','19 inch, tray',P,['mount'],null,'Put the module in the tray RFR 1018, which takes half a height unit.')],
  unsure:['The front print was placed from slanted pictures.','The left side, the back and the underside: no picture shows them.','The names of the maker on the top are written in a plain font.'],
  gaps:['The front prints UPG next to IN on the newer pictures and (n.c) on older photos. The datasheet does not say what it is for.','The table of the datasheet gives -40 °C as -41 °F and 70 °C as 185 °F; that is -40 and 158 °F.',...(m.gaps||[])]}};
return{title:'yellobrik OSP 1812, OSP 1812 M and OSP 1814',example:'split a fiber',modelNote:'All connectors are in the front.',
intro:'Passive boxes that split the light of one fiber over two or four fibers. Choose your model at the top.',
models:[
M({id:'osp1812',n:'OSP 1812',p:'OSP 1812',top:'osp1812',intro:'Splits one fiber signal into two of 50 %. It needs no power.',outs:[['o1','OUT','50%','4.0'],['o2','OUT','50%','4.0']],lossS:'Count 4.0 dB for each output. This includes the split and the connector.'}),
M({id:'osp1812m',n:'OSP 1812 M',p:'OSP 1812M',top:'osp1812m',intro:'Takes 10 % of the light of a fiber for monitoring and lets 90 % go on. It needs no power.',outs:[['o1','OUT','90%','1.0'],['o2','MON','10%','11.0']],lossS:'Count 1.0 dB for the output with 90 % and 11.0 dB for the monitoring output. This includes the split and the connector.'}),
M({id:'osp1814',n:'OSP 1814',p:'OSP 1814',top:'osp1814',intro:'Splits one fiber signal into four of 25 %. It needs no power.',outs:[1,2,3,4].map(i=>['o'+i,'OUT','25%','7.6']),lossS:'Count 7.6 dB for each output. This includes the split and the connector.'})]}})();
