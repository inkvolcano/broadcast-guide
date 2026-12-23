{
const S={dip:[0,0,0,0],j:[1,1],ref:'none'},norm=()=>S.j[1],lv=()=>ADA_LV[`${S.dip[2]}${S.dip[3]}`],rate=()=>S.j[0]?'48 kHz':'96 kHz';
const no='not used';
// what goes in and out of the four XLR inputs and outputs, p. 5 and 7
const io=()=>{const I=[],O=[];for(const p of [0,1]){const a=p*2+1,ae=`AES ${a}/${a+1}`;if(!norm()){I.push(ae,no);O.push(ae+', '+rate(),no)}else if(S.dip[p]){I.push(ae,no);O.push(`analog ${a}`,`analog ${a+1}`)}else{I.push(`analog ${a}`,`analog ${a+1}`);O.push(ae+', '+rate(),no)}}return [I,O]};
const col=(t,L)=>L.map((x,i)=>`<div class="bx ${x==no?'':'on'}"><b>${t} ${'ABCD'[i]}</b><span>${x}</span></div>`).join('');
DIPUI({S,menus:ADA_MENUS,nums:[1,2,3,4],jump:[x=>x?'AES outputs run at 48 kHz.':'AES outputs run at 96 kHz.',x=>x?'Normal mode: the DIP switches work.':'Synchronizer mode: the DIP switches are ignored.'],
 lab:()=>`<div class="lab" ${norm()?'':'style="opacity:.55"'}>${ADA_LAB.map((r,i)=>`<div class="r" style="min-height:41px;align-items:center"><span class="${S.dip[i]?'':'a'}">${r[0]}</span><span>${r[1]}</span><span class="${S.dip[i]?'a':''}">${r[2]}</span></div>`).join('')}</div>`,
 more:()=>`<div class="two" style="margin:12px 0 4px"><label class="f">Audio level, sets switches 3 and 4${DIPSEL('lv',`${S.dip[2]}${S.dip[3]}`,Object.entries(ADA_LV).map(([k,[n,d]])=>[k,`${n}, ${d}`]))}</label><label class="f" data-g="ref">Reference signal${DIPSEL('ref',S.ref,Object.entries(ADA_REF).map(([k,[n]])=>[k,n]))}</label></div>`,
 res:()=>[norm()?`Channels 1 and 2: ${S.dip[0]?'digital to analog':'analog to digital'}. Channels 3 and 4: ${S.dip[1]?'digital to analog':'analog to digital'}. Digital full scale is ${lv()[1]} (${lv()[0]}).`:`Synchronizer mode: AES sound goes in, and comes out at ${rate()} with a steady clock. The DIP switches do nothing.`,
  S.ref=='none'?norm()?'No reference is connected.':'No reference is connected, so the unit uses its own clock.':`Locked to ${ADA_REF[S.ref][0].replace(/^No/,'no')}. The Lock light is ${ADA_REF[S.ref][1]}.`],
 tell:i=>`Switch ${i+1} is on the ${S.dip[i]?'right':'left'}.`,
 flow:()=>{const [I,O]=io(),c=ADA_REF[S.ref][1];return `<div class="flow"><div class="outs">${col('Input',I)}</div><div class="bx unit"><b>ADA4</b><span>${norm()?'Normal mode':'Synchronizer mode'}<br><i class="lamp" style="background:${{off:'#d5dade',green:'#35d04c',red:'#ff3b2a',amber:'#ffa21f'}[c]}"></i>LOCK ${c}<br>AES-11 out ${rate()}</span></div><div class="outs">${col('Output',O)}</div></div>`},
 state:()=>({L:{l1:ADA_REF[S.ref][1]}}),
 pick(k,v){if(k=='lv')v.split('').forEach((x,i)=>S.dip[2+i]=+x);if(k=='ref')S.ref=v},
 note:'The switches and jumpers start as from the factory. The overview is our own drawing of the block diagrams in the manual (p. 5).',
 tasks:[['Turn two analog signals into digital, and digital into analog',[['Leave switch 1 on the left: channels 1 and 2 are A/D.',()=>!S.dip[0]],['Put switch 2 on the right: channels 3 and 4 are D/A.',()=>!S.dip[0]&&S.dip[1]]]],
  ['Make all four channels digital to analog',[['Put switch 1 on the right (D/A).',()=>S.dip[0]],['Put switch 2 on the right (D/A).',()=>S.dip[1]]]],
  ['Set the European level, +18 dBu',[['Leave switch 3 on the left.',()=>!S.dip[2]],['Put switch 4 on the right.',()=>!S.dip[2]&&S.dip[3]]]],
  ['Lock to a tri-level reference',[['Choose HD sync as the reference. The Lock light turns red.',()=>S.ref=='hd']]],
  ['Clean up the clock of a digital signal',[['Remove jumper 2 for synchronizer mode.',()=>!S.j[1]],['Choose a reference signal to lock to.',()=>!S.j[1]&&S.ref!='none']]],
  ['Get 96 kHz out',[['Remove jumper 1.',()=>!S.j[0]]]]]});
}
