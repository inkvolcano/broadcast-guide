/* Displays of the Riedel 2300 SmartPanels (RSP-2318, ESP-2324, DSP-2312), firmware 2.0. Used on the 3D models and in the working copies (sim23.js).
   Load with <script src="../riedel-shared/lcd23.js" data-panel="2318|2324|2312">.
   Rule: only screens that the manual pictures are drawn. Names, numbers and addresses are the ones in those pictures. Every display is 800 x 480 here. */
{
const C={2318:{name:'RSP-2318',disp:3},2324:{name:'ESP-2324',disp:4,esp:1},2312:{name:'DSP-2312',disp:2}}[document.currentScript.dataset.panel],L=C.disp-1;
const G='#4fae86',Y='#e8d65c',P='#a76fc0',R='#e0605c',B='#6f9fdc',O='#e0a850',WH='#f2f3f3';
const D1=[['Phone','Field Reporter',G,0,'hang'],['L2Membr','',P,'clock'],['RrtAdio','',R],['MulC2M...','Stacked',Y],['C2Group','Referee',Y],['C2Ifb','Actor',Y]],
 D2=[['C2Partyli...','Conference',G],['C2 4Wire','Audio Out Only',G],['C2Membr','Local',B],['Beep','',G,'spk'],['Beep','remote',G],['C2Membr','',P,'heart']],
 D3=[['C&Lstack','Local&Remote',B],['Output ...','Sound track',O],['I/O Gain','Protagonist Hea...',O],['Scroll','ScrollEnabled',R],['Gpio','SetGpio',R],['Reply','Reply',R]],
 D4=[D2[0],D2[1],['I/O Gain','Protagonist Hea...',G],D2[3],D2[4],D3[5]];
const KEYS=C.disp==2?[...D1,...D3]:C.disp==3?[...D1,...D2,...D3]:[...D1,...D2,...D3,...D4];
const BANK=[['LIVE','#7f9cf5'],['REHEARSE','#c06be8'],['MNCA (Main)','#b8dd66']];
const def=()=>({mode:'new',pw:'on',k:{},sel:0,bank:0,hs:0,vol:14,spk:0,side:-33,view:null,row:0,show:0,drawer:null,adr:1,lic:0,take:0,mn:{out:null,src:{},pre:null}});
/* icons on a 24 grid, own drawings */
const I={star:['f','M12 2l3 7 7 .6-5.4 4.7 1.7 7.2-6.3-3.9-6.3 3.9 1.7-7.2L2 9.600 9 9z'],cam:['f','M3 6h12v4l6-3.500v11L15 14v4H3z'],bell:['f','M12 2a1.500 1.500 0 0 1 1.500 1.700C16.500 4.400 18 7 18 10v5l2 3H4l2-3v-5c0-3 1.500-5.600 4.500-6.300A1.500 1.500 0 0 1 12 2zM9.700 19.500h4.600a2.300 2.300 0 0 1-4.600 0z'],
 ear:['s','M6.500 9a5.700 5.700 0 0 1 11.300 0c0 4-3.800 4.600-4 8a3 3 0 0 1-5.300 2M9.700 9.300a2.500 2.500 0 0 1 4.800 0'],earoff:['s','M6.500 9a5.700 5.700 0 0 1 11.300 0c0 4-3.800 4.600-4 8a3 3 0 0 1-5.300 2M20 3L4 21'],
 uncopy:['s','M8 7h11v7M8 7v14h5M5 17V3h11M15 16l6 6M21 16l-6 6'],mic:['s','M12 3a2.500 2.500 0 0 1 2.500 2.500v6a2.500 2.500 0 0 1-5 0v-6A2.500 2.500 0 0 1 12 3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V22'],mute:['s','M3 9.500v5h4l5 4.500V5L7 9.500zM16 8.500a5 5 0 0 1 0 7M20 3L4 21'],
 spk:['s','M3 9.500v5h4l5 4.500V5L7 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6a8.500 8.500 0 0 1 0 12'],voice:['f','M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM2 19c0-3 3-5 7-5s7 2 7 5zM15.500 5.500a5 5 0 0 1 0 6l1.300 1.200a7 7 0 0 0 0-8.400zM18.500 3a9 9 0 0 1 0 11l1.300 1.200a11 11 0 0 0 0-13.400z'],
 clock:['s','M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9v4.500l3 2M3 6l4-3.500M21 6l-4-3.500'],heart:['f','M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7-10 13z'],warn:['f','M12 2L23 21H1zM11 9v6h2V9zM11 17v2h2v-2z'],net:['s','M3 3h18v18H3zM7 17v-5l5-4 5 4M9 17h8M14 14l5 5M19 14l-5 5'],
 phone:['f','M6 3l3.500 5-2 2c1.300 3 3.500 5.200 6.500 6.500l2-2 5 3.500c-1 3-3 4-5 3.500C9 20 4 15 2.500 8 2 6 3 4 6 3z'],hang:['f','M2 14c5-6 15-6 20 0l-1.500 3-5-1v-3c-2-.7-5-.7-7 0v3l-5 1z'],grid:['f','M4 3h4v4H4zM10 3h4v4h-4zM16 3h4v4h-4zM4 9h4v4H4zM10 9h4v4h-4zM16 9h4v4h-4zM4 15h4v4H4zM10 15h4v4h-4zM16 15h4v4h-4zM10 21h4v3h-4z'],
 list:['f','M2 5h3v3H2zM7 5h15v3H7zM2 11h3v3H2zM7 11h15v3H7zM2 17h3v3H2zM7 17h15v3H7z'],lock:['s','M5.500 11h13v10h-13zM8 11V7.500a4 4 0 0 1 8 0V11'],busy:['f','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM6 10.300h12v3.400H6z'],off:['s','M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM8.500 8.500l7 7M15.500 8.500l-7 7'],
 go:['s','M9 5l7 7-7 7'],home:['f','M12 3L1.500 13H5v8h14v-8h3.500zM12 5l7 6.500'],x:['s','M4 4l16 16M20 4L4 20'],ok:['s','M3.500 13l6 6L21 5.500'],del:['f','M8 5h14v14H8l-6-7zM11 8.500l3.500 3.500-3.500 3.500 1 1 3.500-3.500 3.500 3.500 1-1-3.500-3.500 3.500-3.500-1-1-3.500 3.500L12 7.500z'],up:['s','M5 15l7-7 7 7'],down:['s','M5 9l7 7 7-7'],inn:['f','M2 7l7 5-7 5z'],out:['f','M16 7l7 5-7 5z'],sheet:['f','M3 3h18v18H3zM6 6v3h3V6zM10.500 6v3h3V6zM15 6v3h3V6zM6 10.500v3h3v-3zM10.500 10.500v3h3v-3zM15 10.500v3h3v-3zM6 15v3h3v-3zM10.500 15v3h3v-3zM15 15v3h3v-3z']},cache={};
const ico=(c,n,x,y,z,col=WH)=>{const [k,d]=I[n],p=cache[n]??=new Path2D(d);c.save();c.translate(x-z/2,y-z/2);c.scale(z/24,z/24);if(k=='f'){c.fillStyle=col;c.fill(p,'evenodd')}else{c.strokeStyle=col;c.lineWidth=2.2;c.lineJoin='round';c.stroke(p)}c.restore()};
const txt=(c,t,x,y,z,col=WH,a='center',max,w=500,f='"Barlow Semi Condensed",Barlow,Arial,sans-serif')=>{c.font=`${w} ${z}px ${f}`;c.fillStyle=col;c.textAlign=a;c.textBaseline='middle';c.fillText(t,x,y,max)},rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)},MONO='"DejaVu Sans Mono",Menlo,Consolas,monospace';
const cell=n=>[8+(n>2?394:0),6+n%3*157,390,154];
/* ---- key views ---- */
const lay={/* what the drawer puts on the other cells: manual p. 48 for an ordinary key */};
const slots=s=>{if(s.drawer==null)return[];const i=s.drawer,d=Math.floor(i/6),o=i%6<3?3:0;return[[d*6+o,'beep'],[d*6+o+1,'norm']]};
const bar=(c,x,y,w,v)=>{rect(c,x,y-4,w,8,'#55585b');rect(c,x,y-4,w*v,8,'#fff');c.beginPath();c.arc(x+w*v,y,11,0,7);c.fill()};
const keys=(c,s,d)=>{const open=Object.fromEntries(slots(s)),bc=BANK[s.bank==1?1:0][1];
 for(let n=0;n<6;n++){const i=d*6+n,[x,y,w,h]=cell(n),K=KEYS[i],q=s.k[i]||{},m=x+w/2;
  if(open[i]||s.drawer===i){rect(c,x+3,y+3,w-6,h-6,'#f2eef3');if(open[i]=='beep')ico(c,'bell',m,y+h/2,96,'#111');else if(open[i]=='norm'){rect(c,m-62,y+36,124,82,'#111');txt(c,'0 dB',m,y+79,58,'#fff')}else{txt(c,K[0],m,y+55,52,'#22283a');if(K[1])txt(c,K[1],m,y+118,31,'#22283a')}continue}
  const hot=q.call,fg=hot?'#22283a':WH;rect(c,x+3,y+3,w-6,h-6,hot?'#c9c9c9':'#121311');c.strokeStyle=K[2]||'#5d5f62';c.lineWidth=7;c.strokeRect(x+5,y+5,w-10,h-10);
  const port=s.show&&s.sel==i;txt(c,K[0],m,y+(port?42:56),port?46:56,fg,'center',w-150);if(!port){if(K[1])txt(c,K[1],m,y+117,32,hot?'#22283a':'#c9cbcc','center',w-30);else if(K[3])ico(c,K[3],m,y+113,50,fg)}
  const l=q.offl?'off':q.lock?'lock':q.busy?'busy':q.t?'mic':K[4];if(l)ico(c,l,x+48,y+52,58,l=='busy'?'#ff1f55':l=='hang'?'#e02a2a':fg);
  if(q.m)ico(c,'mute',x+w-46,y+52,58,'#ff1f55');else if(q.bi||q.bo){ico(c,'bell',x+w-50,y+52,58,fg);ico(c,q.bi?'inn':'out',q.bi?x+w-86:x+w-22,y+38,28,fg)}else if(q.mon)ico(c,'ear',x+w-46,y+52,58,fg);
  if(port)bar(c,x+38,y+104,w-76,q.v??.5)}
 c.strokeStyle=bc;c.lineWidth=5;c.strokeRect(3.5,3.5,793,473)};
