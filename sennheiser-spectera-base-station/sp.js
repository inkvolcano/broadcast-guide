/* The display and menu of the Spectera Base Station, after the pictures in the Spectera manual (12/2026, firmware 1.6.0), pages 66 to 78.
   Lengths are those of the pictures: 909 x 319. Also used by the other Spectera guides for the manual address. */
const SPW=909,SPH=319;
const SPMAN={name:'Spectera instruction manual',date:'12/2026, firmware 1.6.0',size:'333 pages',url:'https://docs.cloud.sennheiser.com/en-us/spectera/spectera_instruction_manual_12_2026_en.pdf',note:'Page numbers are PDF pages.'};
const SPT=[['Main',14,78],['Network',98,228],['AoIP',248,318],['Headphone',336,511],['Info',519,579],['License',588,706],['Reset',717,804],['Legal',812,894]];
const SPMSG={hot:['Critical Temperature -','Audio processing stopped','Please cool down Base Station!'],warm:['High Temperature -','Check ventilation to','avoid audio interruption'],cold:['Heating up Base Station','Please stand by']};
const SPL=['- No Link Selected -','MIC Ch 3 Name','MIC CH 14 Name','IEM AoIP CH 1/2'];
function SPBS(z){
 const S={v:1,on:true,tab:0,sub:'',sel:0,rf:[true,false],e:null,ip:3,ao:1,links:false,hp:1,lic:false,msg:'',note:'',boot:false},IP=['Manual','Manual/mDNS','AutoIp','AutoIp/mDNS'];
 const st=()=>({...S,z,led:{main:!S.on||S.boot?'':S.msg=='hot'?'red!':S.msg?'red':S.rf[0]&&S.rf[1]?'green':'yellow'}});
 const name=z?'Base Station ZMAN':'Base Station';
 const D={state:st,draw:(g,s)=>spDraw(g,s,st()),
  act(a){S.note='';
   if(a=='power'){if(!S.on){S.on=true;S.boot=true;S.tab=0;S.sub=''}else if(S.boot)S.boot=false;else S.note='Hold the button to go to standby.';return}
   if(a=='hold'){if(S.on){S.on=false;S.sub='';S.msg=''}return}
   if(!S.on)return;if(S.boot){S.boot=false;return}
   if(/^m-/.test(a)){S.msg=a.slice(2);S.sub='';return}
   if(a=='links'){S.links=!S.links;S.sub='';return}if(a=='lic'){S.lic=!S.lic;return}
   if(S.msg){S.msg='';return}
   const t=a=='next'?1:a=='prev'?-1:0,T=SPT[S.tab][0];
   if(!S.sub){if(t){S.tab=Math.max(0,Math.min(7,S.tab+t));return}
    if(a=='press'){if(T=='Main'){S.sub='rf';S.e=[...S.rf];S.sel=2}else if(T=='Network'){S.sub='ip';S.sel=S.ip}else if(T=='AoIP')S.sub='ao';else if(T=='Headphone'){if(S.links){S.sub='hp';S.sel=S.hp}else S.note='There are no audio links yet. Make them in the Spectera WebUI first.'}else if(T=='Reset'){S.sub='rst';S.sel=0}else S.note='There is nothing to set here.'}return}
   if(S.sub=='rf'){if(t)S.sel=Math.max(0,Math.min(3,S.sel+t));else if(a=='press'){if(S.sel<2)S.e[S.sel]=!S.e[S.sel];else{if(S.sel==3)S.rf=[...S.e];S.sub=''}}}
   else if(S.sub=='ip'){if(t)S.sel=Math.max(0,Math.min(3,S.sel+t));else{S.ip=S.sel;S.sub=''}}
   else if(S.sub=='ao'){if(t)S.ao=t>0?1:0;else S.sub=''}
   else if(S.sub=='hp'){if(t)S.sel=Math.max(0,Math.min(3,S.sel+t));else{S.hp=S.sel;S.sub='hps'}}
   else if(S.sub=='hps')S.sub='';
   else if(S.sub=='rst'){if(t)S.sel=t>0?1:0;else{S.sub='';if(S.sel){Object.assign(S,{tab:0,links:false,hp:0,ip:3,ao:1,rf:[true,false],boot:true})}}}},
  go(p){Object.assign(S,{on:true,boot:false,sub:'',msg:'',note:''});if(/^m-/.test(p)){S.msg=p.slice(2);return}
   const [a,b]=p.split('.'),i=['main','net','aoip','hp','info','lic','reset','legal'].indexOf(a);S.tab=Math.max(0,i);if(a=='hp')S.links=!!b;if(b=='in'){D.act('press')}if(a=='lic')S.lic=b=='on'},
  info(){const n=S.note?[S.note]:[],R=(t,x,p,o={})=>({t,x:[...n,...[].concat(x)],p:[].concat(p).map(q=>z?q+45:q),...o});
   if(!S.on)return R('Standby',['The display and the light are off, and the button pulses white. The antennas go off too.','Press ⏻ to switch on.'],61,{none:'Standby: the display is off.'});
   if(S.boot)return R('Starting','The '+name+' starts and shows the maker\'s logo. Press the dial to go on.',61,{none:'Starting. The logo is left out of this copy.'});
   if(S.msg)return R('Status message',{hot:'Error: the temperature is critical and the sound has stopped. Let the device cool down.',warm:'Warning: the temperature is high. Check the ventilation.',cold:'Warning: the temperature is low. Wait while the device heats up.'}[S.msg],66);
   if(S.sub=='rf')return R('Main: RF status',['Turn to a line and press to change it. Then choose Save, or Back to leave it as it was.','Selected now: '+['RF Channel 1, '+(S.e[0]?'Rf On':'Rf Mute'),'RF Channel 2, '+(S.e[1]?'Rf On':'Rf Mute'),'Back','Save'][S.sel]+'.'],69);
   if(S.sub=='ip')return R('Network: IP mode',['Turn to choose, and press to keep it: '+IP[S.sel]+'.',S.sel<2?'You can change the IP address, the netmask and the gateway.':'The IP address, the netmask and the gateway can not be changed.'],70,{none:'The manual does not show the screen for choosing the IP mode.'});
   if(S.sub=='ao')return R('AoIP: '+(S.ao?'Secondary':'Primary'),['The addresses of the audio network. Turn to change between Primary and Secondary, and press to finish.'],71);
   if(S.sub=='hp')return R('Headphone: choose a link',['Turn to a link, and press to hear it on the headphones. Its name pulses twice.'],72);
   if(S.sub=='hps')return R('Headphone: '+SPL[S.hp],'You now hear this link on the headphones. Press to go back.',73);
   if(S.sub=='rst')return R('Reset: warning',['Turn to Reset and press to go on. All paired devices, audio routes and settings are deleted, and the password too. The license stays.','Selected now: '+(S.sel?'Reset':'Back')+'.'],[76,77]);
   return [()=>R('Main',['The two RF channels with their frequency, and which antenna port (A to D) each one uses.','Below are the sockets on the back in the same order. Connected ones are bright. Press the dial to mute or unmute a channel.'],68,{btn:[['Temperature critical','m-hot'],['Temperature high','m-warm'],['Too cold','m-cold']]}),
    ()=>R('Network',['The addresses you need to open the Spectera WebUI in a browser.','Press the dial to change the IP mode.'],[70,48]),
    ()=>R('AoIP',['The sample rate and state of the two audio network connections.','Press the dial to see the addresses.'],71),
    ()=>R('Headphone',S.links?'Press the dial to choose which link you hear.':'You see this note until audio links are made in the WebUI.',72,{btn:[[S.links?'Show it without audio links':'Show it with audio links','links']]}),
    ()=>R('Info','The name, serial number and firmware version.',74),
    ()=>R('License',[S.lic?'The license, its state and its 18-digit code.':'No license yet. Without one you can not use the '+name+'. Activate it in the WebUI.'],75,{btn:[[S.lic?'Show it without a license':'Show it with a license','lic']]}),
    ()=>R('Reset','Press the dial to go to the factory reset. A warning comes first.',76),
    ()=>R('Legal','Legal information about the device and the connected antennas, depending on the license.',78)][S.tab]()}};
 return D}
