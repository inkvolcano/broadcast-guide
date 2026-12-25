/* AJA KONA 4: AJA Control Panel for its two firmware versions, from the KONA 1/4/5 manual v18.0. UFC firmware: aja-shared/ufcpanel.js. 4K firmware: aja-shared/iopanel.js and konapanel.js. Pages of the manual: KONA_P in aja-kona-5/config.js. */
const K4_FW={list:[['KONA 4 (UFC)','2017/06/20','UFC mode converts between SD, HD and 2K, but has no UltraHD, no 4K and no Audio Mixer. The manual does not show the text that stands here for this version.'],['KONA 4 (4K)','2019/09/20','Supported:        4K/UHD HD SD video.\nUnsupported:   UFC format conversion for HD/SD.']]};
const K4_P={...KONA_P,conv:[39,40],cdn:40,cup:40,csd:40,sdi:[43,44,45],scs:43,s3g:44,hsel:45,hpr:46,hcs:46,hrg:46,hin:46,chmap:42,asetup:[51,52],amon:[51,52],abl:51,afm:49,timing:38,fwi:[26,27],fw:[27,60],hdr4:68};
const K4_HD=['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30','1080sf23.98','1080sf24','1080sf25','1080sf29.97','1080sf30','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','1080p50','1080p59.94','1080p60',...K5_F(['2K'])];
const K4_4={...K5_D,k:'k4',id:'k4',title:'KONA 4',P:K4_P,yh:255,yr:306,yg:324,hc:'RGBA-8',dev0:'Kona4',dev:'Kona4 - 0',fmt:'UHDp29.97',sd:'k2',src:'SDI 2x4K',sigs:['none','h15','h3','k2','si4'],fw:{...K4_FW,i:1},hw:'(the manual only shows this list for the UFC firmware)',fmts:[...K4_HD,...K5_F(['UHD','4K'])]};
const K4_U={id:'k4u',title:'KONA 4',dev0:'',dev:'',winT:'KONA 4 UFC - AJA ControlPanel',win:1,P:K4_P,dst:'Default State',hw:'KONA 4 UFC  (0x10518450)  S/N 00G24274  BNC Breakout Cable',temp:'71.4 deg C / 160.5 deg F',bit:'2017/06/20  19:08:51  Kona4 UFC',drv:'15.5.0.85',sdk:'15.5.0 b85',
 ins:[{id:'in1',n:'SDI 1',v:'SDI 1',k:'sdi',y:51.7,l:'SDI 1'},{id:'in2',n:'SDI 2',v:'SDI 2',k:'sdi',y:103,l:'SDI 2'}],dual:1,dln:'SDI 2xHD',
 outs:[{id:'out1',n:'SDI 3',k:'sdi',y:51.7,s:'s1',l:'SDI 3'},{id:'out2',n:'SDI 4',k:'sdi',y:103,s:'s2',l:'SDI 4'},{id:'hdmi',n:'HDMI',k:'hdmi',y:154,s:'hsel',l:'HDMI'},{id:'ana',n:'Analog Out',k:'ana',y:205,s:'asl',l:'the analog output'}],
 ref:{y:205,gy:223,l:'Ref In'},up:1,rgb:1,vkey:1,keyer:1,lut:1,hdc:1,delay:1,hc:'RGBA-8',fh:202,vh:257,lg:{},hpn:'sound level of the AES outputs, which the manual calls the analog audio output',
 asel:['SDI1 Ch1-16','SDI2 Ch1-16','AES/EBU (BNC)'],fmts:K4_HD,fwv:K4_FW.list,fwd:1,fwi:0};
