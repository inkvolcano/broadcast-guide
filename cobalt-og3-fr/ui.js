/* Cobalt OG3-FR: working copy of the door panel and of the switches on the controller card. Facts: manual OG3FR-OM V1.1, pages 18, 24, 34, 35 and 37. */
const OG3M=[{n:'Door panel',items:[
 {n:'Top line',go:'top',p:[18,37],what:'Switches between the name and the IP address of the frame.',opts:'0.0.0.0 means that the frame has no address'},
 {n:'Second line',go:'bot',p:[18,37],what:'Shows what is wrong, with the newest message first.',opts:'Fans, power supplies and cards'},
 {n:'Toggle button',go:'btn',p:[18,37],what:'Press once to silence the alarm sound. Press again to go through the messages.',opts:'A new error brings you back to the start of the list'},
 {n:'STATUS light',go:'led',p:24,what:'Shows the state of the frame.',opts:'Green: all is well. Red: an alarm. Off: the door gets no power'}]},
 {n:'Controller card',items:[
 {n:'SW1 and SW2, IP address',go:'sw12',p:34,what:'Choose where the frame gets its IP address from.',opts:'Off and off: from DashBoard (as delivered). Off and on: automatic (DHCP). On and off: 192.168.2.1. On and on: 10.1.2.1'},
 {n:'SW3, master password',go:'sw3',p:35,what:'Overrides the master password. That password lets the card accept only connections that log in.',opts:'Normally off'},
 {n:'SW4',go:'sw4',p:35,what:'Has no function.',opts:'Leave it off'},
 {n:'ALARM CONFIG jumper',go:'jmp',p:35,what:'Turns the alarm sound off for good.',opts:'Position 1-2: sound on (as delivered). Position 2-3: sound off'}]},
 {n:'Rear modules',items:[
 {n:'Standard',p:26,what:'Takes 2 slots, for 1 card.',opts:'10 cards per frame at most. A module at the far right, seen from the back, uses slot 2, and slot 1 stays empty'},
 {n:'Split',p:27,what:'Takes 2 slots, for 2 cards next to each other. Only for some cards, sometimes with fewer connectors per card.',opts:'20 cards per frame at most'},
 {n:'Double width',p:27,what:'Takes 4 slots, for 1 card with many connectors.',opts:'5 cards per frame at most'},
 {n:'High ventilation',p:28,what:'Takes 2 slots, for 1 card, with small connectors and air holes. For racks without the usual space above the frame.',opts:'10 cards per frame at most'},
 {n:'Expansion',p:28,what:'Goes to the left of the base module of a Fusion3G card with a second board on it. Together they take 4 slots.',opts:'5 card sets per frame at most'},
 {n:'Blank',p:[26,29],what:'Covers an empty place, so that the air flows as it should.',opts:'Delivered with the frame'}]}];
