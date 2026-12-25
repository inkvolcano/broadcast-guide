/* AJA OG-3-FR: working copy of the panel on the door (display, Toggle button, STATUS light). Facts: manual pages 14, 20 and 28. */
const OG3M=[{n:'Panel on the door',items:[
 {n:'Top line',go:'top',p:[14,28],what:'Switches between the name and the IP address of the frame.',opts:'0.0.0.0 means that the frame has no address'},
 {n:'Second line',go:'bot',p:[14,28],what:'Shows what is wrong, with the newest message first.',opts:'Faults of the fans, the power supplies and the cards'},
 {n:'Toggle button',go:'btn',p:[14,28],what:'Press once to silence the alarm sound. Press again to go through the messages.',opts:'A new error brings you back to the start of the list'},
 {n:'STATUS light',go:'led',p:20,what:'Shows the state of the frame.',opts:'Green: all is well. Red: an alarm. Off: the door gets no power'}]},
 {n:'Faults to try',items:[{n:'Errors to practise with',go:'err',p:[14,20,28],what:'Switch a fault on or off and see what the panel does.',opts:'Card in slot 4, 9 or 15, a fan, a power supply'}]}];
const OG3UI=()=>{const S={dip:[],j:[],pw:1,ip:'10',err:[],at:0,snd:0,name:0,seen:0},E={s4:'Slot 4 Error',s9:'Slot 9 Error',s15:'Slot 15 Error',fan:'(fan failure)',psu:'PSU 1'},N={s4:'Card in slot 4',s9:'Card in slot 9',s15:'Card in slot 15',fan:'Fan failure',psu:'Power supply problem'},hard=()=>S.err.some(e=>/fan|psu/.test(e));
 const top=()=>S.name?(S.ip?'10.xx.x.xx':'0.0.0.0'):'OG3-FR Frame 2',bot=()=>S.err.length?E[S.err[S.at]]:'',led=()=>!S.pw?['off','off']:hard()?['red','#ff3b2a']:['green','#35d05a'];
 const post=()=>{const a=document.querySelector('#l1'),b=document.querySelector('#l2');if(a){a.textContent=S.pw?top():' ';b.textContent=S.pw&&bot()||' '}parent.postMessage({sim:{state:{lcd:S.pw?[top(),bot()]:null,led:S.pw?led()[1]:null}}},'*')};
 const btn=(a,t,on,g='err')=>`<button class="tg" data-a="${a}" data-f="${a}" data-g="${g}" aria-pressed="${!!on}">${t}</button>`;
 DIPUI({S,menus:OG3M,nums:[],lab:()=>'',tell:()=>'',state:()=>({lcd:S.pw?[top(),bot()]:null,led:S.pw?led()[1]:null}),
  more:()=>`<div class="fp"><button class="tb" data-a="tog:1" data-f="tog" data-g="btn" aria-label="Toggle button"><i></i></button><div class="lcd ${S.pw?'':'off'}"><span id="l1" data-g="top">${S.pw?top():' '}</span><span id="l2" data-g="bot">${S.pw&&bot()||' '}</span></div><div class="ld" data-g="led"><i style="background:${S.pw?led()[1]:'#2a3230'}"></i>STATUS</div></div>
   <h3>Faults to try</h3><div class="tgs" data-g="err">${Object.keys(N).map(k=>btn('err:'+k,N[k],S.err.includes(k),'')).join('')}</div><h3>The frame</h3><div class="tgs">${btn('pw:'+(S.pw?0:1),S.pw?'Power is on':'Power is off',S.pw,'')}${btn('ip:'+(S.ip?'':'10'),S.ip?'IP address is set':'No IP address',S.ip,'')}</div>`,
  flow:()=>'',
  res(){if(!S.pw)return ['The door gets no power. The display and the STATUS light are off.'];const a=[];if(S.err.length){a.push(`${N[S.err[S.at]]}. Message ${S.at+1} of ${S.err.length}, the newest first.`);if(S.err[S.at]=='fan')a.push('The words on the second line are ours: the manual does not show the real text.');if(S.err[S.at]=='psu')a.push('PSU 1 is what the display shows on the product photo.');a.push(S.snd?'The alarm sounds. Press the button next to the display to silence it.':'The alarm sound is off.')}else a.push('No faults. The STATUS light is green.');if(S.err.length)a.push(hard()?'The STATUS light is red.':'The STATUS light stays green here. The manual says that some cards can also make it red.');return a},
  pick(k,v){if(k=='err'){S.pw=1;const [e,x]=v.split('=');const has=S.err.includes(e);if(x=='1'?has:x=='0'?!has:0)return;if(has){S.err=S.err.filter(q=>q!=e);S.snd=S.err.length?S.snd:0}else{S.err.unshift(e);S.snd=1}S.at=0}
   else if(k=='tog'){if(!S.pw)return;if(S.snd)S.snd=0;else if(S.err.length){S.at=(S.at+1)%S.err.length;S.seen++}else S.name=1-S.name}
   else if(k=='pw')S.pw=+v;else if(k=='ip'){S.ip=v;S.name=1}else if(k=='clear'){S.err=[];S.snd=0;S.at=0}},
  note:'The display is drawn after the pictures in the manual, which show an address as 10.xx.x.xx. The top line changes by itself every 3 seconds here; the manual does not give the real time. The buttons for the faults are ours.',
  tasks:[['Silence the alarm',[['Press the button next to the display once',()=>!S.snd&&S.err.length>0]],()=>{S.err=['s4'];S.snd=1}],
   ['Read all three error messages',[['Silence the alarm',()=>!S.snd],['Press the button to go to the second message',()=>S.seen>0],['Press it again for the last message',()=>S.seen>1]],()=>{S.err=['s4','fan','s15'];S.snd=1}],
   ['Get the STATUS light green again',[['Solve the fan failure',()=>!S.err.includes('fan')],['Check that the light is green',()=>!hard()&&S.pw]],()=>{S.err=['fan','s9']}]]});
 setInterval(()=>{S.name=1-S.name;post()},3000)};
