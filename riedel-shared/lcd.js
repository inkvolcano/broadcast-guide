/* Displays of the Riedel 1200 SmartPanels. Drawn once here, used on the 3D models and in the working copies (sim.js).
   Load with <script src="../riedel-shared/lcd.js" data-panel="1232|1216|esp|dsp">.
   Rule: only screens that the manual shows are drawn. Everything else about the menus is text. Key names are the ones in the manual's own pictures. */
{
const CFG={
 1232:{name:'RSP-1232HL',disp:2,rows:2,info:'tall',num:'disp',big:'big encoder',small:'small encoder',pin:1,main:'-27.0',side:'-27.3',net:1},
 1216:{name:'RSP-1216HL',disp:2,rows:1,info:'wide',num:'disp',big:'red encoder',small:'gray encoder',main:'-27.0',side:'-11.9',idle:'main'},
 esp:{name:'ESP-1216HL',disp:2,rows:1,num:'all',idle:'esp'},
 dsp:{name:'DSP-1216HL',disp:1,rows:2,info:'tall',num:'all',big:'red encoder',small:'gray encoder',pin:1,main:'-27.0',side:'-27.3',net:1,banks:4}},C=CFG[document.currentScript.dataset.panel];
const Y='#f4ee22',G='#22e03c',B='#2b45ff',O='#ff8a1f',M='#f02ae8',R='#ff1f2b',W='#ffffff',N=null;
/* [name, subtitle, group color, icon] in the order of the key numbers */
const DIR=['Director','',Y,'star'],PRO=['Producer','',Y],LI=['Lighting','Bolero BP Conf 1',Y],RI=['Riggers','Bolero BP Conf 2',Y],pgm=n=>['PGM '+n,'Stadium '+n,G],IFB=[['IFB 1','Field Reporter',B],['IFB 2','Interview',B],['IFB 3','Studio Atlanta',B,'globe'],['IFB 4','Studio New York',B]],CAM=[['Cam 1','Justin',O,'cam'],['Cam 2','Debbie',O,'cam'],['Cam 3','Michael',O,'cam']],AIR=['ON AIR','',R],REP=['Reply','',W],LOW=[['All Cams','',O,'cam'],['Prod GRP','All Sports Desks',M],N,N,N,['LA','Studio ISDN',W,'isdn'],['Berlin','Studio ISDN',W,'isdn'],REP];
const KEYS=C==CFG[1232]?[DIR,PRO,LI,RI,N,N,pgm(1),pgm(2),...IFB,N,...CAM,pgm(3),pgm(4),pgm(5),pgm(6),pgm(7),pgm(8),N,AIR,...LOW]:C==CFG.dsp?[DIR,PRO,LI,RI,N,pgm(1),pgm(2),AIR,...IFB,...CAM,REP]:[...IFB,N,...CAM,...LOW];
const PER=8*C.rows,BANK=[['LIVE','#6f9cf0'],['REHEARSE','#c86bf0'],['CONTROL','#f0902a'],['MONITOR','#2fdc9a']].slice(0,C.banks||2);
/* start: the keys that listen, talk and ring in the manual's pictures */
const def=()=>{const k={};KEYS.forEach((q,i)=>{const n=q?.[0];if(['Director','Producer','PGM 1','Prod GRP'].includes(n))k[i]={l:1};if(n=='IFB 3')k[i]={call:1};if(n=='Cam 3')k[i]={t:1}});return{bank:0,hs:0,sel:KEYS.findIndex(q=>q?.[0]=='IFB 1'),mode:'TL',grp:'led',matrix:'Artist-1024',k,vol:.56,volDb:C.main,side:.36,sideDb:C.side,sideAB:'A',link:1,spk:0,mic:0,show:null,drawer:null,menu:null,slide:0,pin:null,bankBeep:1}};
/* The settings menu. open: the manual shows a picture of the screen behind this entry (all on an upright display). v: value in that picture, t: what the manual says about it */
const TREE={n:'Settings',open:1,c:[
 {n:'Device Settings',free:1,t:'It holds Brightness, Sidetone, Keybanks and Device Name.'},
 {n:'Network',open:C.net,t:'Status, Media 1, Media 2, MGNT and NTP.',c:[{n:'Status',t:'Shows for each interface whether it is on, its address, its gateway and whether the link is up.'},{n:'Media 1',t:'First audio network interface: port, addresses and speed.'},{n:'Media 2',t:'Second audio network interface: port, addresses and speed.'},
  {n:'MGNT',open:C.net,t:'The management port.',c:[{n:'Port',v:'Enabled',t:'Disabled or Enabled.'},{n:'Config Mode',v:'Static',t:'DHCP or Static.'},{n:'IP Address',v:'192.168.041.159',t:'Address of the management port. This one is from the picture in the manual.'},{n:'Subnet Mask',v:'255.255.255.000',t:'Network mask of the management port. More entries follow in the manual: Gateway, DNS 1 and DNS 2.'}]}]},
 {n:'Applications',open:C.net,t:'Chooses the network interface for each application.',c:[{n:'WebUI',v:'MGNT',t:'The web interface: Media 1, Media 2, Media 1 & 2 or MGNT. The Audio Monitoring app uses the same choice.'},{n:'NMOS Interface',v:'Media 1',t:'NMOS applications, such as the Control Panel app: Media 1, Media 2 or MGNT.'}]},
 {n:'Transport',t:'It holds Intercom Mode, Transport Mode and TCP Port.'},
 {n:'Matrix',old:1,t:'Shows information about the matrix on the key displays, only while one is connected.'},
 {n:'Licensing',t:'It holds Add License and Licenses.'},
 {n:'Service',t:'It holds Device-Info, Firmware Update, Log Files, Device Status, Factory Reset, Demos, Production Tests and Reboot Panel.'}]};
const node=(s,path=s.menu?.path||[])=>path.reduce((n,i)=>list(s,n)[i],TREE);
const list=(s,n)=>(n.c||[]).filter(x=>!x.old||s.matrix!='Artist-1024');
/* icons on a 24 grid, own drawings */
const P={
 star:['f','M12 2l3 7 7 .6-5.4 4.7 1.7 7.2-6.3-3.9-6.3 3.9 1.7-7.200L2 9.6 9 9z'],cam:['f','M3 6h12v4l6-3.500v11L15 14v4H3z'],
 bell:['f','M12 2a1.5 1.5 0 0 1 1.5 1.700C16.5 4.4 18 7 18 10v5l2 3H4l2-3v-5c0-3 1.5-5.6 4.5-6.300A1.5 1.5 0 0 1 12 2zM9.7 19.500h4.600a2.3 2.3 0 0 1-4.6 0z'],
 ear:['s','M6.5 9a5.7 5.7 0 0 1 11.3 0c0 4-3.8 4.6-4 8a3 3 0 0 1-5.3 2M9.7 9.300a2.5 2.5 0 0 1 4.8 0'],earoff:['s','M6.5 9a5.7 5.7 0 0 1 11.3 0c0 4-3.8 4.6-4 8a3 3 0 0 1-5.3 2M20 3L4 21'],
 copy:['s','M8 7h11v14H8zM5 17V3h11'],mic:['s','M12 3a2.5 2.5 0 0 1 2.5 2.500v6a2.5 2.5 0 0 1-5 0v-6A2.5 2.5 0 0 1 12 3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.500V22'],
 mute:['s','M3 9.500v5h4l5 4.500V5L7 9.500zM16 8.500a5 5 0 0 1 0 7M20 3L4 21'],spk:['s','M3 9.500v5h4l5 4.500V5L7 9.500zM15.5 9a4.5 4.5 0 0 1 0 6M18 6a8.5 8.5 0 0 1 0 12'],
 head:['s','M4.5 15v-3a7.5 7.5 0 0 1 15 0v3M4.5 13.500h2.700v6H4.500zM16.8 13.500h2.700v6h-2.700zM19.5 19.500c0 2-3 2.5-6 2.5'],
 globe:['s','M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM3 9.500h18M3 14.500h18M12 2.500c-5.5 5-5.5 14 0 19M12 2.500c5.5 5 5.5 14 0 19'],warn:['f','M12 2L23 21H1zM11 9v6h2V9zM11 17v2h2v-2z'],net:['s','M3 3h18v18H3zM7 17v-6h2V8h6v3h2v6z'],
 phone:['f','M6 3l3.5 5-2 2c1.3 3 3.5 5.2 6.5 6.500l2-2 5 3.500c-1 3-3 4-5 3.500C9 20 4 15 2.5 8 2 6 3 4 6 3z'],lock:['s','M5.5 11h13v10h-13zM8 11V7.500a4 4 0 0 1 8 0V11'],
 gear:['f','M19.0 10.1L22.2 10.4L22.2 13.6L19.0 13.9L18.4 15.6L20.4 18.0L18.0 20.4L15.6 18.4L13.9 19.0L13.6 22.2L10.4 22.2L10.1 19.0L8.4 18.4L6.0 20.4L3.6 18.0L5.6 15.6L5.0 13.9L1.8 13.6L1.8 10.4L5.0 10.1L5.6 8.4L3.6 6.0L6.0 3.6L8.4 5.6L10.1 5.0L10.4 1.8L13.6 1.8L13.9 5.0L15.6 5.6L18.0 3.6L20.4 6.0L18.4 8.4zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z'],
 busy:['f','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM6 10.300h12v3.400H6z'],off:['s','M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM8.5 8.500l7 7M15.5 8.500l-7 7'],
 back:['s','M15 4l-8 8 8 8'],home:['s','M2.5 12L12 3.5 21.5 12M5.5 12v8.500h13V12'],x:['s','M4 4l16 16M20 4L4 20'],ok:['s','M3.5 13l6 6L21 5.5'],del:['s','M8 5h14v14H8l-6-7zM12 9l6 6M18 9l-6 6'],
 inn:['f','M2 8l6 4-6 4z'],out:['f','M16 8l6 4-6 4z']};
const cache={};
const ico=(c,n,x,y,z,col)=>{const [k,d]=P[n],p=cache[n]??=new Path2D(d);c.save();c.translate(x-z/2,y-z/2);c.scale(z/24,z/24);if(k=='f'){c.fillStyle=col;c.fill(p,'evenodd')}else{c.strokeStyle=col;c.lineWidth=2.2;c.lineJoin='round';c.stroke(p)}c.restore()};
const F=(c,z,w=500)=>c.font=w+' '+z+'px "Barlow Semi Condensed",Barlow,Arial,sans-serif';
const txt=(c,t,x,y,z,col,max,w)=>{F(c,z,w);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,max)};
/* which functions the drawer offers for a key (manual: Operation). It opens to the right of the key, as in the manual; false = no room */
const drawer=(s,i)=>{const named=!!KEYS[i],n=s.matrix=='Artist-1024',f=[];if(named||!n)f.push('beep',s.k[i]?.mon&&n?'monoff':'mon','norm');if(!named||!n)f.push('copy');return i%8+f.length<8?f:false};
const slots=s=>s.drawer?(drawer(s,s.drawer.i)||[]).map((a,n)=>[s.drawer.i+n+1,a]):[];
/* one key display: d = 0 or 1 */
const keys=(c,w,h,s,d)=>{if(!s.k)s=def();const cw=(w-8)/8,ch=(h-8)/C.rows,open=Object.fromEntries(slots(s));c.fillStyle='#030304';c.fillRect(0,0,w,h);
 for(let n=0;n<PER;n++){const i=d*PER+n,x=4+n%8*cw,y=4+(n>7?ch:0),m=x+cw/2,K=KEYS[i],q=s.k[i]||{};
  if(open[i]){c.fillStyle='#d3d5d6';c.fillRect(x+1,y+1,cw-2,ch-2);const a=open[i],u=ch*.5;if(a=='norm'){c.fillStyle='#0a0a0b';c.fillRect(m-cw*.3,y+ch*.34,cw*.6,ch*.32);txt(c,'0 dB',m,y+ch*.51,ch*.24,'#fff')}else ico(c,{beep:'bell',mon:'ear',monoff:'earoff',copy:'copy'}[a],m,y+ch/2,u,'#0a0a0b');continue}
  const hot=q.call||q.voip,bg=hot?'#f4f5f5':q.ctl?'#c9cacb':'#060607',fg=hot||q.ctl?'#0a0a0b':'#f2f3f3';c.fillStyle='#2c2d30';c.fillRect(x,y,cw,ch);c.fillStyle=bg;c.fillRect(x+1.5,y+1.5,cw-3,ch-3);
  if(s.grp=='disp'&&K?.[2]){c.strokeStyle=K[2];c.lineWidth=cw*.035;c.strokeRect(x+cw*.035,y+cw*.035,cw*.93,ch-cw*.07)}
  if(!K&&!q.name)continue;if(K?.[3]=='isdn'){ico(c,'phone',x+cw*.16,y+ch*.19,ch*.23,fg);c.fillStyle=fg;for(const j of [0,1,2])c.fillRect(x+cw*.2+j*ch*.045,y+ch*.1,ch*.022,ch*.022)}const name=q.name||K[0],yn=y+ch*.55;
  txt(c,name,m,yn,ch*.29,fg,cw*.9);if(K?.[1])txt(c,K[1],m,y+ch*.86,ch*.145,hot?'#333':'#a9abad',cw*.9);
  const TL=s.mode=='TL',top=y+ch*.19,z=ch*.25,mid=q.lock?'lock':q.busy?'busy':q.voip?'phone':q.bi||q.bo?'bell':K?.[3]&&K[3]!='isdn'?K[3]:null;
  if(TL&&s.grp=='led'){if(q.l){c.fillStyle='#1fe02f';c.fillRect(x+cw*.12,y+ch*.33,cw*.76,ch*.045)}if(q.t){c.fillStyle='#f5141f';c.fillRect(x+cw*.12,y+ch*.72,cw*.76,ch*.045)}}
  if(mid)ico(c,mid,m,top-(q.l&&TL?ch*.03:0),z,q.busy&&!q.lock?'#ff2355':fg);if(q.bi)ico(c,'inn',m-z,top,z*.8,fg);if(q.bo)ico(c,'out',m+z*.75,top,z*.8,fg);
  if(!TL&&q.t)ico(c,'mic',x+cw*.16,top,z*1.150,fg);if(q.m)ico(c,'mute',x+cw*.84,top,z*1.150,'#ff1f2b');else if(!TL&&q.mon)ico(c,'ear',x+cw*.84,top,z*1.150,fg);if(q.offl)ico(c,'off',x+cw*.16,top,z*1.150,fg);
  if(s.show=='port'&&s.sel==i){const v=q.v??.65;c.fillStyle='#3a3c3f';c.fillRect(x+cw*.1,y+ch*.93,cw*.8,ch*.04);c.fillStyle='#fff';c.fillRect(x+cw*.1,y+ch*.93,cw*.8*v,ch*.04);c.beginPath();c.arc(x+cw*(.1+.8*v),y+ch*.95,ch*.05,0,7);c.fill()}}
 c.strokeStyle=BANK[s.bank][1];c.lineWidth=4;c.strokeRect(2,2,w-4,h-4)};
