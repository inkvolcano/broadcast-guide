/* Wireless Mic page of the DJI Mimo app, drawn with HTML after the picture on p. 10. */
const APP=(()=>{const B=(id,h,c='')=>`<button data-a="${id}" class="${c}">${h}</button>`;
const tg=v=>`<span class="tg ${v=='Off'?'':'on'}"></span>`;
const sl=n=>`<span class="sl">${n?'<u></u>'.repeat(n):''}<em></em></span>`;
const S={main:P=>`<div class="hd2"><span>&lsaquo;</span><b>Wireless Mic</b>${B('more','&bull;&bull;&bull;')}</div>${B('conn','CONNECTED','cn')}<p class="cap">RX Settings</p><div class="cd">${B('rx','<b>RX</b> <i>DJI Mic Series</i>','row')}
${B('chan',`<b>Audio Channel</b><span class="sg">${['Mono','Stereo'].map(x=>`<span class="${(P.chan||'Mono')==x?'on':''}">${x}</span>`).join('')}</span>`,'row')}
${B('safe',`<b>Safety Track</b>${tg(P.safe)}<small>Only available in Mono mode</small>`,'row')}
${B('gain',`<b>Gain Control</b><i>0 dB</i>${sl(5)}`,'row')}
${B('mgain',`<b>Monitoring Gain</b><i>0 dB</i>${sl(0)}<small class="e"><span>-12dB</span><span>+12dB</span></small>`,'row')}
${B('spk',`<b>Plug-Free External Speaker</b>${tg(P.spk)}`,'row')}</div>`};
return {S,html:(s,P)=>`<div class="pg">${S[s](P)}</div>`}})();