function spDraw(g,s,S){const W='#f3f3f1',G='#a3a19c',B='#191816',T=(t,x,y,h,c=W,al='left',w=400)=>{g.font=`${w} ${h}px Arimo, Arial`;g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y)},L=(x,y,X,Y,c=G,w=2)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()},R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 g.save();g.scale(s,s);R(0,0,SPW,SPH,B);const done=()=>g.restore();
 if(S.on===false||S.boot){R(0,0,SPW,SPH,'#0b0b0b');return done()}
 if(S.msg){R(0,0,SPW,SPH,'#000');const m=SPMSG[S.msg];m.forEach((t,i)=>T(t,SPW/2,SPH/2+22+(i-(m.length-1)/2)*58,52,'#fff','center',700));return done()}
 const fit=(t,x,X,y,c,w)=>{g.font=`${w} 30px Arimo, Arial`;const q=(X-x)/g.measureText(t).width;g.save();g.translate(x,y);g.scale(q,1);T(t,0,0,30,c,'left',w);g.restore()};
 const head=()=>{L(12,47,896,47,W,2);SPT.forEach(([t,a,b],i)=>fit(t,a,b,40,i==S.tab?'#fff':G,i==S.tab?700:400));const [,a,b]=SPT[S.tab];R(a-2,45,b-a+4,4,B);},subh=(t=SPT[S.tab][0])=>{L(12,47,896,47,W,2);const [,a,b]=SPT[S.tab];R(a-4,11,b-a+8,36,'#fff');fit(t,a,b,40,'#111',400)};
 const Y=[113,168,223,278],row=(i,a,b,c=W,x=25)=>{T(a,x,Y[i],42,c);if(b)T(b,861+(25-x)*-1.2,Y[i],42,W,'right')},pick=(t,x,X,on)=>{if(on)R(x-3,284,X-x+6,30,'#fff');g.font='400 28px Arimo';T(t,(x+X)/2,309,28,on?'#111':W,'center')};
 if(!S.sub){head();
  if(S.tab==0){for(const [i,f] of [[1,'580 MHz'],[2,'474 MHz']]){T('RF',18,i==1?115:171,42);T(String(i),70,i==1?115:171,25,W,'left',700);T(':',88,i==1?115:171,42);T(f,118,i==1?115:171,42)}
   L(510,110,853,110);L(510,173,853,173);['A','B','C','D'].forEach((t,i)=>{const x=[545,648,751,853][i];T(t,x,78,24,i?G:W,'center',i?400:700);L(x,82,x,173)});
   for(const [i,y] of [[0,110],[1,173]]){if(!S.rf[i]){g.strokeStyle=W;g.lineWidth=3;g.strokeRect(375,y-(i?32:20),122,38);T('Rf Mute',436,y-(i?3:-9),29,W,'center')}else{g.fillStyle='#fff';g.beginPath();g.arc(545,y,18,0,7);g.fill();g.strokeStyle='#9a9a98';g.lineWidth=7;g.beginPath();g.moveTo(535,y+1);g.lineTo(542,y+8);g.lineTo(556,y-9);g.stroke()}}
   L(12,219,896,219,W,2.4);[['MADI','2'],['MADI','1'],['AoIP','SEC'],['AoIP','PRI'],['CASC','IN'],['CASC','OUT'],['CTRL',''],['WCLK','LOCK'],['PSU','2'],['PSU','1']].forEach(([a,b],i)=>{const x=[58,147,236,324,412,500,588,676,764,854][i],o=i==6||i==9;T(a,x,250,25,o?W:G,'center',o?700:400);T(b,x,287,25,o?W:G,'center',o?700:400)})}
  else if(S.tab==1){row(0,'IP Mode',['Manual','Manual/mDNS','AutoIp','AutoIp/mDNS'][S.ip]);row(1,'IP Addr','169.254.1.1');row(2,'Netmask','255.255.0.0');row(3,'Gateway','0.0.0.0')}
  else if(S.tab==2){row(0,'Sample rate','48 kHz');row(1,'Primary','AutoIp/mDNS');row(2,'Secondary','AutoIp/mDNS');row(3,'Status','connected')}
  else if(S.tab==3){S.links?T(SPL[S.hp],25,168,42):T('Currently no audiolinks available',48,143,51)}
  else if(S.tab==4){row(0,'Name','BaseStation Name');row(1,'Serial','XXXXXXXXXX');row(2,'Firmware','vX.X.X')}
  else if(S.tab==5){if(S.lic){row(0,'SPECTERA LIC (ZONE X)');row(1,'State','activated');row(2,'Code','XXXXXXXXXXXXXXXXXX')}else T('No license information available',25,146,51)}
  else if(S.tab==6)T('Press to reset Base Station',25,113,42);
  else T('No legal information available',25,146,51)}
 else{subh();
  if(S.sub=='rf'){for(const i of [0,1]){T('RF Channel '+(i+1)+':',17,Y[i],42,S.sel==i?'#fff':W);T(S.e[i]?'Rf On':'Rf Mute',894,Y[i],42,W,'right');if(S.sel==i)R(12,Y[i]+8,884,3,'#fff')}pick('Back',742,808,S.sel==2);pick('Save',826,893,S.sel==3)}
  else if(S.sub=='ip')R(0,0,SPW,SPH,'#0b0b0b');
  else if(S.sub=='ao'){T('Primary',25,Y[0],42,S.ao?G:W);T('Secondary',862,Y[0],42,S.ao?W:G,'right');row(1,'IP Addr','XX.XX.XX.XX');row(2,'Netmask','XXX.XXX.XXX.XXX');row(3,'Gateway','XX.XX.XX.X')}
  else if(S.sub=='hp')SPL.forEach((t,i)=>{if(i==S.sel)R(16,Y[i]-42,880,55,'#575653');T(t,25,Y[i],42,i==S.sel?'#fff':'#b3b1ac')});
  else if(S.sub=='hps')T(SPL[S.hp],25,168,42);
  else if(S.sub=='rst'){T('WARNING',25,Y[0]-2,42,W,'left',700);T('This will reset Base Station to factory default settings',25,Y[1]-3,32);T('Select „Reset“ to proceed',25,Y[2]-3,32);pick('Back',740,808,!S.sel);pick('Reset',822,896,S.sel)}}
 done()}
