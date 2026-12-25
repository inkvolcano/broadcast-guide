/* Displays of the Tempest units, drawn after the pictures in Pliant's manuals (BaseStation: PDF pages 17, 19 and 56; BeltStation: page 25; MasterBelt: pages 9 to 11).
   Only screens with a picture are drawn. For the menus there is no picture, so the display then stays empty. */
const TMP=(()=>{
 const F='"Courier New",Courier,"Liberation Mono",monospace';
 const sig=(c,x,y)=>{c.fillRect(x,y,7,1);c.fillRect(x+1,y+2,5,1);c.fillRect(x+3,y,1,10);c.fillRect(x+3,y+9,3,1)};
 const bell=(c,x,y)=>{c.lineWidth=1;c.beginPath();c.moveTo(x,y+7);c.lineTo(x+1.6,y+5.4);c.lineTo(x+1.8,y+2.8);c.quadraticCurveTo(x+4,y-.4,x+6.2,y+2.8);c.lineTo(x+6.4,y+5.4);c.lineTo(x+8,y+7);c.closePath();c.stroke();c.fillRect(x+3.2,y+8,1.8,1.2);c.fillRect(x+3.6,y-.6,.9,1.4)};
 const bat=(c,x,y,w,n)=>{c.lineWidth=.9;c.strokeRect(x+.5,y+.5,w,8);c.fillRect(x+w+1,y+2.6,1.5,4);for(let i=0;i<n;i++)c.fillRect(x+2+i*(w-3)/5,y+2,(w-3)/5+.2,5);for(let i=0;i<n-1;i++){c.save();c.globalCompositeOperation='destination-over';c.restore()}};
 const bars=(c,x,y,n,s=1)=>{for(let i=0;i<n;i++){const h=(1.4+i*.95)*s;c.fillRect(x+i*2.35*s,y+10*s-h,1.6*s,h)}};
 const T=(c,t,x,y,h,a='left',w=700)=>{c.font=`${w} ${h}px ${F}`;c.textAlign=a;c.textBaseline='middle';c.fillText(t,x,y)};
 function open(c,w,h,vw,vh){c.setTransform(1,0,0,1,0,0);return[w/vw,h/vh]}
 /* 240 x 64: s.pwr, s.scr 'op' | 'lev' | 'menu', s.name, s.sync, s.m, s.td, s.rt, s.slots:[{n,talk:[],lis:[],x}] */
 const D1={pwr:1,scr:'op',name:'Tempest Base',sync:'Int',slots:['FLMGR1','FLMGR2','LIGHTS','STGMG1','STGMG2'].map(n=>({n,talk:'',lis:''}))};
 function base(c,w,h,s){s={...D1,...s};const [sx,sy]=open(c,w,h,266,74);c.fillStyle=s.pwr?'#7cc4c0':'#5f7f78';c.fillRect(0,0,w,h);if(!s.pwr)return;c.setTransform(sx,0,0,sy,13*sx,4.5*sy);const ink='#3a36b4';c.fillStyle=c.strokeStyle=ink;
  if(s.scr=='op'){c.fillRect(0,0,240,10);c.fillStyle='#a9d8e2';T(c,'BASE: '+s.name,7,5.4,9.4);T(c,s.sync,200,5.4,9.4);if(s.td)T(c,'TDESK',137,5.4,9.4);if(s.m)T(c,'M',184,5.4,9.4);c.fillStyle=ink;
   s.slots.forEach((q,i)=>{const x=i*48;if(!q)return;'ABCD'.split('').forEach((l,j)=>{const lx=x+6+j*11.2,t=q.talk.includes(l);if(t){c.fillRect(lx-4.6,14,9.2,11)}else if(q.lis.includes(l)){c.lineWidth=.9;c.strokeRect(lx-4.4,14.4,8.8,10.2)}c.fillStyle=t?'#a9d8e2':ink;T(c,l,lx,20,10,'center');c.fillStyle=ink});
    bat(c,x+1,28,25,5);bell(c,x+32,28.4);sig(c,x+3,41);bars(c,x+11.5,41,10);c.fillStyle='#69b4c8';c.fillRect(x+4,53.5,38,10.5);c.fillStyle=ink;T(c,q.n,x+23,59.2,10,'center')})}
  else if(s.scr=='lev'){for(const [x,m,a] of [[6,'2',['-4.5','-1.5']],[126,'4',['-9.0','+3.0']]])['A','B'].forEach((l,i)=>{const y=i*22+4;T(c,l+m,x,y+12,10.5,'left',400);['IN','OUT'].forEach((t,j)=>{const yy=y+6+j*11;if(m=='2'){c.fillRect(x+13,yy-5,j?20:13,10);c.fillStyle='#7cc4c0'}T(c,t,x+13.5,yy+.5,10.5,'left',400);c.fillStyle=ink;T(c,a[j],x+71,yy+.5,10.5,'right',400);c.globalAlpha=.35;c.fillRect(x+73,yy-5,23,10);c.globalAlpha=1})})}}
 /* 102 x 80 */
 const D2={pwr:1,scr:'op',base:'Tempest Base',name:'Light1',ch:['A','C'],talk:'AC',time:'9:00',four:1};
 function belt(c,w,h,s,d=D2){s={...d,...s};const [sx,sy]=open(c,w,h,110,86);c.fillStyle=s.pwr?(s.dim?'#42603e':d.bg||'#17b559'):'#26382b';c.fillRect(0,0,w,h);if(!s.pwr)return;if(s.scr=='menu')return;c.setTransform(sx,0,0,sy,4*sx,3*sy);const ink='#0c2413';c.fillStyle=c.strokeStyle=ink;
  if(d.mb&&s.scr!='tele'){T(c,s.mode||'NORM',1,6,9.5);bell(c,41,1);bat(c,53,1,23,4);T(c,s.time,80,6,9.5);T(c,s.name,51,23,10,'center');for(let i=0;i<5;i++){const on=i<s.n,x=14+i*18;if(on)c.fillRect(x-6,30,12,11);c.fillStyle=on?'#6fae3e':ink;T(c,String(i+1),x,36,10,'center');c.fillStyle=ink}}
  else{sig(c,1,1);bars(c,9,1,10);c.fillRect(1,12.4,33,1);bell(c,41,1);bat(c,53,1,24,5);if(!d.mb)T(c,s.time,81,6,9.5);if(d.mb){T(c,'Stage Mgr',51,25,10.5,'center');T(c,'Slot: 2',51,38,10.5,'center')}else{T(c,s.base,51,25,10.5,'center');T(c,s.name,51,38,10.5,'center')}}
  const L=s.four?['A','B','C','D']:['A','B'],X=s.four?[14,38,62,86]:[36,64],on=d.mb&&s.scr=='tele'?['A']:s.ch;L.forEach((l,i)=>{const o=on.includes(l);if(o){const x=X[i]-7,y=48,r=3;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+14,y,x+14,y+14,r);c.arcTo(x+14,y+14,x,y+14,r);c.arcTo(x,y+14,x,y,r);c.arcTo(x,y,x+14,y,r);c.fill()}c.fillStyle=o?(d.bg||'#17b559'):ink;T(c,l,X[i],55.6,12.5,'center');c.fillStyle=ink});
  const tk=d.mb&&s.scr=='tele'?'A':s.talk,l=s.four?tk.includes('A')||tk.includes('B'):tk.includes('A'),r=s.four?tk.includes('C')||tk.includes('D'):tk.includes('B');if(l)T(c,'TALK',0,74,9.5);if(r)T(c,'TALK',102,74,9.5,'right')}
 const D3={pwr:1,scr:'op',name:'Master Station',ch:['A','B'],talk:'AB',time:'5:45',n:2,mode:'NORM',mb:1,bg:'#6fae3e'};
 return {base,belt:(c,w,h,s)=>belt(c,w,h,s,D2),mast:(c,w,h,s)=>belt(c,w,h,s,D3)}})();