/* the info display when the panel stands upright (RSP-1232HL, DSP-1216HL) or lies flat (RSP-1216HL). hits: areas you can touch, 0..1 */
const tall=C.info=='tall',bh=.153;
const hits=s=>{const r=[],rows=tall?4:2;
 if(s.pin!=null){'123456789 0'.split('').forEach((d,i)=>d!=' '&&r.push([.1+i%3*.27,.17+Math.floor(i/3)*.155,.26,.145,'pin:'+d,d]));r.push([.64,.03,.26,.12,'pin:del','Delete digit'],[.08,.84,.3,.13,'pin:x','Cancel'],[.62,.84,.3,.13,'pin:ok','Confirm']);return r}
 if(s.menu){const L=list(s,node(s)),top=topOf(s,L);L.slice(top,top+rows).forEach((t,j)=>r.push(tall?[0,j*.21,1,.205,'pick:'+(top+j),t.n]:[0,j*.5,s.slide?.45:1,.5,'pick:'+(top+j),t.n]));if(tall)r.push([0,.85,.33,.15,'back','Back'],[.67,.85,.33,.15,'home','Home']);else if(s.slide)r.push([.66,0,.34,.5,'back','Back'],[.66,.5,.34,.5,'home','Home']);return r}
 if(tall)return[...BANK.map((b,i)=>[0,i*bh,1,.145,'bank:'+i,'Key bank '+b[0]]),[0,.85,.33,.15,'hs','Switch between speaker and headset'],[.67,.85,.33,.15,'gear','Open the settings']];
 return[...BANK.map((b,i)=>[0,i*.5,s.slide?.45:1,.5,'bank:'+i,'Key bank '+b[0]]),...(s.slide?[[.66,0,.34,.5,'hs','Switch between speaker and headset'],[.66,.5,.34,.5,'gear','Open the settings']]:[])]};
