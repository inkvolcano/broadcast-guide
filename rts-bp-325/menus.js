/* Switches, jumpers and plugs inside the BP-325, from the manual (printed page numbers). d = as it leaves the factory. */
const BP_SET=[
 {id:'s1',k:'S1-1',n:'Call signal off',o:['OFF','ON'],d:'OFF',p:[6],what:'ON stops the beltpack from sending call signals. The label inside the cover calls it CALL SIGNAL DISABLE.'},
 {id:'s2',k:'S1-2',n:'Channel 2 talk only while held',o:['OFF','ON'],d:'OFF',p:[6],what:'OFF: a tap keeps TALK 2 on, holding it works only while you hold. ON: TALK 2 works only while you hold it.'},
 {id:'s3',k:'S1-3',n:'Channel 2 talk off',o:['OFF','ON'],d:'OFF',p:[6,7],what:'ON switches the TALK button of channel 2 off for as long as it stays ON.'},
 {id:'s4',k:'S1-4',n:'Channel 1 talk off',o:['OFF','ON'],d:'OFF',p:[6,7],what:'ON switches the TALK button of channel 1 off for as long as it stays ON.'},
 {id:'s5',k:'S1-5',n:'Channel 1 talk only while held',o:['OFF','ON'],d:'OFF',p:[6],what:'OFF: a tap keeps TALK 1 on, holding it works only while you hold. ON: TALK 1 works only while you hold it.'},
 {id:'s6',k:'S1-6',n:'Send talk-off',o:['OFF','ON'],d:'ON',p:[6,7],what:'ON lets this beltpack send the inaudible talk-off signal, which closes open microphones on other stations.'},
 {id:'s7',k:'S1-7',n:'Not used',o:['OFF','ON'],d:'OFF',p:[6],what:'This switch has no function.'},
 {id:'s8',k:'S1-8',n:'Obey talk-off',o:['OFF','ON'],d:'ON',p:[6,7],what:'ON lets other stations close the TALK buttons of this beltpack with their talk-off signal.'},
 {id:'w1',k:'W1',n:'Hear channel 1',o:['OFF','ON'],d:'ON',p:[6],what:'OFF takes the sound of channel 1 out of your headphones.'},
 {id:'w2',k:'W2',n:'Hear channel 2',o:['OFF','ON'],d:'ON',p:[6],what:'OFF takes the sound of channel 2 out of your headphones.'},
 {id:'w3',k:'W3',n:'Program sound in the left ear',o:['OFF','ON'],d:'OFF',p:[6],what:'ON sends the program sound to the left headphone. The LINE LOOP plug must be on J5 for that.'},
 {id:'w4',k:'W4',n:'Program sound in the right ear',o:['OFF','ON'],d:'OFF',p:[6],what:'ON sends the program sound to the right headphone. The LINE LOOP plug must be on J5 for that.'},
 {id:'w5',k:'W5',n:'Stereo or mono',o:['Stereo','Mono'],d:'Stereo',p:[6],what:'Stereo: channel 1 only left, channel 2 only right. Mono: both channels, and program sound if connected, in both ears. It applies to a headset on STEREO HEADSET. With a headset on MONO HEADSET you can leave it on Stereo.'},
 {id:'w7',k:'W7',n:'Use of the CARB-MIC HEADSET jack',o:['Headset','External mic switch'],d:'Headset',p:[6],what:'Headset: the jack takes a carbon-mic headset. External mic switch: the jack takes a switch that you wire to tip and sleeve.'},
 {id:'j',k:'J6, J5, J4',n:'Use of the LINE LOOP connector',o:['J6: next station','J5: program input','J4: mic switch or local power'],d:'J6: next station',p:[6,7,8],what:'The LINE LOOP connector hangs on a small plug inside. On J6 it passes the intercom line on. On J5 it takes program sound. On J4 it takes an external mic switch or a power supply of its own.'},
 {id:'r',k:'R39, R52',n:'Your own voice in the headphones',o:[],p:[5,7],what:'R39 sets how loud you hear yourself when you talk on channel 1, R52 does that for channel 2. On the label they are BAL1 and BAL2. The manual does not say which way to turn them, so they do not turn here.'}];
const BP_TABS=()=>{const it=a=>BP_SET.filter(x=>a.includes(x.id)).map(x=>({n:x.k+': '+x.n,what:x.what+(x.d?' Factory setting: '+x.d+'.':''),opts:x.o.length?x.o:undefined,p:x.p,go:x.id}));return [
 {n:'Switches S1',what:'Eight small switches under the rear cover.',p:[5,6],items:it(['s1','s2','s3','s4','s5','s6','s7','s8'])},
 {n:'What you hear',what:'Jumpers and trimmers for the headphones.',p:[5,6],items:it(['w1','w2','w3','w4','w5','r'])},
 {n:'What connectors do',what:'A jumper and a plug that change the use of two connectors.',p:[5,6],items:it(['w7','j'])}]};
