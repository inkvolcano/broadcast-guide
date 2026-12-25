/* Web page and setup program of the AK-UC4000, AK-UC3000 and AK-HC5000 (window.UC_DEV: 'uc4000', 'uc3000' or 'hc5000').
   The pictures in the three manuals are those of the AK-UC3300 manual, so the pages come from studio-web.js. Here: page numbers, names and versions as each manual prints them.
   Sources: web chapters of DVQP1727RA (p. 82-105), VQT5M15A-7(E) and VQT5M26A-10(E) (p. 74-97). */
{
const D=window.UC_DEV,four=D=='uc4000',N={uc4000:'AK-UC4000',uc3000:'AK-UC3000',hc5000:'AK-HC5000'}[D],pg=p=>Array.isArray(p)?p.map(pg):typeof p!='number'?p:p<20?p+1:four?p+4:p-4;
const shift=(o,f)=>{if(Array.isArray(o))return o.map(x=>shift(x,f));if(o&&typeof o=='object'){const r={};for(const [k,v] of Object.entries(o))r[k]=k=='p'?pg(v):k=='items'&&v.every(Array.isArray)?v.map(([a,b,p])=>[a,b,pg(p)]):shift(v,f);return r}return typeof o=='string'?f(o):o};
if(window.STUDIO_WEB){
 const mac={uc3000:'00-80-45-2F-25-86',hc5000:'00-80-45-2F-25-7F'}[D],b=STUDIO_WEB('uc3300');
 const f=four?s=>s.replace('t<AK-UC3000>','(blurred in the picture)').replace('The picture shows an AK-UC3000.','').replace('CAM:UC3000','(blurred)').replace('<td>AK-UC3000</td>','<td>(blurred)</td>').replace('They show an AK-UC3000.','The name in them is blurred.').replaceAll('AK-UC3000',N)
  :s=>s.replace('The picture shows an AK-UC3000.','').replace(' They show an AK-UC3000.','').replace('They show an AK-UC3000.','').replaceAll('AK-UC3000',N).replaceAll('CAM:UC3000','CAM:'+N.slice(3)).replaceAll('00-80-45-2F-25-86',mac||'');
 const w=shift(b,f);
 if(!four){const p=w.pages.find(p=>p.id=='info'),v='1.00-00-0.00';p.rows=[['Model no.',N],['MAC address',D=='uc3000'?'00-80-45-2F-25-F0':'00-80-45-2F-25-F1'],['g','Firmware version'],['CPU Software',`CAM MAIN ${v}\nNETWORK ${v}`,{w:'Versions of the main software and the network software.'}],['EEPROM','ROM TABLE '+v,{w:'Version of the data memory.'}],['FPGA',['CAM','AVIO','INCOM'].map(x=>`${x} FPGA ${v}`).join('\n'),{w:'Versions of the logic chips.'}],...p.rows.slice(-2)]}
 window.WEBP=w}
if(window.UC_WEBLIST){
 const T=[[/but not 10670/,'but not 10670 or 49152'],[/Up to 18 users/,'Up to 24 users']];
 window.UC_WEB=shift(UC_WEBLIST,s=>four?s:T.reduce((a,[x,y])=>a.replace(x,y),s));
 if(!four)for(const m of UC_WEB)for(const s of m.subs)for(const x of s.items)if(x.n=='Unicast port')x.n='Unicast port1 (Image)'}
}
