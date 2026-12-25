/* Display of the Green-GO beltpacks, drawn after the pictures in the online manual (sections UI modes, Status screen, Extended channel view, The channel Flexlist, DECT). 528 x 352 units = 96 x 64 dots. */
const BPNAMES=['Show','Sound','Light','Stage'],BPLV=v=>v=='Mute'?-40:parseInt(v||'0');
const BPCOL={bg:'#010101',fg:'#ffffff',yel:'#fcea21',grn:'#0d8136',red:'#e31e24',num:'#f18619',line:'#2b4b9b',sel:'#f28f1c',selT:'#ffffff',bat:'#43ad4c',pop:'#1d1d1b',popT:'#fff'},BPMONO={bg:'#c5d3e8',fg:'#1d1d1b',yel:'#1d1d1b',grn:'#1d1d1b',red:'#1d1d1b',num:'#1d1d1b',line:'#2b4b9b',sel:'#1d1d1b',selT:'#ffffff',bat:'#1d1d1b',pop:'#1d1d1b',popT:'#fff'};
const BP0=(dev,x={})=>({dev,scr:'main',talk:[0,0,0,0],call:[0,0,0,0],vox:0,hold:0,cur:0,vals:{},...x});
const BPVAL=(S,i,k)=>S.vals[`User/Channels/CH ${i+1}/${k}`],BPNAME=(S,i)=>{const a=BPVAL(S,i,'Assign')??BPNAMES[i];return a&&a!='None'?a:''};
const BPMODE=S=>+(S.vals['Device/UI Mode']||'2')[0]||2;
function bpDraw(c,W,H,S,menu){const mono=/sp$/.test(S.dev),C=mono?BPMONO:BPCOL,q=W/528;c.save();c.scale(q,H/352);const F=(t,x,y,s,f=C.fg,al='left',max)=>{c.fillStyle=f;c.font=`700 ${s}px Arial,Helvetica,sans-serif`;c.textAlign=al;c.textBaseline='alphabetic';max?c.fillText(t,x,y,max):c.fillText(t,x,y)},R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const clip=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()};
 R(0,0,528,352,C.bg);
 const bar=(x,y,i)=>{const mu=BPVAL(S,i,'Listen')=='Muted',l=BPLV(BPVAL(S,i,'Level')),w=Math.max(4,110*(l+40)/40);if(mu){c.strokeStyle=C.grn;c.lineWidth=5;c.strokeRect(x+2,y+2,w-4,29)}else{R(x,y,w,33,C.grn);R(x+w,y-1,4,35,'#fff')}};
 const list=(title,rows,sel)=>{c.font='700 56px Arial,Helvetica,sans-serif';const tw=Math.min(400,c.measureText(title).width);F(title,264,58,56,C.fg,'center',400);const a=264-tw/2-18;for(const y of [27,52]){R(4,y,a-4,4,C.fg);R(528-a,y,a-4,4,C.fg)}const top=Math.max(0,Math.min(sel-1,rows.length-4));clip(0,74,528,278,()=>rows.slice(top,top+4).forEach((t,i)=>{const on=top+i==sel,y=76+i*72;if(on)R(0,y,528,68,C.sel);F(t,20,y+53,54,on?C.selT:C.fg)}))};
 const main=()=>{const m=BPMODE(S);if(m==2){for(let r=0;r<2;r++){const y=r*179;R(5,y+5,518,20,C.yel);R(0,y+40,18,133,C.grn);R(510,y+40,18,133,C.red);F(BPNAME(S,r),40,y+94,58);F(r+1,32,y+157,40,C.num);bar(102,y+123,r)}R(0,173,528,6,C.line)}
  else{const P=[0,2,1,3],ord=[0,1,2,3];for(const i of ord.slice(0,m)){const x=i>1?268:0,y=(i%2)*179;R(x+5,y+5,247,20,C.yel);clip(x,y,258,178,()=>F(BPNAME(S,i),x+10,y+94,58));F(i+1,x+10,y+157,40,C.num);bar(x+82,y+123,i)}if(m==3){F('Extend',282,273,54);F('Chan',282,341,54)}R(261,0,5,352,C.line);R(0,173,528,6,C.line)}};
 if(S.scr=='main'||S.scr=='off'){main();
  if(S.scr=='off'){R(54,16,420,322,'#fff');R(60,22,408,310,C.pop);F('Confirm',264,100,62,C.popT,'center');F('Power Off',264,184,62,C.popT,'center');F('>>>',440,266,58,C.popT,'right');R(60,290,328,42,'#fff')}}
 if(S.scr=='status'){const w=/^w/.test(S.dev);if(w){c.strokeStyle=C.fg;c.lineWidth=4;c.strokeRect(22,22,172,64);R(196,42,10,24,C.fg);for(let i=0;i<5;i++)R(30+i*32,29,26,50,C.bat);R(442,22,4,64,C.fg);R(430,30,28,4,C.fg);R(430,42,28,4,C.fg);R(434,54,20,4,C.fg);for(let i=0;i<5;i++)R(472+i*5.2,22+i*14,30-i*5.2,10,C.bat)}
  R(0,114,528,5,mono?C.fg:C.line);R(0,232,528,5,mono?C.fg:C.line);const act=S.vox?'> 1 '+BPNAME(S,0):S.vals['User/Select User']&&S.vals['User/Select User']!='None'?S.vals['User/Select User']:'Username';F(act,26,198,60);if((S.vals['Device/Extended']||'Enabled')=='Enabled')F('Extended',504,316,60,C.fg,'right')}
 if(S.scr=='ext'){R(0,0,25,172,C.grn);R(0,180,25,172,C.yel);R(503,0,25,172,C.red);const i=S.cur,row=(k,y,s,nc)=>{if(k<0||k>31)return;F(k+1,58,y,s,nc);F(BPNAME(S,k),152,y,s)};row(i-1,58,56,C.fg);row(i,142,72,C.yel);bar(152,172,i);row(i+1,270,56,C.fg);F('Exit',480,332,58,C.fg,'right')}
 if(S.scr=='flex')list('Flex Channel '+(S.flexCh+1),['Cancel','1 ShowCall','2 Sound','3 Light'],S.fsel||0);
 if(S.scr=='menu'&&S.list)list(S.list.title,S.list.rows,S.list.sel);
 c.restore()}
function bpLeds(S){const o=[0,0,0,0],m=BPMODE(S),ch=S.scr=='ext'?[S.cur,S.cur,S.cur,S.cur]:m==2?[0,1,0,1]:[0,1,2,3],T=S.scr=='ext'?[S.xt,S.xt,S.xt,S.xt]:ch.map(i=>S.talk[i]);return ch.map((i,k)=>{if(S.scr!='ext'&&m==3&&k==3)return '#2f62d8';if(S.call[i]&&S.scr!='ext')return '#ff3127';if(T[k])return '#28d45a';if(S.vox&&i==0)return '#ffe22e';return '#2f62d8'})}
