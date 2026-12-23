/* Round OLED screen of the ONE X and what its two buttons do on it.
   Rows, names and values come from Insta360's own pictures of the screen (Standalone Use, Camera screen parameters display, FlickerFix, Connecting to Wi-Fi, Firmware Update).
   Nothing is added where the pictures stop: the list V holds only values that Insta360 shows or names. */
const OXS=(()=>{
const V={timer:['Off','3s','5s','10s','15s','20s','30s','45s','60s'],raw:['Off','On'],step:['4ev'],pint:['3s'],res:['3K 100','4K 50','4K 30','5.7K 30','5.7K 25','5.7K 24'],iso:['Auto'],shutter:['Fast'],log:['Off','On'],lint:['1s'],wifi:['ON','OFF'],quick:['OFF','ON'],led:['OFF','ON'],beep:['On','Off'],usb:['iOS','Android','U Disk'],flicker:['Auto','50Hz','60Hz']};
const PK=['Standard','HDR','Interval'],VK=['Standard','Bullet Time','Timelapse','HDR'];
/* rows below the header of each settings list */
const rows=st=>({pset:[['kind','timer','raw','done'],['kind','timer','step','done'],['kind','pint','raw','done']][st.pk],vset:[['kind','res','iso','shutter','log','done'],['kind','log','done'],['kind','lint','log','done']][st.vl],wifi:['wifi','pass','done'],more:['about','quick','led','beep','usb','flicker','format','restore']})[st.s];
const LISTS=['pset','vset','wifi','more'];
const init=()=>({s:'video',pk:0,vk:0,vl:0,sel:-1,v:Object.fromEntries(Object.keys(V).map(k=>[k,0])),t:0});
const val=(st,k)=>V[k][st.v[k]];
const label=(st,k)=>({kind:()=>(st.s=='pset'?PK[st.pk]:VK[st.vl])+' ›',timer:()=>'Timer: '+val(st,k),raw:()=>'RAW: '+val(st,k),step:()=>'Step: 4ev',pint:()=>'Interval: 3s',lint:()=>'Interval: 1s',res:()=>val(st,k)+'fps ›',iso:()=>'ISO: Auto',shutter:()=>'Shutter: Fast',log:()=>'LOG: '+val(st,k),done:()=>'Done',wifi:()=>'WiFi : '+val(st,k),pass:()=>'WiFi Password',about:()=>'About',quick:()=>'QuickCap : '+val(st,k),led:()=>'LED : '+val(st,k),beep:()=>'Beep : '+val(st,k),usb:()=>'USB : '+val(st,k),flicker:()=>'FlickerFix: '+val(st,k),format:()=>'Format',restore:()=>'Restore'})[k]();

/* one press. b: 'big' or 'small'; hold: true when held. Returns a line of text to show, or ''. */
const press=(st,b,hold)=>{const list=LISTS.includes(st.s);
 if(st.s=='off'){if(b=='small'&&hold){st.s='video';return 'The camera is on, in video mode.'}if(b=='big'&&hold&&st.v.quick){st.vk=0;st.s='rec';st.t=0;st.q=1;return 'QuickCapture: the camera switches on and records normal video.'}return b=='big'&&hold?'Nothing happens, because QuickCap is off.':'The camera is off. Hold the small button to switch it on.'}
 if(st.s=='rec'){if(b=='big'&&!hold){st.s=st.q?'off':'video';const q=st.q;st.q=0;return q?'The recording stops and the camera switches off.':'The recording stops.'}return 'The manual only describes one press on the large button here. It stops the recording.'}
 if(b=='small'&&hold){st.s='off';st.sel=-1;return 'The camera switches off.'}
 if(st.s=='pass'){st.s='wifi';return 'The manual does not say how you leave this page. Here every press goes back to the list.'}
 if(st.s=='usbdisk'||st.s=='fw')return 'The manual describes no buttons for this page.';
 if(b=='small'){if(!list){st.s={video:'photo',photo:'gear',gear:'video'}[st.s];return ''}const n=rows(st).length;if(st.sel>=n-1)return 'This is the last line that the manual shows. It does not say what a further press does.';st.sel++;return ''}
 if(hold){if(st.s=='video'){st.vk=(st.vk+1)%4;return ''}if(st.s=='photo'){st.pk=(st.pk+1)%3;return ''}return 'The manual only describes a short press on the large button here.'}
 if(st.s=='gear'){st.s='pset';st.sel=-1;return ''}
 if(st.s=='photo'){st.flash=1;return (st.v.timer&&st.pk<2?'The camera counts down '+val(st,'timer')+' with sound and takes the photo. ':'The camera takes the photo. ')+'The light flashes green once.'}
 if(st.s=='video'){st.s='rec';st.t=0;return 'The camera records. Press the large button again to stop.'}
 if(st.sel<0){st.s=LISTS[(LISTS.indexOf(st.s)+1)%4];return ''}
 const k=rows(st)[st.sel];
 if(k=='kind'){if(st.s=='pset')st.pk=(st.pk+1)%3;else st.vl=(st.vl+1)%3;return ''}
 if(k=='done'){st.s='gear';st.sel=-1;return 'The settings are saved. The manual does not show which page follows. Here you go back to the gear.'}
 if(k=='pass'){st.s='pass';return ''}
 if(k=='about')return 'The camera shows its serial number. The manual has no picture of that page.';
 if(k=='format')return 'Next you choose ✓ with the large button to erase the card. The manual has no picture of that page.';
 if(k=='restore')return 'Next you confirm. The manual has no picture of that page.';
 if(V[k].length<2)return 'The manual shows only the value '+V[k][0]+'. It does not list the others.';
 st.v[k]=(st.v[k]+1)%V[k].length;return ''};

/* ---- drawing, on a 640 x 640 circle ---- */
const W='#f4f6f7',K='#050506';
const bat=(g,x,y,s,full=1)=>{g.strokeStyle=g.fillStyle=W;g.lineWidth=.1*s;g.strokeRect(x-.55*s,y-.3*s,1.05*s,.6*s);g.fillRect(x+.6*s,y-.14*s,.12*s,.28*s);if(full==1)g.fillRect(x-.42*s,y-.17*s,.79*s,.34*s);else{g.beginPath();g.moveTo(x+.1*s,y-.24*s);g.lineTo(x-.24*s,y+.06*s);g.lineTo(x-.04*s,y+.06*s);g.lineTo(x-.14*s,y+.26*s);g.lineTo(x+.2*s,y-.06*s);g.lineTo(x,y-.06*s);g.fill()}};
const wif=(g,x,y,s,on=1)=>{g.strokeStyle=g.fillStyle=W;g.lineWidth=.13*s;for(const r of [.32,.62,.92]){g.beginPath();g.arc(x,y+.4*s,r*s*.8,-Math.PI*.75,-Math.PI*.25);if(r>.4)g.stroke()}g.beginPath();g.arc(x,y+.32*s,.13*s,0,7);g.fill();g.beginPath();g.arc(x,y+.4*s,.27*s,-Math.PI*.75,-Math.PI*.25);if(!on){g.beginPath();g.lineWidth=.14*s;g.moveTo(x-.6*s,y-.4*s);g.lineTo(x+.6*s,y+.45*s);g.stroke()}};
const camera=(g,x,y,s,c,b)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-.62*s,y+.42*s);g.lineTo(x-.62*s,y-.22*s);g.lineTo(x-.34*s,y-.26*s);g.lineTo(x-.18*s,y-.5*s);g.lineTo(x+.18*s,y-.5*s);g.lineTo(x+.34*s,y-.26*s);g.lineTo(x+.62*s,y-.22*s);g.lineTo(x+.62*s,y+.42*s);g.fill();g.fillStyle=b;g.beginPath();g.arc(x,y+.06*s,.27*s,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y+.06*s,.12*s,0,7);g.fill()};
const film=(g,x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x-.66*s,y-.4*s,.9*s,.8*s,.12*s):g.rect(x-.66*s,y-.4*s,.9*s,.8*s);g.fill();g.beginPath();g.moveTo(x+.28*s,y);g.lineTo(x+.62*s,y-.4*s);g.lineTo(x+.62*s,y+.4*s);g.fill()};
const wave=(g,x,y,s,c)=>{g.strokeStyle=g.fillStyle=c;g.lineWidth=.11*s;for(const q of [0,Math.PI])for(const r of [.42,.72]){g.beginPath();g.arc(x,y-.1*s,r*s,q-.75,q+.75);g.stroke()}g.beginPath();g.arc(x,y-.1*s,.17*s,0,7);g.fill();g.fillRect(x-.06*s,y-.1*s,.12*s,.6*s)};
const inf=(g,x,y,s,c,b)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,.55*s,0,7);g.fill();g.fillStyle=b;g.fillRect(x-.09*s,y-.32*s,.18*s,.16*s);g.fillRect(x-.09*s,y-.06*s,.18*s,.4*s);g.fillRect(x-.18*s,y+.24*s,.36*s,.1*s)};
const gear=(g,x,y,s)=>{g.fillStyle=W;g.beginPath();for(let i=0;i<64;i++){const a=i/64*Math.PI*2,r=Math.floor(i/4)%2?.62*s:.86*s;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.fill();g.fillStyle=K;g.beginPath();g.arc(x,y,.36*s,0,7);g.fill()};
const icon=(g,st,x,y,s)=>{if(st.s=='photo'){camera(g,x,y,s,W,K);if(st.pk==1)txt(g,'HDR',x+1.05*s,y+.35*s,.42*s,W,'left')}
 else if(st.vk==0)film(g,x,y,s,W);
 else if(st.vk==1){g.strokeStyle=W;g.lineWidth=.13*s;g.setLineDash([.55*s,.16*s]);g.beginPath();g.arc(x,y,.86*s,0,7);g.stroke();g.setLineDash([]);film(g,x,y,.72*s,W)}
 else if(st.vk==2){g.strokeStyle=W;g.lineWidth=.13*s;g.beginPath();g.arc(x,y,.82*s,0,7);g.stroke();g.fillStyle=W;g.beginPath();g.moveTo(x,y-.55*s);g.arc(x,y,.55*s,-Math.PI/2,Math.PI);g.lineTo(x,y);g.fill()}
 else txt(g,'HDR',x,y+.42*s,1.1*s,W)};
function txt(g,t,x,y,s,c,al='center'){g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.font=`500 ${s}px "Barlow",Arial,sans-serif`;g.fillText(t,x,y)}
const HEAD=108,RY=[196,303,412],RH=106;
/* what is written on a status page */
const lines=st=>st.s=='photo'?[['1568','18MP'],['522','Step: 4ev'],['1568','3s']][st.pk]:[[st.v.res?'– Min':'71 Min',val(st,'res')],['79 Min','100FPS'],['79 Min','5.7KP30 1s'],['79 Min','5.7K 25']][st.vk];
const view=st=>{const n=rows(st).length;return Math.max(0,Math.min(n-3,st.sel-1))};
const draw=(g,w,h,s)=>{const st=s&&s.st||init(),q=w/640;g.save();g.setTransform(q,0,0,h/640,0,0);g.fillStyle=K;g.fillRect(0,0,640,640);g.beginPath();g.arc(320,320,318,0,7);g.clip();
 const top=(on=1,ch)=>{bat(g,215,122,56,ch?2:1);wif(g,418,122,52,on)},on=!st.v.wifi;
 if(st.s=='off');
 else if(st.s=='gear'){top(on);gear(g,320,330,82)}
 else if(st.s=='photo'||st.s=='video'){top(on);const L=lines(st);txt(g,L[0],320,278,86,W);txt(g,L[1],320,394,86,W);icon(g,st,320,508,58)}
 else if(st.s=='rec'){top(on);const t=st.t|0;txt(g,String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),320,278,86,W);txt(g,lines({...st,s:'video'})[1],320,394,86,W);icon(g,{...st,s:'video'},320,508,58)}
 else if(st.s=='pass'){txt(g,'ONE X XXX',320,300,82,W);txt(g,'PW:12345678',320,408,82,W)}
 else if(st.s=='usbdisk'){top(0,1);txt(g,'U Disk',320,372,96,W)}
 else if(st.s=='fw')txt(g,'FW Checking',320,348,86,W);
 else{const hs=st.sel<0,c=hs?K:W,b=hs?W:K;if(hs){g.fillStyle=W;g.fillRect(0,0,640,RY[0]-14)}
  ({pset:()=>camera(g,296,HEAD,60,c,b),vset:()=>film(g,296,HEAD,60,c),wifi:()=>wave(g,290,HEAD,56,c),more:()=>inf(g,296,HEAD,72,c,b)})[st.s]();
  g.fillStyle=c;g.beginPath();g.moveTo(378,HEAD-24);g.lineTo(404,HEAD);g.lineTo(378,HEAD+24);g.fill();
  const R=rows(st),a=view(st);for(let i=0;i<3&&a+i<R.length;i++){const s=a+i==st.sel;if(s){g.fillStyle=W;g.fillRect(0,RY[i],640,RH)}txt(g,label(st,R[a+i]),320,RY[i]+76,68,s?K:W)}}
 g.restore()};
return {init,press,draw,rows,view,LISTS,V,PK,VK,val,RY,RH}})();
