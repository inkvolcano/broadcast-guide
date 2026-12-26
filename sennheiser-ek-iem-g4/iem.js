/* evolution wireless IEM G4: frequency table, display and menu of the EK IEM G4 receiver. Pages are PDF pages of the ew IEM G4 manual (05/2026). */
const IEMM={url:'https://assets.sennheiser.com/download/assets/ew-iem-g4_instruction_manual_05_2026_en.pdf/feab2892e7b611f0bfb2beb43c66122a',
 man:{name:'Manual: ew IEM G4, with the EK IEM G4 receiver and the SR IEM G4 transmitter (PDF)',date:'May 2026',size:'9 MB',note:'This is the manual that Sennheiser links on its product page. One manual covers the whole set.'}};
const IEMC={n:'Frequency table of range C, 734 to 776 MHz',url:'https://assets.sennheiser.com/download/assets/ew_IEM_G4_C_Range_Frequency_Sheet_01_2018.pdf/f504ba06e7b611f0aa98ea55b5d2fb86'};
/* factory presets of range C, banks 1 to 20, from the frequency sheet 01/18 */
const IEMF=`734.200 734.600 735.200 736.000 737.200 739.600 741.800 740.900 747.000 749.800 753.900 763.000 764.600 772.400 767.300 772.900
742.200 742.600 743.200 744.000 745.200 747.600 749.800 748.900 750.500 753.200 758.000 760.100 761.800 767.800 768.900 771.700
750.200 750.600 751.200 752.000 753.200 755.600 757.800 756.900 759.700 762.000 765.200 765.900 769.000 773.000 774.600 775.100
758.200 758.600 759.200 760.000 761.200 763.600 765.800 764.900 767.400 771.900 772.600 775.300 775.800 734.200 735.300 737.000
766.200 767.400 769.000 771.200 774.200 774.600 775.200 776.000 734.200 736.200 738.600 744.400 748.000 754.000 758.600
734.200 734.600 735.200 736.000 737.200 738.800 742.600 743.900 746.600 747.100 748.800 749.500 752.900 754.800 764.600 767.900
742.200 742.600 743.200 744.000 745.200 746.800 750.600 751.900 754.600 755.100 756.800 757.500 760.900 765.600 772.600 774.100
750.200 750.600 751.200 752.000 753.200 754.800 758.600 759.900 762.600 763.100 764.800 765.500 768.900 770.800 734.700 736.200
758.200 758.600 759.200 760.000 761.200 762.800 766.600 767.900 770.600 771.100 772.800 773.500 734.200 735.100 737.600 739.500
734.200 735.400 737.000 739.000 741.200 750.600 753.200 756.200 766.200 766.600 767.200 768.000 774.400
742.200 743.400 745.000 747.000 749.200 758.600 761.200 764.200 774.200 774.600 775.200 776.000 734.800
734.200 734.600 735.200 736.000 737.600 739.800 758.200 759.400 761.100 763.000 765.100 765.600 774.200 774.900 738.500 741.300
742.200 742.600 743.200 744.000 745.600 747.800 766.200 767.400 769.100 771.000 773.100 773.600 734.400 735.900 737.200 737.900
734.600 735.200 736.000 737.200 738.800 741.000 766.200 766.600 769.600 770.600 767.300 769.100 774.300 775.200
742.200 742.600 743.200 744.000 745.200 746.800 749.100 774.200 775.250 775.700 734.200 734.700 735.850 736.550 737.900 740.650
734.200 736.400 738.800 740.000 740.800 741.400 741.800 735.100 748.800 752.000 754.800 763.000 767.000 772.200 775.600 759.900
742.200 744.400 746.800 748.000 748.800 749.400 749.800 743.100 752.300 755.000 757.100 758.200 763.500 771.300 773.000 775.300
750.200 752.400 754.800 756.000 756.800 757.400 757.800 751.100 760.300 764.200 767.400 769.300 772.600 773.300 774.900 775.400
758.200 760.400 762.800 764.000 764.800 765.400 765.800 759.100 768.300 772.300 772.800 774.400 775.100 734.200 735.300 738.000
766.200 768.400 770.800 772.000 772.800 773.400 773.800 766.700 769.900 774.350 775.050 734.200 734.650 735.300 737.350 738.400`.split('\n').map(b=>b.split(' '));
const iemF=()=>{const o={};IEMF.forEach((b,i)=>b.forEach((f,j)=>o[(i+1)+'.'+(j+1)]=f));return o};
const IEMR=[['A1','470 to 516 MHz'],['A','516 to 558 MHz'],['AS','520 to 558 MHz'],['G','566 to 608 MHz'],['GB','606 to 648 MHz'],['B','626 to 668 MHz'],['C','734 to 776 MHz'],['C-TH','748.2 to 757.8 MHz'],['D','780 to 822 MHz'],['E','823 to 865 MHz']];
const IEMPR=[['1','519.150'],['3','516.125']];
function iemLcd(g,z,s={},sy){const S=s.s||{},v=s.v;if(s.on===false||!v){g4Lcd(g,z,{on:s.on},sy);return}
 const cus=S.k=='edit'&&(S.t=='Balance'||S.t=='High Boost');
 if(S.k!='home'&&!cus){g4Lcd(g,z,{...s,s:{...S,name:null}},sy);return}
 if(cus)g4Lcd(g,z,{...s,s:{...S,a:[]}},sy);else g4Lcd(g,z,{on:true},sy);
 g.save();g.scale(z,sy||z);const BG=globalThis.LCDBG||'#b3cfbd',B='#15201b',R=(x,y,w,h,c=B)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},T=(t,x,y,q=54,al='left',c=B,w=400,mx)=>{g.fillStyle=c;g.font=w+' '+q+'px Barlow,Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y+q*.05,mx);return g.measureText(t).width};
 const eq=(x,y,w,on,c)=>{g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.moveTo(x,y);if(on){g.lineTo(x+w*.45,y);g.lineTo(x+w*.8,y-13);g.lineTo(x+w,y-13)}else g.lineTo(x+w,y);g.stroke()};
 if(cus){if(S.t=='Balance'){const t=S.a[0][0];R(166,74,86,52);T(t,209,100,50,'center',BG);g.fillStyle=B;for(const [x,d] of [[104,1],[312,-1]]){g.beginPath();g.moveTo(x,82);g.lineTo(x,118);g.lineTo(x+44*d,100);g.fill()}}
  else{R(76,74,214,52);T('EQ',90,100,50,'left',BG);eq(166,104,104,S.q=='8 dB',BG)}g.restore();return}
 const x=110,E=v.em=='Active',pr=IEMPR[v.pr||0];
 R(58,20,4,160);R(98,20,4,160);R(20,20,21,5);R(20,42,21,5);R(28,20,5,26);R(13,70,34,80);{const q=150-Math.round((parseInt(v.sq)-3)/22*80);for(let y=q;y<146;y+=11){R(13,y,7,5,BG);R(40,y,7,5,BG)}}T('RF',13,170,27,'left',B,600);T('AF',65,170,24,'left',B,600);
 R(62,94,14,56);R(62,74,14,6);R(80,100,14,50);R(80,86,14,6);
 const f=(E?pr[1]:s.fr)+'MHz';
 if(S.h==0||E){T(f,x,42,56,'left',B,400,E?250:300);T(E?'Profile '+pr[0]:v.name,x,95,54,'left',B,400,250)}
 else if(S.h==1){T('B.CH '+v.b+'.'+v.c,x,42,56);T(v.lim=='Off'?'Lim: Off':'Lim: '+v.lim.replace(' ',''),x,95,54,'left',B,400,260)}
 else{T(f,x,42,56,'left',B,400,300);const w=T('EQ',x,95,54);eq(x+w+8,99,136,v.eq=='8 dB',B)}
 if(E){R(388,18,38,46);T('E',407,42,42,'center',BG,700)}
 if(S.h&&!E){if(v.pt!='Inactive')T('P',x,155,50);const d=v.mode=='Stereo'?12:25;g.strokeStyle=B;g.lineWidth=3;for(const q of [-1,1]){g.beginPath();g.arc(218+d*q,154,23,0,7);g.stroke()}}else if(v.pt!='Inactive'){R(107,132,30,46);T('P',122,156,46,'center',BG,400)}
 if(s.lock){const y=96;g.fillStyle=B;g.beginPath();g.moveTo(379,y);g.lineTo(427,y);g.lineTo(427,y+14);g.lineTo(417,y+24);g.lineTo(389,y+24);g.lineTo(379,y+14);g.fill();g.strokeStyle=B;g.lineWidth=6;g.beginPath();g.arc(403,y-3,14,Math.PI,0);g.stroke();R(400,y+4,6,14,BG);R(395,y+4,16,5,BG)}
 g.strokeStyle=B;g.lineWidth=5;g.strokeRect(322,138,108,38);for(let j=0;j<3;j++)R(329+j*33,145,29,24);R(312,148,8,18);g.restore()}
