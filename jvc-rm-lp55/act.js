/* What the RM-LP55 does when you use a control. lpAct returns [name, text, page]. */
const cl=o=>JSON.parse(JSON.stringify(o)),KEEP=['title','ts','tp'];
const sceneOf=v=>Object.fromEntries(Object.entries(v).filter(([k])=>!KEEP.includes(k)));
function lpStart(ver='u'){const v={...LPDEF};return {ver,pw:1,scr:'menu',i:0,sub:0,man:0,v,f:{n:0,rw:0,ok:0},files:[sceneOf(v),sceneOf(v)],op:{ail:0,alc:0,type:2},ed:null,oi:0,one:0,t:cl(TITLE),tx:0,ch:[0,0],tr:null,ms:0,next:null,rot:{fs:0,zs:0,kR:0,kB:0,mb:0,ir:0,con:0},move:''}}
const V=s=>VER[s.ver],eei=s=>s.v.gm==1||(!s.v.rt&&s.v.sm==2),forced=s=>(s.v.gm>0||s.v.sm==2)&&s.op.alc==0,manual=s=>s.man&&!forced(s);
const two=(l,r)=>{l=String(l);r=String(r);const n=Math.max(1,16-Math.max(r.length>7?15-r.length:8,l.length)-r.length);return ((r.length>7?Math.max(l.length,15-r.length):8)>l.length?l.padStart(r.length>7?15-r.length:8):l)+' '.repeat(n)+r},rgt=t=>String(t).padStart(16),sg=n=>n>0?'+'+n:''+n,mid=t=>' '.repeat(Math.floor((16-t.length)/2))+t;
const hd=(i)=>(i+1)+':'+LM[i].n;
function lpLines(s){if(!s.pw)return ['',''];if(s.tr)return s.tr;const v=s.v;
 if(s.ed)return ['TITLE EDIT     *','CURSOR      CHAR'];
 if(s.scr=='op'){const o=OPM[s.oi];return [o.n,rgt(o.v[s.op2[o.k]])]}
 if(s.scr=='wb')return ['WHITE BALANCE',v.wb==2||v.wb==3?'PNT '+(v.pnt?'ON ':'OFF')+rgt(WBM[v.wb]).slice(7):rgt(WBM[v.wb])];
 if(s.scr=='gain')return ['GAIN',v.gm?rgt(GMM[v.gm]):two(GVV[v.gv],'dB mode')];
 if(s.scr=='sh'){if(v.gm==1)return [mid('GAIN MODE'),'ALC+EEI WORKING'];if(v.rt)return ['RANDOM TRIGGER',rgt('WORKING')];const m=SMM[v.sm];return ['SHUTTER',v.sm==1?two(V(s).st[v.st],m):v.sm==3?two(V(s).vs[v.vs],m):v.sm==4?two(v.sl+' FRM',m):rgt(m)]}
 if(s.scr=='file'){const n=s.f.n,ab='AB'[n];if(s.f.ok)return n==2?['RM DATA TO CAM','SAVE         OK?']:['SCENE FILE '+ab,(s.f.rw?'READ ':'WRITE')+'        OK?'];return ['FILE',n==2?rgt('RM DATA TO CAM'):'SCENE '+ab+' '+(s.f.rw?'READ':'WRITE')]}
 const i=s.i,h=hd(i),k=v;if(i==1)return [h,v.con?two(sg(v.conL),'ON'):rgt('OFF')];if(i==2)return [h,two(sg(v.sf),SCC[v.sc])];if(i==3)return [h,two(sg(v.hp),'')];
 if(i==7)return [s.sub?h.padEnd(15)+'*':h,s.sub&&v.ts==1?two(v.tp,'POSITION'):rgt(TSM[v.ts])];
 if(i==8)return [h,eei(s)?'   EEI   WORKING':v.rt?two(V(s).rt[v.rtv],'ON'):rgt('OFF')];
 const [a,l]=LM[i].f2;return [h,rgt(l[v[a]])]}
