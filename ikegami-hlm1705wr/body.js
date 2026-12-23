/* HLM-1705WR in millimetres, from the outside drawing (PDF page 74), the front strip (page 14) and the rear (pages 16 and 17). Colors follow the maker's product photos. */
window.HLM_BODY=k=>{const t=HLM_KIT(k,{W:428,H:301,q:1/31}),O=HLM_OLD(t),{M,phil,part,G,R}=t,D=80;
 HLM_HOUSE17(t,{D,name:'HLM-1705WR'});
 t.fan('fan',48.3,60,D,[81,80.5],{s:33.2});t.acin(36,196.5,D,[26,-1],[23,29,18]);t.r(phil(2.6,M.SC,1),45.8,167,D);t.mark(37.5,167,D+.05);
 {const g=G();g.add(t.rb(75.5,50,.3,.5,'#d9dbd7',.002));for(const [s,y] of [['COLOR MONITOR',21],['MODEL HLM-1705WR',16.5]])t.put(g,k.text(s,{h:2.6*t.q,w:600,color:'#17191a'}),-16,y,.36);t.r(g,93,235.8,D);part('label',g,260)}
 HLM_FIELD17(t,O,321.6,146.2,D);for(const x of [8.3,417.7])t.bar(x,160,236,D-1,95);
 t.thread([[163.7,62],[263.7,62],[163.7,162],[263.7,162],[163.7,125],[263.7,125],[163.7,225],[263.7,225]],D+.03,1.9,'vesa',360);t.thread([[163.7,25],[263.7,25],[163.7,37.5],[263.7,37.5]],D+.03,1.9,'gr',300);t.thread([[163.7,257],[220,273.3]],D+.03);t.thread([[163.7,50],[263.7,50],[163.7,245],[263.7,245]],D+.03,.9)};
