/* Eclipse HX-Median frame. 482 x 267 x 410 mm (user guide PUB-00374A). Positions are read off Clear-Com's front and rear line drawings; texts, colours and shapes come from its photos. */
function buildMedian(k){
 const E=EclipseParts(k),{T,m,V,W,navy,blk,nick,alu,dark,copper,lathe,face,holeP,P,cross,card}=E,D=410,HY=132.5;
 const grp=(z,ry,x0)=>{const g=k.group(null,0,0,m(z));g.rotation.y=ry;g.userData={x0,y0:HY};return face(g,x0,HY)},F=grp(0,0,241.3),R=grp(-D,Math.PI,215.3);

 /* rack ears */
 for(const [a,c,s] of [[.2,22,1],[460.6,482.4,-1]]){const sh=k.shape(F.pts([[a,0],[c,0],[c,265],[a,265]]));for(const y of [41.6,98.6,173.9,230.3])holeP(sh,F.x(s>0?10.6:472.1),F.y(y),10.8,7.2,3.6);const o=k.ext(sh,m(3),navy(),m(.25));o.position.z=-m(3);F.g.add(o);P('ears',o,14)}
 for(const y of [56,209])F.at(467,y,cross(2.7,blk()),.2);
 /* fixed front frame: strip at the left, bars above and below the cards */
 F.plate(22.2,0,33,265,2,navy(),-3.4,.3,.1);F.plate(23.4,12,30.6,253.6,3,navy(),-1.6,.6,.3);
 F.plate(174.8,0,462.4,12.6,3,navy(),-3,.3,.15);F.plate(174.8,254.9,462.4,265,3,navy(),-3,.3,.15);F.plate(174.8,12.6,180.2,254.9,3,navy(),-3,.2,.1);
 for(const x of [380,441]){F.at(x,6,lathe([[3,0],[3,.15],[0,.15]],navy({roughness:.5}),28),.05);F.at(x,258,cross(2.7,blk()),.1)}
 F.at(241.3,HY,k.box(m(422),m(262),m(.5),dark()),-11);F.plate(448,.5,462.6,264.5,1,navy(),-4.2,.1,.05);
 /* contact spring strip next to the cards */
 for(let n=0;n<56;n++){const o=k.box(m(1),m(3.4),m(1.2),copper());o.castShadow=false;F.at(181,16+n*4.25,o,-2.6)}

 /* interface modules */
 const MX=[[33.2,67.4],[69.2,103.5],[104.7,139],[140.3,174.4]],SX=[39.8,77,111.7,147.9],S2=[41.6,77,113,147.9];
 const up=i=>({x0:MX[i][0],x1:MX[i][1],y0:3,y1:132.9,screw:[SX[i],7.2,129],sx:[[102,103],[482,103],[862,103],[1240,103]][i]}),lo=i=>({x0:MX[i][0],x1:MX[i][1],y0:133.9,y1:261.8,screw:[S2[i],137.4,257.7],sx:[[119,60],[498,60],[872,60],[1251,60]][i]});
 E.FOR(F,up(0));E.module(F,up(1));E.TEL(F,up(2));E.module(F,up(3));E.module(F,lo(0));E.GPI(F,lo(1));E.module(F,lo(2));E.AES(F,lo(3));
 F.plate(33.2,.6,174.4,2.7,1.6,alu(),-2,.1,.05);F.plate(33.2,262.1,174.4,264.4,1.6,alu(),-2,.1,.05);

 /* cards */
 const CX=[190.6,211.2,231.8,252.4,273,293.6,314.2,334.7,355.3],DV=[201,221.8,242.2,262.6,283,303.4,323.8,344.3];
 ['cpu','cpu','mvx','mvx','mvx','eque','madi','ivc','lmc'].forEach((id,i)=>F.at(CX[i],133.2,card(id,i<2?i:i-2)));
 ['P1','P2','1','2','3','4','5','6','7'].forEach((s,i)=>{for(const y of [7.4,258.7])F.txt(s,CX[i],y,3,{z:.3})});for(const x of DV)for(const [a,c] of [[3.4,11.2],[255.4,262.6]])F.bar(x,a,x,c,'#2fb0a8',.25,.6);
 E.door(F,367.4);

 /* case, rear mains column */
 E.housing(424,D,HY);E.mains(R,'Eclipse HX-Median',3.2,427,430.6,HY);
 /* rear: card panels */
 for(const [a,c] of [[94.7,113.4],[114.5,133.2],[134,152.8],[153.8,172.6]])E.blankRear(R,a,c);
 E.mvxRear(R,175,191.6,174.2,193.4);E.mvxRear(R,195.5,212,194.4,213.8);E.mvxRear(R,215.7,232.4,214.6,234.2);E.cpuRear(R,236);
 for(let n=0;n<52;n++){const o=k.box(m(1),m(3.4),m(1.2),copper());o.castShadow=false;R.at(275.6,22+n*4.25,o,-1)}
 /* rear: module plates */
 for(const [a,c] of [[278.2,313.2],[314,349],[349.8,384.8],[385.6,420.6]])for(const [y0,y1] of [[6,131],[132.4,257.6]]){const o=R.plate(a,y0,c,y1,2,alu(),-1.2,.2,.1);P('modr',o,10);for(const x of [a+7.1,c-7.4])for(const y of [y0+5.4,y1-5.4])R.at(x,y,cross(2.7,nick()),.8)}
}