const OG3UI=()=>{const S={dip:[],j:[],pw:1,err:[],at:0,snd:0,name:0,seen:0,sw:[0,0,0,0],jmp:0},E={s4:'Slot 4 Error',s9:'Slot 9 Error',s15:'Slot 15 Error',fan:'(fan failure)',psu:'(power supply)'},N={s4:'Card in slot 4',s9:'Card in slot 9',s15:'Card in slot 15',fan:'Fan failure',psu:'Power supply problem'},hard=()=>S.err.some(e=>/fan|psu/.test(e));
 const NET=()=>[['from DashBoard','10.xx.x.xx'],['automatic, DHCP','10.xx.x.xx'],['fixed: 192.168.2.1, mask 255.255.255.0','192.168.2.1'],['fixed: 10.1.2.1, mask 255.255.255.0','10.1.2.1']][S.sw[0]*2+S.sw[1]];
 const top=()=>S.name?NET()[1]:'OG3-FR Frame 2',bot=()=>S.err.length?E[S.err[S.at]]:'',led=()=>!S.pw?['off','off']:hard()?['red','#ff3b2a']:['green','#35d05a'];
 const st=()=>({lcd:S.pw?[top(),bot()]:null,led:S.pw?led()[1]:null});
 const post=()=>{const a=document.querySelector('#l1'),b=document.querySelector('#l2');if(a){a.textContent=S.pw?top():' ';b.textContent=S.pw&&bot()||' '}parent.postMessage({sim:{state:st()}},'*')};
 const btn=(a,t,on,g='err')=>`<button class="tg" data-a="${a}" data-f="${a}" data-g="${g}" aria-pressed="${!!on}">${t}</button>`;
 DIPUI({S,menus:OG3M.slice(0,2),nums:[],lab:()=>'',tell:()=>'',state:st,
  more:()=>`<div class="fp"><button class="tb" data-a="tog:1" data-f="tog" data-g="btn" aria-label="Toggle button"><i></i></button><div class="lcd ${S.pw?'':'off'}"><span id="l1" data-g="top">${S.pw?top():' '}</span><span id="l2" data-g="bot">${S.pw&&bot()||' '}</span></div><div class="ld" data-g="led"><i style="background:${S.pw?led()[1]:'#2a3230'}"></i>STATUS</div></div>
   <h3>Faults to try</h3><div class="tgs" data-g="err">${Object.keys(N).map(k=>btn('err:'+k,N[k],S.err.includes(k),'')).join('')}${btn('pw:'+(S.pw?0:1),S.pw?'Power is on':'Power is off',S.pw,'')}</div>
   <h3>Switches on the controller card</h3><div class="tgs">${S.sw.map((v,i)=>btn('sw:'+i,`SW${i+1}: ${v?'on':'off'}`,v,i<2?'sw12':'sw'+(i+1))).join('')}${btn('jmp:1','ALARM CONFIG: '+(S.jmp?'2-3, sound off':'1-2, sound on'),S.jmp,'jmp')}</div>`,
  flow:()=>'',
  res(){if(!S.pw)return ['The door gets no power. The display and the STATUS light are off.'];const a=[];if(S.err.length){a.push(`${N[S.err[S.at]]}. Message ${S.at+1} of ${S.err.length}, the newest first.`);if(/fan|psu/.test(S.err[S.at]))a.push('The words between brackets are ours: the manual does not show the real text.');a.push(S.jmp?'No alarm sound, because the jumper is on 2-3.':S.snd?'The alarm sounds. Press the button next to the display to silence it.':'The alarm sound is off.');a.push(hard()?'The STATUS light is red.':'The STATUS light stays green here. The manual says that some cards can also make it red.')}else a.push('No faults. The STATUS light is green.');a.push('IP address: '+NET()[0]+'.');if(S.sw[2])a.push('SW3 is on: the master password is overridden. Its normal position is off.');if(S.sw[3])a.push('SW4 has no function and belongs off.');return a},
  pick(k,v){if(k=='err'){S.pw=1;const [e,x]=v.split('=');const has=S.err.includes(e);if(x=='1'?has:x=='0'?!has:0)return;if(has){S.err=S.err.filter(q=>q!=e);S.snd=S.err.length?S.snd:0}else{S.err.unshift(e);S.snd=S.jmp?0:1}S.at=0}
   else if(k=='tog'){if(!S.pw)return;if(S.snd)S.snd=0;else if(S.err.length){S.at=(S.at+1)%S.err.length;S.seen++}else S.name=1-S.name}
   else if(k=='pw')S.pw=+v;else if(k=='sw'){const [i,x]=v.split('=');S.sw[i]=x==null?1-S.sw[i]:+x;if(i<2)S.name=1}else if(k=='net'){S.sw[0]=+v[0];S.sw[1]=+v[1];S.name=1}else if(k=='jmp'){S.jmp=1-S.jmp;if(S.jmp)S.snd=0}else if(k=='clear'){S.err=[];S.snd=0;S.at=0}},
  note:'The display is drawn after the pictures in the manual, which show an address as 10.xx.x.xx. The top line changes by itself every 3 seconds here; the manual does not give the real time. The buttons for the faults are ours.',
  tasks:[['Silence the alarm',[['Press the button next to the display once',()=>!S.snd&&S.err.length>0]],()=>{S.err=['s4'];S.snd=1}],
   ['Read all three error messages',[['Silence the alarm',()=>!S.snd],['Press the button to go to the second message',()=>S.seen>0],['Press it again for the last message',()=>S.seen>1]],()=>{S.err=['s4','fan','s15'];S.snd=1}],
   ['Let the network give the frame an address (DHCP)',[['Leave SW1 off',()=>!S.sw[0]],['Set SW2 to on',()=>S.sw[1]==1]],()=>{S.sw=[1,0,0,0]}],
   ['Give the frame the fixed address 192.168.2.1',[['Set SW1 to on',()=>S.sw[0]==1],['Set SW2 to off',()=>!S.sw[1]]],()=>{S.sw=[0,1,0,0]}],
   ['Turn the alarm sound off for good',[['Put the ALARM CONFIG jumper on 2-3',()=>S.jmp==1]],()=>{S.err=['s9'];S.snd=1}]]});
 setInterval(()=>{S.name=1-S.name;post()},3000)};