/* the letters and dashes of Artist-32/64/128 */
const dash=(c,n,o={})=>{const x=78+(n>2?366:0),y=34+n%3*152,bg=o.bg;if(bg)rect(c,n>2?400:0,y-34,400,154,bg);for(let i=0;i<8;i++)rect(c,x+i*36,y,28,8,(o.col||{})[i]||o.all||(bg?'#00000066':'#c9cbcc'));if(o.t)txt(c,o.t,x+(o.ic?52:0),y+56,o.z||50,o.c||WH,'left',300,o.w||500,MONO);if(o.ic)ico(c,'sheet',x+20,y+56,46,'#d3242f')};
const page=(c,a)=>a.forEach((o,n)=>dash(c,n,o||{}));
const y5={col:{5:'#e6dc2a'}},F53=[['DIRECTOR'],['VIDEO'],['LIGHT'],0,['SOUND'],['<REPLY>']],F54=[['RCP-1012'],['RSP-1216'],['RSP-1232'],['RCP-1112'],0,['<REPLY>']],F14=[['Studio 1','#e6dc2a'],['Camera 1','#5fb82e'],['Студия 2','#4048d8'],['Talent','#5fb82e'],['Rotate!',WH],['ｽﾀｼﾞｵ 3','#5fb82e']];
const OLD=C.disp==3?[F53,F54,F14]:[F53,F14],oldKey=i=>(OLD[Math.floor(i/6)]||[])[i%6]||0;
const PORTS={1:'Director',2:'Video',3:'Sound',4:'Light',5:'RSP-2318',6:'Director',7:'Video'},SRC=['VIDEO','SOUND','LIGHT'],IFBS=['IFB 0001','IFB 0002'];
const old=(c,s,d)=>{const v=s.view,g='#2ee04a',r='#f0202a',yl='#e6dc2a';
 if(v=='oscroll'&&!d)return page(c,[{t:'SEARCH'},{t:'DIAL'},{t:'CANCEL'}]);
 if(v=='osearch'&&!d)return page(c,[{t:'Director'},0,{t:s.row?'C2 Port':'Search',ic:1,bg:'#7a7a7a',all:'#b5b5b5',col:{0:yl,7:yl}}]);
 if(v=='odial'&&d<2){const N=(n)=>{const nm=s.num.length==3&&PORTS[n];return nm?{t:d||n==0?n+' '+nm:nm+' '+n,c:g,z:nm.length>5?32:44}:{t:''+n,c:s.num.length<3&&n==0?g:'#5a5c5e'}};return page(c,d?[N(2),N(5),N(8),N(3),N(6),N(9)]:[N(0),{t:s.num?'CLR '+s.num:'QUIT'},{t:'CANCEL'},N(1),N(4),N(7)])}
 if(v=='oifb'&&!d)return page(c,[{t:'EDIT IFB',all:g},...IFBS.map((t,i)=>({t,all:s.ifb==i?g:r})),...SRC.map((t,i)=>({t,all:s.ifb!=null&&s.src[s.ifb]==i?g:r}))]);
 page(c,OLD[d].map((q,n)=>{if(!q)return 0;const k=s.k[d*6+n]||{};return{t:q[0],c:q[1],ic:q[0]=='Studio 1',z:q[0]=='Studio 1'?42:50,...(k.t?{all:'#2ee04a',col:{6:'#f0202a'}}:q[1]?{col:{0:'#e6dc2a'}}:y5)}}))};