const topOf=(s,L)=>tall?Math.max(0,Math.min(s.menu.i-1,L.length-4)):s.menu.i;
const banks=(c,w,h,s,H,z)=>BANK.forEach(([n,col],i)=>{const y=i*H,a=s.bank==i,L=Object.values(s.k),on=!s.bank&&i==0||s.bank&&i==0,m=y+H/2;c.globalAlpha=a?1:.4;c.strokeStyle=col;c.lineWidth=a?w*.02:w*.012;c.strokeRect(w*.013,y+w*.013,w*.974,H-w*.026);c.globalAlpha=1;txt(c,n,w*(i==1?.45:.5),m,z,col,w*.56);
  if(on){const q=w*.1;if(L.some(q=>q.t)){if(s.mode=='TL'){c.fillStyle='#f25a5a';c.fillRect(w*.08,m-q/2,q,q)}else ico(c,'mic',w*.13,m,q*1.2,'#fff')}if(s.mode=='TL'&&L.some(q=>q.l)){c.fillStyle='#6fee6a';c.fillRect(w*.83,m-q/2,q,q)}if(s.mode!='TL'&&L.some(q=>q.m))ico(c,'mute',w*.87,m,q*1.2,'#fff')}
  if(i==1&&s.bankBeep&&!a){ico(c,'bell',w*.88,m,z,col);ico(c,'inn',w*.785,m-z*.25,z*.6,col)}});
