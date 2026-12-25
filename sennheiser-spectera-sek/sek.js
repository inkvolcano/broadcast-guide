/* The displays of the Spectera SEK bodypack and SKM handheld, after the pictures in the Spectera manual (12/2026), pages 234 to 240 and 254 to 255. Only pictured screens are drawn. */
const SEW=354,SEH=150,SKW=212,SKH=60;
const SELED={green:['Green','On and connected to the Base Station'],greenslow:['Flashing green','Searching for the Base Station it was paired with'],greenfast:['Flashing green quickly','Connecting to that Base Station'],pulse:['Pulsing green','Sleep mode: it found no Base Station for 5 minutes. It looks again every 20 seconds'],orange:['Orange','Starting'],blueslow:['Flashing blue','Searching for a new Base Station'],bluefast:['Flashing blue quickly','Pairing with a new Base Station. Without one it switches off after five minutes'],blue:['Blue','Found a new Base Station. Confirm it in the WebUI'],white:['Flashing white','Somebody clicked Identify in the WebUI'],red:['Flashing red','The battery is below 10 %'],update:['Flashing green and red','The firmware is being updated']};
const SECOL={green:'#22c33f',greenslow:'#22c33f',greenfast:'#22c33f',pulse:'#22c33f',orange:'#ff8a1c',blueslow:'#1f78ff',bluefast:'#1f78ff',blue:'#1f78ff',white:'#ffffff',red:'#f2261c',update:'#22c33f'};
function SESIM(hand){
 const S={v:1,on:true,k:'home',light:false,link:hand?'none':'iem',vol:-20,led:'green'},nm=hand?'SKM':'SEK',P=hand?{home:254,bat:254,el:255,on:253,led:[250,251],sleep:253,pair:256}:{home:237,bat:238,vol:[238,239],lvl:[234,239],el:[239,240],on:235,led:[232,233],sleep:236,pair:241},kn=hand?'Control button':'knob';
 const pages=()=>hand?['bat']:[{iem:'vol',mic:'lvl',none:'bat'}[S.link]];
 const st=()=>({...S,hand:!!hand,led:{st:S.on?({greenslow:'green!',greenfast:'green!',pulse:'green!',blueslow:'blue!',bluefast:'blue!',red:'red!',update:'green!',orange:'yellow',white:''})[S.led]??S.led:''},st:S.on?S.led:''});
 const D={state:st,draw:(g,s)=>(hand?skDraw:seDraw)(g,s,st()),
  act(a){
   if(/^l-/.test(a)){S.link=a.slice(2);S.k='home';return}
   if(/^s-/.test(a)){S.on=true;S.led=a.slice(2);S.k='led';return}
   if(a=='power'){S.on=!S.on;S.k='home';S.led='green';S.light=false;return}
   if(a=='hold'){if(!S.on){S.on=true;S.led='blueslow';S.k='led'}else S.on=false;return}
   if(!S.on)return;const t=a=='next'?.5:a=='prev'?-.5:0;
   if(t){if(S.k!='vol'){if(S.link!='iem'||hand)return;S.k='vol'}S.vol=Math.max(-100,Math.min(27.5,S.vol+t));return}
   if(a=='press'){const p=pages();if(S.k=='led'||S.k=='el'){S.k='home';S.light=true}else if(S.k=='home'&&!S.light&&!hand)S.light=true;else if(S.k=='home')S.k=p[0];else{S.k='home';S.light=false}return}
   if(a=='long'){S.k=S.k=='el'?'home':S.k=='home'?S.k:'el'}},
  go(p){Object.assign(S,{on:true,led:'green',light:true,k:'home'});if(/^s-/.test(p))return D.act(p);if(p=='off'){S.on=false;return}if(p=='vol')S.link='iem';if(p=='lvl')S.link='mic';if(p=='bat')S.link='none';S.k=p=='none'?'home':p},
  info(){const R=(t,x,p,o={})=>({t,x,p,...o}),lk=hand?[]:[['In-ear link','l-iem'],['Microphone link','l-mic'],['No link','l-none']];
   if(!S.on)return R('Switched off',[(hand?'':'The display keeps its last picture, even without a battery. ')+'Press ⏻ to switch it on. Hold ⏻ to pair it with a new Base Station.'],P.on);
   if(S.k=='led')return R('Status light: '+SELED[S.led][0].toLowerCase(),[SELED[S.led][1]+'.'],P.led,{btn:Object.entries(SELED).filter(x=>x[0]!=S.led).map(([a,b])=>[b[0],'s-'+a])});
   if(S.k=='vol')return R('Headphone volume',['Turn the knob to change it, in steps of 0.5 dB, from -100 to +27.5 dB. A quick turn makes bigger steps.','It goes back after five seconds.'],P.vol);
   if(S.k=='lvl')return R('Microphone level',['The five lights show the level of the microphone or instrument, next to the scale on the display.'],P.lvl,{more:['Top light yellow: louder than -5 dBFS on average','Top light red: peaks above -1 dBFS. Turn the Preamp Gain down in the WebUI']});
   if(S.k=='bat')return R('Battery',['How full the battery is. It shows for five seconds.'+(hand?' Hold the button here for the E-label.':'')],P.bat);
   if(S.k=='el')return R('E-label',['Electronic approval marks. Press for the next page. Hold the '+kn+' to go back.','You only get this when it is paired and the license uses E-labels.'],P.el,{none:'The manual does not show the E-label.'});
   return R('Home screen'+(S.light&&!hand?', with the backlight on':''),hand?['The name of the handheld. Press the Control button for the battery.']:['The name, the battery'+(S.link=='iem'?' and the headphone volume.':'.'),S.light?'Press again within five seconds for '+{iem:'the volume',mic:'the microphone level',none:'the battery'}[S.link]+'.':'Press the knob for the backlight.','What you see next depends on the links that are set in the WebUI:'],P.home,{btn:lk.filter(x=>x[1]!='l-'+S.link)})}};
 return D}