/* ---- MediorNet Control ---- */
const VO=['Vid-Out1','Vid-Out2','Vid-Out3','Vid-Out4','Vid-Out5','Vid-out6'],AO=['Aud-Out1','Aud-Out2','Aud-Out3'],MO=['MCA-Out1','MCA-Out2','MCA-Out3'],DO=['DataOut1','DataOut2','DataOut3'],VI={0:'VidIn 1',1:'VidIn 2',2:'VidIn 3',3:'VidIn 4',5:'VidIn 6',8:'VidIn 9',13:'VidIn 14'};
const mnca=(c,s,d)=>{const m=s.mn;if(m.out==null)return page(c,d==0?VO.map(t=>({t,c:'#e02a2a'})):d==1?[...AO.map(t=>({t,c:'#2ee04a'})),...MO.map(t=>({t,c:'#2a35ff'}))]:DO.map(t=>({t,c:'#b89a2a'})));
 page(c,[0,1,2,3,4,5].map(n=>{const i=d*6+n;if(i==17)return{t:s.take&&m.pre!=null?'TAKE':s.take?'TAKE':'BACK',c:'#3a0000',bg:'#ff0000'};if(i==14&&s.take)return{t:'CANCEL',c:'#3a0000',bg:'#ff0000'};const t=VI[i];if(!t)return 0;const on=(m.src[m.out]??0)==i,p=m.pre==i;return on||p?{t,c:p?'#8a8000':'#222',bg:'#ffff00'}:{t,c:'#f6f000'}}))};