const info=(c,w,h,s)=>{if(!s.k)s=def();c.fillStyle='#040405';c.fillRect(0,0,w,h);tall?infoTall(c,w,h,s):infoWide(c,w,h,s)};
/* vertical level bar; v = 0..1 of its length. The manual gives no scale for it */
const bar=(c,x,y0,y1,v,r)=>{c.fillStyle='#515356';c.fillRect(x-r*.4,y0,r*.8,y1-y0);c.fillStyle='#fff';const y=y1-(y1-y0)*v;c.fillRect(x-r*.4,y,r*.8,y1-y);c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const infoTall=(c,w,h,s)=>{const foot=(l,t,r)=>{const y=h*.85;for(const [x,i] of [[0,l],[.67,r]]){c.fillStyle='#37383a';c.fillRect(x*w,y,w*.33,h*.15);ico(c,i,(x+.165)*w,y+h*.075,w*.15,'#e8e9e9')}if(t)txt(c,t,w/2,y+h*.075,w*.07,'#fff',w*.32)};
 if(s.pin!=null){for(const [x,y,a,b,act,l] of hits(s)){const X=(x+a/2)*w,Y=(y+b/2)*h;act=='pin:del'?ico(c,'del',X,Y,w*.13,'#fff'):act=='pin:x'?ico(c,'x',X,Y,w*.13,'#ff6a66'):act=='pin:ok'?ico(c,'ok',X,Y,w*.13,s.pin.length==4?'#8dff2a':'#c9cacb'):txt(c,l,X,Y,w*.14,'#fff')}txt(c,s.pinErr?'Wrong PIN':'*'.repeat(s.pin.length),w*.45,h*.09,w*.085,'#fff',w*.45);return}
 if(s.menu){const n=node(s),L=list(s,n),top=topOf(s,L);L.slice(top,top+4).forEach((t,j)=>{const on=top+j==s.menu.i,y=j*.21*h;if(on){c.fillStyle='#fff';c.fillRect(0,y,w,h*.205)}c.fillStyle='#5a5c5f';c.fillRect(0,y+h*.206,w,2);txt(c,t.n+(t.v?': '+t.v:''),w/2,y+h*.105,w*.095,on?'#0a0a0b':'#f2f3f3',w*(t.v?.92:.7));if(s.locked&&!s.menu.path.length&&!t.free)ico(c,'lock',w*.88,y+h*.105,w*.09,on?'#0a0a0b':'#f2f3f3')});
  foot('back',n.n,'home');return}
 if(s.show=='vol'){txt(c,'Main',w/2,h*.37,w*.12,'#fff');txt(c,'Volume',w/2,h*.46,w*.12,'#fff');if(s.volDb)txt(c,s.volDb+' dB',w/2,h*.64,w*.075,'#fff');bar(c,w*.92,h*.04,h*.8,s.vol,w*.02)}
 else if(s.show=='side'){ico(c,'head',w/2,h*.2,w*.13,'#777');txt(c,'Sidetone',w/2,h*.37,w*.12,'#fff');txt(c,s.link?'A/B':s.sideAB,w/2,h*.46,w*.12,'#fff');if(s.sideDb)txt(c,s.sideDb+' dB',w/2,h*.64,w*.075,'#fff');bar(c,w*.08,h*.04,h*.8,s.side,w*.02)}
 else banks(c,w,h,s,h*bh,w*.13);
 foot(s.hs?'head':'spk','','gear')};
const infoWide=(c,w,h,s)=>{const slide=(a,b)=>{const x=w*.6;c.fillStyle='#2f3031';c.fillRect(x,0,w-x,h);c.beginPath();c.roundRect?.(w*.48,h*.12,w*.14,h*.76,w*.03);c.fill();c.strokeStyle='#8b8d8f';c.lineWidth=w*.014;c.lineCap='round';c.beginPath();c.moveTo(w*.565,h*.2);c.lineTo(w*.51,h*.5);c.lineTo(w*.565,h*.8);c.stroke();bar(c,w*.635,h*.05,h*.95,s.vol,w*.018);c.fillStyle='#8b8d8f';c.fillRect(w*.67,h*.5,w*.33,2);ico(c,a,w*.83,h*.24,h*.3,'#e8e9e9');ico(c,b,w*.83,h*.74,h*.3,'#e8e9e9')};
 if(s.menu){const n=node(s),L=list(s,n);L.slice(s.menu.i,s.menu.i+2).forEach((t,j)=>{if(!j){c.fillStyle='#fff';c.fillRect(0,0,w,h*.5)}txt(c,t.n,w*.5,h*(j?.75:s.hdr?.34:.25),h*.17,j?'#f2f3f3':'#0a0a0b',w*.9)});if(s.hdr){c.fillStyle='#4a4b4d';c.fillRect(0,0,w,h*.2);txt(c,n.n,w/2,h*.1,h*.14,'#fff')}else if(L.length>1){c.fillStyle='#c9cacb';c.fillRect(w-w*.014,h*s.menu.i/L.length,w*.014,h*2/L.length)}if(s.slide)slide('back','home');return}
 if(s.show=='vol'){txt(c,'Main Volume',w*.47,h*.46,h*.2,'#fff',w*.8);if(s.volDb)txt(c,s.volDb+' dB',w*.47,h*.68,h*.1,'#fff');bar(c,w*.92,h*.08,h*.92,s.vol,w*.016);return}
 if(s.show=='side'){ico(c,'head',w*.5,h*.2,h*.2,'#777');txt(c,'Sidetone '+(s.link?'A/B':s.sideAB),w*.53,h*.46,h*.2,'#fff',w*.8);if(s.sideDb)txt(c,s.sideDb+' dB',w*.53,h*.68,h*.1,'#fff');bar(c,w*.08,h*.08,h*.92,s.side,w*.016);return}
 banks(c,w,h,s,h/2,h*.23);if(s.slide)slide(s.hs?'head':'spk','gear')};
/* the screen without a matrix (manual: Power-Up). x and - stand for values that differ per panel */
const idle=(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);const u=w/1248,t=(q,x,y,b,m)=>{F(c,21*u,b?600:500);c.fillStyle=b==0?'#b9bbbd':'#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(q,x*u,y*u,m?m*u:undefined)};
 if(C.idle=='esp'){ico(c,'warn',62*u,62*u,42*u,'#a5181c');ico(c,'net',113*u,60*u,40*u,'#fff');t('Intercom: No connection to Matrix',148,45,1);t('Checking ...',148,84);t('Expansion Link:',506,45);t('OK',680,45,1);t('Firmware:',506,84);t('x.x.x',680,84,1);t('Address:',866,45);t('1',1040,45,1);return}
 ico(c,'warn',50*u,34*u,40*u,'#a5181c');ico(c,'net',50*u,85*u,36*u,'#fff');t('Intercom Mode:',93,33,0,140);t('Artist-1024',243,33,1);t('Intercom: No connection to Matrix | Checking ...',93,81,1,435);
 [['Management Port','OK'],['Media 1: ETH1','OK'],['Media 2: ETH2','Not OK']].forEach(([a,b],i)=>{const x=543+i*227;t(a,x,24,1);t('Status: '+b,x,49);t('IP:',x,76);t(i==2?'N/A':'x.x.x.x',x+55,76);t('MAC:',x,102)})};
/* choosing the address of an expansion panel, on the right display (manual: Expansion Address) */
const address=(c,w,h,n)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);const u=w/1248;F(c,27*u,600);c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText('Expansion Panel Address:',660*u,62*u);c.fillText(n,1010*u,62*u);ico(c,'ok',1075*u,62*u,34*u,'#4fbf2f');c.fillStyle='#4a4b4d';c.fillRect(1150*u,4*u,94*u,56*u);c.fillRect(1150*u,64*u,94*u,56*u);c.strokeStyle='#fff';c.lineWidth=4*u;for(const [y,d] of [[32,1],[92,-1]]){c.beginPath();c.moveTo(1183*u,(y+7*d)*u);c.lineTo(1197*u,(y-7*d)*u);c.lineTo(1211*u,(y+7*d)*u);c.stroke()}};
/* color of the upper and lower half of a lever key's LED ring */
const ring=(s,i)=>{if(!s.k)s=def();const q=s.k[i]||{},K=KEYS[i];if(s.grp=='disp')return s.mode=='TL'?[q.l?'#1fe02f':null,q.t?'#f5141f':null]:[null,null];return [K?.[2]||null,K?.[2]||null]};
window.RSP={C,KEYS,PER,BANK,TREE,def,keys,info,hits,idle,address,ring,node,list,drawer,slots};
}
