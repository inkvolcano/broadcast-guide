// Buttons, dial and lights of both Shuttles. Builds on the small recorder model in sim.js.
HD_NAMES.m2='M.2 SSD';HD_NAMES.cf1='CFast 1';HD_NAMES.cf2='CFast 2';
function makeShuttle(M){
 var S=new HyperSim(M),B=HyperSim.prototype,hd=!M.touch;
 S.src=hd?'HDMI':'SDI';S.clipMode=false;S.nav=null;S.script=0;S.run=0;S.say=hd?'Ready. Press REC to record, PLAY to play, or MENU for settings. The picture is the HDMI output.':'Ready. Tap the screen or use the buttons. Every icon on the screen works.';
 S.second='usb';
 S.max=function(){return hd?+S.val['set.max'].slice(1):50};
 S.tele=function(){return S.val['rec.codec']=='Teleprompter'};
 S.blocked=function(){if(S.rem&&M.ext){S.say='REM is lit, so another device has control. Press REM to use the buttons here.';return true}if(S.rem){S.say='Remote is on, so another device has control. Turn it off in Setup, Remote to use the buttons.';return true}};
 S.show=function(ref){if(hd&&ref=='sto.media1')return S.slots.sd1.on?'SD 1: Card 1':'None';if(hd&&ref=='sto.media2')return S.slots.net.on?'NET: Ocean Rushes':S.slots.usb.on?'USB: Drive A':'None';return B.show.call(S,ref)};
 S.press=function(id){var top=S.top(),m=S.media();S.ev['p:'+id]=1;
  if(hd){if(id=='menu'||id=='set'||(top&&(id=='prev'||id=='next'))){B.press.call(S,id);S.val['set.name']='HyperDeck Shuttle HD';return}}
  else{if(id=='menu'){S.dash();return}if(id=='set'){S.say='The manual explains SET only for the Shuttle HD. On this model you tap the touchscreen.';return}
   if(id=='spk'){S.spk=!S.spk;S.say=S.spk?'Speaker on. Tap the audio meters to change the volume.':'Speaker off.';return}}
  if(M.ext){if(id=='rem'){S.rem=!S.rem;S.say=S.rem?'Remote is on: another deck or the Extreme Control now has control over RS-422.':'Remote is off: you control the recorder here.';return}
   if(id=='lut'){if(!S.val['luts.active']){S.say='No LUT is active yet. Choose one first: menu icon, LUTs tab.';return}S.val['mon.lut']=S.val['mon.lut']=='On'?'Off':'On';S.say=S.val['mon.lut']=='On'?'The screen shows the picture through the LUT. The recording does not change.':'LUT off.';return}}
  if(S.blocked())return;
  if(hd&&top&&/rec|play|stop|jog|scr|both|clip/.test(id))S.stack=[];
  if(!hd)S.closeAll&&/rec|play|stop|jog|scr|both|clip/.test(id)&&S.closeAll();
  if(S.tele()&&id!='rec'){S.teleKey(id);return}
  if(id=='rec'){if(S.tele()){S.say='The codec is set to Teleprompter. Choose a video codec to record.';return}if(S.mode=='rec')return;if(!m.on){S.say='No media. Insert '+(M.ext?'a CFast':'an SD')+' card or connect a USB disk first.';return}if(S.check[S.active]){S.say='Still checking the media. Wait until the green light goes out.';return}
   S.nav=null;S.search='';S.mode='rec';S.view='input';S.f=0;S.loop=0;S.say='Recording to '+HD_NAMES[S.active]+'. REC and PLAY are lit and the '+(S.active=='sd1'?'SD':'DISK')+' light is red.';if(M.ext)S.say='Recording'+(S.src=='4 x SDI'?' four files at once':'')+' to '+HD_NAMES[S.active]+'. REC and the timecode are red'+(/^cf/.test(S.active)?', and so is the light next to the card.':'.');return}
  if(id=='stop'){var was=S.mode;if(was=='rec')S.endClip();if(S.nav){S.nav=null;S.mode='stop';S.search='';S.speed=0;S.say='Volume navigation closed.';return}
   if(!hd&&was=='stop'&&S.view=='clip'){S.view='input';S.say='Back in record mode: you see the input again.';return}
   S.mode='stop';S.loop=0;S.search='';S.speed=0;S.defl=0;if(was=='rec'){S.view='input';S.say='Recording saved.'}else S.say=hd?'Stopped. Press REC to record from the input again.':'Stopped. Press STOP again to go back to record mode.';return}
  if(S.mode=='rec'){S.say='Press STOP before you do this: the recorder is recording.';return}
  if(!m.on||!m.clips.length){S.say='There are no clips on '+HD_NAMES[S.active]+' to play. Record something first.';return}
  if(S.clip>=m.clips.length)S.clip=m.clips.length-1;
  if(id=='clip'){if(S.nav){S.nav.i=Math.max(0,S.nav.i-1);S.say='One step up in the list.';return}S.clipMode=!S.clipMode;if(S.loop)S.loop=S.clipMode?1:2;S.say=S.clipMode?'Clip mode: playback stops at the end of this clip.':'Clip mode off: playback runs through all clips.';return}
  if(id=='play'){S.nav=null;if(S.mode=='play'){S.loop=M.ext?(S.loop+1)%3:S.clipMode?1:2;S.say=M.ext?['Loop off.','Looping this clip. Press PLAY again to loop all clips.','Looping all clips. Press PLAY again to stop looping.'][S.loop]:(S.clipMode?'Looping this clip.':'Looping all clips.')+' Press STOP to end.'}else{if(S.view!='clip')S.f=0;S.mode='play';S.view='clip';S.say='Playing '+m.clips[S.clip].n+'. Press PLAY again to loop '+(S.clipMode?'this clip.':'all clips.')}S.search='';S.speed=1;return}
  if(!hd&&S.view=='input'&&(id=='prev'||id=='next')){S.say='The skip buttons do nothing in record mode. Press PLAY first.';return}
  S.view='clip';
  if(id=='ffwd'||id=='rew'){S.shut(id=='ffwd'?1:-1);return}
  if(id=='next'||id=='prev')return B.press.call(S,id);
  if(id=='scr'){if(S.nav){S.nav.i=Math.min(4,S.nav.i+1);S.say='One step down in the list.';return}S.nav={i:1};S.search='scr';S.mode='search';S.speed=0;S.defl=0;S.say='Scroll: the picture follows the dial. The file path window is open, with the folder names of the manual’s picture: SCR goes down, CLIP goes up, STOP closes it.';return}
  if(id=='jog'||id=='both'){S.nav=null;S.search=id=='jog'?'jog':'stl';S.mode='search';S.speed=0;S.defl=0;S.say=id=='jog'?'Jog: each step of the dial moves one frame.':'Shuttle: the further you turn, the faster it plays, up to x'+S.max()+'. The manual does not list the speeds in between.'}};
 S.teleKey=function(id){if(id=='play'){S.run=S.run?0:1;S.search='';S.say=S.run?'The script scrolls by itself.':'The script is paused.'}else if(id=='stop'){S.run=0;S.search='';S.say='Script stopped.'}else if(id=='jog'||id=='scr'||id=='both'){S.search=id=='both'?'stl':id;S.run=0;S.defl=0;S.say={jog:'Turn the dial: the script moves at a constant low speed.',scr:'Turn the dial: the script moves at a constant higher speed.',both:'Turn the dial: the faster you turn, the faster the script moves.'}[id]}else if(id=='next'||id=='prev'){S.script=0;S.run=0;S.say='The skip keys move between script files.'}else S.say='CLIP does nothing with the teleprompter.'};
 S.hold=function(){return false};
 S.dial=function(n){if(hd&&S.top())return B.dial.call(S,n);
  if(!hd&&S.ui&&(S.ui.dash||S.ui.win)){S.say='Tap the touchscreen to change settings.';return}
  if(S.tele()){if(S.search=='stl'){S.defl=Math.max(-8,Math.min(8,S.defl+n));S.run=S.defl*.6}else if(S.search)S.run=(n<0?-1:1)*(S.search=='jog'?.5:2);else S.say='Press JOG, SCR or both first, then turn the dial.';return}
  if(S.mode!='search'){S.say=S.mode=='rec'?'The dial does nothing here while recording.':'Choose a search mode first: JOG, SCR, or both together for shuttle.';return}
  if(S.search=='jog')S.move(n);else if(S.search=='scr')S.move(n*15);else{S.defl=Math.max(-8,Math.min(8,S.defl+n));S.speed=Math.sign(S.defl)*Math.min(S.max(),[0,1,2,4,8,16,25,35,50][Math.abs(S.defl)])}};
 S.move=function(df){var c=S.media().clips[S.clip];if(S.clipMode&&S.mode=='play'&&!S.loop&&c&&S.f+df>=c.len){S.f=c.len-1;S.mode='stop';S.speed=0;S.say='Clip mode: playback stopped at the end of the clip.';return}B.move.call(S,df)};
 S.tick=function(dt){B.tick.call(S,dt);if(S.run)S.script=Math.max(0,S.script+S.run*dt*60)};
 S.moving=function(){return B.moving.call(S)||!!S.run};
 S.isLow=function(){return false};
 S.lights=function(){var L=B.lights.call(S);L.play=S.mode=='play'||S.mode=='rec'&&!M.ext||!!S.run;if(M.ext){L.rem=S.rem;L.lut=S.val['mon.lut']=='On';L.ffwd=S.mode=='ffwd';L.rew=S.mode=='rew';L.stop=S.mode=='stop'}L.clip=S.clipMode;L.jog=S.search=='jog'||S.search=='stl';L.scr=S.search=='scr'||S.search=='stl';L.slot.usb=L.slot.sd1&&S.active!='sd1'&&S.media().on?{c:S.mode=='rec'?2:S.moving()?1:0}:{c:0};return L};
 S.insertBase=S.insert;S.insert=function(k){B.insert.call(S,k);if(M.slots.indexOf(k)<0){if(k=='usb'&&S.slots.usb.on)S.second='usb';S.say=k=='usb'?'USB disk connected on EXT DISK.':HD_NAMES[k]+' ready.';delete S.check[k]}};
 S.picture=function(g,x,y,w,h){var c=S.view=='clip'&&S.mode!='rec'&&S.media().clips[S.clip];S.scene(g,x,y,w,h,c?c.seed:0,c?S.f:S.t*30)};
 S.drawTele=function(g,w,h){var T=['Good evening and welcome','to the programme.','Tonight we look at how','a small recorder can also','work as a teleprompter.','Save your script as plain','text or rich text, put it','on the card and choose','Teleprompter as the codec.','Then press PLAY and read.','Thank you for watching.'];
  var v=S.val,m=hd?'mon.':'mon.',fs=h*.03*v[m+'font']/100,lh=fs*(.9+v[m+'line']/1000*3),mx=w*v[m+'margin']/100;g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle='#000';g.fillRect(0,0,w,h);if(v[m+'fliph']=='On'){g.translate(w,0);g.scale(-1,1)}if(v[m+'flipv']=='On'){g.translate(0,h);g.scale(1,-1)}
  S.font(g,600,fs);g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';var y=h*.25-S.script*h/540,words=T.join(' ').split(' '),ln='';words.concat('\n').forEach(function(q){if(q=='\n'||g.measureText(ln+' '+q).width>w-2*mx){if(y>-lh&&y<h+lh)g.fillText(ln,mx+4,y,w-2*mx);y+=lh;ln=q}else ln=ln?ln+' '+q:q});if(y<-lh)S.script=0;g.restore()};
 // file path window as pictured on manual page 94: lower left of the picture, chosen row in white
 S.drawNav=function(g,x,y,k){if(!S.nav)return;var c=S.media().clips[S.clip]||{n:''},rows=['Cloud Pod Studio','Projects','GVs','Yachts',c.n];g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='rgba(8,14,20,.86)';g.fillRect(0,0,330,170);g.textBaseline='middle';rows.forEach(function(r,i){var on=i==S.nav.i,yy=5+i*32;if(on){g.fillStyle='#e6e6e4';g.fillRect(4,yy,322,32)}g.strokeStyle=g.fillStyle=on?'#2a2e33':i<S.nav.i?'#fff':'#7d868f';g.lineWidth=2;var a=18,b=yy+8;g.beginPath();if(i==0){g.moveTo(a+4,b);g.lineTo(a+18,b);g.lineTo(a+22,b+9);g.lineTo(a+22,b+16);g.lineTo(a,b+16);g.lineTo(a,b+9);g.closePath();g.moveTo(a,b+9);g.lineTo(a+22,b+9)}else if(i<4){g.moveTo(a,b);g.lineTo(a+8,b);g.lineTo(a+11,b+3);g.lineTo(a+22,b+3);g.lineTo(a+22,b+16);g.lineTo(a,b+16);g.closePath()}else{g.rect(a,b,22,16);g.moveTo(a+5,b);g.lineTo(a+5,b+16);g.moveTo(a+17,b);g.lineTo(a+17,b+16)}g.stroke();S.font(g,500,20);g.textAlign='left';g.fillText(r,56,yy+17,264)});g.restore()};
 if(hd){S.val['set.front']='Light Appearance';S.val['set.name']='HyperDeck Shuttle HD';S.draw=function(g){ // HDMI output, 960 x 540
   if(S.tele())S.drawTele(g,960,540);else{S.picture(g,0,0,960,540);S.drawNav(g,30,350,1)}
   var top=S.top();if(top){var p=S.val['set.pos'],k=.6,w=640*k,h=480*k;S.val['set.front']=S.val['set.app'];g.save();g.globalAlpha=S.val['set.opa']/100;g.translate(p.indexOf('Right')>0?960-w-24:24,p[0]=='T'?24:540-h-24);g.scale(k,k);g.beginPath();g.rect(0,0,640,480);g.clip();g.textBaseline='middle';S.drawMenu(g,top);g.restore();S.val['set.front']='Light Appearance'}}}
 return S}