// UFC firmware: the pictures differ from the older cards in the Control, SDI Output and HDMI screens
const K4_XU=()=>{const D=K4_U,P=D.P,X=UFC_X(D),B=IO_X({...K5_D,...D,k4:1,hvals:0,bank:0,P:{follow:39,hin:1,aio:1,...P}}),g=t=>X.screens.find(s=>s.t==t),c=B.screens.find(s=>s.t=='Control');
 for(const b of c.boxes)b.cols=b.cols.map(q=>q.filter(f=>!/^(fan|clock)$/.test(f.k)));c.w='What the card does when no program uses it, and the timing.';X.screens[X.screens.indexOf(g('Control'))]=c;
 for(const f of c.boxes.flatMap(b=>b.cols.flat()))if(f.k=='pat'){f.o=S=>[...CPS.PAT,...CPS.PAT2.slice(0,-1),...S.files,'Load File...','Clear Files'];f.r=[...CPS.PAT,...CPS.PAT2.slice(0,-1)].join(', ')+'. Load File... shows a picture of your own and Clear Files removes those pictures.';f.w='The test picture. Load File... shows your own .tif or .psd file. It is not made to fit: a small one sits in the middle, a big one is cut.'}
 const s=g('SDI Output'),two=[['scs','Color Space'],['srg','RGB Range'],['s3g','3G Transport']].map(([k,n])=>{const f=s.tabs[0].list.find(x=>x.k==k);return {...f,k:k+'2',n:'SDI 2: '+n,lb:n,o:f.o.filter(o=>o!='2xHD-DL'),x:Object.fromEntries(Object.entries(f.x||{}).filter(([q])=>q!='2xHD-DL'))}});s.tabs[1].list.push(...two);s.tabs[1].pane=(S,H)=>`<div class="fl wide" style="grid-column:1/-1">${s.tabs[1].list.map(H.row).join('')}</div>`;
 s.w='The signals on the SDI outputs. The tab SDI 1 is for connector SDI 3, and the tab SDI 2 is for connector SDI 4.';
 {const h=g('HDMI');h.boxes.pop();h.boxes[0].tall=1;h.w='The HDMI output.'}{const v=g('Video Setup').boxes[0].cols[0],a=v.find(f=>f.k=='abl');a.w='The black level of composite video.'}
 {const t=g('Timecode').list[0];t.x['LTC Port']='The LTC input plug of the breakout cable.'}
 {const t=X.tasks.find(t=>/timing equal/.test(t.n));t.s=[['Below the window, turn on Reference signal.',S=>S.ref],['On the Control screen, set Default State to Test Pattern (PB). Playback Lock only works while the card plays.',S=>!S.cap()],['Set Playback Lock to Reference In.',S=>S.v.plock=='Reference In']];t.i=S=>{S.ref=0;S.v.def='Pass Thru (Cap)';S.v.plock='Auto'}}
 X.winx=B.winx;X.winx[0].p=P.win[1];return X};
const K4_SU=X=>{const C=UFC_SIM(X,K4_U),o=Object.getPrototypeOf(C);Object.assign(C,{
 lock(){return this.cap()?'Video In':this.v.plock=='Auto'?'Free Run':this.v.plock},
 lockT(){const l=this.lock();return l=='Free Run'?'Freerun':l=='Reference In'?'Ref In':o.lockT.call({...this,lock:()=>l,used:()=>this.used()})},
 rgb2(){return this.v.scs2=='RGB'||this.v.scs2=='Auto'&&this.v.pix=='RGB-12'},
 rate(q){if(q.id!='out2'||this.pair())return o.rate.call(this,q);const f=this.oFmt(q),F=CP_FMT(f),r=this.rgb2()&&!F.sd,c=r?' RGB'+this.bits():'';return F.sd?'SD':F.h==1080&&(F.s=='p'&&F.f>30||r)?(this.v.s3g2=='Auto'?r?'3Gb':'3Ga':this.v.s3g2)+c:'1.5G'+c},
 res(k){const A=this.v[k]=='Auto';if(k=='scs2')return A?this.rgb2()?'RGB':'YUV':'';if(k=='srg2')return A?'Full':'';if(k=='s3g2')return A?this.rgb2()?'3Gb':'3Ga':'';if(k=='plock')return A&&!this.cap()?'Free Run':'';return o.res.call(this,k)},
 inSnd(){return /^AES/.test(this.asrc())?-16:o.inSnd.call(this)},
 lights(){return {}},
 dis(k){return k=='plock'?this.cap():o.dis.call(this,k)},
 say(){return o.say.call(this).replace('You hear sound.','Sound goes out.').replace('You hear nothing.','No sound goes out.')}});return C};
const K4_X4=()=>KONA_X(K4_4),K4_XS=m=>m=='4k'?K4_X4():K4_XU();
// both versions in one list for the guide
const K4_LIST=()=>{const A=CP_LIST(K4_XU()),B=CP_LIST(K4_X4());for(const b of B){const a=A.find(x=>x.id==b.id);if(!a){A.splice(A.findIndex(x=>x.id==(b.id=='HDR'?'Analog Out':'DS Keyer')),0,{...b,n:b.n+' (4K firmware)'});continue}for(const i of b.items){const j=a.items.find(x=>x.go==i.go);if(!j)a.items.push({...i,n:i.n+' (4K firmware)'});else if(j.opts!=i.opts&&!/^(Info|Firmware)/.test(i.go))j.opts=`${j.opts}. With the 4K firmware: ${i.opts}`}}A.find(x=>x.id=='Conversion').n='Conversion (UFC firmware)';return A};
// starts one version in the practice window; go or act = what to do right after that
const K4_RUN=(m,go,act)=>{const X=K4_XS(m),o=m=='4k'?'ufc':'4k';X.S=m=='4k'?new (KONA_CLS(X,K4_4))(X):K4_SU(X);X.boot=()=>{setTimeout(()=>K4_RUN(o,'Firmware/ver'),0);return ['The computer starts again and the card has the other firmware.']};X.sw=(g,a)=>{const Y=K4_XS(o);if(g?CP_LIST(Y).some(t=>t.items.some(i=>i.go==g)):Y.screens.some(s=>JSON.stringify(s).includes(`"k":"${a.split(':')[1]}"`)))K4_RUN(o,g,a)};CPUI(X);if(go)HU.go(go);if(act){HU.act(act);HU.draw()}HU.mode=m};
