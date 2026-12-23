/* What happens when you use a control: pages 7 to 22 and 24. lqAct changes the state and returns [name, text, page]. hold: 'store', 'clear' or ''. */
const LQN={operate:'OPERATE',bars:'BARS',gamma:'GAMMA',detail:'DETAIL',knee:'AUTO KNEE',wpaint:'White PAINT',awhite:'AUTO WHITE',bpaint:'Black PAINT',ablack:'AUTO BLACK',call:'CALL',preview:'PREVIEW',shN:'NORMAL',sh100:'1/100, 1/120',sh250:'1/250',sh500:'1/500',sh1000:'1/1000',sh2000:'1/2000',shV:'Shutter VARIABLE',gA:'ALC',gL:'LOLUX',gV:'Gain VARIABLE',bC:'COMPRESS',bS:'STRETCH',wM:'MANUAL',wP:'PRESET',wF:'FAW',wA:'AW A',wB:'AW B',lock:'LOCK',mode:'IRIS MODE',lever:'IRIS lever',mblack:'MASTER BLACK',display:'Iris F value display',tally:'TALLY',kSpeed:'SPEED',kGain:'Gain LEVEL',kGamma:'Gamma LEVEL',kDetail:'Detail LEVEL',kKnee:'KNEE POINT',kWR:'WHITE PAINT R',kWB:'WHITE PAINT B',kBR:'BLACK PAINT R',kBB:'BLACK PAINT B',kPre:'PRESET LEVEL'};
const LQP={operate:8,bars:13,gamma:8,detail:8,knee:12,wpaint:9,awhite:9,bpaint:10,ablack:10,call:12,preview:12,lock:7,mode:10,lever:11,mblack:11,display:11,tally:11,kSpeed:15,kGain:16,kGamma:9,kDetail:8,kKnee:13,kWR:9,kWB:9,kBR:10,kBB:10,kPre:11};
const lqName=k=>LQN[k]||(/^sc/.test(k)?'SCENE FILE '+k[2]:/^g/.test(k)?k.slice(1)+'dB':k),lqPage=k=>LQP[k]||(/^sc/.test(k)?19:/^sh/.test(k)?15:/^g/.test(k)?16:9);
const KEEP=['sh','g','gamma','detail','knee','blk','wb','wpaint','bpaint','pre','mb','rot'];
function lqAct(s,k,hold,dir=1){const n=lqName(k),p=lqPage(k),R=(t,q=p)=>[n,t,q],turn=t=>{s.rot[k]=Math.max(-5,Math.min(5,(s.rot[k]||0)+dir));s.cur=s.cur;return R(t)};
 if(k=='lock'){s.lock=(s.lock+1)%3;return R(['Off: every control works.','PART: only SHUTTER, GAIN, the iris controls, MASTER BLACK, CALL and PREVIEW work.','FULL: only CALL and PREVIEW work.'][s.lock])}
 if(k=='mode'&&s.lock<2){s.mode=(s.mode+1)%3;return R(['FULL: the lever covers the whole iris, from close to open.','PRESET: the lever covers about four stops around the value of the PRESET LEVEL knob.','AUTO: the iris is automatic. The lever sets a brighter or darker level.'][s.mode])}
 if(k=='display')return R(s.op?(autoIris(s)?'Shows the iris value that the camera reports. The camera sets it by itself now, so it is left empty here.':'Shows the iris value that the camera reports. CL is closed, OP is open.'):'Shows the iris value of the camera. Press OPERATE first.');
 if(k=='tally'){s.tally=(s.tally+1)%3;return R(['No tally signal.','Red: the camera is on air (PGM input).','Green: the camera is chosen for preview (PVW input). When both come in, red wins.'][s.tally])}
 const part=/^(sh|g[-\dALV]|kSpeed|kGain|kPre|lever|mblack|call|preview)/.test(k)&&k!='gamma';
 if(s.lock==2&&!/^(call|preview)$/.test(k)||s.lock==1&&!part)return R('Locked. Set LOCK to OFF to use it.',7);
 if(k=='operate'){s.op=s.op?0:1;return R(s.op?'On. The panel controls the camera now.':'Off. The panel does not control the camera.')}
 if(k=='preview'){s.preview=!s.preview;return R(s.preview?'Held down. The PREVIEW contact on the back is active.':'Released. The contact is off.')}
 if(!s.op)return R('Press OPERATE first. The panel does not control the camera yet.',8);
 if(/^sc/.test(k)){const i=+k[2];if(hold=='store'){if(s.cur==i)return R('This scene file is in use, so you cannot store here.',19);s.sc[i-1]=JSON.parse(JSON.stringify(Object.fromEntries(KEEP.map(q=>[q,s[q]]))));s.cur=i;return R('Held for two seconds. The settings are stored in this scene file.',19)}
  if(hold=='clear'){if(!s.sc[i-1])return R('Nothing is stored here.',20);s.sc[i-1]=0;if(s.cur==i)s.cur=0;return R('Held together with BARS for two seconds. The scene file is empty again.',20)}
  if(!s.sc[i-1])return R('Nothing is stored here, so the light is off. Hold it for two seconds to store the current settings.',19);Object.assign(s,JSON.parse(JSON.stringify(s.sc[i-1])));s.cur=i;return R('The stored settings are back.',20)}
 if(NA[k])return R('The light stays off, because a GY-HD250 or GY-HD200 does not have this function.',25);
 if(/^sh/.test(k)){if(s.g=='gA')return R('ALC sets gain and shutter by itself on this camera. Choose a gain value first.',15);s.sh=k;return R(k=='shN'?'The standard shutter: 1/60, 1/50 or 1/48 second, depending on the frame rate.':k=='sh100'?'1/100 second, or 1/120 at frame rate 50 or 25.':n+' second.')}
 if(/^g(-?\d|A)/.test(k)){s.g=k;return R(k=='gA'?'The camera sets gain and shutter by itself. The iris goes to automatic, and the shutter lights go out.':'The gain is '+n+'.')}
 if(k=='bC'||k=='bS'){s.blk=s.blk==k?'':k;return R(!s.blk?'Off. When neither light is orange, dark areas are normal.':k=='bC'?'Presses dark areas together. It adds contrast to a bright, flat picture.':'Brings out more contrast in dark areas.')}
 if(/^w[MPFAB]$/.test(k)){s.wb=k;s.wpaint=0;return R({wM:'You set red and blue with the WHITE PAINT knobs.',wP:'Fixed white balance for 3200K.',wF:'The camera keeps the white balance right by itself.',wA:'Uses the value in memory A.',wB:'Uses the value in memory B.'}[k])}
 if(k=='awhite'){if(!/w[AB]/.test(s.wb))return R('Works only with AW A or AW B.');if(s.bars)return R('Does not work while colour bars are on.');s.wpaint=0;return R('Point the camera at something white first. The light is orange during the measurement and green when it worked. If it blinks orange, it failed.')}
 if(k=='wpaint'){if(s.wb=='wM')return R('Always on with MANUAL.');if(!/w[AB]/.test(s.wb))return R('Works only with MANUAL, AW A or AW B.');s.wpaint=!s.wpaint;return R(s.wpaint?'On. Correct the colour with the WHITE PAINT knobs.':'Off. The WHITE PAINT knobs do nothing.')}
 if(k=='bpaint'){s.bpaint=!s.bpaint;return R(s.bpaint?'On. Correct the colour of black with the BLACK PAINT knobs.':'Off. The BLACK PAINT knobs do nothing.')}
 if(k=='call'){s.call=!s.call;return R(s.call?'Held down. The tally lamp of the camera blinks.':'Released. The tally lamp of the camera stops blinking.')}
 if(k=='bars'){s.bars=!s.bars;return R(s.bars?'The camera sends colour bars.':'The camera sends its normal picture.')}
 if(k=='gamma'){s.gamma=!s.gamma;return R(s.gamma?'On. Turn LEVEL to change the gamma.':'Off. The camera uses its standard gamma.')}
 if(k=='detail'){s.detail=!s.detail;return R(s.detail?'On. Turn LEVEL to change the sharpness of edges.':'Off. The camera uses its standard detail.')}
 if(k=='knee'){s.knee=!s.knee;return R(s.knee?'On. The camera sets the knee point by itself.':'Off. Turn KNEE POINT to set it yourself.')}
 if(k=='kSpeed'||k=='kGain')return R('Works only when VARIABLE is on. A GY-HD250 or GY-HD200 does not have that function.',25);
 if(k=='kGamma')return s.gamma?turn(dir>0?'Shows more detail in dark areas.':'Shows less detail in dark areas.'):R('Switch GAMMA on first.');
 if(k=='kDetail')return s.detail?turn(dir>0?'Edges get sharper.':'Edges get softer.'):R('Switch DETAIL on first.');
 if(k=='kKnee')return s.knee?R('AUTO KNEE is on, so the camera sets it. Switch AUTO KNEE off first.'):turn(dir>0?'The knee point goes up.':'The knee point goes down.');
 if(/^kW[RB]/.test(k))return s.wb=='wM'||s.wpaint&&/w[AB]/.test(s.wb)?turn('Changes '+(k=='kWR'?'red':'blue')+' in the white balance.'):R('Choose MANUAL, or switch PAINT on with AW A or AW B.');
 if(/^kB[RB]/.test(k))return s.bpaint?turn('Changes '+(k=='kBR'?'red':'blue')+' in the black areas.'):R('Switch the black PAINT button on first.');
 if(k=='kPre'){s.pre=Math.max(1,Math.min(7,s.pre+dir));s.rot.kPre=s.pre-4;return R(s.mode==1?'Sets the middle of the range that the lever covers.':'Used when IRIS MODE is PRESET.')}
 if(k=='mblack'){s.mb=Math.max(-5,Math.min(5,s.mb+dir));return R(dir>0?'Raises the black level.':'Lowers the black level.')}
 if(k=='lever'){s.lev=Math.max(0,Math.min(8,s.lev+dir));return autoIris(s)?R(dir>0?'Over: the automatic iris makes the picture brighter.':'Under: the automatic iris makes the picture darker.'):R(dir>0?'The iris opens.':'The iris closes.')}
 return R('')}
