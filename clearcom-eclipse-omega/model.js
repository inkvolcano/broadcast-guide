/* Eclipse HX-Omega frame. 482 x 267 x 410 mm (user guide PUB-00375A). Positions are read off Clear-Com's front and rear line drawings (the rear one is drawn at 97.5 percent, corrected here); texts, colours and shapes come from its photos. */
function buildOmega(k){
 const E=EclipseParts(k),{T,m,V,navy,blk,dark,copper,lathe,face,holeP,P,cross,card}=E,D=410,HY=132.5;
 const grp=(z,ry,x0)=>{const g=k.group(null,0,0,m(z));g.rotation.y=ry;g.userData={x0,y0:HY};return face(g,x0,HY)},F=grp(0,0,241.3),R=grp(-D,Math.PI,220.8);
 /* rack ears */
 for(const [a,c,s] of [[.2,22.2,1],[460.6,482.4,-1]]){const sh=k.shape(F.pts([[a,0],[c,0],[c,265],[a,265]]));for(const y of [38,95.2,170.3,226.7])holeP(sh,F.x(s>0?10.6:472.1),F.y(y),10.8,7.2,3.6);const o=k.ext(sh,m(3),navy(),m(.25));o.position.z=-m(3);F.g.add(o);P('ears',o,14)}
 for(const y of [56,209])F.at(467,y,cross(2.7,blk()),.2);
 /* fixed bars above and below the cards */
 F.plate(22.4,0,462.4,12.6,3,navy(),-3,.3,.15);F.plate(22.4,254.9,462.4,265,3,navy(),-3,.3,.15);
 for(const x of [380,441]){F.at(x,6,lathe([[3,0],[3,.15],[0,.15]],navy({roughness:.5}),28),.05);F.at(x,258,cross(2.7,blk()),.1)}
 F.at(241.3,HY,k.box(m(432),m(262),m(.5),dark()),-11);F.plate(448,.5,462.6,264.5,1,navy(),-4.2,.1,.05);
 /* contact spring strip next to the cards */
 for(let n=0;n<56;n++){const o=k.box(m(1),m(3.4),m(1.2),copper());o.castShadow=false;F.at(23.2,16+n*4.25,o,-2.6)}
 /* cards: the texts of slots 1 to 7 follow the photo, slots 8 to 15 have a lens without texts */
 const PI=20.115;['cpu','cpu','mvx','mvx','mvx','eque','madi','ivc','lmc',...Array(8).fill(null)].forEach((id,i)=>{const x=33.8+i*PI;F.at(x,133.2,card(id,i<2?i:i-2));for(const y of [7.4,258.7])F.txt(i<2?'P'+(i+1):String(i-1),x,y,3,{z:.3});if(i<16)for(const [a,c] of [[3.4,11.2],[255.4,262.6]])F.bar(44+i*PI,a,44+i*PI,c,'#2fb0a8',.25,.6)});
 E.door(F,367.4);
 E.housing(434.6,D,HY,1);E.mains(R,'Eclipse HX-Omega',3.6,438.2,441.6,HY,[1]);
 for(let i=0;i<15;i++){const x=94.9+i*19.79;E.blankRear(R,x,x+18.8)}
 E.cpuRear(R,393.5);
 for(let n=0;n<52;n++){const o=k.box(m(1),m(3.4),m(1.2),copper());o.castShadow=false;R.at(433.6,22+n*4.25,o,-1)}
}
