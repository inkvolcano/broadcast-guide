/* The display of the EW-DX EM 2 on a 590 x 199 raster, measured from the pictures in the manual (EM 2 chapter, v7.0 p. 147 to 199). s = state from em2.js */
const EM2W=590,EM2H=199;
function em2Lcd(g,z,s={}){
 g.save();g.scale(z,z);const Wh='#fff',Dm='#5b5a58',Bk='#191815';g.fillStyle=Bk;g.fillRect(0,0,EM2W,EM2H);const v=s.view;if(s.on===false||!v||v.none){g.restore();return}
 const R=(x,y,w,h,c=Wh)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},T=(t,x,y,c=Wh,al='left',q=34,w=500,mw)=>{g.fillStyle=c;g.font=w+' '+q+'px Barlow,"Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y+q*.06,mw)},P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()},S=(c,w,f)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();f();g.stroke()};
 const at=(x,y,q,f)=>{g.save();g.translate(x,y);g.scale(q,q);f();g.restore()};
 const I={ant:(x,y,c=Dm)=>at(x,y,1,()=>S(c,3,()=>{g.moveTo(0,0);g.lineTo(11,12);g.lineTo(22,0);g.moveTo(11,0);g.lineTo(11,24)})),
  spk:(x,y,c=Dm,q=1)=>at(x,y,q,()=>P([[0,7],[6,7],[15,0],[15,23],[6,16],[0,16]],c)),
  tick:(x,y,c=Wh)=>at(x,y,1,()=>S(c,3.4,()=>{g.moveTo(0,2);g.lineTo(9,11);g.lineTo(30,-11)})),
  noS:(x,y,c=Wh)=>at(x,y,1,()=>S(c,3,()=>{g.moveTo(0,-8);g.lineTo(28,-8);g.lineTo(22,-14);g.moveTo(28,-8);g.lineTo(2,9);g.lineTo(30,9);g.moveTo(2,9);g.lineTo(8,15)})),
  sync:(x,y)=>at(x,y,1,()=>S(Wh,3,()=>{g.moveTo(1,0);g.lineTo(32,0);g.lineTo(26,-6);g.moveTo(32,0);g.lineTo(26,6);g.moveTo(32,17);g.lineTo(1,17);g.lineTo(7,11);g.moveTo(1,17);g.lineTo(7,23)})),
  mute:(x,y,c=Wh)=>{I.spk(x+3,y,c,1.05);S(c,3,()=>{g.moveTo(x,y+27);g.lineTo(x+27,y-3)})},
  spkc:(x,y)=>{S(Wh,3,()=>g.arc(x,y,18.5,0,7));I.spk(x-9,y-11.5,Wh)},
  hp:(x,y)=>{S(Wh,2.6,()=>{g.arc(x,y,16,Math.PI,0)});R(x-18,y+1,8,14);R(x+10,y+1,8,14)},
  lock:(x,y,c=Wh)=>{R(x,y+12,24,17,c);S(c,3.2,()=>{g.arc(x+12,y+11,7.5,Math.PI,0)})},
  shield:(x,y,c=Wh)=>S(c,2.6,()=>{g.moveTo(x+10,y);g.quadraticCurveTo(x+15,y+4,x+21,y+4);g.lineTo(x+21,y+12);g.quadraticCurveTo(x+20,y+20,x+10.5,y+25);g.quadraticCurveTo(x,y+20,x,y+12);g.lineTo(x,y+4);g.quadraticCurveTo(x+6,y+4,x+10,y)}),
  ld:(x,y,q=1,b=Bk,c=Wh)=>at(x,y,q,()=>{R(0,0,31,24,c);T('LD',15.5,12,b,'center',24,600)}),
  net:(x,y,q=1,c=Wh)=>at(x,y,q,()=>{R(10,0,9,8,c);for(const i of [0,11,22])R(i-1,17,8,8,c);R(13.5,8,2,9,c);R(2,12,24,2,c);R(2,12,2,6,c);R(24,12,2,6,c)})};
 const bat=(x,y,f)=>{R(x,y,45,24);R(x+45,y+5,6,14);const w=33*(1-f);R(x+41-w,y+4,w,16,Bk)};
 /* level bars. x0 = left edge; the pictures of the menu have scales, the main home screen has none */
 const bars=(o={})=>{I.ant(28,3);T('Q',55,15,Dm);I.spk(115,4);R(32,30,10,9);['-60','-70','-80','-90','-100'].forEach((t,i)=>T(t,33,46+i*35.2,'#d8d8d6','right',13.5,400));['100','80','60','40','20'].forEach((t,i)=>T(t,104,[41,71,101,131,163][i],'#d8d8d6','right',13.5,400));
  R(33,103,20,89);for(const y of [131,162])R(33,y,20,1.4,Bk);R(62,41,10,151);for(const y of [79,117,154])R(62,y,10,1.4,Bk);R(110,92,26,100);for(let y=95.5;y<192;y+=4)R(110,y,26,1,Bk)};
 const val=(x,y,q,c)=>{/* value of a line, with its icon */if(q.ic=='mute'&&/Mute$/.test(q.v)){I.mute(x,y-12,c);x+=33}if(q.ic=='lock'){I.lock(x,y-17,c);x+=33}if(q.ic=='shield')I.shield(x,y-13,c);if(q.ic=='ld')I.ld(x-20,y-12,1.38*.98,c==Wh?Bk:Wh,c),x+=34;if(q.ic=='net')I.net(x-18,y-14,1.25,c),x+=36;
  if(q.v===true)I.tick(q.ic=='shield'?x+51:x+6,y,c);else if(q.v==='nosync')I.noS(x+6,y,c);else if(q.v==='sub')P([[565,y-9],[577,y],[565,y+9]],c);else if(q.v!=null&&q.v!==false)T(q.v,x,y,c,'left',34,500,583-x);else if(q.v===false)T(q.ic=='ld'?'off':'Off',x,y,c)};
 if(v.k=='home'){/* p. 99: 1203 x 405 on the picture */const q=EM2W/1203;const side=(r,c)=>{const m=c.x;I.ant(m?507:3,4);T('Q',m?522+7:28,14,Dm);I.spk(m?567:74,5,Dm,.93);R((m?1013:28)*q,62*q,20*q,20*q);R((m?1013:5)*q,(m?147:208)*q,43*q,(m?245:184)*q);for(const y of m?[208,270,331]:[270,331])R((m?1013:5)*q,y*q,43*q,1.2,Bk);R((m?1070:64)*q,85*q,23*q,307*q);for(const y of [160,238,315])R((m?1070:64)*q,y*q,23*q,1.2,Bk);const a=(m?191:153)*q;R((m?1140:134)*q,a,56*q,392*q-a);for(let y=a+4;y<392*q;y+=4)R((m?1140:134)*q,y,56*q,1,Bk);
   T(c.name,m?478:110,16,Wh,m?'right':'left',33,700,190);T(c.freq,m?476:110,58,Wh,m?'right':'left',34,500);bat(m?425:110,83,m?.12:.72);if(!m)T('9:21',169,96);
   if(m){I.sync(410,166);if(c.diff===false)R(405,155,42,40,Bk)}else if(c.diff)I.sync(262-12,130);if(c.hp)I.hp(m?390:173,176);c.mute?I.mute(m?455:112,162):I.spkc(m?468:124,172)};
  R(297,0,1,157,Dm);R(218,157,157,1,Dm);const L=s.sys||{};let n=[];if(L.ld)n.push('ld');n.push('');side(0,s.ch[0]);side(1,s.ch[1]);if(L.ld)I.ld(229,167);if(L.lock)I.lock(270,164);if(L.enc)I.shield(301,166);if(L.net)I.net(330,166)}
 else if(v.k=='rows'){v.rows.forEach((r,i)=>{T(r[0],17,33+i*46.5);T(r[1],v.x||297,33+i*46.5)})}
 else if(v.k=='chan'){const c=s.ch[v.ch],m=v.ch;if(m){g.save();g.translate(EM2W,0);g.scale(-1,1);R(0,0,0,0);g.restore();/* the bars stand on the right for channel 2 (p. 104) */g.save();g.translate(445,0);bars();g.restore();T(c.name,437,16,Wh,'right',34,700,300);T(c.freq+' MHz',437,57,Wh,'right');bat(384,83,.4);v.info.forEach((t,i)=>T(t,4,179-(v.info.length-1-i)*39,Dm));if(c.hp)I.hp(360,172)}
  else{bars();T(c.name,148,16,Wh,'left',34,700,300);T(c.freq+' MHz',148,57);bat(148,83,.72);v.info.forEach((t,i)=>T(t,582,179-(v.info.length-1-i)*39,Dm,'right'));if(c.hp)I.hp(217,172)}}
 else if(v.k=='amute'){bars();T('Ch '+v.no,154,16,Dm);R(152,36,429,1,Dm);T('Audio Mute',174,111);v.v?I.tick(377,111):T('Off',374,111)}
 else if(v.k=='list'){const b=v.bars,X=b?156:10,V=b?373:v.vx||296,Y=b?[60,110,160]:[88,130,172];if(b)bars();T(v.title,v.right?583:b?154:9,16,Dm,v.right?'right':'left');
  v.rows.forEach((q,i)=>{if(!q)return;const c=q.dim?Dm:Wh,y=Y[i];if(q.up){R(4,y-18,38,36);S(Bk,2,()=>{g.moveTo(11,y-10);g.quadraticCurveTo(30,y-8,34,y+14);g.moveTo(11,y-10);g.lineTo(19,y-13);g.moveTo(11,y-10);g.lineTo(17,y-4)});T('Up',55,y);return}if(q.apply){I.tick(8,y);T('Apply',64,y);}else{T(q.n,X,y,c);if(q.n!='TX Software'||q.v!='')val(q.n=='TX Software'?X+g.measureText(q.n).width+14:!b&&q.ic?330:V,y,q,c)}});
  if(v.rule)R(152,36,429,1.5,Dm);if(v.ar){const x=400;if(v.ar[0])P([[x-10,103],[x+10,103],[x,90]],'#84837f');if(v.ar[1])P([[x-10,157],[x+10,157],[x,170]],'#84837f')}S('#e8e8e6',1.4,()=>g.rect(b?152:4,Y[1]-19,b?429:581,38))}
 else if(v.k=='sync'){at(21,32,1.75,()=>I.sync(0,0));T('Ch '+v.no,110,25,Dm,'left',34,700);T('Press SYNC',296,79,Wh,'center');T('on mobile device',296,121,Wh,'center');for(let i=0;i<10;i++)R(169+i*25.3,160,21.8,9.5)}
 else if(v.k=='walk'){I.ant(28,3,Wh);T('Q',55,15);I.spk(115,4,Wh);for(const y of [76,112,147])S(Wh,0.1,()=>{}),g.fillStyle=Wh,g.beginPath(),g.arc(52,y,5,0,7),g.fill();T('Ch '+v.no,154,19);T('Walktest',578,19,Wh,'right');R(152,41,429,1.5);T('RF',291,59,Wh,'center',26);T('LQI',403,59,Wh,'center',26);T('AF',518,59,Wh,'center',26);T('Max',161,103,Wh,'left',26);T('Min',161,137,Wh,'left',26);if(v.run)[['-92.4','0','-138.5'],['-107.0','0','-138.5']].forEach((r,j)=>r.forEach((t,i)=>T(t,[291,403,518][i],103+j*34,Wh,'center',26)));R(152,152,429,1.5);T(v.run?'Press SET to stop':'Press SET to start',366,175,Wh,'center')}
 else if(v.k=='edit'){const b=v.bars,X=b?156:10,L=b?152:4;if(b)bars();T(v.title,b?154:9,16,Dm);R(L,36,b?429:581,1,Dm);const ar=(x,u=1,d=1)=>{if(u)P([[x-10,77],[x+10,77],[x,64]],'#84837f');if(d)P([[x-10,133],[x+10,133],[x,146]],'#84837f')};
  if(v.t=='num'&&v.wedge){T(v.n,X,110);P([[338,128],[448,92],[448,128]],Dm);const f=Math.max(.05,Math.min(1,v.f??.69));P([[338,128],[338+110*f,128-36*f],[338+110*f,128]],Wh);R(456,92,124,36);T(v.v,518,110,Bk,'center',34,500,118)}
  else if(v.t=='list2'){T('Frequency',X,160,Dm);T(v.f+' MHz',373,160,Dm);const sw=(x,c)=>{P([[x-9,106],[x+9,106],[x,93]],c);P([[x-9,114],[x+9,114],[x,127]],c)};if(v.stage==0){R(L,91,216,38);T(v.list,X,110,Bk);sw(355,Bk);T(v.v,373,110)}else{T(v.list,X,110);R(368,91,216,38);T(v.v,373,110,Bk);sw(571,Bk)}}
  else{R(L,91,b?429:581,38);T(v.n,X,110,Bk);
   if(v.t=='text'){const a=v.v.slice(0,v.pos),c=v.v[v.pos]??' ',x=373;g.font='500 34px Barlow,Arial,sans-serif';const w=g.measureText(a).width,cw=Math.max(14,g.measureText(c).width);T(a,x,110,Bk);R(x+w-1,92,cw+2,36,Bk);T(c,x+w,110);T(v.v.slice(v.pos+1),x+w+cw+1,110,Bk);if(v.up){T(v.up,x+w,72);T(v.dn,x+w,147)}P([[x+w+34,77],[x+w+54,77],[x+w+44,64]],'#84837f');P([[x+w+34,133],[x+w+54,133],[x+w+44,146]],'#84837f')}
   else if(v.t=='freq'){const [m,k]=v.v.split('.');T(v.v+' MHz',373,110,Bk);const w=g.measureText(m).width,d=g.measureText('.').width,kw=g.measureText(k).width;if(v.stage==0){R(371,92,w+3,36,Bk);T(m,373,110);ar(373+w/2)}else{R(371+w+d,92,kw+3,36,Bk);T(k,373+w+d,110);ar(373+w+d+kw/2)}}
   else if(v.t=='chk'){if(v.v===true)I.tick(b?422:362,110,Bk);else if(v.v==='nosync')I.noS(422,110,Bk);else T('Off',b?422:362,110,Bk)}
   else{T(v.v,b?458:362,110,Bk,b?'center':'left');if(b)ar(458)}}}
 else if(v.k=='msg'){v.lines.forEach((t,i)=>T(t,295,v.y?.[i]??30+i*38.5,Wh,'center',34,i||v.thin?500:700,575));if(v.arrows)S(Wh,5,()=>{g.arc(295,56,21,2.2,4.4);g.moveTo(295+21*Math.cos(5.35),56+21*Math.sin(5.35));g.arc(295,56,21,5.35,7.55)}),P([[282,30],[300,33],[287,45]],Wh),P([[308,82],[290,79],[303,67]],Wh);if(v.bar!=null)for(let i=0;i<10;i++)R(170+i*25.6,v.by||126,21.5,9,i<v.bar?Wh:Dm)}
 g.restore()}
