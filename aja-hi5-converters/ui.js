{const id=location.hash.slice(1)||'h5';
if(id!='h5'){const X=HI5_X(id);X.S=HI5_SIM(id,X);MCUI(X)}else{
const S={dip:[],j:[0,0,0],s:{in:'1080i29.97'}},FM=[['525i','SD 525i'],['625i','SD 625i'],['720p59.94','HD 720p 59.94'],['1080i29.97','HD 1080i 29.97'],['1080p24','HD 1080p 24'],['','No signal']],L=()=>!S.s.in?'off':/^\d25i/.test(S.s.in)?'green':'red',HEX={off:'transparent',green:'#35d04c',red:'#ff3b2a'},wr=(g,n,h)=>`<label class="f" data-g="${g}" style="margin-top:12px">${n}${h}</label>`;
DIPUI({S,menus:HI5_JL,nums:[],lab:()=>'',more:()=>HI5_JP.map((j,i)=>wr('jump/'+(i+1),j[0],DIPSEL('j'+i,S.j[i],[[0,'On (factory): '+j[1]],[1,'Off: '+j[2].split('.')[0]]]))).join('')+wr('sig','Signal on the input',DIPSEL('in',S.s.in,FM)),
 res:()=>!S.s.in?['No signal comes in. The LOCK light is off.']:[`HDMI: ${S.j[0]?'10-bit YCbCr 4:2:2':'8-bit RGB 4:4:4'}, as ${S.j[1]?'DVI without sound':`HDMI with ${S.j[2]?8:2} sound channels`}.`,'The RCA connectors always give channels 1 and 2.'],tell:()=>'',
 flow(){const b=Q=>`<div class="outs">${Q.map(([n,t])=>`<div class="bx ${S.s.in?'on':''}"><b>${n}</b><span>${S.s.in?t:'no signal'}</span></div>`).join('')}</div>`,l=L();return `<div class="flow">${b([['Input',S.s.in]])}<div class="bx unit"><b>Hi5</b><div style="margin-top:6px"><i class="lamp" style="background:${HEX[l]}"></i><span>LOCK ${l}</span></div></div>${b([['Loop',S.s.in],['HDMI',S.j[1]?'DVI':`${S.j[2]?8:2} channels`],['RCA L and R','channels 1 and 2']])}</div>`},
 pick(k,v){if(/^j\d/.test(k))S.j[+k[1]]=+v;else S.s[k]=v},
 state:()=>({L:{l:L()},dip:[]}),note:'The overview and the signals for practice are our own way to show what the manual says. They are not on the unit.',
 tasks:[['Send eight channels of sound to the monitor',[['Take jumper 3 off.',()=>S.j[2]==1]]],['Send a 10-bit picture',[['Take jumper 1 off.',()=>S.j[0]==1]]],['Connect a monitor that has only DVI',[['Take jumper 2 off.',()=>S.j[1]==1]]]]})}
}
