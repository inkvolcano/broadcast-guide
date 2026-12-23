/* The four 100G converters. All positions in millimetres from the top left of the front or rear panel, measured on Blackmagic's square-on product pictures.
   Published sizes: 19 in wide. SDI Expander 1.74 x 8.94 in (with BNC), UpDownCross 100G and StudioBridge 100G 1.74 x 8.58 in, StudioBridge 10G PWR 3.48 x 8.66 in, all with the knob.
   vents: [first x, last x, count, first y, rows, y step, alternate shift] of the hexagonal holes in the rear plate. */
{
const net=(x,x2,y,br)=>[['qsfp',x,y,'net','NETWORK 1',y-6.6],['led',x+11.9,y+3.7],['qsfp',x2,y,'net','NETWORK 2',y-6.6],['led',x2+11.9,y+3.7],['br',br[0],br[1],br[2],'100G 2110 IP VIDEO']],
 pw=y=>[['iecf',48,y,'power',29,31.8],['iecf',80.2,y,'power',29,31.8]],ctl=(y,l)=>[['rj',116.9,y,'ctrl','1G CONTROL',l]],
 bn=(xs,id)=>xs.flatMap((x,i)=>[12.4,30.4].map((y,j)=>['bnc',x,y,id,2*i+j+1])),
 r=(y,x0,x1,n)=>[y,x0,x1,n];
window.HGC=[
{id:'expander',n:'SDI Expander 8x12G',full:'Blackmagic SDI Expander 8x12G',u:1,H:44.2,DP:197.5,p:120,man:1,size:'19 x 1.74 x 8.94 in',lb:7.01,tx:161.8,
 rear:[...pw(21.9),...ctl(29.9,40.3),...net(149.6,174.5,31,[136,189,40.3]),['tx',136.2,27,'1-8',5.6],...bn([202.3,220.2,238,255.8],'sdiin'),['br',191.3,266.8,40.3,'12G-SDI IN'],...bn([295.4,313.4,331,348.7],'sdiout'),['br',284.4,359.7,40.3,'12G-SDI OUT']],
 vents:[...[8.8,17.2].flatMap(y=>[r(y,105.4,188,18),r(y,268.5,283.1,4),r(y,362.6,445.1,18)]),r(12.9,107.9,185.5,17),r(12.9,271,280.7,3),r(12.9,365,442.6,17),r(21.4,132.1,185.5,12),...[21.4,29.8].flatMap(y=>[r(y,271,280.7,3),r(y,365,442.6,17)]),...[25.6,34].flatMap(y=>[r(y,268.6,283.1,4),r(y,362.6,445.1,18)])]},
{id:'updowncross-100g',n:'UpDownCross 100G',full:'Blackmagic UpDownCross 100G',u:1,H:44.2,DP:197.5,p:123,man:1,size:'19 x 1.74 x 8.58 in',lb:6.64,tx:154.6,
 rear:[...pw(21.9),...ctl(29.9,40.3),...net(149.6,174.5,31,[136,189,40.3])],
 vents:[r(8.7,100.6,445,72),r(12.9,103,442.6,71),r(17.2,100.6,445,72),r(21.4,132.1,442.6,65),r(25.6,192.8,445,53),r(29.8,195.1,442.6,52),r(34,192.8,445,53)]},
{id:'studiobridge-100g',n:'StudioBridge 100G',full:'Blackmagic StudioBridge 100G',u:1,H:44.2,DP:197.5,size:'19 x 1.74 x 8.58 in',tx:154.6,
 rear:[...pw(21.9),...ctl(29.9,40.3),...[[151,176,'NETWORK 1','NETWORK 2'],[241.6,266.7,'NETWORK 1','NETWORK 2']].flatMap(([a,c])=>net(a,c,31,a<200?[137,190.3,40.3]:[227.5,280.7,40.3])),...[[208.7,1],[299.5,2]].flatMap(([x,n])=>[['qsfp',x,31,'cams',''+n,22.8,10],['led',x+12.6,34.7],['tx',x,40.3,'100G 2110 IP CAMERA VIDEO',5.8]])],
 vents:[r(8.7,100.6,445,72),r(13,103,442.6,71),r(17.2,100.6,445,72),r(21.4,321.4,442.6,26),r(25.6,318.9,445,27),r(29.8,321.4,442.6,26),r(34.1,318.9,445,27)]},
{id:'studiobridge-10g',n:'StudioBridge 10G PWR',full:'Blackmagic StudioBridge 10G PWR',u:2,H:88.4,DP:195.2,size:'19 x 3.48 x 8.66 in',lb:13.71,tx:166.2,
 rear:[...pw(66.6),...ctl(73.6,84),...net(150,175,75,[136,189.6,84]),...[209.6,237.7,265.7,293.7,321.7,349.8,377.8,405.8].map((x,i)=>['rj',x,73.6,'poe',''+(i+1),63.7,10]),['br',197,418,84,'10G 2110 IP CAMERA VIDEO WITH POWER']],
 vents:[...[0,1,2,3,4,5,6,7,8].map(i=>i%2?r(11+4.2*i,39.9,442.7,84):r(11+4.2*i,37.5,445.1,85)),r(48.8,107.8,442.7,70),r(53.1,105.4,445.1,71),r(57.3,107.8,442.7,70),r(61.5,105.4,192.8,19),r(65.7,137,190.4,12),...[61.5,69.9,78.3].map(y=>r(y,420.8,445.1,6)),...[65.7,74.1].map(y=>r(y,423.2,442.7,5))]}];
}
