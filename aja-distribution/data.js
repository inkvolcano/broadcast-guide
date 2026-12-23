/* AJA distribution amplifiers: facts per unit from their manuals. Read by the guide and by the working copy. */
{
const URL='https://www.aja.com/support/item-download/',PDF=(a,n,d)=>({name:n+' manual (PDF)',url:URL+a,date:'version '+d});
// C10DA gain table, manual p. 7: position of switches 3, 2 and 1 (0 left, 1 right)
window.DA_GAIN=[['-3',[1,1,0]],['-2',[1,0,0]],['-1',[0,1,0]],['0',[1,1,1]],['+1',[1,0,1]],['+2',[0,1,1]],['+3',[0,0,1]]];
// signals: n name, r rate, k kind
const SG={sd:['SD-SDI','270 Mbps','green'],hd:['HD-SDI','1.5 Gbps','red'],'3g':['3G-SDI','3 Gbps','red'],'6g':['6G-SDI','6 Gbps','red'],'12g':['12G-SDI','12 Gbps','red']};
window.DA_SIG=SG;
window.DA={
da12:{t:'12GDA',one:'12G-SDI, 1 to 6',outs:6,led:1,re:1,max:{sd:405,hd:195,'3g':190,'6g':120,'12g':70},eq:6,man:PDF('10528/AJA_12GDA_Manual_v1.0r4.pdf','12GDA','1.0r4'),v:'5-20 VDC'},
da3:{t:'3GDA',one:'3G-SDI, 1 to 6',outs:6,led:1,re:1,max:{sd:350,hd:200,'3g':120},eq:6,man:PDF('9337/AJA_3GDA_Manual_v1.0r4.pdf','3GDA','1.0r4'),v:'5-18V'},
da5:{t:'HD5DA',one:'HD-SDI, 1 to 4',outs:4,max:{sd:300,hd:125},eq:4,man:PDF('2658/AJA_manual_HD5DA_v2.0.pdf','HD5DA','2.0'),v:'5-18VDC'},
c10:{t:'C10DA',one:'analog, 1 to 6',outs:6,an:1,man:PDF('3769/AJA_manual_C10DA_v1.0r1.pdf','C10DA','1.0r1'),v:'5-20 VDC'}};
window.DA_ORDER=['da12','da3','da5','c10'];
const io=5;
window.DA_MENUS=id=>{const M=DA[id];if(M.an)return [{id:'c10dip',n:'DIP switches',m:[id],p:[6,7],what:'Four small switches on the back of the unit. There is no software for this unit.',items:[
 {n:'Switch 4: termination',what:'Closes the input with 75 ohm, or leaves it open.',opts:'Left: 75 ohm. Right: open',p:6,go:'dip/4'},
 {n:'Switches 3, 2 and 1: gain',what:'Makes the signal stronger or weaker. All outputs get the same level.',opts:'-3, -2, -1, 0, +1, +2 or +3 dB. Set the three switches as in the table on the unit',p:7,go:'dip/3'}]},
 {id:'c10sig',n:'Signals',m:[id],p:5,what:'The unit copies one analog signal to six outputs.',items:[{n:'Input signal',what:'Any of these signals can go in.',opts:'NTSC, PAL, bi-level reference, tri-level reference, AES3-id digital sound, LTC timecode',p:[5,8],go:'sig'}]}];
 const L=Object.entries(M.max).map(([k,m])=>`${SG[k][0]} ${m} m`).join(', ');
 return [{id:id+'sig',n:'Signal and cable',m:[id],p:id=='da5'?4:[4,5],what:'This unit has nothing to set. It finds the signal by itself.',items:[
 {n:'Input signal',what:'Connect any of these signals. The unit sees by itself which one it is, and every output gets a copy with sound and extra data.',opts:Object.keys(M.max).map(k=>SG[k][0]).join(', '),p:id=='da5'?4:[4,6],go:'sig'},
 {n:'Length of the input cable',what:'The unit makes up for the loss in a long cable (cable equalization). These are the longest cables in the manual, with Belden 1694A cable.',opts:L,p:M.eq,go:'len'},
 ...(M.led?[{n:'Lock light',what:'Shows if a valid signal comes in.',opts:id=='da12'?'Off: no input. Green: SD. Red: all other rates':'Off: no input. Green: SD. Red: HD or 3G',p:5,go:'led'}]:[])]}]};
}
