/* ADVC G1: meaning of the switches (manual pages 6 to 8) and the input/output table (pages 16 to 18). */
const G1=(()=>{
const V=['HD analog component','SD analog component','S-Video','Composite','HDMI','DVI-D','DVI-A','Reserved','Reserved','Reserved'],A=['Balanced analog, 2 channels','AES/EBU digital, 2 channels','HDMI embedded, 8 channels',...Array(7).fill('Reserved (mute)')];
const a='1080i',p='1080p',s='720p',f='1080PsF',R=(rate,res,th,u7=s,ui=a,up=p)=>({rate,res,out:[th,u7,ui,up]});
const PC=[R('60','640x480p','487i'),R('60','800x600p',p),R('60','1024x768p',p,'--'),R('60','1360x768p',p),R('60','1280x1024p',p),R('60','1600x1200p',p)],WU=R('60','1920x1200p',p),
slow=[R('30/29.97',p,p,s,'--'),R('25',p,p,s,'--'),R('24/23.98',p,p,s,f)];
const T={HDMI:[R('60/59.94',a,a),R('60/59.94',p,p),R('60/59.94',s,s),R('60/59.94','480i','487i'),R('60/59.94','480p','487i'),...PC,WU,R('50',a,a),R('50',p,p),R('50',s,s),R('50','576i','576i'),R('50','576p','576i'),...slow],
'DVI-D':[R('60/59.94',a,a),R('60/59.94',p,p),R('60/59.94',s,s),R('60/59.94','480p','487i'),...PC,WU,R('50',a,a),R('50',p,p),R('50',s,s),R('50','576p','576i'),...slow],'DVI-A':PC,
hd:[R('60/59.94',a,a),R('60/59.94','1035i',a),R('60/59.94',s,s),R('50',a,a),R('50',s,s),...slow,R('24/23.98',f,f,s,f)],
sd:[R('60/59.94','486i','487i'),R('60/59.94','483p','487i'),R('50','576i','576i'),R('50','576p','576i')],
cv:[R('59.94','486i','487i'),R('50','576i','576i')]};
const list=v=>[T.hd,T.sd,T.cv,T.cv,T.HDMI,T['DVI-D'],T['DVI-A']][v]||[];
const kind=r=>/x\d/.test(r.res)?'pc':/^(48|57)/.test(r.res)?'sd':'hd';
const N=['SD black level','SD component level','Sync source','Analog audio level','Up-conversion','Up-conversion','Picture shape','Picture shape','Sharper picture','Noise reduction','Noise reduction','3G-SDI type'];
return{V,A,list,kind,N,page:v=>[18,18,18,18,16,17,17][v]||8,
 up:w=>w[4]?(w[5]?3:1):(w[5]?2:0),UP:['Through','Convert to 720p','Convert to 1080i','Convert to 1080p'],
 disp:w=>w[6]?(w[7]?'Reserved':'Full screen'):(w[7]?'Flex view':'Standard'),
 nr:w=>w[9]?(w[10]?'Auto, for non compressed video':'Low, for compressed video'):(w[10]?'High, for highly compressed video':'Off')}})();
if(typeof module!='undefined')module.exports=G1;
