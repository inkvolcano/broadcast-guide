// A small working model of the recorder: buttons, dial, screen, lights. No page code in here.
var HD_NAMES={ssd1:'SSD 1',ssd2:'SSD 2',sd1:'SD 1',sd2:'SD 2',usb:'USB',net:'NET'};
function HyperSim(M){
  var S=this; S.M=M; S.menus=hdMenus(M); S.items={}; S.val={};
  S.menus.forEach(function(g){g.items.forEach(function(i){if(i.id){S.items[g.id+'.'+i.id]=i;S.val[g.id+'.'+i.id]=Array.isArray(i.v)?i.v.slice():i.v}})});
  S.val['set.name']=M.name.replace('HyperDeck ','HD ');
  var clips=function(){return [{n:'HyperDeck_0001',len:240,seed:1},{n:'HyperDeck_0002',len:420,seed:2},{n:'HyperDeck_0003',len:300,seed:3}]};
  S.slots={}; M.slots.concat(['usb','net']).forEach(function(k){S.slots[k]={on:false,left:2606,clips:[]}});
  var first=M.slots[0]; S.slots[first]={on:true,left:2606,clips:clips()}; S.active=first;
  if(M.slots.length>2)S.slots.sd1={on:true,left:1573,clips:clips().slice(0,1)};
  S.mode='stop'; S.view='input'; S.clip=0; S.f=0; S.loop=0; S.speed=0; S.search=''; S.defl=0;
  S.src='SDI'; S.rem=false; S.vol=0; S.spk=false; S.flash=0; S.t=0; S.stack=[]; S.check={}; S.count=4; S.say='Ready. Press REC to record, PLAY to play, or MENU for settings.'; S.ev={};
}
HyperSim.prototype={
  top:function(){return this.stack[this.stack.length-1]},
  media:function(){return this.slots[this.active]},
  order:function(){var S=this;return S.M.slots.concat(['usb','net']).filter(function(k){return S.slots[k].on})},
  next:function(){var o=this.order(),i=o.indexOf(this.active);for(var j=1;j<o.length;j++){var k=o[(i+j)%o.length];if(this.slots[k].left>0)return k}return null},
  insert:function(k){var s=this.slots[k];if(s.on)return;s.on=true;s.left=k=='usb'?3796:1812;this.check[k]=1.6;if(!this.slots[this.active].on)this.active=k;this.ev['in:'+k]=1;this.say=HD_NAMES[k]+' is being checked: the light is green. When it goes out, the recorder is ready.'},
  eject:function(k){var s=this.slots[k];if(!s.on)return;if(this.mode=='rec'&&k==this.active){this.say='This is the media being recorded. Hold REC to move the recording to the next one first.';return}
    s.on=false;s.clips=[];delete this.check[k];if(k==this.active){this.mode='stop';this.view='input';this.active=this.order()[0]||k;this.clip=0;this.f=0}this.say=HD_NAMES[k]+' removed.'},
  low:function(){var S=this;S.order().forEach(function(k){if(k!=S.active)S.slots[k].on=false});S.media().left=170;if(S.mode!='rec'){S.stack=[];S.rem=false;S.press('rec')}S.say='Less than 3 minutes left and nowhere to continue: the timecode turns red and STOP flashes slowly. Insert more media.'},
  blocked:function(){if(this.rem){this.say='Remote is on, so another device has control. Turn off REM (or Setup, Remote) to use the front panel.';return true}},
  press:function(id){var S=this,top=S.top();S.ev['p:'+id]=1;
    if(S.vol>0&&id!='spk')S.vol=0;
    if(id=='menu'){if(!top){S.stack=[{t:'pages',i:0}];S.say='Menu open. Turn the dial or press SKIP to choose, then press SET.'}else{S.stack.pop();S.say=S.stack.length?'One step back.':'Back at the home screen.'}return}
    if(id=='set'){if(top)S.enter(top);else S.say='SET confirms a choice in the menu. Press MENU first.';return}
    if(top&&(id=='prev'||id=='next')){S.dial(id=='next'?1:-1);return}
    if(id=='rem'){S.rem=!S.rem;S.val['set.remote']=S.rem?'On':'Off';S.say=S.rem?'REM is lit: another device is in control.':'REM is off: the front panel is in control.';return}
    if(id=='spk'){if(S.spk){S.spk=false;S.say='Speaker off.'}else if(S.t-(S.lastSpk||-9)<.6){S.spk=true;S.say='Speaker stays on after a double press. Press once more to switch it off.'}else S.say='Hold to listen and turn the dial for volume. Double press to keep the speaker on.';S.lastSpk=S.t;return}
    if(S.blocked())return;
    if(top&&/rec|play|stop|rew|ffwd|input|search|jog|stl|scr/.test(id))S.stack=[];
    var m=S.media();
    if(id=='rec'){if(S.mode=='rec')return;if(!m.on){S.say='No media. Insert an SD card'+(S.M.panel=='rack'?' or SSD':'')+' first.';return}if(S.check[S.active]){S.say='Still checking the media. Wait until the green light goes out.';return}
      S.mode='rec';S.view='input';S.f=0;S.say='Recording to '+HD_NAMES[S.active]+'. REC and the media light are red.';return}
    if(id=='stop'){if(S.mode=='rec')S.endClip();S.mode='stop';S.loop=0;S.search='';S.speed=0;S.say='Stopped.';return}
    if(S.mode=='rec'){S.say='Press STOP before you do this: the recorder is recording.';return}
    if(id=='input'){S.src=S.src=='SDI'?'HDMI':'SDI';S.val['rec.input']=S.src;S.view='input';S.mode='stop';S.flash=2;S.say='Input is now '+S.src+'.';return}
    if(!m.on||!m.clips.length){S.say='There are no clips on '+HD_NAMES[S.active]+' to play. Record something first.';return}
    if(S.clip>=m.clips.length)S.clip=m.clips.length-1;
    if(id=='play'){if(S.mode=='play'){S.loop=2;S.say='Loop is on: all clips repeat. STOP ends it. There is also a mode that loops one clip, but the manual does not say how to choose it.'}else{if(S.view!='clip')S.f=0;S.mode='play';S.view='clip';S.say='Playing '+m.clips[S.clip].n+'. Press PLAY again to loop.'}S.search='';S.speed=1;return}
    S.view='clip';
    if(id=='next'){S.clip=Math.min(S.clip+1,m.clips.length-1);S.f=0;S.say='Next clip: '+m.clips[S.clip].n+'.';return}
    if(id=='prev'){if(S.f<=8||S.t-(S.lastPrev||-9)<1){S.clip=Math.max(0,S.clip-1);S.say='Previous clip: '+m.clips[S.clip].n+'.'}else S.say='Start of this clip. Press again for the previous clip.';S.f=0;S.lastPrev=S.t;return}
    if(id=='rew'||id=='ffwd'){var d=id=='rew'?-1:1;S.speed=8*d;S.mode=id;S.search='';S.say=(d<0?'Rewinding.':'Fast forward.')+' The manual does not list the speeds.';return}
    var modes=['jog','stl','scr'];
    if(id=='search')id=modes[(modes.indexOf(S.search)+1)%3];
    if(modes.indexOf(id)>=0){S.search=id;S.mode='search';S.defl=0;S.speed=0;S.say={jog:'Jog: each step of the dial moves one frame.',stl:'Shuttle: the further you turn the dial, the faster it plays.',scr:'Scroll: like shuttle but faster, for long clips.'}[id]}
  },
  hold:function(id){var S=this;
    if(id=='rec'&&S.mode=='rec'){var n=S.next();if(!n){S.say='There is no second card or drive with space to move to.';return true}var old=S.active;S.endClip();S.active=n;S.mode='rec';S.f=0;S.ev.swap=1;S.say='The recording moved from '+HD_NAMES[old]+' to '+HD_NAMES[n]+' without stopping. You can take '+HD_NAMES[old]+' out.';return true}
    if(id=='spk'){S.vol=6;S.ev.vol=1;S.say='Listening. Turn the dial now to change the volume.';return true}
    return false},
  endClip:function(){var m=this.media();if(this.f<1)return;m.clips.push({n:'HyperDeck_'+('000'+this.count).slice(-4),len:Math.max(1,Math.floor(this.f)),seed:this.count++});this.clip=m.clips.length-1;this.f=0;this.view='clip'},
  dial:function(n){var S=this,top=S.top();
    if(S.vol>0){S.vol=6;S.val['aud.spk']=Math.max(0,Math.min(100,S.val['aud.spk']+5*n));return}
    if(top){
      if(top.t=='num'){top.v=top.v+n*top.it.step;if(top.it.min!=null)top.v=Math.max(top.it.min,Math.min(top.it.max,top.v));return}
      if(top.t=='seg'){var it=top.it,r=it.max[top.i]-it.min[top.i]+1;top.v[top.i]=it.min[top.i]+((top.v[top.i]-it.min[top.i]+n)%r+r)%r;return}
      var L=S.rows(top).length;top.i=Math.max(0,Math.min(L-1,top.i+n));return}
    if(S.mode=='search'){if(S.search=='jog'){S.move(n)}else{S.defl=Math.max(-8,Math.min(8,S.defl+n));S.speed=S.defl*(S.search=='scr'?8:1.5)}return}
    S.say=S.mode=='rec'?'The dial does nothing here while recording.':'Choose a search mode first'+(S.M.panel=='rack'?' (JOG, STL or SCR)':' with SEARCH')+', then turn the dial.'},
  move:function(df){var S=this,c=S.media().clips;if(!c.length)return;S.f+=df;
    while(S.f<0){if(S.mode=='play'&&S.loop==1){S.f=0}else if(S.clip>0){S.clip--;S.f+=c[S.clip].len}else{S.f=0;S.defl=0;S.speed=0}}
    while(S.f>=c[S.clip].len){if(S.mode=='play'&&S.loop==1)S.f-=c[S.clip].len;else if(S.clip<c.length-1){S.f-=c[S.clip].len;S.clip++}else if(S.mode=='play'&&S.loop==2){S.clip=0;S.f=0}else{S.f=c[S.clip].len-1;if(S.mode!='search'){S.mode='stop'}S.speed=0;S.defl=0;break}}},
  tick:function(dt){var S=this;S.t+=dt;if(S.vol>0)S.vol-=dt;if(S.flash>0)S.flash-=dt;
    for(var k in S.check){S.check[k]-=dt;if(S.check[k]<=0)delete S.check[k]}
    if(S.mode=='rec'){S.f+=dt*30;var m=S.media();m.left-=dt;if(m.left<=0){m.left=0;var n=S.next();S.endClip();if(n){S.active=n;S.f=0}else{S.mode='stop';S.say='The media is full. Recording stopped.'}}}
    else if(S.mode=='play'||S.mode=='rew'||S.mode=='ffwd'||(S.mode=='search'&&S.speed))S.move(dt*30*S.speed)},
  moving:function(){return this.mode=='rec'||this.mode=='play'||this.mode=='rew'||this.mode=='ffwd'||this.mode=='search'&&!!this.speed},
  isLow:function(){return this.mode=='rec'&&this.media().left<180&&!this.next()},
  // ---- menus
  show:function(ref){var S=this,v=S.val[ref],it=S.items[ref];
    if(it.t=='active')return S.media().on?HD_NAMES[S.active]:'None';
    if(ref=='sto.media1'||ref=='sto.media2'){var o=S.order().filter(function(k){return k!='usb'&&k!='net'}),k=o[ref=='sto.media1'?0:1];return k?HD_NAMES[k]+': Card '+k.slice(-1):'None'}
    if(it.t=='media3')return S.slots.net.on?'NET: '+(S.M.panel=='shuttle'?'Ocean Rushes':'Wildlife Rushes'):S.slots.usb.on?'USB: Drive A':'None';
    if(it.t=='seg')return v.map(function(x){return (it.pad?('0'+x).slice(-Math.max(2,(''+x).length)):x)}).join(it.sep);
    return v+(it.unit||'')},
  rows:function(fr){var S=this;if(fr.t=='pages')return S.menus;if(fr.t=='items')return S.menus.filter(function(g){return g.id==fr.g})[0].items.filter(function(i){return i.id});return fr.o},
  ref:function(){var a=this.stack;for(var i=a.length-1;i>=0;i--){if(a[i].ref)return a[i].ref;if(a[i].t=='items')return a[i].g+'.'+this.rows(a[i])[a[i].i].id;if(a[i].t=='pages')return this.menus[a[i].i].id}return null},
  open:function(ref){var S=this,g=ref.split('.')[0],id=ref.split('.')[1],gi=S.menus.findIndex(function(x){return x.id==g});if(gi<0)return;S.stack=[{t:'pages',i:gi}];if(id){var fr={t:'items',g:g,i:0};fr.i=Math.max(0,S.rows(fr).findIndex(function(x){return x.id==id}));S.stack.push(fr)}S.say='Showing '+(id?S.items[ref].n:S.menus[gi].n)+'. Press SET to change it.'},
  pick:function(ref,title,o,cur,on,text){this.stack.push({t:'pick',ref:ref,title:title,o:o,i:Math.max(0,o.indexOf(cur)),cur:cur,on:on,text:text})},
  back:function(n){this.stack.length-=n},
  enter:function(fr){var S=this;
    if(fr.t=='pages'){S.stack.push({t:'items',g:S.menus[fr.i].id,i:0});S.say='Turn the dial to a setting and press SET.';return}
    if(fr.t=='num'){S.val[fr.ref]=fr.v;S.back(1);S.ev['s:'+fr.ref]=1;S.say='Saved.';return}
    if(fr.t=='seg'){if(fr.i<fr.v.length-1){fr.i++;return}S.val[fr.ref]=fr.v;S.back(1);S.ev['s:'+fr.ref]=1;S.say='Saved.';return}
    if(fr.t=='pick'){fr.on.call(S,fr.o[fr.i]);return}
    var it=S.rows(fr)[fr.i],ref=fr.g+'.'+it.id,v=S.val[ref];
    if(it.stat&&S.val['set.proto']!='Static IP'){S.say='Set Protocol to Static IP before you edit this.';return}
    if((it.id=='date'||it.id=='time')&&S.val['set.autodt']=='On'){S.say='Switch Auto Set Date and Time off before you set this by hand.';return}
    switch(it.t){
      case 'ro':S.say='This line only shows information.';return;
      case 'toggle':S.val[ref]=v=='On'?'Off':'On';S.ev['s:'+ref]=1;if(ref=='set.remote')S.rem=S.val[ref]=='On';S.say=it.n+' is '+S.val[ref]+'.';return;
      case 'num':S.stack.push({t:'num',ref:ref,it:it,v:v});return;
      case 'seg':S.stack.push({t:'seg',ref:ref,it:it,v:v.slice(),i:0});S.say='Turn to change the number, press SET for the next one.';return;
      case 'active':var o=S.order();if(!o.length){S.say='No media connected.';return}S.pick(ref,it.n,o.map(function(k){return HD_NAMES[k]}),HD_NAMES[S.active],function(x){for(var k in HD_NAMES)if(HD_NAMES[k]==x){if(S.mode=='rec'){S.say='Stop recording first.';return}S.active=k;S.clip=0;S.f=0;S.view='input'}S.back(1);S.ev['s:'+ref]=1;S.say=x+' is now used for recording and playback.'});return;
      case 'media3':var l=[];if(S.slots.usb.on)l.push('Drive A');if(S.slots.net.on)l.push(S.M.panel=='shuttle'?'Ocean Rushes':'Wildlife Rushes','Remove Network Location');if(!l.length){S.say='Nothing on EXT DISK and no network folder. Connect a USB disk or use Set Network Location.';return}
        S.pick(ref,it.n,l,l[0],function(x){if(x[2]=='m'){S.eject('net')}S.back(1)});return;
      case 'net':var fo=S.M.panel=='shuttle'?'Ocean Rushes':'Wildlife Rushes';S.pick(ref,fo,['Set This Location','GVs','Scratch','IVs'],'',function(x){if(x!='Set This Location'){S.say='This would open the folder '+x+'. Choose Set This Location to use '+fo+'.';return}S.slots.net.on=true;S.ev.net=1;S.back(1);S.say='The folder now appears in the list of the last media position.'});S.say='First the recorder lists the servers on your network, then the shares. The manual does not show those two lists, so this starts at the folder in its picture.';return;
      case 'format':if(S.mode=='rec'){S.say='Stop recording first.';return}S.pick(ref,it.n,S.order().filter(function(k){return k!='net'}).map(function(k){return HD_NAMES[k]}),'',function(md){S.pick(ref,'Choose format',['HFS+','exFAT'],'',function(ff){S.pick(ref,'Format '+md+'?',['Cancel','Format'],'',function(a){if(a=='Cancel'){S.back(3);return}for(var k in HD_NAMES)if(HD_NAMES[k]==md){S.slots[k].clips=[];S.slots[k].left=3600;S.clip=0;S.view='input'}S.ev.format=ff;S.back(3);S.pick(ref,'Format complete',['OK'],'',function(){S.back(1)},md+' is ready.')},'Everything on '+md+' will be erased ('+ff+').')})});return;
      case 'fcache':S.pick(ref,'Format cache?',['Cancel','Format'],'',function(){S.back(1)},'The cache drive will be erased.');return;
      case 'reset':S.pick(ref,'Factory reset?',['Cancel','Reset'],'',function(a){if(a=='Cancel'){S.back(1);return}var n=new HyperSim(S.M);S.val=n.val;S.rem=false;S.stack=[];S.src='SDI';S.say='All settings are back to the start.'},'All settings will be restored.');return;
      default:S.pick(ref,it.n,it.o,v,function(x){S.val[ref]=x;S.ev['s:'+ref]=x;if(ref=='rec.input'){S.src=x;S.view='input'}if(ref=='rec.codec'&&x.indexOf('H.')&&S.val['aud.chan']=='AAC 2')S.val['aud.chan']='PCM 2';
        if(ref=='aud.chan'&&x=='AAC 2'&&S.val['rec.codec'].indexOf('H.')){S.val[ref]='PCM 2';S.say='AAC needs the H.264 or H.265 codec.';return}S.back(1);S.say=it.n+' set to '+x+'.'});
    }},
  // ---- lights
  lights:function(){var S=this,slow=S.t%1.4<.7,L={rec:S.mode=='rec',play:S.mode=='play'||S.mode=='rec',stop:S.isLow()?slow:(S.mode=='stop'&&S.media().on&&!S.check[S.active]),set:S.stack.length>0&&S.t%1<.55,menu:S.stack.length>0,rem:S.rem,spk:S.spk||S.vol>0,stl:S.search=='stl',jog:S.search=='jog',scr:S.search=='scr',search:!!S.search,slot:{}};
    S.M.slots.forEach(function(k){var c=0,spin=0;if(S.check[k])c=1;else if(k==S.active&&S.slots[k].on){if(S.mode=='rec')c=2;else if(S.mode=='play'||S.mode=='rew'||S.mode=='ffwd'||S.mode=='search'&&S.speed){c=1;spin=S.speed}}L.slot[k]={c:c,spin:spin}});return L},
  // ---- screen, 640 x 480
  tc:function(f){f=Math.max(0,Math.floor(f));var p=function(n){return('0'+n).slice(-2)};return p(Math.floor(f/108000)%24)+':'+p(Math.floor(f/1800)%60)+':'+p(Math.floor(f/30)%60)+':'+p(f%30)},
  left:function(s){s=Math.max(0,Math.floor(s));var p=function(n){return('0'+n).slice(-2)};return s>=3600?Math.floor(s/3600)+':'+p(Math.floor(s/60)%60)+':'+p(s%60):p(Math.floor(s/60))+':'+p(s%60)},
  draw:function(g){var S=this,top=S.top();g.save();g.textBaseline='middle';if(top)S.drawMenu(g,top);else S.drawHome(g);g.restore()},
  font:function(g,w,px){g.font=w+' '+px+'px "Barlow","Helvetica Neue",Arial,sans-serif'},
  drawHome:function(g){var S=this,m=S.media(),W=640;g.fillStyle='#0b1220';g.fillRect(0,0,W,480);g.fillStyle='#fff';
    var icon=function(k,x,y){g.beginPath();if(k=='rec'){g.fillStyle='#ff2a1f';g.arc(x,y,17,0,7);g.fill()}else{g.fillStyle='#fff';var tri=function(a,d,s){g.moveTo(a,y-s);g.lineTo(a+d*s*1.3,y);g.lineTo(a,y+s)};
      if(k=='stop')g.rect(x-14,y-14,28,28);else if(k=='play')tri(x-10,1,16);else if(k=='jog'){g.rect(x-12,y-14,8,28);g.rect(x+4,y-14,8,28)}else if(k=='stl'||k=='scr'){tri(x-8-(k=='scr'?5:0),-1,13);tri(x+8+(k=='scr'?5:0),1,13)}else if(k=='rew'){tri(x,-1,14);tri(x+18,-1,14)}else if(k=='ffwd'){tri(x-18,1,14);tri(x,1,14)}g.fill();
      if(k=='scr'){g.beginPath();g.arc(x,y,5,0,7);g.fill()}
      if(k=='loop1'||k=='loop2'){g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(x,y,15,.5,5.6);g.stroke();g.beginPath();tri(x+8,1,9);g.fill();if(k=='loop1'){S.font(g,700,17);g.textAlign='center';g.fillText('1',x,y+1)}}}};
    icon(S.mode=='search'?S.search:S.mode=='play'&&S.loop?'loop'+S.loop:S.mode,56,34);
    g.fillStyle='#26314a';g.fillRect(108,8,2,52);g.fillRect(430,8,2,52);
    S.font(g,500,32);g.textAlign='center';g.fillStyle='#fff';
    g.fillText(S.vol>0?'Volume '+S.val['aud.spk']+'%':S.flash>0?S.src:S.M.std,270,36);
    var badge=function(k,x,fill){g.lineWidth=3;g.strokeStyle='#fff';g.beginPath();g.rect(x,8,54,54);if(fill){g.fillStyle='#fff';g.fill()}g.stroke();g.fillStyle=fill?'#0b1220':'#fff';S.font(g,600,19);g.fillText(HD_NAMES[k].split(' ')[0],x+27,21);S.font(g,700,34);g.fillText(k=='usb'||k=='net'?'3':k.slice(-1),x+27,46)};
    var nx=S.mode=='rec'&&S.next();if(S.mode=='rec'&&S.t%4>2)g.fillText(S.left(m.left),540,36);else if(!m.on){S.font(g,600,28);g.fillText('No media',540,36)}else if(nx){badge(S.active,464,0);g.fillStyle='#fff';g.fillRect(526,33,22,5);g.beginPath();g.moveTo(544,24);g.lineTo(558,35);g.lineTo(544,46);g.fill();badge(nx,566,1)}else badge(S.active,566,1);
    S.font(g,600,92);g.fillStyle=S.isLow()?'#ff3b30':'#fff';g.fillText(S.view=='clip'&&S.mode!='rec'?S.tc(S.f):S.mode=='rec'?S.tc(S.f):'00:00:00:00',320,122,600);
    g.save();g.beginPath();g.rect(0,186,510,294);g.clip();S.picture(g,0,186,510,294);g.restore();
    if(S.val['set.ref']=='External'){g.fillStyle='rgba(20,24,32,.75)';g.fillRect(12,198,62,30);g.fillStyle='#fff';S.font(g,700,20);g.fillText('REF',43,214)}
    var on=S.view=='input'||S.moving();for(var c=0;c<2;c++){var lv=on?.55+.2*Math.sin(S.t*7+c*2)+.12*Math.sin(S.t*17+c):0,x=534+c*48,Y=466,Hh=262;[[0,.58,'#04c804','#063c08'],[.58,.92,'#ffe600','#4d4604'],[.92,1,'#ff1a10','#5a0c08']].forEach(function(z){g.fillStyle=z[3];g.fillRect(x,Y-z[1]*Hh,32,(z[1]-z[0])*Hh-2);var top=Math.min(z[1],lv);if(top>z[0]){g.fillStyle=z[2];g.fillRect(x,Y-top*Hh,32,(top-z[0])*Hh-(top==z[1]?2:0))}})}},
  picture:function(g,x,y,w,h){var S=this,c=S.view=='clip'&&S.media().clips[S.clip];
    if(!c&&!(S.src=='HDMI')){ // SDI source: simple studio shot
      S.scene(g,x,y,w,h,0,S.t*30)}else if(!c){var b=['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'];b.forEach(function(k,i){g.fillStyle=k;g.fillRect(x+w*i/7,y,w/7+1,h)})}
    else{S.scene(g,x,y,w,h,c.seed,S.f);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,y+h-38,w,38);S.font(g,500,22);g.fillStyle='#fff';g.textAlign='left';g.fillText(c.n+'   '+(S.clip+1)+'/'+S.media().clips.length,x+14,y+h-18)}},
  scene:function(g,x,y,w,h,seed,f){var P=[['#f2c879','#c9803f','#6e4327'],['#8fd0ea','#4b9a62','#23573b'],['#f5a58a','#a05577','#4c2c54'],['#bfe0e6','#d9b36c','#8d6236']][seed%4];
    var q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,P[0]);q.addColorStop(1,'#fff3dc');g.fillStyle=q;g.fillRect(x,y,w,h);g.fillStyle='#fffbe8';g.beginPath();g.arc(x+w*(.2+.6*((f/600)%1)),y+h*.28,h*.1,0,7);g.fill();
    for(var l=1;l<3;l++){g.fillStyle=P[l];g.beginPath();g.moveTo(x,y+h);for(var i=0;i<=24;i++)g.lineTo(x+w*i/24,y+h*(.38+.2*l)+Math.sin(i*.55*l+seed*2+f*.012*l)*h*.09);g.lineTo(x+w,y+h);g.fill()}
    var px=x+((f*4)%(w+90))-45;g.fillStyle='#1c2430';g.beginPath();g.arc(px,y+h*.6,13,0,7);g.fill();g.fillRect(px-11,y+h*.65,22,46);g.fillRect(px-11+Math.sin(f*.4)*7,y+h*.65+44,9,26);g.fillRect(px+2-Math.sin(f*.4)*7,y+h*.65+44,9,26)},
  drawMenu:function(g,fr){var S=this,dk=S.val['set.front'][0]=='D',C=dk?{bg:'#0a0f18',hd:'#26303f',tx:'#e9edf3',mu:'#7f8b9c',va:'#fff',ln:'#1c2431'}:{bg:'#e8e9ea',hd:'#cfd1d3',tx:'#20242a',mu:'#8b9097',va:'#0b62c4',ln:'#d3d5d7'},H=68,blue='#0b62c4';
    g.fillStyle=C.bg;g.fillRect(0,0,640,480);
    var head=function(t,hot,arrow){g.fillStyle=hot?blue:C.hd;g.fillRect(0,0,640,72);g.fillStyle=hot?'#fff':C.tx;S.font(g,600,34);g.textAlign='center';g.fillText(t,320,38);if(arrow){g.textAlign='right';g.fillText('›',610,34)}};
    var row=function(y,n,v,hot,mut,tick){if(hot){g.fillStyle=blue;g.fillRect(0,y,640,H)}else{g.fillStyle=C.ln;g.fillRect(20,y+H-2,600,2)}S.font(g,500,29);g.textAlign='left';g.fillStyle=hot?'#fff':mut?C.mu:C.tx;g.fillText(n,30,y+H/2+1,v?345:560);g.textAlign='right';g.fillStyle=hot?'#fff':mut?C.mu:C.va;if(v)g.fillText(v,612,y+H/2+1,240);if(tick){g.strokeStyle=hot?'#fff':C.va;g.lineWidth=5;g.beginPath();g.moveTo(574,y+35);g.lineTo(586,y+47);g.lineTo(608,y+21);g.stroke()}};
    if(fr.t=='pages'||fr.t=='items'){var pg=fr.t=='pages'?S.menus[fr.i]:S.menus.filter(function(x){return x.id==fr.g})[0];head(pg.n,fr.t=='pages',1);
      var cur=fr.t=='items'?S.rows(fr)[fr.i]:null,ci=cur?pg.items.indexOf(cur):0,st=Math.max(0,Math.min(ci-3,pg.items.length-6));if(ci<4)st=0;
      for(var k=0;k<6&&st+k<pg.items.length;k++){var it=pg.items[st+k],y=72+k*H;if(it.h){g.fillStyle=dk?'#141b28':'#f3f4f4';g.fillRect(0,y,640,H);S.font(g,500,28);g.fillStyle=C.mu;g.textAlign='center';g.fillText(it.h,320,y+H/2)}else row(y,it.n,S.show(pg.id+'.'+it.id),it==cur,it.t=='ro')}
      if(fr.t=='pages'){g.textAlign='center';for(var d=0;d<S.menus.length;d++){g.fillStyle=d==fr.i?'#fff':'rgba(255,255,255,.45)';g.beginPath();g.arc(40+d*22,38,6,0,7);g.fill()}}return}
    if(fr.t=='pick'){head(fr.title);var y0=72;if(fr.text){S.font(g,500,26);g.fillStyle=C.tx;g.textAlign='center';g.fillText(fr.text,320,130,600);y0=200}
      if(S.items[fr.ref]&&S.items[fr.ref].t=='cam'){S.font(g,700,190);g.fillStyle=C.va;g.textAlign='center';g.fillText(fr.o[fr.i],320,250);g.fillStyle=C.hd;g.fillRect(120,410,400,8);g.fillStyle=blue;g.fillRect(120,410,400*fr.i/(fr.o.length-1),8);return}
      var n=fr.text?4:6,s2=Math.max(0,Math.min(fr.i-n+2,fr.o.length-n));for(var j=0;j<n&&s2+j<fr.o.length;j++)row(y0+j*H,fr.o[s2+j],'',s2+j==fr.i,0,fr.o[s2+j]==fr.cur);return}
    head(fr.it.n);g.textAlign='center';
    if(fr.t=='num'){S.font(g,600,130);g.fillStyle=C.va;g.fillText(fr.v+fr.it.unit,320,250);if(fr.it.min!=null){g.fillStyle=C.hd;g.fillRect(90,390,460,10);g.fillStyle=blue;g.fillRect(90,390,460*(fr.v-fr.it.min)/(fr.it.max-fr.it.min),10)}return}
    var w=560/fr.v.length;fr.v.forEach(function(x,i){var cx=40+w*(i+.5);if(i==fr.i){g.fillStyle=blue;g.fillRect(cx-w/2+8,190,w-16,110)}S.font(g,600,58);g.fillStyle=i==fr.i?'#fff':C.tx;g.fillText(fr.it.pad?('0'+x).slice(-Math.max(2,(''+x).length)):x,cx,248);if(i<fr.v.length-1){g.fillStyle=C.mu;g.fillText(fr.it.sep,cx+w/2,244)}})}
};
// Guided tasks: each step is ticked off by what the simulator really did.
var HD_TASKS=[
 {n:'Record a clip and play it back', p:9, steps:[['Press REC. The media light turns red.',function(s){return s.mode=='rec'}],['Let it run for a moment, then press STOP.',function(s){return s.count>s.t0.count&&s.mode!='rec'}],['Press PLAY to watch it.',function(s){return s.mode=='play'}]]},
 {n:'Change the codec', p:15, steps:[['Press MENU.',function(s){return s.stack.length>0}],['With Record highlighted, press SET.',function(s){return s.stack.length>1&&s.stack[1].g=='rec'}],['Turn the dial to Codec and press SET.',function(s){return s.stack.length>2&&s.stack[2].ref=='rec.codec'}],['Turn to another codec and press SET.',function(s){return s.val['rec.codec']!=s.t0.codec}],['Press MENU until you see the home screen.',function(s){return !s.stack.length}]]},
 {n:'Survive a card that is nearly full', p:9, start:'low', steps:[['Look at the screen: the timecode is red and STOP flashes slowly. Insert more media.',function(s){return !!s.next()}],['Check that the timecode is white again. Then hold REC to move the recording to the new media.',function(s){return s.ev.swap}],['Press STOP.',function(s){return s.mode=='stop'}]]},
 {n:'Find one exact frame', p:11, steps:[['Press PLAY.',function(s){return s.mode=='play'}],['Choose jog with the JOG or SEARCH button.',function(s){return s.search=='jog'}],['Turn the dial one step at a time.',function(s){return s.t0.jogF!=null&&s.f!=s.t0.jogF||(s.t0.jogF=s.f,false)}],['Press PLAY or STOP to leave search.',function(s){return !s.search}]]},
 {n:'Format a card', p:22, steps:[['Press MENU, turn to Storage and press SET.',function(s){return s.stack.length>1&&s.stack[1].g=='sto'}],['Turn to Format Media and press SET.',function(s){return s.stack.length>2&&s.stack[2].ref=='sto.format'}],['Choose the media, then HFS+ or exFAT, then Format.',function(s){return s.ev.format}],['Press SET on OK.',function(s){return s.stack.length<3}]]},
 {n:'Let an ATEM switcher take control', p:58, steps:[['Turn Remote on: with the REM button, or with Setup, Remote.',function(s){return s.rem}],['Open Setup and find IP Address. You enter this address in the ATEM.',function(s){return s.ref()=='set.ip'}]]}
];