/* ---- screens on the right-hand display. rows: what the three keys on the left choose, side: the three keys on the right ---- */
const MENU=[['Device Settings','Brightness and sidetone.'],['Network','Address of the audio network port.'],['Transport','Which Artist the panel connects to. It holds Intercom Mode, Transport Mode and TCP Port.'],['MNCA Status','Whether the primary and secondary MediorNet masters are connected: Online, Offline or N/A.'],['Licensing','Installed licenses.'],['Matrix','Information about the matrix, on two pages over the displays.',1],['Service','Device-Info, Firmware Update, Log Files, Device Logs and Reboot Panel.']];
const LIST=['<NONE>','0001|Director','0006|Director'],MEDIA=['Media Port:|ETH1','IP Address:|192.168.41.159','Subnet Mask:|255.255.255.0'];
const V={
 banks:s=>({rows:BANK.slice(0,C.disp==3?3:2).map((b,i)=>['bank:'+i,b[0]]),side:[0,0,['arrow','go','Arrow']],bg:1}),
 menu:s=>{const m=MENU.filter(q=>!q[2]||s.mode=='old'),t=Math.max(0,Math.min(s.row-(s.row>2?2:0),m.length-3));return{all:m,top:t,rows:m.slice(t,t+3).map((q,j)=>['pick:'+(t+j),q[0]]),side:[['back','go','Back one level'],'Settings',['home','home','Home']],bg:1}},
 media:s=>({rows:MEDIA.map((q,i)=>['row:'+i,q]),n:3,side:[['back','go','Back one level'],'Media',['home','home','Home']],bg:1}),
 lic:s=>({rows:[['usb','Add License...']],free:s.lic?['INT_PRO_V1.0','prepetual','INT_BASIC_V1.0','prepetual']:['INT_BASIC_V1.0','prepetual'],side:[['back','go','Back one level'],'License Manager',['home','home','Home']],bg:1}),
 usb:s=>({rows:[['stick','Please connect a USB drive ...']],side:[['back','go','Back one level'],'License Manager',['home','home','Home']],bg:1}),
 inst:s=>({head:'Available new License ...',rows:[],free:['INT_PRO_V1.0','prepetual'],side:[['esc','x','Cancel'],'Add License',['inst','ok','Confirm']],bg:1}),
 info:s=>({rows:['Date: 2022-01-17','FW Version: 2.0-5e58381#10','S/N: 1240019150054'].map((q,i)=>['row:'+i,q]),n:3,side:[['back','go','Back one level'],'Device-Info',['home','home','Home']],bg:1}),
 side:s=>({rows:[['x','Sidetone Volume:|'+s.val]],side:[['esc','x','Cancel'],'Sidetone',['ok','ok','Confirm']],bg:1}),
 list:s=>({rows:LIST.map((q,i)=>['row:'+i,q]),n:3,side:[['esc','x','Cancel'],['num','grid','Number entry'],['ok','ok','Confirm']]}),
 ifb:s=>{const a=['<NONE>','Light','Sound','Video'],t=Math.min(1,Math.max(0,s.row-2));return{n:4,cur:s.src3??2,top:t,rows:a.slice(t,t+3).map((q,i)=>['row:'+(i+t),q]),side:[['esc','x','Cancel'],'Edit Ifb',['ok','ok','Confirm']]}},
 reply:s=>({n:2,rows:['RSP-1232','RSP-1216'].map((q,i)=>['row:'+i,q]),side:[['esc','x','Cancel'],'Reply Select',['ok','ok','Confirm']]}),
 conf:s=>({n:3,rows:['RSP-1216','RSP-1232','RSP-2318'].map((q,i)=>['mem:'+i,q]),side:[['esc','x','Cancel'],'Partyline',['ok','ok','Confirm']]}),
 num:s=>({rows:[],side:[['esc','x','Cancel'],['list','list','List'],['ok','ok','Confirm']]}),
 dial:s=>({rows:[],side:[['esc','x','Cancel'],['grid','grid','Keypad'],['call','phone','Start the call']]}),
 adr:s=>({rows:[],side:[['adr:1','up','Up'],0,['adr:-1','down','Down']]})};
