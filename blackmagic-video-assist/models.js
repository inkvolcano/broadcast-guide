/* Blackmagic Video Assist: the four models in the manual of November 2025 (PDF page = printed page).
 s7 = 7 inch, g12 = 12G HDR. slots = what the storage indicators show in the pictures of the manual (pp. 12, 29). */
const VA_DOC='https://documents.blackmagicdesign.com/UserManuals/BlackmagicVideoAssistManual.pdf';
const VAM=[
 {id:'7-12g-hdr',n:'Video Assist 7″ 12G HDR',s7:1,g12:1,H:1200,slots:[{n:'VA101',t:'1:40:56',f:.62,k:'card'},{n:'',t:'No Card',f:0,k:'card'},{n:'Drive 16',t:'45:30',f:.8,k:'drive'}]},
 {id:'5-12g-hdr',n:'Video Assist 5″ 12G HDR',s7:0,g12:1,H:1080,slots:[{n:'VA101',t:'1:40:56',f:.62,k:'card'},{n:'Ext Drive',t:'45:30',f:.8,k:'drive'}]},
 {id:'7-3g',n:'Video Assist 7″ 3G',s7:1,g12:0,H:1200,slots:[{n:'VA101',t:'1:40:56',f:.62,k:'card'},{n:'',t:'No Card',f:0,k:'card'}]},
 {id:'5-3g',n:'Video Assist 5″ 3G',s7:0,g12:0,H:1080,slots:[{n:'VA101',t:'1:40:56',f:.62,k:'card'}]}];
const VA_GUIDES=['2.40:1','2.39:1','2.35:1','2:1','1.85:1','14:9','4:3'],VA_FOCUS=['Low','Medium','High'];
const VA_LUTS=['Gen 5 Film to Extended Video','Gen 5 Film to Rec 2020 Hybrid Log Gamma','Gen 5 Film to Rec 2020 PQ Gamma','Gen 5 Film to Video','LUT Name 5'];
/* pages per tab of the dashboard menu, from the dots in the pictures. pic = the page that the manual pictures. */
const VA_TABS=[['record','RECORD',2,0],['monitor','MONITOR',2,0],['audio','AUDIO',3,2],['setup','SETUP',4,1],['luts','LUTS',2,0]];
const VA_CODECS=m=>m.g12?{'Blackmagic RAW':['3:1','5:1','8:1','12:1','Q0','Q1','Q3','Q5'],ProRes:['HQ','422','LT','PXY'],DNxHR:['HQX','SQ','LB','HQX MXF','SQ MXF','LB MXF']}:{ProRes:['HQ','422','LT','PXY'],DNxHD:['220x','145','45','220x MXF','145 MXF','45 MXF']};
/* start values: as in the pictures of the manual, or the default that the text names. '' = the manual does not say. */
const VA_START=m=>({scr:'home',ov:'',scope:'',full:0,gear:0,pop:'',bars:1,tab:'record',page:0,mode:'live',loop:0,shut:0,rec:0,clip:1,frames:0,tcm:'tc',zoom:1,vz:1,active:0,
 input:'SDI',codec:'ProRes',q:'HQ',std:m.g12?'2160p24':'1080p29.97',
 clean:0,lut:0,zebra:0,zl:75,focus:0,fl:0,guides:0,gd:0,grid:0,g3:0,gx:0,gc:0,false:0,blue:0,con:50,bri:50,sat:50,scb:50,sco:50,
 mon:'1 and 2',met:'VU (-18dBFS)',spk:50,hp:50,x1:8,x2:8,
 tcin:'Video Input',tcpref:'Default',tcpre:'00:00:00:00',tcout:'Timeline',
 lsel:2,lon:0,man:'Import LUT',from:'Card 1',wt:50,wn:50,dsel:2,dact:1,fmtn:'VA101',fmtf:'Mac OS Extended',fmtk:'Card 1',
 slot2:'',reel:1,scene:'10',shot:'BCU',take:2,tk:'VFX',auto:1,good:0,ie:'Interior',dn:'Day',st:'clips',ed:'',
 pn:'Documentary',pc:'A',pd:'John Smith',po:'Jane Doe',lt:'Canon 50mm L f1.2',li:'f2.1',lf:'32mm',ld:'960mm to 1170mm',lr:'ND',
 trig:'',drop:'',lutf:'',rot:'',ana:'',fst:'',xl1:'',xl2:'',pad:'',ph:'',tally:'',led:'',suf:'Off',hist:'Off',lvl:'',hpb:'Auto',hrc:'Auto',lang:'',name:'',cam:'',pre:''});
