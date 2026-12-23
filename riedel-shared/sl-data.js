/* Riedel StageLink: what each model has. Used by the texts (sl-text.js) and the working copy (sl-web.js).
   Every line is from Riedel's online StageLink manual 1.2, sections "Status LEDs" and "Web Interface". */
window.SLT=(()=>{
 const sig=[['Off','','Audio level under -60 dBFS.'],['Green','green','Audio level -60 dBFS or higher.'],['Yellow','yellow','Audio level -20 dBFS or higher.'],['Red','red','Audio level -1 dBFS or higher.']],
  tx=[['Off','','The input is not part of an AES67 stream: no connection, or no stream set up.'],['Magenta','magenta','The input is part of at least one AES67 stream that this device sends.']],
  rx=[['Off','','The output gets no audio from an AES67 stream.'],['Magenta','magenta','The output gets audio from an AES67 stream.']],
  v48=[['Off','','Phantom power is off.'],['Red','red','Phantom power is on.'],['Red, flashing','red!','Phantom power is set to Auto, and no microphone that needs it is found.']],
  lck=[['Off','','No valid AES3 signal found.'],['Yellow','yellow','Locked, but not in sync with the PTP clock. Only with SRC-OFF.'],['Green','green','Locked, and in sync with the AES3 signal at the input.']],
  dig=b=>[['Off','','This output is set to Analog.'],['Green','green','This output is set to Digital.'],...(b?[['Green, blinking','green!','The output is muted. For example when a Dolby Digital signal comes in, the output is set to Digital and Allow Bit Transparency is off.']]:[])],
  link=[['Off','','The network is not connected.'],['Green','green','The network is connected.']],act=[['Off','','No Ethernet activity.'],['Green','green','Ethernet activity.']],poe=[['Off','','No PoE power on this port.'],['Green','green','PoE power is present.']],
  R=n=>Array.from({length:n},(_,i)=>i+1);
 const I=n=>n?[{n:'48V',at:'inputs',keys:R(n).map(i=>`in${i}.48`),st:v48},{n:'LCK',at:'inputs',keys:R(n).map(i=>`in${i}.lck`),st:lck},{n:'TX',at:'inputs',keys:R(n).map(i=>`in${i}.tx`),st:tx},{n:'SIG',at:'inputs',keys:R(n).map(i=>`in${i}.sig`),st:sig}]:[],
  O=(n,b=1)=>n?[{n:'DIG',at:'outputs',keys:R(n).map(i=>`out${i}.dig`),st:dig(b)},{n:'RX',at:'outputs',keys:R(n).map(i=>`out${i}.rx`),st:rx},{n:'SIG',at:'outputs',keys:R(n).map(i=>`out${i}.sig`),st:sig}]:[],
  N=(e,p=1)=>[{n:'LINK',at:'network',keys:['m.link',...R(e).map(i=>`e${i}.link`)],st:link},{n:'RX/TX',at:'network',keys:['m.act',...R(e).map(i=>`e${i}.act`)],st:act},...(p?[{n:'PoE',at:'network',keys:['e1.poe','e2.poe'],st:poe}]:[])];
 const pl=(n,off,on,call)=>({n,at:'partylines',keys:['A','B'].flatMap(c=>[1,2].map(i=>`${c}.${n.toLowerCase()}${i}`)),st:[['Off','',off],['Magenta','magenta',on],['Magenta, blinking','magenta!',call]]});
 return{
 '003A':{ins:0,outs:0,pl:1,usb:1,gpio:3,eth:2,poe:1,find:'all lights on the front and the GPIO lights on the rear',lights:[pl('TX',tx[0][2],'The channel is part of at least one AES67 stream that this device sends.','Light call from the partyline to the AES67 stream.'),pl('RX',rx[0][2],rx[1][2],'Light call from the AES67 stream to the partyline.'),{n:'SIG',at:'partylines',keys:['A.sig1','A.sig2','B.sig1','B.sig2'],st:sig},...N(2)]},
 '004A':{ins:4,outs:0,usb:1,gpio:0,eth:2,poe:1,find:'all lights on the front',lights:[...I(4),...N(2)]},
 '005A':{ins:0,outs:4,usb:1,gpio:0,eth:2,poe:1,find:'all lights on the front',lights:[...O(4),...N(2)]},
 '006A':{ins:1,outs:2,hp:1,usb:1,gpio:3,eth:2,poe:1,find:'all lights on the front and the GPIO lights on the rear',lights:[...O(2),...I(1),{n:'LIM',at:'headphones',keys:['hp.lim'],st:[['Off','','The limiter is off.'],['Green','green','The limiter is on.'],['Red','red','The limiter is working and holds the level down.']]},{n:'RX',at:'headphones',keys:['hp.rx'],st:rx},{n:'SIG',at:'headphones',keys:['hp.sig'],st:sig},...N(2)]},
 '007A':{ins:2,outs:2,usb:1,gpio:3,eth:2,poe:1,find:'all lights on the front and the GPIO lights on the rear',lights:[...I(2),...O(2),...N(2)]},
 '008A':{ins:6,outs:6,usb:1,gpio:6,eth:4,poe:0,find:'all lights on the front and the GPIO lights on the rear',lights:[...I(6),...O(6,0),{n:'PSU',at:'power',keys:['psu1','psu2'],st:[['Off','','This mains input is not connected.'],['Green','green','This mains input is connected.']]},...N(4,0)]},
 '010C':{ins:0,outs:0,usb:0,gpio:16,cv:1,eth:2,poe:1,find:'all GPIO lights on the front (white)',lights:[{n:'DC IN',at:'power',keys:['dc'],st:[['Off','','No voltage on the DC input.'],['Green','green','Power from the DC input is OK.']]},...N(2)]}};
})();