const led=(s,k)=>!s.pw?0:{paint:s.v.pnt&&(s.v.wb==2||s.v.wb==3),gain:s.v.gm!=0||s.v.gv!=1,shutter:s.v.gm==1||s.v.rt||(s.v.sm!=0&&!(s.v.sm==3&&s.v.vs==0)),iris:manual(s),op:!s.boot}[k]?1:0;
function lpAct(s,a){const T=(n,t,p)=>[n,t,p],show=(l,ms,nx)=>{s.tr=l;s.ms=ms;s.next=nx||null},turn=(k,d)=>{s.rot[k]=Math.max(-5,Math.min(5,s.rot[k]+d))},v=s.v,boot=()=>{s.pw=1;s.scr='menu';s.i=0;s.sub=0;s.ed=null;s.f.ok=0;s.boot=1;show(['INITIALIZE',''],1800,'ready')};
 let d=1;if(/[+-]$/.test(a)){d=a.endsWith('+')?1:-1;a=a.slice(0,-1)}
 s.move='';const n0=s.next;s.tr=null;s.next=null;if(n0=='ready')s.boot=0;
 if(a=='power'){if(s.pw){s.pw=0;s.ed=null;s.sub=0;s.scr='menu';return T('OPERATE switch','OFF. The remote no longer controls the camera.',4)}boot();return T('OPERATE switch','ON. INITIALIZE appears, then 1: CAM MODE. The OPERATE light is green when the remote is ready.',[4,6])}
 if(a=='setup'||a=='setup1'){s.pw=1;s.boot=0;s.ed=null;s.sub=0;s.scr='op';s.oi=0;s.one=a=='setup1'?1:0;s.op2={...s.op};return T('Start-up settings',s.one?'With ENTER/SET alone only AUTO IRIS LEVEL can be set.':'You held ENTER/SET and FAR while you switched the remote on. MENU chooses the item, FUNC2 the value.',18)}
 if(a=='reset'){const f=s.files,o=s.op;s.v={...LPDEF};s.files=f;s.op=o;s.pw=1;s.scr='menu';s.i=0;s.sub=0;s.ed=null;show(['SYSTEM RESET',''],2200);return T('SYSTEM RESET','You held both MENU buttons while you switched the remote on. The settings go back to the factory values. The scene files and the start-up settings stay.',20)}
 if(a=='contrast'){turn('con',d);return T('CONTRAST control',d>0?'Clockwise makes the characters darker.':'Counterclockwise makes the characters lighter.',6)}
 if(!s.pw)return T('The remote is off','Set OPERATE to ON first.',4);
 if(a=='focus'||a=='zoom'){s.move=a+(d>0?'+':'-');const w={'focus+':['FAR button','Hold it to move the focus farther away. The FOCUS knob sets the speed.'],'focus-':['NEAR button','Hold it to bring the focus nearer. The FOCUS knob sets the speed.'],'zoom+':['TELE button','Hold it to zoom in. The ZOOM knob sets the speed.'],'zoom-':['WIDE button','Hold it to zoom out. The ZOOM knob sets the speed.']}[s.move];return T(w[0],w[1],15)}
 if(a=='fs'||a=='zs'){turn(a,d);return T((a=='fs'?'FOCUS':'ZOOM')+' knob',(a=='fs'?'Focus':'Zoom')+' moves '+(d>0?'faster.':'more slowly.'),15)}
 if(a=='mb'){turn('mb',d);return T('MASTER BLACK knob','The black level goes '+(d>0?'up.':'down.'),16)}
 if(a=='kR'||a=='kB'){turn(a,d);const n='WHITE PAINT '+a[1]+' knob',c=a=='kR'?'red':'blue';if(v.wb==1||((v.wb==2||v.wb==3)&&v.pnt))return T(n,`The gain of the ${c} channel goes ${d>0?'up':'down'}.`,13);return T(n,'It has no effect now. Set the white balance to MANUAL, or to AUTO1 or AUTO2 with PNT ON.',[5,13])}
 if(a=='irisbtn'){if(forced(s))return T('IRIS AUTO/MANU button','ALC and EEI keep the iris automatic. Set ALC IRIS SET to OFF in the start-up settings to change that.',[16,18]);s.man=s.man?0:1;return T('IRIS AUTO/MANU button',s.man?'Manual iris. The IRIS MANU light is on. Turn the IRIS knob.':'Automatic iris. The IRIS MANU light is off.',16)}
 if(a=='ir'){turn('ir',d);return T('IRIS knob',manual(s)?`The iris ${d>0?'opens':'closes'}.`:s.op.ail==0?`Automatic iris: the level goes ${d>0?'up':'down'}.`:'AUTO IRIS LEVEL is OFF, so the knob does nothing in automatic iris.',[16,18])}
 if(s.scr=='op')return opAct(s,a,d,T,show);
 if(s.ed)return edAct(s,a,d,T);
 if(['wbal','gain','shutter','file'].includes(a)){s.sub=0;s.f={n:0,rw:0,ok:0};s.scr={wbal:'wb',gain:'gain',shutter:'sh',file:'file'}[a];return tipOf(s)}
 if(a=='menu'){if(s.scr=='file'&&s.f.ok){s.f.ok=0;return T('MENU button','Cancelled.',[16,17])}if(s.sub){const c=v.ts;s.sub=0;return T('MENU button',c==2?'Cancelled. The title stays.':'Back to the menu.',10)}if(s.scr!='menu'){s.scr='menu';return tipOf(s)}s.i=Math.max(0,Math.min(9,s.i+d));return tipOf(s)}
 if(a=='enter')return enter(s,T,show);
 const big=/x$/.test(a),R=/r$/.test(a);a=a.replace(/[xr]$/,'');const st=d*(big?10:1);
 if(a=='f1'||a=='f2'){const x=change(s,a,st,d,R);const t=x||tipOf(s);if(R&&!x)t[1]='Both buttons together put this value back to the factory setting.',t[2]=20;return t}
 return T('Remote control','Tap a control.',4)}