const pad=['1','2','3','*','4','5','6','0','7','8','9','#'];
const panel=(c,s)=>{const v=V[s.view](s),W=640;rect(c,0,0,800,480,'#060607');
 v.side.forEach((q,j)=>{if(Array.isArray(q)){if(v.bg)rect(c,W+8,j*160+4,148,152,'#3a3a3b');const g=q[1];ico(c,g,720,j*160+80,g=='grid'||g=='list'?64:78,g=='x'?'#ff5b55':g=='ok'?(s.view=='num'&&!s.got?'#8a8c8e':'#6fcf3a'):g=='phone'?'#3fd12e':WH)}else if(q){const w=q.split(' ');w.length>1&&q.length>9?w.forEach((t,i)=>txt(c,t,720,j*160+62+i*38,34,WH,'center',150)):txt(c,q,720,j*160+80,34,WH,'center',150)}});
 if(s.view=='banks'){v.rows.forEach(([a,t],i)=>{const on=s.bank==i,col=BANK[i][1];c.strokeStyle=col;c.globalAlpha=on||i==2?1:.75;c.lineWidth=on?12:4;c.strokeRect(8,i*160+8,W-12,146);c.globalAlpha=1;txt(c,t,W/2,i*160+82,64,col)});return}
 if(s.view=='num'||s.view=='dial'){const n=s.view=='num';txt(c,n&&s.got?s.got:s.num,n&&s.got?30:470,66,52,WH,n&&s.got?'left':'right');ico(c,'del',565,66,62);pad.forEach((k,i)=>{if(n&&(k=='*'||k=='#'))return;const x=80+i%4*150,y=180+Math.floor(i/4)*118,nm=n&&s.num.length==3&&PORTS[k],on=!n||nm||(k=='0'&&s.num.length<3);txt(c,k,x,nm?y-16:y,nm?44:70,on?WH:'#4c4e50');if(nm)txt(c,nm,x,y+26,28)});return}
 if(s.view=='adr'){txt(c,'Expansion Panel ID: '+s.adr,80,240,46,WH,'left',520);return}
 if(v.head)txt(c,v.head,24,60,44,WH,'left',600);
 v.rows.forEach(([a,t],j)=>{const y=j*160,i=(v.top||0)+j,on=v.n||v.all?i==s.row:s.view!='conf',conf=s.view=='conf',bg=conf?(s.mem[j]?.on?'#d2d2d3':'#5a5b5d'):on?'#fff':'#060607',fg=conf?'#22283a':on?'#111':WH;rect(c,0,y+1,W,157,bg);if(!conf)rect(c,0,y+158,W,2,'#77797b');
  if(conf){const m=s.mem[j];txt(c,t,W/2,y+80,58,m.on?'#22283a':WH);if(j<2){ico(c,'mic',95,y+76,78,m.t?'#2cae2c':'#9a9b9d');ico(c,'ear',545,y+76,78,m.l?'#2cae2c':'#9a9b9d')}return}
  if(v.cur===i){c.strokeStyle=on?'#000':'#fff';c.lineWidth=on?12:14;if(on)rect(c,22,y+22,W-44,116,'#060607');else c.strokeRect(18,y+18,W-36,124);txt(c,t,W/2,y+82,60);return}
  const p=t.split('|');if(p[1]&&s.view=='list'){txt(c,p[0],30,y+76,42,fg,'left');txt(c,p[1],W/2+20,y+80,60,fg)}else if(p[1]&&s.view=='side'){txt(c,p[0],40,y+80,56,fg,'left',395);rect(c,452,y+46,96,70,'#111');txt(c,p[1],500,y+82,56,'#fff')}else if(p[1]){txt(c,p[0],W*.47,y+82,48,fg,'right');txt(c,p[1],W*.51,y+82,48,fg,'left',300)}else txt(c,t,W/2,y+82,v.all||v.n==3&&s.view=='info'?48:s.view=='lic'||s.view=='usb'?46:60,fg,'center',W-40)});
 (v.free||[]).forEach((t,i)=>txt(c,t,40,(v.head?170:215)+i*66,48,WH,'left'))};
/* no connection to a matrix: manual p. 17 and 29 */
const none=(c,s,d)=>{if(C.esp)return;if(s.mode=='old')return page(c,d<L?[{t:'Wait for'},{t:'IPv4'},{t:'192.168.'},{t:'AES67'},{t:'Address'},{t:'41.211'}]:[{t:'Matrix:'},{t:'Network:'},{t:'Clock:'},...['disconn.','no cable','unlocked'].map(t=>({t,c:'#f0202a'}))]);
 [['Intercom:','No conn. to Matrix'],['Intercom Mode:','Artist-1024'],['Media Port:','ETH1'],['Network:','Not OK'],['Address:','192.168.41.159']].forEach(([a,b],i)=>{txt(c,a,54,60+i*62,38,WH,'left',240);txt(c,b,320,60+i*62,38,WH,'left',330,i?500:700)});ico(c,'warn',695,90,90,'#d8232a');ico(c,'net',705,385,74)};
const draw=(c,W,H,s,d)=>{if(!s.k)s=def();c.save();c.setTransform(W/800,0,0,H/480,0,0);rect(c,0,0,800,480,'#040405');
 if(s.pw!='on'&&!V[s.view])none(c,s,d);else if(d==L&&V[s.view])panel(c,s);else if(C.esp&&s.view=='adr'){if(d==L-1)txt(c,'RIEDEL',400,240,60,WH,'center',300,700)}else if(s.mode=='old')old(c,s,d);else if(s.bank==2)mnca(c,s,d);else keys(c,s,d);c.restore()};
/* touch areas of display d: [x, y, w, h, action, name], 0..1 */
const hits=(s,d)=>{const r=[],q=(x,y,w,h,a,l)=>r.push([x/800,y/480,w/800,h/480,a,l]);if(s.pw!='on'&&!V[s.view]||s.view=='adr'&&d<L)return r;
 if(d==L&&V[s.view]){const v=V[s.view](s);v.rows.forEach(([a,t],j)=>{if(s.view=='conf'&&j<2){q(0,j*160,190,160,'talk:'+j,'Talk, '+t);q(450,j*160,190,160,'hear:'+j,'Listen, '+t);q(190,j*160,260,160,a,t)}else q(0,j*160,640,160,a,t.replace('|',' '))});v.side.forEach((o,j)=>Array.isArray(o)&&q(644,j*160,156,160,o[0],o[2]));
  if(s.view=='num'||s.view=='dial'){pad.forEach((k,i)=>(s.view=='dial'||k!='*'&&k!='#')&&q(10+i%4*150,125+Math.floor(i/4)*118,146,114,'dig:'+k,k));q(500,20,130,96,'del','Delete the last digit')}return r}
 for(let n=0;n<6;n++){const [x,y,w,h]=cell(n),i=d*6+n;q(x,y,w,h,s.mode=='old'||s.bank==2?'key:'+i:'tap:'+i,s.mode=='old'?(oldKey(i)[0]||'Empty key'):s.bank==2?'Key '+(i+1):KEYS[i][0]+', key '+(i+1))}return r};
