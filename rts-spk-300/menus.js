/* What you set on the SPK-300L (a), CM300L (b), WM300L (c) and WMS-300L (d). Page numbers are the printed ones of each manual. */
const S3_MAN={a:'98312',b:'98067',c:'98363',d:'99151'},S3_WM={'1-1':3,'1-2':4,'1-3':5,'1-4':6,'1-5':7,'2-1':8,'2-2':9,'3-1':10,'3-2':11,'4-2':15,'EN6344':12};
const S3_PDF=(id,n)=>id=='a'?+n+2:id=='b'?+n-1:id=='d'?+n:S3_WM[n];
const S3_SET={
 mic:{n:'Microphone on and off',m:'abcd',p:{a:[9],b:[13],c:['3-2'],d:[11]},what:'Set the MIC switch to ON to talk. Set it back to OFF when you have finished.'},
 spk:{n:'Listen on the speaker',m:'ad',p:{a:[9],d:[5,11]},what:'Set the SPKR switch to ON. The headset microphone is then off. While you talk, the speaker gets a little softer by itself.',by:{d:'Set the SPKR switch to ON. The headphones stay on too.'}},
 ch:{n:'Choose the channel',m:'abcd',p:{a:[9],b:[13],c:['3-2'],d:[11]},what:'Set the channel switch to 1 or 2. You talk, listen and call on that channel.'},
 call:{n:'Send a call signal',m:'abcd',p:{a:[9],b:[5,13],c:['3-2'],d:[11]},what:'Press CALL. The call light flashes on all stations that are on the same channel.'},
 vol:{n:'Set the volume',m:'abcd',p:{a:[9],b:[13],c:['3-2'],d:[11]},what:'Turn VOLUME all the way to the left before you plug in a headset. Then turn it up until you hear the others well.'},
 sspk:{n:'Stop the speaker from howling or echoing',m:'ad',p:{a:[10],d:[11]},what:'Switch SPKR and MIC on. Set VOLUME to about half. Hum into the microphone and turn SIDETONE until the speaker is as soft as possible.',by:{d:'Switch SPKR and MIC on. Set VOLUME to about half and plug in a microphone. Hum into it and turn SIDETONE until the speaker is as soft as possible.'}},
 shead:{n:'Hear less or more of your own voice in the headset',m:'ad',p:{a:[10],d:[11]},what:'Switch SPKR off and MIC on, and plug in the headset. Set VOLUME to about half. Turn SIDETONE all the way to the left, then slowly to the right until your voice sounds good.'}};
const S3_TABS=id=>[{n:'Switches and buttons',what:'This station has no menus. Everything is a switch, a button or a knob.',p:S3_SET.mic.p[id],items:Object.entries(S3_SET).filter(([,x])=>x.m.includes(id)).map(([k,x])=>({n:x.n,what:x.by&&x.by[id]||x.what,p:x.p[id],go:k}))}];
