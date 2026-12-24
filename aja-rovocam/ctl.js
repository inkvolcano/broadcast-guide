// RovoControl simulator without a page: the state of the window and up to two cameras, and the camera picture.
const RSTART=()=>({ae:0,mode:'M',iris:3,shut:0,gain:0,af:0,focus:462,z:.0816,zs:3,ztype:2,stab:0,nrtype:0,nr:3,wb:4,push:null,rg:206,bg:156,bars:0,bl:0,ir:0,osd:0,vf:0,hf:0,mute:0,sf:0,sae:0,sfp:[.5,.5],sap:[.5,.5],gam:0,off:0,pat:256,fmt:5,cs:1,ld:0,eon:0,x:0,y:0});
const RZ=[[0,1],[.0816,1.3],[.52,12],[.62,20],[1,144]];
class RovoSim{
 constructor(){this.tab='cam';this.sub='features';this.ptype=2;this.ps={0:{},1:{}};this.last={0:0,1:0,2:0};this.cams=[this.mk('Cam1',0)];this.cur=0;this.light=0;this.pow=1;this.lamp=0;this.zoomv=0;this.wt=0;this.say='Click a control to read what it does.';this.ev={};this.menu=null;this.plate=0;this.busy=0}
 mk(name,slot){const c={on:1,name,slot,s:RSTART(),pf:null,pc:null,pl:null,cp:{}};c.def=RSTART();return c}
 get c(){return this.cams[this.cur]}get s(){return this.c.s}
 zx(v=this.s.z){for(let i=1;i<RZ.length;i++)if(v<=RZ[i][0]+1e-9){const [a,x]=RZ[i-1],[b,y]=RZ[i];return Math.exp(Math.log(x)+(Math.log(y)-Math.log(x))*(v-a)/(b-a))}return 144}
 zmax(s=this.s){return s.ld?.52:[.52,.62,1][s.ztype]}
 uhd(s=this.s){return s.fmt<2}
 ztext(){const z=this.zx();return (z<10?z.toFixed(1):Math.round(z))+'x'}
 // exposure that AUTO finds: four combinations that the pictures in the manual show
 auto(){return [['f2.0',0,'1/60'],['f2.4',0,'1/90'],['f1.8',6,'1/60'],['f1.8',24,'1/90']][this.light]}
 exp(){const s=this.s;if(s.ae)return this.auto();return [RV.iris[s.iris][0],s.gain,RV.shut[s.shut]]}
 evOf([f,g,t]){return f=='closed'?-12:2*Math.log2(1.8/+f.slice(1))+g/6-(t=='1/90'?.585:0)}
 expo(){const s=this.s,L=-this.evOf(this.auto());let e=this.evOf(this.exp())+L;if(s.ae){if(s.sae){const [x,y]=s.sap;e+=x>.62&&y<.55?-1.3:x<.3&&y>.5?1:0}if(s.bl)e+=.8}
  else if(s.mode=='A')e=s.iris?0:-12;else if(s.mode=='S')e=0;return e}
 foc(){const s=this.s;if(!s.af)return s.focus;return s.sf&&s.sfp[0]>.55?1500:462}
 item(i){const o=RI[i];if(o)this.say=o.n+'. '+o.what;this.it=i}
 msg(t){this.say=t}
 need(i){const c=this.c,s=this.s;if(!c.on&&i!='power'&&i!='cams')return 'The camera is off. Switch it on with the power button at the top right.';
  if(i=='iris'&&(s.ae||s.mode=='S'))return s.ae?'AUTO is on, so the camera sets the lens opening. Switch AUTO off first.':'In S the camera sets the lens opening. Choose A, M or B.';
  if(i=='shut'&&(s.ae||'AB'.includes(s.mode)))return s.ae?'AUTO is on, so the camera sets the shutter speed. Switch AUTO off first.':'Here the camera sets the shutter speed. Choose S or M.';
  if(i=='gain'&&(s.ae||s.mode!='M'))return 'The gain only works when AUTO is off and M is chosen.';
  if(i=='aemode'&&s.ae)return 'Switch AUTO off first. Then A, S, M and B work.';
  if((i=='focus'||i=='push')&&s.af)return 'AUTO focus is on. Switch it off to focus by hand.';
  if(i=='eon'&&!this.uhd())return 'ePTZ only works with an UltraHD format. Choose one in Settings, Output, and press Apply.';
  if(['region','arrows','xy'].includes(i)&&!s.eon)return 'Switch ePTZ on first.';
  if((i=='rg'||i=='bgn')&&s.wb!=6)return 'Choose Manual white balance (M) first.';
  if(i=='wbset'&&s.wb!=3)return 'Choose One Push White Balance first.';
  if(i=='bl'&&!s.ae)return 'Back Light only works when AUTO aperture is on.';
  if(i=='sf'&&!s.af)return 'Spot Focus only works when AUTO focus is on.';
  if(i=='sae'&&!s.ae)return 'Spot AE only works when AUTO aperture is on.';
  if(i=='pat'&&s.gam!=2)return 'Pattern only works with 512 Pattern.';
  if(i=='stab'&&s.ld)return 'Low Delay Mode is on, so the image stabilizer is off.';return ''}
 // i = item, v = value
 set(i,v){const c=this.c,s=this.s,cl=(x,a,b)=>Math.max(a,Math.min(b,x));if(!RI[i])return;this.menu=null;const n=this.need(i);if(n){this.item(i);this.say=n;return}
  this.item(i);this.ev[i]=1;
  if(i=='tabs'){this.tab=v;return}
  if(i=='power'){c.on=c.on?0:1;this.zoomv=0;if(c.on){c.s={...c.s,...this.pick(c.def),push:null,mute:0,bars:0};c.pf=null;c.s.z=Math.min(c.s.z,this.zmax())}return}
  if(i=='aeauto')s.ae=s.ae?0:1;if(i=='aeauto'&&!s.ae){const a=this.auto();s.iris=RV.iris.findIndex(q=>q[0]==a[0]);s.gain=a[1];s.shut=RV.shut.indexOf(a[2]);s.sae=0;s.bl=0}
  if(i=='aemode')s.mode=v;if(i=='iris')s.iris=cl(+v,0,4);if(i=='shut')s.shut=+v;if(i=='gain')s.gain=cl(Math.round(v/3)*3,0,33);
  if(i=='afauto'){s.af=s.af?0:1;if(!s.af){s.focus=462;s.sf=0}}if(i=='focus')s.focus=cl(Math.round(v),10,1500);if(i=='push'){s.focus=462;this.say='The camera focused once. You can go on by hand.'}
  if(i=='zoom'){this.zoomv=0;s.z=cl(+v,0,this.zmax())}
  if(i=='zwt')this.zoomv=Math.sign(this.zoomv)==Math.sign(v)?0:v*s.zs;if(i=='zspeed'){this.zoomv=+v;if(+v)s.zs=Math.abs(v)}
  if(i=='ztype'){s.ztype=+v;s.z=Math.min(s.z,this.zmax())}if(i=='stab')s.stab=s.stab?0:1;
  if(i=='ptype')this.ptype=+v;if(i=='preset')this.preset(...String(v).split(','));
  if(i=='cams'){if(this.cams[v]){this.cur=+v;this.zoomv=0}}
  if(i=='eon'){s.eon=s.eon?0:1}if(i=='region'){s.x=cl(Math.round(v[0]),-960,960);s.y=cl(Math.round(v[1]),-540,540)}if(i=='arrows'){if(!v)s.x=s.y=0;else{s.x=cl(s.x+v[0]*4,-960,960);s.y=cl(s.y+v[1]*4,-540,540)}}if(i=='xy'){s[v[0]]=cl(Math.round(+v[1]||0),v[0]=='x'?-960:-540,v[0]=='x'?960:540)}
  if(i=='nrtype')s.nrtype=+v;if(i=='nr')s.nr=cl(Math.round(v),0,5);if(i=='wb')s.wb=+v;
  if(i=='wbset'){if(this.zx()*(s.eon?2:1)<1.75)this.say='The white card must fill more than half of the picture. Zoom in on it first.';else{s.push=this.lamp;this.say='White balance measured on the white card.';this.ev.pushok=1}}
  if(i=='rg')s.rg=cl(Math.round(v),0,255);if(i=='bgn')s.bg=cl(Math.round(v),0,255);if(i=='bars')s.bars=+v;
  for(const k of ['bl','ir','osd','vf','hf','mute','sf','sae'])if(i==k)s[k]=s[k]?0:1;
  if(i=='osd'&&s.osd)this.say+=' The manual does not show what the text looks like, so it is not drawn here.';
  if(i=='sfpos')s.sfp=v;if(i=='gam')s.gam=+v;if(i=='off')s.off=cl(Math.round(v),-64,64);if(i=='pat')s.pat=cl(Math.round(v),1,512);
  if(i=='fmt'){c.pf=+v;this.say='Press Apply to use this format.'}if(i=='cs')c.pc=+v;if(i=='ld')c.pl=+v;
  if(i=='apply')this.apply();if(i=='name')c.name=String(v).slice(0,12);if(i=='slot'){const o=this.cams.find(q=>q!=c&&q.slot==+v);if(o)o.slot=c.slot;c.slot=+v}
  if(i=='setdef')c.def={...s};if(i=='recdef')this.rec(c.def);if(i=='facdef')this.rec(RSTART());
  if(i=='lensinit')this.ev.lens=1}
 pick(d){const o={...d};for(const k of ['zs','mute','bars','fmt','cs','ld','eon','x','y','push'])delete o[k];return o}
 rec(d){Object.assign(this.s,this.pick(d));this.s.z=Math.min(this.s.z,this.zmax())}
 apply(){const c=this.c,s=this.s,f=c.pf!=null&&c.pf!=s.fmt;if(c.pf!=null)s.fmt=c.pf;if(c.pc!=null)s.cs=c.pc;if(c.pl!=null)s.ld=c.pl;c.pf=c.pc=c.pl=null;if(!this.uhd())s.eon=0;if(s.ld){s.stab=0}if(f)this.rec(c.def);s.z=Math.min(s.z,this.zmax());this.say=f?'New format. After a change of format the camera goes back to its saved default settings.':'The settings are used.'}
 spot(i,x,y){const s=this.s,k=i=='sf'?'sfp':'sap';if(!s[i]){this.item(i);this.say='Switch it on first. Then you can move the box.';return}s[k]=[Math.max(.14,Math.min(.86,x)),Math.max(.17,Math.min(.83,y))];this.ev[i+'pos']=1;this.item(i)}
 preset(n,op='recall'){n=+n;const t=this.ptype,c=this.c,st=t==2?c.cp:this.ps[t],s=this.s;if(op=='set'){st[n]=t==0?{x:s.x,y:s.y}:{...s};this.last[t]=n;this.say=`Saved as ${RV.pt[t]} preset ${n}.`;this.ev.pset=RV.pt[t]+n;return}
  if(!st[n]){this.say=`Nothing is saved in ${RV.pt[t]} preset ${n} yet. Right click and choose Set.`;return}
  const d={...st[n]};if(t==0&&!s.eon){this.say='ePTZ is off, so the box does not move. Switch ePTZ on first.';return}
  if(t==2)for(const k of ['x','y','eon','fmt','cs','ld'])delete d[k];if(t==1&&!this.uhd()){delete d.eon}if(t==1){delete d.fmt;delete d.cs;delete d.ld}delete d.osd;delete d.push;Object.assign(s,d);s.z=Math.min(s.z,this.zmax());this.last[t]=n;this.say=`${RV.pt[t]} preset ${n}.`;this.ev.prec=RV.pt[t]+n}
 key(k,sh){const s=this.s;if(k==' '){this.set('push');return 1}
  if(k=='ArrowUp'||k=='ArrowDown'){if(s.ae||s.mode=='S'){this.say='The up and down keys do not work with AUTO or S.';return 1}this.set('iris',s.iris+(k=='ArrowUp'?1:-1));return 1}
  const st=d=>this.set('zspeed',Math.max(-8,Math.min(8,this.zoomv+d)));if(k=='ArrowRight'||k=='l')return st(1),1;if(k=='ArrowLeft'||k=='j')return st(-1),1;if(k=='k')return this.set('zspeed',0),1;if(k=='+'||k=='=')return this.set('zspeed',this.zoomv<0?0:1),1;if(k=='-')return this.set('zspeed',this.zoomv>0?0:-1),1;
  if(/^Digit\d$/.test(k)){const d=+k[5],n=sh?(d>=1&&d<=6?d+10:0):d||10;if(n)this.set('preset',n);return 1}}
 extra(k){if(k=='light')this.light=(this.light+1)%4;if(k=='lamp')this.lamp=this.lamp?0:1;if(k=='cam2'){if(this.cams[1]){this.cams.pop();this.cur=0}else this.cams.push(this.mk('Cam2',[0,1].find(i=>this.cams[0].slot!=i)))}if(k=='pow')this.pow=this.pow?0:1;if(k=='plate')this.plate=this.plate?0:1;this.ev[k]=1;
  this.say={light:['Normal light.','Bright light.','Less light.','Almost dark.'][this.light],lamp:this.lamp?'The scene is lit by a warm lamp.':'The scene is lit by daylight.',cam2:this.cams[1]?'A second camera is connected. Click Cam2 to control it.':'The second camera is gone.',pow:this.pow?'Power now comes from the 12 VDC connector.':'Power now comes over the HDBaseT cable.',plate:this.plate?'The camera hangs upside down. Use V Flip and H Flip to turn the picture.':'The camera stands upright.'}[k]}
 tick(dt){const s=this.s;if(!this.zoomv||!this.c.on)return false;const o=s.z;s.z=Math.max(0,Math.min(this.zmax(),s.z+this.zoomv*dt*.03));if(s.z==o)this.zoomv=0;return true}
 fmtText(){const s=this.s;return s.eon?(s.fmt==1?'1080p59.94':'1080p'):RV.fmts[s.fmt]}
 status(){const s=this.s,c=this.c;if(!c.on)return [[],[]];const e=this.exp();return [[this.fmtText(),s.cs?'YUV':'RGB','EPTZ '+(s.eon?'On':'Off'),'Joystick Off'],[e[0]+'/'+e[1]+'dB',e[2],Math.round(this.foc())+'mm',this.ztext()]]}
 open(i){if(!RI[i])return;const r=RS.find(r=>r[3].includes(i));if(r[1]){if(r[1]=='cam'||r[1]=='eptz')this.tab=r[1];else{this.tab='set';this.sub=r[1]}}this.item(i);this.hl=i}
}
// ---- the picture of the camera
const RSC={};
function rovoScene(lamp){const id='s'+lamp;if(RSC[id])return RSC[id];const mk=()=>{const c=document.createElement('canvas');c.width=1280;c.height=720;return c},B=mk(),F=mk(),b=B.getContext('2d'),f=F.getContext('2d');
 // far away: a wall with a window and shelves
 let g=b.createLinearGradient(0,0,0,720);g.addColorStop(0,'#7f8b93');g.addColorStop(1,'#69747b');b.fillStyle=g;b.fillRect(0,0,1280,720);
 b.fillStyle='#e9f3fb';b.fillRect(880,60,300,280);b.fillStyle='#a8cfe8';b.fillRect(892,72,276,160);b.fillStyle='#7fa65f';b.fillRect(892,232,276,96);b.fillStyle='#5d7f48';for(const x of [930,1010,1105]){b.beginPath();b.arc(x,226,34,0,7);b.fill()}b.fillStyle='#f4f6f7';b.fillRect(1024,60,12,280);b.fillRect(880,190,300,12);
 b.fillStyle='#5a4736';b.fillRect(70,120,330,14);b.fillRect(70,250,330,14);const col=['#a8423a','#2f6690','#d6a53a','#4e7f56','#7b5a93','#c9c3b4','#36454f'];for(let r=0;r<2;r++)for(let i=0;i<13;i++){b.fillStyle=col[(i*3+r*2)%7];const h=62+((i*37+r*11)%28);b.fillRect(82+i*24,(r?250:120)-h,20,h)}
 b.fillStyle='#4d3a2c';b.fillRect(0,560,1280,160);b.fillStyle='#5d4737';b.fillRect(0,560,1280,10);
 // close by: white card, color chart, a plant
 f.fillStyle='rgba(0,0,0,.25)';f.fillRect(430,585,430,16);f.fillStyle='#f1f1ee';f.fillRect(500,290,290,300);f.strokeStyle='#c9c9c4';f.lineWidth=3;f.strokeRect(500,290,290,300);f.fillStyle='#8d8d88';f.font='600 26px sans-serif';f.textAlign='center';f.fillText('WHITE CARD',645,560);
 f.strokeStyle='#22282c';f.lineWidth=2;for(let i=0;i<9;i++){f.beginPath();f.moveTo(610+i*8,520);f.lineTo(610+i*8,500);f.stroke()}
 f.fillStyle='#17191b';f.fillRect(180,430,250,170);['#735244','#c29682','#627a9d','#576c43','#8580b1','#67bdaa','#d67e2c','#505ba6','#c15a63','#5e3c6c','#9dbc40','#e0a32e'].forEach((c,i)=>{f.fillStyle=c;f.fillRect(190+(i%4)*59,440+(i/4|0)*52,52,45)});
 f.fillStyle='#a0522d';f.beginPath();f.moveTo(960,500);f.lineTo(1080,500);f.lineTo(1062,610);f.lineTo(978,610);f.fill();f.fillStyle='#3f7d3a';for(let i=0;i<11;i++){f.save();f.translate(1020,500);f.rotate((i-5)*.24);f.beginPath();f.ellipse(0,-85,15,85,0,0,7);f.fill();f.restore()}
 return RSC[id]=[B,F]}
