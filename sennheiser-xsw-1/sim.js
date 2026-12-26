/* Working copy of the EM-XSW 1 display, from the manual 05/2026 p. 18 to 22 and the quick guide 571312/A02. Drawn in tenths of a millimetre. */
function xs1Draw(g,r,s,dual,on=true){g.setTransform(r,0,0,r,0,0);g.fillStyle='#2a2b2c';g.fillRect(0,0,674,196);if(!s||s.off)return;
 const x=dual?[40,116,203,308,491,621]:[40,116,204,308,479,606],c={green:'#1fd04a',yellow:'#f0c020',red:'#ff3a30',dim:'#3f4345'},y=98;g.lineWidth=5;g.lineJoin='round';
 const col=(v)=>g.strokeStyle=g.fillStyle=c[(v||'dim').split('!')[0]]||c.dim,L=s.led||{},fl=v=>(v||'').endsWith('!')&&!on?'dim':v;
 col(fl(L.af));g.beginPath();g.moveTo(x[0]-18,y-9);g.lineTo(x[0]-5,y-9);g.lineTo(x[0]+13,y-23);g.lineTo(x[0]+13,y+23);g.lineTo(x[0]-5,y+9);g.lineTo(x[0]-18,y+9);g.closePath();g.stroke();
 col(L.rf);g.beginPath();g.moveTo(x[1],y+24);g.lineTo(x[1],y-24);g.moveTo(x[1]-19,y-24);g.lineTo(x[1],y);g.lineTo(x[1]+19,y-24);g.stroke();
 let sy=s.sync?(on?'red':'green'):'dim';col(sy);g.textBaseline='middle';g.textAlign='right';g.font='500 34px Barlow,sans-serif';g.fillText('Syn',x[2]+10,y);g.beginPath();g.moveTo(x[2]+11,y-19);g.lineTo(x[2]+42,y);g.lineTo(x[2]+11,y+19);g.closePath();g.fill();g.fillStyle='#2a2b2c';g.textAlign='left';g.font='700 30px Barlow,sans-serif';g.fillText('c',x[2]+13,y);
 col(fl(L.batt));g.strokeRect(x[3]-29,y-17,54,34);g.fillRect(x[3]+27,y-8,6,16);g.fillRect(x[3]-22,y-10,9,20);
 const dig=(ch,cx,show)=>{xseg(g,'8',cx-37,y-64,128,{w:.58,c:'#333637',t:.09});if(show)xseg(g,String(ch),cx-37,y-64,128,{w:.58,c:'#dffdf2',t:.09})};
 if(s.scan){dig(' ',x[4],0);dig(' ',x[5],0);const p=s.scan%6,S=[['a',4],['a',5],['b',5],['d',5],['d',4],['e',4]][p];XSEG['~']=S[0]+'bcaedf'.replace(S[0],'')[0];xseg(g,'~',x[S[1]]-37,y-64,128,{w:.58,c:'#dffdf2',t:.09});return}
 dig(s.b,x[4],s.e!='b'||on);dig(s.ch,x[5],s.e!='ch'||on)}
function XS1(){let v={b:1,ch:1},d=null,e=null,vol=5,sync=0,off=0,scan=0,link=1,lo=0,hot=0,msg='';const w=(x,n,a)=>((x-a)%n+n)%n+a,fk=s=>XSWF[s.b-1][(s.ch||10)-1],MHz=s=>(fk(s)/1000).toFixed(3)+' MHz';
 const D={flashes:()=>!off&&!!(e||sync||scan||lo),paint:(g,r,s,on)=>xs1Draw(g,r,s,false,on),
 act(a){msg='';if(off){if(a=='onoff'){off=0;msg='The receiver is on.'}else msg='The receiver is on standby. Press ON/OFF to switch it on.';return}
  if(a=='hold'){off=1;e=d=null;sync=scan=0;return}if(a=='onoff'){msg='Hold ON/OFF until the display goes dark to go to standby.';return}
  if(sync){if(a=='tx'){sync=0;link=1;msg='The radio link is there: the antenna symbol lights green.'}else if(a=='stop')sync=0;return}
  if(scan){if(a=='found'){scan=0;d={b:2,ch:3};e='ok'}return}
  if(a=='lo'){lo=!lo;return}if(a=='hot'){hot=!hot;return}
  if(a=='scan'){e=null;scan=1;link=0;return}
  if(a=='sync'){if(e){msg='Finish the channel first with SET/SCAN.';return}sync=1;return}
  if(a=='volup'||a=='voldn'){vol=Math.max(0,Math.min(9,vol+(a=='volup'?1:-1)));msg='Volume '+vol+' of 9.';return}
  if(a=='set'){if(!e){d={...v};e='b'}else if(e=='b')e='ch';else{if(fk(d)!=fk(v))link=0;v=d;d=e=null;msg=link?'Saved.':'Saved. The transmitter is still on the old frequency, so the link is gone. Synchronize now.'}return}
  if(a=='chup'||a=='chdn'){const u=a=='chup'?1:-1;if(e=='b')d.b=w(d.b+u,8,1);else if(e=='ch')d.ch=w(d.ch+u,10,0);else msg='Press SET/SCAN first. Then CH+ and CH– change the bank.'}},
 go(p){off=scan=sync=0;e=d=null;msg='';lo=hot=0;if(p=='b'||p=='ch'){d={...v};e=p}if(p=='scan'){scan=1;link=0}else if(p=='sync')sync=1;else if(p=='off')off=1;else if(p=='batt')lo=1;else if(p=='level')hot=link=1},
 state(){return {...(d||v),e,sync,scan,off,led:{af:link&&!scan?hot?'yellow':'green':'',rf:link&&!scan?'green':'',batt:lo&&link?'red!':''}}},
 info(){const s=d||v,F='In range GB this is '+MHz(s)+'.';
  if(off)return {t:'Standby',x:['The display is dark. To switch the receiver off completely, unplug the power supply.',msg||'Press ON/OFF to switch it on.'],p:17};
  if(sync)return {t:'Sync flashes red and green',x:'Hold SYNC on the transmitter until its light flashes red and green, then press SYNC on the receiver.',p:[78,79],btn:[['The transmitter answers','tx'],['Stop','stop']]};
  if(scan)return {t:'The receiver scans',x:'All transmitters must be off. When it is done, the display shows a free channel.',p:[19,20],btn:[['The scan is done','found']]};
  if(e=='ok')return {t:'Free channel: bank 2, channel 3',x:['This is the example in the manual. SET/SCAN accepts it.',F],p:20};
  if(e=='b')return {t:'Bank '+s.b+' flashes',x:['CH+ and CH– choose bank 1 to 8. SET/SCAN accepts it.',F],p:20};
  if(e=='ch')return {t:'Channel '+s.ch+' flashes',x:['CH+ and CH– choose channel 0 to 9. SET/SCAN accepts it.',F],p:21};
  if(lo)return {t:'The battery symbol flashes red',x:'The batteries of the transmitter are nearly empty.',p:60,btn:[['New batteries','lo']]};
  if(hot)return {t:'The level symbol is yellow',x:'The transmitter is too loud. Set its Sensitivity switch lower, until the symbol is green.',p:[64,75],btn:[['Lower the sensitivity','hot']]};
  return {t:'Bank '+s.b+', channel '+s.ch,x:[msg,link?'':'No link: the antenna symbol is dark.',F].filter(Boolean),p:18}}};return xflash(D)}
var XS1_0=null,XS1_2={b:1,ch:2,led:{af:'green',rf:'green'}};
