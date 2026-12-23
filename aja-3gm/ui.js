{
const S={dip:[0,0,0,0,0,0,0,0],sig:'d',id:1},G=()=>G3_SIG[S.sig],one=()=>/^(sd|hd)$/.test(G().k),big=()=>/^(dl|3g)$/.test(G().k);
const rd=()=>{const auto=!S.dip[7]&&S.id,g=G();return {auto,t:`${(auto?g.c:S.dip[2])?'RGB':'YCbCr'}, ${(auto?g.b:S.dip[3])?12:10} bit`,ok:auto||(g.c==S.dip[2]&&g.b==S.dip[3])}};
const outs=()=>{const k=G().k;if(k=='off')return ['nothing','nothing','nothing'];if(one())return Array(3).fill(k.toUpperCase()+' copy');const three=(k=='dl')==!S.dip[0],m=`HD ${G().mon}`;return three?['3G Level '+(S.dip[1]?'A':'B'),'see text',m]:['1.5G, Link A','1.5G, Link B',m]};
DIPUI({S,menus:G3_MENUS,nums:[1,2,3,4,5,6,7,8],
 lab:()=>`<div class="lab">${G3_LAB.map((r,i)=>`<div class="r"><span class="${S.dip[i]?'':'a'}">${r[0]}</span><span>${r[1]}</span><span class="${S.dip[i]?'a':''}">${r[2]}</span></div>`).join('')}</div>`,
 more:()=>`<div class="two" style="margin:12px 0 4px"><label class="f">What comes in${DIPSEL('sig',S.sig,Object.entries(G3_SIG).map(([k,s])=>[k,s.n]))}</label><label class="f">Payload ID in the signal${DIPSEL('id',S.id,[[1,'Yes'],[0,'No']])}</label></div>`,
 res(){const k=G().k;if(k=='off')return ['There is no signal, so the Lock light is off.'];if(one())return [`One ${k.toUpperCase()} signal on Link A goes to all three outputs, whatever switch 1 says.`];const r=rd(),three=(k=='dl')==!S.dip[0];
  return [three?`A 3G signal of Level ${S.dip[1]?'A':'B'} goes out. The manual does not say if output Link B gets a copy.`:'Two cables of 1.5G go out, Link A and Link B.',`The unit reads the input as ${r.t}, ${r.auto?'from the payload ID':'from switches 3 and 4'}.${r.ok?'':' That is not what comes in.'}`,
  `Monitor: ${G().key?(S.dip[6]?'the key':'the picture'):(S.dip[6]?'Link B':'Link A')} as HD ${G().mon}, read as ${S.dip[4]?'log':'linear'}, ${S.dip[5]?'full':'SMPTE'} range.`]},
 tell:i=>`Switch ${i+1} is on the ${S.dip[i]?'right':'left'}: ${G3_LAB[i][S.dip[i]?2:0]}.`,
 flow(){const g=G(),k=g.k,c={off:'off',sd:'green',hd:'red',dl:'red','3g':'amber'}[k],o=outs(),bx=(n,t,on)=>`<div class="bx ${on?'on':''}"><b>${n}</b><span>${t}</span></div>`;
  return `<div class="flow"><div class="outs">${bx('Link A',k=='off'?'nothing':k=='dl'?'1.5G':k=='3g'?'3G Level '+g.lv:k.toUpperCase(),k!='off')}${bx('Link B',k=='dl'?'1.5G':'nothing',k=='dl')}</div><div class="bx unit"><b>3GM</b><span>${one()?'DA, by itself':S.dip[0]?'DA':'MUX'}<br><i class="lamp" style="background:${{off:'#d5dade',green:'#35d04c',red:'#ff3b2a',amber:'#ffa21f'}[c]}"></i>LOCK ${c}</span></div><div class="outs">${['Link A','Link B','Monitor'].map((n,i)=>bx('Out '+n,o[i],o[i]!='nothing'&&o[i]!='see text')).join('')}</div></div>`},
 state:()=>({L:{l1:{off:'off',sd:'green',hd:'red',dl:'red','3g':'amber'}[G().k]}}),
 pick(k,v){if(k=='sig')S.sig=v;if(k=='id')S.id=+v},
 note:'The manual gives no factory position, so this copy starts with all switches on the left. The overview is our own drawing of the block diagram in the manual (p. 4).',
 tasks:[['Join two 1.5G cables into 3G Level A',[['Choose the Dual Link signal with YCbCr.',()=>S.sig=='d'],['Put switch 1 on the left (MUX).',()=>S.sig=='d'&&!S.dip[0]],['Put switch 2 on the right (A).',()=>S.dip[1]&&!S.dip[0]]],()=>S.sig='none'],
  ['Split 3G into two 1.5G cables',[['Choose the 3G Level A signal.',()=>S.sig=='a'],['Put switch 1 on the left (MUX).',()=>S.sig=='a'&&!S.dip[0]]],()=>S.dip[0]=1],
  ['Change 3G Level A into Level B',[['Choose the 3G Level A signal.',()=>S.sig=='a'],['Put switch 1 on the right (DA).',()=>S.sig=='a'&&S.dip[0]],['Leave switch 2 on the left (B).',()=>S.dip[0]&&!S.dip[1]]]],
  ['See the key on the monitor output',[['Choose the Dual Link signal with key.',()=>S.sig=='dk'],['Put switch 7 on the right (KEY/B).',()=>S.dip[6]]]],
  ['Read an RGB 12 bit signal without payload ID',[['Choose the 3G Level B signal.',()=>S.sig=='b'],['Set Payload ID to No.',()=>S.sig=='b'&&!S.id],['Put switch 3 on the right (RGB).',()=>!S.id&&S.dip[2]],['Put switch 4 on the right (12).',()=>!S.id&&S.dip[2]&&S.dip[3]]]]]});
}