const RT={};const rtmp=(n,w,h)=>{let c=RT[n];if(!c)c=RT[n]=document.createElement('canvas');if(c.width!=w||c.height!=h){c.width=w;c.height=h}return c};
function rovoPicture(S,g,W=1280,H=720){const c=S.c,s=S.s;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;g.fillStyle='#000';g.fillRect(0,0,W,H);if(!c.on)return;
 if(s.mute){g.fillStyle='#0020c8';g.fillRect(0,0,W,H)}
 else if(s.bars){const L=s.bars==1?['#fff','#ff0','#0ff','#0f0','#f0f','#f00','#00f','#000']:s.bars==2?['#fff','#ff0','#0ff','#0f0','#f0f','#f00','#00f']:Array.from({length:11},(_,i)=>`rgb(${[0,0,0].map(()=>Math.round(i*25.5))})`);L.forEach((q,i)=>{g.fillStyle=q;g.fillRect(Math.floor(i*W/L.length),0,Math.ceil(W/L.length)+1,H)})}
 else{const [B,F]=rovoScene(0),z=S.zx()*(s.eon?2:1),fo=S.foc(),e=S.expo(),t=rtmp('a',W,H),q=t.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.fillStyle='#000';q.fillRect(0,0,W,H);
  // the middle of the lens is on the white card
  const cx=640,cy=410,ox=s.eon?s.x/1920*W/2:0,oy=s.eon?s.y/1080*H/2:0,draw=(im,dist)=>{const d=Math.abs(Math.log(Math.max(30,fo)/dist))*6*Math.min(3,Math.sqrt(z)),bl=Math.min(60,Math.max(0,d-.6)),k=bl>1?Math.max(.02,1/bl):1,o=rtmp('b',Math.max(8,Math.round(W*k)),Math.max(5,Math.round(H*k))),p=o.getContext('2d');p.setTransform(1,0,0,1,0,0);p.clearRect(0,0,o.width,o.height);const sc=z/1.0,sw=1280/sc,sh=720/sc;let sx=cx-sw/2+ox*2/sc*(s.eon?1:0),sy=cy-sh/2+oy*2/sc*(s.eon?1:0);if(sc<=1.15){sx=Math.max(0,Math.min(1280-sw,sx));sy=Math.max(0,Math.min(720-sh,sy))}p.drawImage(im,(0-sx)*sc*o.width/1280,(0-sy)*sc*o.height/720,1280*sc*o.width/1280,720*sc*o.height/720);q.drawImage(o,0,0,o.width,o.height,0,0,W,H)};
  q.fillStyle='#6f7a81';q.fillRect(0,0,W,H);draw(B,1500);draw(F,462);
  if(s.hf!=(S.plate?1:0)||s.vf!=(S.plate?1:0)){const m=rtmp('m',W,H),r=m.getContext('2d'),h=s.hf!=(S.plate?1:0),v=s.vf!=(S.plate?1:0);r.setTransform(h?-1:1,0,0,v?-1:1,h?W:0,v?H:0);r.drawImage(t,0,0);q.setTransform(1,0,0,1,0,0);q.drawImage(m,0,0)}
  g.drawImage(t,0,0);
  // light: brighter by adding the picture to itself, darker with black
  if(e>0){g.globalCompositeOperation='lighter';let m=Math.min(7,2**e-1);while(m>0){g.globalAlpha=Math.min(1,m);g.drawImage(t,0,0);m--}}else if(e<0){g.globalAlpha=1-2**e;g.fillStyle='#000';g.fillRect(0,0,W,H)}
  g.globalAlpha=1;g.globalCompositeOperation='multiply';
  // color of the light against the white balance; + is too warm, - is too blue
  const want=S.lamp?1:0,has={0:want,1:0,2:1,4:-.25,5:1.35}[s.wb],k=s.wb==3?(s.push==null?0:s.push):has;if(s.wb==6){const r=s.rg/206,b=s.bg/156,w=want?[1,.8,.5]:[1,1,1],a=[w[0]*r,w[1],w[2]*b],m=Math.max(...a);g.fillStyle=`rgb(${a.map(v=>Math.round(v/m*255))})`;g.fillRect(0,0,W,H)}else{const d=want-k;if(Math.abs(d)>.02){const a=d>0?[1,1-.2*d,1-.5*d]:[1+.42*d,1+.16*d,1];g.fillStyle=`rgb(${a.map(v=>Math.round(Math.max(0,v)*255))})`;g.fillRect(0,0,W,H)}}
  g.globalCompositeOperation='source-over';
  if(s.ir||(s.ae&&S.light==3)){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  const go=s.off/64;if(go){g.globalAlpha=Math.abs(go)*.22;g.globalCompositeOperation=go>0?'screen':'multiply';g.fillStyle=go>0?'#888':'#444';g.fillRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // noise at high gain, less with noise reduction
  const n=S.exp()[1]/33*(1-s.nr*.17);if(n>.03&&e>-8){let nn=RT.n;if(!nn){nn=RT.n=document.createElement('canvas');nn.width=nn.height=256;const r=nn.getContext('2d'),d=r.createImageData(256,256);let a=5;for(let i=0;i<d.data.length;i+=4){a=a*16807%2147483647;const v=a%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}r.putImageData(d,0,0)}g.globalAlpha=Math.min(.4,n*.55);g.globalCompositeOperation='overlay';g.fillStyle=g.createPattern(nn,'repeat');g.fillRect(0,0,W,H);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
}