/* one action. Changes s and returns what happened, in words */
const act=(s,a)=>{const [f,x]=a.split(':'),n=+x,ov=V[s.view],hide=()=>{s.view=null;s.row=0;s.drawer=null};
 if(f!='tap'&&f!='enc+'&&f!='enc-'&&f!='encp'&&f!='hold'&&f!='swipe')s.show=0;
 if(f=='key'){const d=Math.floor(n/6),c=n%6;s.sel=n;
  if(d==L&&ov){const v=ov(s);if(c>2){const q=v.side[c-3];return Array.isArray(q)?act(s,q[0]):'This key does nothing on this screen.'}if(s.view=='conf'||!v.rows[c])return'The manual gives no use for this key on this screen.';return act(s,v.rows[c][0])}
  if(s.view=='adr')return'Only the keys next to the arrows work on this screen.';if(s.pw!='on')return'There is no connection to a matrix, so the keys have no function.';if(s.mode=='old')return oldAct(s,n);if(s.bank==2)return mnAct(s,n);
  const o=slots(s).find(q=>q[0]==n);if(o)return'Touch the symbol on the display to use it.';
  const k=s.k[n]??={};if(k.lock)return'This key is locked by a Remote Key function, so nothing happens.';k.t=k.t?0:1;return k.t?`Key ${n+1} is on. A microphone shows at the top left. How long it stays on is set in Director.`:`Key ${n+1} is off.`}
 if(f=='tap'){const o=slots(s).find(q=>q[0]==n);if(o){const i=s.drawer,k=s.k[i]??={};if(o[1]=='beep'){k.bo=1;s.drawer=null;s.sel=i;return KEYS[i][0]+' gets a beep for as long as you touch the symbol.'}k.v=.5;k.m=0;s.drawer=null;s.sel=i;return KEYS[i][0]+' is back at normal volume and no longer muted.'}s.drawer=null;s.sel=n;s.show=1;return C.esp?'A bar appears for this key. Swipe left or right to change its volume.':'A bar appears for this key. Turn the red encoder or swipe to change its volume, press the encoder to mute it.'}
 if(f=='hold'){if(s.pw!='on')return'There is no connection to a matrix.';if(s.mode=='old')return act(s,'scr:oscroll');if(s.bank==2||ov)return'Go back to the keys of an intercom bank first.';s.show=0;s.drawer=s.sel;return'The drawer with extra functions is open. It closes after 3 seconds without a touch.'}
 if(f=='swipe'||f=='enc+'||f=='enc-'){const u=f=='swipe'?n:f=='enc+'?1:-1;
  if(f!='swipe'){if(s.view=='side'){s.val=Math.max(-72,Math.min(24,s.val+u));return`Sidetone volume ${s.val}. The range is -72 to +24.`}if(s.view=='osearch'){s.row=s.row?0:1;return'Search goes by the alphabet, C2 Port by the kind of function. Press to confirm.'}if(ov){const v=ov(s),c=v.all?.length||v.n;if(c&&s.view!='conf'){s.row=Math.max(0,Math.min(c-1,s.row+u));return'The encoder moves through the list.'}return'Turning has no function on this screen that the manual describes.'}}
  if(s.show){const k=s.k[s.sel]??={};k.v=Math.max(0,Math.min(1,(k.v??.5)+u*.1));k.m0=k.v<.01;if(k.m0)k.m=1;return k.m0?`${KEYS[s.sel][0]} is turned all the way down, which mutes it.`:`Volume of ${KEYS[s.sel][0]}. The bar goes away after 2 seconds.`}
  if(f=='swipe')return'Tap a key on the display first.';s.vol=Math.max(0,Math.min(24,s.vol+u));return`Main volume of the ${s.hs?'headset':'speaker'}. The lights around the encoder show it.`}
 if(f=='encp'){if(ov){const v=ov(s);if(s.view=='menu')return act(s,'pick:'+s.row);if(v.side.some(q=>q[0]=='ok'))return act(s,'ok');if(s.view=='lic')return act(s,'usb');return'Pressing has no function on this screen that the manual describes.'}if(s.view=='osearch'){const c=s.row;hide();return c?'Next you turn to a function of that kind, and press to choose it. The manual has no picture of that step.':'Next you choose the name letter by letter: turn to a letter, press to confirm. The manual has no picture of that step.'}if(s.show){const k=s.k[s.sel]??={};k.m=k.m?0:1;return k.m?`${KEYS[s.sel][0]} is muted. You can still change its volume.`:`${KEYS[s.sel][0]} is no longer muted.`}s.spk=s.spk?0:1;return s.spk?'The speaker is off. The lights around the encoder blink.':'The speaker is on again.'}
 if(f=='bankkey'){if(s.view=='banks'){hide();return'The key banks are closed.'}hide();s.view='banks';return'The right-hand display shows the key banks. Touch a name to switch.'}
 if(f=='bank'){if(s.mode=='old'&&n==2)s.mode='new';s.bank=n;s.mn={out:null,src:s.mn.src,pre:null};if(n==2)hide();return n==2?'MediorNet Control is active. Choose an output first: Vid-Out1 to Vid-out6.':BANK[n][0]+' is active. '+(s.mode=='new'?'Its color frames the displays.':'With Artist-32/64/128 there is no colored frame. The Shift-Page light tells you which bank is active.')}
 if(f=='arrow')return'The manual shows this arrow but does not say what it does.';
 if(f=='menukey'){hide();s.view='menu';return'Hold the Menu key for more than 1 second to open the settings. Its light comes on.'}
 if(f=='pick'){const m=MENU.filter(q=>!q[2]||s.mode=='old')[n];if(!m)return'';s.row=n;const g={Network:'media',Licensing:'lic'}[m[0]];if(m[0]=='Device Settings'){if(s.mode=='old')return'Brightness of the displays and the lights, 10 to 100 %. Sidetone is here only with Artist-1024. The manual has no picture of this screen.';s.view='side';s.val=s.side;s.row=0;return'Device Settings holds Brightness and Sidetone. This is Sidetone, the one the manual pictures.'}if(m[0]=='Service'){s.view='info';s.row=0;return'Service holds five entries. This is Device-Info, the one the manual pictures.'}if(g){s.view=g;s.row=g=='media'?1:0;return m[1]}return m[0]+': '+m[1]+' The manual has no picture of this screen.'}
 if(f=='back'){if(s.view=='menu'){hide();return'The settings are closed.'}const w={media:1,lic:4,usb:4,info:s.mode=='old'?6:5}[s.view]||0;s.view=s.view=='usb'?'lic':'menu';s.row=s.view=='menu'?w:0;return'One level back.'}
 if(f=='home'){hide();return'Back to the main view.'}
 if(f=='esc'){const v=s.view;hide();if(v=='side')s.view='menu';if(v=='inst')s.view='lic';return'Cancelled. Nothing has changed.'}
 if(f=='usb'){s.view='usb';return'Put a USB stick with the license file in the port next to the speaker.'}
 if(f=='stick'){s.view='inst';return'The panel has found a license file that fits its serial number. Touch the check mark to install it.'}
 if(f=='inst'){s.lic=1;s.view='lic';return'The license is active. You can take the USB stick out.'}
 if(f=='ok'){const v=s.view;if(v=='num'&&!s.got)return'Choose a function first.';if(v=='side')s.side=s.val;if(v=='ifb')s.src3=s.row;const nm=v=='list'?LIST[s.row].split('|').pop():v=='reply'?['RSP-1232','RSP-1216'][s.row]:s.got;hide();if(v=='side')s.view='menu';return v=='side'?'The sidetone volume is set.':v=='ifb'?'The IFB has its new source.':v=='conf'?'The conference is changed.':v=='reply'?nm+' is now at the top of the reply stack.':nm+' is chosen from the scroll list.'}
 if(f=='row'){if(s.view=='media'||s.view=='info'){s.row=n;return'This line shows '+(s.view=='media'?['the Ethernet port for the audio network','the address of that port','the network mask of that port'][n]:['the date','the firmware version','the serial number'][n])+'.'}s.row=n;return'Confirm with the green check mark, the key next to it, or the encoder.'}
 if(f=='mem'){const m=s.mem[n];m.on=m.on?0:1;return m.on?'This member is active.':'This member is off, but stays in the list.'}
 if(f=='talk'||f=='hear'){const m=s.mem[n],k=f=='talk'?'t':'l';m[k]=m[k]?0:1;return(k=='t'?'Talking':'Listening')+(m[k]?' is allowed for this member.':' is off for this member.')}
 if(f=='num'){s.view='num';s.num='';s.got='';return'Type the number of the function. Digits that you can use are bright.'}
 if(f=='list'){s.view='list';s.row=2;return'Swipe, turn the encoder or use the keys on the left to choose a function.'}
 if(f=='grid')return'This is the keypad.';
 if(f=='dig'){if(s.view=='dial'){if(s.num.length<12)s.num+=x;return'Touch the green phone to start the call.'}if(s.num.length<3){if(x!='0')return'No function starts with this number in the example. Only bright digits work.';s.num+='0';s.got='';return s.num.length==3?'The functions now show at their digits.':'Go on with the next digit.'}if(!PORTS[x])return'There is no function on this digit in the example.';s.got=PORTS[x];return s.got+' is chosen. Confirm with the green check mark.'}
 if(f=='del'){s.num=s.num.slice(0,-1);s.got='';return'The last digit is gone.'}
 if(f=='call'){const q=s.num;hide();return q?'The call to '+q+' starts.':'Type a number first.'}
 if(f=='adr'){s.adr=(s.adr-1+n+4)%4+1;return`Expansion panel ID ${s.adr}. The link starts by itself. You do not have to confirm.`}
 if(f=='hs'){s.hs=s.hs?0:1;return s.hs?'The headset is on. The panel microphone and speaker are off.':'The panel microphone and speaker are on. The headset is off.'}
 if(f=='sig'){hide();s.mode='new';if(s.bank==2)s.bank=0;s.pw='on';const v=s.k[s.sel]?.[x];s.k[s.sel]=v?{}:{[x]:1};return v?'The signal is gone.':{call:'Incoming call: the field is bright for as long as the call lasts.',t:'Outgoing call: a microphone at the top left.',m:'Muted: a red symbol at the top right.',mon:'Monitoring: an ear at the top right.',bi:'Someone sends you a beep.',bo:'You are sending a beep.',busy:'In use: the other panel is in a call.',lock:'Locked by a Remote Key function.',offl:'Offline: the other panel cannot be reached.'}[x]}
 if(f=='mode'){hide();s.k={};s.bank=s.bank==1?1:0;s.mode=x;s.pw='on';return x=='old'?'The display as it looks with an Artist-32, 64 or 128.':'The display as it looks with an Artist-1024.'}
 if(f=='pw'){hide();s.pw=x;return x=='on'?'The keys that are set in Director show as soon as the matrix is connected.':'What the displays show without a matrix connection.'}
 if(f=='take'){s.take=n;s.mn.pre=null;return n?'Take is on: a new route needs a press on TAKE. This is set in the web interface.':'Take is off: a new input switches straight away.'}
 if(f=='scr'){hide();s.pw='on';if(x[0]=='o'){s.mode='old';if(s.bank==2)s.bank=0;s.num='';if(x=='oifb'){s.ifb=null;s.src=[0,1]}}else s.mode='new';if(x!='main'){s.view=x;if(s.bank==2&&x!='banks')s.bank=0}else s.bank=0;s.num='';s.got='';s.mem=[{on:1,t:1,l:1},{on:1,t:1,l:1},{on:1}];if(x=='list')s.row=2;if(x=='menu')s.view='menu';if(x=='drawer'){s.view=null;s.sel=0;s.drawer=0}if(x=='media')s.row=1;if(x=='side')s.val=s.side;
  return{dial:'Type a number, then touch the green phone.',list:'Swipe, turn the encoder or use the keys on the left to choose.',num:'Type the number of the function.',conf:'Touch the microphone or the ear to allow or stop talking and listening. Touch the name to switch a member off.',ifb:'The source in use has a frame. Choose another one and confirm.',reply:'The last 20 calls. Choose who comes to the top.',oscroll:'Press the key next to SEARCH or DIAL.',odial:'Type the number of the function with the keys or on the display.',oifb:'The IFBs you can edit and the sources have red marks. Choose an IFB first.',main:'Tap a key.',drawer:'The drawer with extra functions is open.',banks:'Touch a name to switch.',menu:'Turn the encoder to move, press to open.',adr:'Choose the number of this expansion panel.',side:'Turn the encoder to change the sidetone, then confirm.',media:'The address of the audio network port, from the example in the manual.',lic:'The installed licenses. Choose Add License to put in a new one.',usb:'Put a USB stick with the license file in the port next to the speaker.',info:'Date, firmware version and serial number, from the example in the manual.',osearch:'Turn the encoder: Search or C2 Port. Press it to confirm.'}[x]||''}
 return''};
