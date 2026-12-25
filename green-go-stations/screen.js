/* Touchscreens and button lights of the Green-GO stations, drawn after the pictures in the online manual (sections The user interface, Functions, The channel Flexlist). One screen is 440 x 330 units = 44 x 33 mm. */
const ST0=(dev,x={})=>({dev,scr:'main',mode:'Listen',page:1,dgo:0,talk:{},call:{},cue:{},vox:0,iso:0,prof:1,held:-1,combo:'',vals:{},...x});
const STC={blue:'#366bb4',line:'#1f3fff',yel:'#fce91f',grn:'#34b44a',dgrn:'#0d7a17',red:'#f20618',pur:'#800c80',grey:'#7c7c7c'};
const STV=(S,p,d)=>S.vals[p]??d,STF=(S,i,pg=S.page)=>{const d=STDEF(S.dev);return S.vals[`Device/Buttons/${S.dev=='wpx'?'':'Page '+pg+'/'}Button ${i+1}`]??(pg==1?d[i]:'')};
const STCH=(S,k)=>'User/Channels/CH '+k+'/',STNAME=(S,k)=>{const a=S.vals[STCH(S,k)+'Assign']??(S.dev=='wpx'?WPNAMES:STNAMES)[k-1];return a&&a!='None'?a:''};
const STAU=S=>S.dev=='wpx'?'Audio/':`Audio/Audio Profile ${S.prof}/`;
/* level functions: label on the screen (from the pictures), menu line, default, highest value */
const STLV=S=>({'Side Tone':['Sidetone',STAU(S)+'Sidetone','0 dB',0],'Emergency Level':['Emc','User/Special Channels/Emergency/Level','0 dB',12],'Announcement Level':['Ann','User/Special Channels/Announce/Level','0 dB',12],'Program Audio Level':['Pgm','User/Special Channels/Program Audio/Level','0 dB',12],'Direct Level':['Drct','User/Special Channels/Direct/Level','0 dB',12],'Line Out Level':['Line Out',STAU(S)+'Line Out Level','Mute',0],'Speaker Level':['Speaker',STAU(S)+'Speaker Level','0 dB',0],'Headset Level':['Headset',STAU(S)+'Headset Level','0 dB',0],'Main Level':['Main',STAU(S)+'Main Level','0 dB',12]});
const STANS=S=>{const m=S.vals['User/Settings/Reply Mode'];return m!='Disabled'&&S.lastvox&&(S.vox||S.after)?S.lastvox:0};
const STUSER=S=>{const u=S.vals['User/Select User'];return u&&u!='None'?u:'ShowCall'};
/* light of a button */
const STLED=(S,i)=>{const f=STF(S,i),B='#366bb4';if(S.combo)return i%2?'#dfe6ee':B;const k=/^Channel (\d+)$/.exec(f);
 if(k){const n=k[1];if(S.cue[n])return S.cue[n]==1?STC.red:STC.grn;if(S.call[n])return STC.red;if(S.talk[n])return STC.dgrn;if(S.vox&&S.vox==n&&S.vals[STCH(S,n)+'Listen']!='Muted')return STC.yel;return B}
 return {'Listen/Call Mode':S.mode=='Listen'?STC.yel:S.mode=='Call'?STC.red:B,'Listen Mode':S.mode=='Listen'?STC.yel:B,'Call Mode':S.mode=='Call'?STC.red:B,'Cue Mode':S.mode=='Cue'?STC.grn:B,Isolate:S.iso?STC.yel:B,'Mic Kill':S.held==i?STC.red:B,'Cue Cancel':S.held==i?STC.red:B,'Answer/Reply':S.ans?STC.dgrn:B}[f]||B};