const sT=(g,t,x,y,h,al='left',c='#0c0d0c',f='')=>{g.font=`400 ${h}px Arimo, Arial`;g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y)};
const sV=v=>(v>0?'+':'')+v.toFixed(1)+' dB';
function seDraw(g,s,S){g.save();g.scale(s,s);const on=S.on!==false,lit=on&&(S.light||S.k=='vol'||S.k=='bat'||S.k=='lvl');g.fillStyle=lit?'#eceeec':on?'#b4b7b4':'#6d716f';g.fillRect(0,0,SEW,SEH);
 if(S.k=='vol'){sT(g,'VOL',12,92,46);sT(g,sV(S.vol),SEW-12,92,46,'right')}
 else if(S.k=='bat'){sT(g,'BAT',12,92,46);sT(g,'96%',150,92,46)}
 else if(S.k=='lvl'){['-10','-20','-30','-40','-60'].forEach((t,i)=>sT(g,t,46,28+i*28,23,'right'));g.fillStyle='#0c0d0c';g.fillRect(54,6,2,138)}
 else if(S.k!='el'){sT(g,'SEK',SEW/2,92,52,'center');sT(g,'BAT 78%',10,140,23);if((S.link||'iem')=='iem')sT(g,'VOL '+sV(S.vol??-20),SEW-10,140,23,'right')}
 g.restore()}
/* the handheld has a dot display: white on black, after the product photo */
const SKF={S:'01110100011000001110000011000101110',K:'10001100101010011000101001001010001',M:'10001110111010110101100011000110001',B:'11110100011000111110100011000111110',A:'01110100011000111111100011000110001',T:'11111001000010000100001000010000100',9:'01110100011000101111000010001001100',6:'00110010001000011110100011000101110','%':'11000110010001000100010001001100011',' ':'0'.repeat(35)};
function skDraw(g,s,S){g.save();g.scale(s,s);g.fillStyle='#14161c';g.fillRect(0,0,SKW,SKH);const t=S.on===false||S.k=='el'?'':S.k=='bat'?'BAT  96%':'SKM',n=t.length,d=4,x0=(SKW-(n*6-1)*d)/2,y0=(SKH-7*d)/2;g.fillStyle='#eef1f2';[...t].forEach((c,i)=>[...SKF[c]].forEach((b,j)=>{if(b=='1')g.fillRect(x0+(i*6+j%5)*d,y0+Math.floor(j/5)*d,d*.86,d*.86)}));g.restore()}
const seLed=(k,r,z=.2)=>{const m=k.cyl(r,z,'#d8dad9');m.material=new k.T.MeshBasicMaterial({color:'#d8dad9'});k.screens.push(s=>m.material.color.set(s.st!=null?SECOL[s.st]||'#77797a':'#22c33f').convertSRGBToLinear());return m};