const oldAct=(s,n)=>{const v=s.view,d=Math.floor(n/6);
 if(v=='oscroll'){if(n==0){s.view='osearch';s.row=0;return'Turn the encoder: Search or C2 Port. Press it to confirm.'}if(n==1){s.view='odial';s.num='';return'Type the number of the function. Digits that you can use are green.'}if(n==2){s.view=null;return'Cancelled.'}return''}
 if(v=='odial'){if(n==2||n==1&&!s.num){s.view=null;return'Cancelled.'}if(n==1){s.num=s.num.slice(0,-1);return'CLR removes the last digit.'}const g=[0,,,1,4,7,2,5,8,3,6,9][n];if(g===undefined)return'';if(s.num.length<3){if(g)return'Only green digits work. In this example that is 0.';s.num+='0';return s.num.length==3?'The functions now show at their digits.':'Go on with the next digit.'}if(!PORTS[g])return'There is no function on this digit.';s.view=null;return PORTS[g]+' is now active on the scroll list key.'}
 if(v=='oifb'){if(n==0){s.view=null;return'Edit IFB is off.'}if(n==1||n==2){s.ifb=n-1;return IFBS[s.ifb]+' is chosen. Its source has green marks, the other sources red.'}if(n<6){if(s.ifb==null)return'Choose an IFB first.';s.src[s.ifb]=n-3;return SRC[n-3]+' is the new source. The marks go from red through yellow to green, on every panel that shows it.'}return''}
 if(v=='osearch')return'Use the encoder here.';
 if(!oldKey(n))return'This key is empty.';const k=s.k[n]??={};k.t=k.t?0:1;return k.t?oldKey(n)[0]+' is on. The dashes above the name change color.':oldKey(n)[0]+' is off.'};