function iemTree(){const X={n:'Exit',exit:1},fl={flow:1,bank:'12',chan:'1',f:IEMF[11][0],free:12,p:[36,37]};
 return [
 {n:'Squelch',k:'sq',vals:Array.from({length:11},(_,i)=>5+2*i+' dB'),u:'dB',p:[33,34,35],what:'The radio level below which the receiver goes silent, so that you do not hear noise.',opts:'5 to 25 dBµV, in steps of 2 dB.',warn:'turn the volume to its minimum before you change it, and never change it during a live transmission. A very low value can give very loud noise.'},
 {n:'Easy Setup',p:[36,37],what:'Finds free frequencies.',use:'Switch off all transmitters first. A low squelch value finds as many frequencies as possible, a high value the safest ones.',first:2,sub:[{n:'Reset List',none:1,p:37,what:'Deletes the list of free frequencies.'},{n:'Current List',...fl,what:'Shows the free frequencies of the last scan.'},{n:'Scan New List',...fl,scan:1,range:'734 . . . 776 MHz',what:'Scans for free frequencies and counts them in each bank.'},X]},
 {n:'Frequency Preset',preset:1,p:42,what:'Sets the receiving frequency by its bank and channel.',opts:'Banks 1 to 20 are made by Sennheiser, up to 16 channels each. Your own frequencies are in U1 to U6.',use:'The transmitter must be on the same frequency.'},
 {n:'Name',k:'name',text:1,max:10,p:43,what:'A name for the radio link.'},
 {n:'Balance',k:'bal',vals:[...Array.from({length:15},(_,i)=>'L'+(15-i)),'L=R',...Array.from({length:15},(_,i)=>'R'+(i+1))],p:44,what:'The balance between left and right. In Focus mode, the mix of the two sounds.',opts:'31 steps: L15 to L1, L=R, R1 to R15.'},
 {n:'Mode',k:'mode',vals:['Stereo','Focus'],wrap:1,w:1,p:45,what:'Stereo, or both channels mixed into one.',opts:'Stereo gives left and right as usual, and needs Stereo on the transmitter. Focus mixes both sides and sends the mix to both ears. Then Balance sets how loud each of the two is.',use:'When the transmitter is on Mono, Focus gives you only its left input.'},
 {n:'High Boost',k:'eq',vals:['flat','8 dB'],fmt:x=>x=='flat'?'':x,wrap:1,p:46,what:'More treble.',opts:'Off, or 8 dB louder at 10 kHz.'},
 {n:'Auto Lock',k:'lock',vals:'onoff',wrap:1,w:1,p:47,what:'Locks the keys, about 10 seconds after you go back to the home screen.',use:'To unlock it for a moment: press SET, then UP or DOWN, then SET again.'},
 {n:'Advanced',t:'Advanced Menu',p:48,what:'More settings.',sub:[
  {n:'Tune',tune:1,lo:734,hi:776,p:49,what:'Sets your own frequency for banks U1 to U6, 16 in each bank.',use:'Hold SET on this item to choose the bank and channel first.'},
  {n:'Limiter',k:'lim',vals:['Off','-18 dB','-12 dB','-6 dB'],w:1,p:50,what:'Limits the volume of the PHONES socket, to protect your hearing.',opts:'Off, -18, -12 or -6 dB. -18 dB is the lowest level.',warn:'with the limiter off, a loud sound can damage your hearing for good. Set it before you put the earphones in.'},
  {n:'Volume Boost',k:'vb',vals:['0 dB','3 dB','6 dB'],u:'dB',p:51,what:'Makes the whole output louder.',opts:'0, +3 or +6 dB.',use:'Check that the sound is not distorted.'},
  {n:'LCD Contrast',k:'lc',vals:['7','8','9','10'],end:'The manual only shows the values 7 and 10. This copy stops there.',p:52,what:'The contrast of the display.'},
  {n:'Engineer Mode',p:[53,54],np:1,what:'Copies the settings of other EK IEM G4 receivers as profiles, so that a sound engineer can listen in on every musician.',sub:[
   {n:'Profiles List',none:1,p:[53,54],what:'Reads the settings of another receiver into one of 16 profiles.',use:'Choose a profile without a frequency and press SET. Then hold the infrared windows of the two receivers in front of each other. An SR IEM G4 transmitter also works.'},
   {n:'Load Profiles',k:'em',vals:'onoff',wrap:1,p:54,what:'Switches the profiles on. The home screen then shows an E, and UP and DOWN choose the profile.',use:'Without a saved profile it stays on Inactive. This copy has the two profiles of the picture in the manual.'},
   {n:'Clear List',none:1,p:53,what:'Deletes all profiles.'},X]},
  {n:'Reset',k:'reset',vals:['Yes'],hide:1,p:55,end:'The manual only shows Yes. Press ESC to leave without a reset.',what:'Puts the receiver back to its factory settings. This also deletes all profiles.'},
  {n:'Software Revision',none:1,p:56,what:'Shows the software version.'},X]},X]}
