/* The Eartec CMod, used by the EVADE and the PRO16 guide.
   o: {title, manual, hours, per, all, link, prog, users, group} */
const cmodOver=o=>({title:o.title,intro:`Small base station that joins two groups of ${o.fam} headsets. You can wear it on a belt.`,manual:o.manual,
 views:{front:{n:'Front',az:-28,el:34},top:{n:'Top',az:0,el:89},right:{n:'Right side',az:62,el:28,d:13,t:[3,0,0]},left:{n:'Left side',az:-68,el:16,d:14,t:[-3,0,0]},bottom:{n:'Underside',az:0,el:-88,d:15}},dist:19,center:[0,0,0],floor:-1.45,
 groups:[{id:'top',n:'Top',zoom:12},{id:'sides',n:'Front and sides',zoom:15},{id:'under',n:'Underside',zoom:12}],extras:[{id:'conf',n:'Conference on (red light)'},{id:'noclip',n:'Belt clip off'}],
 controls:[
  {id:'confbtn',n:'CONFERENCE button',g:'top',what:`Joins the two channels, so all ${o.all} headsets hear each other. After switching on, the channels are always separate. The manual also calls it the Separate / Combine Switch.`,pos:[['Light red','Both channels together'],['Not red',`Channel 1 and 2 separate, up to ${o.per} headsets each`]],p:[2],k:'party line all channels iedereen kanalen samen separate combine'},
  {id:'led',n:'Light',g:'top',what:'Shows that the power is on. It turns red in conference mode.',p:[2],k:'led lampje status power'},
  {id:'label',n:'Name plate',g:'top',what:'Name of the product.',spec:[['Headsets',`${o.all} wireless, ${o.per} per channel`]],p:[2],k:'users gebruikers'},
  {id:'confarea',n:'Conference panel',g:'top',what:'Panel with the light and the CONFERENCE button.',p:[2]},
  {id:'dial',n:'On/off and volume dial',g:'sides',what:'Turn clockwise to switch on. Turn back until it clicks to switch off. In between it sets the volume of a wired headset that you plug in.',p:[2],k:'power volume aan uit knop'},
  {id:'battery',n:'Battery compartment',g:'sides',what:'Slide it open, put in the battery and click it closed.',spec:[['Battery','Lithium polymer'],['Works for',o.hours+' on a full battery'],['Almost empty','A beep every 20 seconds']],p:[2],k:'accu batterij'},
  {id:'charge',n:'Charge jack',g:'sides',what:'For the power adapter. The CMod works on the adapter or on its battery.',p:[2],k:'ac adapter power voeding'},
  {id:'hsjack',n:'Headset jack',g:'sides',what:'For one wired headset.',p:[2],k:'wired headset bedraad'},
  {id:'link',n:'Interlink jack',g:'sides',what:'Connects a second CMod with an HDMI cable, for a larger group.',p:[2],k:'interlink hdmi second koppelen'},
  {id:'prog1',n:'Programming button 1',g:'under',what:'Pairs the CMod with the MAIN headset of channel 1. It is behind the belt clip.',p:[2,o.prog],k:'pair koppelen channel kanaal',x:'noclip'},
  {id:'prog2',n:'Programming button 2',g:'under',what:'Pairs the CMod with the MAIN headset of channel 2. It is behind the belt clip.',p:[2,o.prog],k:'pair koppelen channel kanaal',x:'noclip'},
  {id:'clip',n:'Belt clip',g:'under',what:'To wear the CMod on a belt.',p:[2],k:'riem clip'},
  {id:'pocket',n:'Space behind the belt clip',g:'under',what:'Here are the two programming buttons.',p:[2]},
  {id:'cover',n:'Cover',g:'top',what:'Dark blue cover of the case.',p:[2]},
  {id:'case',n:'Case',g:'sides',what:'Curved case with rubber ends.',p:[2]}],
 modelNote:'Places on the top come from the straight photo in the manual. The case has the shape of The HUB from the same maker, so the model uses that size. The curve, the side openings and the belt clip are measured from photos at an angle.',
 unsure:['The size of the CMod. Eartec gives none.','The size of the belt clip, and which of the two buttons behind it is on top.','The look of the charge jack.']});
const cmodTasks=(o)=>[
 {n:'Start the CMod with its headsets',say:'turn on, power up, aanzetten, base station',steps:['Switch on every headset marked MAIN.','Connect the power adapter to the CMod, or put in a battery. Turn its dial clockwise. The light shows that the power is on.','Switch on the Remote headsets.','The lights stop flashing and stay on: connected.'],c:['dial','charge','led'],p:[2],m:['cmod']},
 {n:'Let both channels talk together',say:'conference, all users, merge channels, iedereen, party line, combine',steps:[`Press the green CONFERENCE button. The light turns red and all ${o.all} headsets hear each other.`],c:['confbtn','led'],p:[2],m:['cmod']},
 {n:'Connect two CMods',say:'interlink, more users, expand, hdmi, koppelen, uitbreiden',steps:['Switch both on.','Connect them with an HDMI cable in the interlink jack.','Press the CONFERENCE button on one of them. Both lights turn red.'],c:['link','confbtn'],p:[2],m:['cmod']},
 {n:'Use a wired headset with the CMod',say:'bedrade headset, plug in, volume',steps:['Plug the headset in the headset jack.','Set its volume with the dial.'],c:['hsjack','dial'],p:[2],m:['cmod']},
 {n:'Replace the battery of the CMod',say:'accu wisselen, low battery, change battery',steps:['Slide the battery compartment open.','Put in the battery and click the compartment closed.'],c:['battery'],p:[2],m:['cmod']}];