const cyc=(v,n,d)=>(v+d+n)%n,clip=(v,a,b)=>Math.max(a,Math.min(b,v));
function change(s,a,st,d,R){const v=s.v,D=LPDEF,no=t=>[a=='f1'?'FUNC1 buttons':'FUNC2 buttons',t,[4,7]];
 if(s.scr=='wb'){if(a=='f2')v.wb=R?D.wb:cyc(v.wb,5,d);else if(v.wb==2||v.wb==3)v.pnt=R?0:v.pnt?0:1;else return ['FUNC1 buttons','PNT is there only with AUTO1 and AUTO2.',13];return}
 if(s.scr=='gain'){if(a=='f2'){let g=R?0:cyc(v.gm,3,d);if(g==1&&v.rt){v.gm=cyc(g,3,d);return ['GAIN','ALC+EEI is not available while random trigger is on.',13]}v.gm=g}else if(v.gm)return ['FUNC1 buttons','The gain value is there only in dB mode.',13];else v.gv=R?1:cyc(v.gv,9,d);return}
 if(s.scr=='sh'){if(v.gm==1)return ['SHUTTER','ALC+EEI fixes the shutter at EEI. Choose another gain mode first.',14];if(v.rt)return ['SHUTTER','Random trigger fixes the shutter speed. Switch it off first.',14];
  if(a=='f2')v.sm=R?0:cyc(v.sm,5,d);else if(v.sm==1)v.st=R?0:cyc(v.st,7,d);else if(v.sm==3)v.vs=R?0:d>0?1:0;else if(v.sm==4)v.sl=R?1:clip(v.sl+st,1,V(s).sl);else return ['FUNC1 buttons','This shutter mode has no value to change.',14];return}
 if(s.scr=='file'){if(s.f.ok)return ['FILE','Press ENTER/SET to go on, or MENU to cancel.',16];if(a=='f1')s.f.n=cyc(s.f.n,3,d);else if(s.f.n<2)s.f.rw=s.f.rw?0:1;return}
 const m=LM[s.i];if(s.i==7&&s.sub){if(v.ts==1&&a=='f1')v.tp=R?1:clip(v.tp+d,1,20);return}
 if(s.i==8){if(eei(s))return ['9: RANDOM TRIGGER','EEI is on. Leave EEI first.',11];if(a=='f1'){if(!v.rt)return no('Switch random trigger on first.');v.rtv=R?D.rtv:cyc(v.rtv,8,d);return}}
 if(s.i==1&&a=='f1'&&!v.con)return no('Switch CONTOUR on first.');const f=m[a];if(!f)return no('This menu item has no value on '+(a=='f1'?'FUNC1.':'FUNC2.'));if(a=='f1')v[f[0]]=R?D[f[0]]:clip(v[f[0]]+st,f[1],f[2]);else v[f[0]]=R?D[f[0]]:cyc(v[f[0]],f[1].length,d)}
