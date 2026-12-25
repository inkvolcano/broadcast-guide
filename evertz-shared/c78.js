/* One Evertz card of the 7700/7800 series with its back plate in a 7800FR frame. Needs cobalt-shared/parts.js and evertz-7800/model.js.
   C78Model(k,{slots:1|2, plate:{lines,text,items,cut,dark}, edge:[...], name, board(h)})
   plate: positions in px of the maker's drawing (evertz.com/frame/panels/png/7700/rear, 50 px per slot, 316 px high, .4103 mm per px).
     items: [type,id,x,y,options]  types: bnc, din, hd15f, hd15m, meta, de9, mmx, rj (options.r = turns of 90 degrees), rj2, sfp, lc2, scr, hole
     text: [string,x,y,height,turned?] ; lines: [[x,y],[x,y],...]
   edge: parts at the front edge, y in mm from the middle, + is up: ['enc',id,y], ['st',id green,id red,y], ['tog',id,y], ['btn',id,y], ['disp',id,y,text], ['led',id,y,color], ['led2',id,y,color] (second board), ['pins',id,y], ['ej',id]
   board(h): draws parts on the board, h.at(object, depth from the front edge, y, id?, zoom?) */
function C78Model(k,o){
 const n=o.slots||1,S=2;
 E78Model(k,'fr',{fc:1,used:[1,...Array.from({length:n},(_,i)=>S+i)],draw(c){
  const{P,f,r,G,part,scr,sx,Y,print,F,vt,LOGO,rg,z,board,ejector,dled,IC,EJ,WH,CR,G1,R0,PLT}=c,{u,put,rb,cy,bx,flat,NI,NI2,HOLE,GOLD}=P,GR=P.ink('#4dff3a'),OFF=P.ink('#33403a');
  const id=(i,g,opt)=>i&&k.part(i,g,opt);
  /* ---- card ---- */
  const card=()=>{const g=G(),b=board();id('card',b,{zoom:z(210),az:.7});g.add(b);
   if(o.mezz){const m=bx(1.6,101,o.mezz,P.matt('#0a4023'));m.receiveShadow=false;put(b,m,17,0,-o.mezz/2);for(const y of[44,-44])for(const d of[8,o.mezz-8])put(b,flat(bx(15.6,5,5,NI2)),9,y,-d)}
   for(const[t,...a]of o.edge)({
    enc:()=>{const e=G();put(e,rb(8,8,7,.4,EJ,.2),5,0,-7);put(e,cy(2.7,9,NI,{seg:24}),5,0,0);part(a[0],g,e,0,a[1],0,{zoom:z(60)})},
    st:()=>{const h=G();put(h,rb(9.6,5,6,.3,IC,.1),5.8,0,-6);put(g,h,0,a[2],0);part(a[0],g,dled(GR,1.5),8.2,a[2],0,{zoom:z(50)});part(a[1],g,dled(R0,1.5),3.6,a[2],0,{zoom:z(50)})},
    tog:()=>{const e=G();put(e,rb(8,6,9,.6,NI2,.2),5,0,-9);put(e,cy(2.6,2,NI,{seg:20}),5,0,0);const l=cy(1,9,NI,{seg:14});l.rotation.x=.38;put(e,l,5,0,1);part(a[0],g,e,0,a[1],0,{zoom:z(60)})},
    btn:()=>{const e=G();put(e,rb(8,8.6,9,.5,NI2,.2),5,0,-9);put(e,cy(1.5,6.4,EJ,{seg:20}),5,0,0);part(a[0],g,e,0,a[1],0,{zoom:z(60)})},
    disp:()=>{const e=G();put(e,rb(8.6,18.4,7,.4,IC,.1),5.3,0,-7);put(e,k.screen(u(7),u(16.6),84,(x,w,h)=>{x.fillStyle='#050805';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(Math.PI/2);x.fillStyle='#7dff4a';x.font='700 58px "Courier New",monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(a[2],0,4);x.restore()}),5.3,0,.15);part(a[0],g,e,0,a[1],0,{zoom:z(60)})},
    led:()=>{const e=G();put(e,rb(2,2.6,2.4,.2,IC,.05),0,0,-2.4);put(e,bx(1.2,1.6,.5,a[2]?P.ink(a[2]):GR),0,0,.1);part(a[0],g,e,-1.9,a[1],0,{zoom:z(46)})},
    led2:()=>{const e=G();put(e,bx(1.6,2.2,1,a[2]?P.ink(a[2]):GR),0,0,.1);part(a[0],g,e,18.8,a[1],0,{zoom:z(46)})},
    ej:()=>part(a[0],g,ejector(),0,-35.5,-2,{zoom:z(70)})}[t]());
   const at=(q,d,y,i,Z=95,X=.8)=>{const w=G();w.add(q);w.rotation.y=Math.PI/2;put(g,w,X,y,-d);id(i,w,{zoom:z(Z),az:1.1});return w},lb=(q,W,H,d,X=0,YY=0)=>put(q,print(W,H,10,x=>{x.fillStyle='#e9ebe8';F(x,2.2);d(x)}),X,YY,.1);
   const pins=(rows,cols)=>{const q=G();q.add(bx(cols*2.54+.6,rows*2.54+.6,2.4,IC));for(let a=0;a<cols;a++)for(let b=0;b<rows;b++)put(q,cy(.4,6,GOLD,{seg:8}),(a-(cols-1)/2)*2.54,(b-(rows-1)/2)*2.54,1);return q};
   const jump=(names,on)=>{const q=pins(1,3);put(q,rb(5.2,3,6,.3,P.paint('#a02018',.5),.1),(on?1:-1)*1.27,0,1);if(names)lb(q,26,14,names);return q};
   const chip=(a,b,d,y,e=3,X)=>at(bx(a,b,e,IC),d,y,0,0,X),fan=()=>{const q=G();q.add(P.holed(P.rr(41,41,3),[Array.from({length:40},(_,j)=>[18.6*Math.cos(j*Math.PI/20),18.6*Math.sin(j*Math.PI/20)])],9,EJ,.3));for(let j=0;j<7;j++){const w=P.pl([[7,-3],[17,-8],[18,-1],[8,4]],1.4,P.dk('#17191a',.5));w.rotation.z=j*.8976;put(q,w,0,0,4)}put(q,cy(8,7,EJ),0,0,1);for(const a of[-1,1])for(const b of[-1,1])put(q,scr(2.4,.8),a*17,b*17,9);return q},
    sink=(a,b,m=14,e=12)=>{const q=G();q.add(bx(a,b,3,NI2));for(let j=0;j<m;j++)put(q,bx(a,1.1,e,NI2),0,(j-(m-1)/2)*(b-1)/(m-1),e/2+1);return q};
   o.board?.({at,chip,pins,jump,fan,sink,lb,G,put,P,bx,rb,cy,EJ,IC,NI,NI2,HOLE,GOLD,g});
   if(o.name){const l=G();l.add(P.text(o.name,3.4,{color:'#e8eae6'}));l.rotation.y=Math.PI/2;put(g,l,.9,-46.5,-85)}return g};
  const a=card(),b=card();put(f,a,sx(S),2,-6);put(f,b,sx(S),2,190);k.extra('out',b);k.extra('out',a,true);
  /* ---- back plate ---- */
  const W=n*50,pl=o.plate,q=p=>(p-W/2)*.4103,g=G();put(r,g,(879.7-(S-1+(n-1)/2)*50.05-532.5)*.4103,0,.2);
  g.add(P.pl((pl.cut||[[16,1],[W-1,1],[W-1,315],[1,315],[1,16]]).map(([a,b])=>[q(a),Y(b)]).reverse(),1.4,PLT));id('vplate',g.children[0],{zoom:z(200)});
  put(g,print(W*.4103,129.6,11,x=>{x.save();x.scale(.4103,.4103);for(const l of pl.lines||[]){x.lineWidth=1.2;x.beginPath();l.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}for(const[t,X,Y0,h=5.4,tu]of pl.text){if(t=='evertz')LOGO(x,X,Y0,h);else{F(x,h,700);tu?vt(x,t,X,Y0,tu===1?-1:tu):x.fillText(t,X,Y0)}}x.restore()}),0,0,1.5);
  const hex=(q,x,y,s=1)=>{const p=G();p.add(cy(2.5*s,4,NI2,{seg:6}));put(p,cy(1.2*s,.1,HOLE,{seg:14}),0,0,4);put(q,p,x,y,.8)};
  const hd=(m,flip)=>{const q=G();q.add(rb(13,32,.9,1,NI,.2));const d=m?G():P.dsub(15,17.4,12.4);if(m){d.add(P.dsub(15,17.4,12.4,1,1));for(let a=0;a<3;a++)for(let b=0;b<5;b++)put(d,cy(.45,5,GOLD,{seg:8}),(b-2)*2.29+(a%2?.6:-.4),(a-1)*2,1)}d.rotation.z=(flip?1:-1)*Math.PI/2;put(q,d,0,0,.8);for(const e of[-1,1])hex(q,0,e*12.6);return q};
  const MK={
   bnc:()=>{const b=P.bnc(16);b.scale.set(.74,.74,.95);return b},
   din:()=>{const q=G();q.add(cy(3.7,1,NI2,{seg:28}));put(q,rg(3.3,2.5,6,NI),0,0,1);put(q,rg(3.6,2.5,.8,NI),0,0,3.4);put(q,cy(2.45,4,P.WHT,{seg:20}),0,0,1);put(q,cy(.55,5.6,GOLD,{seg:8}),0,0,1);return q},
   hd15f:p=>hd(0,p.flip),hd15m:p=>hd(1,p.flip),
   meta:()=>{const q=G();q.add(rb(8,23.8,1,.6,NI,.2));const s=P.pl([[-2.2,5.8],[2,4.8],[2,-4.8],[-2.2,-5.8]].reverse(),3,NI,.2);put(q,s,0,0,.9);put(q,P.pl([[-1.7,5.2],[1.5,4.3],[1.5,-4.3],[-1.7,-5.2]].reverse(),.2,P.dk('#101112',.6)),0,0,3.95);for(let a=0;a<2;a++)for(let b=0;b<8-a;b++)put(q,cy(.3,.1,GOLD,{seg:8}),-.9+a*1.6,(b-(7-a)/2)*1.2,4.16);for(const e of[-1,1])hex(q,0,e*8.9,.75);return q},
   de9:()=>{const q=G();q.add(rb(11.4,20,.9,.6,NI,.2));const d=P.dsub(9,18.6,12.4);d.rotation.z=-Math.PI/2;put(q,d,0,0,.8);for(const e of[-1,1])hex(q,0,e*12.8);return q},
   mmx:()=>{const q=G(),B=P.dk('#1a1b1d',.6);for(const e of[-1,1]){put(q,rb(7.3,8.4,6,.5,NI2,.2),0,e*27.8,0);put(q,cy(1.6,.2,HOLE,{seg:18}),0,e*26.4,6);for(const x of[-1,1])put(q,scr(1,.5),x*2.3,e*30.4,6)}put(q,rb(7,47,5,.4,B,.2),0,0,0);for(const e of[-1,1]){put(q,bx(2.4,22,.3,HOLE),0,e*11.7,5.1);for(let j=0;j<24;j++)for(const x of[-1,1])put(q,bx(.5,.45,.2,GOLD),x*.8,e*11.7-10.4+j*.905,5.3)}return q},
   rj:p=>{const q=G(),j=P.rj45(p.w||18,p.h||14.6);j.rotation.z=(p.r||0)*Math.PI/2;q.add(j);return q},
   sfp:p=>{const q=G(),j=P.sfp(p.w||15.4,p.h||10.4);j.rotation.z=(p.r??-1)*Math.PI/2;q.add(j);return q},
   lc2:()=>{const q=G();q.add(rb(10.4,14.6,5,.5,P.dk('#141618',.6),.2));for(const e of[-1,1]){put(q,rb(6,5.4,.3,.3,HOLE),1.4,e*3.3,5);put(q,cy(1.2,1,P.WHT,{seg:14}),1.4,e*3.3,5.2)}return q},
   scr:p=>scr(p.R||2.9,1),hole:p=>flat(cy(p.R||1.2,.1,P.ink('#1a1c1e'),{seg:18}))};
  for(const[t,i,x,y,p={}]of pl.items){const m=MK[t](p);put(g,m,q(x),Y(y),1.4);id(i,m,{zoom:z(p.Z||(t=='mmx'?130:t=='bnc'||t=='din'?60:85))})}
 }})}
/* Texts of all frame parts. o: {g:group, fr:page function for the 7800FR manual (id 110, PDF pages), fc: the same for the 7800FC manual (id 109), web:[label,go]?, p: page of the card manual for the free slots} */
function F78Controls(o){const O={off:'door'},a=x=>[].concat(x).map(o.fr),b=x=>[].concat(x).map(o.fc),c=(id,n,what,p,x={})=>({id,n,g:o.g,what,p,...x});return[
c('cfc','Frame controller 7800FC','Sits in slot 1 and connects the whole frame to the network.',b([13,19]),{...O,...(o.web?{try:[o.web]}:{})}),c('cenc','Knob of the controller','Press it, and the display shows the firmware version and the network address.',b(22),O),c('cdisp','Display of the controller','FC: the controller is ready.',b(22),O),c('clf','LOCAL FAULT light of the controller','Red: the controller has a fault.',a(16),O),c('cmok','MODULE OK light of the controller','Green: the controller is healthy.',a(16),O),c('cdled','Lights 1, 2, 3 of the controller','Have no function, says the manual.',b(21),O),c('cusb','USB port of the controller','The manual does not say what it is for.',b(21),O),c('cfser','Serial pins of the controller','For loading firmware with the cable WA-S76.',b([21,23,38]),O),c('ccbat','Battery of the controller','Keeps some settings while the power is off. CR2032, 3 V.',b(18),O),c('cj8','BUS jumper J8 of the controller','ON: a fault of the controller also lights the FRAME STATUS lights.',b(23),O),c('cj4','UPGRADE jumper J4 of the controller','Leave it on RUN. UPGRADE is only for loading firmware over the serial pins.',b([23,38]),O),c('ceject','Ejector of the controller','Press it down to loosen the card.',a(18),O),
c('cfcrp','Back plate of the 7800FC','Sits at slot 1, on the right when you look at the back.',b([13,14])),c('ceth','Network port of the frame','ETHERNET. Connect your network here.',b([16,17]),{spec:[['Amber','1000 Mb/s'],['Green','100 Mb/s'],['LN/ACT blinks','Data goes in or out']]}),c('cgpio','GP I/O of the controller','A 9-pin connector for external devices. The manual does not list its pins.',b(17)),c('cseri','SERIAL I/O of the controller','Connect a computer here for the setup menu of the controller.',b([17,19,25])),
c('frame','Frame 7800FR','Holds 15 cards and two power supplies.',a([5,6,7]),{spec:[['Height','3 rack units, 133 mm'],['Power for cards','360 W']]}),c('door','Front door','Turn both captive screws to the left until they are free, then lower the door. Keep it closed in normal use, for the cooling.',a([17,21])),c('win','Window','Shows the lights of the cards while the door is closed.',a(5)),c('thumb','Captive screws','Hold the door closed. Tighten them by hand.',a(17)),
c('psu','Power supply','One supply can power the whole frame. The second one takes over when the first fails.',a([12,21]),O),c('sw','Power switch','Switches this supply on or off.',a(14),O),c('pstat','PSU STATUS light','Green: this supply and its fans are fine.',a(15),O),c('fstat','FRAME STATUS light','Red: a supply or a card has a fault.',a([15,16]),O),c('psfan','Fan of the supply','Draws air in at the front and blows it out at the side.',a(7),O),
c('plate','Free slots','Blank plates. Other cards of the 7700 and 7800 series fit here.',a(17)),c('rp','Panels around the power inlets','Fixed panels of the frame.',a(12)),c('rfan','Rear fans','Blow the warm air of the cards out at the back. Do not let cables cover them.',a([7,9])),c('mount','Screw PSU mount','Holds the power supply. Take it out before you pull the supply out at the front.',a([21,22])),c('ac','Mains inlet','One mains cord for each supply, 100 to 240 V.',a([6,12])),c('fuse','Fuse holder','Two fuses, 6.3 A, 250 V, ceramic, time delay.',a([13,20])),c('groc','FRAME STATUS contact','Four terminals for an alarm. The contact switches when a supply or a card has a fault.',a(16)),c('ref','REF 1 and REF 2 of the frame','Reference for all cards in the frame.',a(19),o.ref||{})]}
/* page addresses for a guide on 7800 cards: own manuals first ([[id,label],...], 1000 pages each), then 7800FR and 7800FC */
function V78(M){const A=[...M,[110,'7800FR'],[109,'7800FC']],n=M.length;return{U:p=>`https://evertz.com/resources/manuals/?id=${A[p/1000|0][0]}#page=${p%1000}`,L:p=>(A[p/1000|0][1]?A[p/1000|0][1]+' ':'')+'p. '+p%1000,fr:p=>n*1000+p,fc:p=>n*1000+1000+p,
 ex:[{id:'door',n:'Front door closed',slot:'front'},{id:'out',n:'Card pulled out',slot:'front'}],
 views:(w=1)=>({front:{n:'Front',az:0,el:4,d:31,t:[0,0,2]},edge:{n:'Card edge',az:14,el:5,d:9.5,t:[-5+w*.3,.3,2]},rear:{n:'Back',az:180,el:4,d:31,t:[0,0,-2]},plate:{n:'Connectors',az:180,el:3,d:w>1?12.5:11.5,t:[-5.15+w*.4,0,-4]}})}}