const mnAct=(s,n)=>{const m=s.mn;if(m.out==null){if(n<6){m.out=n;m.pre=null;return VO[n]+' is chosen. The input in use is yellow. Now choose an input.'}return n==15||n==16||n==17||n==9+0&&0?'This key is empty.':'The manual shows this signal but has no picture of its inputs.'}
 if(n==17){if(!s.take){m.out=null;return'Back to the outputs.'}if(m.pre==null)return'Choose an input first.';m.src[m.out]=m.pre;const t=`${VI[m.pre]} now goes to ${VO[m.out]}.`;m.pre=null;m.out=null;return t}
 if(n==14&&s.take){m.pre=null;m.out=null;return'Cancelled. Back to the outputs.'}if(!VI[n])return'This key is empty.';if(s.take){m.pre=n;return VI[n]+' blinks. It switches when you press TAKE.'}m.src[m.out]=n;return`${VI[n]} now goes to ${VO[m.out]}. BACK returns to the outputs.`};
/* lights: which are on */
const led=s=>({mic:!s.hs,hs:!!s.hs,spk:!s.hs&&!s.spk,shift:s.mode=='old'?s.bank==1:s.view=='banks',menu:['menu','media','lic','usb','inst','info','side'].includes(s.view),ring:s.vol??14});
window.RSP={C,KEYS,BANK,def,draw,hits,act,led,L};
}