function enter(s,T,show){const v=s.v;
 if(s.scr=='wb'){if(v.wb!=2&&v.wb!=3)return T('ENTER/SET button','Auto white balance needs AUTO1 or AUTO2.',12);if(v.cam==1){show(['COLOR BARS',rgt('WORKING')],3000);return T('COLOR BARS WORKING','Colour bars are on. Set CAM MODE to CAM and try again.',12)}const h='AUTO WHITE '+(v.wb-1);if(s.fail){show([h,rgt(s.fail+' ERROR')],3000);const f=s.fail;s.fail=0;if(f=='OBJECT')v.pnt=0;return T(h+': '+f+' ERROR',{'LOW LIGHT':'Too little light. Add light or raise the gain.','OVER LIGHT':'Too much light. Keep the sun and other strong light out of the lens.',OBJECT:'The object does not suit. Use another white object.'}[f],12)}
  show([h,rgt('OPERATION')],1600,'awb');return T(h,'The camera measures the white balance. PNT ON changes to PNT OFF when it is done.',[12,13])}
 if(s.scr=='file'){if(!s.f.ok){s.f.ok=1;return T('FILE','Press ENTER/SET again to go on, or MENU to cancel.',s.f.n==2||s.f.rw?17:16)}s.f.ok=0;const n=s.f.n,ab='AB'[n];if(n==2){show(['RM DATA TO CAM','SAVING!'],2000);return T('RM DATA TO CAM','The settings go to the memory of the camera and stay there without the remote.',17)}
  if(s.f.rw){Object.assign(v,cl(s.files[n]));show(['SCENE FILE '+ab,'READING!'],2000);return T('Scene file '+ab,'The settings of the file go to the camera.',17)}s.files[n]=sceneOf(cl(v));show(['SCENE FILE '+ab,'WRITING!'],2000);return T('Scene file '+ab,'The settings are stored.',16)}
 if(s.scr=='menu'&&s.i==7){if(s.sub){const c=v.ts;s.sub=0;if(c==2){s.t=['','',''].map(()=>' '.repeat(18));return T('TITLE SET, CLEAR','The title is deleted from the camera.',10)}return T('TITLE SET, POSITION','The position is stored in the remote.',10)}
  if(v.ts==0){s.ed=1;s.tx=0;match(s);return T('TITLE EDIT','FUNC1 moves the cursor in the title. FUNC2 chooses a character. ENTER/SET ends.',9)}s.sub=1;return T('TITLE SET, '+TSM[v.ts],v.ts==1?'FUNC1 ▲ moves the title up, FUNC1 ▼ moves it down. ENTER/SET stores the position.':'Press ENTER/SET again to delete the title, or MENU to cancel.',10)}
 return T('ENTER/SET button','It is for auto white balance, titles and scene files. It does nothing on this screen.',4)}
const match=s=>{const c=s.t[Math.floor(s.tx/18)][s.tx%18];CHARS.forEach((r,y)=>{const x=r.indexOf(c);if(x>=0)s.ch=[y,x]})};
function edAct(s,a,d,T){a=a.replace(/[xr]$/,'');if(a=='enter'){s.ed=null;return T('TITLE EDIT','The title is stored in the memory of the camera. It is not stored in the remote.',9)}
 if(a=='f1'){const y=Math.floor(s.tx/18),x=s.tx%18,c=CHARS[s.ch[0]][s.ch[1]];s.t[y]=s.t[y].slice(0,x)+c+s.t[y].slice(x+1);s.tx=(s.tx+d+54)%54;match(s);return T('TITLE EDIT','The character is set and the cursor moves '+(d>0?'right.':'left.'),9)}
 if(a=='f2'){const all=CHARS.join(''),L=CHARS.map(r=>r.length);let i=L.slice(0,s.ch[0]).reduce((p,q)=>p+q,0)+s.ch[1];i=(i+d+all.length)%all.length;let y=0;while(i>=L[y])i-=L[y++];s.ch=[y,i];return T('TITLE EDIT','The cursor moves '+(d>0?'right':'left')+' in the list of characters. FUNC1 sets the character.',9)}
 return T('TITLE EDIT','End with ENTER/SET first. The instructions do not say what other buttons do here.',9)}