function iemEk(O={}){const v={sq:'5 dB',b:'1',c:1,name:'ew IEM G4',bal:'L=R',mode:'Stereo',eq:'flat',lock:'Inactive',tb:'U1',tc:1,tf:'746.450',lim:'-6 dB',vb:'0 dB',lc:'7',em:'Inactive',pr:0,vol:5,reset:'Yes',f:iemF(),...O.v};
 const D=G4({lcd:1,tree:iemTree(),v,banks:[...Array.from({length:20},(_,i)=>''+(i+1)),'U1','U2','U3','U4','U5','U6'],chans:16,uBanks:6,uChans:16,keep:['vol'],lockOff:1,first:0,draw:(g,z,s)=>iemLcd(g,z,s),
 keys:{set:'SET',set1:'Press SET',esc:'ESC',chg:'Press UP or DOWN',turn:'Press UP or DOWN',press:'press SET'},pMenu:32,pLock:24,pSync:106,pOff:23,...O.p,offText:'Turn the volume knob clockwise until it clicks to switch the receiver on.',resetNote:O.note||'The manual does not list the factory settings, so this copy goes back to the values it started with.',
 act:(a,D,e)=>{if(e.st!='home')return;if(a=='esc'){e.h=(e.h+1)%3;return true}if(e.lock||a!='up'&&a!='down')return;const v=e.v;if(v.em=='Active'){v.pr=v.pr?0:1;e.say('Profile '+IEMPR[v.pr][0]+' is loaded. You hear the sound of that receiver.');return true}
  if(v.mode=='Focus'){const B=iemTree()[4].vals,i=B.indexOf(v.bal)+(a=='up'?1:-1);v.bal=B[Math.max(0,Math.min(30,i))];e.say('Balance: '+v.bal+'.');return true}},
 led:(D,s)=>({on:s.on?'red':'',rf:s.on?'green':''}),
 homes:[{n:'Home screen: frequency and name',x:'Press ESC for the next home screen. In Stereo mode, UP and DOWN do that too.',p:O.h?.[0]||[26,27],more:['RF: radio level, with the squelch level as dots','AF: sound level of the left and right channel','Black P: the pilot tone is received. MUTE: the transmitter sends no signal, or is on Mono','Battery: 3 blocks is more than 8 hours']},{n:'Home screen: bank and limiter',x:'The bank and channel, the limiter, and two circles: they overlap in Stereo and stand apart in Focus.',p:O.h?.[1]||[27,28]},{n:'Home screen: high boost',x:'EQ shows a flat line, or a rising line when High Boost is on.',p:O.h?.[2]||28}]});
 const act=D.act;D.act=a=>{const s=D.state(),v=D.values();if(a=='hold'){act('hold');if(!s.on)D.values().vol=1;return}if(a=='vup'){if(!s.on){act('hold');D.values().vol=1}else v.vol=Math.min(10,v.vol+1);return}if(a=='vdn'){if(s.on){if(v.vol<2)act('hold');else v.vol--}return}act(a)};return D}
const iemMenus={title:'Working menu',intro:'The display and keys. The screens are those on the pictures in the manual, and the frequencies come from the frequency table of range C.',frame:'menu.html',tabs:g4Tabs(iemTree(),32)};
