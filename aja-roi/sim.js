/* The logic of an ROI unit: cut-out, scaling, rotation, timing and sound, as the manual describes them. */
const SIZ={DV:[720,480],NTSC:[720,486],PAL:[720,576],'720HD':[1280,720],'1080HD':[1920,1080]};
class RoiSim{
 constructor(id){this.id=id;this.M=ROI[id];this.T=ROI_TABS(id);this.F={};for(const t of this.T)for(const f of t.f)this.F[f.k]={...f,tab:t.t};this.reset()}
 fac(){const v={mat:'#000000',mdl:0,mr:1,mc:1,cell:0,hd:0,vd:0,x:0,y:0,w:0,h:0,ox:0,oy:0,ow:0,oh:0};for(const k in this.F)if(this.F[k].d!=null)v[k]=this.F[k].d;return v}
 reset(){this.v=this.fac();this.src=this.id=='sdi'?'i':'pc';this.ref='none';this.mon=1;this.snd=1;this.dvi=0;this.ana=0;this.cfg=null;this.name=this.M.t;this.preset=null;this.did={};this.lost=this.src;this.full();this.calc()}
 get sig(){return ROI_SIG[this.src]}
 has(){return this.src!='none'}
 // whole picture, and shapes of the fixed choices
 full(){const s=this.sig;Object.assign(this.v,{x:0,y:0,w:s.w||0,h:s.h||0})}
 clamp(){const v=this.v,s=this.sig;if(!s.w)return;v.w=Math.max(16,Math.min(s.w,Math.round(v.w)));v.h=Math.max(16,Math.min(s.h,Math.round(v.h)));v.x=Math.max(0,Math.min(s.w-v.w,Math.round(v.x)));v.y=Math.max(0,Math.min(s.h-v.h,Math.round(v.y)))}
 ratio(){const v=this.v;if(v.sel=='Fixed Aspect'){const [a,b]=v.asp.split(':');return a/b}if(v.sel=='Fixed Size')return v.siz=='SDI Out'?this.da():SIZ[v.siz][0]/SIZ[v.siz][1];return 0}
 da(){return ROI_FMT[this.v.fmt][1]==486||ROI_FMT[this.v.fmt][1]==576?4/3:16/9}
 shape(){const v=this.v,s=this.sig;if(!s.w)return;if(v.sel=='Auto')return this.full();if(v.sel=='Fixed Aspect'||v.sel=='Fixed Size'&&v.siz=='SDI Out'){const r=this.ratio(),cx=v.x+v.w/2,cy=v.y+v.h/2;let w=v.w,h=w/r;if(h>s.h){h=s.h;w=h*r}if(w>s.w){w=s.w;h=w/r}Object.assign(v,{w,h,x:cx-w/2,y:cy-h/2})}else if(v.sel=='Fixed Size'){const [w,h]=SIZ[v.siz],cx=v.x+v.w/2,cy=v.y+v.h/2;Object.assign(v,{w,h,x:cx-w/2,y:cy-h/2})}this.clamp()}
 size(k,n){const v=this.v,r=this.ratio();n=Math.round(+n)||0;if(k=='x'||k=='y')v[k]=n;else if(v.sel=='Fixed Size')return;else{v[k]=n;if(r){if(k=='w')v.h=v.w/r;else v.w=v.h*r;const s=this.sig;if(v.h>s.h){v.h=s.h;v.w=v.h*r}if(v.w>s.w){v.w=s.w;v.h=v.w/r}}}this.clamp()}
 osize(k,n){const v=this.v,[W,H]=ROI_FMT[v.fmt];n=Math.round(+n)||0;v['o'+k]=n;v.ow=Math.max(16,Math.min(W,v.ow));v.oh=Math.max(16,Math.min(H,v.oh));v.ox=Math.max(0,Math.min(W-v.ow,v.ox));v.oy=Math.max(0,Math.min(H-v.oh,v.oy))}
 set(k,x){const v=this.v,f=this.F[k],was=v[k];if(f.t=='chk')x=+x;v[k]=x;
  if(k=='sel'){if(x=='Auto')v.scl='Auto';else if(v.scl=='Auto')v.scl='Fixed Aspect - Matte';this.shape()}
  if(k=='scl'){if(x=='Auto'){v.sel='Auto';this.shape()}else{if(v.sel=='Auto')v.sel='Variable';if(x=='Variable'&&was!='Variable'){const d=this.R.d;Object.assign(v,{ox:Math.max(0,Math.round(d.x)),oy:Math.max(0,Math.round(d.y)),ow:Math.round(d.w),oh:Math.round(d.h)});this.osize('x',v.ox)}}}
  if(k=='asp'||k=='siz')this.shape();if(k=='fmt'){if(v.scl=='Variable'){const [W,H]=ROI_FMT[x];Object.assign(v,{ow:Math.min(v.ow,W),oh:Math.min(v.oh,H)});this.osize('x',v.ox)}if(v.siz=='SDI Out')this.shape()}
  this.did[k]=1;this.keep();this.calc()}
 // the unit remembers for which signal it was set up
 keep(){if(this.has()&&!this.sig.fast)this.cfg=this.src}
 source(x){if(this.src!='none')this.lost=this.src;this.src=x;if(this.has()&&!this.sig.fast){if(this.v.sel=='Auto')this.full();else if(!this.v.abp||this.cfg==x)this.shape(),this.clamp()}this.calc()}
 cell(){const v=this.v,s=this.sig;if(!s.w||v.mb!='0')return null;const c=v.cell%v.mc,r=v.cell/v.mc|0;return {x:Math.round(c*s.w/v.mc),y:Math.round(r*s.h/v.mr),w:Math.round(s.w/v.mc),h:Math.round(s.h/v.mr)}}
 apply(){const c=this.cell();if(!c)return;const v=this.v;if(v.sel!='Variable'){v.sel='Variable';if(v.scl=='Auto')v.scl='Fixed Aspect - Matte'}Object.assign(v,c);this.clamp();v.applied=[v.mr,v.mc,v.cell].join();this.did.map=1;this.keep();this.calc()}
 bypass(){const v=this.v;return !!(v.abp&&this.cfg&&this.has()&&this.cfg!=this.src&&(v.sel!='Auto'||v.scl!='Auto'||v.rot!='0°'||v.hf||v.vf||v.fd))}
 compat(){return this.ref!='none'&&(this.ref=='59')==/29.97|59.94|23.98/.test(this.v.fmt)}
 calc(){const v=this.v,s=this.sig,[W,H,,il]=ROI_FMT[v.fmt],da=this.da(),par=da/(W/H),R=this.R={};R.byp=this.bypass();
  const auto=R.byp||v.scl=='Auto',src=R.byp||v.sel=='Auto'?{x:0,y:0,w:s.w||0,h:s.h||0}:{x:v.x,y:v.y,w:v.w,h:v.h};
  let rot=R.byp?0:parseInt(v.rot),hf=!R.byp&&v.hf,vf=!R.byp&&v.vf;R.want={rot,hf,vf};
  // the example of the manual, p. 29: interlaced 1920x1080 at full size, turned or flipped both ways
  R.lim=!!(s.i&&s.w==1920&&(rot==180||hf&&vf)&&src.w*src.h>.9*s.w*s.h);if(R.lim){rot=0;hf=vf=0}
  Object.assign(R,{src,rot,hf,vf});R.fdOn=R.byp?0:!!(v.fd||R.want.rot||R.want.hf||R.want.vf);
  let d={x:0,y:0,w:W,h:H};if(s.w){const turn=rot%180&&!auto,a=(turn?src.h/src.w:src.w/src.h)/par;if(auto||v.scl=='Fixed Aspect - Matte'){let w=W,h=W/a;if(h>H){h=H;w=h*a}d={w,h,x:(W-w)/2,y:(H-h)/2}}else if(v.scl=='None - Crop/Matte'){const w=turn?src.h:src.w,h=turn?src.w:src.h;d={w,h,x:(W-w)/2,y:(H-h)/2}}else if(v.scl=='Variable')d={x:v.ox,y:v.oy,w:v.ow,h:v.oh}}
  R.d=d;R.W=W;R.H=H;R.da=da;R.scl=auto?'Auto':v.scl;
  R.show=s.fast?'red':!this.has()?v.loi:'pic';
  // timing
  const inOk=this.has()&&!s.fast&&s.w!=640&&s.h!=1200&&this.rate(s.r)==this.rate(ROI_FMT[v.fmt][2]);R.inOk=inOk;const g=v.gen;
  R.lock=g=='Free-run'?['Free Run','k']:g=='Ref In'?this.ref!='none'?['Lock RefIn','k']:['Free Run','r']:g=='Auto'?this.ref!='none'?['Lock RefIn','b']:inOk?['Lock '+(this.id=='sdi'?'SDI':'HDMI'),'b']:['Free Run','b']:inOk?['Lock '+g,'k']:['Free Run','r'];
  R.emb=this.id=='dvi'&&this.dvi?0:this.has()&&this.snd;R.dly=this.compat()&&/RefIn/.test(R.lock[0])}
 rate(r){return /59|29|23/.test(String(r))?'n':/^(25|50)$/.test(String(r))?'p':'i'}
 // one sentence about picture and sound
 say(){const v=this.v,R=this.R,s=this.sig,o=[];
  if(s.fast)return `The picture has more pixels per second than the ROI can take (166 MHz at most). The SDI output is completely red.${this.id=='sdi'?'':' The monitor on the pass-through output still shows the picture.'}`;
  if(!this.has())return {Black:'No signal comes in. The output is black.',Freeze:'No signal comes in. The output keeps the last good picture.',Mute:`No signal comes in. The output is black for ${v.mdl} second${v.mdl==1?'':'s'} and then stops.`}[v.loi];
  const S=R.src,D=R.d;o.push(`The output uses ${S.w==s.w&&S.h==s.h?'the whole picture':`${S.w} x ${S.h} pixels of the picture`} (${s.w} x ${s.h}).`);
  if(R.byp)o.push('Auto Bypass Mode is on and this is not the signal you set up, so your cut-out, rotation and flips are off for now.');
  if(R.lim)o.push('Processing Limit Exceeded: the ROI cannot do this rotation or flip with this 1080i picture, so it has turned it off.');
  const m=D.w<R.W-1||D.h<R.H-1;if(m)o.push('The rest of the output has the matte colour.');if(D.w>R.W+1||D.h>R.H+1)o.push('The part is larger than the output, so its edges fall off.');
  if(R.fdOn&&!R.lim)o.push('There is one frame of delay.');return o.join(' ')}
 sound(){const v=this.v,R=this.R,V=this.id=='dp'?'DP':'HDMI';if(!this.has())return 'none';if(this.id=='sdi')return v.sm?'none':R.emb?'Ch 1-8':'none';const a=v.ais;if(a=='None')return 'none';const an=this.ana?`AUDIO IN on ${v.aom}`:`silence on ${v.aom} (nothing on AUDIO IN)`;if(a=='Analog')return an;if(a==V)return R.emb?`from ${V}`:'none';return (R.emb?`from ${V}, `:'')+an}
}