function opAct(s,a,d,T,show){a=a.replace(/[xr]$/,'');if(a=='menu'){if(s.one)return T('AUTO IRIS LEVEL','Only this item is there, because you held ENTER/SET alone.',18);s.oi=clip(s.oi+d,0,2)}else if(a=='f2'){const o=OPM[s.oi];s.op2[o.k]=cyc(s.op2[o.k],o.v.length,d)}else if(a=='enter'){s.op={...s.op2};s.scr='menu';s.i=0;s.boot=1;show(['INITIALIZE',''],1800,'ready');return T('Start-up settings','Stored. The remote returns to normal operation.',18)}
 const o=OPM[s.oi];return T(o.n,o.what+' ENTER/SET stores it.',[18,19])}
function tipOf(s){if(s.scr=='wb')return ['WHITE BALANCE',['PRESET: 3200 K.','MANUAL: the WHITE PAINT knobs set red and blue.','AUTO1: the first value stored in the camera. ENTER/SET measures again.','AUTO2: the second value stored in the camera. ENTER/SET measures again.','FAW: the white balance follows the light all the time.'][s.v.wb],[11,13]];
 if(s.scr=='gain')return ['GAIN',s.v.gm==0?'dB mode. FUNC1 changes the value, FUNC2 the mode.':s.v.gm==1?'ALC+EEI. The shutter becomes EEI.'+(forced(s)?' The iris is automatic.':''):'ALC.'+(forced(s)?' The iris is automatic.':''),[13,16]];
 if(s.scr=='sh')return ['SHUTTER',s.v.gm==1?'ALC+EEI fixes the shutter at EEI. Choose another gain mode first.':s.v.rt?'Random trigger fixes the shutter speed. Switch it off first.':['NORMAL. FUNC2 chooses another mode.','STEP: FUNC1 changes the speed.','EEI.'+(forced(s)?' The iris is automatic.':''),'V.SCAN: FUNC1 changes the speed. This copy shows only the two ends of the range, because the instructions do not list the steps.','SLOW: FUNC1 changes the number of frames.'][s.v.sm],s.v.sm>2?15:14];
 if(s.scr=='file')return ['FILE',s.f.n==2?'Copies the settings of the remote to the camera. Press ENTER/SET.':'FUNC1 chooses the file, FUNC2 WRITE or READ. Then press ENTER/SET.',s.f.n==2||s.f.rw?17:16];
 const m=LM[s.i];return [(s.i+1)+': '+m.n,m.what,m.p]}
const after=s=>{const n=s.next;s.tr=null;s.next=null;if(n=='ready')s.boot=0;if(n=='awb'){s.tr=['AUTO WHITE '+(s.v.wb-1),rgt('COMPLETED')];s.ms=3000;s.v.pnt=0}};
/* go: open the remote at one screen */
const GOS={wb:['wbal'],awb:['wbal','enter'],paint:['wbal','f1+'],gain:['gain'],alceei:['gain','f2+'],sh:['shutter'],step:['shutter','f2+'],vscan:['shutter','f2+','f2+','f2+'],slow:['shutter','f2-'],file:['file'],read:['file','f2+'],tocam:['file','f1-'],setup:['setup'],op0:['setup'],op1:['setup','menu+'],op2:['setup','menu+','menu+'],setup1:['setup1'],reset:['reset'],init:['power','power'],eBars:['f2+','wbal','enter'],eGain:['gain','f2+','shutter'],eRt:['m9','f2+','shutter'],eEei:['shutter','f2+','f2+','m9'],edit:['m8','enter'],pos:['m8','f2+','enter'],clear:['m8','f2-','enter'],eLow:['LOW LIGHT'],eOver:['OVER LIGHT'],eObj:['OBJECT']};
for(let i=1;i<=10;i++)GOS['m'+i]=['m'+i];
function lpGo(ver,k){const s=lpStart(ver);let t;for(const a of GOS[k]||['m1']){if(/^m\d+$/.test(a)){s.scr='menu';s.i=a.slice(1)-1;t=tipOf(s)}else if(/^[A-Z ]+$/.test(a)){s.scr='wb';s.fail=a;t=lpAct(s,'enter')}else t=lpAct(s,a)}return [s,t]}