function stCell(c,S,i,x,y){const f=STF(S,i),F=(t,X,Y,s,col='#fff',al='left',w=500,max)=>{c.fillStyle=col;c.font=`${w} ${s}px Roboto,Arial,Helvetica,sans-serif`;c.textAlign=al;c.textBaseline='alphabetic';max?c.fillText(t,x+X,y+Y,max):c.fillText(t,x+X,y+Y)},R=(X,Y,w,h,col)=>{c.fillStyle=col;c.fillRect(x+X,y+Y,w,h)};
 const L=i%6<3?6:8,W=206;c.save();c.beginPath();c.rect(x+3,y+3,214,104);c.clip();
 const box=(X,w,col,fill)=>{c.beginPath();const r=9,a=x+X,b=y+9,h=92;c.moveTo(a+r,b);c.arcTo(a+w,b,a+w,b+h,r);c.arcTo(a+w,b+h,a,b+h,r);c.arcTo(a,b+h,a,b,r);c.arcTo(a,b,a+w,b,r);c.closePath();if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=9;c.stroke()}};
 if(S.wset&&i==5){box(L+4,W-8,'#fff');F('Setup Menu',110,68,33,'#fff','center',700);c.restore();return}
 const btn=(t,col,on,tc)=>{on?box(L,W,col,1):box(L+4,W-8,col);F(t,110,68,38,tc||(on?'#0b0b0b':'#fff'),'center',500,W-24)};
 const bar=(X,v,hi,mut,big)=>{const n=v=='Mute'?-40:parseInt(v),w=74*Math.max(0,Math.min(1,(n+40)/40));if(mut){c.strokeStyle=STC.grn;c.lineWidth=3;c.strokeRect(x+X+1,y+28,72,14);return}R(X,27,w,16,STC.grn);if(n>0)R(X+74-20*n/12,27,20*n/12,16,STC.red);R(X+Math.max(2,w)-1,26,4,18,'#fff')};
 const k=/^Channel (\d+)$/.exec(f);
 if(k){const n=+k[1],nm=STNAME(S,n),v=S.vals[STCH(S,n)+'Level']||'0 dB',mu=S.vals[STCH(S,n)+'Listen']=='Muted'||(S.iso&&Object.values(S.talk).some(Boolean)&&!S.talk[n]);
  const bg=S.cue[n]?(S.cue[n]==1?STC.red:STC.grn):S.call[n]?STC.red:'';if(bg)R(L,9,W,92,bg);if(nm)R(L,8,W,14,nm=='Announce'?STC.pur:STC.yel);
  F(n,18,47,26,bg?'#1b1b1b':STC.yel);if(nm){if(!bg)F('X',74,43,20,STC.red);bar(94,v,12,mu)}F(nm||'---',20,89,41,bg?'#1b1b1b':mu?STC.grey:'#fff','left',400,190)}
 else if(STLV(S)[f]){const [t,p,d]=STLV(S)[f],v=S.vals[p]??d;F('VOL',20,47,20,STC.yel,'left',700);if(v=='Mute')F('MUTED',78,48,30,STC.red);else bar(82,v);F(t,20,89,41,v=='Mute'?'#555':'#fff','left',400,190)}
 else if(f=='Isolate')btn('Isolate',STC.yel,S.iso);
 else if(f=='Answer/Reply'){const a=STANS(S);if(a){box(L,W,STC.yel,1);F('Reply Chan',110,48,33,'#0b0b0b','center');F(a+' '+STNAME(S,a),110,84,33,'#0b0b0b','center')}else btn(STUSER(S),'#2d43ad',0,'#8b8b8b')}
 else if(f=='Listen/Call Mode'){const h=100;S.mode=='Listen'?box(L,h,STC.yel,1):box(L+4,h-10,STC.yel);F('Listen',L+50,64,25,S.mode=='Listen'?'#000':'#fff','center',600);S.mode=='Call'?box(L+h+6,h,STC.red,1):box(L+h+10,h-10,STC.red);F('Call',L+h+55,65,28,S.mode=='Call'?'#000':'#fff','center',600)}
 else if(f=='Listen Mode')btn('Listen',STC.yel,S.mode=='Listen');else if(f=='Call Mode')btn('Call',STC.red,S.mode=='Call');
 else if(f=='Cue Mode')btn(S.dgo?'Direct Go':'Cue GO',STC.grn,S.mode=='Cue');
 else if(f=='Mic Kill')btn('Mic Kill',STC.red,S.held==i);else if(f=='Cough Mute')btn('Cough','#1f3fff',S.held==i);
 else if(f=='Cue Cancel'){box(L+4,W-8,STC.red);F('Clear',110,51,29,'#fff','center');F('Cues',110,83,29,'#fff','center')}
 else if(f=='Audio Profile Select'){F(S.prof,20,47,26,STC.yel);F(S.vals[STAU(S)+'Source']||'Headset',20,89,41,'#fff','left',400,190)}
 c.restore()}
/* one touchscreen: n = 0, 1, 2 (screen A, B, C) */
function stScreen(c,W,H,S,n){c.save();c.scale(W/440,H/330);c.fillStyle='#010101';c.fillRect(0,0,440,330);const last=S.dev=='wpx'?0:2;
 const list=(title,rows,sel)=>{c.textBaseline='alphabetic';c.fillStyle='#fff';c.font='400 32px Roboto,Arial,Helvetica,sans-serif';c.textAlign='center';const w=Math.min(330,c.measureText(title).width);c.fillText(title,220,41,330);const a=220-w/2-10;for(const y of [18,40]){c.fillRect(8,y,a-8,2.5);c.fillRect(440-a,y,a-8,2.5)}
  const top=Math.max(0,Math.min(sel-3,rows.length-6));rows.slice(top,top+6).forEach((t,i)=>{const y=58+i*44;if(top+i==sel){c.fillStyle='#fff';c.fillRect(8,y,424,42)}c.fillStyle=top+i==sel?'#1b1b1b':'#fff';c.textAlign='left';c.fillText(t,24,y+33,400)})};
 if(n==last&&(S.scr=='menu'||S.scr=='flex'||S.scr=='pick')&&S.list){list(S.list.title,S.list.rows,S.list.sel);c.restore();return}
 for(let i=0;i<6;i++)stCell(c,S,n*6+i,i<3?0:220,(i%3)*110);
 c.fillStyle=STC.line;c.fillRect(216.5,6,7,318);c.fillRect(6,106.5,428,7);c.fillRect(6,216.5,428,7);
 c.restore()}
/* screens of the extensions: only what the maker's photo shows */
const STX=[[['LightOp 1',33],['LightOp 2',34],['LightOp 3',35],['Light 1',36],['Light 2',37],['Light 3',38]],[['Follow 1',39],['Follow 2',40],['Follow 3',41],['Follow 4',42],['Follow 5',43],['Follow',44]],[['',45],['Stage',46],['',47],['',48],['',49],['',50]],[['',51],['',52],['',53],['',54],['',55],['Announce',56]]];
function stExt(c,W,H,n){c.save();c.scale(W/440,H/330);c.fillStyle='#010101';c.fillRect(0,0,440,330);STX[n].forEach(([t,k],i)=>{const x=i<3?0:220,y=(i%3)*110;c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle='#d6e01f';c.font='500 27px Roboto,Arial,sans-serif';c.fillText('ch '+k,x+16,y+38);if(t)c.fillRect(x+110,y+20,60,17);c.fillStyle='#fff';c.font='400 40px Roboto,Arial,sans-serif';c.fillText(t||'-',x+14,y+85,196)});c.fillStyle='#2b3fd0';c.fillRect(217.5,6,5,318);c.fillRect(6,107.5,428,5);c.fillRect(6,217.5,428,5);c.restore()}
