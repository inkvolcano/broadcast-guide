/* HLM-2450WB in millimetres, from the outside drawing (PDF page 60), the front strip (page 13) and the rear (pages 15 and 16). Colors follow the maker's product photos. */
window.HLM_BODY=k=>{const t=HLM_KIT(k,{W:562,H:398,q:1/40}),O=HLM_OLD(t),{M,F,R,box,phil,part,put,G,q,X,Y,cy,rb,bx}=t,S0=362,D=101.3;
 t.frame(0,0,562,S0,[16,17,546,351],-8,0);t.frame(0,0,562,398,[16,17,546,351],-39.4,-8);box(F,1,561,1,397,-40,-39.4,M.BK2);box(F,0,562,0,398,-59.7,-40,M.BLK,1);
 t.screen([16,17,546,351],[20.8,22,541.2,348],6);t.tx(F,'Ikegami',38,9,6.4,.08);t.tally('tally',281,7.4,49,6.4);t.tx(F,'HLM-2450WB',538,356.5,3.2,.08);
 HLM_STRIP_24(t,O,157,S0,-6);{const S=t.strip(-6);S.jack('phones',418,382,5.2);t.phoneSign(F,-5.95,418,373);S.usb('usb',444,372,{flat:1,w:7.6,h:16});t.usbSign(F,-5.95,444,379.6,.9)}
 {const l=t.grid(17,70,S0+8,S0+30.5,4,3.02,(x,y)=>x<55.5+(y-S0-8)*.6),g=G(),a=t.holes([...l,...l.map(([x,y])=>[562-x,y])],1.15);a.position.z=.04*q;g.add(a);g.position.z=-6*q;F.add(g);part('speaker',g,420,{at:[X(38),Y(S0+18),0]})}
 {const s=t.path(new t.T.Shape,[[56,38],[59,35],[503,35],[506,38],[506,388],[503,391],[59,391],[56,388]]),o=k.ext(s,1.2*q,M.CH,.004);o.position.z=59.7*q;R.add(o)}
 box(R,67,495,46.5,379,60,D,M.CH,1);
 for(const [x,y] of [[40,21.5],[200,21.5],[360.5,21.5],[520.5,21.5],[30,88.5],[532,88.5],[30,208.5],[532,208.5],[30,329],[532,329]])t.r(phil(4.2,M.SCB,2.2),x,y,59.7);for(const x of [87.5,488])t.r(phil(4,M.SCB,2.2),x,386,60.9);
 {const l=[];for(const [a,b] of [[60,107],[134,181],[218,240.5],[257,303],[320,342.5],[381,428],[455,501]])l.push(...t.grid(a+.6,b-.6,15.6,31,6,3.1));t.hrow(R,l,1.55,59.75)}
 t.fan('fan',109.5,89,D,[82,82],{s:33.2});
 t.acin(120.5,308,D,[0,-23],[24,29,22],-Math.PI/2);t.r(phil(2.6,M.SC,1),97.5,297.5,D);t.mark(89,297.5,D+.05);O.mainsw(161,313.5,D);t.r(phil(2.6,M.SC,1),177.8,315.5,D);t.mark(185.5,315.5,D+.05,-1);
 /* cover of the option slot */
 {const g=G();g.add(rb(124,103.5,1.5,1.4,'#15171a',.006));for(const [x,y] of [[354.5,87.5],[412.5,87.5],[471,87.5],[354.5,122.5],[471,136],[354.5,185],[471,185]])put(g,phil(2.8,M.SC,1),x-411.5,136-y,1.5);t.r(g,411.5,136,D);part('option',g,330,{at:[0,0,1.6*q]})}t.r(phil(2.8,M.SC,1),346.5,120.5,D);
 O.field(385.6,190.3,D);for(const [x,a,b] of [[81,260,338],[481,91,166],[481,260,338]])t.bar(x,a,b,D-1,116.3);
 t.thread([[231,149],[331,149],[231,249],[331,249]],D+.03,1.9,'vesa',420);
 for(const [s,g] of [['front',-1],['rear',1]]){const f=k.face(null,s,g*281*q,0,0),z=d=>g*d*q,c=k.face(null,s,g*214*q,0,0),pl=(o,d,y,z0=0)=>k.put(f,o,z(d),Y(y),z0*q),pc=(o,d,y,z0=0)=>k.put(c,o,z(d),Y(y),z0*q);
  for(const y of [48,198,348])pl(cy(1.2,.1,M.HOLE),47.5,y);for(const y of [135.5,335]){const o=G();o.add(t.ring(4,2,.2,'#2b2e31'));o.add(cy(2,.1,M.HOLE));pc(o,72.3,y);if(y<200)part('side',o,330)}
  for(const [a,b,e] of [[68,92,94],[149,221,86.5],[241,301,86.5],[348,366,94]])for(let j=0,y=a;y<=b;y+=3.05,j++)for(let d=67.5+(j%2?1.8:0);d<e;d+=3.6)pc(cy(1.3,.05,M.HOLE,{seg:8}),d,y,.02)}
 {const c=k.face(null,'top',0,Y(46.5),0);k.put(c,phil(3.4,M.SCB,1.4),0,72.3*q)}
 HLM_STAND24(t,D-86)};
