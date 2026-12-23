{
const S={dip:[0,0,0,0,0,0,0,0],j:[1]},D=S0=>S0.dip,hd=()=>{const d=D(S);return GEN_HD[`${d[7]}${d[6]}${d[5]}`][d[3]*2+d[4]]},f=h=>h.replace(' / ',' or ');
const sd=()=>{const [,,b,pal]=S.dip;return [pal?'PAL, 625i':'NTSC, 525i',b?'75% color bars':'color black']};
const out=g=>S.dip[g]?`HD tri-level, ${f(hd())}`:`SD ${sd()[1]}, ${sd()[0]}`,aes=()=>S.dip[2]?`1 kHz tone, ${S.dip[3]?-18:-20} dBFS`:'silence';
const same=(a,b)=>JSON.stringify(a)==JSON.stringify(b),fmt=k=>()=>hd().startsWith(k);
DIPUI({S,menus:GEN_MENUS,nums:[1,2,3,4,5,6,7,8],jump:[x=>x?'NTSC with setup, 54 mV pedestal.':'NTSC without setup, no offset.'],
 lab:()=>`<div class="lab">${GEN_LAB.map((r,i)=>`<div class="r"><span class="${S.dip[i]?'':'a'}">${r[0]}</span><span>${r[1]}</span><span class="${S.dip[i]?'a':''}">${r[2]}</span></div>`).join('')}</div>`,
 more:()=>`<label class="f" style="margin:12px 0 4px">HD format, sets switches 4 to 8 for you${DIPSEL('hd',hd(),Object.keys(GEN_SET).map(k=>[k,f(k)]))}</label>`,
 res:()=>[`Outputs 1 to 4: ${out(0)}. Outputs 5 and 6: ${out(1)}. AES-11: ${aes()}.`,...(S.dip[0]||S.dip[1]?[]:['Both groups are SD, so the HD format is not used now.'])],
 tell:i=>`Switch ${i+1} is on the ${S.dip[i]?'right':'left'}.`,
 flow:()=>`<div class="flow"><div class="bx on"><b>Master timebase</b><span>One clock for all outputs</span></div><div class="bx unit"><b>GEN10</b><span>${S.dip[3]?'50':'59.94'} family${!S.dip[3]&&!S.dip.slice(0,2).every(x=>x)?`<br>Setup ${S.j[0]?'on, 54 mV':'off'}`:''}</span></div><div class="outs">${[1,2,3,4,5,6].map(n=>`<div class="bx on"><b>Output ${n}</b><span>${S.dip[n>4?1:0]?'HD '+f(hd()):'SD '+sd()[1]}</span></div>`).join('')}<div class="bx on"><b>AES-11</b><span>${aes()}</span></div></div></div>`,
 state:()=>({L:{pw:'green'}}),
 pick(k,v){if(k=='hd')GEN_SET[v].forEach((x,i)=>S.dip[3+i]=x);if(k=='grp')v.split('').forEach((x,i)=>S.dip[i]=+x)},
 note:'The switches start as from the factory. The overview is our own drawing of the block diagram in the manual (p. 5).',
 tasks:[['Send black burst for PAL',[['Leave switches 1 and 2 on the left (SD).',()=>!S.dip[0]&&!S.dip[1]],['Put switch 3 on the left (BLK).',()=>!S.dip[2]],['Put switch 4 on the right (50).',()=>S.dip[3]]],()=>S.dip[2]=1],
  ['Send tri-level sync for 1080i50 on every output',[['Put switches 1 and 2 on the right (HD).',()=>S.dip[0]&&S.dip[1]],['Put switch 4 on the right (50), and leave 5 to 8 on the left.',()=>same(S.dip.slice(3),[1,0,0,0,0])]]],
  ['Give one group SD and the other HD',[['Put switch 1 on the right, so outputs 1 to 4 are HD.',()=>S.dip[0]],['Leave switch 2 on the left, so outputs 5 and 6 are SD.',()=>S.dip[0]&&!S.dip[1]]]],
  ['Set 720p23.98',[['Put switch 1 on the right (HD).',()=>S.dip[0]],['Put switch 5 on the right (720), and leave 4 on the left (59.94).',()=>S.dip[4]&&!S.dip[3]],['Put switch 6 on the right.',fmt('720p23.98')]]],
  ['Send color bars and a test tone',[['Leave switch 1 or 2 on the left (SD).',()=>!S.dip[0]||!S.dip[1]],['Put switch 3 on the right (BARS).',()=>S.dip[2]]]],
  ['Use NTSC without setup',[['Leave switch 4 on the left (59.94).',()=>!S.dip[3]],['Remove jumper 1 inside the case.',()=>!S.j[0]]]]]});
}
